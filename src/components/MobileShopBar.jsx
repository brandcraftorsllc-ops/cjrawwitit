import { useJumpTo } from '../hooks/useJumpTo.js';

/** Fixed call to action on phones and tablets, plus the space it covers. */
export default function MobileShopBar() {
  const jumpTo = useJumpTo();
  return (
    <>
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-raw bg-hazard px-3 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 lg:hidden">
        <button
          type="button"
          onClick={() => jumpTo('shop')}
          className="flex h-12 w-full items-center justify-center font-heading text-base uppercase tracking-[0.14em] text-raw"
        >
          Shop the drop
        </button>
      </div>
    </>
  );
}
