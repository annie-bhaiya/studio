# Studio architecture

This is an independent static Astro application in `annie-bhaiya/studio`. A fresh clone must build without sibling directories. The dev server uses port 4324 at the root. Production uses https://divyansh.live/studio/.

- Define routes in `src/pages/`. Link to local pages with `import.meta.env.BASE_URL` plus the slug and a trailing slash. Astro prefixes imported assets automatically.
- Use `src/layouts/Layout.astro` for the document, header and initial theme. The local ThemeToggle component and print tokens mirror the main site. The shared origin keeps the stored theme consistent in production. Local ports have separate storage.
- Run `pnpm check`, `pnpm build` and `pnpm preview`. Check the production prefix and all generated asset paths. Keep generated files out of Git.
- The GitHub Pages workflow builds this repository on pushes to main. Use GitHub Actions as the Pages source. Only dist/ is published. The custom domain is inherited from the account site. Keep the repository name as the production base.
