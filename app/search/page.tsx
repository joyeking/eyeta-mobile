"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ARTISTS, ARTWORKS, EXHIBITIONS, STORIES, MOVEMENTS } from "@/lib/data";
import { SearchIcon } from "@/components/ui";

const TRENDING = ["Mezgebu Tesema", "Kefetawa", "Cattle", "Stained glass", "Coffee"];

export default function Search() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return null;
    return {
      works: ARTWORKS.filter((w) => (w.title + " " + w.artist + " " + w.tag).toLowerCase().includes(s)),
      artists: ARTISTS.filter((a) => (a.name + " " + a.role).toLowerCase().includes(s)),
      exhibitions: EXHIBITIONS.filter((e) => (e.tag + " " + e.sub + " " + e.body).toLowerCase().includes(s)),
      stories: STORIES.filter((x) => (x.title + " " + x.body).toLowerCase().includes(s)),
      movements: MOVEMENTS.filter((m) => (m.name + " " + m.body).toLowerCase().includes(s)),
    };
  }, [q]);
  const Row = ({ href, img, title, sub }: { href: string; img: string; title: string; sub: string }) => (
    <Link href={href} className="listcard"><img src={img} alt="" /><span style={{ flex: 1 }}><b>{title}</b><span>{sub}</span></span><span aria-hidden>→</span></Link>
  );
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <div className="toprow">
        <Link href="/home" className="circle-x" aria-label="Close search" style={{ fontSize: 17 }}>✕</Link>
        <span className="kicker" style={{ color: "var(--muted)" }}>Search EYETA</span>
        <span style={{ width: 52 }} />
      </div>
      <div className="searchpill" style={{ margin: "14px 22px 18px", width: "calc(100% - 44px)" }}>
        {SearchIcon}
        <input autoFocus aria-label="Search artworks, artists, exhibitions" placeholder="Search artworks, artists…" value={q} onChange={(e) => setQ(e.target.value)} style={{ border: 0, outline: 0, flex: 1, fontSize: 15, color: "#333", background: "transparent" }} />
        {q && <button aria-label="Clear" onClick={() => setQ("")} style={{ color: "#888" }}>✕</button>}
      </div>
      {!results && (
        <div className="pad">
          <div className="kicker" style={{ color: "var(--muted)", marginBottom: 12 }}>Trending</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {TRENDING.map((t) => <button key={t} className="meta-chip" onClick={() => setQ(t)}>{t}</button>)}
          </div>
          <div className="sec-head" style={{ paddingLeft: 0, paddingRight: 0 }}><h2 style={{ fontSize: 17 }}>Museum picks</h2></div>
          <div style={{ display: "grid", gap: 12 }}>
            {ARTWORKS.slice(0, 4).map((w) => <Row key={w.id} href={"/artwork/" + w.id} img={w.image} title={w.title} sub={w.artist} />)}
          </div>
        </div>
      )}
      {results && (
        <div>
          {results.works.length === 0 && results.artists.length === 0 && results.exhibitions.length === 0 && results.stories.length === 0 && results.movements.length === 0 && (
            <p className="pad body-text">Nothing found for “{q}”. Try “Mezgebu”, “cattle” or “coffee”.</p>
          )}
          {results.works.length > 0 && (<><div className="sec-head"><h2>Artworks</h2><span className="kicker" style={{ color: "var(--muted)" }}>{results.works.length}</span></div>{results.works.map((w) => <Row key={w.id} href={"/artwork/" + w.id} img={w.image} title={w.title} sub={w.artist + " · " + w.tag} />)}</>)}
          {results.artists.length > 0 && (<><div className="sec-head"><h2>Artists</h2></div>{results.artists.map((a) => <Row key={a.slug} href={"/artist/" + a.slug} img={a.portrait} title={a.name} sub={a.role} />)}</>)}
          {results.exhibitions.length > 0 && (<><div className="sec-head"><h2>Exhibitions</h2></div>{results.exhibitions.map((e) => <Row key={e.id} href={"/exhibition/" + e.id} img={e.image} title={e.tag + " — " + e.title} sub={e.sub} />)}</>)}
          {results.movements.length > 0 && (<><div className="sec-head"><h2>Movements</h2></div>{results.movements.map((m) => <Row key={m.id} href={"/movements/" + m.id} img={m.image} title={m.name} sub={m.years} />)}</>)}
          {results.stories.length > 0 && (<><div className="sec-head"><h2>Stories</h2></div>{results.stories.map((s) => <Row key={s.id} href={"/stories/" + s.id} img={s.image} title={s.title} sub={s.kicker} />)}</>)}
        </div>
      )}
    </div>
  );
}