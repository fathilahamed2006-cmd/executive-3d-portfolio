# Executive 3D Portfolio & Digital Workspace — Fathil Ahamed

An interactive 3D portfolio set in a virtual executive office. React + TypeScript + Vite, Three.js via React Three Fiber and Drei, GSAP for interface and camera motion, Lucide icons. No other runtime dependencies.

## Run it

Requires Node 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # strict TypeScript check
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

The project was written without network access, so it has **not** been compiled or run yet. Run `npm run typecheck` and `npm run build` first and fix anything they report.

## Things to configure

| What | How |
| --- | --- |
| Contact form delivery | Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a service that accepts a JSON POST (for example a Formspree form URL). Without it the form validates, then offers a "send from your email app" link. It never shows a success message unless the server answered OK. |
| Profile photo | Put `profile.jpg` (or `.png`, `.webp`, `.jpeg`) in `src/assets/images/`. A monogram shows until then. |
| Project links | Add `github` / `live` to an entry in `src/data/projects.ts`. Buttons appear automatically. No repository or demo URL is invented. |
| Project screenshots | The project cards use abstract SVG previews because no screenshots exist yet. |

## Where things live

```
src/data/        All portfolio content (profile, skills, projects, achievements, experience)
src/scenes/      ExecutiveOffice (3D office), ProjectRooms (3D exhibition), shared/CameraRig
src/pages/       About, Skills, Projects, Achievements, Contact, Social (lazy-loaded)
src/components/  navigation, animations (Intro), ui, common
src/utils/       motion tokens, hash routes, WebGL detection, storage
```

Routes use the URL hash (`#/about`, `#/skills`, `#/projects`, `#/achievements`, `#/contact`, `#/social`, `#/explore/<project-id>`), so the build works on GitHub Pages.

## Motion and performance notes

- One controller moves the camera (`scenes/shared/CameraRig.tsx`): a single GSAP tween drives a state object, `useFrame` applies it. Hover parallax uses separate properties so it never fights a transition.
- The office renders on demand (only when something changes). The project rooms animate gently and fall back to on-demand rendering when reduced motion is on.
- Static shadows are rendered once and frozen. Books, keys, leaves and desk pods use instanced meshes. Mobile and tablet drop shadows, pendant lights and extra plants and cap pixel ratio.
- `prefers-reduced-motion` shortens or removes tweens. If WebGL is missing or fails, the site switches to a standard layout. The **3D on/off** button switches manually.
- GSAP ScrollTrigger isn't used because no page needed scroll-driven animation.

## Known limits

- Skill icons are Lucide glyphs (for example a generic cube for Three.js), not official brand logos. Swap in brand SVGs if you want exact logos.
- The Google Font (Manrope) loads from Google Fonts; a system font is used if it can't load.
