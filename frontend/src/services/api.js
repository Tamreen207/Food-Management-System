const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

const TOKEN_KEY = "foodms_token"
const USER_KEY = "foodms_user"

export const getToken = () => {
	if (typeof window === "undefined") {
		return ""
	}

	return window.localStorage.getItem(TOKEN_KEY) || ""
}

export const getAuthUser = () => {
	if (typeof window === "undefined") {
		return null
	}

	const rawUser = window.localStorage.getItem(USER_KEY)
	if (!rawUser) {
		return null
	}

	try {
		return JSON.parse(rawUser)
	} catch {
		return null
	}
}

export const saveSession = (token, user) => {
	if (typeof window === "undefined") {
		return
	}

	window.localStorage.setItem(TOKEN_KEY, token)
	window.localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const clearSession = () => {
	if (typeof window === "undefined") {
		return
	}

	window.localStorage.removeItem(TOKEN_KEY)
	window.localStorage.removeItem(USER_KEY)
}

const shouldClearSessionForError = (status, message) => {
	if (status !== 401) {
		return false
	}

	return /invalid or expired token|invalid token user|authorization token is required/i.test(message || "")
}

export const request = async (path, options = {}) => {
	const token = getToken()

	const response = await fetch(`${API_BASE_URL}${path}`, {
		...options,
		headers: {
			"Content-Type": "application/json",
			...(token ? { Authorization: `Bearer ${token}` } : {}),
			...(options.headers || {}),
		},
	})

	const payload = await response.json()
	if (!response.ok) {
		if (typeof window !== "undefined" && shouldClearSessionForError(response.status, payload.message)) {
			clearSession()
		}

		throw new Error(payload.message || "Request failed")
	}

	return payload
}