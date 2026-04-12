import { request, saveSession } from "./api"

export const loginUser = async (data) => {
	const result = await request("/auth/login", {
		method: "POST",
		body: JSON.stringify(data),
	})

	saveSession(result.token, result.user)
	return result
}

export const registerUser = async (data) => {
	const result = await request("/auth/register", {
		method: "POST",
		body: JSON.stringify(data),
	})

	saveSession(result.token, result.user)
	return result
}