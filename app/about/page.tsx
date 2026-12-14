import Link from "next/link";
import { TopRow } from "@/components/ui";

export default function About() {
  return (
    <div className="page-cream" style={{ paddingBottom: 110 }}>
      <TopRow />
      <div className="pad" style={{ paddingTop: 8 }}>
        <div className="kicker" style={{ color: "var(--orange)" }}>ETHIOPIAN ART AND ARTISTS RECOGINTION EXHIBITIONS</div>
        <h1 style={{ padding: "14px 0 0", fontSize: 40 }}>ABOUT</h1>
      </div>
      <img src="/artworks/entry-hero.webp" alt="Figures and Suns painting" style={{ width: "calc(100% - 44px)", margin: "20px 22px", borderRadius: 20, height: 240, objectFit: "cover" }} />
      <div className="pad">
        <p className="body-text">Where we celebrate art, artists and creative works, see the elegant of the old art fused with modern simplicity. connect with like minded people and experts, we also have prepare music &amp; coffee to elevate your touring experience.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, margin: "20px 0" }}>
          {["TRIP ADVISOR", "BEST EVENTS", "ART STORE", "QUALITY PRINTS AND ARTEFACTS"].map((b) => <span key={b} className="meta-chip">{b}</span>)}
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <Link href="/visit" className="btn-cream">START BOOKING →</Link>
          <Link href="/stories" className="btn-black" style={{ background: "#171512" }}>EXPERIANCE THE VIBE</Link>
        </div>
        <h2 className="serif" style={{ fontSize: 24, margin: "30px 0 12px", color: "#171512" }}>OUR STORY</h2>
        <p className="body-text">Founded with a passion for art &amp; excellence in Ethiopia our journey began in the heart of Addis . Over years, it evolved into a large exhibitions and galleries, to celebrate artful mastery, creative works and strong devotion of our great artists.</p>
        <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
          <Link href="/artists" className="btn-cream">Meet the artists →</Link>
          <Link href="/map" className="btn-black" style={{ background: "#171512" }}>Locate us on the floor plan</Link>
        </div>
      </div>
    </div>
  );
}