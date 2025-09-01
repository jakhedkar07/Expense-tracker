import mongoose from "mongoose"
import Expense from "../models/Expense.js"
function ymKey(d){
  const y = d.getFullYear()
  const m = d.getMonth()+1
  return y+"-"+String(m).padStart(2,"0")
}
function monthRange(date){
  const start = new Date(date.getFullYear(), date.getMonth(), 1)
  const end = new Date(date.getFullYear(), date.getMonth()+1, 0, 23, 59, 59, 999)
  return {start, end}
}
export async function userStats(req,res){
  try{
    const userId = new mongoose.Types.ObjectId(req.user.id)
    const topDays = await Expense.aggregate([
      { $match: { user: userId } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } }, total: { $sum: "$amount" } } },
      { $sort: { total: -1 } },
      { $limit: 3 }
    ])
    const now = new Date()
    const m1 = new Date(now.getFullYear(), now.getMonth()-1, 1)
    const m2 = new Date(now.getFullYear(), now.getMonth()-2, 1)
    const m3 = new Date(now.getFullYear(), now.getMonth()-3, 1)
    const {start:start1, end:end1} = monthRange(m1)
    const {start:start2, end:end2} = monthRange(m2)
    const {start:start3, end:end3} = monthRange(m3)
    async function totalBetween(a,b){
      const arr = await Expense.aggregate([
        { $match: { user: userId, date: { $gte: a, $lte: b } } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ])
      return arr.length ? arr[0].total : 0
    }
    const lastMonthTotal = await totalBetween(start1, end1)
    const prevMonthTotal = await totalBetween(start2, end2)
    const olderMonthTotal = await totalBetween(start3, end3)
    const momChange = prevMonthTotal===0 ? null : ((lastMonthTotal - prevMonthTotal) / prevMonthTotal) * 100
    const predictedNextMonth = (lastMonthTotal + prevMonthTotal + olderMonthTotal) / 3
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth()-5, 1)
    const monthly = await Expense.aggregate([
      { $match: { user: userId, date: { $gte: sixMonthsAgo, $lte: now } } },
      { $group: { _id: { y: { $year: "$date" }, m: { $month: "$date" } }, total: { $sum: "$amount" } } },
      { $sort: { "_id.y": 1, "_id.m": 1 } }
    ])
    const monthlySeries = monthly.map(x=>({ month: String(x._id.y)+"-"+String(x._id.m).padStart(2,"0"), total: x.total }))
    res.json({ topDays, momChange, predictedNextMonth, lastMonthTotal, prevMonthTotal, monthlySeries })
  }catch(e){
    res.status(500).json({message:"Server error"})
  }
}
