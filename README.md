# Piyush Metangale — Portfolio

A premium, dark-mode developer portfolio built with **React (Vite)** and **Tailwind CSS**.
The design is themed around a code editor / terminal aesthetic — matching the
"Python Django Developer" identity — with a syntax-highlight-inspired accent
palette (ice cyan, lilac, honey, mint).

## ✨ Sections

- **Hero** — animated typewriter cycling through roles, rendered both as plain
  text and inside a live "code editor" mockup (`about_me.py`).
- **Skills** — responsive grid of skill badges with per-category hover glow
  and scale-up micro-interactions.
- **Experience & Education** — vertical "git log" style timeline. Click a
  commit node to expand details (responsibilities, coursework, AI research).
- **Projects (VILLA)** — full-bleed sunset-themed card with a slick hover
  reveal showing project highlights, tags and CTA buttons.
- **Contact** — floating-label form with an animated submit button
  (idle → spinner → checkmark).

## 🚀 Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## 🏗️ Build for production

```bash
npm run build
npm run preview
```

## 📁 Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Contact.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
tailwind.config.js
postcss.config.js
index.html
```

## 🎨 Customizing

- **Colors** — edit the `ice`, `lilac`, `honey`, `mint`, `bg`, `surface`,
  `border` and `muted` values in `tailwind.config.js`.
- **Roles in the typewriter** — edit the `ROLES` array at the top of
  `src/components/Hero.jsx`.
- **Timeline content** — edit the `timeline` array in
  `src/components/Experience.jsx`.
- **Skills list** — edit the `skills` array in `src/components/Skills.jsx`.
- **Contact links** — update the email/GitHub/LinkedIn links at the bottom of
  `src/components/Contact.jsx`.
- **Project card** — update copy, tags and links in
  `src/components/Projects.jsx`. Swap the SVG/gradient "sunset" scene for a
  real screenshot by replacing the background `div`/`svg` with an `<img>`.

## ♿ Notes

- All interactive elements have visible focus states via default Tailwind
  focus rings on inputs and links.
- Layout is fully responsive (mobile, tablet, desktop) using Tailwind's `sm`,
  `md`, and `lg` breakpoints.
