"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HIDE = ["/", "/signup", "/login", "/menu"];
const I = {
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></svg>,
  layers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>,
  map: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>,
  ticket: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M13 6v2M13 11v2M13 16v2" strokeDasharray="1 3"/></svg>,
};
const TABS = [
  { href: "/home", label: "Home", icon: I.home, match: (p: string) => p === "/home" || p.startsWith("/artwork") || p.startsWith("/artist") },
  { href: "/collections", label: "Collections", icon: I.layers, match: (p: string) => p.startsWith("/collections") || p.startsWith("/exhibitions") || p.startsWith("/artists") },
  { href: "/map", label: "Maps", icon: I.map, match: (p: string) => p.startsWith("/map") },
  { href: "/visit", label: "Visit", icon: I.ticket, match: (p: string) => p.startsWith("/visit") || p.startsWith("/saved") || p.startsWith("/profile") },
];

export default function TabBar() {
  const path = usePathname() || "/";
  if (HIDE.includes(path)) return null;
  return (
    <nav className="tabbar" aria-label="Primary">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={t.match(path) ? "on" : ""}>{t.icon}<span>{t.label}</span></Link>
      ))}
    </nav>
  );
}