import jwt from "jsonwebtoken"
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/jwt.js"

export const createAccessToken = (payload) => {
	return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export const verifyAccessToken = (token) => {
	return jwt.verify(token, JWT_SECRET)
}
