# sway-fonts

Four original typefaces, drawn from scratch in code:

| Family | For | Weights |
|---|---|---|
| Kiln Sans | Warm humanist sans for interfaces and body text | 400, 700 |
| Plumb Grotesk | Precise, squarish grotesk for headings and numbers | 400, 700 |
| Vellum Serif | High-contrast editorial serif | 400, 700 |
| Margin Hand | Neat handwriting with a gentle slant | 400 |

Each font has 112 glyphs (A–Z, a–z, 0–9, common punctuation and ₹ € £ © •), kerning, and no accented letters yet.

## Use

```sh
npm install sway-fonts
```

```js
import 'sway-fonts/kiln-sans.css'; // or 'sway-fonts' for all four
```

```css
body { font-family: "Kiln Sans", system-ui, sans-serif; }
```

From a CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v0.1.0/packages/fonts/kiln-sans.css">
```

## Licence

SIL Open Font License 1.1. See OFL.txt. You can use, change and share the fonts, including in commercial work; you can't sell the fonts on their own.
