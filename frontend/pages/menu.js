import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import MenuList from "../src/components/menu/MenuList";
import { foodCategories, menuItems } from "../src/data/menuCatalog";
import {
  addItemToCart,
  getCartCount,
  getFavoriteItems,
  toggleFavoriteItem,
} from "../src/utils/menuStorage";
import { getAuthUser, getToken } from "../src/services/api";
import styles from "./Menu.module.css";

export default function MenuPage() {
  const router = useRouter();
  const [authReady, setAuthReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [forcedItemName, setForcedItemName] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [message, setMessage] = useState("Browse all food items or pick a category below.");
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const token = getToken();
    const user = getAuthUser();
    setIsLoggedIn(Boolean(token));
    setUserName(user?.name || "");
    setAuthReady(true);

    setCartCount(getCartCount());
    const favoriteItems = getFavoriteItems();
    setFavoriteIds(favoriteItems.map((item) => item.id));
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    const itemParam = router.query?.item;
    if (typeof itemParam === "string") {
      setForcedItemName(itemParam.trim());
    } else {
      setForcedItemName("");
    }
  }, [router.isReady, router.query]);

  const filteredItems = useMemo(() => {
    if (forcedItemName) {
      return menuItems.filter((item) => item.name.toLowerCase() === forcedItemName.toLowerCase());
    }
    if (selectedCategory === "All") return menuItems;
    if (selectedCategory === "Veg") return menuItems.filter((item) => item.foodType === "veg");
    if (selectedCategory === "Non-Veg") return menuItems.filter((item) => item.foodType === "non-veg");
    return menuItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, forcedItemName]);

  const handleAddToCart = (item) => {
    const updated = addItemToCart(item);
    const nextCount = updated.reduce((sum, cartItem) => sum + Number(cartItem.qty || 0), 0);
    setCartCount(nextCount);
    setMessage(`✅ ${item.name} added to cart! (${nextCount} items)`);
  };

  const handleFavorite = (item) => {
    const updated = toggleFavoriteItem(item);
    const updatedIds = updated.map((favoriteItem) => favoriteItem.id);
    const isFavoriteNow = updatedIds.includes(item.id);
    setFavoriteIds(updatedIds);
    setMessage(isFavoriteNow ? `❤️ ${item.name} added to favorites.` : `💔 ${item.name} removed from favorites.`);
  };

  const handleShare = async (item, platform = "native") => {
    const shareText = `${item.name} (${item.category}) - ₹${item.price} | ⭐ ${item.rating}`;
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(shareUrl);

    try {
      if (platform === "whatsapp") {
        if (typeof window !== "undefined") {
          window.open(`https://wa.me/?text=${encodedText}%20${encodedUrl}`, "_blank", "noopener,noreferrer");
        }
        setMessage(`📤 Opened WhatsApp share for ${item.name}.`);
        return;
      }

      if (platform === "telegram") {
        if (typeof window !== "undefined") {
          window.open(`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`, "_blank", "noopener,noreferrer");
        }
        setMessage(`📤 Opened Telegram share for ${item.name}.`);
        return;
      }

      if (platform === "facebook") {
        if (typeof window !== "undefined") {
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`, "_blank", "noopener,noreferrer");
        }
        setMessage(`📤 Opened Facebook share for ${item.name}.`);
        return;
      }

      if (platform === "twitter") {
        if (typeof window !== "undefined") {
          window.open(`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`, "_blank", "noopener,noreferrer");
        }
        setMessage(`📤 Opened X share for ${item.name}.`);
        return;
      }

      if (platform === "instagram") {
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        }
        if (typeof window !== "undefined") {
          window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
        }
        setMessage(`📋 Copied text and opened Instagram. Paste it in your story/post.`);
        return;
      }

      if (platform === "copy") {
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
          setMessage(`📋 ${item.name} details copied to clipboard.`);
          return;
        }
      }

      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: `FoodieHub - ${item.name}`,
          text: shareText,
          url: shareUrl,
        });
        setMessage(`🔗 Shared ${item.name} successfully.`);
        return;
      }

      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setMessage(`📋 ${item.name} details copied to clipboard.`);
        return;
      }

      setMessage(`🔗 ${shareText}`);
    } catch {
      setMessage(`⚠️ Could not share ${item.name}. Please try again.`);
    }
  };

  const handleBuyNow = (item) => {
    router.push(`/buy-now?id=${item.id}&item=${encodeURIComponent(item.name)}`);
  };

  const quickFeatures = [
    { label: "🏷️ Offers", action: () => router.push("/offers") },
    { label: "⭐ Top Rated", action: () => setMessage("Showing highly rated dishes first.") },
    { label: "💸 Budget < ₹150", action: () => setMessage("Tip: choose dishes under ₹150 for budget meals.") },
    { label: "🥬 Veg Only", action: () => setSelectedCategory("Veg") },
    { label: "🍗 Non-Veg", action: () => setSelectedCategory("Non-Veg") },
    { label: "⚡ Quick Delivery", action: () => setMessage("Quick-delivery dishes highlighted in checkout.") },
    { label: "🍱 Combo Deals", action: () => setMessage("Combo deals are available on Offers page.") },
    { label: "🆕 New Arrivals", action: () => setMessage("New dishes are tagged with New badge.") },
    { label: "👨‍🍳 Chef Specials", action: () => setMessage("Chef specials are marked as Popular/Featured items.") },
    { label: "📦 Track Orders", action: () => router.push("/orders") },
  ];

  if (!authReady) {
    return <main className={`container ${styles.menuPage}`}></main>;
  }

  if (!isLoggedIn) {
    return (
      <main className={`container ${styles.menuPage}`}>
        <section className={styles.authLockCard}>
          <h2>🔐 Login Required</h2>
          <p>Only logged-in users can access the menu and place orders.</p>
          <div className={styles.authLockActions}>
            <Link href="/login" className={styles.authLockBtn}>Login</Link>
            <Link href="/register" className={`${styles.authLockBtn} ${styles.authLockBtnPrimary}`}>Signup</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={`container ${styles.menuPage}`}>
      {/* Slim top bar — no sidebar button here, sidebar lives on the Home page */}
      <header className={styles.menuTopBar}>
        <div className={styles.menuTopLeft}>
          <Link href="/" className={styles.menuBackHome}>← Home</Link>
          <h1 className={styles.menuTitle}>🍽️ Our Menu</h1>
        </div>
        <div className={styles.menuTopRight}>
          <Link href="/offers" className={styles.menuOffersBtn}>🏷️ Offers</Link>
          <Link href="/cart" className={styles.menuCartBtn}>
            🛒 Cart <span className={styles.menuCartCount}>{cartCount}</span>
          </Link>
          <Link href="/favorites" className={styles.menuOrdersBtn}>❤️ Favorites</Link>
          <Link href="/orders" className={styles.menuOrdersBtn}>📦 Orders</Link>
        </div>
      </header>

      <section className={styles.menuFeaturesBar}>
        <div className={styles.menuFeaturesHeader}>
          <h3>✨ Menu Features</h3>
          <span>Welcome {userName || "Foodie"}</span>
        </div>
        <div className={styles.menuFeaturesGrid}>
          {quickFeatures.map((feature) => (
            <button key={feature.label} type="button" className={styles.menuFeatureBtn} onClick={feature.action}>
              {feature.label}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.menuCategoriesCard}>
        <h3 className={styles.menuCategoriesTitle}>Food Categories</h3>
        {forcedItemName ? (
          <p className={styles.menuForcedNote}>Showing only searched item: <strong>{forcedItemName}</strong></p>
        ) : null}
        <div className={styles.menuCategoriesNames}>
          {foodCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.menuCategoryNameBtn} ${selectedCategory === category ? styles.menuCategoryNameBtnActive : ""}`}
              onClick={() => {
                if (forcedItemName) {
                  setForcedItemName("");
                  router.replace("/menu", undefined, { shallow: true });
                }
                setSelectedCategory(category);
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.menuStatusBar}>
        <span className={styles.menuStatusText}>{message}</span>
        <span className={styles.menuItemCount}>{filteredItems.length} items | ❤️ {favoriteIds.length}</span>
      </section>

      <MenuList
        items={filteredItems}
        onAddToCart={handleAddToCart}
        onFavorite={handleFavorite}
        onShare={handleShare}
        onBuyNow={handleBuyNow}
        favoriteIds={favoriteIds}
      />
    </main>
  );
}
