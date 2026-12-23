// Fills the factory photo grid on partner.html from img/partner/factory/.
// Use only photos VD has confirmed in writing. Run from the project root:  node tools/partner-photos.mjs
import fs from 'node:fs';
const dir = 'img/partner/factory';
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort() : [];
if (!files.length) {
  console.error('No photos in ' + dir);
  process.exit(1);
}
const html = '<!-- FACTORY-PHOTOS --><div class="rf-grid c3">' +
  files.map((f, i) => '<img class="rf-factory-photo" alt="VD AluSysteme production facility in Assamstadt, Germany (photo ' + (i + 1) + ')" loading="lazy" src="' + dir + '/' + encodeURI(f) + '"/>').join('') +
  '</div><!-- /FACTORY-PHOTOS -->';
const raw = fs.readFileSync('partner.html', 'utf8');
const out = raw.replace(/<!-- FACTORY-PHOTOS -->[\s\S]*?<!-- \/FACTORY-PHOTOS -->/, () => html);
fs.writeFileSync('partner.html', out, 'utf8');
console.log('Placed ' + files.length + ' photo(s).');
