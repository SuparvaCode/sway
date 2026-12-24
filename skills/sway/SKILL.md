---
name: sway
description: Add Sway icons (633 original animated line icons) and Sway fonts (Kiln Sans, Plumb Grotesk, Vellum Serif, Margin Hand) to a web project. Use when a user asks for icons, animated or hover icons, an icon for a button, menu, nav or empty state, or a free open-source font, in plain HTML, React, Vue, Svelte or a web component.
license: MIT (icons and code), SIL OFL 1.1 (fonts)
---

# Sway icons and fonts

Sway is a free, open-source set of 633 animated line icons in 29 categories plus four original typefaces. Every icon is drawn on a 24 by 24 grid, follows `currentColor`, and plays a short motion on hover that ends where it started.

Site: https://sway.kognare.com · Source: https://github.com/SuparvaCode/sway · Icon index: https://sway.kognare.com/icons.json

## 1. Pick the icon

- Icon names are kebab-case, like `arrow-up-right`, `bell-ring`, `cloud-rain`.
- Search `references/icons.md` (grouped by category, with tags) or `icons.json` (an array of `{ name, category, tags, keywords }`) for the closest match. Match on the name first, then the tags.
- Use only names that appear in the index. Never invent a name; if nothing fits, pick the nearest real one and say so.
- Sway draws no company logos. When asked for a brand (GitHub, OpenAI, Google and so on), use the closest generic icon: the `keywords` field in `icons.json` (and the note after each name in `references/icons.md`) lists which brands each generic icon stands in for. If the project needs the real logo, suggest a dedicated brand icon set alongside Sway and follow that company's brand rules. Never draw or imitate a logo.

## 2. Add it the way the project already works

Check `package.json` first and follow the framework in use.

The npm packages are not available yet. Use the CDN or static SVGs now; the npm examples below are previews for after release, not install instructions.

### CDN (plain HTML or a framework, no npm)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/dist/sway.css">
<script src="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/dist/sway.js" data-auto></script>

<button class="sway-hover"><i data-sway="bell-ring"></i> Notifications</button>
<sway-icon name="rocket" size="28"></sway-icon>
```

Load the CSS and script once at the page root. In a framework, prefer the standard `<sway-icon>` custom element (configure custom element handling if required). For static markup, use an SVG from https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/dist/svg/bell-ring.svg or download the desired SVG from the gallery.

`<i data-sway>` takes `data-size`, `data-stroke`, `data-roundness` and `data-label`. `<sway-icon>` takes `name`, `size`, `stroke`, `roundness` and `label`.

### React (npm preview)

```bash
npm install sway-icons sway-icons-react
```

```jsx
import 'sway-icons/sway.css';               // once, at the app root
import { BellRing, Search } from 'sway-icons-react';

<button className="sway-hover"><BellRing size={20} /> Alerts</button>
<Search stroke={2} roundness={0} title="Search" />
```

Component names are the icon name in PascalCase (`arrow-up-right` becomes `ArrowUpRight`). For a name that comes from data: `import { SwayIcon } from 'sway-icons-react/dynamic'` then `<SwayIcon name="rocket" />` (this loads every icon, so prefer named imports).

### Vue 3 (npm preview)

```bash
npm install sway-icons sway-icons-vue
```

```vue
<script setup>
import 'sway-icons/sway.css';
import { BellRing } from 'sway-icons-vue';
</script>
<template><BellRing :size="20" class="sway-self" /></template>
```

### Svelte 4 and 5 (npm preview)

```bash
npm install sway-icons sway-icons-svelte
```

```svelte
<script>
  import 'sway-icons/sway.css';
  import { BellRing } from 'sway-icons-svelte';
</script>
<BellRing size={20} class="sway-self" />
```

### JavaScript API (npm preview)

```js
import Sway from 'sway-icons';
Sway.svg('search', { size: 20, stroke: 1.8, roundness: 0.4, title: 'Search' }); // SVG string
Sway.names; // every icon name
Sway.play(el); // play an icon's motion once
```

### Static SVG files

Plain SVG files: `dist/svg/NAME.svg` (default corners), `dist/svg-sharp/NAME.svg` and `dist/svg-soft/NAME.svg`. All icons as a sprite: `dist/sprite.svg` with `<use href="sprite.svg#sway-NAME"/>`. Static SVGs have no motion.

## 3. Motion and styling

| Class | Put it on | The icon moves when |
| --- | --- | --- |
| `sway-hover` | a parent such as a button or link | that parent is hovered or focused |
| `sway-self` | the icon | the icon itself is hovered |
| `sway-run` | the icon | the class is added (plays once) |
| `sway-loop` | the icon or any parent | all the time, on repeat |
| `sway-still` | the icon or any parent | never (wins over everything) |

Per-icon motion: every icon takes `motion` with `hover` (default), `loop` or `off`. Use it to make one icon loop (a live status, a loading state, a call to action) or to keep one icon still inside a hover parent.

- React, Vue, Svelte: `<BellRing motion="loop" />`, `<Heart motion="off" />`
- CDN script: `<i data-sway="loader" data-motion="loop"></i>`, `<sway-icon name="radio" motion="loop"></sway-icon>`
- JavaScript: `Sway.svg('bell-ring', { motion: 'loop' })`
- Plain SVG files: add the class `sway-loop` or `sway-still` to the `<svg>`

Use `loop` sparingly: one or two looping icons on a screen draw the eye, more become noise. Slow a loop with `--sway-speed: 2`.

Hover effect: every icon also takes `hover`, which picks what hover or focus does.

| `hover` | On hover or focus | Plain SVG classes |
| --- | --- | --- |
| `motion` (default) | the icon moves | none |
| `color` | the colour changes, no motion | `sway-hc sway-calm` |
| `both` | it moves and the colour changes | `sway-hc` |
| `none` | nothing (loops still play) | `sway-calm` |

Hover colours: `hoverColor`, `hoverAccent`, `hoverFill` props (attributes `hover-color`, `hover-accent`, `hover-fill`, or `data-hover-color` and so on on `<i data-sway>`). Any one of them on its own turns on `both`. The colour fade is `transition` (`".3s ease"` or a number of milliseconds). Base colours: `color`, `accent`, `fill`.

- React: `<Heart hover="color" hoverColor="#e5484d" hoverFill="#e5484d33" />`
- Vue: `<Heart hover="color" hover-color="#e5484d" />`
- CDN script: `<i data-sway="heart" data-hover="color" data-hover-color="#e5484d"></i>`, `<sway-icon name="heart" hover="both" hover-color="#e5484d" transition="300"></sway-icon>`
- JavaScript: `Sway.svg('heart', { hover: 'color', hoverColor: '#e5484d' })`
- CSS only: `.like { --sway-hover-color: #e5484d; --sway-transition: .3s ease; }` with `class="sway-hc"` on the icon or a parent.

Without a hover colour set, hover colour uses `--sway-accent`, then Sway blue. The accent part follows the hover colour unless `hoverAccent` is set.

CSS variables, set on any ancestor: `--sway-size` (default `1.5em`), `--sway-stroke` (`1.6`), `--sway-accent` (accent part colour), `--sway-fill` (two-tone fill, default none), `--sway-speed` (`2` is half speed), `--sway-hover-color`, `--sway-hover-accent`, `--sway-hover-fill`, `--sway-transition` (colour fade, default `.2s ease`). The main colour is always `currentColor`. `prefers-reduced-motion` turns motion off by itself; colour changes still work.

Roundness runs from `0` (sharp) through `1` (default) to `2` (extra soft).

## 4. Accessibility

- An icon next to visible text needs nothing more; it is hidden from screen readers by default.
- An icon-only button needs a name: `title` on the component, `data-label` on `<i>`, `label` on `<sway-icon>`, or `aria-label` on the button.

## 5. Fonts

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/packages/fonts/kiln-sans.css">
<style>body { font-family: "Kiln Sans", system-ui, sans-serif; }</style>
```

### Font packages (npm preview)

Or `npm install sway-fonts` and `import 'sway-fonts/kiln-sans.css'`. `fonts.css` loads all four.

| Family | File | Kind | Weights | Good for |
| --- | --- | --- | --- | --- |
| Kiln Sans | `kiln-sans.css` | sans serif | 400, 700 | interfaces, body text |
| Plumb Grotesk | `plumb-grotesk.css` | grotesk | 400, 700 | numbers, dashboards, labels |
| Vellum Serif | `vellum-serif.css` | serif | 400, 700 | headings, long reading |
| Margin Hand | `margin-hand.css` | handwriting | 400 | notes, playful accents |

## 6. Licence

Icons and code are MIT, fonts are SIL OFL 1.1. Both are free for personal and commercial projects. Keep the licence notice (LICENSE, OFL.txt) with any copy of the files you redistribute, and don't sell the fonts on their own.
