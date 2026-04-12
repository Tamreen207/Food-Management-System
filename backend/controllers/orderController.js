import {
	createOrder,
	listOrders,
	listOrdersByUser,
	updateOrderStatusById,
} from "../models/orderModel.js"
import { findFoodById } from "../models/foodModel.js"
import { AppError } from "../utils/helpers.js"

export const placeOrder = (req, res, next) => {
	try {
		const { items } = req.body
		if (!Array.isArray(items) || items.length === 0) {
			throw AppError("Order items are required", 400)
		}

		const normalizedItems = items.map((item) => {
			const food = findFoodById(item.food_id)
			if (!food) {
				throw AppError(`Food item ${item.food_id} not found`, 404)
			}

			const quantity = Number(item.quantity || 1)
			if (quantity <= 0) {
				throw AppError("Item quantity must be greater than zero", 400)
			}

			return {
				food_id: food.id,
				name: food.name,
				unit_price: food.price,
				quantity,
				line_total: Number((food.price * quantity).toFixed(2)),
			}
		})

		const total = normalizedItems.reduce((sum, item) => sum + item.line_total, 0)
		const order = createOrder({
			user_id: req.user.id,
			items: normalizedItems,
			total_price: Number(total.toFixed(2)),
		})

		return res.status(201).json({ message: "Order placed", order })
	} catch (error) {
		return next(error)
	}
}

export const fetchOrders = (req, res, next) => {
	try {
		const orders = req.user.role === "admin" ? listOrders() : listOrdersByUser(req.user.id)
		return res.json(orders)
	} catch (error) {
		return next(error)
	}
}

export const updateOrderStatus = (req, res, next) => {
	try {
		const { status } = req.body
		if (!status) {
			throw AppError("Status is required", 400)
		}

		const order = updateOrderStatusById(req.params.id, status)
		if (!order) {
			throw AppError("Order not found", 404)
		}

		return res.json({ message: "Order status updated", order })
	} catch (error) {
		return next(error)
	}
}