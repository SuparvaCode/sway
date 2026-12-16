# sway-icons-svelte

[Sway Icons](https://sway.kognare.com) for Svelte 4 and 5: 582 animated line icons. Each one moves on hover, and you can set the stroke, colours and corner roundness.

```sh
npm install sway-icons sway-icons-svelte
```

```svelte
<script>
  import 'sway-icons/sway.css';
  import { Search, Trash } from 'sway-icons-svelte';
</script>

<button class="sway-hover"><Trash size={20} /> Delete</button>
```

Or pass icon data to the generic component:

```svelte
<script>
  import { Icon } from 'sway-icons-svelte';
  import { Search } from 'sway-icons/icons';
</script>
<Icon icon={Search} />
```

The motion lives in one stylesheet from the core package: import `sway-icons/sway.css` once. Put the class `sway-hover` on a button or link to animate its icon when it is pointed at or focused, or `sway-self` on the icon itself.

Props: `size` (px, default 24), `stroke` (default 1.6), `roundness` (0 sharp, 1 default, 2 soft), `title` (accessible name), `color`. Set the accent with the CSS variable `--sway-accent` and the two-tone fill with `--sway-fill`.

Unused icons are left out of your bundle.

MIT licence.
