import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Login(){
  const [email,setEmail] = useState("user@example.com")
  const [password,setPassword] = useState("Pass@123")
  const [error,setError] = useState("")
  const { login } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="centered">
      <div className="card auth-card">
        <h2>Welcome back</h2>
        <div className="form">
          <div className="row">
            <div className="field">
              <div className="label">Email</div>
              <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
            </div>
          </div>
          <div className="row">
            <div className="field">
              <div className="label">Password</div>
              <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
            </div>
          </div>
          <button className="btn btn-primary" onClick={async()=>{try{await login(email,password); navigate("/")}catch(err){setError("Invalid credentials")}}}>Login</button>
          {error && <div style={{color:"var(--danger)"}}>{error}</div>}
          <div style={{color:"var(--muted)"}}>New here? <Link to="/register">Create account</Link></div>
        </div>
      </div>
    </div>
  )
}
