# Dr. Sahil Sohi — Deployment Bundle

## Included
- `src/` — Next.js App Router source, APIs, database schema, components, and styles
- `package.json` and `package-lock.json` — pinned dependency manifest and lockfile
- `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, and `drizzle.config.json`
- `.env.example` — safe environment variable template

## Intentionally excluded
- `.env` — contains local credentials and must never be committed or uploaded publicly
- `node_modules/` — restored deterministically using the lockfile
- `.next/` — generated output; Vercel creates it during deployment

## Local setup
```bash
npm ci
cp .env.example .env
# Set DATABASE_URL in .env
npm run build
npm run start
```

## Vercel setup
1. Import the project/repository in Vercel.
2. Add `DATABASE_URL` under Project Settings → Environment Variables for Production, Preview, and Development.
3. Use the detected defaults: `npm run build` for Build Command and Next.js for Framework Preset.
4. Deploy.

The production health endpoint is available at `/api/health` and verifies PostgreSQL connectivity.
