import db from "../config/db.js"

export const createUser = ({ name, email, password, role = "user" }) => {
  const stmt = db.prepare(
    `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, ?)`
  )
  const result = stmt.run(name, email, password, role)

  return {
    id: result.lastInsertRowid,
    name,
    email,
    role,
    created_at: new Date().toISOString(),
  }
}

export const findUserByEmail = (email) => {
  return db
    .prepare(`SELECT * FROM users WHERE LOWER(email) = LOWER(?)`)
    .get(email)
}

export const findUserById = (id) => {
  return db.prepare(`SELECT * FROM users WHERE id = ?`).get(id)
}

export const listUsers = () => {
  return db
    .prepare(`SELECT id, name, email, role, created_at FROM users`)
    .all()
}
