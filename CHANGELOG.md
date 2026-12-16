# Changelog

## 0.1.0 (unreleased)

- 582 original icons in 28 categories, every one with its own hover motion that ends where it starts.
- Settings for stroke width, colour, accent colour, two-tone fill, motion speed and corner roundness (0 sharp to 2 extra soft).
- Core package `sway-icons`: plain SVG files in three roundness sets, a stylesheet for motion, a small script with a web component, per-icon ES modules, an SVG sprite, an icon list and TypeScript types.
- Framework packages: `sway-icons-react`, `sway-icons-vue` and `sway-icons-svelte`, tree-shakeable.
- `sway-fonts`: Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand under the SIL Open Font License.
- Parts inside icons use `sw-` classes so page CSS can't leak in.
- A command to bake your own SVG set, and a static site with icon and font browsers.
