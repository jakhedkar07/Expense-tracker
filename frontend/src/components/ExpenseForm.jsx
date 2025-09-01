import { useEffect, useState } from "react"

export default function ExpenseForm({onSubmit, initial}){
  const [amount,setAmount] = useState(initial?initial.amount:"")
  const [category,setCategory] = useState(initial?initial.category:"Food")
  const [description,setDescription] = useState(initial?initial.description:"")
  const [date,setDate] = useState(initial?initial.date.slice(0,10):new Date().toISOString().slice(0,10))

  useEffect(()=>{
    if(initial){
      setAmount(initial.amount)
      setCategory(initial.category)
      setDescription(initial.description||"")
      setDate(initial.date.slice(0,10))
    }
  },[initial])

  return (
    <div className="card section">
      <div className="toolbar">
        <div className="field">
          <div className="label">Amount</div>
          <input className="input" type="number" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.00" required/>
        </div>
        <div className="field">
          <div className="label">Category</div>
          <select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field" style={{flex:1, minWidth:220}}>
          <div className="label">Description</div>
          <input className="input" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Notes"/>
        </div>
        <div className="field">
          <div className="label">Date</div>
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} required/>
        </div>
        <div className="field" style={{alignSelf:"end"}}>
          <button className="btn btn-primary" onClick={()=>onSubmit({amount:parseFloat(amount),category,description,date})}>{initial ? "Update" : "Add Expense"}</button>
        </div>
      </div>
    </div>
  )
}
