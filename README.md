# ExptJS

A portfolio site for a fictional JavaScript framework. Explore an interactive 3D mark, search a seven-part MDX guide, or edit a component in the playground.

![ExptJS homepage](public/social.png)

## Run locally

Use Node.js 24 and npm. Run these commands in the project root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Stop the development server before reinstalling dependencies on Windows.

## Explore

- **Home** — the folded X uses React Three Fiber. Reduced motion keeps the static SVG. Touch devices can opt into 3D.
- **Documentation** — edit articles in `src/content/docs` and register them in `src/config/docs.ts`. Shiki highlights code during the build.
- **Search** — press Ctrl+K or Cmd+K. Use the arrows and Enter to open a section. Recent searches stay in the browser.
- **Playground** — edit label, color, initial and step in place. The preview recognizes three templates and never evaluates arbitrary JavaScript. On small screens, Load Monaco opens the full editor.
- **Showcase and blog** — interactive examples connect to the playground and posts link to related guides.

The framework, installer, release history and benchmark data are illustrative. The site itself runs on React, TypeScript, Tailwind CSS and Vite.

## Production

```sh
npm run lint
npm run build
npm run preview
```

The Vite build generates HTML files with route-specific metadata in `dist`. Vercel serves extensionless URLs through `vercel.json`. Set the root to this directory, use the Vite preset, and publish `dist`.

For absolute URLs, the build uses `VITE_SITE_URL` or falls back to `VERCEL_PROJECT_PRODUCTION_URL`. Set the former to your public HTTPS origin when using a custom domain. Without either variable, the build omits the sitemap and absolute metadata. Rebuild after changing domains.

Check a direct visit to `/docs/api`, `/blog/motion`, `/playground`, an unknown route, `/robots.txt` and `/sitemap.xml` after deployment.
