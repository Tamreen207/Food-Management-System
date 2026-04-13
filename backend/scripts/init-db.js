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
    ["Chicken Burger", "Delicious Chicken Burger from our Fast Food menu.", 179, "Fast Food", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Veg Pizza", "Veg Pizza with fresh vegetables and cheese.", 219, "Fast Food", "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Cheese Burst Pizza", "Cheese Burst Pizza loaded with extra cheese.", 239, "Fast Food", "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Zinger Burger", "Spicy Zinger Burger with crispy chicken patty.", 199, "Fast Food", "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80", 4.7, 1],
    ["Loaded Chicken Wrap", "Loaded Chicken Wrap with fresh veggies and sauce.", 169, "Fast Food", "https://images.unsplash.com/photo-1565299585323-38174c4a6471?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["French Fries", "Crispy French Fries served hot and salty.", 119, "Fast Food", "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Peri Peri Wings", "Spicy Peri Peri Wings with a crispy coating.", 229, "Fast Food", "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80", 4.8, 1],
    ["Veg Tandoori Sandwich", "Veg Tandoori Sandwich with spiced paneer.", 139, "Fast Food", "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Crispy Chicken Roll", "Crispy Chicken Roll with spicy filling.", 159, "Fast Food", "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Masala Corn Cup", "Masala Corn Cup with tangy masala seasoning.", 99, "Fast Food", "https://images.unsplash.com/photo-1513618827672-0d7f3fcf819f?auto=format&fit=crop&w=900&q=80", 4.2, 1],
    ["Gulab Jamun", "Sweet Gulab Jamun with rich syrup.", 119, "Desserts", "https://upload.wikimedia.org/wikipedia/commons/6/6a/Gulab_jamun.jpg", 4.8, 1],
    ["Chocolate Brownie", "Warm Chocolate Brownie with a gooey center.", 149, "Desserts", "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80", 4.7, 1],
    ["Vanilla Ice Cream", "Classic Vanilla Ice Cream scoop.", 99, "Desserts", "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Rasmalai", "Creamy Rasmalai soaked in sweet milk.", 139, "Desserts", "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Cheesecake", "Smooth Cheesecake with a buttery crust.", 189, "Desserts", "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80", 4.8, 1],
    ["Mango Mousse", "Tropical Mango Mousse dessert.", 159, "Desserts", "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Fruit Custard", "Fruit Custard with seasonal fruits.", 129, "Desserts", "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Kesar Kulfi", "Rich Kesar Kulfi with saffron flavor.", 109, "Desserts", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Red Velvet Pastry", "Soft Red Velvet Pastry with cream cheese.", 129, "Desserts", "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Caramel Pudding", "Creamy Caramel Pudding dessert.", 119, "Desserts", "https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Coke", "Cold Coke to refresh your meal.", 49, "Beverages", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80", 4.2, 1],
    ["Cold Coffee", "Chilled Cold Coffee with cream.", 109, "Beverages", "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Blue Lagoon", "Blue Lagoon mocktail with tropical flavor.", 139, "Beverages", "https://images.unsplash.com/photo-1571197119738-26123cb0f47e?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Mango Shake", "Fresh Mango Shake with creamy texture.", 129, "Beverages", "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Lemon Mint Cooler", "Refreshing Lemon Mint Cooler.", 99, "Beverages", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Watermelon Juice", "Fresh Watermelon Juice.", 99, "Beverages", "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Masala Chaas", "Spiced Masala Chaas beverage.", 79, "Beverages", "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=900&q=80", 4.2, 1],
    ["Sweet Lassi", "Creamy Sweet Lassi.", 89, "Beverages", "https://images.unsplash.com/photo-1551024709-8f23befc6cf7?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Iced Tea", "Chilled Iced Tea with lemon.", 99, "Beverages", "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Strawberry Smoothie", "Strawberry Smoothie with fresh fruit.", 149, "Beverages", "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Chicken Biryani", "Aromatic Chicken Biryani with spices.", 289, "Rice & Biryani", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80", 4.9, 1],
    ["Mutton Biryani", "Rich Mutton Biryani with tender meat.", 339, "Rice & Biryani", "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?auto=format&fit=crop&w=900&q=80", 4.8, 1],
    ["Paneer Biryani", "Paneer Biryani packed with spices.", 249, "Rice & Biryani", "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Egg Biryani", "Flavorful Egg Biryani with aromatic rice.", 219, "Rice & Biryani", "https://images.unsplash.com/photo-1604908177522-040f1a7f67f9?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Veg Pulao", "Vegetable Pulao with seasonal veggies.", 189, "Rice & Biryani", "https://images.unsplash.com/photo-1596797038530-2c107aaebc41?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Jeera Rice", "Fragrant Jeera Rice.", 149, "Rice & Biryani", "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=900&q=80", 4.2, 1],
    ["Prawn Biryani", "Prawn Biryani with succulent seafood.", 329, "Rice & Biryani", "https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=900&q=80", 4.7, 1],
    ["Mushroom Rice", "Mushroom Rice with earthy flavors.", 199, "Rice & Biryani", "https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Kebab Rice Bowl", "Kebab Rice Bowl with juicy kebab pieces.", 259, "Rice & Biryani", "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Hyderabadi Veg Biryani", "Hyderabadi Veg Biryani with aromatic spices.", 239, "Rice & Biryani", "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Veg Sandwich", "Veg Sandwich with fresh veggies.", 129, "Snacks", "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Chicken Nuggets", "Crispy Chicken Nuggets.", 169, "Snacks", "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Samosa", "Hot Samosa with spicy potato filling.", 79, "Snacks", "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Paneer Tikka", "Paneer Tikka with smoky spices.", 199, "Snacks", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Fish Fingers", "Golden Fish Fingers.", 219, "Snacks", "https://images.unsplash.com/photo-1534938665420-4193effeacc4?auto=format&fit=crop&w=900&q=80", 4.5, 1],
    ["Onion Rings", "Crispy Onion Rings.", 109, "Snacks", "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80", 4.3, 1],
    ["Chicken Popcorn", "Chicken Popcorn bites.", 189, "Snacks", "https://images.unsplash.com/photo-1626645738196-c2a72c7d6e5e?auto=format&fit=crop&w=900&q=80", 4.7, 1],
    ["Cheese Balls", "Melty Cheese Balls.", 149, "Snacks", "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=80", 4.4, 1],
    ["Prawn Tempura", "Prawn Tempura with crisp batter.", 249, "Snacks", "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80", 4.6, 1],
    ["Nachos with Dip", "Nachos served with creamy dip.", 139, "Snacks", "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80", 4.3, 1],
  ]

  seedFoods.forEach((food) => {
    insertFood.run(...food)
  })
}

console.log("SQLite database initialized at", dbPath)
