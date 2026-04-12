import { request } from "./api"

export const getFoods = () => {
	return request("/foods", { method: "GET" })
}

export const addFood = (food) => {
	return request("/foods", {
		method: "POST",
		body: JSON.stringify(food),
	})
}