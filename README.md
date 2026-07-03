# Mike World — mxramirez.com

A cinematic digital experience. Not a portfolio — a world.

## Quick start
```bash
npm install
npm run dev
```
Open http://localhost:3000

## The experience flow

```
Entrance (loading → ENTER MY WORLD)
  → Welcome (role reveal)
    → Choose Your Path (6 animated doors)
      → Portfolio  /  About  /  Services  /  Lab  /  MAYXZ  /  Contact
```

## Where to edit

| What              | File                          |
|-------------------|-------------------------------|
| All copy & data   | `src/data/content.ts`         |
| Projects          | `src/data/content.ts` → `projects[]` |
| Email / socials   | `src/data/content.ts` → `contactInfo` |
| 3D canvas colors  | `src/components/canvas/EntranceCanvas.tsx` |
| Design tokens     | `src/app/globals.css`         |

## Adding real project images

1. Add images to `/public/projects/` — e.g. `mayxz.jpg`, `revista-coffee.jpg`
2. In `src/components/sections/Portfolio.tsx`, find the `// REPLACE:` comment
3. Replace the placeholder `<div>` with:
   ```tsx
   import Image from "next/image";
   <Image src={`/projects/${project.slug}.jpg`} alt={project.title} fill className="object-cover" />
   ```

## Fonts

Currently on system-font fallbacks (sandbox can't reach Google Fonts).
On a real deploy, add to `layout.tsx`:
```tsx
import { Unbounded, Inter } from "next/font/google";
const unbounded = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: ["700","900"] });
const inter = Inter({ variable: "--font-body", subsets: ["latin"] });
```

## Custom cursor

Data attributes control the cursor state:
- `data-cursor="hover"` — ring turns electric blue
- `data-cursor-label="Visit"` — shows label inside ring

## Stack

Next.js 16 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP · React Three Fiber · Three.js · Lenis
