# Bonheur Iraguha — Personal Portfolio

A responsive, animated one-page portfolio built with React, TypeScript, Tailwind CSS v4 and Vite.

## Run locally
```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Structure
- `src/components/` — one component per section (`Hero`, `About`, `Work`, ...) plus `ui.tsx` shared pieces
- `src/hooks/useSiteMotion.ts` — Lenis smooth scrolling, GSAP intro, scroll reveals, magnetic links
- `src/data.ts` — nav links, capabilities, process steps, contact details
- `src/index.css` — Tailwind import, theme tokens (colors, fonts, breakpoints), keyframes
- `legacy/` — the original HTML/CSS/vanilla JS version, kept for reference

## Animation
- Intro loading sequence
- GSAP entrance and scroll-triggered reveals
- Lenis smooth scrolling
- Animated process path
- Moving marquee, orbit and decorative motion
- Custom cursor and magnetic links
- Mobile navigation
- Reduced-motion accessibility support

Google Fonts are loaded online.

## Personalise before publishing
- Confirm the project descriptions and links.
- Add a real portrait if desired; none is fabricated in this version.
- Replace any project URL if your official destination differs.
- Add any additional projects, work samples, or verified achievements.
- Update the footer year when needed.
