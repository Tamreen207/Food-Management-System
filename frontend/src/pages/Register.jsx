import { useState } from "react"
import { registerUser } from "../services/authService"

export default function Register() {

	const [name, setName] = useState("")
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [message, setMessage] = useState("Register a new account")

	const register = async () => {
		try {
			await registerUser({ name, email, password })
			setMessage("Registration successful")
			setName("")
			setEmail("")
			setPassword("")
		} catch (error) {
			setMessage(error.message)
		}
	}

	return (

		<div style={{ display: "grid", gap: "8px", maxWidth: "320px" }}>

			<input placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
			<input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
			<input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

			<button onClick={register}>Register</button>
			<p>{message}</p>

		</div>

	)
}