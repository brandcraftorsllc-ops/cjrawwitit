import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { Instagram } from '../components/icons.jsx';
import { COMMUNITY } from '../data/content.js';
import { INSTAGRAM_URL } from '../data/site.js';

export default function Community() {
  return (
    <section className="grain relative bg-raw py-16 sm:py-24">
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <TapeLabel rotate={2}>Worn by the community</TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2rem,5.5vw,4rem)] text-bone">Tag @rawwitit to get featured</h2>
          </div>
          <p className="marker -rotate-2 text-base text-tape sm:text-xl">your city, your fit</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {COMMUNITY.map((photo, index) => (
            <a
              key={photo.image}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-[18px] border-2 border-bone/10"
              aria-label={`Community photo ${index + 1} on Instagram`}
            >
              <Img
                name={photo.image}
                alt={photo.alt}
                sizes="(min-width: 640px) 33vw, 50vw"
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-raw/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Instagram className="h-8 w-8 text-bone" />
              </div>
            </a>
          ))}
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/40">
          Placeholder imagery — real customer photos land with the client&apos;s own community shots.
        </p>
      </div>
    </section>
  );
}
