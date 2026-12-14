"use client";
import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";

export type User = { name: string; email: string };
export type Booking = { name: string; email: string; phone: string; people: number; date: string; time: string; kind: string; code: string };

const Ctx = createContext<{
  user: User | null; login: (u: User) => void; logout: () => void;
  saved: string[]; toggleSaved: (id: string) => void;
  bookings: Booking[]; addBooking: (b: Booking) => void;
  toast: string | null; showToast: (t: string) => void;
}>({ user: null, login: () => {}, logout: () => {}, saved: [], toggleSaved: () => {}, bookings: [], addBooking: () => {}, toast: null, showToast: () => {} });

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    try {
      const u = localStorage.getItem("eyeta-user"); if (u) setUser(JSON.parse(u));
      const s = localStorage.getItem("eyeta-saved"); if (s) setSaved(JSON.parse(s));
      const b = localStorage.getItem("eyeta-bookings"); if (b) setBookings(JSON.parse(b));
    } catch {}
  }, []);
  const persist = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const showToast = useCallback((t: string) => { setToast(t); setTimeout(() => setToast(null), 2400); }, []);
  const login = useCallback((u: User) => { setUser(u); persist("eyeta-user", u); }, []);
  const logout = useCallback(() => { setUser(null); try { localStorage.removeItem("eyeta-user"); } catch {} }, []);
  const toggleSaved = useCallback((id: string) => {
    setSaved((prev) => { const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]; persist("eyeta-saved", next); return next; });
  }, []);
  const addBooking = useCallback((b: Booking) => { setBookings((prev) => { const next = [b, ...prev]; persist("eyeta-bookings", next); return next; }); }, []);
  return <Ctx.Provider value={{ user, login, logout, saved, toggleSaved, bookings, addBooking, toast, showToast }}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx);