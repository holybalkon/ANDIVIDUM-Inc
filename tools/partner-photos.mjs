// Fills the factory photo grid on partner.html from img/factory/.
// Add new photos to the PHOTOS list below (file name, caption, alt text), then run from the project root:
//   node tools/partner-photos.mjs
// Use only photos VD has approved for the website.
import fs from 'node:fs';

const dir = 'img/factory';
const PHOTOS = [
  ['vd-buro-extr-2-e967b6-1920.webp', 'The VD AluSysteme plant in Assamstadt', 'Aerial view of the VD AluSysteme production site in Assamstadt, Germany, with solar panels on the roofs', true],
  ['lager-5124a4-1378.webp', 'Aluminum profile warehouse', 'Warehouse with stacked aluminum profiles and an electric forklift at the VD AluSysteme plant'],
  ['produktion-e49602-1379.webp', 'Profile machining', 'Machine operator at a profile processing machine in the VD AluSysteme production hall'],
  ['produktion-scaled-424113-1920.webp', 'Production line', 'Machine operator working on a production line at the VD AluSysteme plant'],
  ['u-produktion-scaled-20dd03-1600.webp', 'Glass handling', 'Worker moving glass with a vacuum lifter in the VD AluSysteme production hall'],
  ['1-1-2-glass-tempering-machine-11-1b6ad4-800.webp', 'Glass tempering furnace', 'Glass tempering furnace at the VD AluSysteme plant'],
  ['konsturktion-b15a61-1378.webp', 'Design and engineering', 'Engineer reviewing an aluminum profile cross-section drawing on a screen'],
  ['produktionsschnitte-scaled-bda210-1600.webp', 'Profile cross-sections', 'Display wall with VD AluSysteme aluminum profile cross-sections'],
  ['auslieferung-a14cb1-1377.webp', 'Dispatch and delivery', 'Loading area with a delivery van and a forklift carrying aluminum profiles at the VD AluSysteme plant'],
];

const missing = PHOTOS.filter(([f]) => !fs.existsSync(`${dir}/${f}`)).map(([f]) => f);
if (missing.length) {
  console.error('Missing files in ' + dir + ':\n' + missing.join('\n'));
  process.exit(1);
}
const fig = ([f, cap, alt, wide]) =>
  `<figure class="rf-factory-fig${wide ? ' wide' : ''}"><img class="rf-factory-photo" alt="${alt}" loading="lazy" src="${dir}/${f}"/><figcaption>${cap}</figcaption></figure>`;
const [lead, ...rest] = PHOTOS;
const html = `<!-- FACTORY-PHOTOS --><div class="rf-factory-gal">${fig(lead)}<div class="rf-grid c4">${rest.map(fig).join('')}</div></div><!-- /FACTORY-PHOTOS -->`;
const raw = fs.readFileSync('partner.html', 'utf8');
if (!/<!-- FACTORY-PHOTOS -->[\s\S]*?<!-- \/FACTORY-PHOTOS -->/.test(raw)) {
  console.error('FACTORY-PHOTOS markers not found in partner.html');
  process.exit(1);
}
fs.writeFileSync('partner.html', raw.replace(/<!-- FACTORY-PHOTOS -->[\s\S]*?<!-- \/FACTORY-PHOTOS -->/, () => html), 'utf8');
console.log('Placed ' + PHOTOS.length + ' photos.');
