import { request } from "./api"

export const createOrder = (data) => {
	return request("/orders", {
		method: "POST",
		body: JSON.stringify(data),
	})
}

export const getOrders = () => {
	return request("/orders", { method: "GET" })
}