"use client";
import Link from "next/link";
import { ARTWORKS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { TopRow, WorkCard } from "@/components/ui";

export default function Saved() {
  const { saved } = useStore();
  const works = ARTWORKS.filter((w) => saved.includes(w.id));
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1>Selected ★</h1>
      <p className="body-text pad" style={{ marginBottom: 20 }}>Your saved works — tap the ☆ on any artwork to add it here.</p>
      {works.length === 0 ? (
        <div className="pad" style={{ display: "grid", gap: 14 }}>
          <p className="body-text">Nothing selected yet. Start with the museum pick:</p>
          <Link href="/artwork/cattle-cliff" className="btn-cream">Open Cattle on the Cliff →</Link>
          <Link href="/artists" className="btn-black" style={{ border: "1px solid var(--line)" }}>Explore artists A–Z</Link>
        </div>
      ) : (
        <div className="grid2">{works.map((w) => <WorkCard key={w.id} w={w} />)}</div>
      )}
    </div>
  );
}