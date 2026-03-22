import type { FormEvent } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import BrandLogo from './BrandLogo';

const links = [
  { label: 'Home', href: '/', end: true },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const iconButtonClass =
  'relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(125,75,66,0.12)] bg-white/80 text-stone-700 shadow-[0_16px_30px_-24px_rgba(80,56,38,0.5)] transition hover:-translate-y-0.5 hover:bg-white';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    setMobileOpen(false);
    const searchParams = new URLSearchParams(location.search);
    setSearchValue(searchParams.get('search') ?? '');
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = searchValue.trim();
    navigate(term ? `/shop?search=${encodeURIComponent(term)}` : '/shop');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-[rgba(252,248,244,0.76)] backdrop-blur-xl">
      <div className="container-shell">
        <div className="flex min-h-[4.85rem] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <BrandLogo size="sm" subtitle="Handmade atelier" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.href}
                end={link.end}
                to={link.href}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${
                    isActive ? 'text-stone-900' : 'text-stone-500 hover:text-stone-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden flex-1 items-center justify-end gap-3 md:flex">
            <form
              onSubmit={handleSearchSubmit}
              className="flex w-full max-w-sm items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 shadow-[0_16px_30px_-28px_rgba(80,56,38,0.55)]"
            >
              <Search className="h-4 w-4 text-stone-400" />
              <input
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search candles, crochet, soaps..."
                className="w-full bg-transparent text-sm text-stone-700 outline-none placeholder:text-stone-400"
                aria-label="Search handmade products"
              />
            </form>

            <Link to="/wishlist" className={iconButtonClass} aria-label="Wishlist">
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1.5 text-[11px] font-bold text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>

            <Link to="/cart" className={iconButtonClass} aria-label="Cart">
              <ShoppingBag className="h-4.5 w-4.5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Link to="/wishlist" className={iconButtonClass} aria-label="Wishlist">
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1.5 text-[11px] font-bold text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link to="/cart" className={iconButtonClass} aria-label="Cart">
              <ShoppingBag className="h-4.5 w-4.5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className={iconButtonClass}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="pb-4 md:hidden">
            <div className="soft-card overflow-hidden p-4">
              <form
                onSubmit={handleSearchSubmit}
                className="mb-4 flex items-center gap-2 rounded-full border border-[rgba(125,75,66,0.12)] bg-white/90 px-4 py-2"
              >
                <Search className="h-4 w-4 text-stone-400" />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search the collection"
                  className="w-full bg-transparent text-sm text-stone-700 outline-none placeholder:text-stone-400"
                  aria-label="Search handmade products"
                />
              </form>
              <div className="space-y-1">
                {links.map((link) => (
                  <NavLink
                    key={link.href}
                    end={link.end}
                    to={link.href}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        isActive ? 'bg-[rgba(176,108,93,0.1)] text-[var(--brand-deep)]' : 'text-stone-600'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
};

export default Navbar;
