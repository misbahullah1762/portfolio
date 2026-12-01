# Cybersecurity Portfolio — Misbah ullah

A modern, responsive cybersecurity portfolio website built with **React JS**, **JavaScript**, and **Tailwind CSS**. Designed for static hosting (GitHub Pages, Netlify, Vercel) with no Python or server-side backend required.

## Tech Stack
- **React JS** — Reusable UI components (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Portfolio`, `TargetRoles`, `Contact`)
- **JavaScript** — Interactive navigation and data-driven rendering
- **Tailwind CSS** — Dark navy/slate cybersecurity theme, responsive layout, and clean typography
- **Vite** — Fast local development and static production builds

## Project Structure
```text
portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Portfolio.jsx
        ├── TargetRoles.jsx
        └── Contact.jsx
```

## Run Locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build for Static Hosting
```bash
npm run build
```
The production-ready static files are generated in the `dist/` folder.

## Before Publishing
1. Update `linkedinUrl` and `email` in `src/data/portfolioData.js` with your verified links.
2. Replace screenshot placeholders in `src/data/portfolioData.js` with sanitized screenshots from your authorized labs.
3. Keep sensitive information, real targets, and credentials out of public repositories.
