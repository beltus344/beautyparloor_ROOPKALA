import { useCallback, useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Star, X } from "lucide-react";
import { cn } from "../utils/cn";
import { FALLBACK_IMG, FALLBACK_POOL, px } from "../data/images";

/* ---------- Image with graceful fallback ---------- */
interface SmartImageProps {
  src?: string;
  pid?: number;
  w?: number;
  h?: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}
export function SmartImage(props: SmartImageProps) {
  const { src, pid, w = 900, h } = props;
  const primary = src ?? (pid ? px(pid, w, h) : FALLBACK_IMG);
  // Re-mount on source change so stale "loaded" state can never hide a new image
  return <SmartImageInner key={primary} primary={primary} {...props} />;
}

function SmartImageInner({ primary, w = 900, h, alt, className, imgClassName, eager }: SmartImageProps & { primary: string }) {
  const candidates = useMemo(() => {
    const list = [primary];
    // Retry same photo without crop parameters, then a pool of verified backups
    const plain = primary.replace(/&h=\d+&fit=crop/, "");
    if (plain !== primary) list.push(plain);
    FALLBACK_POOL.forEach((id) => list.push(px(id, w, h)));
    list.push(FALLBACK_IMG);
    return Array.from(new Set(list));
  }, [primary, w, h]);

  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const failed = idx >= candidates.length;
  const current = candidates[idx];

  // Catch images already in the browser cache (load event may fire before React listens)
  const imgRef = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  // Never leave an image hidden forever on slow networks
  useEffect(() => {
    if (loaded || failed) return;
    const t = setTimeout(() => setLoaded(true), 5000);
    return () => clearTimeout(t);
  }, [loaded, failed, idx]);

  return (
    <div className={cn("relative overflow-hidden bg-cream", className)}>
      {!failed ? (
        <img
          ref={imgRef}
          key={current}
          src={current}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => { setLoaded(false); setIdx((i) => i + 1); }}
          className={cn("h-full w-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream to-champagne text-burgundy">
          <span className="font-serif text-3xl">R</span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted">Roopkala</span>
        </div>
      )}
      {!loaded && !failed && <div className="pointer-events-none absolute inset-0 animate-pulse bg-cream" />}
    </div>
  );
}

/* ---------- Buttons ---------- */
type Variant = "primary" | "outline" | "ghost" | "light" | "dark";
const variants: Record<Variant, string> = {
  primary: "bg-burgundy text-ivory hover:bg-wine border border-burgundy",
  outline: "border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-ivory",
  ghost: "text-burgundy hover:text-wine underline-offset-8 hover:underline",
  light: "bg-ivory text-charcoal hover:bg-white border border-ivory",
  dark: "bg-charcoal text-ivory hover:bg-black border border-charcoal",
};
const base = "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]";

export function Button({ variant = "primary", className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn(base, variants[variant], className)} {...rest} />;
}

export function LinkButton({ to, variant = "primary", className, children }: { to: string; variant?: Variant; className?: string; children: ReactNode }) {
  return <Link to={to} className={cn(base, variants[variant], className)}>{children}</Link>;
}

/* ---------- Section heading ---------- */
export function SectionHeading({ eyebrow, title, text, align = "left", className, light }: { eyebrow?: string; title: ReactNode; text?: string; align?: "left" | "center"; className?: string; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={cn("font-serif text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]", light ? "text-ivory" : "text-charcoal")}>{title}</h2>
      {text && <p className={cn("mt-5 text-[0.95rem] leading-relaxed", light ? "text-ivory/70" : "text-muted")}>{text}</p>}
    </div>
  );
}

/* ---------- Stars ---------- */
export function Stars({ rating, size = 14, className }: { rating: number; size?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(rating) ? "fill-[#c79a4b] text-[#c79a4b]" : "fill-line text-line"} />
      ))}
    </div>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, children, className }: { open: boolean; onClose: () => void; children: ReactNode; className?: string }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 animate-fade-in bg-charcoal/60 backdrop-blur-sm" onClick={onClose} />
      <div className={cn("relative max-h-[92vh] w-full max-w-lg animate-fade-up overflow-y-auto bg-ivory shadow-2xl", className)}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 p-1 text-muted hover:text-charcoal"><X size={20} /></button>
        {children}
      </div>
    </div>
  );
}

/* ---------- Form field ---------- */
export function Field({ label, error, children, optional, className }: { label: string; error?: string; children: ReactNode; optional?: boolean; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-charcoal/80">
        {label} {optional && <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-[#b4232c]">{error}</span>}
    </label>
  );
}

/* ---------- Page hero (inner pages) ---------- */
export function PageHero({ eyebrow, title, text, pid }: { eyebrow: string; title: ReactNode; text?: string; pid: number }) {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <SmartImage pid={pid} w={1800} alt="" className="absolute inset-0 h-full w-full opacity-45" eager />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <p className="eyebrow mb-5 !text-champagne animate-fade-up">{eyebrow}</p>
        <h1 className="max-w-3xl animate-fade-up font-serif text-4xl leading-[1.1] text-ivory [animation-delay:80ms] sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-xl animate-fade-up text-ivory/75 [animation-delay:160ms]">{text}</p>}
      </div>
    </section>
  );
}

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("mx-auto max-w-7xl px-5 sm:px-8", className)}>{children}</div>
);

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const phoneOk = (v: string) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "").replace(/^\+?91/, ""));
