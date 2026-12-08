import type { Booking } from "../../context/StoreContext";

export const OPEN_MIN = 10 * 60; // 10:00
export const CLOSE_MIN = 20 * 60 + 30; // 20:30
export const SLOT_STEP = 30;
export const MAX_DAYS_AHEAD = 60;

export const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const fromKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const fmtTime = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ap = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
};

export const fmtDateLong = (k: string) =>
  fromKey(k).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// Deterministic pseudo-random so mock availability is stable between renders
function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

export type SlotState = "available" | "booked" | "past" | "closing";

export interface Slot { mins: number; label: string; state: SlotState }

export function getSlots(dateKey: string, stylistId: string, duration: number, myBookings: Booking[]): Slot[] {
  const now = new Date();
  const isToday = dateKey === toKey(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const weekend = [0, 6].includes(fromKey(dateKey).getDay());
  const bookedRate = stylistId === "any" ? (weekend ? 0.22 : 0.12) : weekend ? 0.45 : 0.3;

  const slots: Slot[] = [];
  for (let m = OPEN_MIN; m < CLOSE_MIN; m += SLOT_STEP) {
    const label = fmtTime(m);
    let state: SlotState = "available";
    if (isToday && m <= nowMins + 30) state = "past";
    else if (m + Math.max(duration, 30) > CLOSE_MIN) state = "closing";
    else if (hash(`${dateKey}|${stylistId}|${m}`) < bookedRate) state = "booked";
    else if (myBookings.some((b) => b.status === "Confirmed" && b.date === dateKey && b.time === label && (stylistId === "any" || b.stylistId === stylistId))) state = "booked";
    slots.push({ mins: m, label, state });
  }
  return slots;
}

export const availableCount = (dateKey: string, stylistId: string, duration: number, mine: Booking[]) =>
  getSlots(dateKey, stylistId, duration, mine).filter((s) => s.state === "available").length;

export function makeRef(dateKey: string) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 4; i++) r += chars[Math.floor(Math.random() * chars.length)];
  return `RK-${dateKey.slice(2).replace(/-/g, "")}-${r}`;
}

export function downloadICS(b: Booking, serviceNames: string, stylistName: string) {
  const d = fromKey(b.date);
  const [time, ap] = b.time.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  d.setHours(h, m, 0, 0);
  const end = new Date(d.getTime() + b.duration * 60000);
  const f = (x: Date) => `${toKey(x).replace(/-/g, "")}T${String(x.getHours()).padStart(2, "0")}${String(x.getMinutes()).padStart(2, "0")}00`;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ROOPKALA//Booking//EN", "BEGIN:VEVENT",
    `UID:${b.ref}@roopkala.in`, `DTSTART:${f(d)}`, `DTEND:${f(end)}`,
    `SUMMARY:ROOPKALA – ${serviceNames}`,
    `DESCRIPTION:Booking ${b.ref} with ${stylistName}`,
    "LOCATION:ROOPKALA\\, Kalpataru Arcade\\, Bandra West\\, Mumbai",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url; a.download = `roopkala-${b.ref}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
