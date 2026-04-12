const CART_KEY = "foodiehub_cart_items";
const FAVORITES_KEY = "foodiehub_favorite_items";
const RATINGS_KEY = "foodiehub_item_ratings";

const isBrowser = () => typeof window !== "undefined";

const readJSON = (key, fallback) => {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getCartItems = () => readJSON(CART_KEY, []);

export const saveCartItems = (items) => {
  writeJSON(CART_KEY, items);
};

export const getCartCount = () => {
  const items = getCartItems();
  return items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
};

export const addItemToCart = (item) => {
  const items = getCartItems();
  const existing = items.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    const updated = items.map((cartItem) =>
      cartItem.id === item.id ? { ...cartItem, qty: Number(cartItem.qty || 1) + 1 } : cartItem
    );
    saveCartItems(updated);
    return updated;
  }

  const createdItem = {
    id: item.id,
    name: item.name,
    category: item.category,
    foodType: item.foodType,
    price: item.price,
    image: item.image,
    qty: 1,
    tags: item.tags || [],
  };

  const updated = [...items, createdItem];
  saveCartItems(updated);
  return updated;
};

export const getFavoriteItems = () => readJSON(FAVORITES_KEY, []);

export const saveFavoriteItems = (items) => {
  writeJSON(FAVORITES_KEY, items);
};

export const toggleFavoriteItem = (item) => {
  const favorites = getFavoriteItems();
  const exists = favorites.some((fav) => fav.id === item.id);

  if (exists) {
    const updated = favorites.filter((fav) => fav.id !== item.id);
    saveFavoriteItems(updated);
    return updated;
  }

  const updated = [...favorites, item];
  saveFavoriteItems(updated);
  return updated;
};

export const getRatings = () => readJSON(RATINGS_KEY, {});

export const saveRatings = (ratings) => {
  writeJSON(RATINGS_KEY, ratings);
};

export const setItemRating = (itemId, score) => {
  const ratings = getRatings();
  const updated = { ...ratings, [itemId]: score };
  saveRatings(updated);
  return updated;
};
