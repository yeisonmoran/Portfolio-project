# AGENTS.md

Full-stack portfolio: React 19 + Vite 8 frontend at the repo root, Express API in `server/`, Supabase PostgreSQL as the single content source. JavaScript/JSX and plain CSS only — no TypeScript, test framework, or CI.

## Commands

- Frontend deps: `npm install` (root). Backend deps: `npm --prefix server install`.
- `npm run dev` — Vite dev server.
- `npm run dev:server` — Express with `node --watch`.
- `npm run lint` — Oxlint; it scans `src/` and `server/`. No ESLint or Prettier.
- `npx oxlint src/App.jsx` — lint one file.
- `npm run build` — production build to `dist/`.
- No test script; use the manual checklist in `docs/06-pruebas.md`.
- Node `>=20.19.0` is required.

## Architecture

- Entry: `index.html` → `src/main.jsx` (`BrowserRouter` + `PortfolioProvider` + `ChatProvider`) → `src/App.jsx` (React Router routes) → `MainLayout`.
- `src/context/PortfolioProvider.jsx` loads `GET /api/portfolio` once through `src/services/portfolioService.js`; pages consume `src/hooks/usePortfolio.js`. Keep the context object, provider, and hook in separate files to satisfy Fast Refresh lint.
- `src/context/ChatProvider.jsx` owns the conversation, loads `GET /api/chat/:sessionId` in `useEffect`, and exposes actions through `src/hooks/useChat.js`. Only the anonymous session UUID goes in browser `localStorage`; chat UI components never call the API directly.
- `server/` is the only code allowed to call Supabase or Gemini. Keep `SUPABASE_SECRET_KEY` (or the legacy `SUPABASE_SERVICE_ROLE_KEY`) and `GEMINI_API_KEY` in `server/.env`; never use `VITE_` for secrets.
- Contact form state lives in `src/hooks/useContactForm.js`, rules in `src/utils/contactValidation.js`, and the controlled fields in `src/components/contact/ContactForm.jsx`. `POST /api/contact` revalidates in `server/src/services/contactService.js` and inserts into `contact_messages` (`message` stores the project description).
- `ValuePropositionPage` groups `value_propositions` by `category` (`service`, `problem`, `benefit`, `principle`) and reuses `ValueSection`/`ValueCard`; technologies come from `tech_stack` and are rendered by `ValueTechSection`. `POST`/`GET` contract changes for portfolio data must update `server/src/services/portfolioService.js` and the docs.
- `ProjectsPage` keeps category, technology, page, and open project state; `src/data/projects.js` owns pure filter/pagination helpers and `PROJECTS_PER_PAGE = 10`; `ProjectCard` is reused on Home, and `ProjectDetailPanel` opens from `?proyecto=<slug>`. `HomePage` composes the hero, metrics, featured projects, stack, services, and CTA from the same portfolio context.
- `npm --prefix server run db:check` runs `server/scripts/check-db.mjs` to verify all nine tables, migration columns, and project count against Supabase.
- Supabase is the source of truth. Do not add a duplicate `shared/` content module; schema and sample data live in `server/db/`.
- Chat persistence uses `chat_sessions` + `chat_messages`; `POST /api/chat` saves the user message before calling Gemini and saves the assistant reply afterward. The backend sends the last 16 messages and uses a 30-second AI timeout; the frontend `POST` timeout is 45 seconds.
- Styles: `src/styles/global.css`, `layout.css`, `components.css`, `pages.css`. No Sass, Tailwind, CSS modules, or UI kit.
- Data contracts and flows are documented in `docs/`. Update `docs/01-bitacora.md` at the end of each phase.

## Current state

- Phase 1 complete: folder structure, SQL schema/seed, `/api/health` and `/api/portfolio`, routes/layout, placeholder pages, documentation.
- Phase 2 complete: shared visual layout (`Header`, `Navbar`, `Footer`, `MainLayout`, `src/data/site.js`, responsive CSS). Home and other page content remain placeholder.
- Phase 3 complete: `StackPage` with technology cards, AI tools, studies, and a three-type timeline. Requires `experiences.type` and `tech_stack.icon`, plus rerunning `server/db/schema.sql` and `server/db/seed.sql`.
- Technology logos live in `public/tech/` as local SVG files; seed paths use `/tech/<name>.svg`.
- Phase 4 complete: chat backend (`/api/chat`) and frontend chat module are implemented. Supabase persistence and real Gemini replies were verified at API level; UI persistence/reload checks are still pending.
- Phase 5 complete: `ValuePropositionPage` includes the contact form, `useContactForm` owns validation state, and `POST /api/contact` validates again before inserting into `contact_messages`. The schema adds `last_name` and `phone`; a real insert returned `201`, but the visual flow is still pending.
- Phase 6 complete: value proposition page with services, problems, technologies, benefits, CTA, principles, and contact. `value_propositions.category` groups content; `ValueSection`/`ValueCard`/`ValueTechSection`/`ValueCta` keep the view reusable. Lint/build and category grouping tests pass; real Supabase data and visual review are pending.
- Phase 7 complete: Home content and project explorer. `HomePage` composes hero, metrics, featured projects, stack, services, and CTA. `ProjectsPage` has two combined filters, 10 items per page, pagination, and an accessible detail panel from `?proyecto=<slug>`. `server/scripts/check-db.mjs` verifies the schema and seed. Lint/build, pure helper tests, UI interaction tests, and 390 px layout diagnostics pass.
- Phase 8 in progress: real Supabase and Gemini connection verified. The schema and seed are applied: `db:check` reports 2 profiles (Yeison Lara and Bayron Daniel Saldana), 20 projects, 3 experiences, 2 education rows, 20 technologies and 13 value propositions, plus `profiles.phone` and `profiles.avatar_url`. `server/db/seed.sql` holds both real profiles, the Agrícola Himalaya experience, UNIAJC/La Inmaculada education and the support stack. The API, the five views and the 390 px layout were verified with real data; contact and chat were verified at API level.
- Next: test contact and chat from the UI (persistence after reload), confirm the By Marnin Mokeup and personal API experiences and the GitHub/LinkedIn links, then configure production CORS/API URLs.
- `server/.env` is not committed. Without valid Supabase credentials, `/api/health` reports `database: missing` and the data routes return `503 DATABASE_NOT_CONFIGURED`.
