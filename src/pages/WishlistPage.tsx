import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';
import ProductImage from '../components/ui/ProductImage';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import { useWishlist } from '../context/WishlistContext';
import { formatCurrency } from '../utils/formatters';

const WishlistPage = () => {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { products } = useProducts();

  const wishlistProducts = wishlistIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (wishlistProducts.length === 0) {
    return (
      <section className="container-shell">
        <EmptyState
          icon={Heart}
          title="Your wishlist is still open space"
          description="Save products while browsing so shoppers can compare styles, revisit favorites, and move them into the cart later."
          action={
            <Link to="/shop" className="button-primary">
              Explore the shop
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="container-shell">
      <div className="mb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Wishlist</p>
        <h1 className="text-5xl text-stone-900 sm:text-6xl">Saved pieces for later.</h1>
        <p className="max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
          A strong wishlist makes comparison easier and keeps purchase intent high without forcing
          urgency too early in the journey.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {wishlistProducts.map((product) => (
          <article key={product.id} className="soft-card overflow-hidden">
            <Link to={`/shop/${product.id}`} className="block">
              <ProductImage
                src={product.images[0]}
                alt={product.title}
                productTitle={product.title}
                productCategory={product.category}
                className="aspect-[4/4.5] w-full object-cover"
              />
            </Link>
            <div className="space-y-4 p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{product.category}</p>
                <h2 className="mt-2 text-3xl text-stone-900">{product.title}</h2>
                <p className="mt-2 text-sm leading-7 text-stone-600">{product.shortDescription}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl text-stone-900">{formatCurrency(product.price)}</p>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, 1);
                    removeFromWishlist(product.id);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[rgba(176,108,93,0.12)] px-4 py-3 text-sm font-semibold text-[var(--brand-deep)] transition hover:-translate-y-0.5 hover:bg-[rgba(176,108,93,0.16)]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Move to cart
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromWishlist(product.id)}
                className="text-sm font-semibold text-stone-500 transition hover:text-rose-500"
              >
                Remove from wishlist
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WishlistPage;
