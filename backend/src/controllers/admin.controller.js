import Expense from "../models/Expense.js"
import User from "../models/User.js"
export async function listAllExpenses(req,res){
  try{
    const {page=1,limit=20} = req.query
    const skip = (parseInt(page)-1)*parseInt(limit)
    const items = await Expense.find({}).populate("user","name email role").sort({date:-1}).skip(skip).limit(parseInt(limit))
    const total = await Expense.countDocuments({})
    res.json({items,total,page:parseInt(page),limit:parseInt(limit)})
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
