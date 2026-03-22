import type { FormEvent } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/ui/EmptyState';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import { formatCurrency } from '../utils/formatters';
import { getShippingFee, resolveCoupon } from '../utils/order';

const CartPage = () => {
  const {
    items,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    setAppliedCoupon,
    clearCoupon,
  } = useCart();
  const { products } = useProducts();
  const [couponInput, setCouponInput] = useState(appliedCoupon);
  const [couponMessage, setCouponMessage] = useState('');

  useEffect(() => {
    setCouponInput(appliedCoupon);
  }, [appliedCoupon]);

  const detailedItems = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);

      if (!product) {
        return null;
      }

      return {
        item,
        product,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  if (detailedItems.length === 0) {
    return (
      <section className="container-shell">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="The cart experience is ready, but there are no products inside yet. Add a few handmade pieces to test quantity updates, coupon UI, and checkout flow."
          action={
            <Link to="/shop" className="button-primary">
              Continue shopping
            </Link>
          }
        />
      </section>
    );
  }

  const subtotal = detailedItems.reduce(
    (total, entry) => total + entry.product.price * entry.item.quantity,
    0,
  );
  const shippingFee = getShippingFee(subtotal, 'standard');
  const couponResult = resolveCoupon(appliedCoupon, subtotal, shippingFee);
  const discount = couponResult.valid ? couponResult.discount : 0;

  const handleCouponSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextCoupon = resolveCoupon(couponInput, subtotal, shippingFee);

    if (nextCoupon.valid) {
      setAppliedCoupon(nextCoupon.code);
      setCouponMessage(nextCoupon.label);
      return;
    }

    clearCoupon();
    setCouponMessage('Code not recognized. Try HAVEN10 or FREESHIP.');
  };

  return (
    <section className="container-shell">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Cart</p>
          <h1 className="text-5xl text-stone-900 sm:text-6xl">Review your artisan order.</h1>
          <p className="max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
            Quantity updates, removal, shipping preview, and coupon UI are all handled here before
            the shopper moves into checkout.
          </p>
        </div>
        <Link to="/shop" className="button-secondary">
          Continue shopping
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          {detailedItems.map(({ item, product }) => (
            <CartItem
              key={`${item.productId}-${item.customizationText}`}
              item={item}
              product={product}
              onUpdateQuantity={(quantity) => updateQuantity(item.productId, item.customizationText, quantity)}
              onRemove={() => removeFromCart(item.productId, item.customizationText)}
            />
          ))}

          <form onSubmit={handleCouponSubmit} className="soft-card p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <label htmlFor="coupon-code" className="mb-2 block text-sm font-semibold text-stone-700">
                  Coupon code
                </label>
                <input
                  id="coupon-code"
                  type="text"
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value.toUpperCase())}
                  placeholder="HAVEN10 or FREESHIP"
                  className="field-input"
                />
              </div>
              <button type="submit" className="button-primary sm:mt-7">
                Apply code
              </button>
            </div>
            {couponMessage ? (
              <p className={`mt-3 text-sm ${couponResult.valid ? 'text-emerald-600' : 'text-rose-500'}`}>
                {couponMessage}
              </p>
            ) : null}
          </form>
        </div>

        <OrderSummary
          items={detailedItems}
          subtotal={subtotal}
          shippingFee={shippingFee}
          discount={discount}
          sticky
          note={`Estimated total today: ${formatCurrency(subtotal + shippingFee - discount)} before any payment processing.`}
          footer={
            <div className="space-y-3">
              <Link to="/checkout" className="button-primary w-full">
                Proceed to checkout
              </Link>
              <Link to="/shop" className="button-secondary w-full">
                Continue shopping
              </Link>
            </div>
          }
        />
      </div>
    </section>
  );
};

export default CartPage;
