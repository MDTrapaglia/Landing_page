# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router pages and layouts; entry is `app/page.tsx`.
- `components/`: Reusable React components (Hero, BentoGrid, Experience, Skills, Footer).
- `lib/`: Site config and data (`lib/constants.ts`, `lib/data/*`).
- `public/`: Static assets (project images, CV).
- `start_all.sh` / `stop_all.sh`: Orchestration scripts for local dev (frontend 3020, backend 3021).
- `next.config.js`, `tailwind.config.ts`, `postcss.config.mjs`: Build and styling configuration.
- Nginx (production): `/etc/nginx/sites-available/matiastrapaglia_iot.conf` proxies `matiastrapaglia.space` to 127.0.0.1:3020 (frontend) and 3021 (API).

## Build, Test, and Development Commands
- `npm run dev`: Start Next.js dev server on 127.0.0.1:3020.
- `npm run build`: Production build.
- `npm run start`: Serve the production build on 127.0.0.1:3020.
- `npm run lint`: Run ESLint.
- `./start_all.sh`: Kill stale Next dev, free ports 3020/3021, start frontend (and optional backend) in background, then show initial log snippets.
- `./stop_all.sh`: Kill processes on 3020/3021.

## Coding Style & Naming Conventions
- TypeScript + React; favor functional components and hooks.
- Use Tailwind for styling; keep utility classes readable (group logically).
- Follow existing naming: PascalCase for components, camelCase for variables/functions.
- Run `npm run lint` before opening a PR; keep JSX/TSX formatted (Prettier defaults assumed).

## Testing Guidelines
- No automated test suite is present; add unit tests alongside code when introducing logic-heavy modules.
- Name tests after the unit under test (e.g., `Component.test.tsx`) and colocate where practical.
- For manual checks: `npm run dev` then hit `http://matiastrapaglia.space/` (or `http://localhost:3020/`) and verify key sections render.

## Commit & Pull Request Guidelines
- Write clear, imperative commit messages (e.g., `Add hero CTA link tracking`).
- Include a brief PR description: what changed, why, and how to verify (commands, URLs, screenshots if UI).
- Link related issues/tasks when applicable; note any follow-ups or known gaps.

## Security & Configuration Tips
- Environment: `.env.local` should define `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_URL` (defaults assume ports 3020/3021); do not commit secrets.
- Nginx: after config changes, run `sudo nginx -t && sudo systemctl reload nginx`.
- Processes: ensure ports 3020/3021 are free before starting; scripts already attempt cleanup. 
