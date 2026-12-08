import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, ShoppingBag, User, X, Phone, MapPin, CalendarCheck, ChevronRight } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { cn } from "../../utils/cn";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/shop", label: "Shop" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const announcements = [
  "First visit? Enjoy 20% off with code ROOP20",
  "Free shipping on beauty orders above ₹999",
  "Bridal season bookings now open — limited dates",
];

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex flex-col leading-none" aria-label="ROOPKALA home">
      <span className={cn("font-serif text-[1.6rem] font-semibold tracking-[0.18em]", light ? "text-ivory" : "text-burgundy")}>ROOPKALA</span>
      <span className={cn("mt-1 text-[0.55rem] font-medium uppercase tracking-[0.38em]", light ? "text-champagne" : "text-muted")}>Unisex Salon · Beauty Studio</span>
    </Link>
  );
}

export default function Navbar() {
  const { cartCount, wishlist, setCartOpen, user } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ann, setAnn] = useState(0);
  const loc = useLocation();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setAnn((a) => (a + 1) % announcements.length), 4000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-burgundy text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 text-[0.7rem] tracking-[0.12em] sm:px-8">
          <a href="tel:+919876543210" className="hidden items-center gap-2 opacity-80 hover:opacity-100 md:flex"><Phone size={12} /> +91 98765 43210</a>
          <p key={ann} className="mx-auto animate-fade-in text-center uppercase md:mx-0">{announcements[ann]}</p>
          <span className="hidden items-center gap-2 opacity-80 md:flex"><MapPin size={12} /> Bandra West, Mumbai</span>
        </div>
      </div>

      <header className={cn("sticky top-0 z-50 border-b transition-all duration-300", scrolled ? "border-line bg-ivory/95 shadow-[0_8px_30px_-20px_rgba(43,39,39,.35)] backdrop-blur" : "border-transparent bg-ivory")}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <button className="-ml-1 p-1 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={24} /></button>
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"}
                className={({ isActive }) => cn("relative py-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-burgundy after:transition-all after:duration-300", isActive ? "text-burgundy after:w-full" : "text-charcoal/80 after:w-0 hover:text-burgundy hover:after:w-full")}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link to={user ? "/account" : "/login"} className="hidden p-2 text-charcoal/80 hover:text-burgundy sm:block" aria-label="Account"><User size={20} /></Link>
            <Link to="/account/wishlist" className="relative hidden p-2 text-charcoal/80 hover:text-burgundy sm:block" aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[9px] font-bold text-white">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setCartOpen(true)} className="relative p-2 text-charcoal/80 hover:text-burgundy" aria-label="Open bag">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-bold text-white">{cartCount}</span>}
            </button>
            <Link to="/book" className="ml-3 hidden items-center gap-2 bg-burgundy px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-wine md:inline-flex">
              <CalendarCheck size={15} /> Book Appointment
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 animate-fade-in bg-charcoal/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-fade-up flex-col bg-ivory">
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
            </div>
            <nav className="flex-1 overflow-y-auto px-6 py-4">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => cn("flex items-center justify-between border-b border-line py-4 font-serif text-xl", isActive ? "text-burgundy" : "text-charcoal")}>
                  {n.label} <ChevronRight size={16} className="text-muted" />
                </NavLink>
              ))}
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <Link to={user ? "/account" : "/login"} className="flex items-center gap-2 border border-line px-4 py-3"><User size={16} /> {user ? "My Account" : "Sign In"}</Link>
                <Link to="/account/wishlist" className="flex items-center gap-2 border border-line px-4 py-3"><Heart size={16} /> Wishlist ({wishlist.length})</Link>
              </div>
            </nav>
            <div className="border-t border-line p-6">
              <Link to="/book" className="flex w-full items-center justify-center gap-2 bg-burgundy py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory"><CalendarCheck size={16} /> Book Appointment</Link>
              <a href="tel:+919876543210" className="mt-4 flex items-center justify-center gap-2 text-sm text-muted"><Phone size={14} /> +91 98765 43210</a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
