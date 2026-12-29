import images from '../data/images.json';
import { cx } from '../utils/format.js';

/**
 * Responsive cover image. `name` is a key of data/images.json.
 * `sizes` should describe the rendered image width, which is wider than the
 * box when a landscape photo covers a tall box.
 */
export default function Img({ name, alt, className = '', sizes = '100vw', priority = false }) {
  const { widths, blur, width, height } = images[name];
  const src = (w) => `/images/${name}-${w}.webp`;
  return (
    <span
      className={cx('img', !/\babsolute\b/.test(className) && 'relative', className)}
      style={{ '--preview': `url(${blur})` }}
      aria-hidden={alt === '' || undefined}
    >
      <img
        src={src(widths[widths.length - 1])}
        srcSet={widths.map((w) => `${src(w)} ${w}w`).join(', ')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </span>
  );
}
