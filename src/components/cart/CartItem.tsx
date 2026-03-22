import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartLine, Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import QuantitySelector from '../product/QuantitySelector';
import ProductImage from '../ui/ProductImage';

type CartItemProps = {
  item: CartLine;
  product: Product;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
};

const CartItem = ({ item, product, onUpdateQuantity, onRemove }: CartItemProps) => (
  <article className="soft-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
    <Link to={`/shop/${product.id}`} className="overflow-hidden rounded-[22px] sm:w-32">
      <ProductImage
        src={product.images[0]}
        alt={product.title}
        productTitle={product.title}
        productCategory={product.category}
        className="aspect-[1/1] w-full object-cover"
      />
    </Link>

    <div className="flex flex-1 flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.22em] text-stone-400">{product.category}</p>
          <Link to={`/shop/${product.id}`}>
            <h3 className="text-2xl text-stone-900">{product.title}</h3>
          </Link>
          <p className="text-sm text-stone-500">{product.shortDescription}</p>
          {item.customizationText ? (
            <p className="text-sm text-[var(--brand-deep)]">Customization: {item.customizationText}</p>
          ) : null}
        </div>
        <div className="text-left sm:text-right">
          <p className="font-display text-2xl text-stone-900">{formatCurrency(product.price)}</p>
          <p className="text-sm text-stone-400">per piece</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <QuantitySelector value={item.quantity} onChange={onUpdateQuantity} max={12} />
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-rose-500"
        >
          <Trash2 className="h-4 w-4" />
          Remove
        </button>
      </div>
    </div>
  </article>
);

export default CartItem;
