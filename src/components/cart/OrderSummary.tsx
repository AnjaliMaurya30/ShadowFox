import type { ReactNode } from 'react';
import type { CartLine, Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import ProductImage from '../ui/ProductImage';

export type DetailedCartLine = {
  item: CartLine;
  product: Product;
};

type OrderSummaryProps = {
  items: DetailedCartLine[];
  subtotal: number;
  shippingFee: number;
  discount?: number;
  title?: string;
  note?: string;
  sticky?: boolean;
  footer?: ReactNode;
};

const OrderSummary = ({
  items,
  subtotal,
  shippingFee,
  discount = 0,
  title = 'Order summary',
  note,
  sticky = false,
  footer,
}: OrderSummaryProps) => {
  const total = Math.max(0, subtotal + shippingFee - discount);

  return (
    <aside className={`${sticky ? 'lg:sticky lg:top-28' : ''}`}>
      <div className="soft-card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-stone-900">{title}</h2>
          <p className="text-sm text-stone-500">{items.length} items</p>
        </div>

        <div className="mt-5 space-y-4">
          {items.map(({ item, product }) => (
            <div key={`${item.productId}-${item.customizationText}`} className="flex items-center gap-3">
              <ProductImage
                src={product.images[0]}
                alt={product.title}
                productTitle={product.title}
                productCategory={product.category}
                className="h-14 w-14 rounded-[18px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-stone-900">{product.title}</p>
                <p className="text-xs text-stone-500">{`Qty ${item.quantity}${item.customizationText ? ` | ${item.customizationText}` : ''}`}</p>
              </div>
              <p className="text-sm font-semibold text-stone-700">
                {formatCurrency(product.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="section-divider my-5" />

        <div className="space-y-3 text-sm text-stone-600">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-stone-900">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span className="font-semibold text-stone-900">
              {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}
            </span>
          </div>
          {discount > 0 ? (
            <div className="flex items-center justify-between">
              <span>Discount</span>
              <span className="font-semibold text-emerald-600">-{formatCurrency(discount)}</span>
            </div>
          ) : null}
        </div>

        <div className="section-divider my-5" />

        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-stone-400">Estimated total</p>
          <p className="font-display text-3xl text-stone-900">{formatCurrency(total)}</p>
        </div>

        {note ? <p className="mt-3 text-sm leading-7 text-stone-500">{note}</p> : null}
        {footer ? <div className="mt-6">{footer}</div> : null}
      </div>
    </aside>
  );
};

export default OrderSummary;
