import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './Home.module.css';

// Food category images with high-quality Unsplash images
const foodCategories = [
  { 
    id: 1, 
    name: 'Pizza', 
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop',
    icon: '🍕',
    color: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
    bgColor: '#ffebe9',
    description: 'Authentic Italian pizzas'
  },
  { 
    id: 2, 
    name: 'Burgers', 
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&h=400&fit=crop',
    icon: '🍔',
    color: 'linear-gradient(135deg, #f9ca24 0%, #f0932b 100%)',
    bgColor: '#fff9db',
    description: 'Juicy gourmet burgers'
  },
  { 
    id: 3, 
    name: 'Sushi', 
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=400&fit=crop',
    icon: '🍣',
    color: 'linear-gradient(135deg, #eb4d4b 0%, #c0392b 100%)',
    bgColor: '#fdedec',
    description: 'Fresh Japanese delicacies'
  },
  { 
    id: 4, 
    name: 'Pasta', 
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop',
    icon: '🍝',
    color: 'linear-gradient(135deg, #f1c40f 0%, #e67e22 100%)',
    bgColor: '#fef9e7',
    description: 'Homestyle Italian pasta'
  },
  { 
    id: 5, 
    name: 'Salads', 
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop',
    icon: '🥗',
    color: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
    bgColor: '#eafaf1',
    description: 'Fresh & healthy salads'
  },
  { 
    id: 6, 
    name: 'Desserts', 
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop',
    icon: '🍰',
    color: 'linear-gradient(135deg, #e056fd 0%, #be2edd 100%)',
    bgColor: '#f5eef8',
    description: 'Sweet indulgence'
  },
];

// Featured dishes with stunning images
const featuredDishes = [
  { 
    id: 1, 
    name: 'Margherita Pizza', 
    description: 'Fresh mozzarella, basil, San Marzano tomatoes, extra virgin olive oil', 
    price: 16.99, 
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop',
    rating: 4.9,
    category: 'Pizza',
    chef: 'Chef Mario',
    calories: '850 cal',
    spicy: false,
    vegetarian: true
  },
  { 
    id: 2, 
    name: 'Wagyu Beef Burger', 
    description: 'Premium Japanese wagyu, truffle aioli, caramelized onions, brioche bun', 
    price: 24.99, 
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop',
    rating: 5.0,
    category: 'Burgers',
    chef: 'Chef Gordon',
    calories: '1100 cal',
    spicy: false,
    vegetarian: false
  },
  { 
    id: 3, 
    name: 'Dragon Roll Sushi', 
    description: 'Eel, cucumber, avocado, tobiko, unagi sauce', 
    price: 22.99, 
    image: 'https://images.unsplash.com/photo-1617196035154-1e7e6e28b0db?w=600&h=400&fit=crop',
    rating: 4.8,
    category: 'Sushi',
    chef: 'Chef Tanaka',
    calories: '550 cal',
    spicy: true,
    vegetarian: false
  },
  { 
    id: 4, 
    name: 'Lobster Ravioli', 
    description: 'Homemade ravioli filled with lobster, saffron cream sauce', 
    price: 28.99, 
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=400&fit=crop',
    rating: 4.9,
    category: 'Pasta',
    chef: 'Chef Luigi',
    calories: '750 cal',
    spicy: false,
    vegetarian: false
  },
  { 
    id: 5, 
    name: 'Mediterranean Salad', 
    description: 'Quinoa, feta, olives, cherry tomatoes, cucumber, lemon dressing', 
    price: 14.99, 
    image: 'https://images.unsplash.com/photo-1512852939750-1305098529b9?w=600&h=400&fit=crop',
    rating: 4.7,
    category: 'Salads',
    chef: 'Chef Elena',
    calories: '350 cal',
    spicy: false,
    vegetarian: true
  },
  { 
    id: 6, 
    name: 'Molten Chocolate Cake', 
    description: 'Warm chocolate cake with liquid center, vanilla ice cream', 
    price: 9.99, 
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop',
    rating: 4.9,
    category: 'Desserts',
    chef: 'Chef Pierre',
    calories: '650 cal',
    spicy: false,
    vegetarian: true
  },
];

// Chef testimonials
const chefTestimonials = [
  {
    id: 1,
    name: 'Chef Mario Rossi',
    role: 'Executive Chef at Bella Italia',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200&h=200&fit=crop',
    quote: 'The quality of ingredients and attention to detail makes every dish special.',
    rating: 5
  },
  {
    id: 2,
    name: 'Chef Tanaka Hiro',
    role: 'Sushi Master at Zen',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=200&h=200&fit=crop',
    quote: 'Freshness is key in Japanese cuisine, and we deliver the best.',
    rating: 5
  },
  {
    id: 3,
    name: 'Chef Elena Garcia',
    role: 'Head Chef at Green Garden',
    image: 'https://images.unsplash.com/photo-1595274450150-3c231dbfe6da?w=200&h=200&fit=crop',
    quote: 'Healthy food can be delicious too. Our salads are proof!',
    rating: 5
  }
];

const Home = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredDish, setHoveredDish] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const heroRef = useRef(null);
  const categoriesRef = useRef(null);
  const featuredRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = [categoriesRef.current, featuredRef.current].filter(Boolean);
    sections.forEach((section) => observer.observe(section));

    // Simulate loading
    setTimeout(() => setIsLoading(false), 1500);

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (dish) => {
    setCartItems([...cartItems, dish]);
    setToastMessage(`✨ ${dish.name} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleQuickOrder = (dish) => {
    setSelectedDish(dish);
    setToastMessage(`🎉 Order placed for ${dish.name}!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category.id === activeCategory ? null : category.id);
  };

  if (isLoading) {
    return (
      <div className={styles.loaderContainer}>
        <div className={styles.loader}>
          <span className={styles.loaderEmoji}>🍽️</span>
          <div className={styles.loaderText}>Preparing delicious food...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Toast Notification */}
      {showToast && (
        <div className={`${styles.toast} ${styles.toastShow}`}>
          <span className={styles.toastIcon}>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Header */}
      <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <span className={styles.logoEmoji}>🍽️</span>
            <span className={styles.logoText}>FoodieHub</span>
          </div>
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>Home</Link>
            <Link href="/menu" className={styles.navLink}>Menu</Link>
            <Link href="/offers" className={styles.navLink}>Offers</Link>
            <Link href="/contact" className={styles.navLink}>Contact</Link>
          </nav>
          <div className={styles.headerActions}>
            <button className={styles.cartBtn}>
              <span className={styles.cartIcon}>🛒</span>
              {cartItems.length > 0 && (
                <span className={styles.cartBadge}>{cartItems.length}</span>
              )}
            </button>
            <Link href="/login" className={styles.loginBtn}>
              <span>👤</span> Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.parallaxLayer} style={{ transform: 'translateZ(-10px)' }}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroGreeting}>Welcome to</span>
              <span className={styles.heroMain}>Foodie<span className={styles.heroHighlight}>Hub</span></span>
            </h1>
            <p className={styles.heroSubtitle}>
              Experience culinary excellence with our handcrafted dishes 
              prepared by world-class chefs using the finest ingredients
            </p>
            <div className={styles.heroButtons}>
              <Link href="/menu" className={styles.primaryBtn}>
                <span className={styles.btnIcon}>🍔</span>
                Order Now
                <span className={styles.btnGlow}></span>
              </Link>
              <Link href="/menu" className={styles.secondaryBtn}>
                <span className={styles.btnIcon}>🔍</span>
                Explore Menu
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Dishes</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Chefs</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.statNumber}>10k+</span>
                <span className={styles.statLabel}>Reviews</span>
              </div>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop" 
                alt="Featured Dish"
                className={styles.heroImage}
              />
              <div className={styles.floatingBadge}>
                <span className={styles.badgeIcon}>⭐</span>
                <span className={styles.badgeText}>Chef's Special</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section with Animation */}
      <section ref={categoriesRef} className={`${styles.categoriesSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleEmoji}>🍽️</span>
            Explore Categories
          </h2>
          <p className={styles.sectionSubtitle}>
            Discover our diverse range of cuisines crafted to perfection
          </p>
        </div>
        <div className={styles.categoriesGrid}>
          {foodCategories.map((category, index) => (
            <div 
              key={category.id}
              className={`${styles.categoryCard} ${styles[`fadeInDelay${index + 1}`]}`}
              style={{ 
                '--category-color': category.color,
                '--category-bg': category.bgColor 
              }}
              onClick={() => handleCategoryClick(category)}
            >
              <div className={styles.categoryImageWrapper}>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className={styles.categoryImage}
                  loading="lazy"
                />
                <div className={styles.categoryOverlay}>
                  <span className={styles.categoryIcon}>{category.icon}</span>
                </div>
              </div>
              <div className={styles.categoryInfo}>
                <h3 className={styles.categoryName}>{category.name}</h3>
                <p className={styles.categoryDescription}>{category.description}</p>
                <span className={styles.categoryArrow}>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Dishes with Hover Effects */}
      <section ref={featuredRef} className={`${styles.featuredSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleEmoji}>🔥</span>
            Featured Dishes
          </h2>
          <p className={styles.sectionSubtitle}>
            Handpicked selections from our master chefs
          </p>
        </div>
        <div className={styles.featuredGrid}>
          {featuredDishes.map((dish) => (
            <div 
              key={dish.id} 
              className={`${styles.dishCard} ${hoveredDish === dish.id ? styles.dishHovered : ''}`}
              onMouseEnter={() => setHoveredDish(dish.id)}
              onMouseLeave={() => setHoveredDish(null)}
            >
              <div className={styles.dishImageWrapper}>
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className={styles.dishImage}
                  loading="lazy"
                />
                <div className={styles.dishTags}>
                  {dish.spicy && <span className={styles.spicyTag}>🌶️ Spicy</span>}
                  {dish.vegetarian && <span className={styles.vegTag}>🥬 Veg</span>}
                </div>
                <div className={styles.dishOverlay}>
                  <button 
                    className={styles.quickViewBtn}
                    onClick={() => handleQuickOrder(dish)}
                  >
                    Quick View
                  </button>
                </div>
              </div>
              <div className={styles.dishInfo}>
                <div className={styles.dishHeader}>
                  <h3 className={styles.dishName}>{dish.name}</h3>
                  <div className={styles.dishRating}>
                    <span className={styles.ratingStar}>⭐</span>
                    <span>{dish.rating}</span>
                  </div>
                </div>
                <p className={styles.dishDescription}>{dish.description}</p>
                <div className={styles.dishMeta}>
                  <span className={styles.chefName}>👨‍🍳 {dish.chef}</span>
                  <span className={styles.calories}>🔥 {dish.calories}</span>
                </div>
                <div className={styles.dishFooter}>
                  <span className={styles.dishPrice}>${dish.price.toFixed(2)}</span>
                  <button 
                    className={styles.addToCartBtn}
                    onClick={() => handleAddToCart(dish)}
                  >
                    <span className={styles.cartIconSmall}>🛒</span>
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chef Testimonials */}
      <section className={`${styles.testimonialsSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleEmoji}>👨‍🍳</span>
            Meet Our Chefs
          </h2>
          <p className={styles.sectionSubtitle}>
            Passionate culinary artists dedicated to excellence
          </p>
        </div>
        <div className={styles.testimonialsGrid}>
          {chefTestimonials.map((chef) => (
            <div key={chef.id} className={styles.testimonialCard}>
              <div className={styles.chefImageWrapper}>
                <img 
                  src={chef.image} 
                  alt={chef.name}
                  className={styles.chefImage}
                />
                <div className={styles.chefRating}>
                  {'⭐'.repeat(chef.rating)}
                </div>
              </div>
              <div className={styles.chefInfo}>
                <h3 className={styles.chefName}>{chef.name}</h3>
                <p className={styles.chefRole}>{chef.role}</p>
                <p className={styles.chefQuote}>"{chef.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers Banner with Parallax */}
      <section className={styles.offersBanner}>
        <div className={styles.parallaxContent}>
          <div className={styles.offerBadge}>🎉 Limited Time</div>
          <h2 className={styles.offerTitle}>Special Offer!</h2>
          <p className={styles.offerDescription}>
            Get 20% OFF on your first order + Free Delivery
          </p>
          <div className={styles.offerCode}>
            <span className={styles.codeLabel}>Use Code:</span>
            <span className={styles.codeValue}>FOODIE20</span>
          </div>
          <Link href="/menu" className={styles.offerBtn}>
            Order Now →
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContent}>
          <h2 className={styles.newsletterTitle}>Hungry for Updates?</h2>
          <p className={styles.newsletterText}>
            Subscribe to get exclusive offers and new dish notifications
          </p>
          <form className={styles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Your email address"
              className={styles.newsletterInput}
            />
            <button type="submit" className={styles.newsletterBtn}>
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <span className={styles.footerLogo}>🍽️ FoodieHub</span>
              <p className={styles.footerDescription}>
                Delivering culinary excellence to your doorstep since 2020
              </p>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink}>📘</a>
                <a href="#" className={styles.socialLink}>📷</a>
                <a href="#" className={styles.socialLink}>🐦</a>
                <a href="#" className={styles.socialLink}>📱</a>
              </div>
            </div>
            <div className={styles.footerLinks}>
              <h4>Quick Links</h4>
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/offers">Offers</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className={styles.footerLinks}>
              <h4>Support</h4>
              <Link href="/faq">FAQ</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/help">Help</Link>
            </div>
            <div className={styles.footerContact}>
              <h4>Contact Us</h4>
              <p>📞 +1 234 567 890</p>
              <p>✉️ hello@foodiehub.com</p>
              <p>📍 123 Food Street, NY</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>© 2024 FoodieHub. Crafted with ❤️ for food lovers</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;