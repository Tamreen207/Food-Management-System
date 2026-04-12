import ManageFoods from "./ManageFoods"
import ManageOrders from "./ManageOrders"
import ManageUsers from "./ManageUsers"

export default function AdminDashboard() {
	return (
		<div style={{ padding: "16px", display: "grid", gap: "14px" }}>
			<h1 style={{ margin: 0 }}>Admin Dashboard</h1>
			<section style={{ border: "1px solid", borderRadius: "10px", padding: "12px" }}>
				<ManageFoods />
			</section>
			<section style={{ border: "1px solid", borderRadius: "10px", padding: "12px" }}>
				<ManageOrders />
			</section>
			<section style={{ border: "1px solid", borderRadius: "10px", padding: "12px" }}>
				<ManageUsers />
			</section>
		</div>
	)
}