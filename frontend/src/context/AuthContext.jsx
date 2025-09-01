import { createContext, useContext, useEffect, useState } from "react"
import client from "../api/client"
function decode(token){
  try{
    const payload = token.split(".")[1]
    return JSON.parse(atob(payload))
  }catch(e){
    return null
  }
}
const AuthContext = createContext(null)
export function AuthProvider({children}){
  const [user,setUser] = useState(null)
  const [token,setToken] = useState(localStorage.getItem("token")||null)
  useEffect(()=>{
    if(token){
      const p = decode(token)
      if(p) setUser({id:p.id,name:p.name,email:p.email,role:p.role})
    }else{
      setUser(null)
    }
  },[token])
  const login = async (email,password)=>{
    const {data} = await client.post("/api/auth/login",{email,password})
    localStorage.setItem("token", data.token)
    setToken(data.token)
    setUser(data.user)
  }
  const register = async (name,email,password,role)=>{
    await client.post("/api/auth/register",{name,email,password,role})
    await login(email,password)
  }
  const logout = ()=>{
    localStorage.removeItem("token")
    setToken(null)
    setUser(null)
  }
  return <AuthContext.Provider value={{user,token,login,register,logout}}>{children}</AuthContext.Provider>
}
export function useAuth(){
  return useContext(AuthContext)
}
