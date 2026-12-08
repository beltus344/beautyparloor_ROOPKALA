import { useState } from "react";
import { Link, NavLink, useParams, Navigate } from "react-router-dom";
import { User, CalendarDays, Package, Heart, LogOut, Clock, MapPin, XCircle, CalendarPlus, ShoppingBag, Pencil } from "lucide-react";
import { Button, Container, Field, Modal, SmartImage, emailOk, phoneOk, LinkButton } from "../components/ui";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import { getProduct, inr } from "../data/products";
import { getService, stylists, formatDuration } from "../data/services";
import { downloadICS, fmtDateLong, fromKey } from "./booking/availability";
import { cn } from "../utils/cn";

const tabs = [
  { k: "profile", l: "My Profile", I: User },
  { k: "appointments", l: "My Appointments", I: CalendarDays },
  { k: "orders", l: "My Orders", I: Package },
  { k: "wishlist", l: "Wishlist", I: Heart },
];

export default function Account() {
  const { tab = "profile" } = useParams();
  const { user, logout } = useStore();

  if (!tabs.some((t) => t.k === tab)) return <Navigate to="/account" replace />;
  if (!user && tab !== "wishlist") return <Navigate to={`/login?next=/account/${tab}`} replace />;

  return (
    <>
      <section className="border-b border-line bg-cream">
        <Container className="flex flex-col gap-4 py-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-burgundy font-serif text-2xl text-ivory">{user ? user.name[0] : <Heart size={22} />}</span>
            <div>
              <p className="eyebrow">{user ? "My Account" : "Guest"}</p>
              <h1 className="mt-1 font-serif text-3xl sm:text-4xl">{user ? `Namaste, ${user.name.split(" ")[0]}` : "Your Wishlist"}</h1>
            </div>
          </div>
          {user ? (
            <button onClick={logout} className="flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-burgundy sm:self-auto"><LogOut size={14} /> Sign out</button>
          ) : (
            <Link to="/login?next=/account/wishlist" className="self-start text-xs font-semibold uppercase tracking-[0.16em] text-burgundy underline underline-offset-4">Sign in to sync</Link>
          )}
        </Container>
      </section>
      <Container className="grid gap-10 py-12 lg:grid-cols-12">
        {user && (
          <nav className="flex gap-1 overflow-x-auto no-scrollbar lg:col-span-3 lg:flex-col">
            {tabs.map(({ k, l, I }) => (
              <NavLink key={k} to={`/account/${k}`} className={({ isActive }) => cn("flex shrink-0 items-center gap-3 border-l-2 px-4 py-3 text-sm transition", isActive || (k === "profile" && tab === "profile") ? "border-burgundy bg-white font-medium text-burgundy" : "border-transparent text-muted hover:text-charcoal")}>
                <I size={16} /> {l}
              </NavLink>
            ))}
          </nav>
        )}
        <div className={cn("animate-fade-in", user ? "lg:col-span-9" : "lg:col-span-12")} key={tab}>
          {tab === "profile" && <Profile />}
          {tab === "appointments" && <Appointments />}
          {tab === "orders" && <Orders />}
          {tab === "wishlist" && <Wishlist />}
        </div>
      </Container>
    </>
  );
}

function Profile() {
  const { user, updateUser, bookings, orders, wishlist } = useStore();
  const [edit, setEdit] = useState(false);
  const [f, setF] = useState({ name: user!.name, email: user!.email, phone: user!.phone, city: user!.city ?? "", gender: user!.gender ?? "" });
  const [e, setE] = useState<Record<string, string>>({});
  const save = (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 3) er.name = "Enter your full name";
    if (!emailOk(f.email)) er.email = "Enter a valid email";
    if (f.phone && !phoneOk(f.phone)) er.phone = "Enter a valid mobile number";
    setE(er);
    if (Object.keys(er).length) return;
    updateUser({ ...f, name: f.name.trim() });
    setEdit(false);
  };
  return (
    <div>
      <div className="grid grid-cols-3 gap-px bg-line">
        {[["Appointments", bookings.filter((b) => b.status === "Confirmed").length, "/account/appointments"], ["Orders", orders.length, "/account/orders"], ["Wishlist", wishlist.length, "/account/wishlist"]].map(([l, v, t]) => (
          <Link key={l as string} to={t as string} className="bg-white p-6 transition hover:bg-cream"><p className="font-serif text-3xl">{v}</p><p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{l}</p></Link>
        ))}
      </div>
      <div className="mt-10 border border-line bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl">Personal details</h2>
          {!edit && <button onClick={() => setEdit(true)} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy"><Pencil size={13} /> Edit</button>}
        </div>
        {edit ? (
          <form onSubmit={save} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={e.name}><input className={cn("input", e.name && "error")} value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} /></Field>
            <Field label="Email" error={e.email}><input className={cn("input", e.email && "error")} value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} /></Field>
            <Field label="Mobile" error={e.phone}><input className={cn("input", e.phone && "error")} value={f.phone} onChange={(x) => setF({ ...f, phone: x.target.value.replace(/\D/g, "").slice(0, 10) })} /></Field>
            <Field label="City"><input className="input" value={f.city} onChange={(x) => setF({ ...f, city: x.target.value })} /></Field>
            <Field label="Gender" optional><select className="input" value={f.gender} onChange={(x) => setF({ ...f, gender: x.target.value })}><option value="">Prefer not to say</option><option>Female</option><option>Male</option><option>Non-binary</option></select></Field>
            <div className="flex items-end gap-3"><Button type="submit">Save</Button><Button type="button" variant="outline" onClick={() => setEdit(false)}>Cancel</Button></div>
          </form>
        ) : (
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            {[["Name", user!.name], ["Email", user!.email], ["Mobile", user!.phone ? `+91 ${user!.phone}` : "—"], ["City", user!.city || "—"], ["Gender", user!.gender || "—"], ["Member tier", "Silver Circle (demo)"]].map(([k, v]) => (
              <div key={k}><dt className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">{k}</dt><dd className="mt-1">{v}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

function Appointments() {
  const { bookings, cancelBooking } = useStore();
  const [view, setView] = useState<"upcoming" | "past">("upcoming");
  const [cancelRef, setCancelRef] = useState<string | null>(null);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const list = bookings.filter((b) => (view === "upcoming" ? fromKey(b.date) >= today && b.status === "Confirmed" : fromKey(b.date) < today || b.status === "Cancelled"));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif text-2xl">My appointments</h2>
        <div className="flex border border-line p-1">
          {(["upcoming", "past"] as const).map((v) => <button key={v} onClick={() => setView(v)} className={cn("px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em]", view === v ? "bg-charcoal text-ivory" : "text-muted")}>{v === "upcoming" ? "Upcoming" : "Past & cancelled"}</button>)}
        </div>
      </div>
      {list.length === 0 ? (
        <Empty icon={<CalendarDays size={28} />} title={view === "upcoming" ? "No upcoming appointments" : "Nothing here yet"} text="Your booked appointments will appear here." cta={<LinkButton to="/book">Book Appointment</LinkButton>} />
      ) : (
        <ul className="mt-8 space-y-4">
          {list.map((b) => {
            const names = b.services.map((id) => getService(id)?.name).filter(Boolean).join(", ");
            const st = b.stylistId === "any" ? "Any Available Stylist" : stylists.find((s) => s.id === b.stylistId)?.name ?? "";
            return (
              <li key={b.ref} className={cn("border bg-white p-6", b.status === "Cancelled" ? "border-line opacity-70" : "border-line")}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-burgundy">{b.ref}</p>
                    <p className="mt-1 font-serif text-xl">{names}</p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                      <span className="flex items-center gap-1.5"><CalendarDays size={14} /> {fmtDateLong(b.date)}</span>
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {b.time} · {formatDuration(b.duration)}</span>
                      <span className="flex items-center gap-1.5"><User size={14} /> {st}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={14} /> Bandra West</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn("inline-block px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]", b.status === "Confirmed" ? "bg-[#e3efe6] text-[#2f7a4b]" : "bg-blush text-burgundy")}>{b.status}</span>
                    <p className="mt-2 font-serif text-xl">{inr(b.total)}</p>
                  </div>
                </div>
                {b.status === "Confirmed" && view === "upcoming" && (
                  <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-xs font-semibold uppercase tracking-[0.14em]">
                    <button onClick={() => downloadICS(b, names, st)} className="flex items-center gap-1.5 text-charcoal hover:text-burgundy"><CalendarPlus size={14} /> Add to calendar</button>
                    <button onClick={() => setCancelRef(b.ref)} className="flex items-center gap-1.5 text-muted hover:text-burgundy"><XCircle size={14} /> Cancel</button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <Modal open={!!cancelRef} onClose={() => setCancelRef(null)}>
        <div className="p-8">
          <h3 className="font-serif text-2xl">Cancel appointment?</h3>
          <p className="mt-2 text-sm text-muted">Booking {cancelRef} will be cancelled and the slot released.</p>
          <div className="mt-8 flex gap-3">
            <Button onClick={() => { cancelBooking(cancelRef!); setCancelRef(null); }}>Yes, cancel</Button>
            <Button variant="outline" onClick={() => setCancelRef(null)}>Keep it</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function Orders() {
  const { orders } = useStore();
  if (orders.length === 0) return <><h2 className="font-serif text-2xl">My orders</h2><Empty icon={<Package size={28} />} title="No orders yet" text="Products you purchase will be listed here." cta={<LinkButton to="/shop">Start Shopping</LinkButton>} /></>;
  return (
    <div>
      <h2 className="font-serif text-2xl">My orders</h2>
      <ul className="mt-8 space-y-5">
        {orders.map((o) => (
          <li key={o.id} className="border border-line bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-cream/60 px-6 py-4 text-sm">
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                <span><span className="text-muted">Order</span> <b className="font-mono">{o.id}</b></span>
                <span><span className="text-muted">Placed</span> {new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                <span><span className="text-muted">Total</span> <b>{inr(o.total)}</b></span>
              </div>
              <span className="bg-champagne px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]">{o.status}</span>
            </div>
            <ul className="divide-y divide-line px-6">
              {o.items.map((i) => { const p = getProduct(i.id); if (!p) return null; return (
                <li key={i.id} className="flex items-center gap-4 py-4">
                  <SmartImage src={p.images[0]} alt={p.name} className="h-16 w-14" />
                  <div className="flex-1 text-sm"><p className="text-[0.62rem] uppercase tracking-[0.16em] text-rose">{p.brand}</p><Link to={`/shop/${p.id}`} className="hover:text-burgundy">{p.name}</Link><p className="text-xs text-muted">Qty {i.qty}</p></div>
                  <p className="text-sm">{inr(i.price * i.qty)}</p>
                </li>
              ); })}
            </ul>
            <p className="border-t border-line px-6 py-3 text-xs text-muted">{o.payment} · Deliver to {o.address}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Wishlist() {
  const { wishlist, addToCart } = useStore();
  const items = wishlist.map((id) => getProduct(id)).filter(Boolean);
  if (!items.length) return <><h2 className="font-serif text-2xl">Wishlist</h2><Empty icon={<Heart size={28} />} title="Your wishlist is empty" text="Tap the heart on any product to save it for later." cta={<LinkButton to="/shop">Discover Products</LinkButton>} /></>;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif text-2xl">Wishlist <span className="font-sans text-sm text-muted">({items.length})</span></h2>
        <Button variant="outline" onClick={() => items.forEach((p) => addToCart(p!.id))}><ShoppingBag size={14} /> Add all to bag</Button>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => <ProductCard key={p!.id} p={p!} />)}
      </div>
    </div>
  );
}

function Empty({ icon, title, text, cta }: { icon: React.ReactNode; title: string; text: string; cta: React.ReactNode }) {
  return (
    <div className="mt-8 flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-burgundy">{icon}</span>
      <h3 className="mt-5 font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-sm text-muted">{text}</p>
      <div className="mt-6">{cta}</div>
    </div>
  );
}
