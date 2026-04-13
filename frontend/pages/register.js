import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { request, saveSession } from "../src/services/api";
import styles from "./Auth.module.css";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("Create a new account");

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      saveSession(result.token, result.user);
      router.push("/");
      setForm({ name: "", email: "", password: "" });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className={styles.authPage}>
      <section className={styles.authCard}>
        <header className={styles.authHeader}>
          <h1>Signup</h1>
          <Link href="/" className={styles.homeLink}>Home</Link>
        </header>
        <p className={styles.authSubtitle}>Create your account to unlock menu and checkout features.</p>

        <form className={styles.formGrid} onSubmit={onSubmit}>
          <div className={styles.fieldWrap}>
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required />
          </div>
          <div className={styles.fieldWrap}>
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} required />
          </div>
          <div className={styles.fieldWrap}>
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} required />
          </div>
          <button type="submit" className={styles.submitBtn}>Create Account</button>
        </form>

        <section className={styles.authMessage}>{message}</section>

        <p className={styles.swapAuth}>
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}
