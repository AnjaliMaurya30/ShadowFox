import { Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const Footer = () => (
  <footer className="relative border-t border-white/50 bg-[rgba(255,250,246,0.85)] pt-16 backdrop-blur-xl">
    <div className="container-shell">
      <div className="grid gap-10 pb-10 md:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div className="space-y-4">
          <BrandLogo size="md" subtitle="Curated handmade studio" />
          <p className="max-w-md text-sm leading-7 text-stone-600">
            Built for elevated product discovery, soft visual storytelling, and a checkout flow that
            keeps handmade shopping feeling thoughtful rather than heavy.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">Navigate</p>
          <div className="space-y-3 text-sm text-stone-600">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About artisans</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">Customer care</p>
          <div className="space-y-3 text-sm text-stone-600">
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/checkout">Checkout</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">Studio</p>
          <div className="space-y-3 text-sm text-stone-600">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--brand)]" />
              Jaipur artisan collective
            </p>
            <a href="mailto:hello@craftoria.com" className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[var(--brand)]" />
              hello@craftoria.com
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-[var(--brand)]" />
              @craftoria
            </a>
          </div>
        </div>
      </div>

      <div className="section-divider" />

      <div className="flex flex-col gap-3 py-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright {new Date().getFullYear()} Craftoria. Designed for a premium handmade ecommerce experience.</p>
        <p>Crafted with React, Vite, Tailwind CSS, and Supabase-ready data.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
