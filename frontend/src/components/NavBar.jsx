import { NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function NavBar(){
  const { user, logout } = useAuth()
  return (
    <div className="navbar">
      <div className="navbar-inner">
        <div className="brand">Expense Tracker</div>
        <div className="navlinks">
          <NavLink to="/" className={({isActive})=> isActive ? "active-link" : undefined}>Dashboard</NavLink>
          <NavLink to="/stats" className={({isActive})=> isActive ? "active-link" : undefined}>Statistics</NavLink>
          {user && user.role==="admin" && <NavLink to="/admin" className={({isActive})=> isActive ? "active-link" : undefined}>Admin</NavLink>}
        </div>
        <div className="navspacer"></div>
        <div>
          {user ? <button className="btn btn-ghost" onClick={logout}>Logout</button> : <NavLink to="/login" className="btn">Login</NavLink>}
        </div>
      </div>
    </div>
  )
}
