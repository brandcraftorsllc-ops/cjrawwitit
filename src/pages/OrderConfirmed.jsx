import { Link } from 'react-router';
import TapeLabel from '../components/TapeLabel.jsx';
import { Check } from '../components/icons.jsx';
import { useHydratedSearchParam } from '../hooks/useHydratedSearchParam.js';

export default function OrderConfirmed() {
  const order = useHydratedSearchParam('order') || 'RW-0001';
  return (
    <div className="grain relative flex min-h-[80svh] items-center bg-raw">
      <div className="relative z-10 mx-auto w-full max-w-[900px] px-4 py-16 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-hazard bg-hazard text-raw">
          <Check className="h-8 w-8" strokeWidth={3} />
        </div>
        <div className="mt-6 flex justify-center">
          <TapeLabel rotate={-2}>Drop 001</TapeLabel>
        </div>
        <h1 className="mt-5 headline text-[clamp(2.4rem,8vw,5.5rem)] text-bone">You&apos;re raw with it.</h1>
        <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-hazard">Order #{order} confirmed.</p>
        <div className="mx-auto mt-8 max-w-md border-2 border-bone/20 p-5 text-left">
          <dl className="space-y-3 font-mono text-xs uppercase tracking-[0.14em]">
            <div className="flex justify-between gap-4">
              <dt className="text-bone/45">Order</dt>
              <dd className="text-bone">{order}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-bone/45">Ships from</dt>
              <dd className="text-bone">Austin, TX</dd>
            </div>
          </dl>
        </div>
        <p className="mx-auto mt-6 max-w-md font-body text-sm leading-relaxed text-bone/60">
          This is a demo confirmation — no payment was taken and nothing ships. On the live store you&apos;d get this
          same screen with a real order number and tracking by email.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-hard">
            Back to the drop
          </Link>
          <Link to="/lookbook" className="btn-line">
            See the lookbook
          </Link>
        </div>
      </div>
    </div>
  );
}
