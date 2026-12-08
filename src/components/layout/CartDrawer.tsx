import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X, Truck } from "lucide-react";
import { useEffect } from "react";
import { useStore } from "../../context/StoreContext";
import { getProduct, inr } from "../../data/products";
import { SmartImage, Button } from "../ui";

export const FREE_SHIP = 999;

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, cartSubtotal, cartMrp } = useStore();
  const nav = useNavigate();

  useEffect(() => { document.body.style.overflow = cartOpen ? "hidden" : ""; }, [cartOpen]);
  if (!cartOpen) return null;

  const remaining = Math.max(0, FREE_SHIP - cartSubtotal);
  const shipping = cartSubtotal === 0 || remaining === 0 ? 0 : 79;

  return (
    <div className="fixed inset-0 z-[75]">
      <div className="absolute inset-0 animate-fade-in bg-charcoal/50" onClick={() => setCartOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-slide-in flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-serif text-2xl">Your Bag <span className="font-sans text-sm text-muted">({cart.reduce((a, b) => a + b.qty, 0)})</span></h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close bag"><X size={22} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cream text-burgundy"><ShoppingBag size={30} /></div>
            <h3 className="mt-6 font-serif text-2xl">Your bag is empty</h3>
            <p className="mt-2 text-sm text-muted">Discover salon-approved skincare, haircare and grooming essentials.</p>
            <Button className="mt-8" onClick={() => { setCartOpen(false); nav("/shop"); }}>Shop Products</Button>
          </div>
        ) : (
          <>
            <div className="border-b border-line bg-cream/60 px-6 py-3 text-xs text-charcoal/80">
              <div className="flex items-center gap-2"><Truck size={14} className="text-burgundy" />
                {remaining > 0 ? <>Add <b>{inr(remaining)}</b> more for free shipping</> : <>You've unlocked <b>free shipping</b></>}
              </div>
              <div className="mt-2 h-1 bg-line"><div className="h-full bg-burgundy transition-all" style={{ width: `${Math.min(100, (cartSubtotal / FREE_SHIP) * 100)}%` }} /></div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {cart.map((item) => {
                const p = getProduct(item.id);
                if (!p) return null;
                return (
                  <li key={item.id} className="flex gap-4 py-5">
                    <Link to={`/shop/${p.id}`} onClick={() => setCartOpen(false)} className="shrink-0">
                      <SmartImage src={p.images[0]} alt={p.name} className="h-24 w-20" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-rose">{p.brand}</p>
                      <Link to={`/shop/${p.id}`} onClick={() => setCartOpen(false)} className="mt-0.5 text-sm font-medium leading-snug hover:text-burgundy">{p.name}</Link>
                      <p className="mt-1 text-sm"><b>{inr(p.price)}</b> <span className="text-xs text-muted line-through">{inr(p.mrp)}</span></p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center border border-line">
                          <button className="p-1.5 hover:bg-cream" onClick={() => updateQty(p.id, item.qty - 1)} aria-label="Decrease"><Minus size={13} /></button>
                          <span className="w-8 text-center text-sm">{item.qty}</span>
                          <button className="p-1.5 hover:bg-cream" onClick={() => updateQty(p.id, item.qty + 1)} aria-label="Increase"><Plus size={13} /></button>
                        </div>
                        <button onClick={() => removeFromCart(p.id)} className="flex items-center gap-1 text-xs text-muted hover:text-burgundy"><Trash2 size={13} /> Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line bg-white px-6 py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted"><span>MRP total</span><span className="line-through">{inr(cartMrp)}</span></div>
                <div className="flex justify-between"><span>Subtotal</span><span>{inr(cartSubtotal)}</span></div>
                <div className="flex justify-between text-[#2f7a4b]"><span>You save</span><span>− {inr(cartMrp - cartSubtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping ? inr(shipping) : "Free"}</span></div>
                <div className="flex justify-between border-t border-line pt-3 font-serif text-lg"><span>Estimated total</span><span>{inr(cartSubtotal + shipping)}</span></div>
              </div>
              <Button className="mt-5 w-full" onClick={() => { setCartOpen(false); nav("/checkout"); }}>Proceed to Checkout</Button>
              <button className="mt-3 w-full text-center text-xs uppercase tracking-[0.14em] text-muted hover:text-charcoal" onClick={() => setCartOpen(false)}>Continue shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
