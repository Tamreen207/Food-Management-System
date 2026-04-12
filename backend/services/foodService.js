import {
	createFood,
	listFoods,
	removeFoodById,
	updateFoodById,
} from "../models/foodModel.js"
import { AppError } from "../utils/helpers.js"

export const getFoods = (query) => {
	return listFoods(query)
}

export const addFood = (payload) => {
	const { name, description, price, category, image_url } = payload
	if (!name || !description || !category || !image_url) {
		throw AppError("All food fields are required", 400)
	}

	if (!Number(price) || Number(price) <= 0) {
		throw AppError("Price must be a positive number", 400)
	}

	return createFood({ name, description, price, category, image_url })
}

export const editFood = (id, payload) => {
	const updated = updateFoodById(id, payload)
	if (!updated) {
		throw AppError("Food item not found", 404)
	}

	return updated
}

export const deleteFood = (id) => {
	const removed = removeFoodById(id)
	if (!removed) {
		throw AppError("Food item not found", 404)
	}
}
