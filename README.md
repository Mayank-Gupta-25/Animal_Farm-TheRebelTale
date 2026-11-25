# Animal Farm — An Immersive 3D Interactive Storytelling Experience & AI Reading Companion

An interactive 3D digital storytelling and literary exploration platform based on **George Orwell's *Animal Farm* (1945)**, built with React 18, TypeScript, Vite 5, Tailwind CSS, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP, Framer Motion, Zustand, and an Express-powered **AI Reading Companion** (*"Every story has another layer. Let's discover it."*).

---

## 1. Visual Identity & Design System

- **Palette:**
  - Parchment (`#F2E9D8`)
  - Forest Green (`#294B35`)
  - Barn Red (`#9D4437`)
  - Antique Gold (`#D5AA55`)
  - Charcoal (`#202421`)
  - Dark Brown (`#302C27`)
- **Typography:**
  - Serif (Titles, Quotations, Narrative): `Playfair Display`
  - Sans-Serif (Navigation, UI Controls): `Inter`
  - Monospace (Metadata, Chapter Badges, Telemetry): `JetBrains Mono`

---

## 2. Complete Architecture (Phases 1–9)

### Phase 1: Foundation & Visual Identity
- Editorial design tokens (`src/styles/tokens.css`, `tailwind.config.js`, `src/config/tokens.ts`), `LoadingScreen`, `ErrorBoundary`, responsive `Navbar`, Web Audio API pastoral soundscape synthesizer (`src/utils/ambientAudio.ts`), and scroll-driven `HomePage` (`/`).

### Phase 2: Interactive Three.js Farm Prototype (`/explore`)
- Stylized low-poly 3D farm (`src/three/FarmScene/FarmCanvas.tsx`) featuring 6 interactive landmarks: **The Big Barn**, **The Farmhouse**, **The Windmill on the Knoll**, **The Harvest Fields**, **The Council Green**, and **The Farm Gate**, with raycast pointer selection and smooth GSAP camera choreography.

### Phase 3: 3D Character Universe & Turntable Studio (`/characters` & `/characters/:characterId`)
- 16 articulated 3D procedural character rigs (`src/three/Characters/CharacterRig.tsx`, `src/data/charactersData.ts`) covering all 8 Main Characters (*Old Major, Napoleon, Snowball, Squealer, Boxer, Clover, Benjamin, Mollie*) and 8 Supporting Characters/Groups (*Moses, Guard Dogs, Sheep, Hens & Dairy Cows, Mr. Jones, Mr. Pilkington, Mr. Frederick, Mr. Whymper*).
- Interactive 3D Character Studio turntable (`src/three/Characters/CharacterStudioCanvas.tsx`), 4 procedural animation clips per figure (`idle`, `walk`, `action`, `secondary`), turn-toward-camera behavior in the 3D farm, and 9-section literary profiles.

### Phase 4: Complete 10-Chapter Story Reader (`/story` & `/story/:chapterId`)
- Complete 10-chapter original retelling (`src/data/chapters.ts`) across 42 multi-paragraph narrative sections grounded strictly in Orwell's novel.
- Custom woodcut/linocut SVG chapter plates (`src/components/ChapterReader/ChapterIllustration.tsx`), interactive Table of Contents, section bookmarks, Web Speech API audio narration, synchronized Parchment/Dark reader modes, Focus Mode, and interactive Comprehension Checkpoints.

### Phase 5: Story-Driven 10-State Farm Transformation (`hope` → `transformation`)
- Real-time 10-state environmental and architectural metamorphosis (`src/data/farmStates.ts`, `src/three/Environment/FarmLandmarks.tsx`) altering sky/fog, snow/storm weather, painted Commandments on the tarred Barn wall (`7` down to `1` maxim + Squealer's broken ladder in Ch. 8), Chapter 2 Rebellion bonfire, Chapter 4 artillery gun, Chapter 5 skull post, Windmill construction/blast ruins/second Chapter 10 mill, and Chapter 9 Knacker's Van.

### Phase 6: 6 Skippable 3D Cinematic Story Events
- 6 choreographed 12–14s 3D narrative sequences (`src/data/cinematicEvents.ts`, `src/components/CinematicDirector/CinematicDirectorHUD.tsx`): *Old Major’s Speech*, *The Midsummer Rebellion*, *Snowball’s Expulsion*, *Destruction of the Windmill*, *Boxer’s Betrayal*, and *The Final Farmhouse Window Scene*.

### Phase 7: Interactive Literary Experiences
- **Seven Commandments Wall (`/commandments`):** Chapter 1–10 constitutional tracker and visual replica of the tarred Barn wall (`src/pages/CommandmentsPage.tsx`).
- **The Propaganda Room (`/propaganda`):** Two-column comparison (*What Actually Happened* vs. *How Propaganda Presented It*) + interactive Decree Verification Activity (`src/pages/ExperiencesHubPage.tsx`).
- **Windmill Simulator (`/windmill`):** 5-stage engineering and labour exploitation simulator with animated structural cutaway and live RPM slider.
- **Character Relationship Network (`/relationships`):** Interactive 16-node circular SVG network graph and relationship explorer.
- **The Quiz Arena (`/quiz`):** 12-question literary assessment with category filters and instant explanations.
- **Final Literary Reflection (`/about`):** Thematic synthesis, LocalStorage-persisted reader reflection notebook, and centralized 3D Asset Manifest (`src/pages/AboutPage.tsx`).

### Phase 8: Testing, Optimization & Polish
- Vendor chunk splitting configured in `vite.config.ts` (`react-vendor`, `three-core`, `three-ecosystem`, `animation-vendor`), WebGL fallback handling, reduced-motion accessibility support, and full LocalStorage persistence.

### Phase 9: "The Reading Companion" — Context-Aware Literary AI Assistant
- **10 Core Capabilities:**
  1. **Ask Anything About the Book (`ask`):** Grounded Q&A with paragraph-level citations (`Chapter`, `Section`, `¶`).
  2. **Explain This Scene (`explain-passage`):** Highlight any passage in the Chapter Reader (or click **Explain Scene** / **Explain ¶**) to receive a 6-part structured breakdown (*What Is Happening*, *Who Is Involved*, *Why Is This Happening*, *What Does the Passage Mean*, *Why Is This Passage Important*, *Hidden Symbolism & Deeper Interpretation*).
  3. **Character Explorer (`character-explorer`):** Spoiler-filtered dossiers and textual analysis for all 16 characters.
  4. **Chat With Characters (`character-chat`):** Speak directly with *Napoleon*, *Snowball*, *Boxer*, *Benjamin*, *Squealer*, *Clover*, *Old Major*, *Mollie*, *Moses*, etc. Each character has a dedicated conversation thread, distinct voice, and a clear *Fictional Literary Persona* disclaimer.
  5. **3 Reading Scope Modes (`spoiler-free`, `current-chapter`, `full-book`):** Defaults to **Spoiler-Free Mode** (`Chapters 1..currentChapterNumber`).
  6. **Hidden Meaning & Symbolism (`symbolism`):** Explicitly separates literal story facts from allegorical/historical interpretation.
  7. **Story Timeline & Cause-and-Effect (`timeline`):** Traces chronological cause-and-effect chains across permitted chapters.
  8. **What-If Counterfactual Scenarios (`what-if`):** Explores plausible alternate outcomes while distinguishing them from Orwell's actual plot.
  9. **Character Comparison (`comparison`):** Side-by-side comparison matrix across 7 literary dimensions (*Personality*, *Goals & Motivations*, *Leadership & Methods*, *Beliefs & Maxims*, *Key Actions*, *Relationships*, *Symbolic Significance*).
  10. **AI Quiz & Comprehension Lab (`quiz`):** Generates spoiler-bounded quizzes across 6 question types (`multiple-choice`, `true-false`, `character-identification`, `event-ordering`, `short-answer`, `analytical`) with adjustable difficulty (`easy`, `medium`, `hard`) and instant explanations.
- **Validated 3D Farm & Reader Action Allowlist:** Companion responses surface validated action chips (`FOCUS_3D_CHARACTER`, `FOCUS_3D_LOCATION`, `PLAY_3D_CINEMATIC`, `INSPECT_COMMANDMENTS`, `NAVIGATE_CHAPTER_SECTION`) verified by `server/services/actionValidator.ts` and dispatched via `src/services/actionDispatcher.ts`.

---

## 3. Environment Configuration & Offline Fallback Mode

Copy `.env.example` to `.env` in the project root to configure optional LLM credentials and server settings:

```bash
cp .env.example .env
```

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3001` | Port for the Express backend API server |
| `ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:3001` | Comma-separated allowed CORS origins |
| `GEMINI_API_KEY` | *(Optional)* | Server-side Google Gemini API key (never exposed to browser) |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Gemini model identifier |
| `OPENAI_API_KEY` | *(Optional)* | Server-side OpenAI API key (used if `GEMINI_API_KEY` is not set) |
| `OPENAI_MODEL` | `gpt-4o-mini` | OpenAI model identifier |
| `LLM_TIMEOUT_MS` | `18000` | Server-side timeout for upstream LLM requests |
| `LLM_MAX_OUTPUT_TOKENS` | `1100` | Maximum tokens per LLM response |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate-limiting sliding window in milliseconds |
| `RATE_LIMIT_MAX_REQUESTS` | `35` | Maximum requests per IP within the rate-limit window |

### Live Generative AI vs. Deterministic Literary Synthesizer Fallback
- **When `GEMINI_API_KEY` or `OPENAI_API_KEY` is configured:** The Express backend calls the configured LLM provider server-side with retrieved book chunks, character dossiers, and spoiler-gate rules.
- **When no API key is configured (or if an upstream API error occurs):** The server automatically operates in **Deterministic Literary Synthesizer (Fallback Mode)** (`responseSource: 'deterministic-fallback'`). This mode is transparently labeled in the Companion header badge so it is never misrepresented as a live generative LLM, while still delivering complete 6-part scene analyses, in-character dialogues, 7-row comparison matrices, and 6-type quizzes synthesized directly from the structured book modules.

### Spoiler Protection & Unauthenticated Progress Security Note
- All chapter boundaries are validated and derived **server-side** in `server/retrieval/deterministicRetriever.ts` against the canonical `CHAPTERS` dataset (`1..10`). Future text chunks, late-novel character events, future 3D cinematics, and future plot points (such as Boxer's Chapter 9 fate when reading Chapter 3 in Spoiler-Free Mode) are stripped before prompt construction or synthesis.
- **Security Boundary Note:** Because this literary web application intentionally operates without user authentication or server-side user accounts, the user's current chapter (`currentChapterNumber`) and selected `readingMode` are supplied by the browser client. While the server strictly validates all chapter IDs/numbers and never trusts arbitrary `maxAllowedChapter` overrides, browser-reported reading progress is a user-controlled preference rather than a tamper-proof cryptographic boundary.

---

## 4. Development & Production Execution

### Development Mode (Concurrent Frontend + Express API Server)
```bash
# Install dependencies
npm install

# Start both the Express Companion API (port 3001) and Vite client (port 5173)
npm run dev

# Or run them individually:
npm run dev:server   # Express API server on http://localhost:3001
npm run dev:client   # Vite dev server on http://localhost:5173 (proxies /api -> :3001)
```

### Type Checking & Production Build
```bash
# Run full TypeScript check across frontend (tsconfig.app.json) and server (tsconfig.server.json)
npm run lint

# Build the production frontend bundle into dist/ (used by Vercel)
npm run build:client

# Type-check server only without bundling Three.js assets (used by Render)
npm run build:server
```

### Production Deployment (Vercel Frontend + Render Backend)
See **[`DEPLOYMENT.md`](./DEPLOYMENT.md)** for complete step-by-step instructions:
- **Backend on Render ([`render.yaml`](./render.yaml)):** Runs `npm install && npm run build:server` and starts with `npm run start:server` (`tsx server/index.ts`), binding to Render's `PORT` and validating `ALLOWED_ORIGINS`.
- **Frontend on Vercel ([`vercel.json`](./vercel.json)):** Runs `npm run build:client`, serves `dist/` with SPA deep-link rewrites, and connects to Render via `VITE_API_BASE_URL`.
- **Unified Single-Server Mode:** You can also run `npm run build && npm start` on a single Node.js host; if `dist/` exists, `server/index.ts` serves both `/api/companion/*` and the compiled SPA.
