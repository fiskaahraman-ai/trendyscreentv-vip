// Build-time image pipeline: responsive WebP widths (static export does not optimise images) and one 1200x630 OG image per page.
// Run by `npm run build` before `next build`. Output: public/img, public/og, src/data/image-manifest.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets', 'source');
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
for (const im of images) {
  if (im.name === 'match-night') continue; // hero is built below (AVIF + WebP, phone crop)
  const input = path.join(srcDir, im.source);
  const meta0 = await sharp(input).metadata();
  const [rw, rh] = im.ratio;
  // crop box with the requested ratio from the largest possible area
  let cw = meta0.width, ch = Math.round((cw * rh) / rw);
  if (ch > meta0.height) { ch = meta0.height; cw = Math.round((ch * rw) / rh); }
  const entry = { widths: [], ratio: im.ratio };
  for (const w of im.widths) {
    if (w > cw) continue;
    const h = Math.round((w * rh) / rw);
    const out = path.join(imgDir, `${im.name}-${w}.webp`);
    await sharp(input)
      .resize({ width: cw, height: ch, fit: 'cover', position: im.position === 'centre' ? 'centre' : sharp.strategy.attention })
      .resize({ width: w, height: h, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: im.quality || 90 })
      .toFile(out);
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * rh) / rw);
  manifest[im.name] = entry;
}
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));

// ---------- hero: AVIF + WebP, desktop 16:9 and phone 3:4 crop ----------
const heroSrc = path.join(srcDir, 'match-night.jpg');
const hm = await sharp(heroSrc).metadata();
const heroSets = {
  d: { widths: [960, 1280, 1600, 1920], ratio: [16, 9], extract: { left: 0, top: 0, width: hm.width, height: Math.round((hm.width * 9) / 16) } },
  m: { widths: [480, 640, 828], ratio: [3, 4], extract: { left: 1080, top: 0, width: 1200, height: 1600 } },
};
const heroManifest = {};
for (const [key, set] of Object.entries(heroSets)) {
  const [rw, rh] = set.ratio;
  heroManifest[key] = { widths: set.widths, width: Math.max(...set.widths), height: Math.round((Math.max(...set.widths) * rh) / rw) };
  for (const w of set.widths) {
    const h = Math.round((w * rh) / rw);
    const base = () => sharp(heroSrc).extract(set.extract).resize({ width: w, height: h, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 });
    await base().avif({ quality: 52, effort: 6 }).toFile(path.join(imgDir, `hero-${key}-${w}.avif`));
    await base().webp({ quality: 72 }).toFile(path.join(imgDir, `hero-${key}-${w}.webp`));
  }
}
fs.writeFileSync(path.join(root, 'src', 'data', 'hero-manifest.json'), JSON.stringify(heroManifest, null, 1));

// ---------- OG images ----------
const pages = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/setup/iptv-${k}/`, ...v })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};
const hero = path.join(srcDir, 'match-night.jpg');
let n = 0;
for (const p of pages) {
  const slug = p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const title = p.title.replace(/^TrendyScreen TV( & TrendyScreen IPTV)?[:,|]?\s*/, '') || p.title;
  const lines = wrap(title, 24);
  const offset = (n++ * 137) % 600;
  const bg = await sharp(hero)
    .extract({ left: offset, top: 0, width: 1800, height: 945 })
    .resize(1200, 630)
    .modulate({ brightness: 0.6, saturation: 0.9 })
    .toBuffer();
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 78}">${esc(l)}</tspan>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0F2C30" stop-opacity="0.92"/><stop offset="0.75" stop-color="#0F2C30" stop-opacity="0.35"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect x="70" y="70" width="64" height="8" fill="#F07167"/>
<text x="70" y="130" font-family="Arial, sans-serif" font-weight="bold" font-size="34" fill="#F2E9DC">TrendyScreen TV</text>
<text x="70" y="270" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">${tspans}</text>
<text x="70" y="574" font-family="Arial, sans-serif" font-size="28" fill="#CFE3E0">trendyscreentv.vip  |  IPTV you can test first</text>
</svg>`;
  await sharp(bg).composite([{ input: Buffer.from(svg) }]).png({ compressionLevel: 9, palette: true }).toFile(path.join(ogDir, `ts-${slug}.png`));
}
// apple touch icon from the logo mark
const icon = `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="36" fill="#0F2C30"/><rect x="22" y="34" width="136" height="94" rx="26" fill="#F07167"/><path d="M74 56v50l42-25z" fill="#0F2C30"/><rect x="56" y="144" width="68" height="14" rx="7" fill="#F2E9DC"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile(path.join(root, 'src', 'app', 'apple-icon.png'));
console.log(`images: ${images.length} sources, og: ${pages.length}`);
