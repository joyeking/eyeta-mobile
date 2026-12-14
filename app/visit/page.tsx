"use client";
import Link from "next/link";
import { useState } from "react";
import { CONFIRMATION } from "@/lib/data";
import { useStore } from "@/lib/store";
import { TopRow } from "@/components/ui";

const KINDS = ["Guided tour", "Self-guided", "Coffee & tour", "Student group"];
const QR = [1,0,1,1,0,1,1, 0,1,0,1,1,0,0, 1,1,1,0,1,0,1, 1,0,0,1,0,1,0, 0,1,1,0,1,1,1, 1,0,1,1,0,0,1, 0,1,0,0,1,1,0];

export default function Visit() {
  const { bookings, addBooking, showToast, user } = useStore();
  const [kind, setKind] = useState(KINDS[0]);
  const [f, setF] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: "", people: "2", date: "", time: "10:00" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) er.email = "Enter a valid email.";
    if (f.phone.replace(/\D/g, "").length < 7) er.phone = "Enter a valid phone number.";
    const p = Number(f.people); if (!p || p < 1 || p > 10) er.people = "1–10 people per booking.";
    if (!f.date) er.date = "Pick a date.";
    if (!f.time) er.time = "Pick a time.";
    setErr(er); if (Object.keys(er).length) return;
    const code = "EYETA-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    addBooking({ name: f.name, email: f.email, phone: f.phone, people: p, date: f.date, time: f.time, kind, code });
    setDone(code); showToast("Booking confirmed");
    window.scrollTo({ top: 0 });
  };
  const field = (label: string, key: string, props: Record<string, unknown>) => (
    <div className="field">
      <label htmlFor={key}>{label}</label>
      <input id={key} value={(f as Record<string, string>)[key]} onChange={(e) => set(key, e.target.value)} {...props} />
      {err[key] && <div className="err">{err[key]}</div>}
    </div>
  );
  return (
    <div className="page-dark" style={{ paddingBottom: 110 }}>
      <TopRow />
      <h1>Book a Tour</h1>
      <p className="kicker pad" style={{ color: "var(--orange)", marginBottom: 18 }}>Reservation</p>
      {done ? (
        <div>
          <div className="pad"><p className="body-text" style={{ color: "var(--cream)" }}>{CONFIRMATION}</p></div>
          <div className="ticket">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="kicker" style={{ color: "#8c5a2b" }}>EYETA · Admit {f.people}</div>
                <div style={{ fontSize: 21, fontWeight: 900, marginTop: 6 }}>{kind}</div>
                <div style={{ fontSize: 13.5, opacity: 0.75, marginTop: 4 }}>{f.date} · {f.time} · {f.name}</div>
              </div>
              <div className="qr" aria-hidden>{QR.map((c, i) => <i key={i} className={c ? "" : "off"} />)}</div>
            </div>
            <div className="perf" />
            <div className="code">{done}</div>
            <div style={{ fontSize: 12, opacity: 0.65, marginTop: 6 }}>Present this ticket at reception · Ethiopia Museum of Art and Science, Addis Ababa</div>
          </div>
          <div className="pad" style={{ display: "grid", gap: 12 }}>
            <button className="btn-cream" onClick={() => setDone(null)}>Book another tour</button>
            <Link href="/map" className="btn-black" style={{ border: "1px solid var(--line)" }}>See the floor plan →</Link>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="pad">
          <div className="meta-row" style={{ marginTop: 0 }}>
            {KINDS.map((k) => (
              <button type="button" key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className="meta-chip" style={kind === k ? { background: "var(--orange)", color: "#141310", borderColor: "var(--orange)" } : undefined}>{k}</button>
            ))}
          </div>
          {field("Name", "name", { type: "text", autoComplete: "name" })}
          {field("Email", "email", { type: "email", autoComplete: "email" })}
          {field("Phone Number", "phone", { type: "tel", autoComplete: "tel" })}
          <div className="row2">
            {field("People", "people", { type: "number", min: 1, max: 10 })}
            {field("Time", "time", { type: "time" })}
          </div>
          {field("Date", "date", { type: "date" })}
          <button className="btn-cream" type="submit" style={{ letterSpacing: ".08em" }}>FILL OUT THE FORM</button>
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 12.5, marginTop: 14 }}>We prepare music &amp; coffee to elevate your touring experience.</p>
        </form>
      )}
      <div className="sec-head"><h2>Plan your visit</h2></div>
      <div className="pad" style={{ display: "grid", gap: 12, paddingBottom: 6 }}>
        <div className="listcard" style={{ margin: 0 }}><span style={{ flex: 1 }}><b>Opening hours</b><span>Tue–Sun · 9:00–18:00 · Closed Mondays</span></span></div>
        <div className="listcard" style={{ margin: 0 }}><span style={{ flex: 1 }}><b>Location</b><span>Addis Ababa, Ethiopia — in the heart of the city</span></span><Link href="/map" style={{ fontWeight: 700, color: "var(--orange)", fontSize: 13 }}>MAP →</Link></div>
        <div className="listcard" style={{ margin: 0 }}><span style={{ flex: 1 }}><b>Travel</b><span>City bus and taxi stop at the gate · parking on site</span></span></div>
        <div className="listcard" style={{ margin: 0 }}><span style={{ flex: 1 }}><b>Art store</b><span>Quality prints and artefacts — Trip Advisor &amp; Best Events badges</span></span></div>
      </div>
      {bookings.length > 0 && (
        <>
          <div className="sec-head"><h2>My tickets</h2><span className="kicker" style={{ color: "var(--muted)" }}>{bookings.length}</span></div>
          {bookings.map((b) => (
            <div className="ticket" key={b.code} style={{ margin: "0 22px 16px" }}>
              <div className="kicker" style={{ color: "#8c5a2b" }}>EYETA · {b.kind}</div>
              <div style={{ fontSize: 19, fontWeight: 900, marginTop: 6 }}>{b.date} · {b.time}</div>
              <div style={{ fontSize: 13, opacity: 0.75 }}>{b.people} people · {b.name}</div>
              <div className="perf" /><div className="code">{b.code}</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}