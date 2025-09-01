import dotenv from "dotenv"
dotenv.config()
import app from "./app.js"
import { connectDB } from "./config/db.js"
import User from "./models/User.js"
const port = process.env.PORT || 4000
const uri = process.env.MONGO_URI
async function seed(){
  const u = await User.findOne({email:"user@example.com"})
  if(!u){
    await User.create({name:"User",email:"user@example.com",password:"Pass@123",role:"user"})
  }
  const a = await User.findOne({email:"admin@example.com"})
  if(!a){
    await User.create({name:"Admin",email:"admin@example.com",password:"Pass@123",role:"admin"})
  }
}
async function start(){
  await connectDB(uri)
  await seed()
  app.listen(port, ()=>{})
}
start()
