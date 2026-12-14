"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Login() {
  const router = useRouter();
  const { login, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setErr("Enter a valid email address."); return; }
    if (password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    login({ name: "Ababa Yohannes", email });
    showToast("Welcome back");
    router.push("/home");
  };
  return (
    <div style={{ position: "relative", minHeight: "100%", background: "#161513" }}>
      <img className="login-img" src="/artworks/extra-01.webp" alt="Portrait painting with gold earrings" />
      <div className="sheet">
        <h1>Hi There!<br />Welcome back</h1>
        <p className="sub">Book, Locate &amp; Explore</p>
        {resetSent ? (
          <div>
            <p className="body-text" style={{ marginBottom: 20 }}>Password reset link sent to <b style={{ color: "var(--cream)" }}>{email || "your email"}</b>. Check your inbox, then come back to log in.</p>
            <button className="btn-cream" onClick={() => setResetSent(false)}>Back to Log-In</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="email">Your Email</label>
              <input id="email" type="email" placeholder="yourname@hi.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {err && <p style={{ color: "#ff9d7a", fontSize: 13, marginBottom: 14 }}>{err}</p>}
            <button className="btn-cream" type="submit">Log-In <span>→</span></button>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <button type="button" onClick={() => { if (email) setResetSent(true); else setErr("Enter your email above first, then tap Forget password."); }} style={{ color: "var(--muted)", fontSize: 13.5, textDecoration: "underline" }}>Forget password</button>
            </div>
            <p style={{ textAlign: "center", marginTop: 22, fontSize: 13.5, color: "var(--muted)" }}>New to EYETA? <Link href="/signup" style={{ color: "var(--cream)", fontWeight: 700 }}>Sign up</Link> · <Link href="/home" style={{ textDecoration: "underline" }}>Continue as guest</Link></p>
          </form>
        )}
      </div>
    </div>
  );
}