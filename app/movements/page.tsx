import Link from "next/link";
import { MOVEMENTS } from "@/lib/data";
import { TopRow } from "@/components/ui";

export default function Movements() {
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1>Art Movements</h1>
      <p className="body-text pad" style={{ marginBottom: 22 }}>From the elegance of old art to modern simplicity — the movements that shaped Ethiopian painting.</p>
      {MOVEMENTS.map((m) => (
        <Link key={m.id} href={"/movements/" + m.id} className="listcard">
          <img src={m.image} alt={m.name} />
          <span style={{ flex: 1 }}><b>{m.name}</b><span>{m.years}</span><span style={{ display: "block", marginTop: 4, lineHeight: 1.45 }}>{m.body}</span></span>
          <span aria-hidden>→</span>
        </Link>
      ))}
    </div>
  );
}