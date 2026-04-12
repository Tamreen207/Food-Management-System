import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getToken, request } from "../src/services/api";
import styles from "./Orders.module.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({ food_id: "", quantity: 1 });
  const [message, setMessage] = useState({ text: "Loading...", type: "info" });
  const [ratingByOrder, setRatingByOrder] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [currentRatingOrder, setCurrentRatingOrder] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [foodsData, ordersData] = await Promise.all([
        request("/foods", { method: "GET" }),
        getToken() ? request("/orders", { method: "GET" }) : Promise.resolve([]),
      ]);
      setFoods(foodsData);
      setOrders(ordersData);
      setMessage({ text: "Data loaded successfully", type: "success" });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const placeOrder = async (event) => {
    event.preventDefault();

    if (!getToken()) {
      const selectedFood = foods.find((food) => Number(food.id) === Number(form.food_id));
      if (!selectedFood) {
        setMessage({ text: "Please select a valid food item", type: "warning" });
        return;
      }

      const qty = Number(form.quantity);
      const mockOrder = {
        id: Date.now(),
        status: "pending",
        created_at: new Date().toISOString(),
        total_price: Number(selectedFood.price) * qty,
        items: [{ food_id: Number(selectedFood.id), quantity: qty }],
      };

      setOrders((prev) => [mockOrder, ...prev]);
      setMessage({ text: "🎉 Order placed successfully!", type: "success" });
      setForm({ food_id: "", quantity: 1 });
      return;
    }

    try {
      await request("/orders", {
        method: "POST",
        body: JSON.stringify({
          items: [{ food_id: Number(form.food_id), quantity: Number(form.quantity) }],
        }),
      });
      await loadData();
      setMessage({ text: "🎉 Order placed successfully!", type: "success" });
      setForm({ food_id: "", quantity: 1 });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  };

  const trackOrder = (order) => {
    setSelectedOrder(order);
    setExpandedOrderId(order.id);
    setMessage({ text: `📍 Tracking Order #${order.id}: Current status is "${order.status}".`, type: "info" });
  };

  const reorder = async (order) => {
    const orderItems = order.items?.map((item) => ({ food_id: item.food_id, quantity: item.quantity })) || [];
    if (orderItems.length === 0) {
      setMessage({ text: `Order #${order.id} has no items to reorder.`, type: "warning" });
      return;
    }

    try {
      await request("/orders", {
        method: "POST",
        body: JSON.stringify({ items: orderItems }),
      });
      await loadData();
      setMessage({ text: `🔄 Reordered successfully from Order #${order.id}`, type: "success" });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  };

  const cancelOrder = (order) => {
    setOrders((prevOrders) => prevOrders.map((current) => (
      current.id === order.id ? { ...current, status: "cancelled" } : current
    )));
    if (selectedOrder?.id === order.id) {
      setSelectedOrder({ ...order, status: "cancelled" });
    }
    setMessage({ text: `❌ Cancel request submitted for Order #${order.id}`, type: "warning" });
  };

  const openRatingModal = (order) => {
    setCurrentRatingOrder(order);
    setShowRatingModal(true);
  };

  const submitRating = () => {
    if (!currentRatingOrder) return;
    
    const selectedRating = Number(ratingByOrder[currentRatingOrder.id] || 0);
    if (!selectedRating) {
      setMessage({ text: `Please select a rating for Order #${currentRatingOrder.id}`, type: "warning" });
      return;
    }
    
    setMessage({ text: `⭐ Thanks! You rated Order #${currentRatingOrder.id} with ${selectedRating} star(s).`, type: "success" });
    setShowRatingModal(false);
    setCurrentRatingOrder(null);
  };

  const downloadInvoice = (order) => {
    if (typeof window === "undefined") return;

    const orderDate = new Date(order.created_at).toLocaleString();
    const invoiceLines = [
      `Invoice - Order #${order.id}`,
      `Date: ${orderDate}`,
      `Status: ${order.status || "Pending"}`,
      "",
      "Items:",
      ...(order.items?.map((item) => {
        const food = foods.find((entry) => entry.id === item.food_id);
        const name = food?.name || "Unknown Item";
        const price = Number(food?.price || 0);
        const quantity = Number(item.quantity || 0);
        return `- ${name} x${quantity} = ₹${(price * quantity).toFixed(2)}`;
      }) || []),
      "",
      `Total: ₹${Number(order.total_price || 0).toFixed(2)}`,
      "",
      "Thank you for ordering with FoodieHub!",
    ];

    const blob = new Blob([invoiceLines.join("\n")], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `foodiehub-invoice-order-${order.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);

    setMessage({ text: `📄 Invoice downloaded for Order #${order.id}`, type: "success" });
  };

  const formatCurrency = (amount) => `₹${Number(amount || 0).toFixed(2)}`;

  const clearFilters = () => {
    setActiveTab("all");
    setSearchTerm("");
    setSortBy("newest");
  };

  const getProgressIndex = (status) => {
    const normalizedStatus = (status || "pending").toLowerCase();
    const flow = ["pending", "preparing", "ready", "delivered"];
    const index = flow.indexOf(normalizedStatus);
    return index === -1 ? 0 : index;
  };

  const totalSpent = useMemo(
    () => orders.reduce((sum, order) => sum + Number(order.total_price || 0), 0),
    [orders]
  );

  const deliveredOrders = useMemo(
    () => orders.filter((order) => order.status?.toLowerCase() === "delivered").length,
    [orders]
  );

  const pendingOrders = useMemo(
    () => orders.filter((order) => order.status?.toLowerCase() === "pending").length,
    [orders]
  );

  const activeOrders = useMemo(
    () => orders.filter((order) => !["delivered", "cancelled"].includes(order.status?.toLowerCase())).length,
    [orders]
  );

  const averageOrderValue = useMemo(
    () => (orders.length ? totalSpent / orders.length : 0),
    [orders.length, totalSpent]
  );

  // Filter orders based on active tab and search
  const filteredOrders = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesTab = activeTab === "all" || order.status?.toLowerCase() === activeTab.toLowerCase();
      if (!matchesTab) return false;

      if (!query) return true;

      const orderIdMatch = String(order.id || "").toLowerCase().includes(query);
      const orderStatusMatch = String(order.status || "").toLowerCase().includes(query);

      const itemMatch = (order.items || []).some((item) => {
        const matchedFood = foods.find((food) => Number(food.id) === Number(item.food_id));
        const candidates = [
          matchedFood?.name,
          matchedFood?.category,
          item?.name,
          item?.food_name,
          item?.title,
        ]
          .filter(Boolean)
          .map((value) => String(value).toLowerCase());

        return candidates.some((value) => value.includes(query));
      });

      return orderIdMatch || orderStatusMatch || itemMatch;
    });
  }, [orders, foods, activeTab, searchTerm]);

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === "oldest") return new Date(a.created_at) - new Date(b.created_at);
    if (sortBy === "highest") return b.total_price - a.total_price;
    if (sortBy === "lowest") return a.total_price - b.total_price;
    return 0;
  });

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending': return styles.statusPending;
      case 'preparing': return styles.statusPreparing;
      case 'ready': return styles.statusReady;
      case 'delivered': return styles.statusDelivered;
      case 'cancelled': return styles.statusCancelled;
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending': return '⏳';
      case 'preparing': return '👨‍🍳';
      case 'ready': return '✅';
      case 'delivered': return '📦';
      case 'cancelled': return '❌';
      default: return '📝';
    }
  };

  return (
    <div className={styles.container}>
      {/* Header with Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link href="/" className={styles.navBrand}>
            <span className={styles.brandIcon}>🍽️</span>
            <span className={styles.brandText}>Foodie<span className={styles.brandHighlight}>Hub</span></span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>
              <span className={styles.linkIcon}>🏠</span>
              <span>Home</span>
            </Link>
            <Link href="/menu" className={styles.navLink}>
              <span className={styles.linkIcon}>📋</span>
              <span>Menu</span>
            </Link>
            <Link href="/cart" className={styles.navLink}>
              <span className={styles.linkIcon}>🛒</span>
              <span>Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroEmoji}>📦</span>
            Your Orders
          </h1>
          <p className={styles.heroSubtitle}>
            Track, manage, and review all your food orders in one place
          </p>
        </div>
      </section>

      {/* Message Toast */}
      {message.text && (
        <div className={`${styles.messageToast} ${styles[message.type]}`}>
          <span className={styles.messageIcon}>
            {message.type === 'success' && '✅'}
            {message.type === 'error' && '❌'}
            {message.type === 'warning' && '⚠️'}
            {message.type === 'info' && 'ℹ️'}
          </span>
          <span>{message.text}</span>
          <button 
            className={styles.messageClose}
            onClick={() => setMessage({ text: '', type: 'info' })}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className={styles.mainContent}>
        <section className={styles.summaryStrip}>
          <div>
            <h2 className={styles.summaryTitle}>Orders Dashboard</h2>
            <p className={styles.summaryText}>Track delivery progress, reorder favorites, and manage each order quickly.</p>
          </div>
          <div className={styles.summaryPills}>
            <span className={styles.summaryPill}>Active: {activeOrders}</span>
            <span className={styles.summaryPill}>Avg Order: {formatCurrency(averageOrderValue)}</span>
            <button type="button" className={styles.refreshBtn} onClick={loadData}>↻ Refresh</button>
          </div>
        </section>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>📋</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Total Orders</span>
              <span className={styles.statValue}>{orders.length}</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>⏳</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Pending</span>
              <span className={styles.statValue}>{pendingOrders}</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>✅</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Delivered</span>
              <span className={styles.statValue}>{deliveredOrders}</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>💰</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Total Spent</span>
              <span className={styles.statValue}>{formatCurrency(totalSpent)}</span>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className={styles.controlsSection}>
          <div className={styles.tabs}>
            {['all', 'pending', 'preparing', 'ready', 'delivered', 'cancelled'].map(tab => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'all' && '📋 All'}
                {tab === 'pending' && '⏳ Pending'}
                {tab === 'preparing' && '👨‍🍳 Preparing'}
                {tab === 'ready' && '✅ Ready'}
                {tab === 'delivered' && '📦 Delivered'}
                {tab === 'cancelled' && '❌ Cancelled'}
              </button>
            ))}
          </div>

          <div className={styles.searchSort}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search by order ID or food name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            <select 
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">🆕 Newest First</option>
              <option value="oldest">📅 Oldest First</option>
              <option value="highest">💰 Highest Price</option>
              <option value="lowest">💵 Lowest Price</option>
            </select>
            <button type="button" className={styles.clearBtn} onClick={clearFilters}>Reset</button>
          </div>
        </div>

        {/* Create Order Form */}
        <form className={styles.orderForm} onSubmit={placeOrder}>
          <h3 className={styles.formTitle}>
            <span className={styles.formIcon}>➕</span>
            Create New Order
          </h3>
          <div className={styles.formGroup}>
            <select 
              value={form.food_id} 
              onChange={(e) => setForm((prev) => ({ ...prev, food_id: e.target.value }))} 
              required
              className={styles.formSelect}
            >
              <option value="">Select food item</option>
              {foods.map((food) => (
                <option key={food.id} value={food.id}>
                  {food.name} - ₹{food.price}
                </option>
              ))}
            </select>
            <input 
              type="number" 
              min="1" 
              value={form.quantity} 
              onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))} 
              required 
              className={styles.formInput}
              placeholder="Quantity"
            />
            <button type="submit" className={styles.submitBtn}>
              <span>🛒</span>
              Place Order
            </button>
          </div>
        </form>

        {/* Orders Grid */}
        {isLoading ? (
          <div className={styles.loaderContainer}>
            <div className={styles.loader}>
              <span className={styles.loaderEmoji}>🍽️</span>
              <div className={styles.loaderText}>Loading your orders...</div>
            </div>
          </div>
        ) : sortedOrders.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyEmoji}>📭</span>
            <h3>No orders found</h3>
            <p>Start by placing your first order!</p>
            <Link href="/menu" className={styles.emptyBtn}>
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className={styles.ordersGrid}>
            {sortedOrders.map((order) => {
              const statusColor = getStatusColor(order.status);
              const statusIcon = getStatusIcon(order.status);
              const normalizedStatus = (order.status || "pending").toLowerCase();
              const progressIndex = getProgressIndex(order.status);
              const isExpanded = expandedOrderId === order.id;
              const isCancelled = normalizedStatus === "cancelled";
              const canCancel = ["pending", "preparing", "ready"].includes(normalizedStatus);
              
              return (
                <article key={order.id} className={`${styles.orderCard} ${selectedOrder?.id === order.id ? styles.orderCardSelected : ''}`}>
                  <div className={styles.orderHeader}>
                    <div className={styles.orderTitle}>
                      <h3>Order #{order.id}</h3>
                      <span className={`${styles.orderStatus} ${statusColor}`}>
                        <span className={styles.statusIcon}>{statusIcon}</span>
                        {order.status || 'Pending'}
                      </span>
                    </div>
                    <span className={styles.orderDate}>
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>

                  {isCancelled ? (
                    <div className={styles.cancelledChip}>Order Cancelled</div>
                  ) : (
                    <div className={styles.orderProgress}>
                      {['Pending', 'Preparing', 'Ready', 'Delivered'].map((step, index) => (
                        <div key={step} className={styles.progressStepWrap}>
                          <span className={`${styles.progressStep} ${progressIndex >= index ? styles.progressStepActive : ''}`}>{index + 1}</span>
                          <span className={styles.progressLabel}>{step}</span>
                          {index < 3 ? <span className={`${styles.progressLine} ${progressIndex > index ? styles.progressLineActive : ''}`}></span> : null}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={styles.orderMetaRow}>
                    <span>{order.items?.length || 0} item(s)</span>
                    <button
                      type="button"
                      className={styles.detailsToggle}
                      onClick={() => setExpandedOrderId((prev) => (prev === order.id ? null : order.id))}
                    >
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </button>
                  </div>

                  {isExpanded ? (
                    <div className={styles.orderItems}>
                      {order.items?.map((item, idx) => {
                        const food = foods.find(f => f.id === item.food_id);
                        return (
                          <div key={idx} className={styles.orderItem}>
                            <span className={styles.itemQuantity}>{item.quantity}x</span>
                            <span className={styles.itemName}>{food?.name || 'Unknown Item'}</span>
                            <span className={styles.itemPrice}>{formatCurrency(food?.price || 0)}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}

                  <div className={styles.orderFooter}>
                    <div className={styles.orderTotal}>
                      <span>Total:</span>
                      <span className={styles.totalAmount}>{formatCurrency(order.total_price)}</span>
                    </div>

                    <div className={styles.orderActions}>
                      <button 
                        className={`${styles.actionBtn} ${styles.trackBtn}`}
                        onClick={() => trackOrder(order)}
                        title="Track Order"
                      >
                        <span>📍 Track</span>
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.reorderBtn}`}
                        onClick={() => reorder(order)}
                        title="Reorder"
                      >
                        <span>🔄 Reorder</span>
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.cancelBtn}`}
                        onClick={() => cancelOrder(order)}
                        title="Cancel Order"
                        disabled={!canCancel}
                      >
                        <span>{canCancel ? '❌ Cancel' : '⛔ Locked'}</span>
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.invoiceBtn}`}
                        onClick={() => downloadInvoice(order)}
                        title="Download Invoice"
                      >
                        <span>📄 Invoice</span>
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.rateBtn}`}
                        onClick={() => openRatingModal(order)}
                        title="Rate Order"
                      >
                        <span>⭐ Rate</span>
                      </button>
                    </div>
                  </div>

                  {/* Rating Section for this order */}
                  {ratingByOrder[order.id] && (
                    <div className={styles.orderRating}>
                      <span>Your rating: </span>
                      {'★'.repeat(Number(ratingByOrder[order.id]))}
                      {'☆'.repeat(5 - Number(ratingByOrder[order.id]))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Rating Modal */}
      {showRatingModal && currentRatingOrder && (
        <div className={styles.modalOverlay} onClick={() => setShowRatingModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>⭐ Rate Your Order</h3>
              <button className={styles.modalClose} onClick={() => setShowRatingModal(false)}>✕</button>
            </div>
            <div className={styles.modalBody}>
              <p>How would you rate Order #{currentRatingOrder.id}?</p>
              <div className={styles.ratingStars}>
                {[1, 2, 3, 4, 5].map(star => (
                  <span
                    key={star}
                    className={`${styles.star} ${ratingByOrder[currentRatingOrder.id] >= star ? styles.starActive : ''}`}
                    onClick={() => setRatingByOrder(prev => ({ ...prev, [currentRatingOrder.id]: star }))}
                  >
                    ★
                  </span>
                ))}
              </div>
              <select
                value={ratingByOrder[currentRatingOrder.id] || ""}
                onChange={(event) =>
                  setRatingByOrder((prev) => ({ ...prev, [currentRatingOrder.id]: event.target.value }))
                }
                className={styles.ratingSelect}
              >
                <option value="">Select Rating</option>
                <option value="1">1 ★ - Poor</option>
                <option value="2">2 ★★ - Fair</option>
                <option value="3">3 ★★★ - Good</option>
                <option value="4">4 ★★★★ - Very Good</option>
                <option value="5">5 ★★★★★ - Excellent</option>
              </select>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.modalCancelBtn} onClick={() => setShowRatingModal(false)}>
                Cancel
              </button>
              <button className={styles.modalSubmitBtn} onClick={submitRating}>
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2024 FoodieHub. All rights reserved.</p>
      </footer>
    </div>
  );
}