import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct } from "../data/products";

export interface CartItem { id: string; qty: number }
export interface User { name: string; email: string; phone: string; city?: string; gender?: string }
export interface Booking {
  ref: string;
  services: string[];
  stylistId: string;
  date: string; // yyyy-mm-dd
  time: string;
  name: string;
  phone: string;
  email: string;
  gender?: string;
  notes?: string;
  total: number;
  duration: number;
  createdAt: string;
  status: "Confirmed" | "Cancelled";
}
export interface Order {
  id: string;
  items: { id: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
  address: string;
  payment: string;
  status: "Processing" | "Shipped" | "Delivered";
}
export interface Toast { id: number; message: string; tone: "success" | "info" | "error" }

interface Store {
  cart: CartItem[];
  addToCart: (id: string, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartMrp: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  updateUser: (u: User) => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  cancelBooking: (ref: string) => void;
  orders: Order[];
  addOrder: (o: Order) => void;
  toasts: Toast[];
  toast: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
}

const StoreCtx = createContext<Store | null>(null);

function usePersisted<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
  }, [key, val]);
  return [val, setVal] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = usePersisted<CartItem[]>("rk_cart", []);
  const [wishlist, setWishlist] = usePersisted<string[]>("rk_wishlist", []);
  const [user, setUser] = usePersisted<User | null>("rk_user", null);
  const [bookings, setBookings] = usePersisted<Booking[]>("rk_bookings", []);
  const [orders, setOrders] = usePersisted<Order[]>("rk_orders", []);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === id);
      if (ex) return c.map((i) => (i.id === id ? { ...i, qty: Math.min(10, i.qty + qty) } : i));
      return [...c, { id, qty }];
    });
    const p = getProduct(id);
    toast(`${p?.name ?? "Item"} added to bag`);
  }, [setCart, toast]);

  const updateQty = useCallback((id: string, qty: number) => {
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty: Math.min(10, qty) } : i))));
  }, [setCart]);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.id !== id));
    toast("Removed from bag", "info");
  }, [setCart, toast]);

  const toggleWishlist = useCallback((id: string) => {
    const has = wishlist.includes(id);
    setWishlist(has ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
    toast(has ? "Removed from wishlist" : "Saved to wishlist", has ? "info" : "success");
  }, [wishlist, setWishlist, toast]);

  const { cartCount, cartSubtotal, cartMrp } = useMemo(() => {
    let count = 0, sub = 0, mrp = 0;
    cart.forEach((i) => {
      const p = getProduct(i.id);
      if (!p) return;
      count += i.qty;
      sub += p.price * i.qty;
      mrp += p.mrp * i.qty;
    });
    return { cartCount: count, cartSubtotal: sub, cartMrp: mrp };
  }, [cart]);

  const value: Store = {
    cart, addToCart, updateQty, removeFromCart, clearCart: () => setCart([]),
    cartCount, cartSubtotal, cartMrp, cartOpen, setCartOpen,
    wishlist, toggleWishlist,
    user,
    login: (u) => { setUser(u); toast(`Welcome, ${u.name.split(" ")[0]}!`); },
    logout: () => { setUser(null); toast("You have been signed out", "info"); },
    updateUser: (u) => { setUser(u); toast("Profile updated"); },
    bookings,
    addBooking: (b) => setBookings((list) => [b, ...list]),
    cancelBooking: (ref) => { setBookings((list) => list.map((b) => (b.ref === ref ? { ...b, status: "Cancelled" } : b))); toast("Appointment cancelled", "info"); },
    orders,
    addOrder: (o) => setOrders((list) => [o, ...list]),
    toasts, toast, dismissToast,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
