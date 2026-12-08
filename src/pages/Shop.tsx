import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, Truck, ShieldCheck, RotateCcw, BadgePercent } from "lucide-react";
import { Container, SmartImage } from "../components/ui";
import ProductCard from "../components/ProductCard";
import { products, productCategories, inr } from "../data/products";
import { IMG } from "../data/images";
import { cn } from "../utils/cn";

const sorts = [
  { v: "popular", l: "Popularity" },
  { v: "price-asc", l: "Price: Low to High" },
  { v: "price-desc", l: "Price: High to Low" },
  { v: "rating", l: "Top Rated" },
  { v: "discount", l: "Biggest Discount" },
];
const priceBands = [
  { v: "all", l: "All prices", min: 0, max: Infinity },
  { v: "u500", l: "Under ₹500", min: 0, max: 499 },
  { v: "500-1000", l: "₹500 – ₹1,000", min: 500, max: 1000 },
  { v: "o1000", l: "Above ₹1,000", min: 1001, max: Infinity },
];
const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "All";
  const [q, setQ] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState("popular");
  const [band, setBand] = useState("all");
  const [selBrands, setSelBrands] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);

  const setCategory = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === "All") next.delete("category"); else next.set("category", c);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const b = priceBands.find((x) => x.v === band)!;
    const out = products.filter((p) =>
      (category === "All" || p.category === category) &&
      (!term || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term)) &&
      p.price >= b.min && p.price <= b.max &&
      (selBrands.length === 0 || selBrands.includes(p.brand))
    );
    const sorted = [...out];
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "discount") sorted.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    return sorted;
  }, [q, category, sort, band, selBrands]);

  const clearAll = () => { setQ(""); setBand("all"); setSelBrands([]); setCategory("All"); };
  const activeCount = (category !== "All" ? 1 : 0) + (band !== "all" ? 1 : 0) + selBrands.length;

  const Filters = (
    <div className="space-y-9">
      <div>
        <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Category</p>
        <ul className="space-y-1">
          {["All", ...productCategories].map((c) => (
            <li key={c}>
              <button onClick={() => { setCategory(c); setDrawer(false); }} className={cn("flex w-full items-center justify-between py-1.5 text-left text-sm transition", category === c ? "font-semibold text-burgundy" : "text-muted hover:text-charcoal")}>
                {c} <span className="text-xs text-charcoal/40">{c === "All" ? products.length : products.filter((p) => p.category === c).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Price</p>
        <div className="space-y-2">
          {priceBands.map((b) => (
            <label key={b.v} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input type="radio" name="band" checked={band === b.v} onChange={() => setBand(b.v)} className="accent-burgundy" /> {b.l}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Brand</p>
        <div className="space-y-2">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input type="checkbox" checked={selBrands.includes(b)} onChange={() => setSelBrands((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]))} className="accent-burgundy" /> {b}
            </label>
          ))}
        </div>
      </div>
      {activeCount > 0 && <button onClick={clearAll} className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy underline underline-offset-4">Clear all filters</button>}
    </div>
  );

  return (
    <>
      {/* Editorial banner */}
      <section className="bg-cream">
        <Container className="grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="eyebrow">The ROOPKALA Shop</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Salon-approved beauty, <em className="text-burgundy">delivered home</em></h1>
            <p className="mt-4 max-w-md text-muted">Hand-picked by our stylists and skin therapists — from Minimalist and Plum to L'Oréal Professionnel and The Man Company.</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <SmartImage pid={39281912} w={400} h={520} alt="Serums" className="aspect-[3/4]" eager />
            <SmartImage pid={33525723} w={400} h={520} alt="Haircare" className="mt-8 aspect-[3/4]" eager />
            <SmartImage pid={IMG.womanSmile} w={400} h={520} alt="Model" className="aspect-[3/4]" eager />
          </div>
        </Container>
      </section>
      <div className="border-y border-line">
        <Container className="grid grid-cols-2 gap-4 py-4 text-xs text-muted md:grid-cols-4">
          {[[Truck, `Free shipping above ${inr(999)}`], [ShieldCheck, "100% authentic products"], [RotateCcw, "Easy 7-day returns"], [BadgePercent, "Members save extra 10%"]].map(([I, t]) => {
            const Icon = I as typeof Truck;
            return <span key={t as string} className="flex items-center gap-2"><Icon size={15} className="text-burgundy" /> {t as string}</span>;
          })}
        </Container>
      </div>

      <Container className="py-12">
        {/* Category chips */}
        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar sm:mx-0 sm:px-0">
          {["All", ...productCategories].map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={cn("shrink-0 border px-4 py-2 text-xs transition", category === c ? "border-charcoal bg-charcoal text-ivory" : "border-line text-muted hover:border-charcoal hover:text-charcoal")}>{c}</button>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block"><div className="sticky top-28">{Filters}</div></aside>

          <div className="lg:col-span-9">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, brands…" className="input !pl-10" aria-label="Search products" />
                {q && <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label="Clear search"><X size={15} /></button>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setDrawer(true)} className="flex flex-1 items-center justify-center gap-2 border border-line bg-white px-4 py-3 text-sm lg:hidden">
                  <SlidersHorizontal size={15} /> Filters {activeCount > 0 && `(${activeCount})`}
                </button>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="input !w-auto flex-1 cursor-pointer sm:flex-none" aria-label="Sort products">
                  {sorts.map((s) => <option key={s.v} value={s.v}>Sort: {s.l}</option>)}
                </select>
              </div>
            </div>
            <p className="mb-6 text-sm text-muted">Showing <b className="text-charcoal">{list.length}</b> {list.length === 1 ? "product" : "products"}{category !== "All" && <> in <b className="text-charcoal">{category}</b></>}{q && <> for “{q}”</>}</p>

            {list.length === 0 ? (
              <div className="border border-dashed border-line py-24 text-center">
                <p className="font-serif text-2xl">No products found</p>
                <p className="mt-2 text-sm text-muted">Try a different search or clear the filters.</p>
                <button onClick={clearAll} className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy underline underline-offset-4">Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
                {list.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
            )}
          </div>
        </div>
      </Container>

      {drawer && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-charcoal/50" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-sm animate-slide-in overflow-y-auto bg-ivory p-6">
            <div className="mb-8 flex items-center justify-between"><p className="font-serif text-2xl">Filters</p><button onClick={() => setDrawer(false)} aria-label="Close filters"><X size={22} /></button></div>
            {Filters}
            <button onClick={() => setDrawer(false)} className="mt-10 w-full bg-burgundy py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">Show {list.length} products</button>
          </div>
        </div>
      )}
    </>
  );
}
