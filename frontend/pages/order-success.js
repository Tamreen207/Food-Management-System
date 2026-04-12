import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./OrderSuccess.module.css";

export default function OrderSuccessPage() {
  const router = useRouter();
  const { orderId = "NA", item = "Food Item", qty = "1", total = "0", eta = "30" } = router.query;

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.iconWrap}>✅</div>
        <h1>Order Placed Successfully</h1>
        <p className={styles.subtitle}>Thanks for ordering with FoodieHub. Your meal is now being prepared by our kitchen.</p>

        <div className={styles.summaryGrid}>
          <div><span>Order ID</span><strong>#{orderId}</strong></div>
          <div><span>Item</span><strong>{item}</strong></div>
          <div><span>Quantity</span><strong>{qty}</strong></div>
          <div><span>Total Paid</span><strong>₹{total}</strong></div>
          <div><span>ETA</span><strong>{eta} mins</strong></div>
          <div><span>Status</span><strong>Preparing</strong></div>
        </div>

        <section className={styles.optionsSection}>
          <h3>More Options</h3>
          <div className={styles.optionGrid}>
            <Link href="/orders" className={styles.optionBtn}>📦 Track This Order</Link>
            <Link href="/offers" className={styles.optionBtn}>🏷️ View Offers</Link>
            <Link href="/menu" className={styles.optionBtn}>🍽️ Continue Shopping</Link>
            <Link href="/favorites" className={styles.optionBtn}>❤️ Reorder Favorites</Link>
            <button type="button" className={styles.optionBtn} onClick={() => window.print()}>🧾 Download Receipt</button>
            <Link href="/profile" className={styles.optionBtn}>⚙️ Manage Address</Link>
          </div>
        </section>

        <div className={styles.ctaRow}>
          <Link href="/orders" className={styles.primaryCta}>Go to Orders</Link>
          <Link href="/menu" className={styles.secondaryCta}>Back to Menu</Link>
        </div>
      </section>
    </main>
  );
}
