# Production Deployment Guide: GitHub → Render (Backend) + Vercel (Frontend)

This guide walks through deploying the **Animal Farm Interactive 3D Experience & Reading Companion** from a single shared-root GitHub repository to **Render** (Node.js/Express API backend) and **Vercel** (React/Vite/Three.js SPA frontend).

---

## 1. Repository & Deployment Architecture

This project uses a **single root directory** with a shared [`package.json`](./package.json) (`"type": "module"`, Node `>=20`):

| Layer | Source Entry | Hosting Target | Build Command | Output / Runtime |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend (Vite SPA)** | `index.html` → `src/main.tsx` | **Vercel** | `npm run build:client` | Static bundle in `dist/` served via Vercel CDN + SPA rewrites in [`vercel.json`](./vercel.json) |
| **Backend (Express 5 API)** | `server/index.ts` | **Render** (Web Service) | `npm install && npm run build:server` | Persistent Node process via `npm run start:server` (`tsx server/index.ts`) |
| **Data & Persistence** | `src/data/*.ts` + `localStorage` | Bundled / Browser | None required | No external database required; book corpus is in-memory TypeScript modules and reader state persists in browser `localStorage` |

### Why Vite SPA + Persistent Node API?
- **Frontend (Vite SPA on Vercel):** The application is a client-rendered 3D WebGL experience (`three`, `@react-three/fiber`, `gsap`) with React Router v6 (`BrowserRouter`). Vercel distributes the chunked `dist/` assets globally on its Edge CDN, and [`vercel.json`](./vercel.json) rewrites deep routes (such as `/explore`, `/story/chapter-3`, `/characters/napoleon`) to `/index.html` so page refreshes never 404.
- **Backend (Express on Render):** `server/index.ts` enforces server-side spoiler boundaries, sliding-window IP rate limiting (`app.set('trust proxy', 1)`), CORS allowlisting, and server-only LLM API credentials (`GEMINI_API_KEY` / `OPENAI_API_KEY`).
- **Cold-Start Resilience:** If Render's Free tier spins down after 15 minutes of inactivity (or if no LLM API key is configured), [`src/services/companionApi.ts`](./src/services/companionApi.ts) automatically falls back to the built-in Deterministic Literary Synthesizer so readers never hit broken UI errors.

---

## 2. Pre-Flight Security Check (GitHub)

Before pushing to GitHub, confirm no secrets are staged:

```bash
git status
```

1. Ensure `.env` does **not** appear in `git status` (it is ignored by [`.gitignore`](./.gitignore)).
2. Ensure [`.env.example`](./.env.example), [`vercel.json`](./vercel.json), and [`render.yaml`](./render.yaml) **are** committed.
3. Push your branch to GitHub:
   ```bash
   git add .
   git commit -m "Configure production deployment for Vercel and Render"
   git push origin main
   ```

---

## 3. Step 1 — Deploy the Backend to Render

Deploy the backend **first** so you have its public `https://*.onrender.com` URL ready for Vercel.

### Option A: Automatic Setup via Blueprint (`render.yaml`)
1. In the [Render Dashboard](https://dashboard.render.com/), click **New +** → **Blueprint**.
2. Connect your GitHub repository. Render will detect [`render.yaml`](./render.yaml) automatically.
3. Fill in the prompted environment variables (see table below) and click **Apply**.

### Option B: Manual Web Service Setup
1. In the Render Dashboard, click **New +** → **Web Service** and select your GitHub repository.
2. Configure the service settings:
   - **Name:** `animal-farm-companion-api`
   - **Runtime:** `Node`
   - **Root Directory:** *(leave blank — uses repository root)*
   - **Build Command:** `npm install && npm run build:server`
   - **Start Command:** `npm run start:server`
   - **Health Check Path:** `/api/companion/health`

### Render Environment Variables
Add these in Render → **Environment**:

| Key | Required? | Value / Example |
| :--- | :--- | :--- |
| `NODE_ENV` | Yes | `production` |
| `ALLOWED_ORIGINS` | Yes | Your Vercel production URL(s), comma-separated, **no trailing slash** (e.g., `https://animal-farm.vercel.app`). *(You can set a placeholder initially and update it right after Step 2.)* |
| `ALLOW_VERCEL_PREVIEWS` | Optional | `false` *(set to `true` if you want Vercel branch/PR preview URLs `https://*.vercel.app` allowed by CORS)* |
| `LLM_PROVIDER` | Optional | `auto` *(options: `auto`, `gemini`, `openai`, `offline`)* |
| `GEMINI_API_KEY` | Optional | Your Google Gemini API key *(leave blank to run in free deterministic fallback mode)* |
| `GEMINI_MODEL` | Optional | `gemini-2.5-flash` |
| `OPENAI_API_KEY` | Optional | Your OpenAI API key *(used if `GEMINI_API_KEY` is blank or `LLM_PROVIDER=openai`)* |
| `OPENAI_MODEL` | Optional | `gpt-4o-mini` |
| `LLM_TIMEOUT_MS` | Optional | `20000` |
| `LLM_MAX_OUTPUT_TOKENS` | Optional | `1200` |
| `RATE_LIMIT_WINDOW_MS` | Optional | `60000` |
| `RATE_LIMIT_MAX_REQUESTS` | Optional | `35` |

> **Note on `PORT`:** Do **not** hardcode `PORT` in Render's dashboard unless needed—Render automatically injects `PORT` at runtime, and `server/index.ts` binds to `0.0.0.0:${process.env.PORT}`.

Once deployed, copy your Render URL (for example: `https://animal-farm-companion-api.onrender.com`).

---

## 4. Step 2 — Deploy the Frontend to Vercel

1. Open the [Vercel Dashboard](https://vercel.com/new) and click **Add New...** → **Project**.
2. Import the **same GitHub repository**.
3. Verify the build settings (auto-populated from [`vercel.json`](./vercel.json)):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./` *(repository root)*
   - **Build Command:** `npm run build:client`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Expand **Environment Variables** and add:

| Key | Value | Environments |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `https://animal-farm-companion-api.onrender.com` *(your exact Render URL from Step 1, without trailing slash)* | Production, Preview, Development |

> **Security Rule:** Never add `GEMINI_API_KEY` or `OPENAI_API_KEY` to Vercel! Any variable prefixed with `VITE_` is embedded into the public browser bundle. Keep all LLM keys exclusively on Render.

5. Click **Deploy**. Once finished, copy your live Vercel domain (e.g., `https://animal-farm-interactive.vercel.app`).

---

## 5. Step 3 — Finalize CORS on Render

1. Return to your Render Web Service → **Environment**.
2. Set `ALLOWED_ORIGINS` to your exact Vercel domain(s), comma-separated with no trailing slashes:
   ```text
   https://animal-farm-interactive.vercel.app
   ```
   *(If you attach a custom domain later, append it: `https://animal-farm-interactive.vercel.app,https://www.yourdomain.com`.)*
3. Save changes. Render will automatically restart the service with the updated CORS allowlist.

---

## 6. Post-Deployment Verification Checklist

1. **Backend Health Check:**
   Open `https://<your-render-service>.onrender.com/api/companion/health` in your browser. Confirm JSON output:
   ```json
   {
     "status": "ok",
     "bookId": "animal-farm",
     "indexedChunks": 118,
     "provider": "llm-gemini",
     "modelName": "gemini-2.5-flash",
     "liveLlmConfigured": true
   }
   ```
   *(If no API keys are set, `"provider"` will be `"deterministic-fallback"` and `"liveLlmConfigured": false`.)*
2. **SPA Deep-Link Routing Check:**
   Visit `https://<your-vercel-domain>.vercel.app/story/chapter-3` and refresh the browser (`F5` / `Cmd+R`). Confirm the Chapter 3 reader loads cleanly without a 404.
3. **3D Scene & Navigation Check:**
   Open `/explore` and `/characters/boxer` to verify Three.js WebGL canvases and animations render smoothly.
4. **Cross-Origin Companion API Check:**
   Open **The Reading Companion** drawer on your Vercel site, ask a question (e.g., *"What happens to Boxer at the end?"* while on Chapter 3 in Spoiler-Free Mode), and inspect Browser DevTools → **Network**:
   - Confirm `POST https://<your-render-service>.onrender.com/api/companion/chat` returns `200 OK` with `Access-Control-Allow-Origin: https://<your-vercel-domain>.vercel.app`.
   - Confirm Spoiler-Free Mode blocks Chapter 9 spoilers when reading Chapter 3.
