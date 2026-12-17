# mediClinic

React + Vite + Tailwind CSS project setup.

## Run locally

Use Node.js 22 (22.13+) or Node.js 24+.

```powershell
npm install
npm run dev
```

## Checks

```powershell
npm run lint
npm run build
npm run preview
```

## Included

- React 19, Vite 8, Tailwind CSS 4 and ESLint.
- React Router, TanStack Query and Axios.
- React Hook Form, Zod and the Zod form resolver.
- i18next / react-i18next with English and Arabic resource folders.
- Lucide icons and React Hot Toast.

The application includes the authentication screens and clinic overview components, with local design previews while backend API contracts are being prepared.

## Clinic overview

- `/clinic/overview`: new clinic setup.
- `/clinic/overview/setup`: setup in progress.
- `/clinic/overview/running`: compact setup checklist for a running clinic.

The shared clinic layout includes the sidebar, top bar, language switch, theme switch and search. Setup cards accept completion IDs and action callbacks; the preview routes display step information and do not save setup data to a backend. The collapsed sidebar and mobile layouts use the same components.

The Figma references are in `docs/figma/clinic-overview-setup`, and resolved design tokens are in `src/shared/styles/clinic-tokens.css`.

For browser checks, run Vite and Chrome with a debugging port (`9223` by default), then run `node scripts/verify-clinic.mjs`. The check covers the three setup states, static asset geometry, search, keyboard shortcut, dependency locking, dialogs, sidebar collapse, theme, RTL, and mobile overflow. Screenshots are saved in the system temporary directory.

## API configuration

The Appointments module is available from the sidebar or `/clinic/appointments`, with list/calendar views, booking, details and action dialogs. It uses persistent local sample data; no backend writes or external messages are sent. See `docs/figma/appointments/README.md` for routes and verification.

Copy `.env.example` to `.env.local`, then set `VITE_API_BASE_URL` to the mediClinic backend URL once available. Restart Vite after changing environment variables.

## Source layout

- `src/app/`: app providers, router and query client.
- `src/features/`: the 17 ERD-derived module directories.
- `src/shared/`: shared API, components, hooks, schemas and utilities.
- `src/localization/`: language provider and English/Arabic resources.
- `src/layout/`, `src/navbar/`, `src/sidebar/`: reserved layout directories.
- `src/assets/` and `public/`: application assets.

## Clinic profile

Open `/clinic/profile` from Administration or the Clinic profile setup step. The feature follows the admin-dashboard folders: `pages`, `components`, `hooks`, `services`, `schema`, `constants`, and `styles`. Editing, logo upload/removal, validation, local persistence, change history, RTL and mobile layouts are included. Figma state previews and the data boundary are documented in [Clinic Profile](docs/figma/clinic-profile/README.md).
