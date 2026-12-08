import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, ShieldCheck, Sparkles, Award, Leaf, ChevronLeft, ChevronRight, Quote, Copy, Check, Star } from "lucide-react";
import { Instagram } from "../components/SocialIcons";
import { Container, LinkButton, SectionHeading, SmartImage, Stars, Button, emailOk } from "../components/ui";
import BeforeAfter from "../components/BeforeAfter";
import ProductCard from "../components/ProductCard";
import { IMG } from "../data/images";
import { services, formatDuration } from "../data/services";
import { products, inr } from "../data/products";
import { testimonials, offers, memberships } from "../data/content";
import { useStore } from "../context/StoreContext";
import { cn } from "../utils/cn";
import heroWoman from "../assets/hero/hero-woman.jpg";
import heroMan from "../assets/hero/hero-man.jpg";
import heroBride from "../assets/hero/hero-bride.jpg";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute right-0 top-0 hidden h-full w-[42%] bg-cream lg:block" />
      <Container className="relative grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <p className="eyebrow animate-fade-up">Est. 2012 · Mumbai</p>
          <h1 className="mt-6 animate-fade-up font-serif text-[2.75rem] leading-[1.05] text-charcoal [animation-delay:80ms] sm:text-6xl xl:text-[4.6rem]">
            Beauty & Grooming, <em className="font-normal text-burgundy">Designed</em> for Everyone.
          </h1>
          <p className="mt-7 max-w-lg animate-fade-up text-[1.02rem] leading-relaxed text-muted [animation-delay:160ms]">
            Your Beauty. Your Style. Your Confidence. From precision fades to bridal artistry, ROOPKALA is a calm, hygienic studio where Indian men and women are cared for by people who love their craft.
          </p>
          <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:240ms]">
            <LinkButton to="/book">Book Appointment <ArrowRight size={15} /></LinkButton>
            <LinkButton to="/services" variant="outline">Explore Services</LinkButton>
          </div>
          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
            {[["12k+", "Happy guests"], ["4.9", "Google rating"], ["35+", "Expert stylists"]].map(([v, l]) => (
              <div key={l}>
                <dt className="font-serif text-3xl text-charcoal">{v}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            {/* Hero photos are bundled locally so they always render instantly */}
            <div className="relative col-span-7 aspect-[3/4] overflow-hidden bg-cream">
              <img
                src={heroWoman}
                alt="Indian woman with styled long hair at ROOPKALA"
                width={900}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-16">
              <SmartImage src={heroMan} alt="Barber styling a man's hair" eager className="aspect-[3/4] animate-fade-up [animation-delay:120ms]" />
              <SmartImage src={heroBride} alt="Bridal makeup look" eager className="aspect-square animate-fade-up [animation-delay:200ms]" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-4 flex animate-fade-up items-center gap-4 bg-ivory px-5 py-4 shadow-[0_20px_50px_-25px_rgba(43,39,39,.45)] [animation-delay:320ms] sm:left-[-1.5rem]">
            <div className="flex -space-x-3">
              {[IMG.womanSmile, IMG.manBeardSmile, IMG.womanWavy].map((id) => (
                <SmartImage key={id} pid={id} w={100} h={100} alt="" className="h-10 w-10 rounded-full border-2 border-ivory" />
              ))}
            </div>
            <div>
              <Stars rating={5} size={12} />
              <p className="mt-1 text-xs text-muted"><b className="text-charcoal">4.9/5</b> from 2,300+ reviews</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Marquee() {
  const items = ["Precision Haircuts", "Balayage", "Bridal Artistry", "Beard Sculpting", "HydraFacial", "Keratin", "Ayurvedic Champi", "Nail Studio"];
  return (
    <div className="overflow-hidden border-y border-line bg-ivory py-5">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-xl italic text-charcoal/70">{t}<Sparkles size={14} className="text-rose" /></span>
        ))}
      </div>
    </div>
  );
}

function FeaturedServices() {
  const [tab, setTab] = useState<"Women" | "Men">("Women");
  const list = services.filter((s) => (s.gender === tab || s.gender === "Unisex") && s.popular).slice(0, 5);
  const img = tab === "Women" ? IMG.blowDry3 : IMG.menBeardModern;
  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Featured Services" title={<>Signature rituals, <em className="text-burgundy">tailored</em> to you</>} />
          <div className="flex border border-line p-1">
            {(["Women", "Men"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={cn("px-7 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition", tab === t ? "bg-charcoal text-ivory" : "text-muted hover:text-charcoal")}>
                For {t === "Women" ? "Her" : "Him"}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="img-zoom relative lg:col-span-5">
            <SmartImage key={img} pid={img} w={900} alt={`${tab} services`} className="aspect-[4/5] w-full" />
            <div className="absolute bottom-0 left-0 bg-burgundy px-6 py-5 text-ivory">
              <p className="font-serif text-2xl">{tab === "Women" ? "For Her" : "For Him"}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-ivory/70">{services.filter((s) => s.gender === tab || s.gender === "Unisex").length} services</p>
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {list.map((s, i) => (
              <li key={s.id} className="group grid grid-cols-12 items-center gap-4 py-6">
                <span className="col-span-1 font-serif text-sm text-rose">0{i + 1}</span>
                <div className="col-span-11 sm:col-span-7">
                  <h3 className="font-serif text-xl text-charcoal transition group-hover:text-burgundy">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted">{s.description}</p>
                </div>
                <div className="col-span-6 col-start-2 flex items-center gap-2 text-xs text-muted sm:col-span-2 sm:col-start-auto"><Clock size={13} /> {formatDuration(s.duration)}</div>
                <div className="col-span-5 flex items-center justify-end gap-4 sm:col-span-2">
                  <span className="font-semibold">{inr(s.price)}</span>
                  <Link to={`/book?service=${s.id}`} aria-label={`Book ${s.name}`} className="flex h-9 w-9 items-center justify-center border border-line transition group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-ivory"><ArrowUpRight size={15} /></Link>
                </div>
              </li>
            ))}
            <li className="pt-6"><Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy hover:gap-3 transition-all">View full menu <ArrowRight size={14} /></Link></li>
          </ul>
        </div>
      </Container>
    </section>
  );
}

function WhyUs() {
  const points = [
    { I: Award, t: "Certified Experts", d: "Stylists trained with L'Oréal Professionnel, Schwarzkopf and international academies." },
    { I: ShieldCheck, t: "Hospital-grade Hygiene", d: "UV-sterilised tools, single-use kits and sanitised stations after every guest." },
    { I: Leaf, t: "Skin-safe Products", d: "Ammonia-free colour, dermatologist-tested skincare and Ayurvedic rituals." },
    { I: Sparkles, t: "Truly Unisex", d: "Dedicated gentlemen's corner and women's studio, under one welcoming roof." },
  ];
  return (
    <section className="bg-cream py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <SmartImage pid={IMG.interiorMirrors} w={1000} alt="ROOPKALA salon interior" className="aspect-[5/4] w-full" />
          <SmartImage pid={IMG.interiorReception} w={500} alt="Reception" className="absolute -bottom-10 -right-4 hidden aspect-square w-48 border-8 border-cream sm:block lg:-right-10" />
        </div>
        <div>
          <SectionHeading eyebrow="Why ROOPKALA" title="A salon built on trust, craft and care" text="We believe great beauty begins with listening. Every visit starts with a personal consultation, and ends only when you love what you see." />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {points.map(({ I, t, d }) => (
              <div key={t} className="border-t border-charcoal/15 pt-5">
                <I size={22} className="text-burgundy" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-lg">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function PopularTreatments() {
  const picks = [
    { id: "s-hydra", img: IMG.skinFacial },
    { id: "s-balayage", img: IMG.colourBrush },
    { id: "p-gentleman", img: IMG.menShave },
    { id: "s-hairspa", img: IMG.hairWash2 },
  ];
  return (
    <section className="py-24">
      <Container>
        <SectionHeading align="center" eyebrow="Most Loved" title="Popular salon treatments" text="The rituals our guests return for, month after month." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map(({ id, img }, i) => {
            const s = services.find((x) => x.id === id)!;
            return (
              <Link to={`/book?service=${s.id}`} key={id} className={cn("img-zoom group block", i % 2 === 1 && "lg:mt-12")}>
                <div className="relative">
                  <SmartImage pid={img} w={700} alt={s.name} className="aspect-[3/4] w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                    <p className="text-[0.62rem] uppercase tracking-[0.2em] text-champagne">{s.gender}</p>
                    <h3 className="mt-1 font-serif text-xl">{s.name}</h3>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5"><Clock size={12} /> {formatDuration(s.duration)}</span>
                      <span className="font-semibold">from {inr(s.price)}</span>
                    </div>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">Book now <ArrowRight size={13} className="transition group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function FeaturedProducts() {
  const list = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  return (
    <section className="border-t border-line py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="The ROOPKALA Edit" title="Salon-approved beauty essentials" />
          <LinkButton to="/shop" variant="outline">Shop All Products</LinkButton>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </Container>
    </section>
  );
}

function Transformations() {
  return (
    <section className="bg-charcoal py-24 text-ivory">
      <Container>
        <SectionHeading light eyebrow="Transformations" title={<>From the chair, <em className="text-champagne">to the reveal</em></>} text="Drag the slider to see real moments from our studio — the work in progress and the finished look." />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <figure>
            <BeforeAfter before={IMG.bridalApply} after={IMG.brideTikka} beforeLabel="In the chair" afterLabel="The reveal" className="aspect-[4/5]" />
            <figcaption className="mt-4 flex justify-between text-sm text-ivory/70"><span className="font-serif text-lg text-ivory">Bridal HD Makeup</span><span>by Meher Kaur · 4 hrs</span></figcaption>
          </figure>
          <figure>
            <BeforeAfter before={IMG.menBeardTrim} after={IMG.manBeardSmile} beforeLabel="In the chair" afterLabel="The reveal" className="aspect-[4/5]" />
            <figcaption className="mt-4 flex justify-between text-sm text-ivory/70"><span className="font-serif text-lg text-ivory">Beard Sculpt & Line-up</span><span>by Rohan Malhotra · 25 min</span></figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((x) => (x + d + testimonials.length) % testimonials.length);
  return (
    <section className="py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Guest Stories" title="Kind words from our guests" />
          <div className="mt-8 flex gap-3">
            <button onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center border border-line hover:border-charcoal" aria-label="Previous"><ChevronLeft size={18} /></button>
            <button onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center border border-line hover:border-charcoal" aria-label="Next"><ChevronRight size={18} /></button>
          </div>
          <p className="mt-6 text-xs tracking-[0.2em] text-muted">0{i + 1} / 0{testimonials.length}</p>
        </div>
        <div key={i} className="grid animate-fade-in items-center gap-8 sm:grid-cols-5 lg:col-span-8">
          <SmartImage pid={t.image} w={500} h={600} alt={t.name} className="aspect-[4/5] sm:col-span-2" />
          <div className="sm:col-span-3">
            <Quote size={36} className="text-rose" strokeWidth={1} />
            <blockquote className="mt-4 font-serif text-2xl leading-snug text-charcoal sm:text-[1.7rem]">“{t.text}”</blockquote>
            <div className="mt-6 flex items-center gap-3"><Stars rating={t.rating} /></div>
            <p className="mt-3 font-semibold">{t.name}</p>
            <p className="text-sm text-muted">{t.city} · {t.service}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Offers() {
  const { toast } = useStore();
  const [copied, setCopied] = useState("");
  const nav = useNavigate();
  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(code);
    toast(`Code ${code} copied`);
    setTimeout(() => setCopied(""), 2000);
  };
  return (
    <section className="bg-burgundy py-24 text-ivory">
      <Container>
        <SectionHeading light align="center" eyebrow="Offers & Memberships" title="Little luxuries, thoughtfully priced" />
        <div className="mt-14 grid gap-px bg-ivory/15 md:grid-cols-3">
          {offers.map((o) => (
            <div key={o.code} className="bg-burgundy p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-champagne">{o.title}</p>
              <p className="mt-3 font-serif text-4xl">{o.value}</p>
              <p className="mt-3 text-sm text-ivory/70">{o.text}</p>
              <button onClick={() => copy(o.code)} className="mt-6 inline-flex items-center gap-2 border border-dashed border-champagne/60 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-champagne hover:bg-ivory/5">
                {copied === o.code ? <Check size={13} /> : <Copy size={13} />} {o.code}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {memberships.map((m) => (
            <div key={m.name} className={cn("relative flex flex-col border p-8", m.featured ? "border-champagne bg-ivory text-charcoal" : "border-ivory/20")}>
              {m.featured && <span className="absolute -top-3 left-8 bg-champagne px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-burgundy">Most popular</span>}
              <p className={cn("font-serif text-2xl", m.featured ? "text-burgundy" : "")}>{m.name} Circle</p>
              <p className="mt-2"><span className="font-serif text-4xl">{inr(m.price)}</span><span className={cn("text-sm", m.featured ? "text-muted" : "text-ivory/60")}> / year</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {m.perks.map((p) => <li key={p} className="flex gap-2"><Star size={14} className={cn("mt-0.5 shrink-0", m.featured ? "text-burgundy" : "text-champagne")} /> {p}</li>)}
              </ul>
              <Button variant={m.featured ? "primary" : "light"} className="mt-8 w-full" onClick={() => { toast(`${m.name} Circle — our team will call you to activate`, "info"); nav("/contact"); }}>Join {m.name}</Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InstaGrid() {
  const ids = [IMG.womanSmile, IMG.menBeardDryer, IMG.brideRed, IMG.nailRed, IMG.womanTraditional, IMG.interiorBackwash2];
  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow">@roopkala.studio</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Follow the glow on Instagram</h2>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-2 md:grid-cols-6">
          {ids.map((id) => (
            <a key={id} href="https://instagram.com" target="_blank" rel="noreferrer" className="img-zoom group relative block">
              <SmartImage pid={id} w={400} h={400} alt="ROOPKALA Instagram post" className="aspect-square" />
              <div className="absolute inset-0 flex items-center justify-center bg-burgundy/0 text-ivory opacity-0 transition group-hover:bg-burgundy/50 group-hover:opacity-100"><Instagram size={24} /></div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Newsletter() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOk(email)) return setErr("Please enter a valid email address");
    setErr(""); setDone(true); setEmail("");
    toast("Subscribed! Watch your inbox for 10% off.");
  };
  return (
    <section className="border-t border-line bg-cream py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The Roopkala Letter</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Beauty notes, seasonal offers & early access.</h2>
          <p className="mt-3 text-sm text-muted">Join 18,000+ subscribers. Get 10% off your first product order.</p>
        </div>
        {done ? (
          <div className="flex items-center gap-3 border border-burgundy/30 bg-ivory p-6 text-burgundy"><Check size={20} /> Thank you for subscribing — your welcome code is <b>HELLO10</b>.</div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email address" className={cn("input flex-1 !py-4", err && "error")} aria-label="Email address" />
              <Button type="submit">Subscribe</Button>
            </div>
            {err && <p className="mt-2 text-xs text-[#b4232c]">{err}</p>}
          </form>
        )}
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedServices />
      <WhyUs />
      <PopularTreatments />
      <Transformations />
      <FeaturedProducts />
      <Testimonials />
      <Offers />
      <InstaGrid />
      <Newsletter />
    </>
  );
}
