# Sway

Open-source icons that move when you touch them, and four original typefaces to go with them.

- **Sway icons**: 582 original line icons in 28 categories, each with its own small hover animation. Change the stroke width, colour, accent colour, two-tone fill, motion speed and how round the corners are. MIT licence.
- **Sway fonts**: Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand, as WOFF2 and TTF with ready CSS. SIL Open Font License 1.1.

> Nothing is published to npm yet, and the repository is private for now. The CDN links below start working once it is public and tagged `v0.1.0`.

Browse everything at https://sway.kognare.com, or build the site locally (see Building).

## Packages

| Package | What it is |
| --- | --- |
| `sway-icons` | Core: `sway.css`, `sway.js` (plain HTML and the `<sway-icon>` element), the JS API, per-icon ES modules, SVG files, sprite and `icons.json` |
| `sway-icons-react` | One React component per icon |
| `sway-icons-vue` | One Vue 3 component per icon |
| `sway-icons-svelte` | One Svelte component per icon (Svelte 4 and 5) |
| `sway-fonts` | The four typefaces with one CSS file per family |

Components are named exports in PascalCase (`arrow-up-right` becomes `ArrowUpRight`), so bundlers keep only the icons you import. TypeScript types ship with every package.

## Quick start

### CDN, plain HTML

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/dist/sway.css">
<script src="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/dist/sway.js" data-auto></script>

<button class="sway-hover">
  <i data-sway="bell-ring"></i> Notifications
</button>
<sway-icon name="cloud-rain" size="28" stroke="1.8" roundness="0.5" label="Rain later"></sway-icon>
```

`data-auto` swaps every `<i data-sway="name">` for its SVG and registers `<sway-icon>`. The `i` tag takes `data-size`, `data-stroke`, `data-roundness` and `data-label`.

### React

```jsx
import 'sway-icons/sway.css';
import { BellRing } from 'sway-icons-react';
import { SwayIcon } from 'sway-icons-react/dynamic'; // by name, pulls in every icon

<button className="sway-hover">
  <BellRing size={20} stroke={1.8} roundness={1.5} />
</button>
<SwayIcon name="rocket" title="Launch" />
```

### Vue

```vue
<script setup>
import 'sway-icons/sway.css';
import { BellRing } from 'sway-icons-vue';
</script>

<template><BellRing :size="20" class="sway-self" /></template>
```

### Svelte

```svelte
<script>
  import 'sway-icons/sway.css';
  import { BellRing } from 'sway-icons-svelte';
</script>

<BellRing size={20} class="sway-self" />
```

### JavaScript

```js
import Sway from 'sway-icons';

Sway.svg('search', { size: 20, stroke: 1.8, roundness: 0.4, title: 'Search' }); // SVG string
Sway.names;          // every icon name
Sway.play(element);  // play an icon's motion once
```

### Static files

`dist/svg`, `dist/svg-sharp` and `dist/svg-soft` hold one file per icon. `dist/sprite.svg` holds them all as symbols (`<use href="sprite.svg#sway-heart"/>`). `dist/icons.json` lists names, categories and search tags.

### Fonts

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/packages/fonts/kiln-sans.css">
<style> body { font-family: "Kiln Sans", system-ui, sans-serif; } </style>
```

Or `npm i sway-fonts` and `import 'sway-fonts/kiln-sans.css'`. `fonts.css` loads all four families.

## Motion

Icons stay still until something asks them to move.

| Class | Where | When the icon moves |
| --- | --- | --- |
| `sway-hover` | any parent, such as a button or link | hover or keyboard focus of that parent |
| `sway-self` | the icon | hover of the icon itself |
| `sway-run` | the icon | once, when the class is added (or call `Sway.play(el)`) |
| `sway-still` | any parent | never: no motion inside |

`prefers-reduced-motion: reduce` turns all motion off. A few icons, like `loader`, move all the time by design.

## Settings in CSS

Set these on any element, and every icon inside follows.

| Variable | What it changes | Default |
| --- | --- | --- |
| `--sway-size` | icon size | `1.5em` |
| `--sway-stroke` | line width | `1.6` |
| `--sway-accent` | colour of the accent part | the text colour |
| `--sway-fill` | soft fill behind the main shape (two-tone) | none |
| `--sway-speed` | motion length (2 is half speed) | `1` |

```css
.toolbar { --sway-size: 20px; --sway-stroke: 1.8; --sway-accent: #e4572e; }
.cards   { --sway-fill: color-mix(in srgb, #e4572e 16%, transparent); }
```

The main colour is always `currentColor`, so icons follow the text colour around them.

Parts inside an icon carry classes that start with `sw-` (such as `sw-acc` for the accent part), so your page's own CSS can't reach into an icon by accident.

## Corner roundness

Every corner in the source is drawn with a radius, and the renderer scales all of them by one number from 0 to 2.

- `0` sharp: square line ends and mitred joins
- `1` default
- `1.5` soft, the `svg-soft` set
- `2` extra soft

Pass `roundness` to the web component, React or `Sway.svg`, or bake a set (below).

## Bake your own set

```bash
node scripts/variant.mjs --out my-icons --roundness 0.4 --stroke 2 \
  --color "#1f2937" --accent "#e4572e" --fill "#e4572e22"
```

Options: `--size`, `--only search,home,bell` and `--category Weather`. Colours go into a small style block inside each file, scoped to that icon, so the files work on their own.

## Building

```bash
npm run build          # dist/, the framework packages and site-dist/
npm test               # checks the build output
node scripts/site.mjs --cdn       # site that loads its assets from jsDelivr
node scripts/site.mjs --preview   # site copy without zip files, for hosts that can't serve them
```

No dependencies are needed to build. Node 18 or newer. `site-dist/` is a static folder (index.html plus assets/) that can go on any static host. Set the CDN base for the site's code snippets with `"sway": { "cdn": "..." }` in package.json or `SWAY_CDN`.

## Where the icons and fonts come from

Every icon and every letter is drawn from scratch for this set. Lucide, Tabler, Phosphor and Heroicons were used only as a checklist of which icons people commonly need. No paths, outlines or files were copied or traced from them or from any other set. The fonts are built in code from centreline skeletons; no outlines were taken from any other font.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the source format, the drawing rules and how to check new icons.

## Licence

Icons and code: MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License 1.1, see [packages/fonts/OFL.txt](packages/fonts/OFL.txt).
