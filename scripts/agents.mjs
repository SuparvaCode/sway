// Files that let AI agents and search engines use Sway directly:
//   skills/sway/SKILL.md            Agent Skill (from src/agents/SKILL.md)
//   skills/sway/references/icons.md every icon by category, with tags
//   llms.txt, llms-full.txt         short and full guides for language models
// Run: node scripts/agents.mjs   (part of npm run build)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/icons.json'), 'utf8'));
const SITE = (pkg.homepage || 'https://sway.kognare.com').replace(/\/+$/, '');
const cats = [...new Set(meta.map((m) => m.category))];
// Match the website's release switch; the registry still holds staging packages until launch.
const npm = !!(pkg.sway && pkg.sway.npm);
const npmStatus = npm
  ? 'The npm packages are available; use the framework examples below or the CDN.'
  : 'The npm packages are not available yet. Use the CDN or static SVGs now; the npm examples below are previews for after release, not install instructions.';
const npmLabel = npm ? '' : ' (npm preview)';
const fill = (s) => s.split('__COUNT__').join(String(meta.length)).split('__CATS__').join(String(cats.length)).split('__VERSION__').join(pkg.version).split('__NPMSTATUS__').join(npmStatus).split('__NPMLABEL__').join(npmLabel);

const byCat = cats.map((c) => [c, meta.filter((m) => m.category === c)]);
const iconsMd = `# Sway icon index\n\n${meta.length} icons in ${cats.length} categories. Format: \`name\`: search tags.\n\n` +
  byCat.map(([c, list]) => `## ${c} (${list.length})\n\n` + list.map((m) => `- \`${m.name}\`: ${m.tags.join(', ')}${m.keywords ? ` (closest generic icon for: ${m.keywords.join(', ')})` : ''}`).join('\n')).join('\n\n') + '\n';

const skill = fill(fs.readFileSync(path.join(ROOT, 'src/agents/SKILL.md'), 'utf8'));
fs.mkdirSync(path.join(ROOT, 'skills/sway/references'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'skills/sway/SKILL.md'), skill);
fs.writeFileSync(path.join(ROOT, 'skills/sway/references/icons.md'), iconsMd);

const llms = `# Sway

> Sway is a free, open-source set of ${meta.length} animated line icons and four original typefaces (Kiln Sans, Plumb Grotesk, Vellum Serif, Margin Hand). Icons are MIT licensed, fonts are SIL OFL 1.1. See the quick use section below for plain HTML, web components and framework package options.

Icons are 24 by 24, follow currentColor, and play a short hover motion. Each icon also takes a motion setting: hover (default), loop (plays on repeat) or off (stays still), as a motion prop in React, Vue and Svelte, a motion attribute on <sway-icon>, data-motion on <i data-sway>, or the class sway-loop or sway-still on a plain SVG. A hover setting picks what hover or focus does: motion (default), color (colour change, no motion), both, or none, with hover colours as hoverColor, hoverAccent and hoverFill props (hover-color, hover-accent, hover-fill attributes) or the CSS variables --sway-hover-color, --sway-hover-accent, --sway-hover-fill, and the colour fade as transition or --sway-transition. On a plain SVG the classes are sway-hc (hover colour) and sway-calm (no hover motion). Sway draws no company logos: for a brand, use the closest generic icon (its keywords in the icon index name the brands), or a dedicated brand icon set alongside Sway. Names are kebab-case; React, Vue and Svelte components use the PascalCase name (arrow-up-right becomes ArrowUpRight). Only use names from the icon index.

## Docs

- [Agent skill](https://github.com/SuparvaCode/sway/blob/main/skills/sway/SKILL.md): install, usage, motion classes, CSS variables, fonts
- [README](https://github.com/SuparvaCode/sway/blob/main/README.md): full documentation
- [Full guide for language models](${SITE}/llms-full.txt): this file plus the skill and every icon name

## Data

- [Icon index (JSON)](${SITE}/icons.json): array of { name, category, tags, keywords }. keywords lists company and product names this generic icon stands in for (Sway draws no logos)
- [Icon index (Markdown)](https://github.com/SuparvaCode/sway/blob/main/skills/sway/references/icons.md)

## Quick use

${npmStatus}

- CDN: https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v${pkg.version}/dist/sway.css and .../dist/sway.js with data-auto, then <i data-sway="bell-ring"></i> or <sway-icon name="rocket"></sway-icon>
- Static SVG: https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v${pkg.version}/dist/svg/bell-ring.svg (replace the icon name using the index)
- Fonts CDN: https://cdn.jsdelivr.net/gh/SuparvaCode/sway@v${pkg.version}/packages/fonts/fonts.css
- ${npm ? 'npm' : 'npm preview'}: sway-icons (core and CSS), sway-icons-react, sway-icons-vue, sway-icons-svelte, sway-fonts

## Optional

- [Browse and customise icons](${SITE})
- [Source code](https://github.com/SuparvaCode/sway)
`;
const full = llms + '\n---\n\n' + skill.replace(/^---[\s\S]*?---\n/, '') + '\n---\n\n' + iconsMd;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), full);
console.log(`agents: skills/sway (${meta.length} icons), llms.txt ${(llms.length / 1024).toFixed(1)}KB, llms-full.txt ${(full.length / 1024).toFixed(0)}KB`);
