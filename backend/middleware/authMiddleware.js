import { findUserById } from "../models/userModel.js"
import { verifyAccessToken } from "../utils/tokenUtils.js"

export const protect = (req, res, next) => {
	const authHeader = req.headers.authorization
	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return res.status(401).json({ message: "Authorization token is required" })
	}

	try {
		const token = authHeader.split(" ")[1]
		const decoded = verifyAccessToken(token)
		const user = findUserById(decoded.id)

		if (!user) {
			return res.status(401).json({ message: "Invalid or expired token" })
		}

		req.user = user
		return next()
	} catch {
		return res.status(401).json({ message: "Invalid or expired token" })
	}
}

export const authorize = (...roles) => {
	return (req, res, next) => {
		if (!req.user || !roles.includes(req.user.role)) {
			return res.status(403).json({ message: "Forbidden" })
		}

		return next()
	}
}
