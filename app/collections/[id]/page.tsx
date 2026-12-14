import Link from "next/link";
import { notFound } from "next/navigation";
import { ROOMS, artwork } from "@/lib/data";
import { BackRow, WorkCard } from "@/components/ui";

export function generateStaticParams() { return ROOMS.map((r) => ({ id: r.id })); }

export default async function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = ROOMS.find((r) => r.id === id);
  if (!room) notFound();
  const works = room.works.map(artwork).filter(Boolean);
  const first = works[0];
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <BackRow href="/collections" label="Collections" />
      {first && <img className="hero-img" src={first.image} alt={first.title} style={{ height: 300, marginTop: 12 }} />}
      <div className="detail-body">
        <div className="kicker" style={{ color: "var(--orange)" }}>{room.theme}</div>
        <h1 style={{ marginTop: 8 }}>{room.name}</h1>
        <p className="body-text" style={{ marginTop: 12 }}>{room.blurb}</p>
        <div className="meta-row"><span className="meta-chip">{works.length} works</span><span className="meta-chip">Floor plan room</span></div>
        <Link href={"/map?room=" + room.id} className="btn-cream">Show on floor plan →</Link>
      </div>
      <div className="sec-head"><h2>In this room</h2></div>
      <div className="grid2">
        {works.map((w) => w && <WorkCard key={w.id} w={w} />)}
      </div>
    </div>
  );
}