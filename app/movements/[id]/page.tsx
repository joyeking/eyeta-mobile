import Link from "next/link";
import { notFound } from "next/navigation";
import { MOVEMENTS, artistBySlug } from "@/lib/data";
import { BackRow } from "@/components/ui";

export function generateStaticParams() { return MOVEMENTS.map((m) => ({ id: m.id })); }

export default async function MovementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = MOVEMENTS.find((x) => x.id === id);
  if (!m) notFound();
  const artists = m.artistSlugs.map(artistBySlug).filter(Boolean);
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <BackRow href="/movements" label="Art Movements" />
      <img className="hero-img" src={m.image} alt={m.name} style={{ height: 320, marginTop: 12 }} />
      <div className="detail-body">
        <div className="kicker" style={{ color: "var(--orange)" }}>{m.years}</div>
        <h1 style={{ marginTop: 8 }}>{m.name}</h1>
        <p className="body-text" style={{ marginTop: 14 }}>{m.body}</p>
      </div>
      <div className="sec-head"><h2>Key artists</h2></div>
      {artists.map((a) => a && (
        <Link key={a.slug} href={"/artist/" + a.slug} className="artistrow">
          <span className="avatar"><img src={a.portrait} alt={a.name} /></span>
          <span style={{ flex: 1 }}><b>{a.name}</b><span>{a.role}</span></span><span aria-hidden>→</span>
        </Link>
      ))}
    </div>
  );
}