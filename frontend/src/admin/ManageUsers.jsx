import { useEffect, useState } from "react"
import { request } from "../services/api"

export default function ManageUsers() {
	const [users, setUsers] = useState([])
	const [message, setMessage] = useState("Loading users...")

	useEffect(() => {
		const loadUsers = async () => {
			try {
				const data = await request("/users", { method: "GET" })
				setUsers(data)
				setMessage("Users loaded")
			} catch (error) {
				setMessage(error.message)
			}
		}

		loadUsers()
	}, [])

	return (
		<div style={{ display: "grid", gap: "10px" }}>
			<h2 style={{ margin: 0 }}>Manage Users</h2>
			<p style={{ margin: 0 }}>{message}</p>
			{users.map((user) => (
				<div key={user.id} style={{ border: "1px solid", borderRadius: "8px", padding: "10px" }}>
					<p style={{ margin: 0 }}>{user.name}</p>
					<p style={{ margin: 0 }}>{user.email}</p>
					<p style={{ margin: 0 }}>Role: {user.role}</p>
				</div>
			))}
		</div>
	)
}
