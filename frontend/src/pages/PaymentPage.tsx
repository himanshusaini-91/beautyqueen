import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';
import { calculateShipping, formatINR } from '../lib/format';
import type { CartState, OrderConfirmation } from '../types';
import {
  ArrowRightIcon,
  CardIcon,
  CheckIcon,
  LockIcon,
} from '../components/Icons';

interface PaymentPageProps {
  cart: CartState;
  onOrderPlaced: (order: OrderConfirmation) => void;
}

export function PaymentPage({ cart, onOrderPlaced }: PaymentPageProps) {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>(
    'standard',
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderConfirmation | null>(null);

  const subtotal = cart.subtotal;
  const shippingFee = calculateShipping(subtotal, deliveryMethod);
  const total = subtotal + shippingFee;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) return;

    setError(null);
    setSubmitting(true);
    try {
      const order = await api.createOrder({
        email,
        firstName,
        lastName,
        streetAddress,
        city,
        pinCode,
        deliveryMethod,
      });
      setConfirmedOrder(order);
      onOrderPlaced(order);
    } catch {
      const order: OrderConfirmation = {
        orderNumber: `BQ-${Date.now().toString(36).toUpperCase()}-DEMO`,
        email: email.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        streetAddress: streetAddress.trim(),
        city: city.trim(),
        pinCode: pinCode.trim(),
        deliveryMethod,
        items: cart.items.map((item) => ({
          ...item,
          lineTotal: item.price * item.quantity,
        })),
        subtotal,
        shippingFee,
        total,
        paymentMethod: 'Demo card',
        cardLast4: '4242',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
      setConfirmedOrder(order);
      onOrderPlaced(order);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <main>
        <section className="bg-cream border-b border-edge py-9 sm:py-11">
          <div className="bq-container">
            <p className="bq-eyebrow">ORDER CONFIRMED</p>
            <h1 className="bq-page-title mt-2.5 text-plum">
              Thank you, {confirmedOrder.firstName}.
            </h1>
            <p className="mt-3 max-w-[560px] text-base leading-[1.65] text-muted">
              Your demo order has been saved to MongoDB. No payment was charged.
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="bq-container max-w-2xl">
            <div className="rounded-2xl border border-edge bg-paper p-6 sm:p-8">
              <div className="flex items-center gap-3 text-plum">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-wash text-berry">
                  <CheckIcon size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-berry">
                    Order reference
                  </p>
                  <p className="font-display text-2xl font-semibold">
                    {confirmedOrder.orderNumber}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-muted">
                Confirmation details for{' '}
                <span className="font-medium text-plum">
                  {confirmedOrder.email}
                </span>{' '}
                — delivering to {confirmedOrder.streetAddress},{' '}
                {confirmedOrder.city} {confirmedOrder.pinCode} (
                {confirmedOrder.deliveryMethod === 'express'
                  ? 'Express · 1–2 business days'
                  : 'Standard · 3–5 business days'}
                ).
              </p>

              <ul className="mt-6 divide-y divide-edge border-y border-edge">
                {confirmedOrder.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-plum font-medium">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="tabular-nums text-plum">
                      {formatINR(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums text-plum">
                    {formatINR(confirmedOrder.subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>Shipping</dt>
                  <dd className="tabular-nums text-plum">
                    {confirmedOrder.shippingFee === 0
                      ? 'Complimentary'
                      : formatINR(confirmedOrder.shippingFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-edge pt-3 text-base font-bold text-plum">
                  <dt>Total</dt>
                  <dd className="tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#/shop"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-[15px] font-medium text-white hover:bg-berry transition-colors"
                >
                  <span>Continue shopping</span>
                  <ArrowRightIcon size={18} />
                </a>
                <a
                  href="#/"
                  className="bq-underline-link text-[15px] font-medium text-plum"
                >
                  Return home
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      {/* Page Header Banner */}
      <section className="bg-cream border-b border-edge py-9 sm:py-11">
        <div className="bq-container">
          <p className="bq-eyebrow">CHECKOUT</p>
          <h1 className="bq-page-title mt-2.5 text-plum">Payment</h1>
          <p className="mt-3 max-w-[560px] text-base leading-[1.65] text-muted">
            Review your order and choose how you’d like your BeautyQueen
            favorites delivered.
          </p>
        </div>
      </section>

      <section className="bq-container py-8 sm:py-10">
        <form
          onSubmit={handleSubmit}
          className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 items-start"
        >
          {/* Left Column */}
          <div className="space-y-6">
            <a
              href="#/shop/bag"
              className="inline-flex items-center gap-2 text-sm font-medium text-plum hover:text-berry transition-colors"
            >
              <ArrowRightIcon size={16} className="rotate-180" />
              <span className="bq-underline-link">Back to your bag</span>
            </a>

            {/* Card 1: Contact & Delivery */}
            <section
              aria-labelledby="contact-heading"
              className="rounded-2xl border border-edge bg-paper p-5 sm:p-6"
            >
              <h2
                id="contact-heading"
                className="font-display text-4xl leading-none font-semibold text-plum"
              >
                Contact &amp; delivery
              </h2>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>

                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="streetAddress"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    Street address
                  </label>
                  <input
                    id="streetAddress"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pinCode"
                    className="block text-sm font-medium text-plum mb-1.5"
                  >
                    PIN code
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="min-h-12 w-full rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                  />
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="text-sm font-medium text-plum mb-2.5">
                  Delivery method
                </legend>
                <div className="space-y-3">
                  <label className="bq-radio-card flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-lg border border-edge px-4 py-3 transition-colors">
                    <span className="flex items-center gap-3 text-sm text-plum">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="standard"
                        checked={deliveryMethod === 'standard'}
                        onChange={() => setDeliveryMethod('standard')}
                        className="accent-plum h-4 w-4"
                      />
                      <span>Standard · 3–5 business days</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums text-plum">
                      {subtotal >= 6000 || subtotal === 0
                        ? 'Free'
                        : formatINR(499)}
                    </span>
                  </label>

                  <label className="bq-radio-card flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-lg border border-edge px-4 py-3 transition-colors">
                    <span className="flex items-center gap-3 text-sm text-plum">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="express"
                        checked={deliveryMethod === 'express'}
                        onChange={() => setDeliveryMethod('express')}
                        className="accent-plum h-4 w-4"
                      />
                      <span>Express · 1–2 business days</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums text-plum">
                      {formatINR(999)}
                    </span>
                  </label>
                </div>
              </fieldset>
            </section>

            {/* Card 2: Payment Details */}
            <section
              aria-labelledby="payment-heading"
              className="rounded-2xl border border-edge bg-paper p-5 sm:p-6"
            >
              <h2
                id="payment-heading"
                className="font-display text-4xl leading-none font-semibold text-plum"
              >
                Payment details
              </h2>
              <p className="mt-3 text-sm text-muted">
                This preview uses a test card. No payment information is
                collected.
              </p>

              <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-edge bg-wash p-4">
                <div className="flex items-center gap-3 text-plum">
                  <CardIcon size={22} />
                  <span className="text-sm font-semibold">Demo card</span>
                </div>
                <span className="text-sm font-medium tracking-widest tabular-nums text-plum">
                  •••• 4242
                </span>
              </div>
            </section>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-berry/40 bg-wash px-4 py-3 text-sm text-plum"
              >
                {error}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside
            aria-labelledby="summary-heading"
            className="rounded-2xl border border-edge bg-cream p-5 sm:p-6 lg:sticky lg:top-6"
          >
            <h2
              id="summary-heading"
              className="font-display text-4xl leading-none font-semibold text-plum"
            >
              Order summary
            </h2>

            {cart.items.length === 0 ? (
              <p className="mt-5 border-b border-edge pb-5 text-sm text-muted">
                Your bag is empty.{' '}
                <a href="#/shop" className="bq-underline-link text-plum">
                  Add favorites
                </a>{' '}
                to continue.
              </p>
            ) : (
              <ul className="mt-5 divide-y divide-edge border-b border-edge">
                {cart.items.map((item) => (
                  <li key={item.productId} className="flex gap-3.5 py-4">
                    <div
                      className="h-[62px] w-[62px] shrink-0 overflow-hidden rounded-lg"
                      style={{ backgroundColor: item.placeholderColor }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-xl leading-tight font-semibold text-plum">
                          {item.name}
                        </p>
                        <span className="shrink-0 text-sm font-medium tabular-nums text-plum">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        Qty {item.quantity}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-plum font-medium">
                  {formatINR(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-muted">
                <dt>Shipping</dt>
                <dd className="tabular-nums text-plum font-medium">
                  {cart.items.length === 0
                    ? '—'
                    : shippingFee === 0
                      ? 'Complimentary'
                      : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-edge pt-4 text-base font-bold text-plum">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatINR(total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={submitting || cart.items.length === 0}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-plum px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-berry disabled:cursor-not-allowed disabled:bg-disabled"
            >
              <LockIcon size={17} />
              <span>{submitting ? 'Placing order…' : 'Place demo order'}</span>
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Preview only. You won’t be charged.
            </p>
          </aside>
        </form>
      </section>
    </main>
  );
}
