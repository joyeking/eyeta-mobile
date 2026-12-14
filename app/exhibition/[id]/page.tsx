import Link from "next/link";
import { notFound } from "next/navigation";
import { EXHIBITIONS, artwork } from "@/lib/data";
import { BackRow, WorkCard } from "@/components/ui";

export function generateStaticParams() { return EXHIBITIONS.map((e) => ({ id: e.id })); }

export default async function ExhibitionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ex = EXHIBITIONS.find((e) => e.id === id);
  if (!ex) notFound();
  const works = ex.workIds.map(artwork).filter(Boolean);
  return (
    <div className={"page-" + (ex.tone === "cream" ? "cream" : "dark")} style={{ paddingBottom: 110 }}>
      <BackRow href="/exhibitions" label="Exhibitions" dark={ex.tone === "cream"} />
      <img className="hero-img" src={ex.image} alt={ex.tag} style={{ height: 340, marginTop: 12 }} />
      <div className="detail-body">
        <span className="chip">{ex.tag}</span>
        <h1 style={{ marginTop: 14 }}>{ex.title}</h1>
        <p style={{ fontWeight: 700, marginTop: 6, opacity: 0.85 }}>{ex.sub}</p>
        <p className="body-text" style={{ marginTop: 12 }}>{ex.body}</p>
        <Link href="/visit" className="btn-cream" style={{ marginTop: 18 }}>GET STARTED — Book this exhibition →</Link>
      </div>
      <div className="sec-head"><h2>Works in this exhibition</h2></div>
      <div className="grid2">
        {works.map((w) => w && <WorkCard key={w.id} w={w} />)}
      </div>
    </div>
  );
}