import Link from "next/link";
import { notFound } from "next/navigation";
import { STORIES } from "@/lib/data";
import { BackRow } from "@/components/ui";

export function generateStaticParams() { return STORIES.map((s) => ({ id: s.id })); }

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = STORIES.find((x) => x.id === id);
  if (!s) notFound();
  return (
    <div className="page-cream" style={{ paddingBottom: 110 }}>
      <BackRow href="/stories" label="Stories" dark />
      <img className="hero-img" src={s.image} alt={s.title} style={{ height: 340, marginTop: 12 }} />
      <div className="detail-body">
        <div className="kicker" style={{ color: "var(--orange)" }}>{s.kicker} · {s.read} read</div>
        <h1 style={{ marginTop: 10 }}>{s.title}</h1>
        <p className="body-text" style={{ marginTop: 16, fontSize: 16 }}>{s.body}</p>
        <p className="body-text" style={{ marginTop: 16, fontSize: 16 }}>Founded with a passion for art &amp; excellence in Ethiopia, our journey began in the heart of Addis. Over years it evolved into large exhibitions and galleries, to celebrate artful mastery, creative works and strong devotion of our great artists.</p>
        <Link href="/visit" className="btn-cream" style={{ marginTop: 22 }}>Experience the vibe — Book a tour →</Link>
        <Link href="/stories" style={{ display: "block", textAlign: "center", marginTop: 16, fontWeight: 700, textDecoration: "underline" }}>More stories</Link>
      </div>
    </div>
  );
}