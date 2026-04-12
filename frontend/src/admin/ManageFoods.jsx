import { useEffect, useState } from "react"
import { addFood, getFoods } from "../services/foodService"

const initialForm = {
	name: "",
	description: "",
	price: "",
	category: "",
	image_url: "",
}

export default function ManageFoods() {
	const [foods, setFoods] = useState([])
	const [form, setForm] = useState(initialForm)
	const [message, setMessage] = useState("Loading food data...")

	const loadFoods = async () => {
		try {
			const data = await getFoods()
			setFoods(data)
			setMessage("Food list loaded")
		} catch (error) {
			setMessage(error.message)
		}
	}

	useEffect(() => {
		loadFoods()
	}, [])

	const onSubmit = async (event) => {
		event.preventDefault()
		try {
			await addFood(form)
			setForm(initialForm)
			await loadFoods()
			setMessage("Food added")
		} catch (error) {
			setMessage(error.message)
		}
	}

	return (
		<div style={{ display: "grid", gap: "10px" }}>
			<h2 style={{ margin: 0 }}>Manage Foods</h2>
			<p style={{ margin: 0 }}>{message}</p>
			<form onSubmit={onSubmit} style={{ display: "grid", gap: "8px", maxWidth: "420px" }}>
				<input placeholder="Name" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} required />
				<input placeholder="Description" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} required />
				<input placeholder="Price" type="number" value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} required />
				<input placeholder="Category" value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))} required />
				<input placeholder="Image URL" value={form.image_url} onChange={(event) => setForm((prev) => ({ ...prev, image_url: event.target.value }))} required />
				<button type="submit">Add Food</button>
			</form>
			<div style={{ display: "grid", gap: "8px" }}>
				{foods.map((food) => (
					<div key={food.id} style={{ border: "1px solid", borderRadius: "8px", padding: "8px" }}>
						{food.name} - ₹{food.price}
					</div>
				))}
			</div>
		</div>
	)
}
