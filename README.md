# LifeBeyondJEE

Static student resource for lifebeyondjee.in. React renders HTML at build time with TypeScript and esbuild. No hydration, database, credentials or backend are required. Node 22.17+ and npm are recommended.

## Local setup

Run `npm ci` and `npm run dev`. Open http://127.0.0.1:48219 and reload after edits. Stop dev before running a separate preview. Use `npm run build` then `npm run preview` for a fixed build. The local server binds to loopback. PORT overrides the default but browser tests use 48219.

Run `npm run check`, `npm run lint`, `npm run build` and `npm test`. With the preview running and Chrome installed, run `npm run qa` and `npm run perf`. The browser suite writes local screenshots in qa/. It covers six viewport widths, zoom, menu, guide filtering, keyboard focus, calculator outputs, event privacy, copy fixtures, HTTP responses and axe. Performance measurements are synthetic.

## Editing

- src/pages.tsx registers routes and publication flags. src/articles.tsx holds guide sections. Cite primary sources and update review dates only after checking affected pages. Dates currently share the initial editorial snapshot in src/referrals.json and the formatted label in pages.tsx. Split out per-page dates for subsequent independent updates.
- src/referrals.json is the owner snapshot. src/model.ts controls release decisions. Keep independent gates for current evidence, destination, provider permission, approved cohort, benefit, checkout steps and review dates. Enter an approved link verbatim, add steps and public conditions, set verifiedAt and expiresAt as appropriate and change publication only after verification. Rebuild at every expiry and at least daily during active campaigns. Static HTML cannot expire itself. Check eligibility weekly and before each intake. Keep SSB hidden until sourced UG material is ready.
- Use src/design-tokens.json and the supplied public SVGs. The study desk is generated editorial imagery. It depicts no real student or campus. The student perspective is adapted from the prior SST site. The public GitHub issue tracker is the correction channel. Never collect personal details.
- Vercel builds dist using vercel.json. VERCEL_ENV controls indexing and analytics. Only production builds allow indexing on published pages. Enable system environment variables. VITE_GA_MEASUREMENT_ID optionally overrides the existing public GA4 measurement ID. Analytics only loads on the apex, respecting Do Not Track. Preview events remain in memory. Disable automatic duplicate GA events and form tracking before launch. No PostHog tracking is added.
- See [release notes](docs/RELEASE.md) before changing hosts. Never deploy a local preview build as production.
