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
- Contact form state lives in `src/hooks/useContactForm.js`, rules in `src/utils/contactValidation.js`, and the controlled fields in `src/components/contact/ContactForm.jsx`. The complete contact block (intro + form) is rendered inside `ChatPage` (`/chat#contacto`), not on the value proposition page. `POST /api/contact` revalidates in `server/src/services/contactService.js` and inserts into `contact_messages` (`message` stores the project description).
- `ValuePropositionPage` groups `value_propositions` by `category` (`service`, `problem`, `benefit`, `principle`) and reuses `ValueSection`/`ValueCard`; technologies come from `tech_stack` and are rendered by `ValueTechSection`. The page no longer renders the contact form. `POST`/`GET` contract changes for portfolio data must update `server/src/services/portfolioService.js` and the docs.
- `ProjectsPage` keeps category, technology, page, and open project state; `src/data/projects.js` owns pure filter/pagination helpers and `PROJECTS_PER_PAGE = 10`; `ProjectCard` is reused on Home, and `ProjectDetailPanel` opens from `?proyecto=<slug>`. `HomePage` composes the hero, metrics, featured projects, stack, services, and CTA from the same portfolio context.
- `npm --prefix server run db:check` runs `server/scripts/check-db.mjs` to verify all nine tables, migration columns, and project count against Supabase.
- Supabase is the source of truth. Do not add a duplicate `shared/` content module; schema and sample data live in `server/db/`.
- Chat persistence uses `chat_sessions` + `chat_messages`; `POST /api/chat` saves the user message before calling Gemini and saves the assistant reply afterward. The backend sends the last 16 messages and uses a 30-second AI timeout; the frontend `POST` timeout is 45 seconds.
- Styles: `src/styles/global.css`, `layout.css`, `components.css`, `pages.css`. No Sass, Tailwind, CSS modules, or UI kit.
- Data contracts and flows are documented in `docs/`. Update `docs/01-bitacora.md` at the end of each phase. `docs/08-guia-del-codigo.md` is the beginner-facing file map, glossary, data-flow walkthrough, and critical-line table.
- `experiences.profile_id` and `education.profile_id` are required FKs to `profiles`; the Stack view shows the owner badge and the chat prompt uses the name. The live DB has both columns and all rows assigned. Do not reassign rows without evidence: Yeison owns Servicios freelance, Agrícola Himalaya, By Marnin Mokeup (a personal project), IE Normal Superior la Inmaculada and UNIAJC 7.°; Bayron owns Suprapack, the personal API project, Instituto Ser Internacional Diamante and UNIAJC 6.°.

## Current state

- Phase 1 complete: folder structure, SQL schema/seed, `/api/health` and `/api/portfolio`, routes/layout, placeholder pages, documentation.
- Phase 2 complete: shared visual layout (`Header`, `Navbar`, `Footer`, `MainLayout`, `src/data/site.js`, responsive CSS). Home and other page content remain placeholder.
- Phase 3 complete: `StackPage` with three featured technology cards (React, Node.js and PostgreSQL), the AI tools panel (ChatGPT, Gemini API and OpenCode) and a work-experience timeline. The category groups, studies section and personal/academic timeline stages were later removed; only the 3 `work` experiences are rendered. Requires `experiences.type` and `tech_stack.icon`, plus rerunning `server/db/schema.sql` and `server/db/seed.sql`.
- Technology logos live in `public/tech/` as local SVG files; seed paths use `/tech/<name>.svg`.
- Phase 4 complete: chat backend (`/api/chat`) and frontend chat module are implemented. Supabase persistence and real Gemini replies were verified at API level and from the UI (send, reply, reload).
- Phase 5 complete: `useContactForm` owns validation state, and `POST /api/contact` validates again before inserting into `contact_messages`. The schema adds `last_name` and `phone`; a real UI submission returned `201`, showed the confirmation and cleared the form. The form was later moved from `ValuePropositionPage` to `ChatPage`.
- Phase 6 complete: value proposition page with services, problems, technologies, benefits, CTA, and principles. `value_propositions.category` groups content; `ValueSection`/`ValueCard`/`ValueTechSection`/`ValueCta` keep the view reusable. Verified with real Supabase data. The contact form now lives in the chat view.
- Phase 7 complete: Home content and project explorer. `HomePage` composes hero, metrics, featured projects, stack, services, and CTA. `ProjectsPage` has two combined filters, 10 items per page, pagination, and an accessible detail panel from `?proyecto=<slug>`. `server/scripts/check-db.mjs` verifies the schema and seed.
- Phase 8 complete: real Supabase and Gemini connection verified. `db:check` reports 2 profiles (Yeison Lara and Bayron Daniel Saldana), 20 projects, 5 experiences, 4 education rows, 21 technologies and 13 value propositions, plus `profiles.phone` and `profiles.avatar_url`. Both profiles have real avatars in Supabase Storage and `seed.sql` includes their URLs; the UI falls back to initials when a photo is missing. `seed.sql` mirrors the 5 experiences and 4 education rows. The Stack view renders three featured technology cards (React, Node.js and PostgreSQL), the AI tools panel, plus only the 3 work experiences, with no studies; Home counts only those 3 and replaces the studies metric with AI tools. UI tests passed for two profiles/avatars, mobile menu (`aria-expanded`, `Escape`), 390 px width, chat reply and reload persistence, and contact success. Test chat session and contact row were deleted afterward.
- Phase 9 complete: beginner readability pass and `docs/08-guia-del-codigo.md` (file map, glossary, data flow, critical-line table, professor Q&A). Documentation reconciled with the live counts.
- Phase 10 complete in code: `experiences.profile_id` and `education.profile_id` are required FKs, the seed assigns all 9 rows, the API returns `profileId`, and `ProfileBadge` marks each work-experience timeline stage. `schema.sql` migrates existing databases by content, and `db:check` rejects rows without an owner. SQL was validated in a temporary PostgreSQL and the live Supabase DB now has both columns populated. The studies block and `buildTimeline` were later removed from the UI.
- README complete: describes every view (including Stack and 404), lists per-view requirements and contact-form rules, documents the frontend/backend/database/chat/security parts, and includes an end-to-end setup and troubleshooting procedure.
- Next: replace the 20 sample projects with real ones, review dark mode visually, and configure production `CLIENT_ORIGIN`/`VITE_API_URL`. Remaining manual checks: 429/timeout, contact 502. The 2026-11-26 final audit passed projects pagination/filters/detail, stack timeline, value sections, 390 px on all five routes, chat clear from UI, and chat state after route change; the 2026-12-07 update added the third work experience and real AI tools, then reduced Stack to three featured technology cards plus the AI tools panel and the 3 work experiences with no studies, and moved the contact form into the chat view (`/chat#contacto`).
- `server/.env` is not committed. Without valid Supabase credentials, `/api/health` reports `database: missing` and the data routes return `503 DATABASE_NOT_CONFIGURED`.
