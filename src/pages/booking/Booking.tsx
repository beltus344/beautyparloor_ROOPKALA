import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock, User, Users, CalendarDays, CheckCircle2, CalendarPlus, Scissors, Star, Info, Pencil } from "lucide-react";
import { Button, Container, Field, Modal, SmartImage, emailOk, phoneOk } from "../../components/ui";
import { categories, services, stylists, formatDuration, getService, getCategory } from "../../data/services";
import { inr } from "../../data/products";
import { IMG } from "../../data/images";
import { useStore, type Booking as BookingT } from "../../context/StoreContext";
import { cn } from "../../utils/cn";
import Calendar from "./Calendar";
import { availableCount, downloadICS, fmtDateLong, getSlots, makeRef } from "./availability";

const STEPS = ["Category", "Services", "Stylist", "Date", "Time", "Details", "Summary", "Confirm"];

interface Details { name: string; phone: string; email: string; gender: string; notes: string }

export default function Booking() {
  const { bookings, addBooking, user, toast } = useStore();
  const [params] = useSearchParams();

  const [step, setStep] = useState(0);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [stylistId, setStylistId] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>({ name: user?.name ?? "", phone: user?.phone ?? "", email: user?.email ?? "", gender: user?.gender ?? "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [agree, setAgree] = useState(true);
  const [confirmed, setConfirmed] = useState<BookingT | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Pre-select from ?service=
  useEffect(() => {
    const sid = params.get("service");
    const s = sid ? getService(sid) : undefined;
    if (s) { setCategoryId(s.categoryId); setSelected([s.id]); setStep(1); }
  }, [params]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step, showSuccess]);

  const chosen = selected.map((id) => getService(id)!).filter(Boolean);
  const total = chosen.reduce((a, s) => a + s.price, 0);
  const duration = chosen.reduce((a, s) => a + s.duration, 0);
  const stylist = stylists.find((s) => s.id === stylistId);
  const stylistName = stylistId === "any" ? "Any Available Stylist" : stylist?.name ?? "—";

  const slots = useMemo(() => (date && stylistId ? getSlots(date, stylistId, duration, bookings) : []), [date, stylistId, duration, bookings]);

  // Reset time if it becomes invalid
  useEffect(() => {
    if (time && !slots.find((s) => s.label === time && s.state === "available")) setTime(null);
  }, [slots, time]);

  const validateDetails = () => {
    const e: typeof errors = {};
    if (details.name.trim().length < 3) e.name = "Please enter your full name";
    if (!phoneOk(details.phone)) e.phone = "Enter a valid 10-digit Indian mobile number";
    if (!emailOk(details.email)) e.email = "Enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const canNext = [
    !!categoryId,
    selected.length > 0,
    !!stylistId,
    !!date,
    !!time,
    true,
    agree,
  ][step];

  const next = () => {
    if (step === 5 && !validateDetails()) { toast("Please fix the highlighted fields", "error"); return; }
    if (!canNext) return;
    setStep((s) => Math.min(s + 1, 7));
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const confirm = () => {
    if (!date || !time || !stylistId) return;
    // Double-check slot still free
    const latest = getSlots(date, stylistId, duration, bookings).find((s) => s.label === time);
    if (latest?.state !== "available") { toast("That slot was just taken — please pick another", "error"); setStep(4); return; }
    setSubmitting(true);
    setTimeout(() => {
      const b: BookingT = {
        ref: makeRef(date), services: selected, stylistId, date, time,
        name: details.name.trim(), phone: details.phone.trim(), email: details.email.trim(),
        gender: details.gender, notes: details.notes.trim(), total, duration,
        createdAt: new Date().toISOString(), status: "Confirmed",
      };
      addBooking(b);
      setConfirmed(b);
      setSubmitting(false);
      setStep(7);
      setShowModal(true);
    }, 900);
  };

  const reset = () => {
    setStep(0); setCategoryId(null); setSelected([]); setStylistId(null); setDate(null); setTime(null);
    setDetails((d) => ({ ...d, notes: "" })); setConfirmed(null); setShowSuccess(false);
  };

  const toggleService = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  /* ---------------- SUCCESS SCREEN ---------------- */
  if (showSuccess && confirmed) {
    const names = confirmed.services.map((id) => getService(id)?.name).join(", ");
    return (
      <section className="bg-cream py-16 sm:py-24">
        <Container className="max-w-3xl">
          <div className="bg-ivory p-8 shadow-[0_30px_80px_-40px_rgba(43,39,39,.4)] sm:p-12">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-ivory"><Check size={30} /></span>
              <p className="eyebrow mt-6">Appointment Confirmed</p>
              <h1 className="mt-3 font-serif text-4xl">See you soon, {confirmed.name.split(" ")[0]}!</h1>
              <p className="mt-3 max-w-md text-sm text-muted">A confirmation has been sent to {confirmed.email} and via SMS to +91 {confirmed.phone.slice(-10)} (demo — no message is actually sent).</p>
              <div className="mt-6 border border-dashed border-burgundy/50 px-6 py-3">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">Booking reference</p>
                <p className="font-mono text-xl font-semibold tracking-wider text-burgundy">{confirmed.ref}</p>
              </div>
            </div>
            <dl className="mt-10 grid gap-px bg-line sm:grid-cols-2">
              {[
                ["Date", fmtDateLong(confirmed.date)],
                ["Time", `${confirmed.time} · ${formatDuration(confirmed.duration)}`],
                ["Stylist", confirmed.stylistId === "any" ? "Any Available Stylist" : stylists.find((s) => s.id === confirmed.stylistId)?.name],
                ["Estimated total", inr(confirmed.total)],
              ].map(([k, v]) => (
                <div key={k} className="bg-ivory p-5"><dt className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-px bg-ivory p-5 outline outline-1 outline-line">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">Services</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {confirmed.services.map((id) => { const s = getService(id)!; return <li key={id} className="flex justify-between"><span>{s.name}</span><span>{inr(s.price)}</span></li>; })}
              </ul>
            </div>
            <p className="mt-6 flex gap-2 text-xs text-muted"><Info size={14} className="shrink-0" /> Please arrive 10 minutes early. Free rescheduling up to 4 hours before your appointment. Payment at the salon.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => downloadICS(confirmed, names, confirmed.stylistId === "any" ? "Any Available Stylist" : stylists.find((s) => s.id === confirmed.stylistId)!.name)}><CalendarPlus size={15} /> Add to Calendar</Button>
              <Link to="/account/appointments" className="inline-flex items-center gap-2 border border-charcoal px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] hover:bg-charcoal hover:text-ivory">My Appointments</Link>
              <button onClick={reset} className="px-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-burgundy hover:underline">Book another</button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  /* ---------------- STEPS ---------------- */
  const catServices = services.filter((s) => s.categoryId === categoryId);

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal">
        <SmartImage pid={IMG.interiorReception2} w={1800} alt="" className="absolute inset-0 h-full w-full opacity-30" eager />
        <Container className="relative py-14 md:py-20">
          <p className="eyebrow !text-champagne">Online Booking</p>
          <h1 className="mt-3 font-serif text-4xl text-ivory sm:text-5xl">Book your appointment</h1>
          <p className="mt-3 max-w-lg text-sm text-ivory/70">Eight simple steps. Instant confirmation. Pay at the salon.</p>
        </Container>
      </section>

      {/* Stepper */}
      <div className="sticky top-20 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <Container>
          <ol className="flex gap-1 overflow-x-auto py-4 no-scrollbar">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s} className="flex shrink-0 items-center">
                  <button
                    disabled={i > step || step === 7}
                    onClick={() => setStep(i)}
                    className={cn("flex items-center gap-2 px-2 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em]", active ? "text-burgundy" : done ? "text-charcoal" : "text-charcoal/35")}
                  >
                    <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border text-[0.65rem]", active ? "border-burgundy bg-burgundy text-ivory" : done ? "border-charcoal bg-charcoal text-ivory" : "border-line")}>
                      {done ? <Check size={12} /> : i + 1}
                    </span>
                    <span className={cn(!active && "hidden sm:inline")}>{s}</span>
                  </button>
                  {i < STEPS.length - 1 && <span className={cn("mx-1 h-px w-4 sm:w-6", done ? "bg-charcoal" : "bg-line")} />}
                </li>
              );
            })}
          </ol>
        </Container>
      </div>

      <Container className="grid gap-10 py-12 pb-32 lg:grid-cols-12 lg:pb-16">
        <div className="lg:col-span-8">
          <div key={step} className="animate-fade-up">
            {/* STEP 1 */}
            {step === 0 && (
              <StepWrap n={1} title="Select a service category" text="Choose what you'd like to book. You can add services from multiple categories.">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {categories.map((c) => {
                    const count = selected.filter((id) => getService(id)?.categoryId === c.id).length;
                    return (
                      <button key={c.id} onClick={() => { setCategoryId(c.id); setStep(1); }} className={cn("group relative overflow-hidden text-left outline outline-1 transition", categoryId === c.id ? "outline-2 outline-burgundy" : "outline-line hover:outline-charcoal")}>
                        <SmartImage pid={c.image} w={500} h={380} alt={c.name} className="aspect-[4/3]" />
                        <div className="p-4">
                          <p className="font-serif text-[1.05rem] leading-tight">{c.name}</p>
                          <p className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] text-rose">{c.gender}</p>
                        </div>
                        {count > 0 && <span className="absolute right-3 top-3 flex h-6 min-w-6 items-center justify-center rounded-full bg-burgundy px-1.5 text-xs text-ivory">{count}</span>}
                      </button>
                    );
                  })}
                </div>
              </StepWrap>
            )}

            {/* STEP 2 */}
            {step === 1 && (
              <StepWrap n={2} title={`Choose your services`} text={`${getCategory(categoryId!)?.name} — select one or more.`}>
                <div className="mb-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {categories.map((c) => (
                    <button key={c.id} onClick={() => setCategoryId(c.id)} className={cn("shrink-0 border px-3.5 py-2 text-xs transition", categoryId === c.id ? "border-charcoal bg-charcoal text-ivory" : "border-line text-muted hover:text-charcoal")}>{c.name}</button>
                  ))}
                </div>
                <ul className="space-y-3">
                  {catServices.map((s) => {
                    const on = selected.includes(s.id);
                    return (
                      <li key={s.id}>
                        <button onClick={() => toggleService(s.id)} className={cn("flex w-full items-start gap-4 border bg-white p-5 text-left transition", on ? "border-burgundy shadow-[0_0_0_1px_var(--color-burgundy)]" : "border-line hover:border-charcoal/40")}>
                          <span className={cn("mt-1 flex h-5 w-5 shrink-0 items-center justify-center border", on ? "border-burgundy bg-burgundy text-ivory" : "border-charcoal/30")}>{on && <Check size={13} />}</span>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2"><p className="font-medium">{s.name}</p><span className="text-[0.6rem] uppercase tracking-[0.14em] text-rose">{s.gender}</span></div>
                            <p className="mt-1 text-sm text-muted">{s.description}</p>
                            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><Clock size={12} /> {formatDuration(s.duration)}</p>
                          </div>
                          <p className="font-serif text-lg">{inr(s.price)}</p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </StepWrap>
            )}

            {/* STEP 3 */}
            {step === 2 && (
              <StepWrap n={3} title="Select your stylist" text="Pick a favourite, or let us match you with the first available expert.">
                <div className="grid gap-4 sm:grid-cols-2">
                  <button onClick={() => setStylistId("any")} className={cn("flex items-center gap-4 border bg-white p-5 text-left transition sm:col-span-2", stylistId === "any" ? "border-burgundy shadow-[0_0_0_1px_var(--color-burgundy)]" : "border-line hover:border-charcoal/40")}>
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy"><Users size={24} /></span>
                    <div className="flex-1"><p className="font-serif text-lg">Any Available Stylist</p><p className="text-sm text-muted">Maximum availability — we'll assign the best-suited expert.</p></div>
                    {stylistId === "any" && <CheckCircle2 className="text-burgundy" />}
                  </button>
                  {stylists.map((s) => (
                    <button key={s.id} onClick={() => setStylistId(s.id)} className={cn("flex items-center gap-4 border bg-white p-4 text-left transition", stylistId === s.id ? "border-burgundy shadow-[0_0_0_1px_var(--color-burgundy)]" : "border-line hover:border-charcoal/40")}>
                      <SmartImage pid={s.image} w={160} h={160} alt={s.name} className="h-16 w-16 shrink-0 rounded-full" />
                      <div className="flex-1">
                        <p className="font-serif text-lg leading-tight">{s.name}</p>
                        <p className="text-[0.65rem] uppercase tracking-[0.14em] text-rose">{s.role}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted"><Star size={11} className="fill-[#c79a4b] text-[#c79a4b]" /> {s.rating} · {s.experience} · {s.speciality}</p>
                      </div>
                      {stylistId === s.id && <CheckCircle2 className="shrink-0 text-burgundy" />}
                    </button>
                  ))}
                </div>
              </StepWrap>
            )}

            {/* STEP 4 */}
            {step === 3 && (
              <StepWrap n={4} title="Pick a date" text="Bookings open up to 60 days in advance. Past dates are unavailable.">
                <Calendar value={date} onChange={(k) => { setDate(k); setTime(null); }} availability={(k) => availableCount(k, stylistId!, duration, bookings)} />
                {date && <p className="mt-4 flex items-center gap-2 text-sm"><CalendarDays size={16} className="text-burgundy" /> {fmtDateLong(date)} — <b>{availableCount(date, stylistId!, duration, bookings)}</b> slots available</p>}
              </StepWrap>
            )}

            {/* STEP 5 */}
            {step === 4 && date && (
              <StepWrap n={5} title="Choose a time" text={`${fmtDateLong(date)} with ${stylistName}. Your services take about ${formatDuration(duration)}.`}>
                <div className="mb-5 flex flex-wrap gap-5 text-xs text-muted">
                  <span className="flex items-center gap-2"><span className="h-4 w-4 border border-charcoal/30 bg-white" /> Available</span>
                  <span className="flex items-center gap-2"><span className="h-4 w-4 bg-burgundy" /> Selected</span>
                  <span className="flex items-center gap-2"><span className="h-4 w-4 bg-[repeating-linear-gradient(45deg,#e6dccf,#e6dccf_3px,#f4ece1_3px,#f4ece1_6px)]" /> Booked / unavailable</span>
                </div>
                {(["Morning", "Afternoon", "Evening"] as const).map((part) => {
                  const range = part === "Morning" ? [0, 720] : part === "Afternoon" ? [720, 1020] : [1020, 1440];
                  const list = slots.filter((s) => s.mins >= range[0] && s.mins < range[1]);
                  return (
                    <div key={part} className="mb-6">
                      <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-charcoal/70">{part}</p>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                        {list.map((s) => {
                          const sel = time === s.label;
                          const avail = s.state === "available";
                          return (
                            <button
                              key={s.label}
                              disabled={!avail}
                              onClick={() => setTime(s.label)}
                              title={s.state === "booked" ? "Already booked" : s.state === "past" ? "Time has passed" : s.state === "closing" ? "Not enough time before closing" : "Available"}
                              className={cn(
                                "py-3 text-xs font-medium transition",
                                sel ? "bg-burgundy text-ivory" : avail ? "border border-charcoal/20 bg-white hover:border-burgundy hover:text-burgundy" : "cursor-not-allowed bg-[repeating-linear-gradient(45deg,#e6dccf,#e6dccf_3px,#f4ece1_3px,#f4ece1_6px)] text-charcoal/35 line-through"
                              )}
                            >
                              {s.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {slots.every((s) => s.state !== "available") && <p className="text-sm text-burgundy">No slots left on this date. Please choose another day.</p>}
              </StepWrap>
            )}

            {/* STEP 6 */}
            {step === 5 && (
              <StepWrap n={6} title="Your details" text="We'll use these to confirm your appointment.">
                <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); next(); }} noValidate>
                  <Field label="Full name" error={errors.name} className="sm:col-span-2">
                    <input className={cn("input", errors.name && "error")} value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} placeholder="e.g. Aisha Khanna" autoComplete="name" />
                  </Field>
                  <Field label="Mobile number" error={errors.phone}>
                    <div className="flex">
                      <span className="flex items-center border border-r-0 border-line bg-cream px-3 text-sm text-muted">+91</span>
                      <input className={cn("input", errors.phone && "error")} value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value.replace(/[^\d\s]/g, "").slice(0, 11) })} placeholder="98765 43210" inputMode="numeric" autoComplete="tel" />
                    </div>
                  </Field>
                  <Field label="Email address" error={errors.email}>
                    <input className={cn("input", errors.email && "error")} value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} placeholder="you@example.com" type="email" autoComplete="email" />
                  </Field>
                  <Field label="Gender" optional className="sm:col-span-2">
                    <div className="flex flex-wrap gap-2">
                      {["Female", "Male", "Non-binary", "Prefer not to say"].map((g) => (
                        <button type="button" key={g} onClick={() => setDetails({ ...details, gender: details.gender === g ? "" : g })} className={cn("border px-4 py-2.5 text-sm transition", details.gender === g ? "border-burgundy bg-burgundy text-ivory" : "border-line bg-white hover:border-charcoal/40")}>{g}</button>
                      ))}
                    </div>
                  </Field>
                  <Field label="Special requests" optional className="sm:col-span-2">
                    <textarea className="input min-h-28" maxLength={300} value={details.notes} onChange={(e) => setDetails({ ...details, notes: e.target.value })} placeholder="Allergies, reference looks, accessibility needs…" />
                    <span className="mt-1 block text-right text-[0.65rem] text-muted">{details.notes.length}/300</span>
                  </Field>
                  <button type="submit" className="hidden" />
                </form>
              </StepWrap>
            )}

            {/* STEP 7 */}
            {step === 6 && (
              <StepWrap n={7} title="Review your booking" text="Please check everything before confirming.">
                <div className="border border-line bg-white">
                  <SummaryRow label="Services" onEdit={() => setStep(1)}>
                    <ul className="space-y-1.5">{chosen.map((s) => <li key={s.id} className="flex justify-between gap-4"><span>{s.name} <span className="text-xs text-muted">· {formatDuration(s.duration)}</span></span><span>{inr(s.price)}</span></li>)}</ul>
                  </SummaryRow>
                  <SummaryRow label="Stylist" onEdit={() => setStep(2)}>{stylistName}</SummaryRow>
                  <SummaryRow label="Date" onEdit={() => setStep(3)}>{date && fmtDateLong(date)}</SummaryRow>
                  <SummaryRow label="Time" onEdit={() => setStep(4)}>{time} · approx. {formatDuration(duration)}</SummaryRow>
                  <SummaryRow label="Guest" onEdit={() => setStep(5)}>
                    {details.name} · +91 {details.phone} · {details.email}{details.gender && ` · ${details.gender}`}
                    {details.notes && <p className="mt-1 text-sm italic text-muted">“{details.notes}”</p>}
                  </SummaryRow>
                  <div className="flex items-center justify-between bg-cream px-5 py-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em]">Total estimated price</span>
                    <span className="font-serif text-2xl text-burgundy">{inr(total)}</span>
                  </div>
                </div>
                <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-muted">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-burgundy" />
                  I agree to the salon's cancellation policy (free up to 4 hours before) and understand this is a demo booking.
                </label>
              </StepWrap>
            )}

            {/* STEP 8 */}
            {step === 7 && confirmed && (
              <StepWrap n={8} title="Appointment confirmed" text="Your slot is reserved.">
                <div className="flex flex-col items-start gap-4 border border-line bg-white p-6">
                  <p>Reference <b className="font-mono text-burgundy">{confirmed.ref}</b></p>
                  <Button onClick={() => setShowSuccess(true)}>View booking confirmation</Button>
                </div>
              </StepWrap>
            )}
          </div>

          {/* Nav buttons */}
          {step < 7 && (
            <div className="mt-10 hidden items-center justify-between border-t border-line pt-6 lg:flex">
              <Button variant="outline" onClick={back} disabled={step === 0}><ArrowLeft size={15} /> Back</Button>
              {step < 6 ? (
                <Button onClick={next} disabled={!canNext}>Continue <ArrowRight size={15} /></Button>
              ) : (
                <Button onClick={confirm} disabled={!agree || submitting}>{submitting ? "Confirming…" : <>Confirm Appointment <Check size={15} /></>}</Button>
              )}
            </div>
          )}
        </div>

        {/* Sidebar summary */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-44 border border-line bg-white">
            <div className="border-b border-line bg-cream px-6 py-4"><p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Your appointment</p></div>
            <div className="space-y-5 p-6 text-sm">
              <SideItem icon={<Scissors size={15} />} label="Services">
                {chosen.length ? (
                  <ul className="space-y-1">{chosen.map((s) => <li key={s.id} className="flex justify-between gap-2"><span>{s.name}</span><button onClick={() => toggleService(s.id)} disabled={step >= 7} className="text-xs text-muted hover:text-burgundy" aria-label={`Remove ${s.name}`}>✕</button></li>)}</ul>
                ) : <span className="text-muted">Not selected</span>}
              </SideItem>
              <SideItem icon={<User size={15} />} label="Stylist">{stylistId ? stylistName : <span className="text-muted">Not selected</span>}</SideItem>
              <SideItem icon={<CalendarDays size={15} />} label="Date & time">{date ? `${fmtDateLong(date)}${time ? `, ${time}` : ""}` : <span className="text-muted">Not selected</span>}</SideItem>
              <SideItem icon={<Clock size={15} />} label="Duration">{duration ? formatDuration(duration) : "—"}</SideItem>
            </div>
            <div className="flex items-center justify-between border-t border-line px-6 py-5">
              <span className="text-xs uppercase tracking-[0.16em] text-muted">Estimated total</span>
              <span className="font-serif text-2xl">{inr(total)}</span>
            </div>
          </div>
        </aside>
      </Container>

      {/* Mobile bottom bar */}
      {step < 7 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory px-5 py-3 shadow-[0_-10px_30px_-20px_rgba(0,0,0,.3)] lg:hidden">
          <div className="flex items-center gap-3">
            <button onClick={back} disabled={step === 0} className="flex h-12 w-12 items-center justify-center border border-line disabled:opacity-30" aria-label="Back"><ArrowLeft size={18} /></button>
            <div className="flex-1">
              <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted">{selected.length} service{selected.length !== 1 && "s"} · {formatDuration(duration || 0)}</p>
              <p className="font-serif text-lg leading-tight">{inr(total)}</p>
            </div>
            {step < 6 ? (
              <Button onClick={next} disabled={!canNext} className="!px-5">Next <ArrowRight size={14} /></Button>
            ) : (
              <Button onClick={confirm} disabled={!agree || submitting} className="!px-5">{submitting ? "…" : "Confirm"}</Button>
            )}
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      <Modal open={showModal} onClose={() => { setShowModal(false); setShowSuccess(true); }}>
        {confirmed && (
          <div className="p-8 text-center sm:p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-burgundy/10 text-burgundy"><CheckCircle2 size={34} /></span>
            <h2 className="mt-5 font-serif text-3xl">Booking confirmed!</h2>
            <p className="mt-2 text-sm text-muted">Your demo appointment has been reserved.</p>
            <div className="mx-auto mt-6 max-w-xs border border-dashed border-burgundy/50 py-4">
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted">Booking reference</p>
              <p className="mt-1 font-mono text-2xl font-semibold tracking-wider text-burgundy">{confirmed.ref}</p>
            </div>
            <p className="mt-5 text-sm">{fmtDateLong(confirmed.date)} · {confirmed.time}</p>
            <Button className="mt-8 w-full" onClick={() => { setShowModal(false); setShowSuccess(true); }}>View Booking Confirmation</Button>
          </div>
        )}
      </Modal>
    </>
  );
}

function StepWrap({ n, title, text, children }: { n: number; title: string; text?: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow">Step {n} of 8</p>
      <h2 className="mt-2 font-serif text-3xl">{title}</h2>
      {text && <p className="mt-2 text-sm text-muted">{text}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function SummaryRow({ label, onEdit, children }: { label: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-line px-5 py-4">
      <p className="w-20 shrink-0 pt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <div className="flex-1 text-sm">{children}</div>
      <button onClick={onEdit} className="shrink-0 self-start text-muted hover:text-burgundy" aria-label={`Edit ${label}`}><Pencil size={14} /></button>
    </div>
  );
}

function SideItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-burgundy">{icon}</span>
      <div className="flex-1"><p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted">{label}</p><div className="mt-1">{children}</div></div>
    </div>
  );
}
