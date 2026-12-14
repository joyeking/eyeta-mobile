"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

const SLIDES = [
  { img: "/artworks/extra-14.webp", title: "Welcome to Ethiopia Museum and Art Institute", body: <>Please <Link href="/signup">SIGN-UP</Link> and explore, locate and visit your choice of exhibition and art works.</> },
  { img: "/artworks/extra-11.webp", title: "Book, Locate & Explore", body: "Find every room on the floor plan, save the works you love, and book your tour in under a minute." },
  { img: "/artworks/extra-14.webp", title: "Sign up and Visit our website", body: "The collection, the artists and Story & Coffee — all in your pocket.", card: true },
];

export default function Onboarding() {
  const [i, setI] = useState(0);
  const router = useRouter();
  const { user } = useStore();
  const s = SLIDES[i];
  const last = i === SLIDES.length - 1;
  return (
    <div className="onboard">
      <img className="bg" src={s.img} alt="" />
      <div className="shade" />
      {s.card && (
        <div className="phone-card-wrap">
          <div className="phone-card"><img src="/artworks/extra-14.webp" alt="Cattle on the Cliff painting" /></div>
        </div>
      )}
      <div className="copy" style={s.card ? { textAlign: "center", bottom: 128 } : undefined}>
        <h1>{s.title}</h1>
        <p>{s.body}</p>
        <div className="slide-dots" style={s.card ? { justifyContent: "center" } : undefined}>
          {SLIDES.map((_, d) => <i key={d} className={d === i ? "on" : ""} />)}
        </div>
        {last && <Link href="/signup" className="btn-black" style={{ marginTop: 18, width: "fit-content", padding: "13px 30px", marginInline: "auto" }}>Sign up →</Link>}
        {last && <div style={{ marginTop: 12, fontSize: 13 }}><Link href="/login" style={{ textDecoration: "underline" }}>Log in</Link></div>}
      </div>
      <div className="arrows">
        <button className="prev" aria-label="Previous" onClick={() => setI(Math.max(0, i - 1))}>←</button>
        <button className="next" aria-label="Next" onClick={() => (last ? router.push(user ? "/home" : "/signup") : setI(i + 1))}>→</button>
      </div>
      <button className="skip" onClick={() => router.push("/home")}>Skip</button>
    </div>
  );
}