import Link from "next/link";
import { useEffect, useState } from "react";
import { getAuthUser, request } from "../src/services/api";

const initialFood = {
  name: "",
  description: "",
  price: "",
  category: "",
  image_url: "",
};

export default function AdminPage() {
  const [foods, setFoods] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("Loading admin data...");
  const [foodForm, setFoodForm] = useState(initialFood);
  const [editingFoodId, setEditingFoodId] = useState(null);

  const user = getAuthUser();
  const isAdmin = user?.role === "admin";

  const loadAdminData = async () => {
    try {
      const [foodsData, usersData, ordersData] = await Promise.all([
        request("/foods", { method: "GET" }),
        request("/users", { method: "GET" }),
        request("/orders", { method: "GET" }),
      ]);

      setFoods(foodsData);
      setUsers(usersData);
      setOrders(ordersData);
      setMessage("Admin data loaded");
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  const createFood = async (event) => {
    event.preventDefault();
    try {
      await request("/foods", { method: "POST", body: JSON.stringify(foodForm) });
      setFoodForm(initialFood);
      await loadAdminData();
      setMessage("Food created successfully");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const startEditFood = (food) => {
    setEditingFoodId(food.id);
    setFoodForm({
      name: food.name || "",
      description: food.description || "",
      price: food.price || "",
      category: food.category || "",
      image_url: food.image_url || "",
    });
    setMessage(`Editing food item #${food.id}`);
  };

  const updateFood = async (event) => {
    event.preventDefault();
    try {
      await request(`/foods/${editingFoodId}`, { method: "PUT", body: JSON.stringify(foodForm) });
      setEditingFoodId(null);
      setFoodForm(initialFood);
      await loadAdminData();
      setMessage("Food updated successfully");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteFood = async (foodId) => {
    try {
      await request(`/foods/${foodId}`, { method: "DELETE" });
      await loadAdminData();
      setMessage(`Food item #${foodId} deleted`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!isAdmin) {
    return (
      <main className="container">
        <header className="page-header">
          <h1>Admin Panel</h1>
          <Link href="/">Home</Link>
        </header>
        <section className="card">Admin access required. Login with admin credentials first.</section>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Admin Panel</h1>
        <div className="inline-actions">
          <Link href="/">Home</Link>
          <Link href="/orders">Orders</Link>
        </div>
      </header>

      <section className="card">{message}</section>

      <section className="card">
        <h3>Admin Panel Features</h3>
        <p>Add Food Item, Edit Food Item, Delete Food Item, Manage Categories, Manage Orders, Manage Users, View Sales Analytics.</p>
      </section>

      <form className="card" onSubmit={editingFoodId ? updateFood : createFood}>
        <h3>{editingFoodId ? `Edit Food #${editingFoodId}` : "Add Food Item"}</h3>
        <input placeholder="Name" value={foodForm.name} onChange={(e) => setFoodForm((prev) => ({ ...prev, name: e.target.value }))} required />
        <textarea placeholder="Description" value={foodForm.description} onChange={(e) => setFoodForm((prev) => ({ ...prev, description: e.target.value }))} required />
        <input placeholder="Price" type="number" value={foodForm.price} onChange={(e) => setFoodForm((prev) => ({ ...prev, price: e.target.value }))} required />
        <input placeholder="Category" value={foodForm.category} onChange={(e) => setFoodForm((prev) => ({ ...prev, category: e.target.value }))} required />
        <input placeholder="Image URL" value={foodForm.image_url} onChange={(e) => setFoodForm((prev) => ({ ...prev, image_url: e.target.value }))} required />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="submit">{editingFoodId ? "Update Food Item" : "Add Food Item"}</button>
          {editingFoodId ? (
            <button
              type="button"
              onClick={() => {
                setEditingFoodId(null);
                setFoodForm(initialFood);
                setMessage("Edit cancelled");
              }}
            >
              Cancel Edit
            </button>
          ) : null}
        </div>
      </form>

      <section className="three-col-grid">
        <article className="card"><h3>Total Foods</h3><p>{foods.length}</p></article>
        <article className="card"><h3>Total Users</h3><p>{users.length}</p></article>
        <article className="card"><h3>Total Orders</h3><p>{orders.length}</p></article>
      </section>

      <section className="card">
        <h3>Manage Categories</h3>
        <p>{Array.from(new Set(foods.map((food) => food.category).filter(Boolean))).join(", ") || "No categories found"}</p>
      </section>

      <section className="card">
        <h3>Manage Orders</h3>
        <p>Open orders: {orders.filter((order) => order.status !== "delivered").length}</p>
        <p>Delivered orders: {orders.filter((order) => order.status === "delivered").length}</p>
      </section>

      <section className="card">
        <h3>Manage Users</h3>
        <p>Admins: {users.filter((item) => item.role === "admin").length}</p>
        <p>Customers: {users.filter((item) => item.role !== "admin").length}</p>
      </section>

      <section className="card">
        <h3>View Sales Analytics</h3>
        <p>Total Revenue: ₹{orders.reduce((sum, order) => sum + Number(order.total_price || 0), 0)}</p>
        <p>Average Order Value: ₹{orders.length ? Math.round(orders.reduce((sum, order) => sum + Number(order.total_price || 0), 0) / orders.length) : 0}</p>
      </section>

      <section className="two-col-grid">
        {foods.slice(0, 10).map((food) => (
          <article key={food.id} className="card">
            <h3>{food.name}</h3>
            <p>Category: {food.category}</p>
            <p>Price: ₹{food.price}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => startEditFood(food)}>Edit Food Item</button>
              <button type="button" onClick={() => deleteFood(food.id)}>Delete Food Item</button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
