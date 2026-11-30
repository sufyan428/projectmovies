# HighZone: 35mm Interactive Cinema Archive

HighZone is a full-stack cinema curation and criticism platform engineered around the tension between **vintage 35mm silver-gelatin projection craft** and **futuristic interactive motion design**. Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

**Live Site:** [https://highzone-tau.vercel.app](https://highzone-tau.vercel.app)

## Design Philosophy: Silver Nitrate & Anamorphic Futurism

- **Zero Neon / Zero Gold Clutter:** Deep carbon projection canvas (`#060608`), archival silver-halide print contrast bands (`#f2efe9`), screen white ink (`#f4f2ec`), Kodak cinema scarlet (`#e6323a`), and subtle Panavision optical flare streaks (`#9cc2ff`).
- **Old-Cinema Atmosphere Meets Living Color:** Background projection atmospheres and peripheral 35mm reels live in soft blurred silver-gelatin monochrome with procedural 35mm film grain, while active screens, posters, and hovered frames pull smoothly into razor-sharp Technicolor focus.
- **Interactive Cinema Artifacts:**
  - **35mm Countdown Welcome Curtain** (`3 -> 2 -> 1` leader crosshair, rotating sweep, anamorphic optical flare, and vertical shutter opening, replayable anytime from the header or end credits).
  - **Carbon-Arc Projector Cursor Spotlight** powered by Framer Motion spring physics.
  - **Continuous Perforated 35mm Filmstrip Marquee** with sprocket rails and hover focus pull.
  - **3D Tilt Cinema Cards** with specular glare and optical viewfinder corner reticles.
  - **Live 24 FPS SMPTE Timecode Telemetry** (`REC / TC 01:MM:SS:FF`).

## Bespoke Page Architecture

- **Homepage (`/`):** 8-Act theatrical sequence featuring the Projection Room Hero, 35mm Continuous Filmstrip, Interactive Screening Room Index, Split-Screen Debate Preview, Cutting Room Montages, Underground Vault, Silver-Halide Print Edition broadsheet band, and Perforated VIP Sunday Dispatch pass.
- **Top Films (`/top-movies` & `[id]`):** Dynamic blurred B&W backdrop synced to the hovered film, interactive **Gallery Wall / Projection Index** dual view switcher, animated genre pills, 3D tilt posters, and full film dossiers with per-film YouTube trailers.
- **Hidden Gems (`/underrated-movies` & `[id]`):** Underground Vault 35mm contact-sheet exhibition with silver-blur to vivid-color focus pull (`FOCUS LOCKED`) and curator notes.
- **Cutting Room Edits (`/edits` & `[id]`):** NLE screening suite with timeline ruler, animated audio waveform bars, master widescreen monitor, and full-theater video modal.
- **Versus Arena (`/debates`):** Monumental split-screen cinema clash across live matchups with persistent Supabase RPC voting (`vote_debate`) and live screening room arguments (`debate_comments`).
- **Critic Reviews (`/reviews`):** Perforated cinema ticket stubs (`ADMIT ONE`) with semicircular notch cutouts, Recommended/Flawed stamps, and animated verdict filters.
- **Auteur Journeys (`/journeys` & `[id]`):** Darkroom portraits of directors, actors, and actresses with animated vertical 35mm milestone timelines.
- **Cinema Journal (`/blog` & `[id]`):** High-contrast Silver-Halide Print Broadsheet with a live crimson scroll-progress rail and editorial drop-caps.
- **Projectionist Desk (`/submit`):** Split submission form with a **live real-time cinema ticket preview** and real `/api/submit` persistence to Supabase.
- **VIP Screening Pass (`/auth`) & SMPTE 404 (`/404`):** Split darkroom authentication pass and broadcast SMPTE color-bar missing-print screen.

## Verification

See [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md) for full TypeScript, Next.js production build, and 13-route Playwright E2E verification details.

```bash
npm install
npm run typecheck
npm run build
npx playwright test
```
