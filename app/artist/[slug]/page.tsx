import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTISTS, ARTWORKS, artistBySlug } from "@/lib/data";
import { WorkCard } from "@/components/ui";

export function generateStaticParams() { return ARTISTS.map((a) => ({ slug: a.slug })); }

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = artistBySlug(slug);
  if (!a) notFound();
  const works = ARTWORKS.filter((w) => w.artistSlug === slug);
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <div style={{ position: "relative" }}>
        <img className="hero-img" src={a.portrait} alt={"Portrait of " + a.name} style={{ objectPosition: "center 20%" }} />
        <Link href="/artists" aria-label="Back to artists" style={{ position: "absolute", top: 18, left: 18, width: 46, height: 46, borderRadius: "50%", background: "rgba(0,0,0,.55)", display: "grid", placeItems: "center", fontSize: 19, backdropFilter: "blur(6px)" }}>←</Link>
      </div>
      <div className="detail-body">
        <div className="kicker" style={{ color: "var(--orange)" }}>{a.role}</div>
        <h1 style={{ marginTop: 8 }}>{a.name}</h1>
        <p className="body-text" style={{ marginTop: 14 }}>{a.bio}</p>
        <div className="meta-row">
          <span className="meta-chip">{works.length} works in the app</span>
          <span className="meta-chip">EYETA Collection</span>
        </div>
        <Link href="/visit" className="btn-cream">Book a guided tour →</Link>
      </div>
      <div className="sec-head"><h2>Works</h2><span className="kicker" style={{ color: "var(--muted)" }}>{works.length} pieces</span></div>
      <div className="grid2">
        {works.map((w) => <WorkCard key={w.id} w={w} />)}
      </div>
      {works.length === 0 && <p className="pad body-text">Works from the original files are being prepared for this artist.</p>}
    </div>
  );
}