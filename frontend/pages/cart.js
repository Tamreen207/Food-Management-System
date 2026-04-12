import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getCartItems, saveCartItems } from "../src/utils/menuStorage";

const initialCartItems = [];

export default function CartPage() {
  const [items, setItems] = useState(initialCartItems);
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("No coupon applied");
  const [discountPct, setDiscountPct] = useState(0);

  useEffect(() => {
    setItems(getCartItems());
  }, []);

  useEffect(() => {
    saveCartItems(items);
  }, [items]);

  const increaseQty = (id) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));
  };

  const decreaseQty = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item))
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "FOODIE20") {
      setDiscountPct(20);
      setCouponMessage("Coupon applied: 20% OFF");
      return;
    }
    if (code === "SAVE10") {
      setDiscountPct(10);
      setCouponMessage("Coupon applied: 10% OFF");
      return;
    }
    setDiscountPct(0);
    setCouponMessage("Invalid coupon. Try FOODIE20 or SAVE10");
  };

  const bill = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = (subtotal * discountPct) / 100;
    const delivery = subtotal > 0 ? 49 : 0;
    const tax = Math.round((subtotal - discount) * 0.05);
    const total = subtotal - discount + delivery + tax;
    return { subtotal, discount, delivery, tax, total };
  }, [items, discountPct]);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Cart</h1>
        <div className="inline-actions">
          <Link href="/">Home</Link>
          <Link href="/menu">Continue Shopping</Link>
          <Link href="/orders">Orders</Link>
        </div>
      </header>

      <section className="card">
        <h3>Cart Actions</h3>
        <p>Increase Quantity, Decrease Quantity, Remove Item, Apply Coupon, View Bill, Continue Shopping, Checkout.</p>
      </section>

      <section className="two-col-grid">
        {items.length === 0 ? (
          <article className="card">
            <h3>Your cart is empty</h3>
            <p>Add items from the menu page and they will appear here.</p>
            <Link href="/menu" className="cta-link">Go to Menu</Link>
          </article>
        ) : items.map((item) => (
          <article key={item.id} className="card">
            <img src={item.image} alt={item.name} className="card-image" />
            <h3>{item.name}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Type:</strong> {item.foodType === "veg" ? "Veg" : "Non-Veg"}</p>
            <p><strong>Unit Price:</strong> ₹{item.price}</p>
            <p><strong>Quantity:</strong> {item.qty}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => increaseQty(item.id)}>+ Increase Quantity</button>
              <button type="button" onClick={() => decreaseQty(item.id)}>- Decrease Quantity</button>
              <button type="button" onClick={() => removeItem(item.id)}>Remove Item</button>
            </div>
          </article>
        ))}
      </section>

      <section className="card">
        <h3>Apply Coupon</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            value={coupon}
            onChange={(event) => setCoupon(event.target.value)}
            placeholder="Enter coupon code"
            style={{ maxWidth: 280 }}
          />
          <button type="button" onClick={applyCoupon}>Apply Coupon</button>
        </div>
        <p>{couponMessage}</p>
      </section>

      <section className="card total-card">
        <h3>View Bill</h3>
        <p><strong>Subtotal:</strong> ₹{bill.subtotal}</p>
        <p><strong>Discount:</strong> -₹{bill.discount}</p>
        <p><strong>Delivery:</strong> ₹{bill.delivery}</p>
        <p><strong>Tax:</strong> ₹{bill.tax}</p>
        <p><strong>Total:</strong> ₹{bill.total}</p>
        <div className="inline-actions">
          <Link href="/menu">Continue Shopping</Link>
          <Link href="/orders" className="cta-link">Checkout</Link>
        </div>
      </section>
    </main>
  );
}
