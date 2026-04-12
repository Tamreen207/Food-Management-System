export const formatPrice = (amount) => `₹${Number(amount || 0).toFixed(2)}`

export const calculateCartTotal = (items = []) => {
	return items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0)
}
