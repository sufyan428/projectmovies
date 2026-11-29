# HighZone: Editorial Cinema Archive & Film Criticism

A curated cinema archive and editorial film journal built with Next.js, TypeScript, Tailwind CSS, and Supabase. HighZone pairs archival 35mm visual restraint with interactive debates, widescreen screening modals, filmmaker timelines, and community curation.

Live site: [https://highzone-tau.vercel.app](https://highzone-tau.vercel.app)

---

## Key Features

- **Full-Bleed Widescreen Cinema Hero:** Curated 16:9 film stills with numbered filmstrip switcher, per-film official YouTube trailers, and direct dossier links.
- **Top Films & Hidden Gems Archives:** True `2:3` theatrical poster grids with live search, genre filtering, editorial scores, and full film dossiers.
- **Screening Room (Video Edits):** Widescreen cinema montages and tribute reels played inside an accessible modal screening room.
- **Live Debate Arena:** Multi-matchup film rivalries with persistent Supabase voting (`vote_debate` RPC) and live reader discussion threads.
- **Community Reviews:** Honest verdicts (`Recommended` / `Flawed`) with live search and verdict filtering.
- **Auteur Journeys:** Chronological career timelines across Directors, Actors, and Actresses.
- **The HighZone Journal & Sunday Dispatch:** Long-form film craft essays plus real Supabase newsletter subscription persistence.
- **Community Submission Form:** Direct submission workflow (`/submit` -> `/api/submit`) persisting films, edits, and reviews to Supabase.

---

## Quick Start

```bash
git clone https://github.com/sufyan428/projectmovies highzone
cd highzone
npm install
npm run dev
```

Configure `.env.local` with your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## Scripts & Verification

| Command | Purpose |
|---|---|
| `npm run dev` | Start local development server |
| `npm run typecheck` | TypeScript compilation check (`tsc --noEmit`) |
| `npm run build` | Next.js production build |
| `npm run start` | Serve production build |
| `npm run test:e2e` | Playwright full-site E2E verification (every page, image, and button) |

See [docs/TEST_RESULTS.md](./docs/TEST_RESULTS.md) for the complete automated verification report.

## License

MIT
