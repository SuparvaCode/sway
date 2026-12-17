# sway-icons-react

[Sway Icons](https://sway.kognare.com) for React: 633 animated line icons. Each one moves on hover, and you can set the stroke, colours and corner roundness.

```sh
npm install sway-icons sway-icons-react
```

```jsx
import 'sway-icons/sway.css';
import { Search, Trash } from 'sway-icons-react';

<button className="sway-hover"><Trash size={20} /> Delete</button>
<Search roundness={0} stroke={2} color="#2557e8" />
```

By name, when the name comes from data (this loads every icon):

```jsx
import { SwayIcon } from 'sway-icons-react/dynamic';
<SwayIcon name="search" />
```

The motion lives in one stylesheet from the core package: import `sway-icons/sway.css` once. Put the class `sway-hover` on a button or link to animate its icon when it is pointed at or focused, or `sway-self` on the icon itself.

Props: `size` (px, default 24), `stroke` (default 1.6), `roundness` (0 sharp, 1 default, 2 soft), `title` (accessible name), `color`, `accent`, `fill` (two-tone fill), and `motion`: `"hover"` (default), `"loop"` to play the motion all the time, or `"off"` to keep the icon still.

Hover effect: `hover` picks what pointing at or focusing the icon does: `"motion"` (default), `"color"` (colour change, no motion), `"both"` or `"none"`. Set the hover colours with `hoverColor`, `hoverAccent` and `hoverFill` (any one of them turns on `"both"`), and the colour fade with `transition` (for example `".3s ease"` or `300`). Each prop sets a CSS variable (`--sway-accent`, `--sway-fill`, `--sway-hover-color`, `--sway-hover-accent`, `--sway-hover-fill`, `--sway-transition`), so you can also theme from CSS.

Unused icons are left out of your bundle.

MIT licence.
