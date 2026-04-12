import { useState } from "react"
import { loginUser } from "../services/authService"

export default function Login() {

	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [message, setMessage] = useState("Login to continue")

	const login = async () => {
		try {
			const result = await loginUser({ email, password })
			setMessage(`Welcome ${result.user.name}`)
			setEmail("")
			setPassword("")
		} catch (error) {
			setMessage(error.message)
		}
	}

	return (

		<div style={{ display: "grid", gap: "8px", maxWidth: "320px" }}>

			<input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
			<input placeholder="password" value={password} type="password" onChange={(e) => setPassword(e.target.value)} />

			<button onClick={login}>Login</button>
			<p>{message}</p>

		</div>

	)
}