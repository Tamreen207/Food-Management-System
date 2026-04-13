import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { saveSession, request } from "../src/services/api";
import styles from "./Auth.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("Use admin@foodms.com / Admin@123 for admin login.");

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      saveSession(result.token, result.user);
      router.push("/");
      setForm({ email: "", password: "" });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className={styles.authPage}>
      <section className={styles.authCard}>
        <header className={styles.authHeader}>
          <h1>Login</h1>
          <Link href="/" className={styles.homeLink}>Home</Link>
        </header>
        <p className={styles.authSubtitle}>Sign in to access menu and place orders.</p>

        <form className={styles.formGrid} onSubmit={onSubmit}>
          <div className={styles.fieldWrap}>
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>
          <div className={styles.fieldWrap}>
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              required
            />
          </div>
          <button type="submit" className={styles.submitBtn}>Login</button>
        </form>

        <section className={styles.authMessage}>{message}</section>

        <p className={styles.swapAuth}>
          New user? <Link href="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
