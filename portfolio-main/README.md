# Mastan Shaik — Portfolio

Personal portfolio of **Mastan Shaik**, Java Developer and Software Engineer.
A fast, responsive, multi-page site built with **React 19**, **Vite** and **React Router**, deployed on **Vercel**.

**Live:** https://mastanshaik.vercel.app

---

## Tech stack

| Area        | Tools                                                     |
| ----------- | --------------------------------------------------------- |
| Framework   | React 19, React Router 7                                  |
| Build       | Vite 6                                                    |
| Styling     | Hand-written CSS design system (custom properties, light & dark themes) |
| Forms       | Formspree (AJAX contact form)                             |
| Hosting     | Vercel (SPA rewrites + asset caching in `vercel.json`)    |

No UI framework and no CSS library: every component and style is written from scratch.

## Features

- **Pages:** Home, About, Projects (with a case-study page per project), Skills, Services, Contact, 404
- **Light / dark theme:** follows the system setting by default and remembers the visitor's choice
- **Motion:** scroll-reveal animations, animated counters and typewriter roles, all respecting `prefers-reduced-motion`
- **Projects:** category filters and a detailed case study for each project (problem, solution, architecture, metrics)
- **Profile:** experience, education timeline, awards & publications, leadership
- **Contact:** AJAX form with success / error states and copy-to-clipboard for email and phone
- **SEO & sharing:** meta description, Open Graph / Twitter tags for link previews, web app manifest
- **Accessibility:** semantic markup, keyboard navigation, focus styles, ARIA labels

## Getting started

Requires **Node.js 18+**.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
├── public/                      # Static files served as-is
│   ├── images/
│   │   ├── achievements/        # Award & publication artwork
│   │   ├── profile/             # Profile, about and speaking photos
│   │   ├── projects/            # Project artwork
│   │   └── og.jpg               # Link-preview image
│   ├── favicon.svg · favicon.png · apple-touch-icon.png · icon-512.png
│   └── site.webmanifest
├── src/
│   ├── components/
│   │   ├── cards/               # ProjectPreview, AchievementCard
│   │   ├── common/              # Reusable UI: Icon, Logo, Reveal, SectionHead, Banner, CTA, ...
│   │   ├── layout/              # Navbar, Footer, ScrollUI (progress bar, back-to-top)
│   │   └── sections/            # Experience (shared by Home and About)
│   ├── data/
│   │   ├── portfolio.js         # All site content: profile, experience, skills, projects, ...
│   │   └── navigation.js        # Site navigation links
│   ├── hooks/                   # useInView, useCountUp, useTypewriter, useTitle
│   ├── pages/                   # One component per route
│   ├── styles/
│   │   ├── base/                # Design tokens, reset, typography, animations
│   │   ├── components/          # Buttons, cards, tags, experience
│   │   ├── layout/              # Navbar, banner, footer
│   │   ├── pages/               # Page-specific styles
│   │   ├── responsive.css       # Breakpoints
│   │   └── index.css            # Imports everything in cascade order
│   ├── utils/                   # Small helpers (motion preferences)
│   ├── App.jsx                  # Routes
│   └── main.jsx                 # Entry point
├── index.html                   # HTML shell, meta and social tags
├── vercel.json                  # Vercel build, SPA rewrites and caching
└── vite.config.js
```

## Updating content

All text lives in **`src/data/portfolio.js`**: profile, experience, education, skills, projects, achievements and services.
Edit that file and the whole site updates; no component changes are needed.
Images go in `public/images/` and are referenced by path, e.g. `/images/projects/goldenhour.svg`.

## Deployment

The site deploys to **Vercel** on every push to `main`:

1. Import the GitHub repository in Vercel. The Vite framework preset is detected automatically.
2. Build settings come from `vercel.json`: `npm run build`, output `dist/`.
3. `VITE_SITE_URL` in `.env` sets the absolute URLs used by link previews. Update it if the domain changes.

## Contact

- **Email:** shaikmastanvali0823@gmail.com
- **LinkedIn:** [linkedin.com/in/mastanshaik1](https://www.linkedin.com/in/mastanshaik1/)
- **GitHub:** [github.com/MASTAN45](https://github.com/MASTAN45)

---

© Shaik Mastan Vali. All rights reserved.
