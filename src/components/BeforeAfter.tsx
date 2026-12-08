import { useRef, useState, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";
import { px, FALLBACK_IMG } from "../data/images";

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (el.src !== FALLBACK_IMG) el.src = FALLBACK_IMG;
};

interface Props {
  before: number;
  after: number;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

/** Drag-to-compare slider using two real photographs. */
export default function BeforeAfter({ before, after, beforeLabel = "Before", afterLabel = "After", className = "" }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden bg-cream ${className}`}
      onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
      style={{ touchAction: "pan-y" }}
    >
      <img src={px(after, 1000, 1200)} alt={afterLabel} className="absolute inset-0 h-full w-full object-cover" draggable={false} referrerPolicy="no-referrer" onError={onImgError} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={px(before, 1000, 1200)} alt={beforeLabel} className="h-full w-full object-cover" draggable={false} referrerPolicy="no-referrer" onError={onImgError} />
      </div>
      <span className="absolute left-4 top-4 bg-charcoal/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ivory">{beforeLabel}</span>
      <span className="absolute right-4 top-4 bg-ivory/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-burgundy">{afterLabel}</span>
      <div className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-ivory bg-burgundy text-ivory shadow-lg">
          <MoveHorizontal size={18} />
        </div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Comparison slider" className="absolute inset-x-0 bottom-0 h-8 w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
