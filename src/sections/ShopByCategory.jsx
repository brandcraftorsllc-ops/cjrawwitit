import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { ArrowUpRight } from '../components/icons.jsx';
import { CATEGORIES } from '../data/products.js';
import { cx } from '../utils/format.js';

export default function ShopByCategory() {
  return (
    <section className="grain relative bg-raw py-16 sm:py-24">
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <TapeLabel rotate={2} variant="orange">
              Pick your lane
            </TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2.4rem,7vw,5.5rem)] text-bone">Shop by category</h2>
          </div>
          <p className="marker -rotate-2 text-base text-tape sm:text-xl">wear it raw</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.key}
              to={`/?cat=${category.key}`}
              className={cx(
                'group relative block overflow-hidden rounded-[24px] border-2 border-bone/15',
                index % 2 === 1 && 'lg:translate-y-12',
              )}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Img
                  name={category.image}
                  alt={category.alt}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-raw via-raw/25 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 group-hover:-translate-y-1.5">
                <div className="flex items-end justify-between gap-2">
                  <h3 className="headline max-w-[80%] text-xl text-bone sm:text-2xl">{category.label}</h3>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 text-hazard transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={3}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="hidden lg:block lg:h-12" aria-hidden="true" />
      </div>
    </section>
  );
}
