const store = {
	users: [],
	foods: [
		{
			id: 1,
			name: "Paneer Tikka Bowl",
			description: "Grilled paneer with rice, veggies, and mint yogurt.",
			price: 220,
			category: "Indian",
			image_url:
				"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
			rating: 4.7,
			is_available: true,
			created_at: new Date().toISOString(),
		},
		{
			id: 2,
			name: "Veggie Pasta",
			description: "Whole wheat pasta in creamy tomato basil sauce.",
			price: 180,
			category: "Italian",
			image_url:
				"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?auto=format&fit=crop&w=900&q=80",
			rating: 4.5,
			is_available: true,
			created_at: new Date().toISOString(),
		},
		{
			id: 3,
			name: "Chicken Salad",
			description: "Fresh greens, grilled chicken, olives, and citrus dressing.",
			price: 210,
			category: "Healthy",
			image_url:
				"https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80",
			rating: 4.6,
			is_available: true,
			created_at: new Date().toISOString(),
		},
	],
	orders: [],
	sequences: {
		userId: 1,
		foodId: 4,
		orderId: 1,
	},
}

export default store