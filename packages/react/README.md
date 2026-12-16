# sway-icons-react

[Sway Icons](https://sway.kognare.com) for React: 582 animated line icons. Each one moves on hover, and you can set the stroke, colours and corner roundness.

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

Props: `size` (px, default 24), `stroke` (default 1.6), `roundness` (0 sharp, 1 default, 2 soft), `title` (accessible name), `color`. Set the accent with the CSS variable `--sway-accent` and the two-tone fill with `--sway-fill`.

Unused icons are left out of your bundle.

MIT licence.
