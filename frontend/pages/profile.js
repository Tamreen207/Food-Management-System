import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getAuthUser } from "../src/services/api";
import styles from "./Profile.module.css";

const quickLinks = [
  { label: "Orders", href: "/orders", icon: "📦" },
  { label: "Favorites", href: "/favorites", icon: "❤️" },
  { label: "Menu", href: "/menu", icon: "🍽️" },
  { label: "Settings", href: "/settings", icon: "⚙️" },
];

const savedAddresses = [
  {
    label: "Home",
    value: "RGUKT RK Valley, Idupulapaya, Kadapa, Andhra Pradesh",
  },
  {
    label: "Campus Block",
    value: "Student Residential Block, RGUKT Campus",
  },
];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("Keep your profile details updated for faster checkout.");

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

  const initials = useMemo(() => {
    if (!user?.name) return "UH";
    return user.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  }, [user]);

  const handleAction = (message) => setNotice(message);

  return (
    <main className={styles.page}>
      <section className={styles.heroCard}>
        <div className={styles.heroCopy}>
          <span className={styles.kicker}>Account Center</span>
          <h1>Profile & Preferences</h1>
          <p>
            Manage your account details, saved addresses, delivery preferences, and
            security options from one clean dashboard.
          </p>
          <div className={styles.heroActions}>
            <Link href="/orders" className={styles.primaryBtn}>View Orders</Link>
            <Link href="/menu" className={styles.secondaryBtn}>Continue Ordering</Link>
          </div>
        </div>

        <div className={styles.heroPanel}>
          <div className={styles.avatar}>{initials}</div>
          <div>
            <div className={styles.userName}>{user?.name || "Guest User"}</div>
            <div className={styles.userMeta}>{user?.email || "No active session"}</div>
            <div className={styles.badgeRow}>
              <span className={styles.roleBadge}>{user?.role || "customer"}</span>
              <span className={styles.statusBadge}>{user ? "Verified session" : "Login required"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsGrid}>
        <article className={styles.statCard}>
          <span>Saved Addresses</span>
          <strong>{savedAddresses.length}</strong>
        </article>
        <article className={styles.statCard}>
          <span>Delivery Score</span>
          <strong>98%</strong>
        </article>
        <article className={styles.statCard}>
          <span>Active Devices</span>
          <strong>1</strong>
        </article>
        <article className={styles.statCard}>
          <span>Member Status</span>
          <strong>Gold</strong>
        </article>
      </section>

      {!user ? (
        <section className={styles.emptyState}>
          <h2>Sign in to manage your profile</h2>
          <p>You’re viewing the profile page without an active session. Sign in to update your details and saved addresses.</p>
          <div className={styles.heroActions}>
            <Link href="/login" className={styles.primaryBtn}>Login</Link>
            <Link href="/register" className={styles.secondaryBtn}>Create Account</Link>
          </div>
        </section>
      ) : null}

      <section className={styles.contentGrid}>
        <aside className={styles.sidebarCard}>
          <h3>Profile Menu</h3>
          <nav className={styles.sidebarNav}>
            <Link href="/profile" className={styles.sidebarLinkActive}>👤 Profile Overview</Link>
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.sidebarLink}>
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        <div className={styles.mainColumn}>
          <section className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <h2>Personal Details</h2>
              <button type="button" className={styles.ghostBtn} onClick={() => handleAction("Profile details saved locally.")}>Save Profile</button>
            </div>
            <div className={styles.formGrid}>
              <label>
                Full Name
                <input defaultValue={user?.name || "Foodie User"} />
              </label>
              <label>
                Email Address
                <input defaultValue={user?.email || "guest@foodiehub.com"} />
              </label>
              <label>
                Phone Number
                <input defaultValue="+91 98765 43210" />
              </label>
              <label>
                Preferred Language
                <select defaultValue="English">
                  <option>English</option>
                  <option>Telugu</option>
                  <option>Hindi</option>
                </select>
              </label>
            </div>
          </section>

          <section className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <h2>Saved Addresses</h2>
              <button type="button" className={styles.ghostBtn} onClick={() => handleAction("Address book refreshed.")}>Refresh</button>
            </div>
            <div className={styles.addressList}>
              {savedAddresses.map((address) => (
                <article key={address.label} className={styles.addressItem}>
                  <div>
                    <strong>{address.label}</strong>
                    <p>{address.value}</p>
                  </div>
                  <button type="button" className={styles.linkBtn} onClick={() => handleAction(`${address.label} selected for checkout.`)}>
                    Use this
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.twoCol}>
            <article className={styles.infoCard}>
              <h2>Security</h2>
              <p>Update your password and keep account access private.</p>
              <button type="button" className={styles.primaryBtnSmall} onClick={() => handleAction("Password reset flow opened.")}>Change Password</button>
            </article>

            <article className={styles.infoCard}>
              <h2>Delivery Preferences</h2>
              <p>Set your order instructions, cutlery preferences, and contact options.</p>
              <button type="button" className={styles.primaryBtnSmall} onClick={() => handleAction("Delivery preferences updated.")}>Edit Preferences</button>
            </article>
          </section>

          <div className={styles.notice}>{notice}</div>
        </div>
      </section>
    </main>
  );
}