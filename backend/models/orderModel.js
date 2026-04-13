import db from "../config/db.js"

const getOrderItems = (orderId) => {
  return db
    .prepare(`SELECT id, order_id, food_id, name, unit_price, quantity, line_total FROM order_items WHERE order_id = ?`)
    .all(orderId)
}

const getOrderById = (id) => {
  const order = db.prepare(`SELECT * FROM orders WHERE id = ?`).get(id)
  if (!order) return null

  return {
    ...order,
    items: getOrderItems(order.id),
  }
}

export const createOrder = ({ user_id, items, total_price, status = "pending" }) => {
  const insertOrder = db.prepare(
    `INSERT INTO orders (user_id, total_price, status)
     VALUES (?, ?, ?)`
  )

  const insertItem = db.prepare(
    `INSERT INTO order_items (order_id, food_id, name, unit_price, quantity, line_total)
     VALUES (?, ?, ?, ?, ?, ?)`
  )

  const transaction = db.transaction((orderData) => {
    const result = insertOrder.run(orderData.user_id, orderData.total_price, orderData.status)
    const orderId = result.lastInsertRowid

    orderData.items.forEach((item) => {
      insertItem.run(orderId, item.food_id, item.name, item.unit_price, item.quantity, item.line_total)
    })

    return getOrderById(orderId)
  })

  return transaction({ user_id, items, total_price, status })
}

export const listOrders = () => {
  const orders = db.prepare(`SELECT * FROM orders ORDER BY created_at DESC`).all()
  return orders.map((order) => ({
    ...order,
    items: getOrderItems(order.id),
  }))
}

export const listOrdersByUser = (userId) => {
  const orders = db.prepare(`SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`).all(Number(userId))
  return orders.map((order) => ({
    ...order,
    items: getOrderItems(order.id),
  }))
}

export const updateOrderStatusById = (id, status) => {
  const stmt = db.prepare(`UPDATE orders SET status = ? WHERE id = ?`)
  const result = stmt.run(status, id)
  return result.changes ? getOrderById(id) : null
}
