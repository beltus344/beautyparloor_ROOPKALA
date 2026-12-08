import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../utils/cn";
import { MAX_DAYS_AHEAD, toKey } from "./availability";

interface Props {
  value: string | null;
  onChange: (k: string) => void;
  availability: (k: string) => number;
}

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Calendar({ value, onChange, availability }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + MAX_DAYS_AHEAD);

  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const days = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const arr: (Date | null)[] = Array(offset).fill(null);
    for (let d = 1; d <= count; d++) arr.push(new Date(view.getFullYear(), view.getMonth(), d));
    return arr;
  }, [view]);

  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= maxDate;

  return (
    <div className="border border-line bg-white p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <button disabled={!canPrev} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))} className="flex h-10 w-10 items-center justify-center border border-line disabled:opacity-30 enabled:hover:border-charcoal" aria-label="Previous month"><ChevronLeft size={16} /></button>
        <p className="font-serif text-xl">{view.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
        <button disabled={!canNext} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))} className="flex h-10 w-10 items-center justify-center border border-line disabled:opacity-30 enabled:hover:border-charcoal" aria-label="Next month"><ChevronRight size={16} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEK.map((w) => <div key={w} className="pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">{w}</div>)}
        {days.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const key = toKey(d);
          const disabled = d < today || d > maxDate;
          const count = disabled ? 0 : availability(key);
          const full = !disabled && count === 0;
          const selected = value === key;
          const isToday = d.getTime() === today.getTime();
          return (
            <button
              key={key}
              disabled={disabled || full}
              onClick={() => onChange(key)}
              aria-label={`${d.toDateString()}${full ? " fully booked" : ""}`}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center text-sm transition",
                selected ? "bg-burgundy text-ivory" : disabled ? "cursor-not-allowed text-charcoal/25" : full ? "cursor-not-allowed text-charcoal/30 line-through" : "hover:bg-cream",
                isToday && !selected && "font-bold text-burgundy"
              )}
            >
              {d.getDate()}
              {!disabled && !full && <span className={cn("absolute bottom-1.5 h-1 w-1 rounded-full", selected ? "bg-ivory" : count < 6 ? "bg-rose" : "bg-[#5d8f6b]")} />}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-[0.7rem] text-muted">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#5d8f6b]" /> Good availability</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-rose" /> Filling fast</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3 w-3 bg-burgundy" /> Selected</span>
        <span className="text-charcoal/30">Past / unavailable dates are disabled</span>
      </div>
    </div>
  );
}
