import express from "express"
import cors from "cors"
import authRoutes from "./routes/authRoutes.js"
import foodRoutes from "./routes/foodRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import { errorHandler, notFound } from "./middleware/errorMiddleware.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/health", (req, res) => {
	res.json({ status: "ok", message: "Backend is running" })
})

app.use("/api/auth", authRoutes)
app.use("/api/foods", foodRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/users", userRoutes)

app.use(notFound)
app.use(errorHandler)

export default app