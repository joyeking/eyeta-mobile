"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { SearchIcon } from "@/components/ui";

const LINKS = [
  { href: "/home", label: "Home", note: "Start here", on: true },
  { href: "/artists", label: "Artists", note: "A–Z" },
  { href: "/exhibitions", label: "Exhibitions", note: "Now showing" },
  { href: "/movements", label: "Art Movements", note: "History" },
  { href: "/collections", label: "Collections", note: "6 rooms" },
  { href: "/stories", label: "Stories", note: "Coffee & music" },
  { href: "/about", label: "About", note: "Our story" },
  { href: "/visit", label: "Book a Tour", note: "Visit us" },
];

export default function Menu() {
  const router = useRouter();
  const { user } = useStore();
  return (
    <div className="menu-page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button className="circle-x" aria-label="Close menu" onClick={() => router.back()}>✕</button>
        <Link href="/search" aria-label="Search" style={{ padding: 10 }}>{SearchIcon}</Link>
      </div>
      <Link href="/profile" className="menu-user">
        <span className="avatar"><img src="/images/avatar.webp" alt="" /></span>
        <span><b>{user?.name ?? "Ababa Yohannes"}</b><span>See profile</span></span>
      </Link>
      <nav className="menu-links" aria-label="Menu">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={l.on ? "on" : ""}>{l.label}<small>{l.note}</small></Link>
        ))}
      </nav>
      <p style={{ marginTop: 36, color: "var(--muted)", fontSize: 13, lineHeight: 1.6 }}>EYETA — Ethiopia Museum of Art and Science<br />Book, Locate &amp; Explore</p>
      <nav className="tabbar" aria-label="Primary" style={{ position: "fixed", left: 16, right: 16 }}>
        <Link href="/home" className="on"><span style={{ fontSize: 19 }}>⌂</span><span>Home</span></Link>
        <Link href="/collections"><span style={{ fontSize: 19 }}>▦</span><span>Collections</span></Link>
        <Link href="/map"><span style={{ fontSize: 19 }}>⌖</span><span>Maps</span></Link>
        <Link href="/visit"><span style={{ fontSize: 19 }}>🎟</span><span>Visit</span></Link>
      </nav>
    </div>
  );
}