# Animal Farm — An Immersive 3D Interactive Storytelling Experience

An interactive 3D digital storytelling and literary exploration platform based on **George Orwell's *Animal Farm* (1945)**, built with React 18, TypeScript, Vite 5, Tailwind CSS, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP, Framer Motion, and Zustand.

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

## 2. Complete Architecture (Phases 1–8)

### Phase 1: Foundation & Visual Identity
- Editorial design tokens (`src/styles/tokens.css`, `tailwind.config.js`, `src/config/tokens.ts`), `LoadingScreen`, `ErrorBoundary`, responsive `Navbar`, Web Audio API pastoral soundscape synthesizer (`src/utils/ambientAudio.ts`), and scroll-driven `HomePage` (`/`).

### Phase 2: Interactive Three.js Farm Prototype (`/explore`)
- Stylized low-poly 3D farm (`src/three/FarmScene/FarmCanvas.tsx`) featuring 6 interactive landmarks: **The Big Barn**, **The Farmhouse**, **The Windmill on the Knoll**, **The Harvest Fields**, **The Council Green**, and **The Farm Gate**, with raycast pointer selection and smooth GSAP camera choreography.

### Phase 3: 3D Character Universe & Turntable Studio (`/characters` & `/characters/:characterId`)
- 16 articulated 3D procedural character rigs (`src/three/Characters/CharacterRig.tsx`, `src/data/charactersData.ts`) covering all 8 Main Characters (*Old Major, Napoleon, Snowball, Squealer, Boxer, Clover, Benjamin, Mollie*) and 8 Supporting Characters/Groups (*Moses, Guard Dogs, Sheep, Hens & Dairy Cows, Mr. Jones, Mr. Pilkington, Mr. Frederick, Mr. Whymper*).
- Interactive 3D Character Studio turntable (`src/three/Characters/CharacterStudioCanvas.tsx`), 4 procedural animation clips per figure (`idle`, `walk`, `action`, `secondary`), turn-toward-camera behavior in the 3D farm, and 9-section literary profiles.

### Phase 4: Complete 10-Chapter Story Reader (`/story` & `/story/:chapterId`)
- Complete 10-chapter original retelling (`src/data/chapters.ts`) across 42 multi-paragraph narrative sections grounded strictly in Orwell's novel.
- Custom woodcut/linocut SVG chapter plates (`src/components/ChapterReader/ChapterIllustration.tsx`), interactive Table of Contents, section bookmarks, Web Speech API audio narration, Parchment/Dark reader modes, Focus Mode, and interactive Comprehension Checkpoints.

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

---

## 3. Development & Build Commands

```bash
# Install dependencies
npm install

# Start Vite development server at http://localhost:5173
npm run dev

# Run TypeScript type check
npm run lint

# Build production bundle into dist/
npm run build
```
