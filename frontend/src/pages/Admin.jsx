import { useEffect, useState } from "react"
import client from "../api/client"

export default function Admin(){
  const [items,setItems] = useState([])
  const [page,setPage] = useState(1)
  const [total,setTotal] = useState(0)
  const limit = 20

  async function load(p=page){
    const params = new URLSearchParams({page:p,limit})
    const {data} = await client.get("/api/admin/expenses?"+params.toString())
    setItems(data.items)
    setTotal(data.total)
    setPage(data.page)
  }
  useEffect(()=>{ load(1) },[])

  return (
    <div className="container section">
      <div className="section">
        <h1>Admin</h1>
        <h3>All expenses across users</h3>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Date</th>
              <th>Category</th>
              <th style={{textAlign:"right"}}>Amount</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {items.map(x=>(
              <tr key={x._id}>
                <td>{x.user?.name}</td>
                <td>{x.user?.email}</td>
                <td>{new Date(x.date).toLocaleDateString()}</td>
                <td><span className="badge">{x.category}</span></td>
                <td style={{textAlign:"right"}}>{x.amount.toFixed(2)}</td>
                <td>{x.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="footerbar" style={{paddingTop:12}}>
          <button className="btn" disabled={page<=1} onClick={()=>load(page-1)}>Prev</button>
          <div>Page {page} of {Math.max(1, Math.ceil(total/limit))}</div>
          <button className="btn" disabled={page>=Math.ceil(total/limit)} onClick={()=>load(page+1)}>Next</button>
        </div>
      </div>
    </div>
  )
}
