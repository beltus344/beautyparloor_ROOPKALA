import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Search, ArrowRight, X } from "lucide-react";
import { Container, PageHero, SmartImage, LinkButton } from "../components/ui";
import { IMG } from "../data/images";
import { categories, services, formatDuration, type Gender } from "../data/services";
import { inr } from "../data/products";
import { cn } from "../utils/cn";

const filters: ("All" | Gender)[] = ["All", "Women", "Men", "Unisex"];

const badge: Record<Gender, string> = {
  Men: "bg-charcoal text-ivory",
  Women: "bg-blush text-burgundy",
  Unisex: "bg-champagne text-charcoal",
};

export default function Services() {
  const [gender, setGender] = useState<"All" | Gender>("All");
  const [q, setQ] = useState("");

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return categories
      .map((c) => ({
        cat: c,
        items: services.filter((s) => {
          if (s.categoryId !== c.id) return false;
          if (gender === "Unisex" && s.gender !== "Unisex") return false;
          if ((gender === "Men" || gender === "Women") && s.gender !== gender && s.gender !== "Unisex") return false;
          if (term && !`${s.name} ${s.description} ${c.name}`.toLowerCase().includes(term)) return false;
          return true;
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [gender, q]);

  return (
    <>
      <PageHero pid={IMG.interiorBackwash} eyebrow="Service Menu" title={<>Our services & <em className="text-champagne">pricing</em></>} text="Transparent pricing in INR, inclusive of consultation. Final price may vary with hair length and product choice." />

      <div className="sticky top-20 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <Container className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {filters.map((f) => (
              <button key={f} onClick={() => setGender(f)} className={cn("shrink-0 border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition", gender === f ? "border-charcoal bg-charcoal text-ivory" : "border-line text-muted hover:border-charcoal hover:text-charcoal")}>
                {f === "All" ? "All Services" : f}
              </button>
            ))}
          </div>
          <div className="relative md:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services…" className="input !pl-10 !py-2.5" />
            {q && <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label="Clear"><X size={14} /></button>}
          </div>
        </Container>
        <Container className="flex gap-5 overflow-x-auto pb-3 text-xs no-scrollbar">
          {visible.map(({ cat }) => (
            <a key={cat.id} href={`#${cat.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(cat.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="shrink-0 text-muted hover:text-burgundy">{cat.name}</a>
          ))}
        </Container>
      </div>

      <Container className="py-16">
        {visible.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl">No services match your search.</p>
            <button onClick={() => { setQ(""); setGender("All"); }} className="mt-4 text-sm text-burgundy underline">Reset filters</button>
          </div>
        )}
        <div className="space-y-24">
          {visible.map(({ cat, items }, idx) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-48 grid gap-10 lg:grid-cols-12">
              <div className={cn("lg:col-span-4", idx % 2 === 1 && "lg:order-2")}>
                <div className="lg:sticky lg:top-56">
                  <p className="font-serif text-sm text-rose">{String(categories.findIndex((c) => c.id === cat.id) + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 font-serif text-3xl">{cat.name}</h2>
                  <p className="mt-3 text-sm text-muted">{cat.tagline}</p>
                  <div className="img-zoom mt-6"><SmartImage pid={cat.image} w={700} h={520} alt={cat.name} className="aspect-[4/3]" /></div>
                </div>
              </div>
              <ul className={cn("divide-y divide-line border-y border-line lg:col-span-8", idx % 2 === 1 && "lg:order-1")}>
                {items.map((s) => (
                  <li key={s.id} className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif text-xl transition group-hover:text-burgundy">{s.name}</h3>
                        <span className={cn("px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em]", badge[s.gender])}>{s.gender}</span>
                        {s.popular && <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-rose">★ Popular</span>}
                      </div>
                      <p className="mt-1.5 max-w-lg text-sm text-muted">{s.description}</p>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><Clock size={12} /> {formatDuration(s.duration)}</p>
                    </div>
                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <p className="font-serif text-2xl">{inr(s.price)}</p>
                      <Link to={`/book?service=${s.id}`} className="inline-flex items-center gap-2 border border-charcoal px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition hover:bg-burgundy hover:border-burgundy hover:text-ivory">Book Now <ArrowRight size={13} /></Link>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>

      <section className="bg-cream py-20">
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-2xl font-serif text-3xl sm:text-4xl">Not sure what you need? Book a complimentary consultation.</h2>
          <p className="mt-4 text-muted">Our senior stylists will recommend the right service for your hair, skin and budget.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <LinkButton to="/book">Book Appointment</LinkButton>
            <LinkButton to="/contact" variant="outline">Talk to Us</LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
