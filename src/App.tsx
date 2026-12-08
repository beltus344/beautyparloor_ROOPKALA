import { HashRouter, Route, Routes, Link } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Booking from "./pages/booking/Booking";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Account from "./pages/Account";
import { Login, Signup, ForgotPassword } from "./pages/Auth";

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-serif text-5xl">This page took a spa day.</h1>
      <p className="mt-4 text-muted">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="mt-8 inline-block bg-burgundy px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">Back to home</Link>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="book" element={<Booking />} />
            <Route path="shop" element={<Shop />} />
            <Route path="shop/:id" element={<ProductDetail />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="account" element={<Account />} />
            <Route path="account/:tab" element={<Account />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </StoreProvider>
  );
}
