import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, CreditCard, Lock, Smartphone, Wallet, Package, Tag } from "lucide-react";
import { Button, Container, Field, SmartImage, emailOk, phoneOk } from "../components/ui";
import { useStore, type Order } from "../context/StoreContext";
import { getProduct, inr } from "../data/products";
import { FREE_SHIP } from "../components/layout/CartDrawer";
import { cn } from "../utils/cn";

const states = ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Telangana", "Gujarat", "West Bengal", "Kerala", "Rajasthan", "Uttar Pradesh", "Punjab", "Haryana"];

export default function Checkout() {
  const { cart, cartSubtotal, cartMrp, user, addOrder, clearCart, toast } = useStore();
  const [f, setF] = useState({ name: user?.name ?? "", phone: user?.phone ?? "", email: user?.email ?? "", address: "", city: user?.city ?? "", state: "Maharashtra", pin: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pay, setPay] = useState<"upi" | "card" | "cod">("upi");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ num: "", exp: "", cvv: "" });
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const discount = applied === "HELLO10" ? Math.round(cartSubtotal * 0.1) : 0;
  const shipping = cartSubtotal >= FREE_SHIP || cartSubtotal === 0 ? 0 : 79;
  const codFee = pay === "cod" ? 49 : 0;
  const total = cartSubtotal - discount + shipping + codFee;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "HELLO10") { setApplied("HELLO10"); toast("Coupon applied — 10% off"); }
    else toast("Invalid coupon. Try HELLO10", "error");
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 3) e.name = "Enter your full name";
    if (!phoneOk(f.phone)) e.phone = "Enter a valid 10-digit mobile number";
    if (!emailOk(f.email)) e.email = "Enter a valid email";
    if (f.address.trim().length < 8) e.address = "Enter your complete address";
    if (f.city.trim().length < 2) e.city = "Enter city";
    if (!/^[1-9]\d{5}$/.test(f.pin)) e.pin = "Enter a valid 6-digit PIN code";
    if (pay === "upi" && !/^[\w.-]{2,}@[a-z]{2,}$/i.test(upi)) e.upi = "Enter a valid UPI ID (e.g. name@okaxis)";
    if (pay === "card") {
      if (card.num.replace(/\s/g, "").length !== 16) e.num = "Enter 16-digit card number";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.exp)) e.exp = "MM/YY";
      if (!/^\d{3}$/.test(card.cvv)) e.cvv = "3 digits";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const place = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) { toast("Please check the highlighted fields", "error"); return; }
    setPlacing(true);
    setTimeout(() => {
      const o: Order = {
        id: "RKO" + Date.now().toString().slice(-8),
        items: cart.map((i) => ({ id: i.id, qty: i.qty, price: getProduct(i.id)!.price })),
        subtotal: cartSubtotal, shipping: shipping + codFee, total, date: new Date().toISOString(),
        address: `${f.address}, ${f.city}, ${f.state} – ${f.pin}`, payment: pay === "upi" ? `UPI (${upi})` : pay === "card" ? `Card •••• ${card.num.slice(-4)}` : "Cash on Delivery",
        status: "Processing",
      };
      addOrder(o); clearCart(); setOrder(o); setPlacing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  if (order) {
    return (
      <Container className="max-w-2xl py-24 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-ivory"><Check size={30} /></span>
        <p className="eyebrow mt-6">Order placed</p>
        <h1 className="mt-3 font-serif text-4xl">Thank you, {f.name.split(" ")[0]}!</h1>
        <p className="mt-3 text-muted">Your demo order <b className="font-mono text-burgundy">{order.id}</b> has been placed. No payment was charged.</p>
        <div className="mx-auto mt-8 max-w-md border border-line bg-white p-6 text-left text-sm">
          <div className="flex justify-between"><span className="text-muted">Total</span><b>{inr(order.total)}</b></div>
          <div className="mt-2 flex justify-between"><span className="text-muted">Payment</span><span>{order.payment}</span></div>
          <div className="mt-2 flex justify-between gap-6"><span className="text-muted">Deliver to</span><span className="text-right">{order.address}</span></div>
          <div className="mt-2 flex justify-between"><span className="text-muted">Estimated delivery</span><span>3–5 business days</span></div>
        </div>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/account/orders" className="border border-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-charcoal hover:text-ivory">View My Orders</Link>
          <Link to="/shop" className="bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-wine">Continue Shopping</Link>
        </div>
      </Container>
    );
  }

  if (cart.length === 0) {
    return (
      <Container className="py-32 text-center">
        <Package size={40} className="mx-auto text-burgundy" strokeWidth={1.2} />
        <h1 className="mt-6 font-serif text-4xl">Your bag is empty</h1>
        <p className="mt-2 text-muted">Add a few favourites before checking out.</p>
        <Link to="/shop" className="mt-8 inline-block bg-burgundy px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">Browse the shop</Link>
      </Container>
    );
  }

  const inp = (k: keyof typeof f) => cn("input", errors[k] && "error");

  return (
    <Container className="py-12">
      <h1 className="font-serif text-4xl">Checkout</h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Lock size={14} /> Demo checkout — no real payment will be processed.</p>
      <form onSubmit={place} noValidate className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <section>
            <h2 className="mb-6 flex items-center gap-3 font-serif text-2xl"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-charcoal font-sans text-xs text-ivory">1</span> Delivery details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}><input className={inp("name")} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
              <Field label="Mobile" error={errors.phone}><input className={inp("phone")} value={f.phone} inputMode="numeric" onChange={(e) => setF({ ...f, phone: e.target.value.replace(/[^\d]/g, "").slice(0, 10) })} placeholder="10-digit number" /></Field>
              <Field label="Email" error={errors.email} className="sm:col-span-2"><input className={inp("email")} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
              <Field label="Address" error={errors.address} className="sm:col-span-2"><input className={inp("address")} value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} placeholder="Flat, building, street, area" /></Field>
              <Field label="City" error={errors.city}><input className={inp("city")} value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="State"><select className="input" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })}>{states.map((s) => <option key={s}>{s}</option>)}</select></Field>
                <Field label="PIN code" error={errors.pin}><input className={inp("pin")} value={f.pin} inputMode="numeric" onChange={(e) => setF({ ...f, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })} /></Field>
              </div>
            </div>
          </section>
          <section>
            <h2 className="mb-6 flex items-center gap-3 font-serif text-2xl"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-charcoal font-sans text-xs text-ivory">2</span> Payment method</h2>
            <div className="space-y-3">
              {([["upi", Smartphone, "UPI", "GPay, PhonePe, Paytm"], ["card", CreditCard, "Credit / Debit Card", "Visa, Mastercard, RuPay"], ["cod", Wallet, "Cash on Delivery", "₹49 handling fee"]] as const).map(([k, I, t, d]) => (
                <div key={k} className={cn("border bg-white transition", pay === k ? "border-burgundy" : "border-line")}>
                  <label className="flex cursor-pointer items-center gap-4 p-4">
                    <input type="radio" checked={pay === k} onChange={() => setPay(k)} className="accent-burgundy" />
                    <I size={18} className="text-burgundy" />
                    <div className="flex-1"><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted">{d}</p></div>
                  </label>
                  {pay === k && k === "upi" && (
                    <div className="border-t border-line p-4"><Field label="UPI ID" error={errors.upi}><input className={cn("input", errors.upi && "error")} value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="yourname@okaxis" /></Field></div>
                  )}
                  {pay === k && k === "card" && (
                    <div className="grid grid-cols-4 gap-3 border-t border-line p-4">
                      <Field label="Card number" error={errors.num} className="col-span-4"><input className={cn("input", errors.num && "error")} value={card.num} inputMode="numeric" placeholder="4111 1111 1111 1111" onChange={(e) => setCard({ ...card, num: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") })} /></Field>
                      <Field label="Expiry" error={errors.exp} className="col-span-2"><input className={cn("input", errors.exp && "error")} value={card.exp} placeholder="MM/YY" onChange={(e) => { let v = e.target.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); setCard({ ...card, exp: v }); }} /></Field>
                      <Field label="CVV" error={errors.cvv} className="col-span-2"><input className={cn("input", errors.cvv && "error")} type="password" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} /></Field>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-line bg-white">
            <p className="border-b border-line bg-cream px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Order summary</p>
            <ul className="max-h-72 divide-y divide-line overflow-y-auto px-6">
              {cart.map((i) => { const p = getProduct(i.id)!; return (
                <li key={i.id} className="flex items-center gap-4 py-4">
                  <div className="relative"><SmartImage src={p.images[0]} alt={p.name} className="h-16 w-14" /><span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-charcoal text-[10px] text-ivory">{i.qty}</span></div>
                  <div className="flex-1 text-sm"><p className="text-[0.62rem] uppercase tracking-[0.16em] text-rose">{p.brand}</p><p className="leading-snug">{p.name}</p></div>
                  <p className="text-sm font-medium">{inr(p.price * i.qty)}</p>
                </li>
              ); })}
            </ul>
            <div className="border-t border-line px-6 py-4">
              <div className="flex gap-2">
                <div className="relative flex-1"><Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input className="input !py-2.5 !pl-9 uppercase" placeholder="Coupon (try HELLO10)" value={coupon} onChange={(e) => setCoupon(e.target.value)} disabled={!!applied} /></div>
                <button type="button" onClick={applied ? () => { setApplied(null); setCoupon(""); } : applyCoupon} className="border border-charcoal px-4 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory">{applied ? "Remove" : "Apply"}</button>
              </div>
            </div>
            <div className="space-y-2 border-t border-line px-6 py-5 text-sm">
              <div className="flex justify-between text-muted"><span>MRP total</span><span className="line-through">{inr(cartMrp)}</span></div>
              <div className="flex justify-between"><span>Subtotal</span><span>{inr(cartSubtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-[#2f7a4b]"><span>Coupon HELLO10</span><span>− {inr(discount)}</span></div>}
              <div className="flex justify-between"><span>Shipping</span><span>{shipping ? inr(shipping) : "Free"}</span></div>
              {codFee > 0 && <div className="flex justify-between"><span>COD fee</span><span>{inr(codFee)}</span></div>}
              <div className="flex justify-between border-t border-line pt-3 font-serif text-xl"><span>Total</span><span>{inr(total)}</span></div>
            </div>
            <div className="px-6 pb-6">
              <Button type="submit" className="w-full" disabled={placing}>{placing ? "Placing order…" : <>Place Order · {inr(total)}</>}</Button>
            </div>
          </div>
        </aside>
      </form>
    </Container>
  );
}
