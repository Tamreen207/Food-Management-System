export const AppError = (message, statusCode = 400) => {
	const error = new Error(message)
	error.statusCode = statusCode
	return error
}

export const pickUserResponse = (user) => {
	const { password, ...safeUser } = user
	return safeUser
}

export const formatCurrency = (value) => {
	return `₹${Number(value || 0).toFixed(2)}`
}