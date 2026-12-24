// Pulls prices, options, stock and photos from the public WooCommerce Store API of amerproducts.com.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { PRODUCTS } from '../src/data/products.mjs';

const API = 'https://amerproducts.com/wp-json/wc/store/v1/products';
const root = new URL('../', import.meta.url);
// Second cocoa shot is on a grey gradient that does not match the rest.
const SKIP = new Set(['1796-1']);
// The live store shows the sweet almond bottle on the flaxseed page; this is the right one from the same shoot.
const OWN = new Set(['1105-0']);
const out = new URL('public/photos/', root);
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
const jod = (v) => Number(v) / 100;
const norm = (s) => decodeURIComponent(s).replace(/[\s\-–]+/g, '');

// White-background shots: even out the backdrop and frame every pack at the same scale.
async function pack(buf, limit) {
  const img = sharp(buf).rotate().resize({ width: 1600 }).removeAlpha();
  const { data, info: { width: w, height: h } } = await img.raw().toBuffer({ resolveWithObject: true });
  const edge = (x, y, c) => { const v = data[(y * w + x) * 3 + c]; return v < 215 ? 250 : v; };
  const dark = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const L = [0, 0, 0], R = [0, 0, 0];
    for (let c = 0; c < 3; c++) for (let k = 0; k < 8; k++) { L[c] += edge(6 + k * 5, y, c) / 8; R[c] += edge(w - 7 - k * 5, y, c) / 8; }
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3, t = x / w; let low = 255;
      for (let c = 0; c < 3; c++) { const v = Math.min(255, (data[i + c] * 256) / (L[c] + (R[c] - L[c]) * t)); data[i + c] = v; if (v < low) low = v; }
      dark[y * w + x] = low < limit ? 1 : 0;
    }
  }
  // Columns first (ignores the thin floor line some shots have), then rows inside those columns.
  let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let x = 0; x < w; x++) { let n = 0; for (let y = 0; y < h; y++) n += dark[y * w + x]; if (n > 24) { x0 = Math.min(x0, x); x1 = x; } }
  for (let y = 0; y < h; y++) { let n = 0; for (let x = x0; x <= x1; x++) n += dark[y * w + x]; if (n > 24) { y0 = Math.min(y0, y); y1 = y; } }
  const open = y0 < 30; // a spoon comes in from the top: keep the top edge
  const bw = x1 - x0, bh = y1 - y0;
  const H = Math.round(open ? Math.max(bh / 0.88, bw / 0.9 / 0.8) : Math.max(bh / 0.76, bw / 0.74 / 0.8)), W = Math.round(H * 0.8);
  const left = Math.round((x0 + x1) / 2 - W / 2), top = open ? 0 : Math.round((y0 + y1) / 2 - H / 2);
  const pad = Math.max(0, -left, -top, left + W - w, top + H - h);
  const flat = await sharp(data, { raw: { width: w, height: h, channels: 3 } }).extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#fff' }).png().toBuffer();
  return sharp(flat).extract({ left: left + pad, top: top + pad, width: W, height: H });
}

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });
const live = new Map((await (await get(`${API}?per_page=100`)).json()).map((p) => [p.id, p]));
const catalog = {};
for (const { id } of PRODUCTS) {
  const p = live.get(id);
  if (!p) { console.warn('not on the live store:', id); continue; }
  const photos = [];
  for (const [n, im] of p.images.entries()) {
    if (SKIP.has(`${id}-${n}`)) continue;
    const buf = OWN.has(`${id}-${n}`) ? await fs.readFile(new URL(`photos-src/${id}-${n}.jpg`, root)) : Buffer.from(await (await get(im.src)).arrayBuffer());
    const { data } = await sharp(buf).rotate().resize(60, 60, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let bright = 0; for (let y = 6; y < 54; y++) if (Math.min(data[(y * 60 + 1) * 3], data[(y * 60 + 1) * 3 + 2]) > 235) bright++;
    const isPack = bright > 40;
    const src = isPack ? await (await pack(buf, id === 1132 || id === 1141 ? 244 : 205)).png().toBuffer() : await sharp(buf).rotate().png().toBuffer();
    const name = `${id}-${n}`; const meta = await sharp(src).metadata();
    for (const s of [480, 1200]) await sharp(src).resize({ width: s, withoutEnlargement: true }).webp({ quality: 82 }).toFile(new URL(`${name}-${s}.webp`, out).pathname.replace(/^\/(\w:)/, '$1').replace(/%20/g, ' '));
    photos.push({ name, pack: isPack, w: meta.width, h: meta.height });
  }
  const terms = p.attributes[0]?.terms.map((t) => t.name) ?? [];
  const options = [];
  for (const v of p.variations) {
    const d = await (await get(`${API}/${v.id}`)).json();
    const raw = v.attributes[0].value;
    options.push({ id: v.id, label: terms.find((t) => norm(t) === norm(raw)) ?? decodeURIComponent(raw), price: jod(d.prices.price), stock: d.is_in_stock });
  }
  options.sort((a, b) => a.price - b.price);
  catalog[id] = { price: options[0]?.price ?? jod(p.prices.price), max: options.at(-1)?.price ?? null, was: jod(p.prices.regular_price), stock: p.is_in_stock, options, photos };
  console.log(id, photos.map((x) => (x.pack ? 'pack' : 'scene')).join(' '), options.map((o) => `${o.label}=${o.price}`).join(' | '));
}
await fs.writeFile(new URL('src/data/catalog.json', root), JSON.stringify(catalog, null, 1));
