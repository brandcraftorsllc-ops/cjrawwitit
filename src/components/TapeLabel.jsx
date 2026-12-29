import ScrollReveal from './ScrollReveal.jsx';
import { cx } from '../utils/format.js';

/** Strip of tape that slaps onto the page on scroll. variant: 'orange' | 'dark' */
export default function TapeLabel({ children, rotate = -2, variant }) {
  return (
    <ScrollReveal
      className={cx('tape text-xs sm:text-sm', variant && `tape-${variant}`)}
      style={{ '--tape-rotate': `${rotate}deg` }}
    >
      {children}
    </ScrollReveal>
  );
}
