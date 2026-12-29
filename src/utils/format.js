export const formatPrice = (value) => `$${Number(value).toFixed(0)}`;

/** Join class names, skipping falsy values. */
export const cx = (...classes) => classes.filter(Boolean).join(' ');
