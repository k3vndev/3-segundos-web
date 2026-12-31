@AGENTS.md

## Stack

- Next.js 16 (App Router, Turbopack, `cacheComponents` and `partialPrefetching` enabled)
- React 19, TypeScript 5 (strict)
- Tailwind CSS 4, configured in CSS (no `tailwind.config.*`), loaded through `@tailwindcss/turbopack`
- Biome 2 for linting and formatting (no ESLint or Prettier)
- pnpm 10

## Commands

| Command | Description |
|---|---|
| `pnpm dev` | Next dev server + icon types watcher |
| `pnpm build` | Production build, including type checking |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Biome check |
| `pnpm format` | Biome format with write |
| `pnpm generate:icon-types` | Regenerate the icon map (requires Python) |

Run `pnpm lint` and `pnpm build` to verify changes. There is no test suite.

## Git workflow

- Merge feature branches into `main` with a merge commit, never a fast-forward, so each branch stays visible
  in the history graph (like a merged GitHub PR):

  ```sh
  git switch main
  git merge --no-ff <branch> -m "<message>"
  ```

- Write a new message for the merge commit that describes the branch's full implementation, instead of
  Git's default `Merge branch '...'` or the message of its last commit.

## Architecture

```
src/
  app/          Routes, root layout, globals.css (theme), animations.css (entry animations)
  components/   React components, re-exported from index.ts
  consts/       Constants: fonts.ts, icons.tsx (SVG source of truth)
  hooks/        Custom hooks, re-exported from index.ts
  types/        Shared types, re-exported from index.ts
  utils/        Helpers, re-exported from index.ts (includes cn)
py/generate_icons.py  Icon map generator
```

## Conventions

- Import through the path aliases: `@components`, `@consts`, `@hooks`, `@utils`, `@types`, and `@/*` for `src/*`. `@actions` and `@schemas` are reserved for `src/actions` and `src/schemas`, which don't exist yet.
- Folders use barrel files (`index.ts`). Re-export new modules from the folder's barrel.
- Merge conditional or overridable classes with `cn()` from `@utils`.

### Icons

1. Add the SVG as a named component (`export const Name = (props: Props) => ...`) in `src/consts/icons.tsx`.
2. `pnpm dev` regenerates the map automatically; otherwise run `pnpm generate:icon-types`.
3. Use it as `<Icon name='kebab-case-name' />` from `@components`.

Never edit `src/components/icons.tsx` by hand: it is generated. The generator treats every `export const` in `src/consts/icons.tsx` as an icon, so keep other exports out of that file.

## Animations

Entry animations on load or scroll, ported from the `1dosxtres` site.

- Use `<AnimateIn>` from `@components`. Props: `as`, `variant` (`up` by default, `down`, `left`, `right`,
  `fade`, `zoom`), `delay`, `duration`, `distance`, `index` (staggers list items) and `className`.
- Where a wrapper would get in the way (buttons, grid items), put `animation-in` on the element itself, plus an
  optional `animation-enter-*` and `ANIMATE_IN_DELAY_CLASSES[i]` from `@consts`, merged with `cn()`.
- `AnimationsObserver`, in the root layout, plays each element once it is in view, only on the first visit to a
  route.
- The styles are in `src/app/animations.css`, which `globals.css` imports: its `@utility` rules only work
  through that import.
- With `prefers-reduced-motion` nothing animates. Any new animation must be turned off in that media block too.
- Never animate an ancestor of the hero's glasses or of a `position: fixed` element: while it plays, its
  `filter` and `translate` cut the lens blur off the page and move fixed children with it.

## Scrolling

- `<SmoothScroll />`, in the root layout, smooths the mouse wheel with Lenis. Keep it subtle: no section
  snapping or scroll hijacking, and leave touch scrolling native.
  It only loads with a mouse or touchpad.
- `#id` links glide to their target through `scroll-behavior` in `globals.css`. Don't enable Lenis'
  `anchors` option: both would scroll at once.
- Both are off with `prefers-reduced-motion`.
- An element with its own scroll (a modal, a drawer) needs `data-lenis-prevent`.

## Code style

- Formatting (Biome): 2 spaces, 110 columns, single quotes (JSX too), no semicolons, no trailing commas,
  arrow parameters without parentheses when there is only one. Imports are sorted by Biome.
- **Components**:
  - Arrow functions with named exports: `export const Name = ({ ... }: Props) => ...`.
  - A local `interface Props`.
  - Files in kebab-case (`tab-tile.tsx`).
  - No default exports, except where Next requires them (`page.tsx`, `layout.tsx`).
  - `'use client'` only where there is state, effects or event handlers.
- **Page sections**:
  - One file per section in `src/components/pages/<page>/`, exported through its `index.ts`. The file has the
    clean name and the component adds `Section`: `pages/home/features.tsx` → `export const FeaturesSection`.
  - When a section grows, it becomes a folder with the same name holding the main file (kept clean) plus its
    subcomponents and helpers: `pages/home/features/features.tsx`, `feature-card.tsx`… Only sections
    live at the root of `pages/<page>/`; their pieces go in their folder.
  - `page.tsx` only lists the `*Section` components in order.
- **Images**: use `next/image` with `fill` and `sizes` for responsive images. Use `priority` for hero images, lazy-load the rest. All images must have `alt` text and `draggable={false}`. Use `aria-hidden` for decorative images.

## Tailwind classes and `cn()`

- Tailwind v4: utilities and theme live in `src/app/globals.css` (`@utility`, `@theme inline`). Use the
  arbitrary-variable syntax: `border-(length:--var)`, `translate-y-(--var)`, `-mb-(--var)`,
  `[--var:value]`.
- **Use `cn()`** (`import { cn } from '@utils'`, `clsx` + `tailwind-merge`) whenever classes are
  conditional or combined with a `className` prop. Do not concatenate class strings with template literals.

  ```tsx
  <button
    className={cn(
      'rounded-t-xl px-3.5 py-3.5 transition-[translate,color] duration-300 ease-out',
      isActive ? 'z-2 text-white' : 'z-0 text-white/60 hover:text-white',
      className
    )}
  />
  ```

  - Base classes come first, then conditionals (ternary or `cond && '...'`), then the external `className`
    last, so it can override them (`tailwind-merge` resolves conflicts).
  - For static classes use a plain string (`className='...'`); `cn()` isn't needed.
  - Maps of variants: `Record<Variant, ClassValue>` passed through `cn()`.
