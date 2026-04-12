import { Router } from "express"
import {
	createFood,
	fetchFoods,
	removeFood,
	updateFood,
} from "../controllers/foodController.js"
import { authorize, protect } from "../middleware/authMiddleware.js"

const router = Router()

router.get("/", fetchFoods)
router.post("/", protect, authorize("admin"), createFood)
router.put("/:id", protect, authorize("admin"), updateFood)
router.delete("/:id", protect, authorize("admin"), removeFood)

export default router