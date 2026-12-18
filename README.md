# Sway

[![Icons: MIT](https://img.shields.io/badge/icons-MIT-2b5cf0)](LICENSE) [![Fonts: OFL 1.1](https://img.shields.io/badge/fonts-OFL%201.1-2b5cf0)](packages/fonts/OFL.txt) [![633 icons](https://img.shields.io/badge/icons-633-1d1d1f)](https://sway.kognare.com) [![Agent skill](https://img.shields.io/badge/AI%20agents-skill%20included-1d1d1f)](skills/sway/SKILL.md)

Open-source icons that move when you touch them, and four original typefaces to go with them.

- **Sway icons**: 633 original line icons in 29 categories, each with its own small hover animation. Change the stroke width, colour, accent colour, two-tone fill, motion speed and how round the corners are. MIT licence.
- **Sway fonts**: Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand, as WOFF2 and TTF with ready CSS. SIL Open Font License 1.1.

> The npm packages are not published yet. The CDN links below work once the `v0.1.0` tag exists on this repository.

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

## For AI agents

`skills/sway/SKILL.md` is an Agent Skill that teaches coding agents that read Agent Skills, such as Claude Code, how to add Sway icons and fonts to any project, with `skills/sway/references/icons.md` as the searchable icon list. Copy the `skills/sway` folder into your agent's skills folder, for example `.claude/skills/sway` in a project.

The site also serves https://sway.kognare.com/llms.txt, https://sway.kognare.com/llms-full.txt and https://sway.kognare.com/icons.json for language models and tools.

## Motion

Icons stay still until something asks them to move.

| Class | Where | When the icon moves |
| --- | --- | --- |
| `sway-hover` | any parent, such as a button or link | hover or keyboard focus of that parent |
| `sway-self` | the icon | hover of the icon itself |
| `sway-run` | the icon | once, when the class is added (or call `Sway.play(el)`) |
| `sway-loop` | the icon or any parent | all the time, on repeat |
| `sway-still` | the icon or any parent | never: no motion inside |

### Per-icon motion

Every icon takes a `motion` setting, so one icon can loop or stay still while the rest move on hover. It does the same thing everywhere:

| Value | What it does |
| --- | --- |
| `hover` (default) | moves when a `sway-hover` parent is hovered or focused |
| `loop` | plays on repeat, no hover needed (adds `sway-loop`) |
| `off` | never moves, even inside a `sway-hover` parent (adds `sway-still`) |

```html
<!-- CDN script -->
<i data-sway="loader" data-motion="loop"></i>
<sway-icon name="radio" motion="loop"></sway-icon>
<button class="sway-hover"><i data-sway="heart" data-motion="off"></i> Like</button>

<!-- plain SVG files: add the class yourself -->
<svg class="sway sway-rocket sway-loop">…</svg>
```

```jsx
<BellRing motion="loop" />          // React, Vue and Svelte take the same prop
<Heart motion="off" />
```

```js
Sway.svg('bell-ring', { motion: 'loop' });
```

`sway-still` always wins: on the icon or any parent it stops hover and loop alike. A loop runs at the icon's normal speed; set `--sway-speed: 2` on it or a parent to loop at half speed.

`prefers-reduced-motion: reduce` turns all motion off, loops included. A few icons, like `loader`, move all the time by design.

### Hover effect

Pick what hovering or focusing an icon does with `hover`. Like `motion`, it works the same in every package:

| `hover` | On hover or focus | Plain SVG classes |
| --- | --- | --- |
| `motion` (default) | the icon moves | none |
| `color` | the colour changes, no motion | `sway-hc sway-calm` |
| `both` | it moves and the colour changes | `sway-hc` |
| `none` | nothing happens (a loop still plays) | `sway-calm` |

Set the colours it changes to, and how fast it fades:

| Prop | Attribute | CSS variable | What it sets |
| --- | --- | --- | --- |
| `hoverColor` | `hover-color` | `--sway-hover-color` | icon colour on hover (default: the accent, then Sway blue) |
| `hoverAccent` | `hover-accent` | `--sway-hover-accent` | accent part on hover (default: the hover colour, so the whole icon changes) |
| `hoverFill` | `hover-fill` | `--sway-hover-fill` | two-tone fill on hover |
| `transition` | `transition` | `--sway-transition` | the colour fade, like `.3s ease` or `300` (ms). Default `.2s ease` |
| `color`, `accent`, `fill` | same names | `color`, `--sway-accent`, `--sway-fill` | colours when not hovered |

Any hover colour on its own turns on `both`. On `<i data-sway>` use the `data-` versions (`data-hover="color"`, `data-hover-color="#e5484d"`).

```jsx
// React, Vue and Svelte take the same props (Vue templates can write hover-color)
<Heart hover="color" hoverColor="#e5484d" hoverFill="#e5484d33" />
<Bell hover="both" hoverAccent="#f5a524" transition=".35s ease" />
<Settings hover="none" />
```

```html
<i data-sway="heart" data-hover="color" data-hover-color="#e5484d"></i>
<sway-icon name="bell" hover="both" hover-color="#2b5cf0" transition="300"></sway-icon>

<!-- or theme a whole area from CSS -->
<nav class="sway-hover sway-hc" style="--sway-hover-color:#2b5cf0; --sway-transition:.3s ease">…</nav>
```

```js
Sway.svg('heart', { hover: 'color', hoverColor: '#e5484d', transition: 250 });
```

Colour changes still happen with `prefers-reduced-motion`, because they don't move anything.

## Settings in CSS

Set these on any element, and every icon inside follows.

| Variable | What it changes | Default |
| --- | --- | --- |
| `--sway-size` | icon size | `1.5em` |
| `--sway-stroke` | line width | `1.6` |
| `--sway-accent` | colour of the accent part | the text colour |
| `--sway-fill` | soft fill behind the main shape (two-tone) | none |
| `--sway-speed` | motion length (2 is half speed) | `1` |
| `--sway-hover-color` | icon colour on hover, for `sway-hc` icons | the accent, then `#2b5cf0` |
| `--sway-hover-accent` | accent part on hover | the hover colour |
| `--sway-hover-fill` | two-tone fill on hover | the fill |
| `--sway-transition` | colour fade | `.2s ease` |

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

Use Node.js 18 or newer and npm. No npm dependencies need to be installed. The full build (including the `--cdn` site build) also needs Python 3 available as `python3` to create the download ZIPs. Use the `--preview` site command above if you only need to preview the site and don't have Python.

`site-dist/` is a static folder (index.html plus assets/) that can go on any static host. Set the CDN base for the site's code snippets with `"sway": { "cdn": "..." }` in package.json or `SWAY_CDN`.

## Where the icons and fonts come from

Every icon and every letter is drawn from scratch for this set. Lucide, Tabler, Phosphor and Heroicons were used only as a checklist of which icons people commonly need. No paths, outlines or files were copied or traced from them or from any other set. The fonts are built in code from centreline skeletons; no outlines were taken from any other font.

## Brand logos

Sway draws no company logos, outline or filled. A search for a company or product name (GitHub, OpenAI, Google, Docker and so on) on the site, in `icons.json` (`keywords`) and in the agent skill lands on the closest generic icon instead, such as `git-branch` for GitHub or `sparkle` for an AI assistant. If you need the real logos, use a dedicated brand icon set alongside Sway and follow each company's brand rules.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the source format, the drawing rules and how to check new icons.

## Licence

Icons and code: MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License 1.1, see [packages/fonts/OFL.txt](packages/fonts/OFL.txt).
