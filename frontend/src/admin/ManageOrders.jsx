import { useEffect, useState } from "react"
import { getOrders } from "../services/orderService"
import { request } from "../services/api"

export default function ManageOrders() {
	const [orders, setOrders] = useState([])
	const [statusText, setStatusText] = useState("Loading orders...")

	const loadOrders = async () => {
		try {
			const data = await getOrders()
			setOrders(data)
			setStatusText("Orders loaded")
		} catch (error) {
			setStatusText(error.message)
		}
	}

	useEffect(() => {
		loadOrders()
	}, [])

	const updateStatus = async (id, status) => {
		try {
			await request(`/orders/${id}/status`, {
				method: "PATCH",
				body: JSON.stringify({ status }),
			})
			await loadOrders()
			setStatusText("Order status updated")
		} catch (error) {
			setStatusText(error.message)
		}
	}

	return (
		<div style={{ display: "grid", gap: "10px" }}>
			<h2 style={{ margin: 0 }}>Manage Orders</h2>
			<p style={{ margin: 0 }}>{statusText}</p>
			{orders.map((order) => (
				<div key={order.id} style={{ border: "1px solid", borderRadius: "8px", padding: "10px" }}>
					<p style={{ margin: 0 }}>Order #{order.id}</p>
					<p style={{ margin: 0 }}>Status: {order.status}</p>
					<p style={{ margin: 0 }}>Total: ₹{order.total_price}</p>
					<div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
						<button type="button" onClick={() => updateStatus(order.id, "preparing")}>Preparing</button>
						<button type="button" onClick={() => updateStatus(order.id, "delivered")}>Delivered</button>
					</div>
				</div>
			))}
		</div>
	)
}
