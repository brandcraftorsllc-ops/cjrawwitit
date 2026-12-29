// Shared by the browser form and the API so both apply the same rules.
export const EMAIL_ERROR = 'Enter a real email so we can reach you.';

// eslint-disable-next-line no-control-regex
const clean = (value, max) => String(value ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, max);

export function parseSignup(input) {
  const email = clean(input?.email, 254);
  const phone = clean(input?.phone, 40);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  return { email, phone, error: valid ? null : EMAIL_ERROR };
}
