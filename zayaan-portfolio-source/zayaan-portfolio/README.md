# Zayaan Moosa K.T. – Portfolio

React 19 + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Deploy

Full GitHub + Vercel walkthrough: see **DEPLOYMENT.md**.
Requires Node.js 20.19 or newer. No environment variables are needed.

## Editing content

All text, numbers and links live in `src/data/cv.js`, taken from the CV.
Update that one file and every section follows. The downloadable CV is
`public/Zayaan_Moosa_KT_CV.pdf`; replace it with a newer PDF of the same name.
The hero portrait is `public/images/zayaan-portrait.png` (original) with a
pixel-identical lossless `zayaan-portrait.webp` copy that loads first.

## Structure

```
src/
  data/cv.js            single source of truth (from the CV)
  components/
    ui.jsx              Container, SectionHeading, Button, Reveal
    Nav.jsx             sticky nav, active-section indicator, mobile menu
    Hero.jsx            name, headline, intro, CTAs, scroll cue
    About.jsx           two-column intro + verified stats
    Experience.jsx      internship, key figures, market-share bar
    Projects.jsx        two project cards with expandable details
    Skills.jsx          three skill groups
    Education.jsx       education timeline + certifications
    Contact.jsx         closing CTA, contact details, footer
  lib/cvDownload.js     CV download fallback for sandboxed previews
```
