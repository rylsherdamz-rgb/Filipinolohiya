# Filipinolohiya — BSCS 1-3

The technical words chosen by BSCS 1-3, each explained in Filipino and credited to the classmate who picked it, told as a scrolling story.

- **Kuwento:** a parallax hero where terms rise letter by letter (a new random set on every visit), then a scroll story where 54 dots become 162 picks, merge into 158 words and regroup by field.
- **Mga salita:** a sideways-scrolling gallery of ten words, then the full glossary with search, field filters, an A–Z bar and the `/` shortcut.
- **Wrapped:** pick your name to see your three words, your "uri" (type) and who shares it, and save it as a 1080×1920 image.
- **Ang klase:** all 54 students and their words; tap a name to open that student's Wrapped.
- **Data:** `lib/data.ts`. `ROSTER` holds each student and their three words (from the class sheet). `TERMS` holds the field and kahulugan for every word. Every word in `ROSTER` needs an entry in `TERMS`.
- **Brand:** tokens and logo files are in `public/brand/`.

Built with Next.js (static export), React, Motion and Lenis. Follows the system dark mode and reduced-motion settings.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Deployed to GitHub Pages by `.github/workflows/pages.yml` (it builds with `PAGES_BASE_PATH=/Filipinolohiya`) and to Vercel (served from the root).
