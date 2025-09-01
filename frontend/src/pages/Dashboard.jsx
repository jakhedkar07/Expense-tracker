import { useEffect, useState } from "react"
import client from "../api/client"
import ExpenseForm from "../components/ExpenseForm"
import ExpenseList from "../components/ExpenseList"
import Filters from "../components/Filters"

export default function Dashboard(){
  const [items,setItems] = useState([])
  const [editing,setEditing] = useState(null)
  const [filters,setFilters] = useState({})
  const [page,setPage] = useState(1)
  const [total,setTotal] = useState(0)
  const limit = 10

  async function load(p=page,f=filters){
    const params = new URLSearchParams({...f,page:p,limit})
    const {data} = await client.get("/api/expenses?"+params.toString())
    setItems(data.items)
    setTotal(data.total)
    setPage(data.page)
  }
  useEffect(()=>{ load(1,filters) },[filters])

  return (
    <div className="container section">
      <div className="section">
        <h1>Dashboard</h1>
        <h3>Track and analyze your spending</h3>
      </div>
      <Filters onChange={setFilters} />
      <ExpenseForm initial={editing} onSubmit={async payload=>{
        if(editing){ await client.put("/api/expenses/"+editing._id, payload) } else { await client.post("/api/expenses", payload) }
        setEditing(null); await load()
      }} />
      <div className="card">
        <ExpenseList items={items} onEdit={x=>setEditing(x)} onDelete={async x=>{ await client.delete("/api/expenses/"+x._id); await load() }} />
        <div className="footerbar" style={{paddingTop:12}}>
          <button className="btn" disabled={page<=1} onClick={()=>load(page-1,filters)}>Prev</button>
          <div>Page {page} of {Math.max(1, Math.ceil(total/limit))}</div>
          <button className="btn" disabled={page>=Math.ceil(total/limit)} onClick={()=>load(page+1,filters)}>Next</button>
        </div>
      </div>
    </div>
  )
}
