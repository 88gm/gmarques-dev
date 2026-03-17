# Retro Portfolio Site

A single-page personal portfolio website with a retro terminal aesthetic. Inspired by early 2000s hacker/console culture: dark background, monospace fonts, green/amber accents.

## Features

- **Persistent header** — developer name and title always visible above the tab bar
- **Four tabs** — Sobre Mim, Experiência Profissional, Habilidades, Contato
- **Retro tab effects** — 2-second animated loading bar on tab switch; blinking `_` cursor on active tab
- **Timeline** — work history grouped by company, ordered most recent first, each with role, period, and description
- **Skills** — tag/pill chips grouped into "Técnicas" and "Ferramentas"
- **Contact** — WhatsApp, email, GitHub, LinkedIn links
- **Responsive** — horizontal scrollable tab bar, usable at 375px+

## Stack

| Concern | Choice |
|---|---|
| Language | TypeScript 5.x (strict) |
| Framework | Vue 3.5 (`<script setup>`) |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 + `@tailwindcss/vite` |
| Persistence | None — purely static |

## Project Structure

```
portfolio/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── photo.jpg
└── src/
    ├── main.ts
    ├── style.css
    ├── App.vue
    ├── domain/
    │   └── types.ts          # All domain types
    ├── data/
    │   └── portfolio.ts      # All static content
    ├── composables/
    │   └── usePortfolio.ts
    ├── components/
    │   ├── TabBar.vue
    │   ├── TabItem.vue
    │   ├── DeveloperPhoto.vue
    │   ├── TimelineEntry.vue
    │   ├── SkillGroup.vue
    │   └── ContactLink.vue
    └── views/
        ├── AboutView.vue
        ├── ExperienceView.vue
        ├── SkillsView.vue
        └── ContactView.vue
```

## Getting Started

```bash
cd portfolio
npm install
npm run dev
```

```bash
npm run build    # production build
npm run preview  # preview production build
```

## Content

All personal content (name, bio, work history, skills, contact details) is hardcoded in [portfolio/src/data/portfolio.ts](portfolio/src/data/portfolio.ts). Swap in real data before deploying.

## Tab Effects

- Clicking a new tab shows a retro loading bar (fills left-to-right over 0.5 seconds) before revealing content
- Clicking mid-animation resets the timer for the newly selected tab
- Active tab label shows a blinking `_` cursor (500ms on/off) at all times, including during loading
