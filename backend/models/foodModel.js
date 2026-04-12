import db from "../config/db.js"

export const listFoods = ({ category, q }) => {
  const normalizedCategory = category?.trim().toLowerCase()
  const normalizedQ = q?.trim().toLowerCase()

  const baseQuery = `SELECT * FROM foods`
  const conditions = []
  const params = []

  if (normalizedCategory) {
    conditions.push(`LOWER(category) = ?`)
    params.push(normalizedCategory)
  }

  if (normalizedQ) {
    conditions.push(`LOWER(name || ' ' || description) LIKE ?`)
    params.push(`%${normalizedQ}%`)
  }

  const query = conditions.length
    ? `${baseQuery} WHERE ${conditions.join(" AND ")}`
    : baseQuery

  return db.prepare(query).all(...params)
}

export const findFoodById = (id) => {
  return db.prepare(`SELECT * FROM foods WHERE id = ?`).get(id)
}

export const createFood = ({ name, description, price, category, image_url }) => {
  const stmt = db.prepare(
    `INSERT INTO foods (name, description, price, category, image_url)
     VALUES (?, ?, ?, ?, ?)`
  )
  const result = stmt.run(name, description, Number(price), category, image_url)

  return {
    id: result.lastInsertRowid,
    name,
    description,
    price: Number(price),
    category,
    image_url,
    rating: 0,
    is_available: 1,
    created_at: new Date().toISOString(),
  }
}

export const updateFoodById = (id, payload) => {
  const fields = []
  const params = []

  if (payload.name !== undefined) {
    fields.push("name = ?")
    params.push(payload.name)
  }
  if (payload.description !== undefined) {
    fields.push("description = ?")
    params.push(payload.description)
  }
  if (payload.price !== undefined) {
    fields.push("price = ?")
    params.push(Number(payload.price))
  }
  if (payload.category !== undefined) {
    fields.push("category = ?")
    params.push(payload.category)
  }
  if (payload.image_url !== undefined) {
    fields.push("image_url = ?")
    params.push(payload.image_url)
  }
  if (payload.rating !== undefined) {
    fields.push("rating = ?")
    params.push(Number(payload.rating))
  }
  if (payload.is_available !== undefined) {
    fields.push("is_available = ?")
    params.push(payload.is_available ? 1 : 0)
  }

  if (fields.length === 0) {
    return findFoodById(id)
  }

  params.push(id)
  const stmt = db.prepare(`UPDATE foods SET ${fields.join(", ")} WHERE id = ?`)
  const result = stmt.run(...params)

  return result.changes ? findFoodById(id) : null
}

export const removeFoodById = (id) => {
  const stmt = db.prepare(`DELETE FROM foods WHERE id = ?`)
  const result = stmt.run(id)
  return result.changes > 0
}
