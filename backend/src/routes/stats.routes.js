import { Router } from "express"
import { userStats } from "../controllers/stats.controller.js"
import { auth } from "../middleware/auth.js"
const router = Router()
router.use(auth)
router.get("/self", userStats)
export default router
