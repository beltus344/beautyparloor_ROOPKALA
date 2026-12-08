import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { Container, PageHero, SmartImage, LinkButton } from "../components/ui";
import { gallery, type GalleryCat } from "../data/content";
import { IMG, px, FALLBACK_IMG } from "../data/images";
import { cn } from "../utils/cn";

const cats: ("All" | GalleryCat)[] = ["All", "Haircuts", "Hair Styling", "Makeup", "Skincare", "Grooming", "Salon Interiors"];

export default function Gallery() {
  const [cat, setCat] = useState<"All" | GalleryCat>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = cat === "All" ? gallery : gallery.filter((g) => g.cat === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + list.length) % list.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, list.length]);

  return (
    <>
      <PageHero pid={IMG.brideGlam} eyebrow="Lookbook" title={<>Our work, <em className="text-champagne">in frames</em></>} text="Real guests, real moments — haircuts, colour, bridal artistry, skin rituals and the studio itself." />
      <Container className="py-16">
        <div className="mb-12 flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:justify-center">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("shrink-0 border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition", cat === c ? "border-burgundy bg-burgundy text-ivory" : "border-line text-muted hover:border-charcoal hover:text-charcoal")}>
              {c} {c !== "All" && <span className="ml-1 opacity-60">{gallery.filter((g) => g.cat === c).length}</span>}
            </button>
          ))}
        </div>
        <div key={cat} className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {list.map((g, i) => (
            <button key={g.id} onClick={() => setOpen(i)} className="group relative block w-full animate-fade-up break-inside-avoid overflow-hidden text-left" style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}>
              <SmartImage pid={g.id} w={600} alt={g.title} className={cn("w-full", g.tall ? "aspect-[3/4]" : "aspect-[4/3]")} imgClassName="transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                <p className="translate-y-3 text-[0.62rem] uppercase tracking-[0.2em] text-champagne transition duration-500 group-hover:translate-y-0">{g.cat}</p>
                <p className="translate-y-3 font-serif text-lg text-ivory transition delay-75 duration-500 group-hover:translate-y-0">{g.title}</p>
              </div>
              <span className="absolute right-3 top-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-ivory/90 text-charcoal opacity-0 transition group-hover:scale-100 group-hover:opacity-100"><Expand size={15} /></span>
            </button>
          ))}
        </div>
      </Container>

      <section className="bg-cream py-20">
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-xl font-serif text-3xl sm:text-4xl">Love a look? Let's create yours.</h2>
          <LinkButton to="/book" className="mt-8">Book Appointment</LinkButton>
        </Container>
      </section>

      {open !== null && list[open] && (
        <div className="fixed inset-0 z-[85] flex animate-fade-in items-center justify-center bg-charcoal/95 p-4">
          <button onClick={() => setOpen(null)} className="absolute right-5 top-5 text-ivory/80 hover:text-ivory" aria-label="Close"><X size={28} /></button>
          <button onClick={() => setOpen((open - 1 + list.length) % list.length)} className="absolute left-3 flex h-12 w-12 items-center justify-center border border-ivory/30 text-ivory hover:bg-ivory/10 sm:left-8" aria-label="Previous"><ChevronLeft /></button>
          <figure key={open} className="max-h-full animate-fade-up">
            <img src={px(list[open].id, 1400)} alt={list[open].title} className="max-h-[80vh] max-w-[85vw] object-contain" referrerPolicy="no-referrer" onError={(e) => { if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG; }} />
            <figcaption className="mt-4 text-center text-ivory"><span className="font-serif text-xl">{list[open].title}</span><span className="ml-3 text-xs uppercase tracking-[0.2em] text-champagne">{list[open].cat}</span></figcaption>
          </figure>
          <button onClick={() => setOpen((open + 1) % list.length)} className="absolute right-3 flex h-12 w-12 items-center justify-center border border-ivory/30 text-ivory hover:bg-ivory/10 sm:right-8" aria-label="Next"><ChevronRight /></button>
        </div>
      )}
    </>
  );
}
