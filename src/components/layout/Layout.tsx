import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CheckCircle2, Info, AlertCircle, X, MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import { useStore } from "../../context/StoreContext";

function Toaster() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[90] flex w-[92%] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0">
      {toasts.map((t) => {
        const Icon = t.tone === "success" ? CheckCircle2 : t.tone === "error" ? AlertCircle : Info;
        return (
          <div key={t.id} className="pointer-events-auto flex animate-fade-up items-center gap-3 border-l-2 border-burgundy bg-charcoal px-4 py-3.5 text-sm text-ivory shadow-xl">
            <Icon size={18} className={t.tone === "error" ? "text-red-300" : "text-champagne"} />
            <span className="flex-1">{t.message}</span>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="text-ivory/60 hover:text-ivory"><X size={14} /></button>
          </div>
        );
      })}
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main key={pathname} className="flex-1 animate-fade-in">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <Toaster />
      <a href="https://wa.me/919876543210?text=Hi%20ROOPKALA%2C%20I%27d%20like%20to%20book%20an%20appointment" target="_blank" rel="noreferrer"
        className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105" aria-label="Chat on WhatsApp">
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
