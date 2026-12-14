import Link from "next/link";
import { ROOMS, artwork } from "@/lib/data";
import { TopRow } from "@/components/ui";

export default function Collections() {
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1>Collections</h1>
      <p className="body-text pad" style={{ marginBottom: 22 }}>Six rooms, one floor plan. Tap a room to see its works, or open the map to locate it in the museum.</p>
      {ROOMS.map((r) => {
        const first = artwork(r.works[0] ?? "");
        return (
          <Link key={r.id} href={"/collections/" + r.id} className="listcard">
            {first && <img src={first.image} alt={first.title} />}
            <span style={{ flex: 1 }}>
              <b>{r.name}</b>
              <span>{r.theme} · {r.works.length} works</span>
              <span style={{ display: "block", marginTop: 4 }}>{r.blurb}</span>
            </span>
            <span aria-hidden>→</span>
          </Link>
        );
      })}
      <div className="pad" style={{ marginTop: 8 }}>
        <Link href="/map" className="btn-cream">Open the floor plan →</Link>
      </div>
    </div>
  );
}