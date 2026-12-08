import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { discountPct, inr, type Product } from "../data/products";
import { SmartImage, Stars } from "./ui";
import { cn } from "../utils/cn";

export default function ProductCard({ p }: { p: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(p.id);
  const off = discountPct(p);

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link to={`/shop/${p.id}`} className="img-zoom block">
          <SmartImage src={p.images[0]} alt={`${p.brand} ${p.name}`} className="aspect-[4/5] w-full" />
        </Link>
        {p.badge && <span className="absolute left-3 top-3 bg-ivory/95 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-burgundy">{p.badge}</span>}
        <button
          onClick={() => toggleWishlist(p.id)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={cn("absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/95 shadow-sm transition hover:scale-110", wished ? "text-burgundy" : "text-charcoal/70")}
        >
          <Heart size={16} className={wished ? "fill-burgundy" : ""} />
        </button>
        <button
          onClick={() => addToCart(p.id)}
          className="absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-2 bg-charcoal/95 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-burgundy md:flex"
        >
          <ShoppingBag size={14} /> Add to Bag
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-rose">{p.brand}</p>
        <Link to={`/shop/${p.id}`} className="mt-1.5 line-clamp-2 text-[0.92rem] leading-snug text-charcoal hover:text-burgundy">{p.name}</Link>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={p.rating} size={12} />
          <span className="text-[0.7rem] text-muted">{p.rating} ({p.reviewsCount.toLocaleString("en-IN")})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-semibold">{inr(p.price)}</span>
          {off > 0 && <><span className="text-xs text-muted line-through">{inr(p.mrp)}</span><span className="text-xs font-medium text-[#2f7a4b]">{off}% off</span></>}
        </div>
        <button onClick={() => addToCart(p.id)} className="mt-3 flex items-center justify-center gap-2 border border-charcoal/80 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition hover:bg-charcoal hover:text-ivory md:hidden">
          <ShoppingBag size={13} /> Add to Bag
        </button>
      </div>
    </article>
  );
}
