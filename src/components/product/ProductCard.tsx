import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import ProductImage from '../ui/ProductImage';
import RatingStars from './RatingStars';

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const soldOut = product.availability === 'Sold Out';

  return (
    <article className="group soft-card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-34px_rgba(80,56,38,0.42)]">
      <div className="relative overflow-hidden">
        <Link to={`/shop/${product.id}`} className="block">
          <ProductImage
            src={product.images[0]}
            alt={product.title}
            productTitle={product.title}
            productCategory={product.category}
            className="aspect-[4/4.7] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </Link>

        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-[rgba(255,255,255,0.88)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-deep)] shadow-[0_16px_24px_-20px_rgba(80,56,38,0.46)]">
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/84 transition ${
            isWishlisted(product.id)
              ? 'text-[var(--brand)]'
              : 'text-stone-500 hover:text-[var(--brand)]'
          }`}
          aria-label="Add to wishlist"
        >
          <Heart className={`h-4.5 w-4.5 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{product.category}</p>
          <Link to={`/shop/${product.id}`}>
            <h3 className="text-2xl text-stone-900 transition group-hover:text-[var(--brand-deep)]">
              {product.title}
            </h3>
          </Link>
          <p className="text-sm leading-7 text-stone-600">{product.shortDescription}</p>
          <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-2xl text-stone-900">{formatCurrency(product.price)}</p>
            {product.oldPrice ? (
              <p className="text-sm text-stone-400 line-through">{formatCurrency(product.oldPrice)}</p>
            ) : null}
          </div>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => addToCart(product.id, 1)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
              soldOut
                ? 'cursor-not-allowed bg-stone-100 text-stone-400'
                : 'bg-[rgba(176,108,93,0.12)] text-[var(--brand-deep)] hover:-translate-y-0.5 hover:bg-[rgba(176,108,93,0.16)]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {soldOut ? 'Sold out' : 'Quick add'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
