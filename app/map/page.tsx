"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ROOMS, artwork } from "@/lib/data";
import { TopRow } from "@/components/ui";

const DOORS: Array<[number, number, number, number]> = [
  [9, 3.3, 9, 5.7], [3.3, 9, 5.7, 9], [12.3, 9, 14.7, 9], [9, 12.3, 9, 14.7],
  [18, 12.3, 18, 14.7], [3.3, 18, 5.7, 18], [12.3, 18, 14.7, 18], [21.3, 18, 23.7, 18],
];
const NAMES: Record<string, string> = { entry: "Entry", modernists: "Modernists", contemporary: "Contemporary", story: "Story & Coffee", study: "Print Study", hall: "Long Hall" };

function Plan() {
  const params = useSearchParams();
  const initial = params.get("room") || "entry";
  const [active, setActive] = useState(initial);
  const room = ROOMS.find((r) => r.id === active) ?? ROOMS[0];
  const X = (x: number) => 14 + x * 13.4;
  const Y = (z: number) => 14 + z * 13.4;
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1>Floor Plan</h1>
      <p className="body-text pad" style={{ marginBottom: 16 }}>Six rooms around the Long Hall. Tap a room to see what hangs there.</p>
      <div className="mapwrap">
        <svg viewBox="0 0 392 306" role="img" aria-label="Museum floor plan">
          {ROOMS.map((r) => {
            const x = X(r.min[0]), y = Y(r.min[1]), w = (r.max[0] - r.min[0]) * 13.4, h = (r.max[1] - r.min[1]) * 13.4;
            const on = r.id === active;
            return (
              <g key={r.id} onClick={() => setActive(r.id)} style={{ cursor: "pointer" }}>
                <rect x={x} y={y} width={w} height={h} rx="6" fill={on ? "rgba(240,138,29,.28)" : "rgba(239,231,210,.05)"} stroke={on ? "#f08a1d" : "rgba(239,231,210,.45)"} strokeWidth={on ? 2.4 : 1.5} />
                <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fill="#efe7d2" fontSize={r.id === "hall" ? 12 : 10.5} fontWeight="700" fontFamily="Satoshi,sans-serif">{NAMES[r.id]}</text>
                <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fill="rgba(239,231,210,.55)" fontSize="8.5" fontFamily="Satoshi,sans-serif">{r.works.length} works</text>
              </g>
            );
          })}
          {DOORS.map(([x1, z1, x2, z2], i) => (
            <line key={i} x1={X(x1)} y1={Y(z1)} x2={X(x2)} y2={Y(z2)} stroke="#171512" strokeWidth="5" strokeLinecap="round" />
          ))}
          <circle cx={X(4.5)} cy={Y(4.5)} r="6" fill="#f08a1d" stroke="#fff" strokeWidth="2.5"><title>You are here — Entry Hall</title></circle>
          <text x={X(4.5) + 10} y={Y(4.5) + 4} fill="#f4efe2" fontSize="10" fontWeight="700">You are here</text>
        </svg>
      </div>
      <div className="room-meta">
        <div className="kicker" style={{ color: "var(--orange)" }}>{room.theme}</div>
        <h2 style={{ fontSize: 26, fontWeight: 900, marginTop: 6 }}>{room.name}</h2>
        <p className="body-text" style={{ marginTop: 8 }}>{room.blurb}</p>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          {room.works.map(artwork).filter(Boolean).map((w) => w && (
            <Link key={w.id} href={"/artwork/" + w.id} className="listcard" style={{ margin: 0 }}>
              <img src={w.image} alt={w.title} />
              <span style={{ flex: 1 }}><b>{w.title}</b><span>{w.artist}</span></span><span aria-hidden>→</span>
            </Link>
          ))}
        </div>
        <Link href="/visit" className="btn-cream" style={{ marginTop: 18 }}>Book a tour of this room →</Link>
      </div>
    </div>
  );
}
export default function MapPage() {
  return <Suspense fallback={<div className="page-dark" style={{ padding: 32 }}>Loading floor plan…</div>}><Plan /></Suspense>;
}