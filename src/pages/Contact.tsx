import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Check, Navigation, Car, Train } from "lucide-react";
import { Button, Container, Field, PageHero, emailOk, phoneOk } from "../components/ui";
import { IMG } from "../data/images";
import { useStore } from "../context/StoreContext";
import { cn } from "../utils/cn";

const hours = [
  ["Monday – Friday", "10:00 AM – 8:30 PM"],
  ["Saturday", "9:00 AM – 9:00 PM"],
  ["Sunday", "9:00 AM – 8:00 PM"],
  ["Public holidays", "11:00 AM – 6:00 PM"],
];

export default function Contact() {
  const { toast } = useStore();
  const [f, setF] = useState({ name: "", email: "", phone: "", subject: "General enquiry", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = "Please enter your name";
    if (!emailOk(f.email)) er.email = "Enter a valid email";
    if (f.phone && !phoneOk(f.phone)) er.phone = "Enter a valid 10-digit mobile number";
    if (f.message.trim().length < 10) er.message = "Message should be at least 10 characters";
    setErrors(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); toast("Message sent — we'll reply within 24 hours"); }, 800);
  };

  return (
    <>
      <PageHero pid={IMG.interiorReception} eyebrow="Get in Touch" title={<>We'd love to <em className="text-champagne">hear from you</em></>} text="Questions about a service, bridal enquiries or feedback — our concierge team replies within a day." />

      <Container className="grid gap-px bg-line py-0 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { I: MapPin, t: "Visit", d: "2nd Floor, Kalpataru Arcade, 24th Road, Bandra West, Mumbai 400050", h: "https://maps.google.com/?q=Bandra+West+Mumbai" },
          { I: Phone, t: "Call", d: "+91 98765 43210\n+91 22 2640 1234", h: "tel:+919876543210" },
          { I: Mail, t: "Email", d: "hello@roopkala.in\nbridal@roopkala.in", h: "mailto:hello@roopkala.in" },
          { I: MessageCircle, t: "WhatsApp", d: "Chat with our concierge\nQuick replies, 10 am – 8 pm", h: "https://wa.me/919876543210" },
        ].map(({ I, t, d, h }) => (
          <a key={t} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group bg-ivory p-8 transition hover:bg-cream">
            <I size={22} strokeWidth={1.5} className="text-burgundy" />
            <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">{t}</p>
            <p className="mt-2 whitespace-pre-line text-sm text-muted group-hover:text-charcoal">{d}</p>
          </a>
        ))}
      </Container>

      <Container className="grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">Write to us</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Send a message</h2>
          {sent ? (
            <div className="mt-8 border border-burgundy/30 bg-cream p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-ivory"><Check size={26} /></span>
              <h3 className="mt-5 font-serif text-2xl">Thank you, {f.name.split(" ")[0]}!</h3>
              <p className="mt-2 text-sm text-muted">Your message has been received (demo). We'll get back to you at {f.email}.</p>
              <button onClick={() => { setSent(false); setF({ name: "", email: "", phone: "", subject: "General enquiry", message: "" }); }} className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy underline underline-offset-4">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}><input className={cn("input", errors.name && "error")} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
              <Field label="Email" error={errors.email}><input className={cn("input", errors.email && "error")} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} type="email" /></Field>
              <Field label="Phone" optional error={errors.phone}><input className={cn("input", errors.phone && "error")} value={f.phone} inputMode="numeric" onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} /></Field>
              <Field label="Subject">
                <select className="input" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })}>
                  {["General enquiry", "Bridal & party makeup", "Membership", "Product order", "Feedback", "Careers"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2"><textarea className={cn("input min-h-36", errors.message && "error")} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="How can we help?" /></Field>
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <Button type="submit" disabled={loading}>{loading ? "Sending…" : <>Send Message <Send size={14} /></>}</Button>
                <a href="https://wa.me/919876543210?text=Hi%20ROOPKALA!" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white transition hover:brightness-95"><MessageCircle size={15} /> WhatsApp Us</a>
              </div>
            </form>
          )}
        </div>
        <div className="space-y-10 lg:col-span-5">
          <div className="bg-charcoal p-8 text-ivory">
            <div className="flex items-center gap-3"><Clock size={18} className="text-champagne" /><p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Opening hours</p></div>
            <ul className="mt-6 divide-y divide-ivory/10 text-sm">
              {hours.map(([d, h]) => <li key={d} className="flex justify-between py-3"><span className="text-ivory/70">{d}</span><span>{h}</span></li>)}
            </ul>
            <p className="mt-4 text-xs text-ivory/50">Bridal appointments available from 5:00 AM on request.</p>
          </div>
          <div className="space-y-4 text-sm text-muted">
            <p className="flex gap-3"><Train size={16} className="shrink-0 text-burgundy" /> 8 min from Bandra railway station (West)</p>
            <p className="flex gap-3"><Car size={16} className="shrink-0 text-burgundy" /> Complimentary valet parking for guests</p>
          </div>
        </div>
      </Container>

      {/* Map placeholder */}
      <section className="relative h-[420px] overflow-hidden border-t border-line bg-cream">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 420" aria-hidden>
          <rect width="1200" height="420" fill="#efe6da" />
          <path d="M0 300 C 200 260, 380 340, 600 280 S 1000 220, 1200 260 L1200 420 L0 420Z" fill="#dfe7e4" />
          {[60, 150, 240, 330].map((y) => <line key={y} x1="0" y1={y} x2="1200" y2={y + 30} stroke="#fff" strokeWidth="10" />)}
          {[120, 330, 560, 790, 1010].map((x) => <line key={x} x1={x} y1="0" x2={x - 60} y2="420" stroke="#fff" strokeWidth="8" />)}
          <line x1="0" y1="200" x2="1200" y2="120" stroke="#e8d9c4" strokeWidth="18" />
          {Array.from({ length: 28 }).map((_, i) => <rect key={i} x={(i * 97) % 1150 + 20} y={(i * 61) % 360 + 20} width="46" height="28" fill="#e6dccf" />)}
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
          <div className="flex flex-col items-center">
            <div className="bg-ivory px-4 py-3 text-center shadow-xl"><p className="font-serif text-lg text-burgundy">ROOPKALA</p><p className="text-[0.65rem] text-muted">Bandra West, Mumbai</p></div>
            <MapPin size={40} className="-mt-1 fill-burgundy text-ivory" />
          </div>
        </div>
        <a href="https://maps.google.com/?q=Bandra+West+Mumbai" target="_blank" rel="noreferrer" className="absolute bottom-6 right-6 inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-black"><Navigation size={14} /> Get directions</a>
        <span className="absolute bottom-6 left-6 bg-ivory/90 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] text-muted">Map placeholder</span>
      </section>
    </>
  );
}
