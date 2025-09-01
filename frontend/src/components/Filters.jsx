import { useState } from "react"

export default function Filters({onChange}){
  const [category,setCategory] = useState("")
  const [start,setStart] = useState("")
  const [end,setEnd] = useState("")
  return (
    <div className="card">
      <div className="toolbar">
        <div className="field">
          <div className="label">Category</div>
          <select className="select" value={category} onChange={e=>{setCategory(e.target.value); onChange({category:e.target.value,start,end})}}>
            <option value="">All</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <div className="label">From</div>
          <input className="input" type="date" value={start} onChange={e=>{setStart(e.target.value); onChange({category,start:e.target.value,end})}}/>
        </div>
        <div className="field">
          <div className="label">To</div>
          <input className="input" type="date" value={end} onChange={e=>{setEnd(e.target.value); onChange({category,start,end:e.target.value})}}/>
        </div>
      </div>
    </div>
  )
}
