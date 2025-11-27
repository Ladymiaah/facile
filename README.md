# Facile

A small Next.js 13 (App Router) TypeScript project.

**Description:**

- Simple landing/layout application using the `app/` directory. Includes components such as `Header.tsx` and `HeroSection.tsx`.

**Technologies:**

- **Framework:** Next.js 13 (App Router)
- **Language:** TypeScript
- **Styling:** CSS (global styles in `app/globals.css`)
- **Icons:** `lucide-react`

**Prerequisites:**

- Node.js (recommended LTS)
- npm

**Install:**

```powershell
npm install
```

**Run (development):**

```powershell
npm run dev
```

**Build (production):**

```powershell
npm run build
npm run start
```

**Available scripts** (from `package.json`):

- **dev:** start the development server (`next dev`)
- **build:** build the production app (`next build`)
- **start:** start the production server (`next start`)
- **lint:** run ESLint (if configured)

**Project structure:**

- `app/` : Application source using the App Router
  - `globals.css` : Global stylesheet
  - `Header.tsx` : Header component
  - `HeroSection.tsx` : Hero section component
  - `layout.tsx` : Root layout
  - `page.tsx` : Root page
- `public/` : Static assets
- `next.config.ts` : Next.js configuration
- `tsconfig.json` : TypeScript configuration
- `package.json` : Project scripts and dependencies
