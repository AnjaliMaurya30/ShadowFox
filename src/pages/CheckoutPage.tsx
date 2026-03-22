import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OrderSummary from '../components/cart/OrderSummary';
import CheckoutSteps from '../components/checkout/CheckoutSteps';
import EmptyState from '../components/ui/EmptyState';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import type { CheckoutPreferences, CheckoutShipping, PlacedOrder } from '../types';
import {
  createOrderNumber,
  deliveryOptions,
  getShippingFee,
  paymentOptions,
  resolveCoupon,
} from '../utils/order';

type ShippingErrors = Partial<Record<keyof CheckoutShipping, string>>;

const initialShipping: CheckoutShipping = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
};

const initialPreferences: CheckoutPreferences = {
  deliveryOption: 'standard',
  paymentMethod: 'card',
};

const validateShipping = (values: CheckoutShipping): ShippingErrors => {
  const errors: ShippingErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  const digitsOnlyPhone = values.phone.replace(/\D/g, '');
  if (!digitsOnlyPhone) {
    errors.phone = 'Phone number is required.';
  } else if (digitsOnlyPhone.length < 10) {
    errors.phone = 'Enter a valid phone number.';
  }

  if (!values.address.trim()) {
    errors.address = 'Address is required.';
  }

  if (!values.city.trim()) {
    errors.city = 'City is required.';
  }

  if (!values.state.trim()) {
    errors.state = 'State is required.';
  }

  if (!values.zip.trim()) {
    errors.zip = 'ZIP code is required.';
  } else if (!/^[A-Za-z0-9 -]{4,10}$/.test(values.zip.trim())) {
    errors.zip = 'Enter a valid ZIP code.';
  }

  return errors;
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, appliedCoupon, clearCart, clearCoupon } = useCart();
  const { products } = useProducts();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState<CheckoutShipping>(initialShipping);
  const [preferences, setPreferences] = useState<CheckoutPreferences>(initialPreferences);
  const [errors, setErrors] = useState<ShippingErrors>({});

  const detailedItems = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);

      if (!product) {
        return null;
      }

      return { item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  if (detailedItems.length === 0) {
    return (
      <section className="container-shell">
        <EmptyState
          icon={ShoppingBag}
          title="Checkout needs products in the cart"
          description="Add a few items first to test the three-step checkout flow, validation, and sticky order summary."
          action={
            <Link to="/shop" className="button-primary">
              Go to shop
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
  const shippingFee = getShippingFee(subtotal, preferences.deliveryOption);
  const couponResult = resolveCoupon(appliedCoupon, subtotal, shippingFee);
  const discount = couponResult.valid ? couponResult.discount : 0;

  const handleFieldChange = <K extends keyof CheckoutShipping>(key: K, value: CheckoutShipping[K]) => {
    setShipping((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleContinue = () => {
    if (step === 1) {
      const nextErrors = validateShipping(shipping);
      setErrors(nextErrors);

      if (Object.keys(nextErrors).length > 0) {
        return;
      }
    }

    setStep((current) => Math.min(3, current + 1));
  };

  const handlePlaceOrder = () => {
    const order: PlacedOrder = {
      orderNumber: createOrderNumber(),
      createdAt: new Date().toISOString(),
      items,
      shipping,
      preferences,
      subtotal,
      shippingFee,
      discount,
      total: subtotal + shippingFee - discount,
    };

    window.localStorage.setItem('hh-last-order', JSON.stringify(order));
    clearCart();
    clearCoupon();
    navigate('/order-success');
  };

  return (
    <section className="container-shell">
      <div className="mb-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Checkout</p>
        <h1 className="text-5xl text-stone-900 sm:text-6xl">A calmer path to placing the order.</h1>
        <p className="max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
          The checkout flow breaks information into clear steps, validates the essentials, and keeps
          the order summary visible without crowding the form.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <CheckoutSteps activeStep={step} />

          {step === 1 ? (
            <div className="soft-card p-6 sm:p-8">
              <h2 className="text-3xl text-stone-900">Shipping details</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { key: 'fullName', label: 'Full name', type: 'text' },
                  { key: 'email', label: 'Email', type: 'email' },
                  { key: 'phone', label: 'Phone', type: 'tel' },
                  { key: 'address', label: 'Address', type: 'text', full: true },
                  { key: 'city', label: 'City', type: 'text' },
                  { key: 'state', label: 'State', type: 'text' },
                  { key: 'zip', label: 'ZIP', type: 'text' },
                ].map((field) => {
                  const value = shipping[field.key as keyof CheckoutShipping];
                  const error = errors[field.key as keyof CheckoutShipping];

                  return (
                    <label
                      key={field.key}
                      className={`${field.full ? 'sm:col-span-2' : ''} text-sm font-medium text-stone-700`}
                    >
                      <span className="mb-2 block">{field.label}</span>
                      <input
                        type={field.type}
                        value={value}
                        onChange={(event) =>
                          handleFieldChange(
                            field.key as keyof CheckoutShipping,
                            event.target.value as CheckoutShipping[keyof CheckoutShipping],
                          )
                        }
                        className="field-input"
                        aria-invalid={Boolean(error)}
                      />
                      {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
                    </label>
                  );
                })}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-5">
              <div className="soft-card p-6 sm:p-8">
                <h2 className="text-3xl text-stone-900">Delivery option</h2>
                <div className="mt-6 grid gap-3">
                  {deliveryOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`rounded-[24px] border p-4 transition ${
                        preferences.deliveryOption === option.value
                          ? 'border-[rgba(176,108,93,0.28)] bg-[rgba(176,108,93,0.08)]'
                          : 'border-[rgba(125,75,66,0.12)] bg-white/85'
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery-option"
                        value={option.value}
                        checked={preferences.deliveryOption === option.value}
                        onChange={(event) =>
                          setPreferences((current) => ({
                            ...current,
                            deliveryOption: event.target.value as CheckoutPreferences['deliveryOption'],
                          }))
                        }
                        className="sr-only"
                      />
                      <p className="text-base font-semibold text-stone-900">{option.label}</p>
                      <p className="mt-1 text-sm leading-7 text-stone-600">{option.description}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="soft-card p-6 sm:p-8">
                <h2 className="text-3xl text-stone-900">Payment method</h2>
                <div className="mt-6 grid gap-3">
                  {paymentOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`rounded-[24px] border p-4 transition ${
                        preferences.paymentMethod === option.value
                          ? 'border-[rgba(176,108,93,0.28)] bg-[rgba(176,108,93,0.08)]'
                          : 'border-[rgba(125,75,66,0.12)] bg-white/85'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment-method"
                        value={option.value}
                        checked={preferences.paymentMethod === option.value}
                        onChange={(event) =>
                          setPreferences((current) => ({
                            ...current,
                            paymentMethod: event.target.value as CheckoutPreferences['paymentMethod'],
                          }))
                        }
                        className="sr-only"
                      />
                      <p className="text-base font-semibold text-stone-900">{option.label}</p>
                      <p className="mt-1 text-sm leading-7 text-stone-600">{option.description}</p>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-5">
              <div className="soft-card p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Review</p>
                    <h2 className="mt-2 text-3xl text-stone-900">Review order details</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-sm font-semibold text-[var(--brand-deep)]"
                  >
                    Edit shipping
                  </button>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] bg-[rgba(176,108,93,0.08)] p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Shipping to</p>
                    <p className="mt-3 text-sm leading-7 text-stone-700">
                      {shipping.fullName}
                      <br />
                      {shipping.email}
                      <br />
                      {shipping.phone}
                      <br />
                      {shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}
                    </p>
                  </div>
                  <div className="rounded-[24px] bg-[rgba(176,108,93,0.08)] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Delivery & payment</p>
                        <p className="mt-3 text-sm leading-7 text-stone-700">
                          {
                            deliveryOptions.find((option) => option.value === preferences.deliveryOption)
                              ?.label
                          }
                          <br />
                          {
                            paymentOptions.find((option) => option.value === preferences.paymentMethod)
                              ?.label
                          }
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-sm font-semibold text-[var(--brand-deep)]"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(1, current - 1))}
              className={`button-secondary ${step === 1 ? 'pointer-events-none opacity-50' : ''}`}
            >
              Back
            </button>

            {step < 3 ? (
              <button type="button" onClick={handleContinue} className="button-primary">
                Continue
              </button>
            ) : (
              <button type="button" onClick={handlePlaceOrder} className="button-primary">
                Place order
              </button>
            )}
          </div>
        </div>

        <OrderSummary
          items={detailedItems}
          subtotal={subtotal}
          shippingFee={shippingFee}
          discount={discount}
          sticky
          note={
            couponResult.valid
              ? `Coupon applied: ${couponResult.code} (${couponResult.label}).`
              : 'Taxes and payment processing are not simulated in this frontend-only flow.'
          }
        />
      </div>
    </section>
  );
};

export default CheckoutPage;
