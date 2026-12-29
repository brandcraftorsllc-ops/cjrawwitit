import nodemailer from 'nodemailer';
import { parseSignup } from '../../src/utils/signup.js';
import { createRateLimit } from '../middleware/rateLimit.js';

const REQUIRED_ENV = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'MAIL_TO'];
const allow = createRateLimit({ limit: 5, windowMs: 10 * 60 * 1000 });

export async function sendSignupEmail({ email, phone }, env = process.env) {
  const port = Number(env.SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  await transport.sendMail({
    from: env.MAIL_FROM,
    to: env.MAIL_TO,
    replyTo: email,
    subject: 'New drop alert signup',
    text: `Email: ${email}\nPhone: ${phone || 'not given'}\nSource: drop alerts form`,
  });
}

/** POST /api/drop-signup. Works as an Express handler and as a Vercel function. */
export function createDropSignupHandler({ send = sendSignupEmail, env = process.env, rateLimit = allow } = {}) {
  return async function dropSignup(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ error: 'Method not allowed.' });
    }
    const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
    if (!rateLimit(ip)) return res.status(429).json({ error: 'Too many signups. Try again later.' });

    const body = req.body;
    if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Send JSON.' });
    // Honeypot filled in: a bot. Answer like a success so it does not adapt.
    if (body.website) return res.status(200).json({ ok: true });

    const signup = parseSignup(body);
    if (signup.error) return res.status(400).json({ error: signup.error });

    const missing = REQUIRED_ENV.filter((name) => !env[name]);
    if (missing.length) {
      console.error(`[drop-signup] Email is not configured. Missing: ${missing.join(', ')}`);
      return res.status(503).json({ error: 'Signups are not configured yet.' });
    }
    try {
      await send(signup, env);
      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error('[drop-signup] Email failed:', error.message);
      return res.status(502).json({ error: 'Could not send. Try again.' });
    }
  };
}

export default createDropSignupHandler();
