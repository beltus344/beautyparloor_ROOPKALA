import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingBag, Truck, ShieldCheck, RotateCcw, ChevronRight, Leaf, Droplet, CheckCircle2, Share2 } from "lucide-react";
import { Button, Container, Field, SmartImage, Stars } from "../components/ui";
import ProductCard from "../components/ProductCard";
import { discountPct, getProduct, getReviews, inr, products, type Review } from "../data/products";
import { useStore } from "../context/StoreContext";
import { cn } from "../utils/cn";

export default function ProductDetail() {
  const { id } = useParams();
  const p = getProduct(id ?? "");
  const nav = useNavigate();
  const { addToCart, toggleWishlist, wishlist, setCartOpen, toast, user } = useStore();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "ing" | "use">("desc");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ name: user?.name ?? "", rating: 5, text: "" });
  const [formErr, setFormErr] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setImg(0); setQty(1); setTab("desc");
    if (p) setReviews(getReviews(p.name.length));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) {
    return (
      <Container className="py-32 text-center">
        <h1 className="font-serif text-4xl">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-block text-burgundy underline">Back to shop</Link>
      </Container>
    );
  }

  const wished = wishlist.includes(p.id);
  const related = products.filter((x) => x.id !== p.id && (x.category === p.category || x.brand === p.brand)).concat(products.filter((x) => x.id !== p.id)).filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i).slice(0, 4);
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : p.rating;

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setFormErr("Please enter your name");
    if (form.text.trim().length < 10) return setFormErr("Review should be at least 10 characters");
    setReviews([{ name: form.name.trim(), city: "Verified buyer", rating: form.rating, date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), text: form.text.trim() }, ...reviews]);
    setForm({ ...form, text: "" }); setFormErr(""); setShowForm(false);
    toast("Thank you! Your review has been posted.");
  };

  return (
    <>
      <Container className="py-6">
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <Link to="/" className="hover:text-charcoal">Home</Link><ChevronRight size={12} />
          <Link to="/shop" className="hover:text-charcoal">Shop</Link><ChevronRight size={12} />
          <Link to={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-charcoal">{p.category}</Link><ChevronRight size={12} />
          <span className="text-charcoal">{p.name}</span>
        </nav>
      </Container>

      <Container className="grid gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {p.images.map((src, i) => (
              <button key={src + i} onClick={() => setImg(i)} className={cn("w-20 shrink-0 outline outline-1 transition", img === i ? "outline-2 outline-burgundy" : "outline-line opacity-70 hover:opacity-100")}>
                <SmartImage src={src} alt={`${p.name} view ${i + 1}`} className="aspect-square" />
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <SmartImage key={img} src={p.images[img]} alt={p.name} className="aspect-square w-full animate-fade-in" eager />
            {discountPct(p) > 0 && <span className="absolute left-4 top-4 bg-burgundy px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ivory">{discountPct(p)}% off</span>}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose">{p.brand}</p>
          <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{p.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm">
            <Stars rating={avg} />
            <span className="text-muted">{avg.toFixed(1)} · {p.reviewsCount.toLocaleString("en-IN")} ratings</span>
            <a href="#reviews" className="text-burgundy underline underline-offset-4">Read reviews</a>
          </div>
          <div className="mt-6 flex items-baseline gap-3 border-y border-line py-5">
            <span className="font-serif text-3xl">{inr(p.price)}</span>
            <span className="text-muted line-through">MRP {inr(p.mrp)}</span>
            <span className="text-sm font-semibold text-[#2f7a4b]">Save {inr(p.mrp - p.price)}</span>
          </div>
          <p className="mt-2 text-xs text-muted">Inclusive of all taxes · {p.size}</p>
          <p className="mt-6 leading-relaxed text-muted">{p.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-charcoal/30">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-12 w-12 items-center justify-center hover:bg-cream" aria-label="Decrease quantity"><Minus size={15} /></button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))} className="flex h-12 w-12 items-center justify-center hover:bg-cream" aria-label="Increase quantity"><Plus size={15} /></button>
            </div>
            <Button className="h-12 flex-1" onClick={() => { addToCart(p.id, qty); setCartOpen(true); }}><ShoppingBag size={16} /> Add to Bag</Button>
            <button onClick={() => toggleWishlist(p.id)} className={cn("flex h-12 w-12 items-center justify-center border transition", wished ? "border-burgundy bg-burgundy/5 text-burgundy" : "border-charcoal/30 hover:border-charcoal")} aria-label="Toggle wishlist">
              <Heart size={18} className={wished ? "fill-burgundy" : ""} />
            </button>
          </div>
          <Button variant="dark" className="mt-3 w-full" onClick={() => { addToCart(p.id, qty); nav("/checkout"); }}>Buy it now</Button>
          <button onClick={() => { navigator.clipboard?.writeText(window.location.href).catch(() => {}); toast("Product link copied", "info"); }} className="mt-4 flex items-center gap-2 text-xs text-muted hover:text-charcoal"><Share2 size={13} /> Share this product</button>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-[0.7rem] text-muted">
            {[[Truck, "Free delivery above ₹999"], [ShieldCheck, "100% authentic"], [RotateCcw, "7-day easy returns"]].map(([I, t]) => {
              const Icon = I as typeof Truck;
              return <div key={t as string} className="border border-line px-2 py-4"><Icon size={18} className="mx-auto mb-2 text-burgundy" strokeWidth={1.5} />{t as string}</div>;
            })}
          </div>

          {/* Tabs */}
          <div className="mt-10">
            <div className="flex border-b border-line">
              {([["desc", "Description"], ["ing", "Key Ingredients"], ["use", "How to Use"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={cn("-mb-px border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition", tab === k ? "border-burgundy text-burgundy" : "border-transparent text-muted hover:text-charcoal")}>{l}</button>
              ))}
            </div>
            <div className="animate-fade-in py-6 text-sm leading-relaxed text-muted" key={tab}>
              {tab === "desc" && <p>{p.description} Recommended by ROOPKALA stylists and used in our in-salon rituals. Dermatologically tested, free from parabens and mineral oil.</p>}
              {tab === "ing" && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.ingredients.map((ing) => <li key={ing} className="flex items-center gap-3 border border-line bg-white px-4 py-3 text-charcoal"><Leaf size={15} className="text-[#5d8f6b]" /> {ing}</li>)}
                </ul>
              )}
              {tab === "use" && <p className="flex gap-3"><Droplet size={18} className="mt-0.5 shrink-0 text-burgundy" />{p.usage}</p>}
            </div>
          </div>
        </div>
      </Container>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-28 border-t border-line bg-cream py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Customer Reviews</p>
            <p className="mt-4 font-serif text-6xl">{avg.toFixed(1)}</p>
            <Stars rating={avg} size={18} className="mt-2" />
            <p className="mt-2 text-sm text-muted">Based on {p.reviewsCount.toLocaleString("en-IN")} ratings</p>
            <div className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((s) => {
                const pct = s === 5 ? 68 : s === 4 ? 22 : s === 3 ? 6 : s === 2 ? 3 : 1;
                return <div key={s} className="flex items-center gap-3 text-xs"><span className="w-3">{s}</span><div className="h-1.5 flex-1 bg-line"><div className="h-full bg-burgundy" style={{ width: `${pct}%` }} /></div><span className="w-8 text-right text-muted">{pct}%</span></div>;
              })}
            </div>
            <Button variant="outline" className="mt-8" onClick={() => setShowForm((v) => !v)}>{showForm ? "Cancel" : "Write a review"}</Button>
          </div>
          <div className="lg:col-span-8">
            {showForm && (
              <form onSubmit={submitReview} className="mb-10 animate-fade-up space-y-4 border border-line bg-ivory p-6" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Your name"><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
                  <Field label="Rating">
                    <div className="flex gap-1 py-2">
                      {[1, 2, 3, 4, 5].map((r) => (
                        <button type="button" key={r} onClick={() => setForm({ ...form, rating: r })} aria-label={`${r} stars`}>
                          <Stars rating={r <= form.rating ? 1 : 0} size={22} className="[&>svg:not(:first-child)]:hidden" />
                        </button>
                      ))}
                    </div>
                  </Field>
                </div>
                <Field label="Your review" error={formErr}><textarea className="input min-h-28" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="How did it work for you?" /></Field>
                <Button type="submit">Post review</Button>
              </form>
            )}
            <ul className="divide-y divide-line">
              {reviews.map((r, i) => (
                <li key={i} className="py-6 first:pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy font-serif text-ivory">{r.name[0]}</span>
                      <div><p className="font-medium">{r.name}</p><p className="flex items-center gap-1 text-xs text-muted"><CheckCircle2 size={11} className="text-[#2f7a4b]" /> {r.city}</p></div>
                    </div>
                    <span className="text-xs text-muted">{r.date}</span>
                  </div>
                  <Stars rating={r.rating} className="mt-3" />
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="py-20">
        <Container>
          <h2 className="font-serif text-3xl">You may also like</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
