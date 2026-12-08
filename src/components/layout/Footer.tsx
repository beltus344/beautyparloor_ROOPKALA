import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Facebook, Instagram, Youtube } from "../SocialIcons";
import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Your Beauty. Your Style. Your Confidence. A premium unisex salon in the heart of Mumbai, crafting hair, skin and grooming experiences since 2012.
          </p>
          <div className="mt-6 flex gap-3">
            {[{ I: Instagram, l: "Instagram", h: "https://instagram.com" }, { I: Facebook, l: "Facebook", h: "https://facebook.com" }, { I: Youtube, l: "YouTube", h: "https://youtube.com" }, { I: MessageCircle, l: "WhatsApp", h: "https://wa.me/919876543210" }].map(({ I, l, h }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="flex h-10 w-10 items-center justify-center border border-ivory/20 transition hover:border-champagne hover:text-champagne"><I size={16} /></a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <h4 className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-champagne">Explore</h4>
          <ul className="space-y-3 text-sm">
            {[["About Us", "/about"], ["Services", "/services"], ["Gallery", "/gallery"], ["Book Appointment", "/book"], ["Contact", "/contact"]].map(([l, t]) => (
              <li key={t}><Link to={t} className="hover:text-ivory">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h4 className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-champagne">Shop</h4>
          <ul className="space-y-3 text-sm">
            {[["Skincare", "Skincare"], ["Haircare", "Haircare"], ["Makeup", "Makeup"], ["Men's Grooming", "Men's Grooming"], ["Serums", "Serums"]].map(([l, c]) => (
              <li key={c}><Link to={`/shop?category=${encodeURIComponent(c)}`} className="hover:text-ivory">{l}</Link></li>
            ))}
            <li><Link to="/account" className="hover:text-ivory">My Account</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h4 className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-champagne">Visit the Studio</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-champagne" /> 2nd Floor, Kalpataru Arcade, 24th Road, Bandra West, Mumbai – 400050</li>
            <li className="flex gap-3"><Phone size={16} className="shrink-0 text-champagne" /><a href="tel:+919876543210" className="hover:text-ivory">+91 98765 43210</a></li>
            <li className="flex gap-3"><Mail size={16} className="shrink-0 text-champagne" /><a href="mailto:hello@roopkala.in" className="hover:text-ivory">hello@roopkala.in</a></li>
            <li className="flex gap-3"><Clock size={16} className="shrink-0 text-champagne" /> Mon – Sun · 10:00 AM – 8:30 PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-ivory/50 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} ROOPKALA Unisex Salon & Beauty Studio. All rights reserved.</p>
          <p>Photography via Pexels · Demo website — no real bookings or payments.</p>
        </div>
      </div>
    </footer>
  );
}
