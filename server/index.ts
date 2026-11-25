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

// Trust first reverse proxy hop (required on Render / cloud load balancers for accurate client IP rate-limiting)
app.set('trust proxy', 1);

// Security & JSON body limit
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

// Normalize origin helper (strips trailing slashes for reliable matching)
function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/\/+$/, '');
}

// CORS & Origin Validation
const defaultLocalOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
];

const configuredOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const allowedOrigins = new Set<string>([
  ...defaultLocalOrigins,
  ...configuredOrigins,
]);

const allowVercelPreviews =
  process.env.ALLOW_VERCEL_PREVIEWS?.trim().toLowerCase() === 'true';
const vercelPreviewRegex = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i;

function isOriginAllowed(rawOrigin: string): boolean {
  const normalized = normalizeOrigin(rawOrigin);
  if (allowedOrigins.has(normalized)) {
    return true;
  }
  if (allowVercelPreviews && vercelPreviewRegex.test(normalized)) {
    return true;
  }
  return false;
}

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (origin && isOriginAllowed(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Max-Age', '86400');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// Render & Infrastructure Health Check Endpoint
app.get('/healthz', (_req: Request, res: Response) => {
  const status = getActiveProviderStatus();
  res.status(200).json({
    status: 'ok',
    service: 'animal-farm-reading-companion-api',
    ...status,
  });
});

// Mount AI Reading Companion API routes
app.use('/api/companion', companionRouter);

// Serve production frontend bundle if dist/ exists (unified single-server mode);
// otherwise expose a clean API root response (split Render API + Vercel SPA mode).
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
} else {
  app.get('/', (_req: Request, res: Response) => {
    const status = getActiveProviderStatus();
    res.status(200).json({
      service: 'Animal Farm — The Reading Companion API',
      status: 'ok',
      mode: 'api-only',
      provider: status.provider,
      modelName: status.modelName,
      endpoints: {
        health: '/api/companion/health',
        chat: '/api/companion/chat',
        quiz: '/api/companion/quiz',
      },
    });
  });
}

const server = app.listen(PORT, '0.0.0.0', () => {
  const status = getActiveProviderStatus();
  // eslint-disable-next-line no-console
  console.log(
    `[Reading Companion Server] Listening on 0.0.0.0:${PORT} | Provider: ${status.provider} (${status.modelName})`
  );
});

// Graceful shutdown for Render container deployments
function shutdown(signal: string) {
  // eslint-disable-next-line no-console
  console.log(`[Reading Companion Server] Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

export default app;
