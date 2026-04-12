import { useEffect, useState } from "react"
import { getOrders } from "../services/orderService"

export default function Orders() {
	const [orders, setOrders] = useState([])
	const [message, setMessage] = useState("Loading orders...")

	useEffect(() => {
		const loadOrders = async () => {
			try {
				const data = await getOrders()
				setOrders(data)
				setMessage("Orders loaded")
			} catch (error) {
				setMessage(error.message)
			}
		}

		loadOrders()
	}, [])

	return (
		<div style={{ padding: "16px", display: "grid", gap: "10px" }}>
			<h2 style={{ margin: 0 }}>Orders</h2>
			<p style={{ margin: 0 }}>{message}</p>
			{orders.map((order) => (
				<div key={order.id} style={{ border: "1px solid", borderRadius: "8px", padding: "10px" }}>
					<p style={{ margin: 0 }}>Order #{order.id}</p>
					<p style={{ margin: 0 }}>Status: {order.status}</p>
					<p style={{ margin: 0 }}>Total: ₹{order.total_price}</p>
				</div>
			))}
		</div>
	)
}
