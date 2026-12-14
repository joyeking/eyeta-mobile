"use client";
import Link from "next/link";
import { ARTWORKS, EXHIBITIONS } from "@/lib/data";
import { TopRow, WorkCard, ExhibitionCard, Segmented, SearchIcon } from "@/components/ui";

const QUICK = [
  { href: "/about", label: "Contact", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c1-3.4 3.4-5 6-5s5 1.6 6 5M16 5.5a3.5 3.5 0 0 1 0 6.4M18.5 15.2c1.4.8 2.2 2.3 2.5 4.8"/></svg>) },
  { href: "/saved", label: "Selected", icon: (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>) },
  { href: "/visit", label: "Book", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>) },
  { href: "/map", label: "Location", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>) },
  { href: "/visit", label: "Travel", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 12h16M7 21l1.5-4M17 21l-1.5-4"/></svg>) },
];

export default function Home() {
  const mezgebu = ARTWORKS.filter((a) => a.artistSlug === "mezgebu-tesema").slice(0, 6);
  const zerihun = ARTWORKS.filter((a) => a.artistSlug === "zerihun-yetmgeta");
  return (
    <div>
      <div className="home-olive">
        <TopRow />
        <h1>Ethiopia Museum of Art and Science</h1>
        <Link href="/search" className="searchpill">{SearchIcon}<span>Search</span></Link>
        <div className="quickrow">
          {QUICK.map((q) => (
            <Link key={q.label} href={q.href} className="quick"><span className="qc">{q.icon}</span>{q.label}</Link>
          ))}
        </div>
        <div className="shelf-title">Mezgebu Tesmas</div>
        <div className="hshelf">
          {mezgebu.map((w) => <WorkCard key={w.id} w={w} />)}
        </div>
      </div>
      <div className="page-dark" style={{ paddingTop: 26 }}>
        <Segmented />
        {EXHIBITIONS.slice(0, 2).map((ex) => <ExhibitionCard key={ex.id} ex={ex} />)}
        <div className="sec-head"><h2>Zerihun Yetmgeta</h2><Link href="/artist/zerihun-yetmgeta">View artist →</Link></div>
        <div className="hshelf" style={{ paddingBottom: 4 }}>
          {zerihun.map((w) => <WorkCard key={w.id} w={w} />)}
        </div>
        <div className="sec-head"><h2>More exhibitions</h2><Link href="/exhibitions">See all →</Link></div>
        {EXHIBITIONS.slice(2).map((ex) => <ExhibitionCard key={ex.id} ex={ex} />)}
        <div className="arrowbar" style={{ position: "relative", left: 0, right: 0, bottom: 0, margin: "10px 20px 0" }}>
          <div className="arrows"><Link href="/collections" className="prev" style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center" }}>←</Link><Link href="/artists" className="next" style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center" }}>→</Link></div>
          <Link href="/search" aria-label="Search" style={{ padding: 8 }}>{SearchIcon}</Link>
        </div>
      </div>
    </div>
  );
}