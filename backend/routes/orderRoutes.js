import { Router } from "express"
import {
	fetchOrders,
	placeOrder,
	updateOrderStatus,
} from "../controllers/orderController.js"
import { authorize, protect } from "../middleware/authMiddleware.js"

const router = Router()

router.use(protect)
router.post("/", placeOrder)
router.get("/", fetchOrders)
router.patch("/:id/status", authorize("admin"), updateOrderStatus)

export default router