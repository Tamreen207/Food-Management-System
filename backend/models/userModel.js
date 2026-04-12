import bcrypt from "bcryptjs"
import store from "../config/db.js"

const adminEmail = "admin@foodms.com"
const adminExists = store.users.some((user) => user.email === adminEmail)

if (!adminExists) {
	store.users.push({
		id: store.sequences.userId++,
		name: "System Admin",
		email: adminEmail,
		password: bcrypt.hashSync("Admin@123", 10),
		role: "admin",
		created_at: new Date().toISOString(),
	})
}

export const createUser = ({ name, email, password, role = "user" }) => {
	const user = {
		id: store.sequences.userId++,
		name,
		email,
		password,
		role,
		created_at: new Date().toISOString(),
	}

	store.users.push(user)
	return user
}

export const findUserByEmail = (email) => {
	return store.users.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export const findUserById = (id) => {
	return store.users.find((user) => user.id === Number(id))
}

export const listUsers = () => {
	return store.users.map(({ password, ...user }) => user)
}
