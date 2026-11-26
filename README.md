# Animal Farm — Interactive 3D Literary Experience & AI Reading Companion

> **"All animals are equal, but some animals are more equal than others."**

**Live Website:** **[https://animal-farm-mocha.vercel.app/](https://animal-farm-mocha.vercel.app/)**

An immersive 3D digital storybook, interactive literary museum, and spoiler-aware AI reading companion inspired by **George Orwell’s *Animal Farm* (1945)**. Visitors can explore Manor Farm in real-time 3D, watch the landscape transform across ten chapters of revolution and authoritarian consolidation, read a complete illustrated retelling, inspect 16 interactive 3D characters, and converse with the text through an integrated literary companion.

---

## Key Features

### 1. Living 3D Farm & Ten-Chapter Metamorphosis (`/explore`)
- **Six Interactive Landmarks:** Freely orbit, pan, and click to inspect **The Big Barn**, **The Farmhouse**, **The Windmill on the Knoll**, **The Harvest Fields**, **The Council Green**, and **The Farm Gate** with smooth camera choreography.
- **Ten Dynamic Story States (`Hope` → `Transformation`):** Advancing through Chapters 1–10 reshapes the 3D world in real time—shifting sky lighting, fog, and winter storms; rewriting the painted Commandments on the tarred Barn wall; raising, dynamiting, and rebuilding the Windmill; and introducing chapter-specific landmarks from the Midsummer Rebellion bonfire to the Knacker’s Van.
- **Six Choreographed 3D Cinematics:** Watch skippable, narrated 3D story sequences for pivotal turning points:
  1. *Old Major’s Midnight Speech* (Chapter 1)
  2. *The Midsummer Rebellion* (Chapter 2)
  3. *Snowball’s Expulsion* (Chapter 5)
  4. *Collapse of the Windmill* (Chapter 6)
  5. *Boxer’s Betrayal* (Chapter 9)
  6. *The Farmhouse Window Card Game* (Chapter 10)

### 2. Complete 10-Chapter Illustrated Reader (`/story`)
- **Full Narrative Experience:** Original, faithful retelling spanning all **10 chapters and 42 narrative movements**, preserving every plot turn, debate, and historical parallel.
- **Woodcut Chapter Plates:** Custom linocut-inspired illustrations accompanying every chapter.
- **Tailored Reading Controls:** Switch between **Dark Folio** and **Parchment Folio** themes, enter distraction-free **Focus Mode**, listen via built-in **Audio Narration**, bookmark chapters or individual sections, and test understanding with end-of-chapter checkpoints.
- **Instant Passage Selection:** Highlight any sentence or paragraph in the reader to decode its scene context or hidden symbolism in one click.

### 3. 3D Character Universe & Turntable Studio (`/characters`)
- **16 Articulated Characters:** Explore all 8 central figures (*Old Major, Napoleon, Snowball, Squealer, Boxer, Clover, Benjamin, Mollie*) and 8 supporting figures and groups (*Moses, the Guard Dogs, the Sheep, Hens & Dairy Cows, Mr. Jones, Mr. Pilkington, Mr. Frederick, Mr. Whymper*).
- **Interactive 360° Turntable Studio:** Rotate and zoom each character model, trigger 4 distinct character animations (*Idle, Walk, Signature Action, Secondary*), toggle Napoleon’s Chapter 10 upright stance, and filter the cast by chapter appearance.
- **In-Depth Literary Dossiers:** Read structured profiles covering personality traits, signature quotes, narrative role, key chapter events, relationships, character arc, and allegorical symbolism.

### 4. "The Reading Companion" — Spoiler-Safe AI Assistant
Accessible from any page, **The Reading Companion** (*"Every story has another layer. Let's discover it."*) offers nine specialized modes grounded directly in the book’s text:
- **Three Reading Scopes:**
  - **Spoiler-Free Mode (`Ch. 1–Current`):** Protects future plot twists, commandment changes, and character fates beyond your current chapter.
  - **Current Chapter Mode (`Ch. X Only`):** Isolates analysis strictly to the chapter on screen.
  - **Full Book Mode (`Ch. 1–10`):** Unlocks complete cross-novel synthesis and foreshadowing analysis.
- **Ask the Book & Explain Scene:** Receive citation-backed answers (`Chapter`, `Section`, `¶`) or a structured **6-part scene breakdown** (*What Is Happening*, *Who Is Involved*, *Why Is This Happening*, *What Does the Passage Mean*, *Why Is This Passage Important*, and *Hidden Symbolism*).
- **Chat With Characters:** Hold dedicated first-person conversations with *Napoleon*, *Snowball*, *Boxer*, *Benjamin*, *Squealer*, *Clover*, *Old Major*, and more—each speaking in their distinct voice and restricted to knowledge up to your active chapter.
- **Side-by-Side Character Comparison:** Compare any two characters across 7 dimensions (*Personality, Goals, Leadership & Methods, Beliefs & Maxims, Key Actions, Relationships, Symbolic Significance*).
- **Symbolism, Timeline & What-If Explorers:** Separate literal story events from historical allegory, trace cause-and-effect chains, and explore counterfactual scenarios (e.g., *"What if Snowball had not been expelled?"*).
- **Interactive Quiz Lab:** Generate custom comprehension quizzes at *Easy*, *Medium*, or *Hard* difficulty across 6 question formats (*Multiple Choice, True/False, Character Identification, Event Ordering, Short Answer, Analytical*).
- **One-Click 3D & Reader Actions:** Jump straight from an answer to focusing a character in the 3D farm, playing a chapter cinematic, inspecting the Commandments Wall, or opening a cited passage.

### 5. Interactive Literary Labs
- **Seven Commandments Wall (`/commandments`):** Scrub from Chapter 1 to Chapter 10 to watch the original seven laws of Animalism gradually gain qualifying clauses until only one maxim remains.
- **The Propaganda Room (`/propaganda`):** Compare *What Actually Happened* against *How Squealer Presented It*, and test your critical eye in an interactive Decree Verification activity.
- **Windmill Engineering Simulator (`/windmill`):** Step through all 5 stages of the Windmill—from Snowball’s blueprints to thick limestone masonry, dynamite ruin, and commercial corn-milling—alongside live RPM controls, work-hour telemetry, and ration tracking.
- **Character Relationship Network (`/relationships`):** Interactive 16-node network graph mapping alliances, rivalries, manipulation, and betrayals across the farm.
- **The Quiz Arena (`/quiz`) & Reflection Notebook (`/about`):** Challenge a 12-question thematic assessment and record personal reflections saved locally in your browser.

### 6. Atmosphere & Accessibility
- **Pastoral Soundscape:** Optional synthesized ambient wind and farm audio toggleable from the navigation bar.
- **Reduced Motion & Quality Controls:** Toggle reduced-motion camera transitions and adjust 3D rendering quality for smooth performance across desktop and mobile devices.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS, React Router v6, Zustand
- **3D & Motion:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), GSAP, Framer Motion
- **Backend API:** Node.js, Express 5, TypeScript (`tsx`), optional Google Gemini / OpenAI integration with built-in offline Literary Synthesizer fallback
- **Deployment:** Vercel (Frontend SPA) & Render (Backend API)

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure environment variables for live LLM providers
cp .env.example .env

# 3. Start both the Vite frontend (http://localhost:5173) and Express API (http://localhost:3001)
npm run dev
```

*No API key is required to run the project locally—if `GEMINI_API_KEY` and `OPENAI_API_KEY` are left blank in `.env`, The Reading Companion automatically runs using its built-in local Literary Synthesizer.*

For cloud deployment instructions (Vercel + Render), see **[DEPLOYMENT.md](./DEPLOYMENT.md)**.
