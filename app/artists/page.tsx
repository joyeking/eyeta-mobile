"use client";
import Link from "next/link";
import { useState } from "react";
import { ARTISTS, ARTWORKS } from "@/lib/data";
import { TopRow, SearchIcon } from "@/components/ui";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Artists() {
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState<string | null>(null);
  const filtered = ARTISTS.filter((a) =>
    (!letter || a.name.toUpperCase().startsWith(letter)) &&
    (a.name.toLowerCase().includes(q.toLowerCase()) || a.role.toLowerCase().includes(q.toLowerCase()))
  );
  const byWork = ARTWORKS.filter((w) => ["red-cloak", "hijab-portrait", "stained-women", "blue-cathedral", "kefetawa", "gold-face"].includes(w.id));
  return (
    <div className="page-brown">
      <TopRow />
      <h1>Explore Artist<br />By Name</h1>
      <div className="searchpill" style={{ margin: "0 24px 20px", width: "calc(100% - 48px)" }}>
        {SearchIcon}
        <input aria-label="Search artists" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} style={{ border: 0, outline: 0, flex: 1, fontSize: 15, color: "#333", background: "transparent" }} />
        {q && <button aria-label="Clear search" onClick={() => setQ("")} style={{ color: "#888", fontSize: 16 }}>✕</button>}
      </div>
      <div className="abc">
        {LETTERS.slice(0, 14).map((l) => (
          <button key={l} className={letter === l ? "on" : ""} onClick={() => setLetter(letter === l ? null : l)} aria-pressed={letter === l}>{l}</button>
        ))}
      </div>
      <div style={{ padding: "20px 0 0" }}>
        {filtered.length === 0 && <p className="pad body-text" style={{ paddingBottom: 8 }}>No artists match — try another letter or clear the search.</p>}
        {filtered.map((a) => (
          <Link key={a.slug} href={"/artist/" + a.slug} className="artistrow">
            <span className="avatar"><img src={a.portrait} alt={a.name} /></span>
            <span style={{ flex: 1 }}><b>{a.name}</b><span>{a.role} · {ARTWORKS.filter((w) => w.artistSlug === a.slug).length} works</span></span>
            <span aria-hidden>→</span>
          </Link>
        ))}
      </div>
      <h2 style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.2, padding: "30px 24px 18px" }}>Explore More<br />Artist By work</h2>
      <div className="hshelf" style={{ paddingLeft: 24 }}>
        {byWork.map((w) => (
          <Link key={w.id} href={"/artwork/" + w.id} className="bigcard">
            <img src={w.image} alt={w.title + " by " + w.artist} loading="lazy" />
          </Link>
        ))}
      </div>
      <div className="arrowbar" style={{ position: "relative", left: 0, right: 0, bottom: 0, margin: "22px 20px 0", background: "rgba(0,0,0,.45)" }}>
        <div className="arrows"><Link href="/home" className="prev" style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center" }}>←</Link><Link href="/exhibitions" className="next" style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center" }}>→</Link></div>
        <Link href="/search" aria-label="Search" style={{ padding: 8 }}>{SearchIcon}</Link>
      </div>
    </div>
  );
}