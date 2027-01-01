# Keynotes

Interactive keynote presentations built with React, Vite, and Three.js.

[![Deploy to GitHub Pages](https://github.com/learnermaker/keynotes/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/learnermaker/keynotes/actions/workflows/deploy-pages.yml)

## Live demos

| Keynote | GitHub Pages | Vercel |
|---|---|---|
| Do Robots Need to Think Like Humans? | [learnermaker.github.io/keynotes](https://learnermaker.github.io/keynotes/) | [keynotes-pi.vercel.app](https://keynotes-pi.vercel.app) |

## Keynote projects

| Folder | Topic | Duration | Status |
|---|---|---|---|
| [do-robots-need-to-think-like-humans](keynotes/do-robots-need-to-think-like-humans/) | Do Robots Need to Think Like Humans to Work in Our World? | 20:00 + appendix | ✅ Ready for IEEE RAS Kerala (Dec 2026) |



## Making a new keynote

Use the `developing-keynotes` skill in [.agents/skills/](.agents/skills/README.md). It follows the open Agent Skills format, so Codex, ChatGPT desktop and Gemini/Antigravity load it automatically in this repo. Claude Code needs a one-time link (see that README). The skill covers research and narrative first, then the deck.

## Features

- **Presenter view** with speaker notes, timing, and slide overview
- **Keyboard navigation** compatible with standard presentation clickers
- **Deep linking** to slides via URL hash
- **Offline mode** via single-file build (`npm run build:single`)
- **Print/PDF export** via `?view=print`
- **3D visualizations** with Three.js (lazy loaded)
- **Mobile support** with touch/swipe navigation

## Project conventions

Each keynote project keeps research, narrative, media assets, and presentation materials together. See each project's README for details.

## Author

**Jim Seelan** — [@learnermaker](https://github.com/learnermaker)
