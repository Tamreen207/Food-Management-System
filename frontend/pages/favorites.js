import Link from "next/link";
import { useEffect, useState } from "react";
import { getFavoriteItems, toggleFavoriteItem } from "../src/utils/menuStorage";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState("Your favorite items are listed below.");

  useEffect(() => {
    setFavorites(getFavoriteItems());
  }, []);

  const removeFavorite = (item) => {
    const updated = toggleFavoriteItem(item);
    setFavorites(updated);
    setMessage(`Removed ${item.name} from favorites.`);
  };

  return (
    <main className="container">
      <header className="page-header">
        <h1>Favorites</h1>
        <div className="inline-actions">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/cart">Cart</Link>
        </div>
      </header>

      <section className="card">
        <h3>Favorite Items</h3>
        <p>{message}</p>
      </section>

      <section className="two-col-grid">
        {favorites.length === 0 ? (
          <article className="card">
            <h3>No favorite items yet</h3>
            <p>Click Favorite on menu cards to save items here.</p>
            <Link href="/menu" className="cta-link">Browse Menu</Link>
          </article>
        ) : (
          favorites.map((item) => (
            <article key={item.id} className="card">
              <img src={item.image} alt={item.name} className="card-image" />
              <h3>{item.name}</h3>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Type:</strong> {item.foodType === "veg" ? "Veg" : "Non-Veg"}</p>
              <p><strong>Price:</strong> ₹{item.price}</p>
              <p><strong>Rating:</strong> ⭐ {item.rating}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Link href="/menu" className="cta-link">View in Menu</Link>
                <button type="button" onClick={() => removeFavorite(item)}>Remove Favorite</button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
