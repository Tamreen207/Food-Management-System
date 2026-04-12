import store from "../config/db.js"

export const createOrder = ({ user_id, items, total_price, status = "pending" }) => {
	const order = {
		id: store.sequences.orderId++,
		user_id,
		items,
		total_price,
		status,
		created_at: new Date().toISOString(),
	}

	store.orders.push(order)
	return order
}

export const listOrders = () => {
	return [...store.orders]
}

export const listOrdersByUser = (userId) => {
	return store.orders.filter((order) => order.user_id === Number(userId))
}

export const updateOrderStatusById = (id, status) => {
	const order = store.orders.find((item) => item.id === Number(id))
	if (!order) {
		return null
	}

	order.status = status
	return order
}
