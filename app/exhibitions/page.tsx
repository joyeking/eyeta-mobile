import Link from "next/link";
import { EXHIBITIONS } from "@/lib/data";
import { TopRow, ExhibitionCard, Segmented } from "@/components/ui";

export default function Exhibitions() {
  return (
    <div className="page-dark" style={{ paddingTop: 6, paddingBottom: 110 }}>
      <TopRow />
      <h1>Exhibitions</h1>
      <p className="body-text pad" style={{ marginBottom: 20 }}>Now showing at the Ethiopia Museum of Art and Science.</p>
      <Segmented />
      {EXHIBITIONS.map((ex) => <ExhibitionCard key={ex.id} ex={ex} />)}
      <div className="pad"><Link href="/visit" className="btn-cream">Book a tour →</Link></div>
    </div>
  );
}