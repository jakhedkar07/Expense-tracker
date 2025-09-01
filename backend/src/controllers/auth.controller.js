import jwt from "jsonwebtoken"
import User from "../models/User.js"
export async function register(req,res){
  try{
    const {name,email,password,role} = req.body
    if(!name || !email || !password) return res.status(400).json({message:"Invalid input"})
    const exists = await User.findOne({email})
    if(exists) return res.status(409).json({message:"Email exists"})
    const user = await User.create({name,email,password,role: role==="admin" ? "admin" : "user"})
    res.status(201).json({id:user._id,name:user.name,email:user.email,role:user.role})
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
export async function login(req,res){
  try{
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user) return res.status(401).json({message:"Invalid credentials"})
    const ok = await user.comparePassword(password)
    if(!ok) return res.status(401).json({message:"Invalid credentials"})
    const token = jwt.sign({id:user._id,role:user.role,name:user.name,email:user.email}, process.env.JWT_SECRET, {expiresIn:"7d"})
    res.json({token, user:{id:user._id,name:user.name,email:user.email,role:user.role}})
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
