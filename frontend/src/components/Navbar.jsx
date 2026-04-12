import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(3); // Example cart count
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ''}`}>
        <div className={styles.navContainer}>
          {/* Brand Section with Animation */}
          <Link href="/" className={styles.navBrand}>
            <div className={styles.brandIconWrapper}>
              <span className={styles.brandIcon}>🍽️</span>
              <span className={styles.brandIconGlow}></span>
            </div>
            <div className={styles.brandTextWrapper}>
              <span className={styles.brandText}>Foodie</span>
              <span className={styles.brandHighlight}>Hub</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className={`${styles.searchContainer} ${isSearchOpen ? styles.searchExpanded : ''}`}>
            <input 
              type="text" 
              placeholder="Search delicious food..." 
              className={styles.searchInput}
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setIsSearchOpen(false)}
            />
            <button className={styles.searchBtn}>
              <span className={styles.searchIcon}>🔍</span>
            </button>
            <div className={styles.searchResults}>
              {/* Search results would go here */}
              <div className={styles.searchResultItem}>
                <span className={styles.resultIcon}>🍕</span>
                <span>Margherita Pizza</span>
              </div>
              <div className={styles.searchResultItem}>
                <span className={styles.resultIcon}>🍔</span>
                <span>Wagyu Burger</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className={styles.navLinks}>
            <Link 
              href="/" 
              className={`${styles.navLink} ${hoveredLink === 'home' ? styles.navLinkHovered : ''}`}
              onMouseEnter={() => setHoveredLink('home')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <span className={styles.linkIconWrapper}>
                <span className={styles.linkIcon}>🏠</span>
                <span className={styles.linkIconGlow}></span>
              </span>
              <span className={styles.linkText}>Home</span>
              <span className={styles.linkIndicator}></span>
            </Link>

            <Link 
              href="/menu" 
              className={`${styles.navLink} ${hoveredLink === 'menu' ? styles.navLinkHovered : ''}`}
              onMouseEnter={() => setHoveredLink('menu')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <span className={styles.linkIconWrapper}>
                <span className={styles.linkIcon}>📋</span>
                <span className={styles.linkIconGlow}></span>
              </span>
              <span className={styles.linkText}>Menu</span>
              <span className={styles.linkIndicator}></span>
            </Link>

            <Link 
              href="/cart" 
              className={`${styles.navLink} ${styles.cartLink} ${hoveredLink === 'cart' ? styles.navLinkHovered : ''}`}
              onMouseEnter={() => setHoveredLink('cart')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <span className={styles.linkIconWrapper}>
                <span className={styles.linkIcon}>🛒</span>
                <span className={styles.linkIconGlow}></span>
              </span>
              <span className={styles.linkText}>Cart</span>
              {cartCount > 0 && (
                <span className={styles.cartBadge}>
                  <span className={styles.cartBadgePulse}></span>
                  <span className={styles.cartBadgeCount}>{cartCount}</span>
                </span>
              )}
              <span className={styles.linkIndicator}></span>
            </Link>

            <Link 
              href="/orders" 
              className={`${styles.navLink} ${hoveredLink === 'orders' ? styles.navLinkHovered : ''}`}
              onMouseEnter={() => setHoveredLink('orders')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <span className={styles.linkIconWrapper}>
                <span className={styles.linkIcon}>📦</span>
                <span className={styles.linkIconGlow}></span>
              </span>
              <span className={styles.linkText}>Orders</span>
              <span className={styles.linkIndicator}></span>
            </Link>

            {/* Auth Buttons */}
            <div className={styles.authButtons}>
              <Link 
                href="/login" 
                className={`${styles.authLink} ${styles.loginLink}`}
                onMouseEnter={() => setHoveredLink('login')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <span className={styles.authIcon}>🔐</span>
                <span>Login</span>
                <span className={styles.authGlow}></span>
              </Link>

              <Link 
                href="/register" 
                className={`${styles.authLink} ${styles.registerLink}`}
                onMouseEnter={() => setHoveredLink('register')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <span className={styles.authIcon}>📝</span>
                <span>Register</span>
                <span className={styles.authGlow}></span>
              </Link>

              <Link 
                href="/admin" 
                className={`${styles.authLink} ${styles.adminLink}`}
                onMouseEnter={() => setHoveredLink('admin')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <span className={styles.authIcon}>⚙️</span>
                <span>Admin</span>
                <span className={styles.authGlow}></span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`${styles.mobileMenuBtn} ${isMenuOpen ? styles.mobileMenuBtnActive : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={styles.hamburger}>
              <span className={styles.hamburgerLine}></span>
              <span className={styles.hamburgerLine}></span>
              <span className={styles.hamburgerLine}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`}>
        <div className={styles.mobileNavHeader}>
          <div className={styles.mobileNavBrand}>
            <span className={styles.mobileBrandIcon}>🍽️</span>
            <span className={styles.mobileBrandText}>FoodieHub</span>
          </div>
          <button 
            className={styles.mobileCloseBtn}
            onClick={() => setIsMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className={styles.mobileSearch}>
          <input 
            type="text" 
            placeholder="Search food..." 
            className={styles.mobileSearchInput}
          />
          <button className={styles.mobileSearchBtn}>🔍</button>
        </div>

        <div className={styles.mobileNavLinks}>
          <Link href="/" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>🏠</span>
            <span className={styles.mobileLinkText}>Home</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <Link href="/menu" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>📋</span>
            <span className={styles.mobileLinkText}>Menu</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <Link href="/cart" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>🛒</span>
            <span className={styles.mobileLinkText}>Cart</span>
            {cartCount > 0 && (
              <span className={styles.mobileCartBadge}>{cartCount}</span>
            )}
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <Link href="/orders" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>📦</span>
            <span className={styles.mobileLinkText}>Orders</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <div className={styles.mobileDivider}></div>

          <Link href="/login" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>🔐</span>
            <span className={styles.mobileLinkText}>Login</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <Link href="/register" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>📝</span>
            <span className={styles.mobileLinkText}>Register</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>

          <Link href="/admin" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
            <span className={styles.mobileLinkIcon}>⚙️</span>
            <span className={styles.mobileLinkText}>Admin Panel</span>
            <span className={styles.mobileLinkArrow}>→</span>
          </Link>
        </div>

        <div className={styles.mobileFooter}>
          <div className={styles.mobileSocialLinks}>
            <a href="#" className={styles.mobileSocialLink}>📘</a>
            <a href="#" className={styles.mobileSocialLink}>📷</a>
            <a href="#" className={styles.mobileSocialLink}>🐦</a>
          </div>
          <p className={styles.mobileFooterText}>© 2024 FoodieHub</p>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className={styles.mobileOverlay}
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
}