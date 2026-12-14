"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Signup() {
  const router = useRouter();
  const { login, showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!name.trim()) er.name = "Please enter your full name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) er.email = "Enter a valid email address.";
    if (password.length < 6) er.password = "Password must be at least 6 characters.";
    setErr(er);
    if (Object.keys(er).length) return;
    login({ name: name.trim(), email });
    showToast("Welcome to EYETA, " + name.trim().split(" ")[0]);
    router.push("/home");
  };
  const google = () => { login({ name: "Ababa Yohannes", email: "ababa@eyeta.art" }); showToast("Signed in with Google"); router.push("/home"); };
  return (
    <div style={{ position: "relative", minHeight: "100%" }}>
      <img className="auth-bg" src="/artworks/extra-11.webp" alt="Colourful portrait painting" />
      <div className="auth-shade" />
      <div className="auth-copy">
        <h1>Sign up and<br />Visit our website</h1>
        <p>Book, Locate &amp; Explore</p>
      </div>
      <div className="auth-actions">
        <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
          <div className="field" style={{ margin: 0 }}>
            <input aria-label="Full name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} style={{ background: "rgba(255,255,255,.92)", color: "#171512", border: 0 }} />
            {err.name && <div className="err">{err.name}</div>}
          </div>
          <div className="field" style={{ margin: 0 }}>
            <input aria-label="Email" type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ background: "rgba(255,255,255,.92)", color: "#171512", border: 0 }} />
            {err.email && <div className="err">{err.email}</div>}
          </div>
          <div className="field" style={{ margin: 0 }}>
            <input aria-label="Password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ background: "rgba(255,255,255,.92)", color: "#171512", border: 0 }} />
            {err.password && <div className="err">{err.password}</div>}
          </div>
          <button className="btn-cream" type="submit">Sign up <span>→</span></button>
        </form>
        <button className="btn-black" onClick={google}><b style={{ fontFamily: "Georgia,serif", fontSize: 18 }}>G</b> Use Google to sign-In</button>
        <p style={{ textAlign: "center", fontSize: 13.5 }}>Already have an account? <Link href="/login" style={{ textDecoration: "underline", fontWeight: 700 }}>Log in</Link></p>
      </div>
    </div>
  );
}