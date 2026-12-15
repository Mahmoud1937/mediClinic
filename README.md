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

The application currently renders an empty workspace. Feature folders remain empty while the backend API contracts and UI are being prepared.

## API configuration

Copy `.env.example` to `.env.local`, then set `VITE_API_BASE_URL` to the mediClinic backend URL once available. Restart Vite after changing environment variables.

## Source layout

- `src/app/`: app providers, router and query client.
- `src/features/`: the 17 ERD-derived module directories.
- `src/shared/`: shared API, components, hooks, schemas and utilities.
- `src/localization/`: language provider and English/Arabic resources.
- `src/layout/`, `src/navbar/`, `src/sidebar/`: reserved layout directories.
- `src/assets/` and `public/`: application assets.
