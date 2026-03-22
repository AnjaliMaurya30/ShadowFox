import type { DeliveryOption, PaymentMethod } from '../types';
import { formatCurrency } from './formatters';

const FREE_STANDARD_SHIPPING_THRESHOLD = 10000;
const STANDARD_SHIPPING_FEE = 249;
const EXPRESS_SHIPPING_FEE = 499;

export const deliveryOptions: Array<{
  value: DeliveryOption;
  label: string;
  description: string;
}> = [
  {
    value: 'standard',
    label: 'Standard delivery',
    description: `3-5 business days. Free above ${formatCurrency(FREE_STANDARD_SHIPPING_THRESHOLD)}.`,
  },
  {
    value: 'express',
    label: 'Express delivery',
    description: `1-2 business days with priority dispatch for ${formatCurrency(EXPRESS_SHIPPING_FEE)}.`,
  },
  {
    value: 'studio-pickup',
    label: 'Studio pickup',
    description: 'Collect from the artisan studio at no cost.',
  },
];

export const paymentOptions: Array<{
  value: PaymentMethod;
  label: string;
  description: string;
}> = [
  {
    value: 'card',
    label: 'Credit or debit card',
    description: 'Pay securely with Visa, Mastercard, or AmEx.',
  },
  {
    value: 'paypal',
    label: 'PayPal',
    description: 'Use your PayPal balance or linked account.',
  },
  {
    value: 'cod',
    label: 'Cash on delivery',
    description: 'Available for local and selected domestic orders.',
  },
];

const couponLibrary = {
  HAVEN10: {
    label: '10% off artisan favorites',
    type: 'percent',
    value: 0.1,
  },
  FREESHIP: {
    label: 'Free standard shipping',
    type: 'shipping',
    value: 1,
  },
} as const;

export const getShippingFee = (subtotal: number, deliveryOption: DeliveryOption) => {
  if (deliveryOption === 'studio-pickup') {
    return 0;
  }

  if (deliveryOption === 'standard') {
    return subtotal >= FREE_STANDARD_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }

  return EXPRESS_SHIPPING_FEE;
};

export const resolveCoupon = (code: string, subtotal: number, shippingFee: number) => {
  const normalized = code.trim().toUpperCase();

  if (!normalized) {
    return {
      valid: false,
      code: '',
      discount: 0,
      label: '',
    };
  }

  const coupon = couponLibrary[normalized as keyof typeof couponLibrary];

  if (!coupon) {
    return {
      valid: false,
      code: normalized,
      discount: 0,
      label: '',
    };
  }

  const discount =
    coupon.type === 'percent' ? Number((subtotal * coupon.value).toFixed(2)) : shippingFee;

  return {
    valid: true,
    code: normalized,
    discount,
    label: coupon.label,
  };
};

export const createOrderNumber = () => {
  const stamp = new Date().toISOString().slice(2, 10).replaceAll('-', '');
  const randomSegment = Math.floor(1000 + Math.random() * 9000);
  return `CR-${stamp}-${randomSegment}`;
};
