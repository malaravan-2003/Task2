function SummaryModal({ expenses }) {

    const total = expenses.reduce(

        (sum, item) =>

            sum + Number(item.amount),

        0

    );

    return (

        <div className="bg-white shadow p-6 rounded mt-8">

            <h2 className="text-2xl font-bold">

                Expense Summary

            </h2>

            <p className="mt-3">

                Total Expenses :

                ₹{total}

            </p>

            <p>

                Total Entries :

                {expenses.length}

            </p>

        </div>

    );

}

export default SummaryModal;