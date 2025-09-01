import { Router } from "express"
import { createExpense, listExpenses, getExpense, updateExpense, deleteExpense } from "../controllers/expense.controller.js"
import { auth } from "../middleware/auth.js"
const router = Router()
router.use(auth)
router.get("/", listExpenses)
router.post("/", createExpense)
router.get("/:id", getExpense)
router.put("/:id", updateExpense)
router.delete("/:id", deleteExpense)
export default router
