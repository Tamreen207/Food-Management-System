import { useState } from "react"
import { loginUser } from "../services/authService"

export default function AdminLogin() {
	const [credentials, setCredentials] = useState({ email: "", password: "" })
	const [message, setMessage] = useState("Admin login")

	const onSubmit = async (event) => {
		event.preventDefault()
		try {
			const result = await loginUser(credentials)
			if (result.user.role !== "admin") {
				setMessage("Account logged in, but not an admin")
				return
			}

			setMessage("Admin authenticated")
			setCredentials({ email: "", password: "" })
		} catch (error) {
			setMessage(error.message)
		}
	}

	return (
		<form onSubmit={onSubmit} style={{ display: "grid", gap: "8px", maxWidth: "320px", padding: "12px" }}>
			<h3 style={{ margin: 0 }}>Admin Login</h3>
			<input
				type="email"
				placeholder="Email"
				value={credentials.email}
				onChange={(event) => setCredentials((prev) => ({ ...prev, email: event.target.value }))}
				required
			/>
			<input
				type="password"
				placeholder="Password"
				value={credentials.password}
				onChange={(event) => setCredentials((prev) => ({ ...prev, password: event.target.value }))}
				required
			/>
			<button type="submit">Login</button>
			<p style={{ margin: 0 }}>{message}</p>
		</form>
	)
}
