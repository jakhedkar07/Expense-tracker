export default function ExpenseList({items,onEdit,onDelete}){
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th style={{textAlign:"right"}}>Amount</th>
          <th>Description</th>
          <th style={{width:140}}></th>
        </tr>
      </thead>
      <tbody>
        {items.map(x=>(
          <tr key={x._id}>
            <td>{new Date(x.date).toLocaleDateString()}</td>
            <td><span className="badge">{x.category}</span></td>
            <td style={{textAlign:"right"}}>{x.amount.toFixed(2)}</td>
            <td>{x.description}</td>
            <td style={{textAlign:"right"}}>
              <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
                <button className="btn" onClick={()=>onEdit(x)}>Edit</button>
                <button className="btn" onClick={()=>onDelete(x)}>Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
