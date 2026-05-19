function ExpenseForm({

amount,

setAmount,

description,

setDescription,

date,

setDate,

addExpense

}){

return(

<div className="bg-white p-6 rounded shadow mb-6">

<h2 className="text-xl font-bold mb-4">

Add Expense

</h2>

<input

type="number"

placeholder="Amount"

value={amount}

onChange={(e)=>

setAmount(

e.target.value

)

}

className="border p-3 w-full mb-3"

/>

<input

placeholder="Description"

value={description}

onChange={(e)=>

setDescription(

e.target.value

)

}

className="border p-3 w-full mb-3"

/>

<input

type="date"

value={date}

onChange={(e)=>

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

)

}

export default ExpenseForm;