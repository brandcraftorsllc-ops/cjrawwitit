import { ANNOUNCEMENT } from '../data/site.js';

/** Endless marquee: two identical halves, shifted by exactly one half. */
export default function AnnouncementBar() {
  return (
    <div className="relative z-40 overflow-hidden bg-hazard text-raw">
      <div className="rw-marquee py-2">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0" aria-hidden={half === 1}>
            {[0, 1, 2].map((copy) => (
              <span
                key={copy}
                className="whitespace-nowrap font-heading text-[13px] uppercase tracking-[0.18em] sm:text-sm"
              >
                {ANNOUNCEMENT}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
