import { getAuthUser } from "../services/api"

export default function Profile() {
	const user = getAuthUser()

	return (
		<div style={{ padding: "16px" }}>
			<h2>User Profile</h2>
			{!user ? (
				<p>No active session. Please login from the Next.js login page.</p>
			) : (
				<div style={{ border: "1px solid", borderRadius: "8px", padding: "10px", maxWidth: "320px" }}>
					<p>Name: {user.name}</p>
					<p>Email: {user.email}</p>
					<p>Role: {user.role}</p>
				</div>
			)}
		</div>
	)
}
