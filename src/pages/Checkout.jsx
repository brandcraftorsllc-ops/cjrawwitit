import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Img from '../components/Img.jsx';
import { ArrowLeft, Check, Lock } from '../components/icons.jsx';
import { EXPRESS_SHIPPING, FREE_SHIPPING_OVER, STANDARD_SHIPPING } from '../data/site.js';
import { useCart } from '../hooks/useCart.jsx';
import { cx, formatPrice } from '../utils/format.js';

const ORDER_COUNT_KEY = 'rawwitit-order-count';
const headingClass = 'font-heading text-sm uppercase tracking-[0.18em]';
const shippingLabel = (cost) => (cost === 0 ? 'FREE' : formatPrice(cost));

/** Demo order numbers count up per browser: RW-0001, RW-0002… */
function nextOrderNumber() {
  try {
    const count = Number(window.localStorage.getItem(ORDER_COUNT_KEY) || 0) + 1;
    window.localStorage.setItem(ORDER_COUNT_KEY, String(count));
    return `RW-${String(count).padStart(4, '0')}`;
  } catch {
    return 'RW-0001';
  }
}

function Field({ label, id, className, ...input }) {
  return (
    <label htmlFor={id} className={cx('block', className)}>
      <span className="mb-1 block font-heading text-[11px] uppercase tracking-[0.16em] text-raw/55">{label}</span>
      <input id={id} className="field" {...input} />
    </label>
  );
}

function ShippingMethods({ options, selected, onSelect }) {
  return (
    <section>
      <h2 className={headingClass}>Shipping method</h2>
      <div className="mt-3 space-y-2">
        {options.map((option) => (
          <label
            key={option.id}
            className={cx(
              'flex min-h-[56px] cursor-pointer items-center justify-between gap-3 border-2 px-4 py-3 transition-colors',
              selected === option.id ? 'border-raw bg-bone' : 'border-raw/25 hover:border-raw/60',
            )}
          >
            <span className="flex items-center gap-3">
              <input
                type="radio"
                name="shipping"
                value={option.id}
                checked={selected === option.id}
                onChange={() => onSelect(option.id)}
                className="h-4 w-4 accent-[#0D0D0D]"
              />
              <span>
                <span className="block font-heading text-sm uppercase tracking-[0.08em]">{option.label}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-raw/50">{option.eta}</span>
              </span>
            </span>
            <span className="font-mono text-sm">{shippingLabel(option.cost)}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function Payment() {
  const [note, setNote] = useState('');
  const walletClass =
    'flex h-12 items-center justify-center gap-2 border-2 border-raw font-heading text-xs uppercase tracking-[0.12em]';
  const explain = (wallet) => setNote(`${wallet} isn't connected in this demo — use the card fields.`);
  return (
    <section>
      <h2 className={headingClass}>Payment</h2>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={() => explain('Apple Pay')} className={`${walletClass} bg-raw text-bone`}>
          Apple Pay
        </button>
        <button type="button" onClick={() => explain('Cash App Pay')} className={`${walletClass} bg-[#00D632] text-raw`}>
          Cash App Pay
        </button>
      </div>
      {note && (
        <p role="status" className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-raw/60">
          {note}
        </p>
      )}
      <div className="mt-3 border-2 border-raw bg-bone p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Card number" id="card" inputMode="numeric" placeholder="4242 4242 4242 4242" className="sm:col-span-2" />
          <Field label="Expiry" id="exp" placeholder="MM / YY" inputMode="numeric" />
          <Field label="CVC" id="cvc" placeholder="123" inputMode="numeric" />
          <Field label="Name on card" id="cardname" className="sm:col-span-2" />
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-raw/45">
          Card fields are a visual demo. Nothing is processed or stored.
        </p>
      </div>
    </section>
  );
}

function OrderSummary({ items, subtotal, shipping, total, submitting }) {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="border-2 border-raw bg-bone p-5">
        <h2 className={headingClass}>Order summary</h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-concrete">
                <Img name={item.image} alt={item.name} className="h-full w-full" sizes="56px" />
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center bg-raw font-mono text-[10px] text-bone">
                  {item.qty}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-heading text-[11px] uppercase leading-tight tracking-wide">{item.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-raw/50">Size {item.size}</p>
              </div>
              <p className="font-mono text-xs">{formatPrice(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t-2 border-raw/15 pt-4 font-mono text-xs">
          <div className="flex justify-between">
            <dt className="uppercase tracking-[0.14em] text-raw/55">Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="uppercase tracking-[0.14em] text-raw/55">Shipping</dt>
            <dd>{shippingLabel(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t-2 border-raw/15 pt-2 text-base">
            <dt className="font-heading uppercase tracking-[0.12em]">Total</dt>
            <dd className="font-bold">{formatPrice(total)}</dd>
          </div>
        </dl>
        <button type="submit" disabled={submitting} className="btn-hard mt-5 w-full">
          <Check className="h-4 w-4" strokeWidth={3} />
          Place order · {formatPrice(total)}
        </button>
        <p className="mt-3 font-body text-[11px] leading-relaxed text-raw/50">
          This is a demo store for showing the client. No payment is taken and no order is sent anywhere.
        </p>
      </div>
    </aside>
  );
}

function EmptyBag() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 bg-concrete px-6 text-center text-raw">
      <h1 className="headline text-4xl sm:text-6xl">Your bag is empty</h1>
      <p className="max-w-sm font-body text-sm text-raw/60">
        Nothing to check out yet. Go grab something from the drop.
      </p>
      <Link to="/" className="btn-hard">
        Shop the drop
      </Link>
    </div>
  );
}

export default function Checkout() {
  const { items, subtotal, clear, ready } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState('standard');
  const [submitting, setSubmitting] = useState(false);

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-concrete">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-raw/50">Loading your bag…</p>
      </div>
    );
  }
  if (items.length === 0) return <EmptyBag />;

  const options = [
    {
      id: 'standard',
      label: 'Standard',
      eta: '3–5 business days',
      cost: subtotal >= FREE_SHIPPING_OVER ? 0 : STANDARD_SHIPPING,
    },
    { id: 'express', label: 'Express', eta: '1–2 business days', cost: EXPRESS_SHIPPING },
  ];
  const shipping = options.find((option) => option.id === method).cost;

  // Same demo flow as the reference: nothing is charged, stored or sent.
  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const order = nextOrderNumber();
    clear();
    navigate(`/order-confirmed?order=${order}`);
  };

  return (
    <div className="bg-concrete text-raw">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-raw/55 hover:text-raw"
        >
          <ArrowLeft className="h-4 w-4" /> Keep shopping
        </Link>
        <h1 className="mt-5 headline text-[clamp(2.2rem,7vw,4.5rem)]">Checkout</h1>
        <p className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-raw/50">
          <Lock className="h-3.5 w-3.5" /> Demo checkout — no card is charged
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-8">
            <section>
              <h2 className={headingClass}>Contact</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Field label="Email" id="email" type="email" required autoComplete="email" placeholder="you@email.com" className="sm:col-span-2" />
                <Field label="Phone (optional)" id="phone" type="tel" autoComplete="tel" placeholder="(737) 000-0000" className="sm:col-span-2" />
              </div>
            </section>
            <section>
              <h2 className={headingClass}>Shipping address</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Field label="First name" id="first" required autoComplete="given-name" />
                <Field label="Last name" id="last" required autoComplete="family-name" />
                <Field label="Address" id="address" required autoComplete="address-line1" className="sm:col-span-2" />
                <Field label="Apt, suite (optional)" id="apt" autoComplete="address-line2" className="sm:col-span-2" />
                <Field label="City" id="city" required autoComplete="address-level2" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="State" id="state" required autoComplete="address-level1" defaultValue="TX" />
                  <Field label="ZIP" id="zip" required autoComplete="postal-code" inputMode="numeric" />
                </div>
              </div>
            </section>
            <ShippingMethods options={options} selected={method} onSelect={setMethod} />
            <Payment />
          </div>
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shipping={shipping}
            total={subtotal + shipping}
            submitting={submitting}
          />
        </form>
      </div>
    </div>
  );
}
