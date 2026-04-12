import Link from 'next/link';
import { useState, useEffect, useMemo, useRef } from 'react';
import { clearSession, getAuthUser } from '../src/services/api';
import { menuItems } from '../src/data/menuCatalog';
import styles from './Home.module.css';

// Expanded popular food items - MORE ITEMS
const popularFoods = [
  { 
    id: 1, 
    name: 'Chicken Biryani', 
    description: 'Aromatic basmati rice, exotic spices, grilled chicken', 
    price: 13.99, 
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 1567,
    color: '#d35400',
    chef: 'Chef Raj',
    prepTime: '30 min',
    spicy: true,
    vegetarian: false,
    category: 'Biryani'
  },
  { 
    id: 2, 
    name: 'Margherita Pizza', 
    description: 'Fresh tomatoes, mozzarella, basil on artisanal crust', 
    price: 12.99, 
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 1243,
    color: '#ff6b6b',
    chef: 'Chef Mario',
    prepTime: '20 min',
    spicy: false,
    vegetarian: true,
    category: 'Pizza'
  },
  { 
    id: 3, 
    name: 'Truffle Burger', 
    description: 'Premium wagyu beef, truffle aioli, caramelized onions', 
    price: 14.99, 
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 987,
    color: '#f39c12',
    chef: 'Chef Gordon',
    prepTime: '15 min',
    spicy: false,
    vegetarian: false,
    category: 'Burgers'
  },
  { 
    id: 4, 
    name: 'Salmon Sushi Platter', 
    description: 'Fresh Atlantic salmon, avocado, premium sushi rice', 
    price: 18.99, 
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 756,
    color: '#e74c3c',
    chef: 'Chef Tanaka',
    prepTime: '25 min',
    spicy: true,
    vegetarian: false,
    category: 'Sushi'
  },
  { 
    id: 5, 
    name: 'Creamy Alfredo Pasta', 
    description: 'Alfredo sauce, parmesan, fresh herbs, garlic bread', 
    price: 11.99, 
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 654,
    color: '#e67e22',
    chef: 'Chef Luigi',
    prepTime: '18 min',
    spicy: false,
    vegetarian: true,
    category: 'Pasta'
  },
  { 
    id: 6, 
    name: 'Hyderabadi Dum Biryani', 
    description: 'Traditional slow-cooked biryani with succulent meat', 
    price: 15.99, 
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 1890,
    color: '#e67e22',
    chef: 'Chef Nawab',
    prepTime: '35 min',
    spicy: true,
    vegetarian: false,
    category: 'Biryani'
  },
  { 
    id: 7, 
    name: 'Chocolate Lava Cake', 
    description: 'Rich dark chocolate with molten center, vanilla ice cream', 
    price: 7.99, 
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 843,
    color: '#9b59b6',
    chef: 'Chef Pierre',
    prepTime: '10 min',
    spicy: false,
    vegetarian: true,
    category: 'Desserts'
  },
  { 
    id: 8, 
    name: 'Spicy Chicken Wings', 
    description: 'Crispy fried wings with hot sauce and blue cheese dip', 
    price: 9.99, 
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 567,
    color: '#e74c3c',
    chef: 'Chef Tony',
    prepTime: '20 min',
    spicy: true,
    vegetarian: false,
    category: 'Fried Chicken'
  },
  { 
    id: 9, 
    name: 'Dragon Roll Sushi', 
    description: 'Eel, avocado, cucumber, spicy mayo, tobiko', 
    price: 16.99, 
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 432,
    color: '#2c3e50',
    chef: 'Chef Yuki',
    prepTime: '25 min',
    spicy: true,
    vegetarian: false,
    category: 'Sushi'
  },
  { 
    id: 10, 
    name: 'Chicken Shawarma', 
    description: 'Marinated chicken, garlic sauce, pickles in pita', 
    price: 8.99, 
    image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 789,
    color: '#8e44ad',
    chef: 'Chef Hassan',
    prepTime: '15 min',
    spicy: false,
    vegetarian: false,
    category: 'Shawarma'
  },
  { 
    id: 11, 
    name: 'Paneer Tikka Masala', 
    description: 'Grilled paneer in creamy tomato gravy, aromatic spices', 
    price: 12.99, 
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 654,
    color: '#d35400',
    chef: 'Chef Priya',
    prepTime: '25 min',
    spicy: true,
    vegetarian: true,
    category: 'Curry'
  },
  { 
    id: 12, 
    name: 'Grilled Salmon', 
    description: 'Fresh Atlantic salmon, lemon butter sauce, herbs', 
    price: 19.99, 
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 621,
    color: '#3498db',
    chef: 'Chef Marina',
    prepTime: '20 min',
    spicy: false,
    vegetarian: false,
    category: 'Seafood'
  },
  { 
    id: 13, 
    name: 'Mexican Tacos', 
    description: 'Three tacos with seasoned beef, cheese, salsa, guacamole', 
    price: 10.99, 
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 543,
    color: '#2ecc71',
    chef: 'Chef Carlos',
    prepTime: '18 min',
    spicy: true,
    vegetarian: false,
    category: 'Mexican'
  },
  { 
    id: 14, 
    name: 'Kung Pao Chicken', 
    description: 'Spicy stir-fried chicken, peanuts, vegetables, chili', 
    price: 13.99, 
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 432,
    color: '#e74c3c',
    chef: 'Chef Li',
    prepTime: '20 min',
    spicy: true,
    vegetarian: false,
    category: 'Chinese'
  },
  { 
    id: 15, 
    name: 'Vegetable Thali', 
    description: 'Rice, dal, sabzi, roti, pickle, papad, dessert', 
    price: 11.99, 
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 876,
    color: '#f1c40f',
    chef: 'Chef Amit',
    prepTime: '25 min',
    spicy: false,
    vegetarian: true,
    category: 'Thali'
  },
  { 
    id: 16, 
    name: 'Mango Ice Cream', 
    description: 'Premium Alphonso mango ice cream, real fruit pieces', 
    price: 5.99, 
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 987,
    color: '#ff6b81',
    chef: 'Chef Rahul',
    prepTime: '5 min',
    spicy: false,
    vegetarian: true,
    category: 'Ice Cream'
  },
  {
    id: 17,
    name: 'Paneer Biryani',
    description: 'Fragrant basmati rice layered with paneer and saffron',
    price: 13.49,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 822,
    color: '#e67e22',
    chef: 'Chef Varun',
    prepTime: '28 min',
    spicy: true,
    vegetarian: true,
    category: 'Biryani'
  },
  {
    id: 18,
    name: 'Pepperoni Pizza',
    description: 'Cheesy pepperoni pizza with hand-tossed crust',
    price: 13.49,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 1103,
    color: '#ff6b6b',
    chef: 'Chef Marco',
    prepTime: '22 min',
    spicy: false,
    vegetarian: false,
    category: 'Pizza'
  },
  {
    id: 19,
    name: 'BBQ Chicken Pizza',
    description: 'Smoky BBQ chicken, onions and mozzarella cheese',
    price: 14.49,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 910,
    color: '#ff6b6b',
    chef: 'Chef Adrian',
    prepTime: '24 min',
    spicy: true,
    vegetarian: false,
    category: 'Pizza'
  },
  {
    id: 20,
    name: 'Classic Cheeseburger',
    description: 'Beef patty, cheddar cheese, lettuce and house sauce',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 740,
    color: '#f39c12',
    chef: 'Chef Kenny',
    prepTime: '16 min',
    spicy: false,
    vegetarian: false,
    category: 'Burgers'
  },
  {
    id: 21,
    name: 'Zinger Chicken Burger',
    description: 'Crunchy fried chicken with spicy mayo in brioche bun',
    price: 12.49,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 885,
    color: '#f39c12',
    chef: 'Chef Danny',
    prepTime: '17 min',
    spicy: true,
    vegetarian: false,
    category: 'Burgers'
  },
  {
    id: 22,
    name: 'California Sushi Roll',
    description: 'Crab, avocado and cucumber with sesame topping',
    price: 15.49,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 502,
    color: '#e74c3c',
    chef: 'Chef Kenji',
    prepTime: '22 min',
    spicy: false,
    vegetarian: false,
    category: 'Sushi'
  },
  {
    id: 23,
    name: 'Spicy Tuna Sushi',
    description: 'Fresh tuna with chili mayo and crispy tempura crumbs',
    price: 17.49,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 478,
    color: '#e74c3c',
    chef: 'Chef Sora',
    prepTime: '24 min',
    spicy: true,
    vegetarian: false,
    category: 'Sushi'
  },
  {
    id: 24,
    name: 'Penne Arrabbiata',
    description: 'Penne pasta in spicy tomato sauce with fresh basil',
    price: 11.49,
    image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 603,
    color: '#e67e22',
    chef: 'Chef Angelo',
    prepTime: '19 min',
    spicy: true,
    vegetarian: true,
    category: 'Pasta'
  },
  {
    id: 25,
    name: 'Spaghetti Bolognese',
    description: 'Rich meat sauce, parmesan and slow-cooked tomatoes',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 689,
    color: '#e67e22',
    chef: 'Chef Romano',
    prepTime: '21 min',
    spicy: false,
    vegetarian: false,
    category: 'Pasta'
  },
  {
    id: 26,
    name: 'Butter Chicken Curry',
    description: 'Creamy tomato gravy with tender tandoori chicken',
    price: 14.49,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 951,
    color: '#d35400',
    chef: 'Chef Rohan',
    prepTime: '26 min',
    spicy: true,
    vegetarian: false,
    category: 'Curry'
  },
  {
    id: 27,
    name: 'Vegetable Korma',
    description: 'Mixed vegetables in creamy cashew and coconut curry',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1666001107581-26513d31a88f?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 544,
    color: '#d35400',
    chef: 'Chef Nisha',
    prepTime: '23 min',
    spicy: false,
    vegetarian: true,
    category: 'Curry'
  },
];

// Featured items - Chef's Specials
const featuredItems = [
  {
    id: 1,
    name: 'Mutton Biryani',
    description: 'Premium mutton with aromatic basmati rice',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    badge: 'Chef\'s Special',
    badgeColor: '#e74c3c'
  },
  {
    id: 2,
    name: 'Lobster Thermidor',
    description: 'Creamy lobster with cognac sauce',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&h=300&fit=crop',
    badge: 'Premium',
    badgeColor: '#f39c12'
  },
  {
    id: 3,
    name: 'Wagyu Beef Steak',
    description: 'A5 grade wagyu with truffle butter',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    badge: 'Luxury',
    badgeColor: '#9b59b6'
  },
  {
    id: 4,
    name: 'Truffle Risotto',
    description: 'Creamy arborio rice with black truffle',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
    badge: 'Vegetarian',
    badgeColor: '#2ecc71'
  },
  {
    id: 5,
    name: 'Grilled Prawns Platter',
    description: 'Chargrilled prawns with garlic butter herbs',
    price: 27.99,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop',
    badge: 'Seafood',
    badgeColor: '#1abc9c'
  },
  {
    id: 6,
    name: 'Tandoori Chicken',
    description: 'Smoky clay-oven chicken with mint chutney',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    badge: 'Signature',
    badgeColor: '#e67e22'
  },
  {
    id: 7,
    name: 'Loaded Burrito Bowl',
    description: 'Rice, beans, grilled chicken and fresh salsa',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1539136788836-5699e78bfc75?w=400&h=300&fit=crop',
    badge: 'Trending',
    badgeColor: '#8e44ad'
  },
];

// Deals of the day
const dealsOfDay = [
  {
    id: 1,
    name: 'Family Biryani Pack',
    description: 'Feeds 4 people - Chicken Biryani + 4 Drinks',
    originalPrice: 45.99,
    dealPrice: 29.99,
    discount: '35% OFF',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Pizza Combo',
    description: '2 Large Pizzas + Garlic Bread + 2L Coke',
    originalPrice: 32.99,
    dealPrice: 21.99,
    discount: '33% OFF',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Sushi Platter',
    description: '24 pcs assorted sushi + miso soup',
    originalPrice: 38.99,
    dealPrice: 26.99,
    discount: '31% OFF',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Burger Blast Combo',
    description: '2 Chicken Burgers + Fries + 2 Cold Drinks',
    originalPrice: 28.99,
    dealPrice: 18.99,
    discount: '34% OFF',
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Pasta Fiesta',
    description: 'Any 2 Pasta bowls + Garlic bread + Dessert',
    originalPrice: 30.99,
    dealPrice: 20.49,
    discount: '34% OFF',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Dessert Party Box',
    description: 'Gulab Jamun, Brownie, Ice Cream and Pastries',
    originalPrice: 24.99,
    dealPrice: 15.99,
    discount: '36% OFF',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop'
  },
];

// Testimonials
const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Food Critic',
    image: '👩‍🍳',
    comment: 'Absolutely amazing food! The quality and taste are exceptional. The biryani is authentic and delicious!',
    rating: 5
  },
  {
    id: 2,
    name: 'Mike Chen',
    role: 'Regular Customer',
    image: '👨‍🍳',
    comment: 'Best delivery service in town. Always hot and delicious! Every order arrives perfectly packed.',
    rating: 5
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Food Blogger',
    image: '🧑‍🍳',
    comment: 'Love the variety and the freshness of ingredients. My favorite is the Chicken Biryani!',
    rating: 5
  },
  {
    id: 4,
    name: 'Raj Patel',
    role: 'Food Enthusiast',
    image: '👨‍💼',
    comment: 'The best biryani I have ever had outside India. Highly recommended to every foodie!',
    rating: 5
  },
  {
    id: 5,
    name: 'Priya Sharma',
    role: 'Nutritionist',
    image: '👩‍⚕️',
    comment: 'Finally a food service that balances taste and health. The veg options are incredibly fresh and full of flavor!',
    rating: 5
  },
  {
    id: 6,
    name: 'Rahul Gupta',
    role: 'Software Engineer',
    image: '👨‍💻',
    comment: 'Late night coding sessions are now complete with FoodieHub! Quick delivery and the Zinger Burger is unreal.',
    rating: 5
  },
  {
    id: 7,
    name: 'Anjali Nair',
    role: 'Home Chef & Foodie',
    image: '🧕',
    comment: 'The Paneer Tikka and Gulab Jamun combo is absolutely divine. I order every weekend without fail!',
    rating: 5
  },
  {
    id: 8,
    name: 'David Wilson',
    role: 'Travel Blogger',
    image: '✈️',
    comment: 'Tried food from all over the world and FoodieHub still surprises me. The Mutton Biryani is world-class!',
    rating: 5
  },
  {
    id: 9,
    name: 'Fatima Khan',
    role: 'College Student',
    image: '👩‍🎓',
    comment: 'Super affordable and super tasty! The meal deals are a lifesaver during exam season. Love the cold coffee too!',
    rating: 5
  },
  {
    id: 10,
    name: 'Arjun Mehta',
    role: 'Restaurant Owner',
    image: '👨‍🍳',
    comment: 'As a restaurant professional, I appreciate the attention to quality. The presentation and flavors are top-notch.',
    rating: 5
  }
];

const toINR = (amount) => Math.round(Number(amount) * 83);

const latestNotifications = [
  'Order #1024 is out for delivery',
  'Flat 20% OFF applied on selected combos',
  'New chef special added: Loaded Burrito Bowl',
  'Free delivery unlocked above ₹499',
];

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [hoveredFood, setHoveredFood] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeUtility, setActiveUtility] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationInfo, setLocationInfo] = useState({ status: '', lat: null, lng: null, error: '' });
  
  const heroRef = useRef(null);
  const popularRef = useRef(null);
  const featuredRef = useRef(null);
  const dealsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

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

    const sections = [popularRef.current, featuredRef.current, dealsRef.current].filter(Boolean);
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const handleAddToCart = (food) => {
    setCartCount(prev => prev + 1);
    setToastMessage(`✨ ${food.name} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const filteredFoods = selectedCategory === 'all' 
    ? popularFoods 
    : popularFoods.filter(food => food.category === selectedCategory);

  const searchableItems = useMemo(
    () => menuItems.map((item) => ({
      id: `menu-${item.id}`,
      name: item.name,
      category: item.category,
      price: item.price,
      image: item.image,
      source: 'menu',
    })),
    []
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return searchableItems.filter((item) => item.name.toLowerCase().includes(query));
  }, [searchQuery, searchableItems]);

  const openUtility = (name) => {
    setActiveUtility((prev) => (prev === name ? null : name));
  };

  const openUtilityItem = (item) => {
    if (typeof window === 'undefined') return;
    window.location.href = `/menu?item=${encodeURIComponent(item.name)}`;
  };

  const handleVoiceSearch = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setToastMessage('🎤 Voice search is not supported in this browser');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
      return;
    }

    setActiveUtility('search');
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setToastMessage('🎙️ Listening... please speak food name');
      setShowToast(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setSearchQuery(transcript);
      setToastMessage(`🔎 Searching for: ${transcript}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2200);
    };

    recognition.onerror = () => {
      setToastMessage('⚠️ Could not capture voice. Try again.');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2200);
    };

    recognition.start();
  };

  const handleLocationAction = () => {
    setActiveUtility('location');

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationInfo({ status: '', lat: null, lng: null, error: 'Geolocation is not supported on this device.' });
      return;
    }

    setLocationInfo({ status: 'Requesting location permission...', lat: null, lng: null, error: '' });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationInfo({
          status: 'Location fetched successfully',
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
          error: '',
        });
      },
      (error) => {
        setLocationInfo({ status: '', lat: null, lng: null, error: error.message || 'Permission denied.' });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const scrollToTop = () => {
    if (typeof window === 'undefined') return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSidebarLink = (path) => {
    setSidebarOpen(false);
    if (typeof window !== 'undefined') {
      window.location.href = path;
    }
  };

  const openSidebarUtility = (utility) => {
    setSidebarOpen(false);
    setActiveUtility(utility);
  };

  const handleLogoutAction = () => {
    clearSession();
    setUser(null);
    setSidebarOpen(false);
    setToastMessage('✅ Logged out successfully');
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }, 900);
  };

  return (
    <div className={styles.container}>
      {/* Toast Notification */}
      {showToast && (
        <div className={`${styles.toast} ${styles.toastShow}`}>
          <span className={styles.toastIcon}>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar launcher + top action strip */}
      <div className={`${styles.homeTopBar} ${isScrolled ? styles.homeTopBarScrolled : ''}`}>
        <button
          type="button"
          className={styles.sidebarLauncher}
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation sidebar"
        >
          ☰ Menu
        </button>

        <div className={styles.topActionButtons}>
          <button
            type="button"
            onClick={() => openUtility('search')}
            className={`${styles.topActionBtn} ${activeUtility === 'search' ? styles.topActionBtnActive : ''}`}
          >
            🔍 Search
          </button>
          <button
            type="button"
            onClick={handleLocationAction}
            className={`${styles.topActionBtn} ${activeUtility === 'location' ? styles.topActionBtnActive : ''}`}
          >
            📍 Location
          </button>
          {!user ? (
            <>
              <Link href="/login" className={`${styles.topActionBtn} ${styles.navAuthBtn}`}>🔐 Login</Link>
              <Link href="/register" className={`${styles.topActionBtn} ${styles.navAuthBtnPrimary}`}>📝 Signup</Link>
            </>
          ) : (
            <button
              type="button"
              className={`${styles.topActionBtn} ${styles.navAuthBtn}`}
              onClick={handleLogoutAction}
            >
              🚪 Logout
            </button>
          )}
        </div>
      </div>

      {activeUtility ? (
        <aside className={styles.utilityPanel}>
          <div className={styles.utilityPanelHead}>
            <h4>
              {activeUtility === 'search' ? 'Search Food Items' : ''}
              {activeUtility === 'notifications' ? 'Notifications' : ''}
              {activeUtility === 'location' ? 'Your Location' : ''}
              {activeUtility === 'offers' ? 'Today\'s Offers' : ''}
            </h4>
            <button type="button" onClick={() => setActiveUtility(null)} className={styles.utilityCloseBtn}>✕</button>
          </div>

          {activeUtility === 'search' ? (
            <div>
              <div className={styles.utilitySearchRow}>
                <input
                  className={styles.utilitySearchInput}
                  placeholder="Search food..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <button type="button" className={styles.utilityMicBtn} onClick={handleVoiceSearch} title="Voice Search">
                  🎤
                </button>
              </div>
              <div className={styles.utilityList}>
                {!searchQuery.trim() ? <p>Type a food name to search.</p> : null}
                {searchQuery.trim() && searchResults.length === 0 ? <p>No matching items found.</p> : null}
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.utilityCardItem} ${styles.utilityClickableItem}`}
                    onClick={() => openUtilityItem(item)}
                  >
                    <strong>{item.name}</strong>
                    <span>{item.category}</span>
                    <span>₹{toINR(item.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {activeUtility === 'notifications' ? (
            <div className={styles.utilityList}>
              {latestNotifications.map((note) => (
                <div key={note} className={styles.utilityCardItem}>{note}</div>
              ))}
            </div>
          ) : null}

          {activeUtility === 'location' ? (
            <div className={styles.utilityList}>
              {locationInfo.status ? <p>{locationInfo.status}</p> : null}
              {locationInfo.error ? <p>{locationInfo.error}</p> : null}
              {locationInfo.lat && locationInfo.lng ? (
                <div className={styles.utilityCardItem}>
                  <strong>Latitude:</strong> <span>{locationInfo.lat}</span>
                  <strong>Longitude:</strong> <span>{locationInfo.lng}</span>
                  <a
                    href={`https://maps.google.com/?q=${locationInfo.lat},${locationInfo.lng}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Maps
                  </a>
                </div>
              ) : null}
            </div>
          ) : null}

          {activeUtility === 'offers' ? (
            <div className={styles.utilityList}><p>Open the Offers page to view all low-cost offer items.</p></div>
          ) : null}
        </aside>
      ) : null}

      <aside className={`${styles.mainSidebar} ${sidebarOpen ? styles.mainSidebarOpen : ''}`}>
        <div className={styles.mainSidebarHeader}>
          <div className={styles.mainSidebarLogo}>🍽️ FoodieHub</div>
          <button type="button" className={styles.mainSidebarClose} onClick={() => setSidebarOpen(false)}>✕</button>
        </div>

        <nav className={styles.mainSidebarNav}>
          <Link href="/" onClick={() => setSidebarOpen(false)}>🏠 Home</Link>
          <Link href="/menu" onClick={() => setSidebarOpen(false)}>📋 Menu</Link>
          <Link href="/cart" onClick={() => setSidebarOpen(false)}>🛒 Cart</Link>
          <Link href="/orders" onClick={() => setSidebarOpen(false)}>📦 Orders</Link>
          <Link href="/" onClick={() => setSidebarOpen(false)}>❤️ Favorites</Link>
          <button type="button" className={styles.mainSidebarActionBtn} onClick={() => openSidebarUtility('notifications')}>🔔 Notifications</button>
          <Link href="/offers" onClick={() => setSidebarOpen(false)}>🏷️ Offers</Link>
          <button type="button" className={styles.mainSidebarActionBtn} onClick={handleLogoutAction}>🚪 Logout</button>
        </nav>
      </aside>

      {sidebarOpen ? <div className={styles.mainSidebarBackdrop} onClick={() => setSidebarOpen(false)}></div> : null}

      {/* Hero Section with Biryani Image */}
      <section ref={heroRef} className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.parallaxLayer1}></div>
          <div className={styles.parallaxLayer2}></div>
        </div>
        
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.heroBadge}>🍛 Biryani Special</span>
            <h1 className={styles.heroTitle}>
              Royal Dum Biryani
              <span className={styles.heroHighlight}> on Every Plate</span>
            </h1>
            <p className={styles.heroSubtitle}>
              "One plate of biryani can turn an ordinary day into a celebration."
            </p>

            <div className={styles.heroQuoteCard}>
              <p className={styles.heroQuote}>
                "Layered with fragrant basmati rice, tender meat, and rich spices —
                every bite tells a delicious story."
              </p>
            </div>
            
            <div className={styles.heroButtons}>
              <Link href="/menu" className={styles.primaryBtn}>
                <span className={styles.btnIcon}>🍛</span>
                Order Now
                <span className={styles.btnGlow}></span>
              </Link>
              <Link href="/menu" className={styles.secondaryBtn}>
                <span className={styles.btnIcon}>🔍</span>
                Explore Menu
              </Link>
            </div>

            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>30+</span>
                <span className={styles.statLabel}>Biryani Styles</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>12K+</span>
                <span className={styles.statLabel}>Happy Foodies</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>4.9</span>
                <span className={styles.statLabel}>Average Rating</span>
              </div>
            </div>
          </div>

          {/* Biryani Hero Image - Full Background */}
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?auto=format&fit=crop&w=1800&q=85" 
                alt="Biryani in a plate" 
                className={styles.heroMainImage}
              />
              <div className={styles.heroThumbs}>
                <img
                  src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
                  alt="Chicken biryani"
                  className={styles.heroThumbImage}
                />
                <img
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80"
                  alt="Spiced biryani"
                  className={styles.heroThumbImage}
                />
                <img
                  src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=500&q=80"
                  alt="Dum biryani bowl"
                  className={styles.heroThumbImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Foods Section - MORE ITEMS */}
      <section ref={popularRef} className={`${styles.popularSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEmoji}>🔥</span>
          <h2 className={styles.sectionTitle}>Popular Dishes Today</h2>
          <p className={styles.sectionSubtitle}>
            Our most ordered dishes - loved by customers
          </p>
        </div>

        <div className={styles.categoryFilter}>
          <button 
            className={`${styles.filterBtn} ${selectedCategory === 'all' ? styles.filterActive : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All
          </button>
          {['Biryani', 'Pizza', 'Burgers', 'Sushi', 'Pasta', 'Curry'].map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterActive : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.popularGrid}>
          {filteredFoods.map((food) => (
            <div 
              key={food.id} 
              className={`${styles.foodCard} ${hoveredFood === food.id ? styles.foodCardHovered : ''}`}
              onMouseEnter={() => setHoveredFood(food.id)}
              onMouseLeave={() => setHoveredFood(null)}
            >
              <div 
                className={styles.foodImage}
                style={{ background: `${food.color}15` }}
              >
                <img 
                  src={food.image} 
                  alt={food.name}
                  className={styles.foodRealImage}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className={styles.foodEmoji} style={{ display: 'none' }}>{food.name.charAt(0)}</span>
                
                <div className={styles.foodBadges}>
                  {food.spicy && <span className={styles.spicyBadge}>🌶️ Spicy</span>}
                  {food.vegetarian && <span className={styles.vegBadge}>🥬 Veg</span>}
                </div>

                <div className={styles.foodRating}>
                  <span className={styles.ratingStar}>⭐</span>
                  <span>{food.rating}</span>
                  <span className={styles.reviewCount}>({food.reviews})</span>
                </div>
              </div>

              <div className={styles.foodInfo}>
                <h3 className={styles.foodName}>{food.name}</h3>
                <p className={styles.foodDescription}>{food.description}</p>
                
                <div className={styles.foodMeta}>
                  <span className={styles.chefInfo}>👨‍🍳 {food.chef}</span>
                  <span className={styles.prepTime}>⏱️ {food.prepTime}</span>
                </div>

                <div className={styles.foodFooter}>
                  <span className={styles.foodPrice}>₹{toINR(food.price)}</span>
                  <button 
                    className={styles.addToCartBtn}
                    onClick={() => handleAddToCart(food)}
                  >
                    <span className={styles.cartIcon}>🛒</span>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewMoreContainer}>
          <Link href="/menu" className={styles.viewMoreBtn}>
            View Full Menu <span>→</span>
          </Link>
        </div>
      </section>

      {/* Chef's Specials Section - NEW */}
      <section ref={featuredRef} className={`${styles.featuredSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEmoji}>👨‍🍳</span>
          <h2 className={styles.sectionTitle}>Chef's Specials</h2>
          <p className={styles.sectionSubtitle}>
            Exquisite dishes prepared by our master chefs
          </p>
        </div>

        <div className={styles.featuredGrid}>
          {featuredItems.map((item) => (
            <div key={item.id} className={styles.featuredCard}>
              <div className={styles.featuredImageWrapper}>
                <img src={item.image} alt={item.name} className={styles.featuredImage} />
                <span 
                  className={styles.featuredBadge}
                  style={{ background: item.badgeColor }}
                >
                  {item.badge}
                </span>
              </div>
              <div className={styles.featuredInfo}>
                <h3 className={styles.featuredName}>{item.name}</h3>
                <p className={styles.featuredDescription}>{item.description}</p>
                <div className={styles.featuredFooter}>
                  <span className={styles.featuredPrice}>₹{toINR(item.price)}</span>
                  <button 
                    className={styles.orderNowBtn}
                    onClick={() => handleAddToCart(item)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deals of the Day Section - NEW */}
      <section ref={dealsRef} className={`${styles.dealsSection} ${styles.fadeIn}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEmoji}>⚡</span>
          <h2 className={styles.sectionTitle}>Today's Hot Deals</h2>
          <p className={styles.sectionSubtitle}>
            Limited time offers - Grab them before they're gone!
          </p>
        </div>

        <div className={styles.dealsGrid}>
          {dealsOfDay.map((deal) => (
            <div key={deal.id} className={styles.dealCard}>
              <div className={styles.dealImageWrapper}>
                <img src={deal.image} alt={deal.name} className={styles.dealImage} />
                <span className={styles.dealDiscount}>{deal.discount}</span>
              </div>
              <div className={styles.dealInfo}>
                <h3 className={styles.dealName}>{deal.name}</h3>
                <p className={styles.dealDescription}>{deal.description}</p>
                <div className={styles.dealPrices}>
                  <span className={styles.dealOriginalPrice}>₹{toINR(deal.originalPrice)}</span>
                  <span className={styles.dealPrice}>₹{toINR(deal.dealPrice)}</span>
                </div>
                <button 
                  className={styles.dealBtn}
                  onClick={() => handleAddToCart(deal)}
                >
                  Get This Deal
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonialsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEmoji}>💬</span>
          <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
          <p className={styles.sectionSubtitle}>
            Real reviews from happy food lovers
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              <div className={styles.testimonialHeader}>
                <span className={styles.testimonialAvatar}>{testimonial.image}</span>
                <div className={styles.testimonialInfo}>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
                <div className={styles.testimonialRating}>
                  {'⭐'.repeat(testimonial.rating)}
                </div>
              </div>
              <p className={styles.testimonialComment}>"{testimonial.comment}"</p>
              <div className={styles.testimonialQuote}>"</div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className={styles.offersBanner}>
        <div className={styles.offerContent}>
          <span className={styles.offerEmoji}>🎉</span>
          <span className={styles.offerBadge}>Limited Time Offer</span>
          <h2 className={styles.offerTitle}>Special Offer!</h2>
          <p className={styles.offerDescription}>
            Get 20% OFF on your first order + Free Delivery
          </p>
          <div className={styles.offerCode}>
            <span>Use Code:</span>
            <span className={styles.codeValue}>FOODIE20</span>
          </div>
          <Link href="/menu" className={styles.offerBtn}>
            Order Now <span>→</span>
          </Link>
        </div>
        <div className={styles.offerPattern}></div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>
                <span className={styles.footerIcon}>🍽️</span>
                <span>FoodieHub</span>
              </div>
              <p className={styles.footerText}>
                Delicious food, just a click away. Order from your favorite restaurants 
                and enjoy gourmet meals at home.
              </p>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink}>
                  <span>📘</span>
                  <span className={styles.socialGlow}></span>
                </a>
                <a href="#" className={styles.socialLink}>
                  <span>📷</span>
                  <span className={styles.socialGlow}></span>
                </a>
                <a href="#" className={styles.socialLink}>
                  <span>🐦</span>
                  <span className={styles.socialGlow}></span>
                </a>
                <a href="#" className={styles.socialLink}>
                  <span>📱</span>
                  <span className={styles.socialGlow}></span>
                </a>
              </div>
            </div>

            <div className={styles.footerLinks}>
              <h4>Quick Links</h4>
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/orders">Orders</Link>
            </div>

            <div className={styles.footerLinks}>
              <h4>Account</h4>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </div>

            <div className={styles.footerLinks}>
              <h4>Support</h4>
              <Link href="/help">Help Center</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/terms">Terms of Service</Link>
            </div>

            <div className={styles.footerContact}>
              <h4>Contact Info</h4>
              <p><span>📍</span> 123 Food Street, NY 10001</p>
              <p><span>📞</span> +1 (555) 123-4567</p>
              <p><span>✉️</span> hello@foodiehub.com</p>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>© 2024 FoodieHub. Crafted with ❤️ for food lovers</p>
            <div className={styles.paymentMethods}>
              <span>💳 Visa</span>
              <span>💳 Mastercard</span>
              <span>💳 PayPal</span>
              <span>💳 Apple Pay</span>
            </div>
          </div>
        </div>
      </footer>

      {isScrolled ? (
        <button
          type="button"
          className={styles.backToTopBtn}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          ↑ Top
        </button>
      ) : null}
    </div>
  );
}
