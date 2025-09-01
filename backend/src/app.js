import express from "express"
import cors from "cors"
import path from "path"
import { fileURLToPath } from "url"
import authRoutes from "./routes/auth.routes.js"
import expenseRoutes from "./routes/expense.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import statsRoutes from "./routes/stats.routes.js"
import swaggerUi from "swagger-ui-express"

const app = express()
app.use(cors())
app.use(express.json())

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const openapiPath = path.join(__dirname, "docs", "openapi.json")

app.get("/openapi.json", (req, res) => res.sendFile(openapiPath))
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(null, {
  swaggerOptions: { url: "/openapi.json" }
}))

app.use("/api/auth", authRoutes)
app.use("/api/expenses", expenseRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/stats", statsRoutes)

app.get("/api/health", (req, res) => res.json({ status: "ok" }))

export default app
