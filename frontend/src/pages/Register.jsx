import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Register(){
  const [name,setName] = useState("User")
  const [email,setEmail] = useState("user@example.com")
  const [password,setPassword] = useState("Pass@123")
  const [role,setRole] = useState("user")
  const { register } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="centered">
      <div className="card auth-card">
        <h2>Create account</h2>
        <div className="form">
          <div className="field">
            <div className="label">Full name</div>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
          </div>
          <div className="field">
            <div className="label">Email</div>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
          </div>
          <div className="field">
            <div className="label">Password</div>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
          </div>
          <div className="field">
            <div className="label">Role</div>
            <select className="select" value={role} onChange={e=>setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={async()=>{await register(name,email,password,role); navigate("/")}}>Create</button>
          <div style={{color:"var(--muted)"}}>Have an account? <Link to="/login">Login</Link></div>
        </div>
      </div>
    </div>
  )
}
