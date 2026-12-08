import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, Droplets, ScanFace, Recycle, ThermometerSun, HeartHandshake, Users, BadgeCheck, Star } from "lucide-react";
import { Container, LinkButton, PageHero, SectionHeading, SmartImage, Stars } from "../components/ui";
import { IMG } from "../data/images";
import { stylists } from "../data/services";

export default function About() {
  return (
    <>
      <PageHero pid={IMG.interiorLounge} eyebrow="Our Story" title={<>Where Indian beauty traditions meet <em className="text-champagne">modern craft</em></>} text="Founded in Mumbai in 2012, ROOPKALA was born from a simple belief: everyone deserves to feel seen, cared for and confident." />

      {/* Story */}
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Since 2012</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">“Roop” means form. “Kala” means art. Together, they are what we do.</h2>
          </div>
          <div className="space-y-5 text-[0.98rem] leading-relaxed text-muted lg:col-span-7">
            <p>ROOPKALA began as a four-chair studio on a quiet lane in Bandra, started by Creative Director Ananya Iyer and Senior Barber Rohan Malhotra. They wanted a salon where a father and daughter could book side by side — one for a classic fade, the other for her first balayage — and both feel equally at home.</p>
            <p>Twelve years later, we are a team of 35 stylists, therapists and artists across two floors, serving over 12,000 guests every year. We still begin every appointment the same way: a cup of masala chai and an honest conversation about what you want.</p>
            <p>Our approach blends the wisdom of Indian rituals — champi with warm bhringraj oil, ubtan-inspired brightening, turmeric and saffron — with globally-trained technique and clinically-proven products.</p>
            <div className="grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[["12+", "Years of craft"], ["35", "Team members"], ["2,300+", "5-star reviews"]].map(([v, l]) => (
                <div key={l}><p className="font-serif text-3xl text-burgundy">{v}</p><p className="mt-1 text-xs uppercase tracking-[0.14em]">{l}</p></div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="bg-cream py-24">
        <Container className="grid gap-px bg-line md:grid-cols-2">
          {[
            { t: "Our Mission", d: "To make premium, hygienic and personalised beauty and grooming accessible to every Indian — regardless of gender, age or hair and skin type — with honesty about what works and what doesn't.", img: IMG.blowDry },
            { t: "Our Vision", d: "To become India's most trusted unisex beauty studio, known for nurturing talent, celebrating Indian beauty in all its diversity, and setting new standards for care and craft.", img: IMG.colourApply },
          ].map((b) => (
            <div key={b.t} className="bg-cream p-8 sm:p-12">
              <SmartImage pid={b.img} w={800} h={450} alt={b.t} className="aspect-[16/9]" />
              <h3 className="mt-8 font-serif text-3xl">{b.t}</h3>
              <p className="mt-4 leading-relaxed text-muted">{b.d}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Team */}
      <section className="py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="The Team" title="Meet our stylists & beauty experts" text="Every ROOPKALA artist completes 200+ hours of in-house training before taking their own chair." />
            <LinkButton to="/book" variant="outline">Book with an Expert</LinkButton>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">
            {stylists.map((s) => (
              <div key={s.id} className="img-zoom group">
                <SmartImage pid={s.image} w={600} h={720} alt={s.name} className="aspect-[5/6] w-full grayscale-[30%] transition group-hover:grayscale-0" />
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl">{s.name}</h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-rose">{s.role}</p>
                    <p className="mt-2 text-sm text-muted">{s.speciality}</p>
                  </div>
                  <div className="shrink-0 text-right text-xs text-muted">
                    <span className="flex items-center justify-end gap-1 font-semibold text-charcoal"><Star size={12} className="fill-[#c79a4b] text-[#c79a4b]" />{s.rating}</span>
                    {s.experience}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Interior */}
      <section className="bg-charcoal py-24 text-ivory">
        <Container>
          <SectionHeading light eyebrow="The Studio" title="A calm, light-filled space designed for you" text="Two floors with a dedicated gentlemen's corner, private bridal suite, backwash lounge and skin therapy rooms." />
          <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
            <SmartImage pid={IMG.interiorMirrors} w={1000} alt="Styling floor" className="col-span-2 row-span-2" />
            <SmartImage pid={IMG.interiorBackwash} w={600} alt="Backwash lounge" />
            <SmartImage pid={IMG.interiorBarber} w={600} alt="Gentlemen's corner" className="row-span-2" />
            <SmartImage pid={IMG.interiorReception2} w={600} alt="Reception" />
            <SmartImage pid={IMG.interiorChic} w={600} alt="Product display" className="col-span-2 md:col-span-1" />
            <SmartImage pid={IMG.interiorBackwash2} w={800} alt="Hair spa area" className="col-span-2 md:col-span-3" />
          </div>
        </Container>
      </section>

      {/* Trust */}
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Guests Trust Us" title="Honest advice. Consistent results." />
            <ul className="mt-10 space-y-7">
              {[
                { I: HeartHandshake, t: "No upselling, ever", d: "We recommend only what your hair and skin genuinely need." },
                { I: Users, t: "Same stylist, every visit", d: "Your preferences and colour formulas are saved for consistency." },
                { I: BadgeCheck, t: "Transparent pricing", d: "Prices displayed upfront — no surprises at the billing counter." },
              ].map(({ I, t, d }) => (
                <li key={t} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-burgundy"><I size={20} strokeWidth={1.5} /></span>
                  <div><h3 className="font-serif text-lg">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
              <Stars rating={5} /><p className="text-sm text-muted"><b className="text-charcoal">4.9 / 5</b> on Google · Justdial · Instagram</p>
            </div>
          </div>
          <div className="bg-cream p-8 sm:p-12">
            <p className="eyebrow">Our Commitment</p>
            <h3 className="mt-4 font-serif text-3xl">Hygiene & quality, without compromise</h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { I: ThermometerSun, t: "UV & autoclave sterilisation for all metal tools" },
                { I: Recycle, t: "Single-use kits for waxing, facials & pedicures" },
                { I: Droplets, t: "Fresh towels & capes laundered at 60°C" },
                { I: ShieldCheck, t: "Stations sanitised between every guest" },
                { I: ScanFace, t: "Patch tests before every colour & chemical service" },
                { I: Sparkles, t: "Only authentic, sealed professional products" },
              ].map(({ I, t }) => (
                <div key={t} className="flex gap-3 text-sm"><I size={18} className="mt-0.5 shrink-0 text-burgundy" strokeWidth={1.5} />{t}</div>
              ))}
            </div>
            <Link to="/contact" className="mt-10 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-burgundy underline underline-offset-8">Visit the studio</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
