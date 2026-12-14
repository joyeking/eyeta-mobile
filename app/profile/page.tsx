"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { BackRow } from "@/components/ui";

export default function Profile() {
  const router = useRouter();
  const { user, logout, saved, bookings, showToast } = useStore();
  const [notif, setNotif] = useState(true);
  const [lang, setLang] = useState("English");
  const name = user?.name ?? "Ababa Yohannes";
  const initials = name.split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <BackRow href="/home" label="Profile" />
      <div style={{ textAlign: "center", padding: "22px 24px 8px" }}>
        <span className="avatar" style={{ width: 104, height: 104, margin: "0 auto", display: "block" }}><img src="/images/avatar.webp" alt={name} /></span>
        <h1 style={{ padding: "16px 0 4px" }}>{name}</h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>{user?.email ?? "ababa@eyeta.art"}</p>
        <span className="chip" style={{ marginTop: 14, color: "var(--orange)" }}>EYETA Member · {initials}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "20px 22px" }}>
        <Link href="/saved" style={{ textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900 }}>{saved.length}</div><div className="kicker" style={{ color: "var(--muted)", marginTop: 4 }}>Selected</div></Link>
        <Link href="/visit" style={{ textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900 }}>{bookings.length}</div><div className="kicker" style={{ color: "var(--muted)", marginTop: 4 }}>Tickets</div></Link>
        <Link href="/collections" style={{ textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900 }}>6</div><div className="kicker" style={{ color: "var(--muted)", marginTop: 4 }}>Rooms</div></Link>
      </div>
      <nav aria-label="Profile">
        <Link href="/visit" className="setrow"><span>My tickets &amp; bookings</span><span>→</span></Link>
        <Link href="/saved" className="setrow"><span>Selected artworks</span><span>→</span></Link>
        <div className="setrow"><span>Exhibition notifications</span><button className={"toggle" + (notif ? " on" : "")} aria-pressed={notif} aria-label="Toggle notifications" onClick={() => { setNotif(!notif); showToast(notif ? "Notifications off" : "Notifications on"); }} /></div>
        <button className="setrow" onClick={() => { const next = lang === "English" ? "አማርኛ" : "English"; setLang(next); showToast("Language: " + next); }}><span>Language</span><span style={{ color: "var(--muted)" }}>{lang} →</span></button>
        <Link href="/about" className="setrow"><span>About EYETA</span><span>→</span></Link>
        <Link href="/search" className="setrow"><span>Help &amp; search</span><span>→</span></Link>
      </nav>
      <div className="pad" style={{ marginTop: 24, display: "grid", gap: 12 }}>
        {user ? (
          <button className="btn-black" style={{ border: "1px solid var(--line)" }} onClick={() => { logout(); showToast("Logged out — selam!"); router.push("/login"); }}>Log out</button>
        ) : (
          <Link href="/signup" className="btn-cream">Sign up →</Link>
        )}
        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 12 }}>EYETA · Ethiopia Museum of Art and Science · Book, Locate &amp; Explore</p>
      </div>
    </div>
  );
}