import { Heart, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import OrderSummary from '../components/cart/OrderSummary';
import ProductCard from '../components/product/ProductCard';
import QuantitySelector from '../components/product/QuantitySelector';
import RatingStars from '../components/product/RatingStars';
import EmptyState from '../components/ui/EmptyState';
import ProductImage from '../components/ui/ProductImage';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useWishlist } from '../context/WishlistContext';
import { formatCurrency } from '../utils/formatters';
import { getShippingFee } from '../utils/order';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const { recordView, recentlyViewedIds } = useRecentlyViewed();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customizationText, setCustomizationText] = useState('');

  const product = products.find((item) => item.id === productId);

  useEffect(() => {
    setSelectedImageIndex(0);
    setQuantity(1);
    setCustomizationText('');
  }, [productId]);

  useEffect(() => {
    if (product) {
      recordView(product.id);
    }
  }, [product?.id]);

  if (loading && !product) {
    return (
      <section className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="soft-card aspect-[4/4.6] animate-pulse bg-stone-200/70" />
          <div className="soft-card h-[32rem] animate-pulse bg-stone-200/60" />
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container-shell">
        <EmptyState
          icon={Sparkles}
          title="This product could not be found"
          description="The item may have moved out of the current collection. Browse the full shop to continue exploring the handmade catalog."
          action={
            <Link to="/shop" className="button-primary">
              Back to shop
            </Link>
          }
        />
      </section>
    );
  }

  const soldOut = product.availability === 'Sold Out';
  const previewShippingFee = quantity > 0 ? getShippingFee(product.price * quantity, 'standard') : 0;
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined && item.id !== product.id)
    .slice(0, 4);

  const summaryItem = [{ item: { productId: product.id, quantity, customizationText }, product }];

  return (
    <section className="container-shell">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-stone-500">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span className="text-stone-700">{product.title}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[34px] border border-white/70 bg-white/80 shadow-[0_24px_50px_-34px_rgba(80,56,38,0.42)]">
            <ProductImage
              src={product.images[selectedImageIndex]}
              alt={product.title}
              productTitle={product.title}
              productCategory={product.category}
              imageIndex={selectedImageIndex}
              loading="eager"
              className="aspect-[4/4.7] w-full object-cover"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImageIndex(index)}
                className={`overflow-hidden rounded-[24px] border transition ${
                  selectedImageIndex === index
                    ? 'border-[var(--brand)] shadow-[0_18px_36px_-28px_rgba(167,92,77,0.85)]'
                    : 'border-white/70'
                }`}
              >
                <ProductImage
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  productTitle={product.title}
                  productCategory={product.category}
                  imageIndex={index}
                  className="h-24 w-24 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="soft-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[rgba(176,108,93,0.12)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-deep)]">
                {product.badge ?? product.category}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                {product.availability}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.26em] text-stone-400">{product.category}</p>
              <h1 className="text-4xl text-stone-900 sm:text-5xl">{product.title}</h1>
              <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} />
              <div className="flex items-end gap-3">
                <p className="font-display text-4xl text-stone-900">{formatCurrency(product.price)}</p>
                {product.oldPrice ? (
                  <p className="pb-1 text-base text-stone-400 line-through">{formatCurrency(product.oldPrice)}</p>
                ) : null}
              </div>
              <p className="text-base leading-8 text-stone-600">{product.description}</p>
            </div>

            <div className="section-divider my-6" />

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[22px] bg-[rgba(176,108,93,0.08)] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Material</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-stone-700">{product.material}</p>
              </div>
              <div className="rounded-[22px] bg-[rgba(176,108,93,0.08)] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Customizable</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-stone-700">
                  {product.customizable ? 'Yes, personalization available' : 'No customization for this piece'}
                </p>
              </div>
              <div className="rounded-[22px] bg-[rgba(176,108,93,0.08)] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Delivery</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-stone-700">
                  Standard delivery in 3 to 5 days.
                </p>
              </div>
            </div>

            {product.customizable ? (
              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-stone-700" htmlFor="customization">
                  Personalization notes
                </label>
                <textarea
                  id="customization"
                  value={customizationText}
                  onChange={(event) => setCustomizationText(event.target.value)}
                  placeholder="Add initials, gift note details, color preferences, or scent requests"
                  className="field-input min-h-28 resize-none"
                />
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <QuantitySelector value={quantity} onChange={setQuantity} max={12} />
              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="button-secondary"
                >
                  <Heart className={`h-4 w-4 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
                  {isWishlisted(product.id) ? 'Saved' : 'Add to wishlist'}
                </button>
                <button
                  type="button"
                  disabled={soldOut}
                  onClick={() =>
                    addToCart(
                      product.id,
                      quantity,
                      product.customizable ? customizationText : '',
                    )
                  }
                  className={`button-primary ${soldOut ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  {soldOut ? 'Sold out' : 'Add to cart'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Truck,
                title: 'Fast dispatch',
                description: 'Most in-stock orders leave the studio within 48 hours.',
              },
              {
                icon: ShieldCheck,
                title: 'Gift-ready packing',
                description: 'Thoughtful wrapping and boutique presentation come standard.',
              },
              {
                icon: Sparkles,
                title: 'Artisan support',
                description: 'Custom requests are reviewed directly by the maker when possible.',
              },
            ].map((item) => (
              <div key={item.title} className="soft-card p-5">
                <item.icon className="h-5 w-5 text-[var(--brand-deep)]" />
                <h2 className="mt-4 text-2xl text-stone-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>

          <OrderSummary
            items={summaryItem}
            subtotal={product.price * quantity}
            shippingFee={previewShippingFee}
            title="Preview total"
            note="You can still update quantity, delivery method, and payment preferences during checkout."
          />
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="mt-16">
          <div className="mb-6 space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Related products</p>
            <h2 className="text-4xl text-stone-900">More from the same craft.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      {recentlyViewedProducts.length > 0 ? (
        <section className="mt-16">
          <div className="mb-6 space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Recently viewed</p>
            <h2 className="text-4xl text-stone-900">Keep comparing with confidence.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {recentlyViewedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </section>
  );
};

export default ProductDetailPage;
