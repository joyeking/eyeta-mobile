import Link from "next/link";
import { STORIES } from "@/lib/data";
import { TopRow } from "@/components/ui";

export default function Stories() {
  return (
    <div className="page-cream" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1 style={{ color: "#171512" }}>Stories</h1>
      <p className="body-text pad" style={{ marginBottom: 22 }}>Coffee, music, highlands and the city — short reads from inside the museum.</p>
      {STORIES.map((s) => (
        <Link key={s.id} href={"/stories/" + s.id} className="listcard">
          <img src={s.image} alt="" />
          <span style={{ flex: 1 }}><span className="kicker" style={{ color: "var(--orange)" }}>{s.kicker}</span><b style={{ marginTop: 4 }}>{s.title}</b><span>{s.read} read</span></span>
          <span aria-hidden>→</span>
        </Link>
      ))}
      <div className="pad" style={{ marginTop: 6 }}><p className="body-text">Where we celebrate art, artists and creative works — connect with like-minded people and experts.</p></div>
    </div>
  );
}