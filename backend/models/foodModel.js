import store from "../config/db.js"

export const listFoods = ({ category, q }) => {
	const normalizedQ = q?.trim().toLowerCase()
	const normalizedCategory = category?.trim().toLowerCase()

	return store.foods.filter((food) => {
		const categoryMatch = normalizedCategory
			? food.category.toLowerCase() === normalizedCategory
			: true
		const queryMatch = normalizedQ
			? `${food.name} ${food.description}`.toLowerCase().includes(normalizedQ)
			: true

		return categoryMatch && queryMatch
	})
}

export const findFoodById = (id) => {
	return store.foods.find((food) => food.id === Number(id))
}

export const createFood = ({ name, description, price, category, image_url }) => {
	const food = {
		id: store.sequences.foodId++,
		name,
		description,
		price: Number(price),
		category,
		image_url,
		rating: 0,
		is_available: true,
		created_at: new Date().toISOString(),
	}

	store.foods.push(food)
	return food
}

export const updateFoodById = (id, payload) => {
	const food = findFoodById(id)
	if (!food) {
		return null
	}

	Object.assign(food, payload)
	return food
}

export const removeFoodById = (id) => {
	const index = store.foods.findIndex((food) => food.id === Number(id))
	if (index === -1) {
		return false
	}

	store.foods.splice(index, 1)
	return true
}
