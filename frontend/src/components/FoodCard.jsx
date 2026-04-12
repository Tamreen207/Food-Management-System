import { useState } from 'react';
import Link from 'next/link';

export default function FoodCard({ food, addToCart }) {
  const [isAdded, setIsAdded] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleAddToCart = () => {
    addToCart(food);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div 
      className="food-card"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="food-card-image">
        <img src={food.image_url || food.image} alt={food.name} />
        {food.rating && (
          <div className="food-card-rating">
            <span>⭐</span> {food.rating}
          </div>
        )}
        {food.prepTime && (
          <div className="food-card-time">
            <span>⏱️</span> {food.prepTime}
          </div>
        )}
        <div className={`food-card-overlay ${showActions ? 'show' : ''}`}>
          <button 
            className="quick-order-btn"
            onClick={handleAddToCart}
          >
            Quick Order
          </button>
        </div>
      </div>
      
      <div className="food-card-content">
        <h3 className="food-card-title">{food.name}</h3>
        <p className="food-card-description">{food.description || 'Delicious food made with fresh ingredients'}</p>
        
        <div className="food-card-footer">
          <span className="food-card-price">
            ${typeof food.price === 'number' ? food.price.toFixed(2) : food.price}
          </span>
          
          <div className="food-card-actions">
            <button
              onClick={handleAddToCart}
              className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
            >
              {isAdded ? (
                <>
                  <span>✓</span> Added
                </>
              ) : (
                <>
                  <span>🛒</span> Add to Cart
                </>
              )}
            </button>
            <Link href="/checkout" className="order-now-btn">
              <span>⚡</span> Order Now
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .food-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        
        .food-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
        }
        
        .food-card-image {
          height: 180px;
          position: relative;
          overflow: hidden;
        }
        
        .food-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .food-card:hover .food-card-image img {
          transform: scale(1.1);
        }
        
        .food-card-rating {
          position: absolute;
          top: 15px;
          right: 15px;
          background: white;
          padding: 5px 12px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
          font-size: 0.9rem;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        
        .food-card-time {
          position: absolute;
          top: 15px;
          left: 15px;
          background: white;
          padding: 5px 12px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
          font-size: 0.8rem;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        
        .food-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .food-card-overlay.show {
          opacity: 1;
        }
        
        .quick-order-btn {
          padding: 12px 25px;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 25px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .quick-order-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .food-card-content {
          padding: 1.5rem;
        }
        
        .food-card-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }
        
        .food-card-description {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        
        .food-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .food-card-price {
          font-size: 1.4rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .food-card-actions {
          display: flex;
          gap: 8px;
        }
        
        .add-to-cart-btn, .order-now-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 10px 15px;
          border: none;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        
        .add-to-cart-btn {
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
        }
        
        .add-to-cart-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(56, 239, 125, 0.4);
        }
        
        .add-to-cart-btn.added {
          background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
        }
        
        .order-now-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        
        .order-now-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        @media (max-width: 768px) {
          .food-card-actions {
            flex-direction: column;
            width: 100%;
          }
          
          .add-to-cart-btn, .order-now-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
