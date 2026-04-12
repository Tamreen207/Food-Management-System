import Link from "next/link";
import { useMemo, useState } from "react";
import { menuItems } from "../src/data/menuCatalog";

const getDiscountByPrice = (price) => {
  if (price <= 100) return 35;
  if (price <= 140) return 28;
  return 22;
};

export default function OffersPage() {
  const lowCostOffers = useMemo(() => {
    return menuItems
      .filter((item) => item.price <= 160)
      .map((item) => {
        const discountPct = getDiscountByPrice(item.price);
        const offerPrice = Math.max(49, Math.round(item.price * (1 - discountPct / 100)));
        return {
          ...item,
          discountPct,
          offerPrice,
        };
      })
      .sort((a, b) => a.offerPrice - b.offerPrice)
      .slice(0, 20);
  }, []);

  const [selectedOffer, setSelectedOffer] = useState(lowCostOffers[0] || null);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Low Cost Offers</h1>
        <div className="inline-actions">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/cart">Cart</Link>
        </div>
      </header>

      <section className="card">
        <h3>Best Budget Offers</h3>
        <p>Click any food item below from offers to display full details.</p>
      </section>

      <section className="two-col-grid">
        <section className="card">
          <h3>Offer Food Items</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {lowCostOffers.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedOffer(item)}
                style={{
                  textAlign: "left",
                  background: selectedOffer?.id === item.id ? "linear-gradient(135deg, #ffedd5 0%, #fff7ed 100%)" : "#fff",
                  border: selectedOffer?.id === item.id ? "1px solid #fb923c" : "1px solid #e5e7eb",
                  color: "#1f2937",
                  borderRadius: 10,
                  padding: "10px 12px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span>{item.name}</span>
                <span style={{ fontWeight: 700 }}>₹{item.offerPrice}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h3>Selected Offer Item</h3>
          {selectedOffer ? (
            <>
              <img src={selectedOffer.image} alt={selectedOffer.name} className="card-image" />
              <h3>{selectedOffer.name}</h3>
              <p><strong>Category:</strong> {selectedOffer.category}</p>
              <p><strong>Type:</strong> {selectedOffer.foodType === "veg" ? "Veg" : "Non-Veg"}</p>
              <p><strong>Original Price:</strong> ₹{selectedOffer.price}</p>
              <p><strong>Discount:</strong> {selectedOffer.discountPct}% OFF</p>
              <p><strong>Offer Price:</strong> ₹{selectedOffer.offerPrice}</p>
              <p><strong>Rating:</strong> ⭐ {selectedOffer.rating}</p>
              <div className="inline-actions">
                <Link href={`/menu?item=${encodeURIComponent(selectedOffer.name)}`} className="cta-link">
                  Open This Item
                </Link>
              </div>
            </>
          ) : (
            <p>No offer selected.</p>
          )}
        </section>
      </section>
    </main>
  );
}
