import { findUserById, listUsers } from "../models/userModel.js"
import { AppError, pickUserResponse } from "../utils/helpers.js"

export const getProfile = (req, res) => {
	return res.json(pickUserResponse(req.user))
}

export const getUsers = (req, res) => {
	return res.json(listUsers())
}

export const getUserById = (req, res, next) => {
	try {
		const user = findUserById(req.params.id)
		if (!user) {
			throw AppError("User not found", 404)
		}

		return res.json(pickUserResponse(user))
	} catch (error) {
		return next(error)
	}
}
