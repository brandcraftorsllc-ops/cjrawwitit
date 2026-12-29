import path from 'node:path';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import express from 'express';
import dropSignup from './routes/dropSignup.js';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = process.env.PORT || 3001;
const app = express();

app.disable('x-powered-by');
app.use(compression());
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.all('/api/drop-signup', express.json({ limit: '10kb' }), dropSignup);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(dist, { extensions: ['html'], redirect: false }));
app.use((req, res) => res.status(404).sendFile(path.join(dist, '404.html')));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  if (status >= 500) console.error('[server]', error);
  return res.status(status).json({ error: status >= 500 ? 'Server error.' : 'Bad request.' });
});

app.listen(port, () => console.log(`Server on http://localhost:${port}`));
