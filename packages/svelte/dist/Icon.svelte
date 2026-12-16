<script>
  /* sway-icons-svelte v0.1.0 · MIT. Renders any Sway icon: <Icon icon={search} size={20} /> */
  import { swaySvg } from 'sway-icons/render';
  export let icon;
  export let size = 24;
  export let stroke = undefined;
  export let roundness = undefined;
  export let title = undefined;
  export let color = undefined;
  let klass = '';
  export { klass as class };
  $: html = icon ? swaySvg(icon, { size, stroke, roundness, title, color, className: klass }) : '';
</script>

{@html html}
