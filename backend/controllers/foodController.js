import { addFood, deleteFood, editFood, getFoods } from "../services/foodService.js"

export const fetchFoods = (req, res, next) => {
	try {
		const foods = getFoods(req.query)
		return res.json(foods)
	} catch (error) {
		return next(error)
	}
}

export const createFood = (req, res, next) => {
	try {
		const food = addFood(req.body)
		return res.status(201).json({ message: "Food item created", food })
	} catch (error) {
		return next(error)
	}
}

export const updateFood = (req, res, next) => {
	try {
		const food = editFood(req.params.id, req.body)
		return res.json({ message: "Food item updated", food })
	} catch (error) {
		return next(error)
	}
}

export const removeFood = (req, res, next) => {
	try {
		deleteFood(req.params.id)
		return res.json({ message: "Food item deleted" })
	} catch (error) {
		return next(error)
	}
}