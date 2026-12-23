# Sunayan Duwal, Portfolio

An editorial portfolio for Sunayan Duwal, a computer engineering undergraduate at Khwopa College of Engineering. It uses a burgundy, cream, and black palette, hand-drawn SVG illustrations, and oversized Bricolage Grotesque typography.

## Stack

- React 19 and TypeScript (strict)
- Vite 7, built as a single self-contained `dist/index.html`
- Tailwind CSS v4, with design tokens in `src/index.css`
- React Router (`HashRouter`) for the multi-page structure
- Motion (`motion/react`) for the mobile menu transition
- Self-hosted fonts: Bricolage Grotesque (display), Manrope (body), Caveat (handwritten notes)

## Pages

| Route | Content |
| --- | --- |
| `/` | Name-led hero, About preview, Projects preview, Experience preview, Contact |
| `/about` | Background, education, technical skills, interests |
| `/projects` | Six projects in an alternating editorial showcase |
| `/experience` | Leadership and organising roles |
| `/contact` | Email, WhatsApp, LinkedIn, GitHub |

## Commands

```bash
npm install
npm start          # local development server (same as npm run dev)
npm run dev        # local development server
npm run build      # production build to dist/ (run `npx tsc --noEmit` separately for type checking)
npm run preview    # serve the production build locally
npx tsc --noEmit   # type check only
```

The production build writes `dist/index.html`, a single file with all scripts, styles, and fonts inlined. It can be opened directly or served by any static host.

## Editing content

All personal content lives in `src/data`. Components do not hard-code facts.

| File | What it controls |
| --- | --- |
| `src/data/personal.ts` | Name, title, institution, email, WhatsApp number, GitHub and LinkedIn URLs, the statement and background paragraphs |
| `src/data/projects.ts` | Project entries (title, summary, problem, approach, highlights, technologies, `repoUrl`, illustration key) |
| `src/data/experience.ts` | Roles, organisations, periods, and bullet points |
| `src/data/education.ts` | Degree, institution, period, and coursework |
| `src/data/skills.ts` | Grouped technical skills |
| `src/data/navigation.ts` | Navigation links and the footer tone for each route |

Types are defined in `src/types/content.ts`.

### Changing personal information

Edit `src/data/personal.ts`. For WhatsApp, `whatsappNumber` must be the international number with no `+` or spaces. The current value assumes the Nepal country code (977) on the mobile number from the resume. Confirm this before publishing.

### Adding a project

1. Add an entry to `projects` in `src/data/projects.ts`.
2. Set `art` to one of the existing keys (`hate-speech`, `quantrag`, `ingestion`, `esia`, `meetingmind`, `phishing`), or add a new illustration to `src/components/illustrations/ProjectArt.tsx` and extend the `ProjectArtKey` type.
3. Set `repoUrl` only if the repository is publicly accessible. Omit it otherwise.

### Updating experience

Edit `src/data/experience.ts`.

### Updating illustrations

Illustrations are inline SVG React components:

- `src/components/illustrations/HeroArt.tsx`: eye (follows the pointer on fine-pointer devices), network sketch, brushstroke
- `src/components/illustrations/StudyArt.tsx`: laptop sketch (About), envelope sketch (Contact)
- `src/components/illustrations/ProjectArt.tsx`: one artwork per project

Shared roughening filter: `sketch-rough` in `HeroArt.tsx`.

## Contact form

The site has no contact form. The form would need server-side handling, for example Resend with a server action or route, and that requires a backend and a secret API key. The direct contact methods (mailto, WhatsApp, LinkedIn, GitHub) work without any configuration. If you want a form later, it needs a server environment and a `.env` file with the email provider key. Never commit that key.

## Routing and deployment

The app uses `HashRouter`, so URLs look like `/#/about`. This works for direct access, refreshing any route, and back and forward navigation on any static host, including the single-file build. To use clean URLs on Vercel, switch to `BrowserRouter` in `src/App.tsx` and add a `vercel.json` rewrite that sends all paths to `index.html`.

### Deploying to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel. Framework preset: Vite.
3. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

Canonical URLs, a sitemap, and Open Graph image URLs need the final domain. Add them once it is known.

## Accessibility

- Skip link to the main content
- Semantic landmarks (header, nav, main, footer) and a single `h1` per page
- Mobile menu is a dialog with focus trap, Escape to close, and focus returned to the trigger
- Visible focus outline in the current text colour
- Decorative SVG marked `aria-hidden`
- `prefers-reduced-motion` disables CSS animation and the pointer-tracking eye
- External links open in a new tab with `rel="noopener noreferrer"` and an announced hint

## Content sources

Content comes from the resume supplied by the owner and from public GitHub READMEs and repository contents. Results are quoted only where a README or resume documents them. The Hate Speech Detection paper is in preparation, so it has no link. The ESIA Compliance Checker repository is not publicly reachable, so it has no link either.
