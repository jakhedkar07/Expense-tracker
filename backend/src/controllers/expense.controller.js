import Expense from "../models/Expense.js"
export async function createExpense(req,res){
  try{
    const {amount,category,description,date} = req.body
    if(amount==null || !category || !date) return res.status(400).json({message:"Invalid input"})
    const doc = await Expense.create({user:req.user.id,amount,category,description:description||"",date:new Date(date)})
    res.status(201).json(doc)
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
export async function listExpenses(req,res){
  try{
    const {category,start,end,page=1,limit=10} = req.query
    const q = { user: req.user.id }
    if(category) q.category = category
    if(start || end){
      q.date = {}
      if(start) q.date.$gte = new Date(start)
      if(end) q.date.$lte = new Date(end)
    }
    const skip = (parseInt(page)-1)*parseInt(limit)
    const [items,total] = await Promise.all([
      Expense.find(q).sort({date:-1}).skip(skip).limit(parseInt(limit)),
      Expense.countDocuments(q)
    ])
    res.json({items,total,page:parseInt(page),limit:parseInt(limit)})
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
export async function getExpense(req,res){
  try{
    const doc = await Expense.findOne({_id:req.params.id, user:req.user.id})
    if(!doc) return res.status(404).json({message:"Not found"})
    res.json(doc)
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
export async function updateExpense(req,res){
  try{
    const updates = {}
    if("amount" in req.body) updates.amount = req.body.amount
    if("category" in req.body) updates.category = req.body.category
    if("description" in req.body) updates.description = req.body.description
    if("date" in req.body) updates.date = new Date(req.body.date)
    const doc = await Expense.findOneAndUpdate({_id:req.params.id, user:req.user.id}, updates, {new:true})
    if(!doc) return res.status(404).json({message:"Not found"})
    res.json(doc)
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
export async function deleteExpense(req,res){
  try{
    const doc = await Expense.findOneAndDelete({_id:req.params.id, user:req.user.id})
    if(!doc) return res.status(404).json({message:"Not found"})
    res.json({message:"Deleted"})
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
