import mongoose from "mongoose"
const ExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  amount: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  description: { type: String, default: "" },
  date: { type: Date, required: true }
},{ timestamps: true })
export default mongoose.model("Expense", ExpenseSchema)
