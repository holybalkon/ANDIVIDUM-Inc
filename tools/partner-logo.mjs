// Swaps the VD logo placeholders for the official logo file.
// 1. Put the unmodified logo in img/partner/ as vd-alusysteme-logo.png (or .svg / .webp).
// 2. Run from the project root:  node tools/partner-logo.mjs
// Do not change the logo's proportions or colours (VD requirement).
import fs from 'node:fs';

const dir = 'img/partner';
const file = ['png', 'svg', 'webp', 'jpg'].map((e) => `vd-alusysteme-logo.${e}`).find((f) => fs.existsSync(`${dir}/${f}`));
if (!file) {
  console.error('Logo not found. Expected img/partner/vd-alusysteme-logo.png (or .svg/.webp/.jpg).');
  process.exit(1);
}
const pages = fs.readdirSync('.').filter((f) => f.endsWith('.html'));
let n = 0;
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8');
  const out = s.replace(
    /<!-- VD-LOGO -->[\s\S]*?<!-- \/VD-LOGO -->/g,
    `<!-- VD-LOGO --><div class="rf-logo-slot"><img src="${dir}/${file}" alt="VD AluSysteme Dietrich GmbH logo" loading="lazy"/></div><!-- /VD-LOGO -->`
  );
  if (out !== s) {
    fs.writeFileSync(p, out, 'utf8');
    n++;
  }
}
console.log(`Logo placed in ${n} page(s).`);
