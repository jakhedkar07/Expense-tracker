import { useEffect, useState } from "react"
import client from "../api/client"
import { BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid, Legend, ResponsiveContainer } from "recharts"

export default function Statistics(){
  const [stats,setStats] = useState(null)
  useEffect(()=>{ client.get("/api/stats/self").then(r=>setStats(r.data)) },[])
  if(!stats) return <div className="container">Loading</div>

  return (
    <div className="container section">
      <div className="section">
        <h1>Statistics</h1>
        <h3>Insights from your recent activity</h3>
      </div>

      <div className="kpis">
        <div className="kpi"><div>Last Month Total</div><div className="value">{stats.lastMonthTotal.toFixed(2)}</div></div>
        <div className="kpi"><div>MoM Change %</div><div className="value">{stats.momChange===null ? "N/A" : stats.momChange.toFixed(2)}</div></div>
        <div className="kpi"><div>Predicted Next Month</div><div className="value">{stats.predictedNextMonth.toFixed(2)}</div></div>
      </div>

      <div className="card" style={{height:360}}>
        <h3>Top 3 Spending Days</h3>
        <div style={{width:"100%", height:300}}>
          <ResponsiveContainer>
            <BarChart data={stats.topDays.map(x=>({day:x._id,total:x.total}))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{height:360}}>
        <h3>Monthly Totals</h3>
        <div style={{width:"100%", height:300}}>
          <ResponsiveContainer>
            <LineChart data={stats.monthlySeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="total" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
