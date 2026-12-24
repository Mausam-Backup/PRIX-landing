# PRIX Landing Page (`prix-landing-page`)

Single repository containing both versions of the **PRIX** landing page (AI code review for GitHub Actions):

| Folder | Stack | Live / Run |
| --- | --- | --- |
| [`prix-html/`](./prix-html/) | Static HTML / CSS / JS (GSAP, ScrollTrigger, Lenis) | Served on GitHub Pages at [mausam5055.github.io/prix-landing-page/prix-html/](https://mausam5055.github.io/prix-landing-page/prix-html/) |
| [`prix-next/`](./prix-next/) | Code-split **Next.js 15 + React 19 + TypeScript** App Router | Live at [**prixai.xyz**](https://prixai.xyz) · `cd prix-next && npm install && npm run dev` |

## Quick Start

### Static HTML (`prix-html/`)
```bash
cd prix-html
npm run dev
```

### Next.js (`prix-next/`)
```bash
cd prix-next
npm install
npm run dev     # http://localhost:3000
npm run build   # Production build
```
