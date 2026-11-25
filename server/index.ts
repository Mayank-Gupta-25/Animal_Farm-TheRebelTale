import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { companionRouter } from './routes/companionRoutes';
import { getActiveProviderStatus } from './services/llmClient';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Security & JSON body limit
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

// CORS & Origin Validation
const allowedOriginsRaw =
  process.env.ALLOWED_ORIGINS ||
  'http://localhost:5173,http://127.0.0.1:5173,http://localhost:3001,http://127.0.0.1:3001';
const allowedOrigins = new Set(
  allowedOriginsRaw
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
);

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// Mount AI Reading Companion API routes
app.use('/api/companion', companionRouter);

// Serve production frontend bundle if dist/ exists
const distPath = path.resolve(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/')) {
      res.sendFile(path.join(distPath, 'index.html'));
      return;
    }
    next();
  });
}

app.listen(PORT, '0.0.0.0', () => {
  const status = getActiveProviderStatus();
  // eslint-disable-next-line no-console
  console.log(
    `[Reading Companion Server] Listening on http://127.0.0.1:${PORT} | Provider: ${status.provider} (${status.modelName})`
  );
});

export default app;
