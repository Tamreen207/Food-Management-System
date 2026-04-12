import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import Database from "better-sqlite3"
import bcrypt from "bcryptjs"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.join(__dirname, "../../database/food_management.db")
const schemaPath = path.join(__dirname, "../../database/schema.sql")

const schema = fs.readFileSync(schemaPath, "utf-8")
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath)
}

const db = new Database(dbPath)
db.pragma("foreign_keys = ON")

db.exec(schema)

const adminEmail = "admin@foodms.com"
const adminExists = db.prepare(`SELECT 1 FROM users WHERE email = ?`).get(adminEmail)
if (!adminExists) {
  const password = bcrypt.hashSync("Admin@123", 10)
  db.prepare(
    `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, ?)`
  ).run("System Admin", adminEmail, password, "admin")
}

const foodsCount = db.prepare(`SELECT COUNT(1) AS count FROM foods`).get().count
if (foodsCount === 0) {
  const insertFood = db.prepare(
    `INSERT INTO foods (name, description, price, category, image_url, rating, is_available)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )

  const seedFoods = [
    [
      "Paneer Tikka Bowl",
      "Grilled paneer with rice, veggies, and mint yogurt.",
      220,
      "Indian",
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
      4.7,
      1,
    ],
    [
      "Veggie Pasta",
      "Whole wheat pasta in creamy tomato basil sauce.",
      180,
      "Italian",
      "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?auto=format&fit=crop&w=900&q=80",
      4.5,
      1,
    ],
    [
      "Chicken Salad",
      "Fresh greens, grilled chicken, olives, and citrus dressing.",
      210,
      "Healthy",
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80",
      4.6,
      1,
    ],
  ]

  seedFoods.forEach((food) => {
    insertFood.run(...food)
  })
}

console.log("SQLite database initialized at", dbPath)
