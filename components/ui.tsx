"use client";
import Link from "next/link";
import type { Artwork, Exhibition } from "@/lib/data";
import { useStore } from "@/lib/store";

export const SearchIcon = (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>);
export const ArrowIcon = (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 12h16M14 6l6 6-6 6"/></svg>);

export function TopRow() {
  const { user } = useStore();
  return (
    <div className="toprow">
      <Link href="/menu" className="burger" aria-label="Open menu"><span><i /><i /><i /></span></Link>
      <Link href="/profile" className="avatar" aria-label="Profile — see profile">
        <img src="/images/avatar.webp" alt={user?.name ?? "Ababa Yohannes"} />
      </Link>
    </div>
  );
}

export function WorkCard({ w, light }: { w: Artwork; light?: boolean }) {
  return (
    <Link href={"/artwork/" + w.id} className="workcard">
      <div className="imgw"><img src={w.image} alt={w.title + " by " + w.artist} loading="lazy" /></div>
      <h3>{w.title}</h3>
      <p>{w.artist}{light ? "" : ""}</p>
    </Link>
  );
}

export function ExhibitionCard({ ex }: { ex: Exhibition }) {
  return (
    <Link href={"/exhibition/" + ex.id} className={"excard " + ex.tone}>
      <div className="inner">
        <span className="chip">{ex.tag}</span>
        <div className="title">{ex.title}</div>
        <div className="sub">{ex.sub}</div>
      </div>
      <div className="imgw"><img src={ex.image} alt={ex.tag + " exhibition artwork"} loading="lazy" /></div>
      <div className="foot"><span>GET STARTED</span>{ArrowIcon}</div>
    </Link>
  );
}

export function Segmented() {
  return (
    <div className="seg">
      <Link href="/collections" className="on">Explore More</Link>
      <Link href="/menu">Menu</Link>
    </div>
  );
}

export function BackRow({ href, label, dark }: { href: string; label: string; dark?: boolean }) {
  return (
    <div className="backrow" style={dark ? { color: "#171512" } : undefined}>
      <Link href={href} aria-label="Go back" style={{ fontSize: 20 }}>←</Link>
      <span>{label}</span>
    </div>
  );
}