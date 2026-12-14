import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTWORKS, ROOMS, artwork } from "@/lib/data";
import SaveButton from "@/components/SaveButton";
import { WorkCard } from "@/components/ui";

export function generateStaticParams() { return ARTWORKS.map((a) => ({ id: a.id })); }

export default async function ArtworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const w = artwork(id);
  if (!w) notFound();
  const room = ROOMS.find((r) => r.id === w.room);
  const idx = ARTWORKS.findIndex((a) => a.id === id);
  const prev = ARTWORKS[(idx - 1 + ARTWORKS.length) % ARTWORKS.length];
  const next = ARTWORKS[(idx + 1) % ARTWORKS.length];
  const more = ARTWORKS.filter((a) => a.artistSlug === w.artistSlug && a.id !== id).slice(0, 6);
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <div style={{ position: "relative" }}>
        <img className="hero-img" src={w.image} alt={w.title + " by " + w.artist} />
        <Link href="/home" aria-label="Back" style={{ position: "absolute", top: 18, left: 18, width: 46, height: 46, borderRadius: "50%", background: "rgba(0,0,0,.55)", display: "grid", placeItems: "center", fontSize: 19, backdropFilter: "blur(6px)" }}>←</Link>
        <span className="chip" style={{ position: "absolute", left: 18, bottom: 16, background: "rgba(0,0,0,.55)", backdropFilter: "blur(6px)", color: "#fff" }}>{w.tag}</span>
        <div style={{ position: "absolute", right: 18, bottom: 16, display: "flex", gap: 8 }}>
          <Link href={"/artwork/" + prev.id} aria-label={"Previous artwork: " + prev.title} style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,.85)", color: "#111", display: "grid", placeItems: "center" }}>←</Link>
          <Link href={"/artwork/" + next.id} aria-label={"Next artwork: " + next.title} style={{ width: 42, height: 42, borderRadius: "50%", background: "#fff", color: "#111", display: "grid", placeItems: "center" }}>→</Link>
        </div>
      </div>
      <div className="detail-body">
        <div className="kicker" style={{ color: "var(--orange)" }}>{room?.theme ?? "EYETA Collection"}</div>
        <h1 style={{ marginTop: 8 }}>{w.title}</h1>
        <Link href={"/artist/" + w.artistSlug} style={{ fontSize: 17, fontWeight: 700, display: "inline-block", marginTop: 8, textDecoration: "underline", textUnderlineOffset: 4 }}>{w.artist}</Link>
        <div className="meta-row">
          <span className="meta-chip">{room?.name}</span>
          <span className="meta-chip">{w.tag}</span>
          <span className="meta-chip">EYETA Collection</span>
        </div>
        <p className="body-text">{w.caption}</p>
        <SaveButton id={w.id} title={w.title} />
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          <Link href={"/map?room=" + w.room} className="btn-cream">Find it on the floor plan →</Link>
          <Link href="/visit" className="btn-black" style={{ border: "1px solid var(--line)" }}>Book a tour to see it live</Link>
        </div>
      </div>
      {more.length > 0 && (
        <>
          <div className="sec-head"><h2>More by this artist</h2><Link href={"/artist/" + w.artistSlug}>Artist page →</Link></div>
          <div className="hshelf">{more.map((m) => <WorkCard key={m.id} w={m} />)}</div>
        </>
      )}
    </div>
  );
}