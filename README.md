<div align="center">

# 👋 Mastan Shaik — Portfolio v2

**Java Developer · Spring Boot · REST APIs · React · MySQL**

A handcrafted, multi-page portfolio with real engineering case studies, built from scratch.<br/>
No UI kit, no CSS framework, no template. Only three runtime dependencies.

[![Live Site](https://img.shields.io/badge/Live-[[mastanshaik.vercel.app](https://mastanshaik-portfolio.vercel.app/)](https://mastanshaik-portfolio.vercel.app/)-000?style=for-the-badge&logo=vercel)]([https://mastanshaik.vercel.app](https://mastanshaik-portfolio.vercel.app/))
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)

[**🌐 Visit the site**]([https://mastanshaik.vercel.app](https://mastanshaik-portfolio.vercel.app/)) · [**💼 LinkedIn**](https://www.linkedin.com/in/mastanshaik1/) · [**🐙 GitHub**](https://github.com/MASTAN45)

</div>

---

## ✨ Why this portfolio is different

Most developer portfolios are a template with a new name on it. This one is a small, real codebase:

- 🧱 **Zero UI libraries.** Every component, animation and style is written by hand on top of React 19.
- 🗂️ **Content as data.** The whole site comes from one file, `src/data/portfolio.js`. To add a project, award or job, you edit data, not JSX.
- 📐 **Case studies.** Each project has its own page covering the problem, the solution, the architecture layers and key metrics.
- 🎨 **A real design system.** Design tokens in CSS custom properties drive the light and dark themes, the spacing, the type scale and the motion.
- ♿ **Built with accessibility in mind.** Semantic HTML, keyboard navigation, visible focus states, ARIA labels, and full support for `prefers-reduced-motion`.
- 🪶 **Lightweight.** The only runtime dependencies are `react`, `react-dom` and `react-router-dom`.

---

## 🖥️ What's inside

| Page | What it shows |
| --- | --- |
| **Home** | Hero with a typewriter tagline, animated stats, featured projects, experience |
| **About** | Story, education timeline, leadership, awards and publications |
| **Projects** | Filterable grid (Full-Stack / Java) |
| **Project Detail** | One case study per project: problem → solution → architecture → metrics |
| **Skills** | The tech stack, grouped by area |
| **Services** | What I offer: backend, full-stack, databases, DevOps, mentoring |
| **Contact** | AJAX form (Formspree) with success and error states, one-click copy for email and phone |
| **404** | A custom page for wrong links |

### Featured case studies

| Project | Stack | Links |
| --- | --- | --- |
| 🩸 **GoldenHour**: blood donor matching | Java, Spring Boot, React, TiDB/MySQL, MapLibre, Gemini, Docker | [Live](https://goldenhour-blood-donor-matching-sys.vercel.app/login) · [Code](https://github.com/MASTAN45/goldenhour-blood-donor-matching-System) |
| 🤖 **Mastry AI**: career coach | Next.js, React, Tailwind CSS, Clerk, Generative AI | [Live](https://mastry-ai-project.vercel.app/) · [Code](https://github.com/MASTAN45/Mastry-AI-Project) |
| 🏥 **AutoMedix**: hospital management | Java, OOP, Collections Framework | [Code](https://github.com/MASTAN45/HOSPITAL-MANAGEMENT-SYSTEM) |

---

## 🧠 Under the hood

```
             ┌──────────────────────────┐
             │  src/data/portfolio.js   │   ← single source of truth
             └────────────┬─────────────┘
                          │
        ┌─────────────────┼──────────────────┐
        ▼                 ▼                  ▼
   pages/*.jsx      components/*       hooks/*
   (one per route)  (cards, layout,    (useInView, useCountUp,
                     common UI)         useTypewriter, useTitle)
        │                 │                  │
        └────────► styles/ (tokens → base → components → pages → responsive)
```

**Custom hooks I wrote for this site:**

- `useInView`: triggers scroll-reveal animations with `IntersectionObserver`
- `useCountUp`: animates the stats when they scroll into view
- `useTypewriter`: types out the rotating roles in the hero
- `useTitle`: sets the browser tab title for each route

**Styling order:** `tokens.css` → `base.css` → components → layout → pages → `responsive.css`. Everything is imported once from `styles/index.css`, so the cascade order is predictable.

---

## 🚀 Run it locally

> Requires **Node.js 18+**

```bash
git clone https://github.com/MASTAN45/mastan-shaik-portfolio.git
cd mastan-shaik-portfolio
npm install
npm run dev        # http://localhost:5173
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Make the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

### Environment

Create a `.env` file in the project root:

```env
# Public URL of the deployed site (no trailing slash).
# Link previews on WhatsApp, LinkedIn and X need absolute image URLs.
VITE_SITE_URL=https://mastanshaik.vercel.app
```

---

## ✏️ Make it yours

1. Open **`src/data/portfolio.js`**.
2. Edit the profile, experience, education, skills, projects, achievements or services.
3. Put images in `public/images/` and reference them by path, for example `/images/projects/goldenhour.svg`.
4. Save. The site updates without any component changes.

---

## ☁️ Deployment

The site is hosted on **Vercel**, and every push to `main` triggers a new deploy.

- Build settings come from `vercel.json` (`npm run build` → `dist/`)
- SPA rewrites send every route to `index.html`, so deep links like `/projects/goldenhour` work
- Hashed files in `/assets/` are cached for one year (`immutable`)
- Clean URLs are on

---

## 🕰️ Evolution

| Version | Approach |
| --- | --- |
| **v0** | Static HTML, CSS and jQuery site with separate pages for blog, photography and services |
| **v1** | First React + Vite rewrite (classic UI) |
| **v2** *(current)* | Reworked architecture: a design-token system, modular CSS, custom hooks, data-driven case studies |

Earlier versions are kept in `backup/` for reference.

---

## 📬 Let's connect

<div align="center">

**Open to Java / Spring Boot / Full-Stack roles and collaborations.**

📧 shaikmastanvali0823@gmail.com &nbsp;·&nbsp; 💼 [LinkedIn](https://www.linkedin.com/in/mastanshaik1/) &nbsp;·&nbsp; 🐙 [GitHub](https://github.com/MASTAN45)

If this project gave you an idea, a ⭐ is appreciated!

<sub>© Shaik Mastan Vali. Designed and built from scratch.</sub>

</div>
