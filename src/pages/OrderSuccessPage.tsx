import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/ui/EmptyState';
import { useProducts } from '../context/ProductsContext';
import type { PlacedOrder } from '../types';
import { formatShortDate } from '../utils/formatters';

const OrderSuccessPage = () => {
  const { products } = useProducts();
  const storedOrder =
    typeof window !== 'undefined' ? window.localStorage.getItem('hh-last-order') : null;
  const order = storedOrder ? (JSON.parse(storedOrder) as PlacedOrder) : null;

  if (!order) {
    return (
      <section className="container-shell">
        <EmptyState
          icon={CheckCircle2}
          title="No recent order found"
          description="Place an order from checkout to view the success state and confirmation summary."
          action={
            <Link to="/shop" className="button-primary">
              Continue shopping
            </Link>
          }
        />
      </section>
    );
  }

  const detailedItems = order.items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <section className="container-shell">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div className="card-surface p-6 sm:p-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-[rgba(56,161,105,0.12)] text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.28em] text-stone-400">Order placed</p>
            <h1 className="mt-3 text-5xl text-stone-900 sm:text-6xl">Your handmade order is confirmed.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              The final step is designed to reassure the shopper immediately with a clear order
              number, delivery summary, and an easy path back into the catalog.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Order number</p>
                <p className="mt-3 text-lg font-semibold text-stone-900">{order.orderNumber}</p>
              </div>
              <div className="rounded-[24px] bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Placed on</p>
                <p className="mt-3 text-lg font-semibold text-stone-900">
                  {formatShortDate(order.createdAt)}
                </p>
              </div>
              <div className="rounded-[24px] bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Delivery option</p>
                <p className="mt-3 text-lg font-semibold capitalize text-stone-900">
                  {order.preferences.deliveryOption.replace('-', ' ')}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[28px] bg-white/80 p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Shipping summary</p>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                {order.shipping.fullName}
                <br />
                {order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zip}
                <br />
                {order.shipping.email} • {order.shipping.phone}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/shop" className="button-primary">
                Continue shopping
              </Link>
              <Link to="/about" className="button-secondary">
                Meet the artisans
              </Link>
            </div>
          </div>
        </div>

        <OrderSummary
          items={detailedItems}
          subtotal={order.subtotal}
          shippingFee={order.shippingFee}
          discount={order.discount}
          title="Order summary"
          sticky
        />
      </div>
    </section>
  );
};

export default OrderSuccessPage;
