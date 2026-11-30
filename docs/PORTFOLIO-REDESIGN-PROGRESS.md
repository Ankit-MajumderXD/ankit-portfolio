# Portfolio redesign: progress checkpoint

_Last updated: 30 Nov 2026. Branch: `feature/remotion-intro`. Nothing committed, pushed or deployed._

## Status at a glance

| Feature | State |
| --- | --- |
| Floating 3D hero portrait | Done, browser-tested |
| Frosted Folder projects showcase | Done, browser-tested |
| New "portfolio-hero" layout (big name + pill portrait) | Done, browser-tested |
| Owner visual review | **Not done yet** |
| Commit | **Not done**: changes are uncommitted on purpose |

The site typechecks, lints and builds (`npm run build`) with these changes.

> **Heads-up:** this branch also holds separate, unfinished **Remotion intro video** work
> (`remotion.config.ts`, `src/remotion/`, `scripts/voiceover/`, `.env.example`, and edits to
> `package.json`, `package-lock.json` and `.gitignore`). None of that belongs to this redesign. Keep
> the two apart when committing (see "Committing" below).

## Stack facts (differ from the original brief)

- **Vite + React 19 + React Router 7 + Tailwind 4**, not Next.js. No `"use client"`, no `@/` alias:
  import with relative paths.
- Components live in `src/components/ui/`.
- Animation: `framer-motion` 12 (already installed). **No new npm dependencies were added.**
- Global `<MotionConfig reducedMotion="user">` is in `src/main.tsx`.

## Files changed by this redesign

| File | Change |
| --- | --- |
| `src/components/ui/FloatingPortrait.tsx` | **New.** Floating, scroll-rotating 3D wrapper for the portrait. |
| `src/components/ui/portfolio-hero.tsx` | **New.** Stacked giant name, `BlurText`, pill portrait, tagline, scroll cue. |
| `src/components/ui/frosted-folder-lookbook.tsx` | **New.** Frosted Folder component, adapted for project cards. |
| `src/sections/Hero.tsx` | Rewritten to use `PortfolioHero`; intro paragraph, CTAs and facts row kept below it (`id="intro"`). |
| `src/components/Projects.tsx` | Old card grid replaced by the folder; section header unchanged. |
| `src/index.css` | Added the `portrait-float` and `portrait-shadow` keyframes and `--animate-*` tokens inside `@theme`. |
| `src/main.tsx` | Added `@fontsource/jetbrains-mono/latin-700.css` (bold weight for the hero name). |

## 1. Floating portrait (`FloatingPortrait.tsx`)

**Do not revert. It works and has been tested.**

- Wraps the existing `src/assets/profile-portrait.webp`. The image, crop and proportions are unchanged.
- **Idle float:** CSS keyframes (`animate-portrait-float`, 7s) on its own layer, using `translate`
  only. Amplitude comes from `--float`: 5px on mobile, 10px from `lg`.
- **Scroll rotation:** `useScroll` on the hero section (`offset: ["start start", "end start"]`),
  smoothed with `useSpring` (stiffness 120, damping 26, mass 0.6), mapped by `useTransform`.

  | | Desktop (≥1024px) | Mobile / tablet |
  | --- | --- | --- |
  | rotateY | −6° → −38° | −3° → −16° |
  | rotateX | 2° → 6° | 1° → 3° |
  | parallax y | 0 → 90px | 0 → 28px |
  | scale | 1 → 0.94 | 1 → 0.97 |
  | perspective | 1400px | 1100px |

  The breakpoint is read with `matchMedia` through `useSyncExternalStore`.
- **Lighting:** a shading gradient and a sheen move across the face as it turns. An optional contact
  shadow sits below it.
- **Props:** `sectionRef`, `children`, `radiusClassName` (default `rounded-panel`; the hero passes
  `rounded-full`), `floorShadow` (default `true`; the hero passes `false`).
- **Reduced motion:** renders a static wrapper with no float and no rotation.
- **No scroll-jacking:** there are no wheel or touch listeners, and native scrolling is untouched.

## 2. Hero layout (`portfolio-hero.tsx`)

Adapted from the pasted "portfolio-hero" component. Its own header, menu and theme toggle, and its
forced `dark` class, were **removed**: the site's Navbar and ThemeProvider already handle those.

- **Name:** "ANKIT / MAJUMDER" in JetBrains Mono 700, `text-accent`. That is deep olive in light mode
  for contrast and Acid Lime in dark mode; the original `#C3E41D` is mapped to the site token. Size:
  `clamp(3.5rem, 19vw, 13rem)`.
- **Pill portrait:** sized in `em` of the name, so it scales with it, and wrapped in `FloatingPortrait`.
- **`BlurText`:** reveals segment by segment. Screen readers get plain text through `sr-only`, and the
  animated letters are `aria-hidden`. Shown instantly under reduced motion.
- **Tagline:** "AI Engineer · Builder · Problem Solver". The chevron is a `Link` with
  `state={{ scrollTo: "intro" }}`, handled by `ScrollManager`.
- **Height:** 80svh on mobile, 100svh from `md`. The `#intro` block has `pt-24 md:pt-28`, so the
  scroll cue lands clear of the fixed navbar.

## 3. Frosted Folder (`frosted-folder-lookbook.tsx`)

**Source:** the original component was pasted into the Claude Code chat. **The integrated, adapted
copy now lives in the repo at `src/components/ui/frosted-folder-lookbook.tsx`, which is the source
of truth.**
The brief expected a reference copy at `~/Desktop/frosted-folder-lookbook.txt`. That file **was
never found on disk** (checked 28 Nov), and it is **not needed** to resume. Save it there only if
you want to diff against the untouched original.

**Kept verbatim:** spring physics (`step`), layout (`layoutFor`), pose maths, frosted cover, sheen,
paper clip, binder clip, spine, chrome wordmark, pointer tilt, closed-folder hover lift, open-card
hover lift, Escape to close.

**Adapted:**
- **Removed:** `"use client"`, and the default fashion images loaded from a third-party URL. `sheets`
  is now required.
- **New sheet fields:** `href` (a react-router `Link`, stretched over the card), `linkHint`,
  `description` (clamped to 2 lines and hidden on phones), `tags` (first 3; labels that don't fit
  drop out rather than being cut off), `focus`, `imageWidth`, `imageHeight`.
- **Fonts:** the site's Inter and JetBrains Mono.
- **Accessibility:**
  - Cards are `inert` and `aria-hidden` while closed.
  - The toggle button is first in the DOM, so Tab goes from it straight into the cards. It has
    `z-index: 10` so it stays clickable above the folder layer.
  - The cover title is a `<p>`, so there is no stray heading.
  - Focus outline on cards.
- **Lint fix:** the curried hover handler was split into two plain handlers. This satisfied the
  `react-hooks/refs` rule and changed no behaviour.

**Usage in `Projects.tsx`:**
- **Stage:** a dark `#0e1011` panel in both themes (`rounded-panel`), tint `#62c8d4`, height
  `clamp(620px, 86svh, 860px)`.
- **Labels:** "Open projects" / "Close projects".
- **Cover text:** "Selected Work", "Featured products · 04", "AI · Product · Web", "Ankit Majumder",
  wordmark "Works".

### Projects used (from `src/data/projects.ts`, unchanged)

| # | Project | Status | Image | Case study |
| --- | --- | --- | --- | --- |
| 01 | Chõra | Concept | `assets/projects/chora.webp` | `/projects/chora` |
| 02 | Astro Rescue AI | In Development | `assets/projects/astrotrack.webp` | `/projects/astro-rescue-ai` |
| 03 | Miro Fish Assistant | Research & Prototype | `assets/projects/mirofish.webp` | `/projects/miro-fish` |
| 04 | Fidus : Health & Trust | In Development | `assets/projects/fidus.webp` | `/projects/fidus` |

CodeCampus, EPCare and KolamAI were **deliberately not used**: there is no data for them in this
repo. Add them only with real descriptions, tech, status and images.

## Browser testing done (headless Chromium via Playwright, 28 Nov)

Viewports: 1440×900 desktop, 820×1180 tablet (touch), 390×844 mobile (touch), plus
reduced motion and dark theme.

- **Portrait:** rotation follows scroll (desktop ≈6° → 18° → 32°; mobile ≈3° → 6° → 10°). Static
  under reduced motion.
- **Hero:** the name fits at every size (1120 / 754 / 350px wide); bold 700 loads; the pill keeps its
  proportions; the scroll cue lands on `#intro`, clear of the navbar.
- **Folder:**
  - Opens from the button and from clicking the folder. Closes from the button and with Escape.
    `aria-expanded` and the button label update.
  - All 4 cards stay inside the stage: 1 row on desktop and tablet, 2×2 on mobile.
  - Hover lifts a card; clicking a card navigates to its case study.
  - Closed: 0 focusable links. Open: 4. Tab order: button → Chõra → Astro Rescue AI → Miro Fish →
    Fidus.
- **Everywhere:** 0px horizontal overflow and no console errors.
- **Checks:** `tsc` and `eslint src` are clean, and `npm run build` passes. It warns about a chunk
  over 500 kB, which was not checked against the state before these changes.

**Re-verified 30 Nov** (headless Chromium, 1440×900 desktop and 390×844 mobile touch, plus reduced
motion): 35/35 checks pass. The portrait rotates with scroll (desktop −6° → −16.6°, mobile
−3° → −6.8°), returns to its start pose when scrolled back, and is static under reduced motion. The
folder opens and closes, Escape works, the 4 cards stay inside the stage, all 4 screenshots load,
the links point to the 4 case studies, and a card click navigates. No overflow and no console
errors. `tsc`, `eslint src` and `npm run build` are clean, with the same >500 kB chunk warning.
`~/Desktop/frosted-folder-lookbook.txt` is still not on disk.

**Not tested:** real devices (iOS Safari, Android Chrome), Firefox, an actual screen reader, or
Lighthouse / CLS numbers.

## 4. Visual makeover (30 Nov)

Editorial pass over the whole homepage. The hero portrait, name, Frosted Folder, routes and
case-study links are unchanged.

**Assets used** (optimised WebP copies in `src/assets/`; the originals in `~/Desktop/Ankit Assets`
are untouched):

| Source file | Used as |
| --- | --- |
| `7.jpeg` | About image (`about/veni-vidi-vici-{480,720,960}.webp`, served via srcset). Replaced 8.jpeg at Ankit's request; 8.jpeg is no longer used. |
| `1`–`6`, `11.jpeg` | Moodboard section (`moodboard/mood-*.webp`) |
| `Chora.jpeg`, `Astro.jpeg`, `Miro Fish.jpeg`, `Fidus.jpeg` | New project covers (`projects/*-cover.webp`), also shown in the case-study heroes |
| `Fields of interest .jpeg` | Contact visual (`contact/reaching-hands.webp`), desktop only |
| `9.jpeg` | Personal mark in the footer (`brand/mark.webp`) |
| `10.jpeg` | Community emblem (`brand/community-mark.webp`). Which community it belongs to wasn't specified, so it's not tied to a named organisation. |

**Not used:**
- **Ansari.png:** not Ankit.
- **8.jpeg:** removed from About at Ankit's request.
- **New Mirna:** not requested.
- **Old covers:** `projects/chora|astrotrack|mirofish|fidus.webp` are still in the repo but no
  longer imported.

**Changes:**
- **New `ScrollMarquee`:** an "Experiment · Build · Ship" band between Hero and Projects. Its speed
  and direction follow scroll velocity. It sits outside the hero so the portrait's scroll range
  is unchanged.
- **Hero intro:** a fourth fact, the live local time in Bangalore (IST).
- **Projects:** a new `ProjectIndex` under the folder, with large rows, statuses and descriptions.
  With a mouse, the cover follows the cursor. On touch screens, each row shows an inline thumbnail.
- **About:** a portrait/text spread with parallax (`ParallaxImage`), a facts grid, the quote
  inked in word by word as you scroll (`ScrollWords`), and the interests in one row.
- **Journey:** a horizontal 4-step path whose rules draw in. The community roles moved out.
- **New `Community` band** (`#community`): a dark ink band with the emblem and the 5 roles. Order
  changed to leadership first; names and titles are unchanged.
- **Skills:** a 4-column editorial grid of plain text, 2×2 on phones. Same items; concepts are
  italic.
- **Contact:** the reaching-hands image replaced the decorative background paths.
- **Footer:** the personal mark, and "Experiment. Build. Ship." replaces the repeated contact
  headline.

**Follow-up (same day):**
- **About:** now uses image 7.
- **New `Moodboard` section** (`#moodboard`, after About): images 1–6 and 11 in a 3-column wall
  (2 columns below lg). The columns drift at different speeds with scroll. With a mouse, images are
  greyscale until hovered; touch screens show them in colour. Mobile drift is capped so the images
  never overlap the header.
- **Astro case study:** the wide 21:8 banner, which showed only about a fifth of the portrait image
  and upscaled it, is now the same portrait side frame as Chõra and Miro Fish. The cover is
  re-encoded at its full 900px.

**Tested:**
- **Viewports:** 1440 desktop, 820 tablet and 390 mobile, in the light and dark themes, plus
  reduced motion.
- **Results:** no horizontal overflow and no console errors. The original portrait and folder
  regression suite passes, and the 4 case-study pages render.
- **Reduced motion:** the marquee is static and the quote is fully visible.
- **Checks:** `tsc`, `eslint src` and `npm run build` are clean.

## Remaining work

### Review and decisions (owner)
1. Look through the whole homepage in a real browser, in both themes, on desktop and on a phone.
2. Decide whether the pill covering letters of the name ("K", "UM") is acceptable, or make it narrower
   or lower (`w-[0.62em]` / `h-[1.05em]` in `portfolio-hero.tsx`).
3. Decide whether the folder should auto-open when it scrolls into view. Projects are currently behind
   a click: pass `defaultOpen` or call the toggle from an in-view hook.
4. On mobile, the folder stage leaves empty space below the cards, where the binder clip rests.
   Shorten the `height` prop for small screens if it looks too empty.
5. Optional: the navbar's active-section highlight shows "Projects" while the intro block is in view
   (existing navbar logic, not changed here).

### Testing still to do
1. Real-device check: iOS Safari (backdrop-filter, `svh`, `inert`) and Android Chrome.
2. Firefox and desktop Safari: the folder uses `color-mix`, `:has()`, `backdrop-filter` and SVG
   filters.
3. A screen reader pass (VoiceOver): hero heading, folder button, cards.
4. Lighthouse: LCP (the hero name is invisible until `BlurText` runs), CLS and accessibility.
5. Re-run `npx tsc -p tsconfig.app.json --noEmit`, `npx eslint src` and `npm run build` after any
   tweak.

### Committing (only when the owner asks)
- Commit the redesign separately from the Remotion work. For example, stage only:
  `src/components/ui/FloatingPortrait.tsx src/components/ui/portfolio-hero.tsx src/components/ui/frosted-folder-lookbook.tsx src/sections/Hero.tsx src/components/Projects.tsx src/index.css src/main.tsx docs/PORTFOLIO-REDESIGN-PROGRESS.md`
- Consider moving it onto its own branch off `main` first. This branch is named for the Remotion
  intro.

## How to resume

1. `cd ~/Desktop/Ankit-portfolio && git status`: confirm the files above are still modified.
2. `npm run dev` and open http://localhost:5173/.
3. In Claude Code, say: *"Resume the portfolio redesign from
   `docs/PORTFOLIO-REDESIGN-PROGRESS.md`"*, then pick items from **Remaining work**.
