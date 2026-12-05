# taciano.dev

Personal portfolio and online resume of Taciano da Hora, built with Next.js (App Router).

| Route        | Page                                   |
| ------------ | -------------------------------------- |
| `/`          | Portfolio (single page)                |
| `/curriculo` | Resume, printable on a single A4 sheet |

Both routes are fully static (`ensureStatic = "navigation"` in `app/layout.tsx`).

## Scripts

```bash
npm run dev     # development server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Structure

```
app/
  layout.tsx            Root layout: fonts, metadata, motion bootstrap script
  globals.css           Design tokens, base styles, motion and print hooks
  page.tsx              Portfolio route (composes the home sections)
  curriculo/page.tsx    Resume route
components/
  home/                 Portfolio sections (Hero, StatsStrip, About, Skills,
                        Experience, ExperienceTimeline, Contact, projects/)
  resume/               ResumeSheet, ResumeToolbar, PrintButton
  layout/               SiteHeader (nav + mobile menu), Logo
  ui/                   Shared primitives: Section, Card, TagList, ButtonLink,
                        MonoLabel, TechLabel, BitrixIcon
  motion/               MotionController, Counter, data-attribute helpers
hooks/
  usePageTransition.ts  Fade-out before navigating between routes
lib/
  content.ts            Single source of content for both routes
  types.ts              Content types
  format.ts             Period/number formatting and timeline geometry
  routes.ts             Route paths
  cx.ts                 Class name helper
```

## Conventions

- **Content:** all copy (in Portuguese) lives in `lib/content.ts`; code, types and
  comments are in English. Section anchors (`#sobre`, `#experiencia`…) and the
  `/curriculo` route stay in Portuguese because they are public URLs.
- **Styling:** CSS Modules next to each component; design tokens are CSS custom
  properties in `app/globals.css`.
- **Rendering:** components are Server Components by default. Only the header
  (mobile menu, page transition), `MotionController` and `PrintButton` run on
  the client.
- **Motion:** server components mark elements with the helpers in
  `components/motion/attributes.ts` (`reveal`, `grow`, `enter`); `MotionController`
  plays them. An inline script adds `html.motion` before first paint only when
  motion is allowed, so content is never hidden without JavaScript or with
  `prefers-reduced-motion`.
- **Experience timeline:** bar positions and periods are derived from each job's
  `start`/`end` dates; current jobs run until `timeline.asOf`.

## Content to-dos

- Replace the simplified Bitrix24 icon (`components/ui/BitrixIcon.tsx`) with the official logo, if available.
