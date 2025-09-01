import { Router } from "express"
import { listAllExpenses } from "../controllers/admin.controller.js"
import { auth } from "../middleware/auth.js"
import { requireRole } from "../middleware/roles.js"
const router = Router()
router.use(auth, requireRole("admin"))
router.get("/expenses", listAllExpenses)
export default router
