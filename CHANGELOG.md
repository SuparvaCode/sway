# Changelog

## 0.1.0 (unreleased)

- 633 original icons in 29 categories, every one with its own hover motion that ends where it starts. Includes security (certificate, firewall, VPN, two-factor and more), developer (API, container, deploy, pipeline and more), AI (chip, neural network, model, tokens and more) and a new Film and entertainment set (film reel, popcorn, movie camera, masks, ramen, torii and more).
- Settings for stroke width, colour, accent colour, two-tone fill, motion speed and corner roundness (0 sharp to 2 extra soft).
- Core package `sway-icons`: plain SVG files in three roundness sets, a stylesheet for motion, a small script with a web component, per-icon ES modules, an SVG sprite, an icon list and TypeScript types.
- Framework packages: `sway-icons-react`, `sway-icons-vue` and `sway-icons-svelte`, tree-shakeable.
- `sway-fonts`: Kiln Sans, Plumb Grotesk, Vellum Serif and Margin Hand under the SIL Open Font License.
- Per-icon motion: `motion="hover" | "loop" | "off"` in every package, `data-motion` and the `motion` attribute on the web component, and the classes `sway-loop` and `sway-still`. Reduced motion still turns everything off.
- Hover effect per icon: `hover="motion" | "color" | "both" | "none"`, with `hoverColor`, `hoverAccent`, `hoverFill` and `transition` props (attributes `hover-color` and so on, and the CSS variables `--sway-hover-color`, `--sway-hover-accent`, `--sway-hover-fill`, `--sway-transition`). New `color`, `accent`, `fill` and `speed` props too. Classes `sway-hc` and `sway-calm` for plain SVG.
- Company and product names (GitHub, OpenAI, Google, Docker and more) work as search keywords on the closest generic icons. Sway draws no company logos.
- With reduced motion, hover transforms no longer apply either, and `sway-still` now also stops hover transforms.
- Parts inside icons use `sw-` classes so page CSS can't leak in.
- A command to bake your own SVG set, and a static site with icon and font browsers.
