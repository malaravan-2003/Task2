import { useEffect, useState } from "react";

import { supabase } from "../utils/supabase";

import { useNavigate } from "react-router-dom";

import SummaryModal from "../components/SummaryModal";

function Dashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [groups, setGroups] = useState([]);

    const [expenses, setExpenses] = useState([]);

    const [search, setSearch] = useState("");

    const [amount, setAmount] = useState("");

    const [description, setDescription] = useState("");

    const [date, setDate] = useState("");

    async function getUserProfile() {

        const {

            data: { user }

        } = await supabase.auth.getUser();

        setUser(user);

    }

    async function logout() {

        await supabase.auth.signOut();

        navigate("/");

    }

    async function createGroup() {

        const alreadyExists = groups.find(

            (item) =>

                item.group_name ===

                "CSK Cricket Team"

        );

        if (alreadyExists) {

            alert(

                "Group already exists"

            );

            return;

        }

        const { error } = await supabase

            .from("groups")

            .insert([

                {

                    group_name:

                        "CSK Cricket Team",

                    icon: "🏏",

                    summary:

                        "Ticket Fees"

                }

            ])

            .select();

        if (error) {

            alert(

                error.message

            );

            return;

        }

        fetchGroups();

    }

    async function addExpense() {

        if (

            amount === "" ||

            Number(amount) <= 0

        ) {

            alert(

                "Invalid Amount"

            );

            return;

        }

        if (

            description === ""

        ) {

            alert(

                "Description Required"

            );

            return;

        }

        const { error } = await supabase

            .from("expenses")

            .insert([

                {

                    group_id: 1,

                    amount,

                    description,

                    expense_date:

                        date ||

                        new Date()

                            .toISOString()

                            .split("T")[0]

                }

            ])

            .select();

        if (error) {

            alert(error.message);

            return;

        }

        alert(

            "Expense Added"

        );

        setAmount("");

        setDescription("");

        setDate("");

        fetchExpenses();

    }

    async function editExpense(id) {

        const newAmount = prompt(

            "Enter Amount"

        );

        const newDescription = prompt(

            "Enter Description"

        );

        if (

            !newAmount ||

            !newDescription

        ) {

            return;

        }

        await supabase

            .from("expenses")

            .update({

                amount:

                    newAmount,

                description:

                    newDescription

            })

            .eq(

                "id",

                id

            );

        fetchExpenses();

    }

    async function deleteExpense(id) {

        await supabase

            .from("expenses")

            .delete()

            .eq(

                "id",

                id

            );

        fetchExpenses();

    }

    async function fetchGroups() {

        const { data } = await supabase

            .from("groups")

            .select("*");

        setGroups(

            data || []

        );

    }

    async function fetchExpenses() {

        const { data } = await supabase

            .from("expenses")

            .select("*");

        setExpenses(

            data || []

        );

    }

    useEffect(() => {

        getUserProfile();

        fetchGroups();

        fetchExpenses();

    }, []);

    const filteredExpenses =

        expenses.filter(

            (item) =>

                item.description

                    ?.toLowerCase()

                    .includes(

                        search.toLowerCase()

                    )

        );

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-3xl font-bold">

                        Expense Dashboard

                    </h1>

                    <p className="text-gray-500">

                        {user?.email}

                    </p>

                </div>

                <button

                    onClick={logout}

                    className="bg-red-500 text-white px-4 py-2 rounded"

                >

                    Logout

                </button>

            </div>

            <button

                onClick={createGroup}

                className="bg-blue-500 text-white px-5 py-2 rounded mb-5"

            >

                Create Group

            </button>

            <div className="grid grid-cols-3 gap-5 mb-8">

                {

                    groups.map(

                        (item) => (

                            <div

                                key={item.id}

                                className="bg-white shadow rounded p-5"

                            >

                                <h2 className="text-xl font-bold">

                                    {item.icon}

                                    {" "}

                                    {item.group_name}

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    {item.summary}

                                </p>

                            </div>

                        )

                    )

                }

            </div>

            <div className="bg-white p-6 rounded shadow mb-6">

                <h2 className="text-xl font-bold mb-4">

                    Add Expense

                </h2>

                <input

                    type="number"

                    placeholder="Amount"

                    value={amount}

                    onChange={(e) =>

                        setAmount(

                            e.target.value

                        )

                    }

                    className="border p-3 w-full mb-3"

                />

                <input

                    placeholder="Description"

                    value={description}

                    onChange={(e) =>

                        setDescription(

                            e.target.value

                        )

                    }

                    className="border p-3 w-full mb-3"

                />

                <input

                    type="date"

                    value={date}

                    onChange={(e) =>

                        setDate(

                            e.target.value

                        )

                    }

                    className="border p-3 w-full mb-3"

                />

                <button

                    onClick={addExpense}

                    className="bg-green-500 text-white px-5 py-2 rounded"

                >

                    Add Expense

                </button>

            </div>

            <input

                placeholder="Search Expense"

                value={search}

                onChange={(e) =>

                    setSearch(

                        e.target.value

                    )

                }

                className="border p-3 w-full mb-5"

            />

            <div className="bg-white rounded shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-200">

                        <tr>

                            <th className="p-4 text-left">

                                S.No

                            </th>

                            <th className="p-4 text-left">

                                Amount

                            </th>

                            <th className="p-4 text-left">

                                Description

                            </th>

                            <th className="p-4 text-center">

                                Edit

                            </th>

                            <th className="p-4 text-center">

                                Delete

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredExpenses.map(

                                (

                                    item,

                                    index

                                ) => (

                                    <tr

                                        key={item.id}

                                        className="border-b"

                                    >

                                        <td className="p-4">

                                            {index + 1}

                                        </td>

                                        <td className="p-4">

                                            ₹{item.amount}

                                        </td>

                                        <td className="p-4">

                                            {item.description}

                                        </td>

                                        <td className="p-4 text-center">

                                            <button

                                                onClick={() =>

                                                    editExpense(

                                                        item.id

                                                    )

                                                }

                                                className="bg-yellow-500 text-white px-3 py-1 rounded"

                                            >

                                                Edit

                                            </button>

                                        </td>

                                        <td className="p-4 text-center">

                                            <button

                                                onClick={() =>

                                                    deleteExpense(

                                                        item.id

                                                    )

                                                }

                                                className="bg-red-500 text-white px-3 py-1 rounded"

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                )

                            )

                        }

                    </tbody>

                </table>

            </div>

            <SummaryModal expenses={expenses} />

        </div>

    );

}

export default Dashboard;