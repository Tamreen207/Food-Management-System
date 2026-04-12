import FoodCard from "./FoodCard";

export default function MenuList({
  items,
  onAddToCart,
  onFavorite,
  onShare,
  onBuyNow,
  favoriteIds = [],
}) {
  if (!items.length) {
    return <section className="card">No items found for this filter.</section>;
  }

  return (
    <section className="menu-grid">
      {items.map((item) => (
        <FoodCard
          key={item.id}
          item={item}
          onAddToCart={onAddToCart}
          onFavorite={onFavorite}
          onShare={onShare}
          onBuyNow={onBuyNow}
          isFavorite={favoriteIds.includes(item.id)}
        />
      ))}
    </section>
  );
}
