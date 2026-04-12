import bcrypt from "bcryptjs"
import { createUser, findUserByEmail } from "../models/userModel.js"
import { AppError, pickUserResponse } from "../utils/helpers.js"
import { createAccessToken } from "../utils/tokenUtils.js"

export const register = (req, res, next) => {
	try {
		const { name, email, password } = req.body
		if (!name || !email || !password) {
			throw AppError("Name, email, and password are required", 400)
		}

		if (findUserByEmail(email)) {
			throw AppError("Email is already registered", 409)
		}

		const hashedPassword = bcrypt.hashSync(password, 10)
		const user = createUser({ name, email, password: hashedPassword })
		const token = createAccessToken({ id: user.id, role: user.role })

		return res.status(201).json({
			message: "User registered successfully",
			token,
			user: pickUserResponse(user),
		})
	} catch (error) {
		return next(error)
	}
}

export const login = (req, res, next) => {
	try {
		const { email, password } = req.body
		if (!email || !password) {
			throw AppError("Email and password are required", 400)
		}

		const user = findUserByEmail(email)
		if (!user) {
			throw AppError("User not found", 404)
		}

		const isValid = bcrypt.compareSync(password, user.password)
		if (!isValid) {
			throw AppError("Invalid credentials", 401)
		}

		const token = createAccessToken({ id: user.id, role: user.role })
		return res.json({
			message: "Login successful",
			token,
			user: pickUserResponse(user),
		})
	} catch (error) {
		return next(error)
	}
}