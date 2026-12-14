"use client";
import { useStore } from "@/lib/store";
export default function SaveButton({ id, title }: { id: string; title: string }) {
  const { saved, toggleSaved, showToast } = useStore();
  const on = saved.includes(id);
  return (
    <button className={"save-btn" + (on ? " on" : "")} aria-pressed={on} onClick={() => { toggleSaved(id); showToast(on ? "Removed from Selected" : "Saved “" + title + "” to Selected"); }}>
      <span aria-hidden>{on ? "★" : "☆"}</span> {on ? "Saved to Selected" : "Save to Selected"}
    </button>
  );
}