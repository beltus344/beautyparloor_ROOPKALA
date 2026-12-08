import { useState, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Check, ArrowLeft, Mail } from "lucide-react";
import { Button, Field, SmartImage, emailOk, phoneOk } from "../components/ui";
import { Logo } from "../components/layout/Navbar";
import { useStore, type User } from "../context/StoreContext";
import { IMG } from "../data/images";
import { cn } from "../utils/cn";

type StoredUser = User & { password: string };
const getUsers = (): StoredUser[] => { try { return JSON.parse(localStorage.getItem("rk_users") || "[]"); } catch { return []; } };
const saveUsers = (u: StoredUser[]) => localStorage.setItem("rk_users", JSON.stringify(u));

function Shell({ title, sub, children, img }: { title: string; sub: string; children: ReactNode; img: number }) {
  return (
    <section className="grid min-h-[calc(100vh-7rem)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <SmartImage pid={img} w={1200} alt="" className="absolute inset-0 h-full w-full" eager />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-ivory">
          <p className="font-serif text-3xl leading-snug">“Your Beauty. Your Style. Your Confidence.”</p>
          <p className="mt-3 text-sm text-ivory/70">Members get priority booking, saved preferences and exclusive offers.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-16 sm:px-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <h1 className="font-serif text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">{sub}</p>
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

function PasswordInput({ value, onChange, error, placeholder }: { value: string; onChange: (v: string) => void; error?: boolean; placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input type={show ? "text" : "password"} className={cn("input pr-11", error && "error")} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? "••••••••"} />
      <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
    </div>
  );
}

export function Login() {
  const { login } = useStore();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [f, setF] = useState({ email: "", password: "" });
  const [e, setE] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!emailOk(f.email)) er.email = "Enter a valid email";
    if (f.password.length < 6) er.password = "Password must be at least 6 characters";
    const existing = getUsers().find((u) => u.email.toLowerCase() === f.email.trim().toLowerCase());
    if (!er.email && !er.password && existing && existing.password !== f.password) er.password = "Incorrect password";
    setE(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => {
      const raw = f.email.split("@")[0].replace(/[._\d]+/g, " ").trim();
      const name = existing?.name ?? (raw ? raw.replace(/\b\w/g, (c) => c.toUpperCase()) : "Guest");
      login(existing ? { name: existing.name, email: existing.email, phone: existing.phone, city: existing.city, gender: existing.gender } : { name, email: f.email.trim(), phone: "", city: "Mumbai" });
      nav(params.get("next") || "/account");
    }, 600);
  };

  return (
    <Shell title="Welcome back" sub="Sign in to manage appointments, orders and your wishlist." img={IMG.womanTraditional}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="Email" error={e.email}><input className={cn("input", e.email && "error")} value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} type="email" autoComplete="email" /></Field>
        <Field label="Password" error={e.password}><PasswordInput value={f.password} onChange={(v) => setF({ ...f, password: v })} error={!!e.password} /></Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted"><input type="checkbox" defaultChecked className="accent-burgundy" /> Remember me</label>
          <Link to="/forgot-password" className="text-burgundy hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Signing in…" : "Sign In"}</Button>
        <p className="bg-cream px-4 py-3 text-xs text-muted">Demo mode: use any email and a password of 6+ characters. No real authentication.</p>
        <p className="text-center text-sm text-muted">New to ROOPKALA? <Link to="/signup" className="font-semibold text-burgundy hover:underline">Create an account</Link></p>
      </form>
    </Shell>
  );
}

export function Signup() {
  const { login } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", confirm: "", agree: false });
  const [e, setE] = useState<Record<string, string>>({});

  const strength = [f.password.length >= 8, /[A-Z]/.test(f.password), /\d/.test(f.password), /[^A-Za-z0-9]/.test(f.password)].filter(Boolean).length;

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 3) er.name = "Enter your full name";
    if (!emailOk(f.email)) er.email = "Enter a valid email";
    else if (getUsers().some((u) => u.email.toLowerCase() === f.email.trim().toLowerCase())) er.email = "An account with this email already exists";
    if (!phoneOk(f.phone)) er.phone = "Enter a valid 10-digit mobile number";
    if (f.password.length < 6) er.password = "At least 6 characters";
    if (f.confirm !== f.password) er.confirm = "Passwords do not match";
    if (!f.agree) er.agree = "Please accept the terms";
    setE(er);
    if (Object.keys(er).length) return;
    const u: StoredUser = { name: f.name.trim(), email: f.email.trim(), phone: f.phone, password: f.password, city: "Mumbai" };
    saveUsers([...getUsers(), u]);
    login({ name: u.name, email: u.email, phone: u.phone, city: u.city });
    nav("/account");
  };

  return (
    <Shell title="Create your account" sub="Join ROOPKALA for faster bookings and member-only offers." img={IMG.manBeardSmile}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="Full name" error={e.name}><input className={cn("input", e.name && "error")} value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email" error={e.email}><input className={cn("input", e.email && "error")} value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} /></Field>
          <Field label="Mobile" error={e.phone}><input className={cn("input", e.phone && "error")} value={f.phone} inputMode="numeric" onChange={(x) => setF({ ...f, phone: x.target.value.replace(/\D/g, "").slice(0, 10) })} /></Field>
        </div>
        <Field label="Password" error={e.password}>
          <PasswordInput value={f.password} onChange={(v) => setF({ ...f, password: v })} error={!!e.password} />
          {f.password && (
            <div className="mt-2 flex items-center gap-2">
              {[0, 1, 2, 3].map((i) => <span key={i} className={cn("h-1 flex-1", i < strength ? (strength < 2 ? "bg-red-400" : strength < 4 ? "bg-amber-400" : "bg-[#2f7a4b]") : "bg-line")} />)}
              <span className="text-[0.65rem] text-muted">{["Weak", "Weak", "Fair", "Good", "Strong"][strength]}</span>
            </div>
          )}
        </Field>
        <Field label="Confirm password" error={e.confirm}><PasswordInput value={f.confirm} onChange={(v) => setF({ ...f, confirm: v })} error={!!e.confirm} /></Field>
        <label className="flex items-start gap-2 text-sm text-muted"><input type="checkbox" checked={f.agree} onChange={(x) => setF({ ...f, agree: x.target.checked })} className="mt-1 accent-burgundy" /> I agree to the Terms of Service and Privacy Policy.</label>
        {e.agree && <p className="-mt-3 text-xs text-[#b4232c]">{e.agree}</p>}
        <Button type="submit" className="w-full">Create Account</Button>
        <p className="text-center text-sm text-muted">Already a member? <Link to="/login" className="font-semibold text-burgundy hover:underline">Sign in</Link></p>
      </form>
    </Shell>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <Shell title="Reset password" sub="Enter your email and we'll send you a reset link." img={IMG.interiorChic}>
      {sent ? (
        <div className="border border-line bg-white p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy"><Mail size={24} /></span>
          <h2 className="mt-5 font-serif text-2xl">Check your inbox</h2>
          <p className="mt-2 text-sm text-muted">If an account exists for <b>{email}</b>, a reset link has been sent (demo — no email is actually sent).</p>
          <Link to="/login" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-burgundy"><Check size={15} /> Back to sign in</Link>
        </div>
      ) : (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (!emailOk(email)) return setErr("Enter a valid email"); setErr(""); setSent(true); }} className="space-y-5">
          <Field label="Email" error={err}><input className={cn("input", err && "error")} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Button type="submit" className="w-full">Send Reset Link</Button>
          <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-muted hover:text-charcoal"><ArrowLeft size={14} /> Back to sign in</Link>
        </form>
      )}
    </Shell>
  );
}
