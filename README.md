# Filipinolohiya — BSCS 1-3

The technical words chosen by BSCS 1-3, each explained in Filipino and credited to the classmate who picked it.

- **Hero:** a parallax opening where terms rise letter by letter (a new random set on every visit).
- **Mga salita:** all 158 words, A to Z, as one long sideways row of cards that moves as you scroll down, with a letter and progress meter.
- **Glosaryo:** search, field filters, an A–Z bar and the `/` shortcut. Tap a classmate's name to see only their words.
- **Ang klase:** all 54 students and the three words each one chose.
- **Data:** `lib/data.ts`. `ROSTER` holds each student and their three words (from the class sheet). `TERMS` holds the field and kahulugan for every word. Every word in `ROSTER` needs an entry in `TERMS`.
- **Brand:** tokens and logo files are in `public/brand/`.

Built with Next.js (static export), React, Motion and Lenis. Type: Bricolage Grotesque for display, Archivo for interface text, Source Serif 4 for meanings and introductions. Follows the system dark mode and reduced-motion settings.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Deployed to GitHub Pages by `.github/workflows/pages.yml` (it builds with `PAGES_BASE_PATH=/Filipinolohiya`) and to Vercel (served from the root).

## CI/CD

GitHub Actions, in `.github/workflows/`:

- **`ci.yml`** runs on every pull request and every branch except `main`: `npm ci`, a type check, and the production build. On pull requests it then deploys a Vercel preview and posts the link as a comment.
- **`deploy.yml`** runs on every push to `main`: the same check, then GitHub Pages and Vercel production in parallel. Nothing deploys if the check fails.
- **`dependabot.yml`** opens a weekly pull request for npm updates and a monthly one for Actions; CI checks each one.

Run the same check locally with `npm run check`.

The Vercel jobs need one secret and two variables in the repository settings (Settings → Secrets and variables → Actions). Without them those jobs skip and GitHub Pages still deploys.

| Name | Kind | Value |
|---|---|---|
| `VERCEL_TOKEN` | secret | a token from vercel.com/account/tokens |
| `VERCEL_ORG_ID` | variable | `orgId` in `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | variable | `projectId` in `.vercel/project.json` |
