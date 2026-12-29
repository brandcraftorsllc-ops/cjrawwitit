import { useState } from 'react';
import TapeLabel from '../components/TapeLabel.jsx';
import { parseSignup } from '../utils/signup.js';

const FAILED = "That didn't go through. Try again in a second.";
const labelClass = 'mb-1 block font-heading text-[11px] uppercase tracking-[0.18em]';

function SignupForm({ onDone }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;
    const signup = parseSignup({ email, phone });
    if (signup.error) {
      setError(signup.error);
      return;
    }
    setError('');
    setSaving(true);
    try {
      const response = await fetch('/api/drop-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signup.email, phone: signup.phone, website }),
      });
      if (!response.ok) throw new Error(`Signup failed with ${response.status}`);
      onDone();
    } catch {
      setSaving(false);
      setError(FAILED);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div>
        <label htmlFor="drop-email" className={labelClass}>
          Email
        </label>
        <input
          id="drop-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@email.com"
          className="field"
          autoComplete="email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'drop-error' : undefined}
        />
      </div>
      <div>
        <label htmlFor="drop-phone" className={labelClass}>
          Phone <span className="font-body normal-case tracking-normal">(optional)</span>
        </label>
        <input
          id="drop-phone"
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="(737) 000-0000"
          className="field"
          autoComplete="tel"
        />
      </div>
      {error && (
        <p id="drop-error" role="alert" className="font-mono text-[11px] uppercase tracking-widest text-raw">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={saving}
        className="flex h-[52px] w-full items-center justify-center border-2 border-raw bg-raw font-heading text-sm uppercase tracking-[0.14em] text-bone transition-colors hover:bg-bone hover:text-raw disabled:opacity-60"
      >
        {saving ? 'Adding you…' : 'Get on the list'}
      </button>
      <p className="font-body text-xs text-raw/70">No spam. Just drops. Unsubscribe whenever.</p>
      {/* Honeypot: people never see it, bots fill it in. */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        className="sr-only"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
    </form>
  );
}

export default function DropAlerts() {
  const [done, setDone] = useState(false);
  return (
    <section className="relative bg-hazard py-16 text-raw sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <div>
            <TapeLabel rotate={-2} variant="dark">
              Drop alerts
            </TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2.4rem,7vw,5.5rem)]">Don&apos;t miss the next drop.</h2>
            <p className="marker mt-3 -rotate-2 text-lg sm:text-2xl">no spam. just drops.</p>
          </div>
          <div className="lg:pb-2">
            {done ? (
              <div role="status" className="border-2 border-raw bg-raw p-6 text-bone">
                <p className="font-heading text-2xl uppercase tracking-wide">You&apos;re on the list.</p>
                <p className="mt-2 font-body text-sm text-bone/70">
                  We&apos;ll hit you before the next drop goes live. Raw with it.
                </p>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-4 font-mono text-[11px] uppercase tracking-widest text-bone/50 underline underline-offset-4 hover:text-bone"
                >
                  Add another email
                </button>
              </div>
            ) : (
              <SignupForm onDone={() => setDone(true)} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
