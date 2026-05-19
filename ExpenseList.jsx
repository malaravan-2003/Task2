function ExpenseList({

filteredExpenses,

editExpense,

deleteExpense

}){

return(

<div className="bg-white rounded shadow overflow-hidden">

<table className="w-full">

<thead className="bg-gray-200">

<tr>

<th className="p-4">

S.No

</th>

<th className="p-4">

Amount

</th>

<th className="p-4">

Description

</th>

<th className="p-4">

Edit

</th>

<th className="p-4">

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

)=>(

<tr

key={item.id}

className="border-b"

>

<td className="p-4">

{index+1}

</td>

<td className="p-4">

₹{item.amount}

</td>

<td className="p-4">

{item.description}

</td>

<td className="p-4">

<button

onClick={()=>

editExpense(

item.id

)

}

className="bg-yellow-500 text-white px-3 py-1 rounded"

>

Edit

</button>

</td>

<td className="p-4">

<button

onClick={()=>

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

)

}

export default ExpenseList;