import express, { Request, Response } from 'express';

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const APP_MESSAGE = process.env.APP_MESSAGE || 'Hello Docker!';
const APP_ENV = process.env.APP_ENV || 'production';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.get('/', (_req: Request, res: Response) => {
  const timestamp = new Date().toISOString();
  res.type('html').send(`<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="UTF-8" />
  <title>Docker HF1</title>
</head>
<body style="font-family: Arial, sans-serif; text-align: center; margin-top: 80px;">
  <h1>${escapeHtml(APP_MESSAGE)}</h1>
  <p>Az alkalmazás sikeresen fut a Docker konténerben.</p>
  <p style="color: #555;">Környezet: <b>${escapeHtml(APP_ENV)}</b> | Port: <b>${PORT}</b></p>
  <p style="color: #888; font-size: 14px;">Időbélyeg: ${timestamp}</p>
</body>
</html>`);
});

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT} (env: ${APP_ENV})`);
});
