import { Router } from "express"
import { getProfile, getUserById, getUsers } from "../controllers/userController.js"
import { authorize, protect } from "../middleware/authMiddleware.js"

const router = Router()

router.get("/profile", protect, getProfile)
router.get("/", protect, authorize("admin"), getUsers)
router.get("/:id", protect, authorize("admin"), getUserById)

export default router
