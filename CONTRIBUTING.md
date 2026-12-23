# Contributing to Sway icons

Thanks for helping. New icons, fixes to drawings and better motion are all welcome.

## Ground rules

- **Draw every icon yourself.** Never copy, trace or adapt paths from another icon set, font or logo. Looking at other sets to see which icons people need is fine.
- No brand logos and no copyrighted characters.
- Every icon needs a motion. The build stops if one has none.
- Keep motion short (under a second), and make it say what the icon means: a bell rings, a trash lid lifts, a download arrow drops.

## Where things live

| Path | What it is |
| --- | --- |
| `src/icons/NN-category.mjs` | icon sources, one file per category |
| `src/icons/_h.mjs` | shape helpers used by the sources |
| `src/core/render.js` | turns a source into SVG at any roundness |
| `src/core/motion.css` | base styles and keyframes |
| `scripts/build.mjs` | builds everything in `dist/` |
| `scripts/site.mjs` | builds the website (`src/site/`) into `site-dist/`: icons, typefaces and get started |
| `scripts/variant.mjs` | bakes a custom SVG set |

## The source format

Each category file exports `category` and a list of icons made with `i(name, tags, shapes, motion, origins)`:

```js
i('bell-ring', 'ringing alarm notification active',
  [K('a', [P('M6 9.5a6 6 0 0 1 12 0v4l1.5 2.5h-15L6 13.5z'), P('M10 19a2 2 0 0 0 4 0', 'acc')])],
  [['.a', 'ring']],
  { '.a': '12 4' })
```

Shapes, all on a 24 by 24 grid, kept inside 2 to 22:

| Helper | Shape |
| --- | --- |
| `P(d, cls)` | any path |
| `R(x, y, w, h, radius, cls)` | rounded rectangle |
| `C(cx, cy, r, cls)`, `E(cx, cy, rx, ry, cls)` | circle, ellipse |
| `L('x y, x y r, ...', cls, radius)` | open polyline with rounded corners (a third number sets one corner's radius) |
| `Z(points, cls, radius)` | closed polygon with rounded corners |
| `D(cx, cy, r, cls)` | filled dot (becomes a square when sharp) |
| `K(cls, shapes)`, `G(transform, shapes, cls)` | groups |

Write every corner radius for roundness 1. The renderer scales them, and below 0.35 it switches to square ends and mitred joins. Use `L`, `Z` and `R` for anything with corners so the roundness setting can reach them; a corner written inside a `P` path stays as drawn.

Classes with a meaning:

- `acc`: the accent part, coloured by `--sway-accent`
- `f`: the shape that takes the two-tone fill. Without one, the first closed shape gets it
- `pl`: gives the shape `pathLength="1"`, needed for the `draw` motion
- `faint`: drawn at 30% opacity (only for a track behind a moving part, like the loader)
- `tint`: filled softly with no outline
- any other name labels a part for motion

## Motion

The fourth argument is a preset name for the whole icon, or a list of `[selector, 'preset delay inf']` pairs. A selector starting with `!` moves all the time instead of on hover. Raw CSS works too: `['.lid', 'transform:translateY(-2px)']`.

Presets: `turn`, `spin`, `spinr`, `pop`, `draw`, `squish`, `squeeze`, `dot`, `scan`, `flyur`, `flyup`, `flyr`, `flydown`, `wiggle`, `scribble`, `rewind`, `drop`, `rise`, `aparta`, `apartb`, `blink`, `look`, `bars`, `stop`, `nod`, `nudge`, `nudgel`, `nudgeup`, `nudgedown`, `cursor`, `hop`, `meridian`, `ring`, `clap`, `rays`, `tilt`, `twinkle`, `sparkle`, `flash`, `beat`, `star`, `compass`, `shake`, `thumb`, `plug`, `into`, `flicker`, `drift`, `swing`, `grow`, `growx`, `bounce`, `pulse`, `fall`, `tick`, `jelly`, `float`, `sway`, `fade`, `slideup`, `slider`, `flip`, `flipy`, `zoom`, `shrink`, `orbit`, `swapa`, `swapb`, `dash`, `sweep`, `turn36`, `turn60`, `turn72`, `turn120`, `turn180` (rotations that land on the shape's own symmetry, so the loop ends where it starts), `rock` and `shine`.

Every motion has to finish exactly where it started. A rotation must be a multiple of the shape's symmetry angle.

Set where a part turns or scales from with the fifth argument, such as `{ '.a': '12 4' }`.

## Checking your work

1. `npm run build`, then `npm test`
2. Open `site-dist/index.html` and search for your icon.
3. Look at it at roundness 0, 1 and 2, with two-tone on, and at 16 px. Lines should stay clear of each other at 16 px.
4. Hover it with speed at 1 and at 2.
5. Tick "reduce motion" in your system settings and check that it stays still.

## Naming

Lowercase words joined by hyphens, object first and then the variant: `file-plus`, `cloud-rain`, `arrow-up-right`. Tags are plain words people would type to find it.
