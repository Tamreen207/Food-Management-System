import { useState } from "react";

export default function FoodCard({
  item,
  onAddToCart,
  onFavorite,
  onShare,
  onBuyNow,
  isFavorite,
}) {
  const [activePanel, setActivePanel] = useState(null);
  const [actionOutput, setActionOutput] = useState("");
  const isVeg = item.foodType === "veg";
  const fallbackImage = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80";

  const togglePanel = (panel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
    setActionOutput("");
  };

  return (
    <article className="menu-food-card">
      <div className="menu-food-image-wrap">
        <img
          src={item.image}
          alt={item.name}
          className="menu-food-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <button
          type="button"
          className="menu-buy-now-btn"
          onClick={() => {
            if (typeof onBuyNow === "function") {
              onBuyNow(item);
              return;
            }

            if (typeof window !== "undefined") {
              window.location.href = `/buy-now?id=${item.id}&item=${encodeURIComponent(item.name)}`;
            }
          }}
        >
          Buy Now
        </button>
      </div>

      <div className="menu-food-content">
        <div className="menu-food-top">
          <h3>{item.name}</h3>
          <span className={`food-indicator ${isVeg ? "food-indicator-veg" : "food-indicator-nonveg"}`}>
            {isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
          </span>
        </div>

        <p className="menu-food-category">{item.category}</p>

        {item.tags?.length ? (
          <div className="menu-tags">
            {item.tags.map((tag) => (
              <span key={`${item.id}-${tag}`} className="menu-tag">{tag}</span>
            ))}
          </div>
        ) : null}

        <div className="menu-food-footer">
          <div className="menu-food-meta">
            <span className="menu-price">₹{item.price}</span>
            <span className="menu-rating">⭐ {item.rating}</span>
          </div>
          <button
            type="button"
            className="menu-primary-action"
            onClick={() => {
              onAddToCart(item);
              setActivePanel("output");
              setActionOutput(`✅ ${item.name} added to cart`);
            }}
          >
            Add to Cart
          </button>
        </div>

        <div className="menu-card-actions">
          <button
            type="button"
            className={`menu-secondary-action ${isFavorite ? "menu-secondary-action-active" : ""}`}
            onClick={() => {
              onFavorite?.(item);
              setActivePanel("output");
              setActionOutput(isFavorite ? `💔 Removed ${item.name} from favorites` : `❤️ Added ${item.name} to favorites`);
            }}
          >
            {isFavorite ? "Favorited ❤️" : "Favorite"}
          </button>
          <button type="button" className="menu-secondary-action" onClick={() => togglePanel("share")}>
            Share Item
          </button>
        </div>

        {activePanel === "share" ? (
          <div className="menu-inline-panel">
            <p><strong>Share via:</strong></p>
            <div className="menu-share-grid">
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "whatsapp");
                  setActivePanel("output");
                  setActionOutput("📤 Sharing to WhatsApp...");
                }}
                aria-label="Share on WhatsApp"
                title="WhatsApp"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/color/48/whatsapp--v1.png" alt="WhatsApp" />
              </button>
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "telegram");
                  setActivePanel("output");
                  setActionOutput("📤 Sharing to Telegram...");
                }}
                aria-label="Share on Telegram"
                title="Telegram"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/color/48/telegram-app--v1.png" alt="Telegram" />
              </button>
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "facebook");
                  setActivePanel("output");
                  setActionOutput("📤 Sharing to Facebook...");
                }}
                aria-label="Share on Facebook"
                title="Facebook"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/color/48/facebook-new.png" alt="Facebook" />
              </button>
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "twitter");
                  setActivePanel("output");
                  setActionOutput("📤 Sharing to X...");
                }}
                aria-label="Share on X"
                title="X"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/ios-filled/50/000000/twitterx--v2.png" alt="X" />
              </button>
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "instagram");
                  setActivePanel("output");
                  setActionOutput("📤 Sharing to Instagram...");
                }}
                aria-label="Share on Instagram"
                title="Instagram"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/color/48/instagram-new--v1.png" alt="Instagram" />
              </button>
              <button
                type="button"
                className="menu-share-icon-btn"
                onClick={() => {
                  onShare?.(item, "copy");
                  setActivePanel("output");
                  setActionOutput("📋 Link copied");
                }}
                aria-label="Copy share text"
                title="Copy"
              >
                <img className="menu-share-icon" src="https://img.icons8.com/color/48/copy-link.png" alt="Copy" />
              </button>
            </div>
          </div>
        ) : null}

        {activePanel === "output" && actionOutput ? (
          <div className="menu-inline-panel menu-output-panel">
            <p>{actionOutput}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
