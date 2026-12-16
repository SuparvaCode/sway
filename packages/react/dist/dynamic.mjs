/*! sway-icons-react/dynamic v0.1.0 · MIT · https://github.com/SuparvaCode/sway */
import { forwardRef, createElement } from 'react';
import { render } from './create.mjs';
import Sway from 'sway-icons';
/** <SwayIcon name="search" />. Loads every icon, so prefer the named components when you can. */
export const SwayIcon = forwardRef(function SwayIcon({ name, ...props }, ref) {
  const icon = Sway.icon(name);
  return icon ? render(icon, props, ref) : null;
});
