/* Our Closet: a shared wardrobe, trial room and lookbook for two people.
 *
 * Everything is stored in this browser's IndexedDB: no server, no account.
 * Photos never leave the device unless you export a backup.
 *
 * Layout of this file:
 *   1. Constants (categories, statuses, colours, occasions)
 *   2. Small helpers
 *   3. Storage (IndexedDB) and photo cache
 *   4. Data operations
 *   5. Photo processing (resize, background removal)
 *   6. Router and views
 *   7. Dialogs
 *   8. Trial room interaction (drag, pinch, resize)
 *   9. Backup
 *  10. Start-up
 */
'use strict';

/* ------------------------------------------------------------------ 1. Constants */

const CATEGORIES = [
  { id: 'tops', label: 'Tops', emoji: '👕', subs: ['T-shirt', 'Shirt', 'Blouse', 'Top', 'Polo', 'Sweater', 'Hoodie', 'Crop top'] },
  { id: 'bottoms', label: 'Bottoms', emoji: '👖', subs: ['Jeans', 'Trousers', 'Chinos', 'Shorts', 'Skirt', 'Leggings', 'Joggers', 'Palazzo'] },
  { id: 'dresses', label: 'Dresses & jumpsuits', emoji: '👗', subs: ['Dress', 'Gown', 'Jumpsuit', 'Co-ord set'] },
  { id: 'ethnic', label: 'Ethnic wear', emoji: '🥻', subs: ['Saree', 'Lehenga', 'Anarkali', 'Salwar suit', 'Kurta', 'Kurta set', 'Sherwani', 'Nehru jacket', 'Bandhgala', 'Dhoti', 'Dupatta'] },
  { id: 'outerwear', label: 'Outerwear & suits', emoji: '🧥', subs: ['Blazer', 'Suit', 'Jacket', 'Coat', 'Cardigan', 'Shrug', 'Waistcoat'] },
  { id: 'footwear', label: 'Footwear', emoji: '👟', subs: ['Sneakers', 'Formal shoes', 'Loafers', 'Heels', 'Flats', 'Sandals', 'Juttis', 'Kolhapuris', 'Boots', 'Flip-flops'] },
  { id: 'bags', label: 'Bags & wallets', emoji: '👜', subs: ['Handbag', 'Clutch', 'Tote', 'Backpack', 'Sling', 'Potli', 'Wallet', 'Laptop bag'] },
  { id: 'jewellery', label: 'Jewellery', emoji: '💍', subs: ['Necklace', 'Earrings', 'Ring', 'Bracelet', 'Bangles', 'Maang tikka', 'Nose ring', 'Anklet', 'Chain', 'Cufflinks'] },
  { id: 'watches', label: 'Watches', emoji: '⌚', subs: ['Watch', 'Smartwatch'] },
  { id: 'eyewear', label: 'Eyewear', emoji: '🕶️', subs: ['Sunglasses', 'Spectacles'] },
  { id: 'accessories', label: 'Accessories', emoji: '🧣', subs: ['Belt', 'Tie', 'Bow tie', 'Pocket square', 'Scarf', 'Stole', 'Hat', 'Cap', 'Hair accessory', 'Socks'] },
  { id: 'activewear', label: 'Activewear & swim', emoji: '🏃', subs: ['Gym top', 'Track pants', 'Sports bra', 'Swimwear', 'Yoga set'] },
  { id: 'lounge', label: 'Nightwear & lounge', emoji: '🛌', subs: ['Pyjamas', 'Nightdress', 'Lounge set', 'Robe'] },
  { id: 'fragrance', label: 'Fragrance & grooming', emoji: '🧴', subs: ['Perfume', 'Deodorant', 'Attar'] },
];
const CAT = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

// Where a piece first lands on the trial-room figure (percent of the stage).
const SLOT = {
  eyewear: { y: 11, w: 20 }, jewellery: { y: 21, w: 20 }, tops: { y: 35, w: 50 },
  outerwear: { y: 37, w: 58 }, dresses: { y: 52, w: 56 }, ethnic: { y: 52, w: 60 },
  activewear: { y: 45, w: 50 }, lounge: { y: 50, w: 52 }, bottoms: { y: 70, w: 40 },
  footwear: { y: 94, w: 32 }, bags: { x: 82, y: 55, w: 28 }, watches: { x: 22, y: 54, w: 12 },
  accessories: { y: 50, w: 26 }, fragrance: { x: 86, y: 88, w: 14 },
};

const STATUSES = [
  { id: 'available', label: 'Available', short: 'In closet' },
  { id: 'laundry', label: 'In the laundry', short: 'Laundry' },
  { id: 'drycleaner', label: 'At the dry cleaner', short: 'Dry cleaner' },
  { id: 'lent', label: 'Lent to someone', short: 'Lent out' },
  { id: 'repair', label: 'Needs repair or tailoring', short: 'Repair' },
  { id: 'stored', label: 'Stored away (off-season)', short: 'Stored' },
  { id: 'donate', label: 'To donate or sell', short: 'Donate' },
];
const STATUS = Object.fromEntries(STATUSES.map(s => [s.id, s]));

const COLORS = [
  ['black', '#1d1d1f'], ['white', '#fafafa'], ['grey', '#9a9a9a'], ['beige', '#dcc9a8'],
  ['brown', '#7a5436'], ['navy', '#22315c'], ['blue', '#3d7cc9'], ['teal', '#2f8a8a'],
  ['green', '#3f7d4f'], ['olive', '#6b7a3b'], ['yellow', '#e9c440'], ['mustard', '#c9962c'],
  ['orange', '#e5823a'], ['red', '#c8323a'], ['maroon', '#6e1f2b'], ['pink', '#e98fb3'],
  ['peach', '#f2b28f'], ['purple', '#7a4fa0'], ['lavender', '#b9a6dc'], ['gold', '#c9a24a'],
  ['silver', '#c0c4c8'], ['multi', 'multi'],
];
const COLOR = Object.fromEntries(COLORS);

const SEASONS = [['summer', 'Summer'], ['monsoon', 'Monsoon'], ['winter', 'Winter'], ['all', 'All year']];
const WEATHER = [['', 'Any weather'], ['hot', 'Hot'], ['mild', 'Mild'], ['cold', 'Cold'], ['rain', 'Rainy']];

const DEFAULT_OCCASIONS = [
  { id: 'party', label: 'Party', emoji: '🎉', subs: ['House party', 'Club night', 'Cocktail party', 'Birthday', 'Office party', "New Year's Eve"],
    tips: ['Keep one statement piece per look: sequins, a bold jacket or big earrings, not all three.', 'Plan a matching pair of looks for when you arrive together.', 'Save a "safe" party look you can put on in five minutes.'] },
  { id: 'date', label: 'Date', emoji: '❤️', subs: ['Coffee date', 'Dinner date', 'Anniversary', 'Movie night', 'Brunch', 'Surprise plan'],
    tips: ['Note the restaurant or place in the wear log so you don\'t repeat a look there.', 'Coordinate one colour between the two of you rather than matching fully.', 'Keep a comfortable-shoes version for walking dates.'] },
  { id: 'vacation', label: 'Vacation', emoji: '🏖️', subs: ['Beach', 'Mountains & snow', 'City break', 'Road trip', 'Cruise', 'Resort'],
    tips: ['Build a capsule: 3 bottoms + 5 tops that all mix gives 15 outfits.', 'Put the looks into a Trip to get a packing checklist.', 'Plan one dressy look for the nice dinner and one for photos.'] },
  { id: 'themes', label: 'Themes', emoji: '🎭', subs: ['All white', 'All black', 'Retro 70s', 'Bollywood night', 'Black tie', 'Halloween', 'Colour of the day'],
    tips: ['Theme parties come round again: save the look so next year it is ready.', 'Tag pieces that work for several themes (gold jewellery, a black blazer).'] },
  { id: 'festive', label: 'Festive', emoji: '🪔', subs: ['Diwali', 'Holi', 'Navratri', 'Ganesh Chaturthi', 'Eid', 'Christmas', 'Puja at home', 'Raksha Bandhan'],
    tips: ['Navratri: plan nine looks, one for each day\'s colour, in one go.', 'Holi: keep an "old whites" look of things you don\'t mind ruining.', 'Diwali spans several days: plan the puja look and the card-party look separately.'] },
  { id: 'wedding', label: 'Weddings', emoji: '💍', subs: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding ceremony', 'Reception', 'Engagement', 'Cocktail'],
    tips: ['Make one look per function, then add them all to a Trip for a destination wedding.', 'Haldi: yellow, and nothing you love too much.', 'Check the wear log so you don\'t repeat an outfit in front of the same family.'] },
  { id: 'work', label: 'Work', emoji: '💼', subs: ['Office formal', 'Business casual', 'Client meeting', 'Friday casual', 'Conference', 'Interview'],
    tips: ['Plan the week on Sunday: five looks, nothing at the laundry.', 'Keep a "big meeting" look always ready.'] },
  { id: 'active', label: 'Active', emoji: '🏃', subs: ['Gym', 'Yoga', 'Hike', 'Swim', 'Run', 'Sports match'], tips: [] },
  { id: 'everyday', label: 'Everyday', emoji: '☕', subs: ['Weekend errands', 'Lounge at home', 'Family visit', 'Airport & travel', 'Kids\' school event'], tips: [] },
  { id: 'others', label: 'Others', emoji: '➕', subs: [], tips: ['Add your own occasions in Settings, such as "Temple visit" or "Photo shoot".'] },
];

const OWNERS = ['a', 'b', 'shared'];

const FIGURE_SVG = `<svg class="figure" viewBox="0 0 300 400" aria-hidden="true"><g fill="currentColor"><circle cx="150" cy="44" r="23"/><path d="M128 76 Q150 86 172 76 L198 84 Q213 90 215 106 L226 198 Q227 209 219 210 L211 210 L200 128 L196 206 L204 382 Q204 392 193 392 L163 392 L154 236 L146 236 L137 392 L107 392 Q96 392 96 382 L104 206 L100 128 L89 210 L81 210 Q73 209 74 198 L85 106 Q87 90 102 84 Z"/></g></svg>`;

const AI_CUTOUT_URL = 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm';

/* ------------------------------------------------------------------ 2. Helpers */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const clone = o => JSON.parse(JSON.stringify(o));

function localISO(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}
const today = () => localISO();
function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', ...(sameYear ? {} : { year: 'numeric' }) });
}
function ago(iso) {
  if (!iso) return 'never';
  const n = daysBetween(iso, today());
  if (n <= 0) return 'today';
  if (n === 1) return 'yesterday';
  if (n < 30) return `${n} days ago`;
  if (n < 365) return `${Math.round(n / 30)} months ago`;
  return `${(n / 365).toFixed(1).replace(/\.0$/, '')} years ago`;
}
function money(n) {
  if (n == null || n === '' || isNaN(n)) return '';
  const cur = S.settings.currency || '';
  return cur + Number(n).toLocaleString(cur === '₹' ? 'en-IN' : undefined, { maximumFractionDigits: 0 });
}
const plural = (n, w, p = w + 's') => `${n} ${n === 1 ? w : p}`;

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}

function swatch(c) {
  const v = COLOR[c];
  if (!v) return '';
  const bg = v === 'multi' ? 'conic-gradient(#c8323a,#e9c440,#3f7d4f,#3d7cc9,#7a4fa0,#c8323a)' : v;
  return `<span class="sw" style="background:${bg}" title="${esc(c)}"></span>`;
}

function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* ------------------------------------------------------------------ 3. Storage */

const DB_NAME = 'our-closet';
const STORES = ['items', 'looks', 'trips', 'wears', 'images', 'kv'];
let dbPromise;

function openDB() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => {
      for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' });
    };
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

function tx(store, mode, fn) {
  dbPromise ||= openDB();
  return dbPromise.then(db => new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => resolve(req ? req.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('Storage was refused. Is the device out of space?'));
  }));
}
const db = {
  all: s => tx(s, 'readonly', st => st.getAll()),
  get: (s, id) => tx(s, 'readonly', st => st.get(id)),
  put: (s, v) => tx(s, 'readwrite', st => { st.put(v); }),
  del: (s, id) => tx(s, 'readwrite', st => { st.delete(id); }),
  clear: s => tx(s, 'readwrite', st => { st.clear(); }),
};

const urlCache = new Map();
async function imgURL(id) {
  if (!id) return '';
  if (urlCache.has(id)) return urlCache.get(id);
  const rec = await db.get('images', id);
  if (!rec) return '';
  const u = URL.createObjectURL(rec.blob);
  urlCache.set(id, u);
  return u;
}
async function saveImage(blob) {
  const id = uid();
  await db.put('images', { id, blob });
  return id;
}
async function deleteImage(id) {
  if (!id) return;
  await db.del('images', id);
  const u = urlCache.get(id);
  if (u) { URL.revokeObjectURL(u); urlCache.delete(id); }
}
// Fill in every <img data-img="id"> under root from the photo store.
function hydrate(root = document) {
  $$('img[data-img]', root).forEach(async el => {
    const id = el.dataset.img;
    if (!id || el.dataset.loaded === id) return;
    el.dataset.loaded = id;
    const u = await imgURL(id);
    if (u) el.src = u;
  });
}

/* ------------------------------------------------------------------ 4. Data */

const S = {
  items: [], looks: [], trips: [], wears: [], settings: null,
  view: 'home',
  ui: {
    closet: { owner: 'all', q: '', cat: '', status: '', color: '', season: '', sort: 'new', drafts: false },
    looks: { occ: 'all', people: 'all' },
    homeOcc: '',
    tripId: null,
  },
  trial: null,
};

function defaultSettings() {
  return {
    id: 'settings',
    people: { a: { name: 'Me', bodyId: null }, b: { name: 'My wife', bodyId: null } },
    currency: '₹',
    occasions: clone(DEFAULT_OCCASIONS).map(({ tips, ...o }) => o),
    onboarded: false,
  };
}
function blankTrial() {
  return { mode: 'a', active: 'a', stages: { a: { layers: [], body: true }, b: { layers: [], body: true } }, sel: null, lookId: null, preset: null, drawer: { cat: '', q: '', all: false } };
}

const ownerName = o => o === 'shared' ? 'Shared' : (S.settings.people[o]?.name || o);
const peopleName = p => p === 'couple' ? `${ownerName('a')} & ${ownerName('b')}` : ownerName(p);
const itemById = id => S.items.find(i => i.id === id);
const lookById = id => S.looks.find(l => l.id === id);
const occById = id => S.settings.occasions.find(o => o.id === id) || { id, label: id || 'Unsorted', emoji: '🏷️', subs: [] };
const occTips = id => DEFAULT_OCCASIONS.find(o => o.id === id)?.tips || [];

function wearsOfItem(id) { return S.wears.filter(w => w.itemIds.includes(id)); }
function wearCount(id) { return S.wears.reduce((n, w) => n + (w.itemIds.includes(id) ? 1 : 0), 0); }
function lastWorn(id) {
  let last = '';
  for (const w of S.wears) if (w.itemIds.includes(id) && w.date > last) last = w.date;
  return last;
}
function lookItemIds(look) {
  const ids = [];
  for (const st of Object.values(look.stages || {})) for (const L of st.layers) if (!ids.includes(L.itemId) && itemById(L.itemId)) ids.push(L.itemId);
  return ids;
}
function lookWears(look) { return S.wears.filter(w => w.lookId === look.id).sort((a, b) => b.date.localeCompare(a.date)); }
function lookReady(look) { return lookItemIds(look).every(id => itemById(id)?.status === 'available'); }

async function putItem(it) {
  it.updatedAt = Date.now();
  await db.put('items', it);
  const i = S.items.findIndex(x => x.id === it.id);
  if (i >= 0) S.items[i] = it; else S.items.unshift(it);
}
async function removeItem(it) {
  await db.del('items', it.id);
  await deleteImage(it.imageId);
  if (it.originalId && it.originalId !== it.imageId) await deleteImage(it.originalId);
  S.items = S.items.filter(x => x.id !== it.id);
}
async function putLook(l) {
  l.updatedAt = Date.now();
  await db.put('looks', l);
  const i = S.looks.findIndex(x => x.id === l.id);
  if (i >= 0) S.looks[i] = l; else S.looks.unshift(l);
}
async function putTrip(t) {
  await db.put('trips', t);
  const i = S.trips.findIndex(x => x.id === t.id);
  if (i >= 0) S.trips[i] = t; else S.trips.unshift(t);
}
async function putWear(w) {
  await db.put('wears', w);
  const i = S.wears.findIndex(x => x.id === w.id);
  if (i >= 0) S.wears[i] = w; else S.wears.push(w);
}
async function saveSettings() { await db.put('kv', S.settings); }
const saveTrialDraft = debounce(() => {
  const { sel, ...rest } = S.trial;
  db.put('kv', { id: 'trial', value: rest }).catch(() => {});
}, 400);

/* ------------------------------------------------------------------ 5. Photo processing */

function blobToImage(blob) {
  return new Promise((resolve, reject) => {
    const u = URL.createObjectURL(blob);
    const im = new Image();
    im.onload = () => { URL.revokeObjectURL(u); resolve(im); };
    im.onerror = () => { URL.revokeObjectURL(u); reject(new Error('That file could not be read as a photo.')); };
    im.src = u;
  });
}
const canvasToBlob = (c, type = 'image/png', q) => new Promise(r => c.toBlob(r, type, q));
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// Shrink a camera photo to at most `max` px on its long side.
async function shrinkPhoto(file, max = 1100) {
  const im = await blobToImage(file);
  const s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
  const c = makeCanvas(Math.round(im.naturalWidth * s), Math.round(im.naturalHeight * s));
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage(im, 0, 0, c.width, c.height);
  return canvasToBlob(c, 'image/jpeg', 0.86);
}

// Crop away fully transparent borders, leaving a little padding.
function trimCanvas(c) {
  const x = c.getContext('2d');
  const { width: w, height: h } = c;
  const p = x.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
    if (p[(y * w + xx) * 4 + 3] > 8) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const pad = 4;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
  const out = makeCanvas(x1 - x0 + 1, y1 - y0 + 1);
  out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}

/* Remove a plain backdrop (a bed sheet, a wall, the floor) by flood-filling
 * inwards from the photo's edges through pixels close to the edge colours.
 * Works well for flat-lays and hangers against a plain wall; for busy
 * backgrounds, use the AI cut-out. `strength` is 5..80. */
async function removePlainBackground(blob, strength = 32) {
  const im = await blobToImage(blob);
  const s = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight));
  const w = Math.round(im.naturalWidth * s), h = Math.round(im.naturalHeight * s);
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(im, 0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const p = img.data;

  // Reference colours: averaged patches at the corners and edge midpoints.
  const seeds = [];
  const pts = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1], [w >> 1, 0], [w >> 1, h - 1], [0, h >> 1], [w - 1, h >> 1]];
  for (const [sx, sy] of pts) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const xx = clamp(sx + dx, 0, w - 1), yy = clamp(sy + dy, 0, h - 1), k = (yy * w + xx) * 4;
      r += p[k]; g += p[k + 1]; b += p[k + 2]; n++;
    }
    seeds.push([r / n, g / n, b / n]);
  }
  const tol = strength * 1.6, tol2 = tol * tol, near2 = (tol * 0.35) ** 2, wide2 = (tol * 1.7) ** 2;
  const d2 = (k, c3) => (p[k] - c3[0]) ** 2 + (p[k + 1] - c3[1]) ** 2 + (p[k + 2] - c3[2]) ** 2;
  const seedDist = k => { let m = Infinity; for (const sd of seeds) { const v = d2(k, sd); if (v < m) m = v; } return m; };

  const bg = new Uint8Array(w * h);
  const q = new Int32Array(w * h);
  let qh = 0, qt = 0;
  const push = i => { bg[i] = 1; q[qt++] = i; };
  for (let xx = 0; xx < w; xx++) { for (const yy of [0, h - 1]) { const i = yy * w + xx; if (!bg[i] && seedDist(i * 4) <= tol2) push(i); } }
  for (let yy = 0; yy < h; yy++) { for (const xx of [0, w - 1]) { const i = yy * w + xx; if (!bg[i] && seedDist(i * 4) <= tol2) push(i); } }
  while (qh < qt) {
    const i = q[qh++], xx = i % w, yy = (i / w) | 0, k = i * 4;
    const here = [p[k], p[k + 1], p[k + 2]];
    const nb = [xx > 0 ? i - 1 : -1, xx < w - 1 ? i + 1 : -1, yy > 0 ? i - w : -1, yy < h - 1 ? i + w : -1];
    for (const j of nb) {
      if (j < 0 || bg[j]) continue;
      const sd = seedDist(j * 4);
      // Close to a backdrop colour, or a smooth continuation of the backdrop (soft shadows).
      if (sd <= tol2 || (d2(j * 4, here) <= near2 && sd <= wide2)) push(j);
    }
  }
  let kept = 0;
  for (let i = 0; i < w * h; i++) {
    if (bg[i]) { p[i * 4 + 3] = 0; continue; }
    kept++;
    // Feather the edge one pixel deep.
    const xx = i % w, yy = (i / w) | 0;
    let fg = 0, n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const X = xx + dx, Y = yy + dy;
      if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
      n++; if (!bg[Y * w + X]) fg++;
    }
    if (fg < n) p[i * 4 + 3] = Math.round(255 * (0.35 + 0.65 * fg / n));
  }
  if (kept < w * h * 0.01) throw new Error('That removed almost everything. Lower the strength, or use the AI cut-out.');
  ctx.putImageData(img, 0, 0);
  const out = trimCanvas(c);
  return canvasToBlob(out || c, 'image/png');
}

let aiModule = null;
async function aiCutout(blob) {
  if (!aiModule) aiModule = await import(AI_CUTOUT_URL);
  const out = await aiModule.removeBackground(blob, { output: { format: 'image/png' } });
  const im = await blobToImage(out);
  const c = makeCanvas(im.naturalWidth, im.naturalHeight);
  c.getContext('2d').drawImage(im, 0, 0);
  const t = trimCanvas(c);
  return canvasToBlob(t || c, 'image/png');
}

/* ------------------------------------------------------------------ 6. Router and views */

const VIEWS = { home: viewHome, closet: viewCloset, trial: viewTrial, looks: viewLooks, trips: viewTrips, insights: viewInsights, settings: viewSettings, more: viewMore };

function route() {
  const v = (location.hash.slice(1) || 'home').split('/')[0];
  S.view = VIEWS[v] ? v : 'home';
  render();
  $('#main').scrollTop = 0;
  window.scrollTo(0, 0);
}

function render() {
  const main = $('#main');
  main.innerHTML = VIEWS[S.view]();
  main.dataset.view = S.view;
  $$('[data-nav]').forEach(a => {
    const on = a.dataset.nav === S.view || (a.dataset.nav === 'more' && ['trips', 'insights', 'settings', 'more'].includes(S.view));
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  hydrate(main);
}

/* ---------- shared fragments */

function ownerTabs(current, act, withAll = true, extra = []) {
  const opts = [...(withAll ? [['all', 'Everyone']] : []), ['a', ownerName('a')], ['b', ownerName('b')], ['shared', 'Shared'], ...extra];
  return `<div class="seg" role="group">${opts.map(([v, l]) =>
    `<button type="button" class="${current === v ? 'on' : ''}" data-act="${act}" data-v="${v}" aria-pressed="${current === v}">${v !== 'all' && v !== 'couple' ? `<span class="dot ${v}"></span>` : ''}${esc(l)}</button>`).join('')}</div>`;
}

function itemCard(it, opts = {}) {
  const cat = CAT[it.category];
  const st = it.status !== 'available' ? `<span class="badge st-${it.status}">${esc(STATUS[it.status]?.short || it.status)}</span>` : '';
  const wc = wearCount(it.id);
  return `<button type="button" class="card item ${opts.picked ? 'picked' : ''}" data-act="${opts.act || 'item-open'}" data-id="${it.id}">
    <div class="ph">${it.imageId ? `<img data-img="${it.imageId}" alt="" loading="lazy">` : `<span class="emoji">${cat?.emoji || '👚'}</span>`}${st}${opts.picked ? '<span class="tick">✓</span>' : ''}</div>
    <div class="meta"><span class="dot ${it.owner}" title="${esc(ownerName(it.owner))}"></span><span class="nm">${esc(it.name || 'Untitled')}</span></div>
    ${opts.compact ? '' : `<div class="sub">${esc([it.sub || cat?.label, it.brand].filter(Boolean).join(' · '))}</div>
    <div class="sub">${(it.colors || []).slice(0, 4).map(swatch).join('')} <span class="muted">${wc ? `worn ${wc}×` : 'not worn yet'}</span></div>`}
  </button>`;
}

function lookCard(l) {
  const occ = occById(l.occasion);
  const ready = lookReady(l);
  const w = lookWears(l);
  return `<button type="button" class="card look" data-act="look-open" data-id="${l.id}">
    <div class="ph tall">${l.thumbId ? `<img data-img="${l.thumbId}" alt="" loading="lazy">` : '<span class="emoji">✨</span>'}
      ${ready ? '' : '<span class="badge st-laundry">Not ready</span>'}</div>
    <div class="meta"><span class="nm">${esc(l.name)}</span></div>
    <div class="sub">${occ.emoji} ${esc(l.sub || occ.label)} · ${esc(peopleName(l.people))}</div>
    <div class="sub muted">${w.length ? `Worn ${w.length}× · last ${fmtDate(w[0].date)}` : 'Not worn yet'}${l.rating ? ` · ${'★'.repeat(l.rating)}` : ''}</div>
  </button>`;
}

function empty(icon, title, body, btn = '') {
  return `<div class="empty"><div class="big">${icon}</div><h3>${title}</h3><p>${body}</p>${btn}</div>`;
}

/* ---------- Today */

function viewHome() {
  const st = S.settings;
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const out = S.items.filter(i => ['laundry', 'drycleaner', 'lent', 'repair'].includes(i.status));
  const drafts = S.items.filter(i => i.draft).length;
  const counts = OWNERS.map(o => [o, S.items.filter(i => i.owner === o).length]);

  let html = `<section class="hero"><h1>${greet}, ${esc(st.people.a.name)} & ${esc(st.people.b.name)}</h1>
    <p class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p></section>`;

  if (!st.onboarded) {
    html += `<section class="panel welcome"><h2>Welcome to your closet</h2>
      <p>Everything stays on this device. Start with your names, then add a few pieces.</p>
      <form data-submit="onboard" class="row wrap">
        <label class="fld"><span>Your name</span><input name="a" value="${esc(st.people.a.name === 'Me' ? '' : st.people.a.name)}" placeholder="e.g. Ameya" required></label>
        <label class="fld"><span>Your wife's name</span><input name="b" value="${esc(st.people.b.name === 'My wife' ? '' : st.people.b.name)}" placeholder="e.g. Priya" required></label>
        <button class="btn primary">Let's go</button>
      </form>
      <p class="small muted">Want to see how it works first? <button type="button" class="linkbtn" data-act="load-sample">Load a few sample pieces</button> (you can delete them later).</p>
    </section>`;
  }

  html += `<section class="stats">
    ${counts.map(([o, n]) => `<a class="stat" href="#closet" data-act="closet-owner" data-v="${o}"><span class="dot ${o}"></span><b>${n}</b><span>${esc(ownerName(o))}</span></a>`).join('')}
    <a class="stat" href="#looks"><b>${S.looks.length}</b><span>Saved looks</span></a>
    <a class="stat ${out.length ? 'warn' : ''}" href="#closet" data-act="closet-out"><b>${out.length}</b><span>Out of the closet</span></a>
  </section>`;

  if (drafts) html += `<a class="notice" href="#closet" data-act="closet-drafts">📸 ${plural(drafts, 'piece')} added by photo still need a name and category. Tap to finish them.</a>`;

  // What are we wearing?
  const occs = S.settings.occasions;
  const sel = S.ui.homeOcc;
  html += `<section class="panel"><h2>What are we wearing today?</h2>
    <div class="chips">${occs.map(o => `<button type="button" class="chip ${sel === o.id ? 'on' : ''}" data-act="home-occ" data-v="${o.id}">${o.emoji} ${esc(o.label)}</button>`).join('')}</div>`;
  if (sel) {
    const looks = S.looks.filter(l => l.occasion === sel)
      .map(l => ({ l, ready: lookReady(l), last: lookWears(l)[0]?.date || '' }))
      .sort((a, b) => (b.ready - a.ready) || a.last.localeCompare(b.last));
    if (looks.length) {
      html += `<p class="small muted">Ready looks first, least recently worn first.</p><div class="grid looks">${looks.slice(0, 8).map(x => lookCard(x.l)).join('')}</div>`;
    } else {
      html += `<p class="muted">No saved ${esc(occById(sel).label.toLowerCase())} looks yet.</p>`;
    }
    html += `<p><button type="button" class="btn" data-act="plan-look" data-occ="${sel}">＋ Plan a new ${esc(occById(sel).label.toLowerCase())} look</button></p>`;
  }
  html += `</section>`;

  // Trips
  const upcoming = S.trips.filter(t => !t.end || t.end >= today()).sort((a, b) => (a.start || '9').localeCompare(b.start || '9'));
  if (upcoming.length) {
    html += `<section class="panel"><h2>Coming up</h2><div class="list">${upcoming.slice(0, 3).map(tripRow).join('')}</div></section>`;
  }

  if (out.length) {
    html += `<section class="panel"><h2>Out of the closet</h2><div class="grid items small">${out.slice(0, 12).map(i => itemCard(i, { compact: true })).join('')}</div></section>`;
  }

  // Forgotten pieces
  const forgotten = S.items.filter(i => i.status === 'available' && !i.draft && (() => {
    const lw = lastWorn(i.id);
    if (lw) return daysBetween(lw, today()) > 180;
    return i.createdAt && (Date.now() - i.createdAt) > 60 * 86400000;
  })()).slice(0, 8);
  if (forgotten.length) {
    html += `<section class="panel"><h2>Haven't been worn in a while</h2><p class="small muted">Not worn in 6 months. Wear them, or think about donating.</p>
      <div class="grid items small">${forgotten.map(i => itemCard(i, { compact: true })).join('')}</div></section>`;
  }

  const recent = [...S.wears].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  if (recent.length) html += `<section class="panel"><h2>Recently worn</h2><div class="list">${recent.map(wearRow).join('')}</div></section>`;

  if (!S.items.length && st.onboarded) {
    html += empty('👚', 'Your closet is empty', 'Add your first piece. A photo on a plain bed sheet or wall works best.',
      `<button class="btn primary" data-act="item-new">＋ Add a piece</button> <button class="btn" data-act="quick-add">📸 Add many photos</button>`);
  }
  return html;
}

function wearRow(w) {
  const look = w.lookId ? lookById(w.lookId) : null;
  const names = look ? look.name : w.itemIds.map(id => itemById(id)?.name).filter(Boolean).join(', ');
  return `<div class="lrow"><span class="date">${fmtDate(w.date)}</span><span class="grow"><b>${esc(names || 'Deleted pieces')}</b>
    ${w.where || w.with ? `<span class="muted"> · ${esc([w.where, w.with && 'with ' + w.with].filter(Boolean).join(' '))}</span>` : ''}</span>
    <button type="button" class="iconbtn" data-act="wear-del" data-id="${w.id}" title="Delete this entry" aria-label="Delete this entry">✕</button></div>`;
}

/* ---------- Closet */

function closetFiltered() {
  const f = S.ui.closet;
  const q = f.q.trim().toLowerCase();
  let list = S.items.filter(i =>
    (f.owner === 'all' || i.owner === f.owner) &&
    (!f.cat || i.category === f.cat) &&
    (!f.status || (f.status === 'out' ? ['laundry', 'drycleaner', 'lent', 'repair'].includes(i.status) : i.status === f.status)) &&
    (!f.color || (i.colors || []).includes(f.color)) &&
    (!f.season || (i.seasons || []).includes(f.season) || (i.seasons || []).includes('all')) &&
    (!f.drafts || i.draft) &&
    (!q || [i.name, i.brand, i.sub, i.notes, i.location, (i.tags || []).join(' '), CAT[i.category]?.label].join(' ').toLowerCase().includes(q)));
  const by = {
    new: (a, b) => (b.createdAt || 0) - (a.createdAt || 0),
    worn: (a, b) => wearCount(b.id) - wearCount(a.id),
    least: (a, b) => (lastWorn(a.id) || '').localeCompare(lastWorn(b.id) || ''),
    price: (a, b) => (+b.price || 0) - (+a.price || 0),
    name: (a, b) => (a.name || '').localeCompare(b.name || ''),
  };
  return list.sort(by[f.sort] || by.new);
}

function viewCloset() {
  const f = S.ui.closet;
  if (f.drafts && !S.items.some(i => i.draft)) f.drafts = false;
  const list = closetFiltered();
  const value = list.reduce((s, i) => s + (+i.price || 0), 0);
  const opt = (v, l, cur) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  return `<div class="pagehead"><h1>Closet</h1>
      <div class="row"><button class="btn" data-act="quick-add" title="Pick many photos at once; fill in details later">📸 Add many</button>
      <button class="btn primary" data-act="item-new">＋ Add a piece</button></div></div>
    ${ownerTabs(f.owner, 'closet-owner')}
    <div class="filters">
      <input type="search" placeholder="Search name, brand, notes…" value="${esc(f.q)}" data-input="closet-q" aria-label="Search the closet">
      <select data-change="closet-f" data-k="cat" aria-label="Category">${opt('', 'All categories', f.cat)}${CATEGORIES.map(c => opt(c.id, `${c.emoji} ${c.label}`, f.cat)).join('')}</select>
      <select data-change="closet-f" data-k="status" aria-label="Status">${opt('', 'Any status', f.status)}${opt('out', 'Out of the closet', f.status)}${STATUSES.map(s => opt(s.id, s.label, f.status)).join('')}</select>
      <select data-change="closet-f" data-k="color" aria-label="Colour">${opt('', 'Any colour', f.color)}${COLORS.map(([c]) => opt(c, c[0].toUpperCase() + c.slice(1), f.color)).join('')}</select>
      <select data-change="closet-f" data-k="season" aria-label="Season">${opt('', 'Any season', f.season)}${SEASONS.map(([v, l]) => opt(v, l, f.season)).join('')}</select>
      <select data-change="closet-f" data-k="sort" aria-label="Sort">${opt('new', 'Newest first', f.sort)}${opt('worn', 'Most worn', f.sort)}${opt('least', 'Least recently worn', f.sort)}${opt('price', 'Highest price', f.sort)}${opt('name', 'Name', f.sort)}</select>
      ${f.drafts ? `<button class="chip on" data-act="closet-drafts-off">Needs details ✕</button>` : ''}
    </div>
    <p class="small muted">${plural(list.length, 'piece')}${value ? ` · worth ${money(value)}` : ''}</p>
    ${list.length ? `<div class="grid items">${list.map(i => itemCard(i)).join('')}</div>`
      : S.items.length ? empty('🔍', 'Nothing matches', 'Try clearing a filter.')
      : empty('👚', 'Nothing here yet', 'Add pieces one by one, or pick many photos at once and fill in the details later.',
        `<button class="btn primary" data-act="item-new">＋ Add a piece</button> <button class="btn" data-act="load-sample">Load samples</button>`)}`;
}

/* ---------- Trial room */

function viewTrial() {
  const T = S.trial;
  const owners = T.mode === 'couple' ? ['a', 'b'] : [T.mode];
  if (!owners.includes(T.active)) T.active = owners[0];
  const look = T.lookId ? lookById(T.lookId) : null;
  const preset = T.preset ? occById(T.preset.occasion) : null;
  const modeBtn = (v, l) => `<button type="button" class="${T.mode === v ? 'on' : ''}" data-act="trial-mode" data-v="${v}" aria-pressed="${T.mode === v}">${l}</button>`;
  const anyLayers = owners.some(o => T.stages[o].layers.length);
  return `<div class="pagehead"><h1>Trial room</h1>
      <div class="row"><button class="btn" data-act="trial-clear" ${anyLayers || look ? '' : 'disabled'}>Start over</button>
      <button class="btn primary" data-act="trial-save" ${anyLayers ? '' : 'disabled'}>${look ? 'Save look…' : 'Save as a look…'}</button></div></div>
    ${look ? `<p class="notice soft">Editing <b>${esc(look.name)}</b>. Saving updates it, or you can save a copy.</p>`
      : preset ? `<p class="notice soft">Planning a ${preset.emoji} <b>${esc(T.preset.sub || preset.label)}</b> look.</p>` : ''}
    <div class="seg" role="group" aria-label="Who is trying on">
      ${modeBtn('a', `<span class="dot a"></span>${esc(ownerName('a'))}`)}${modeBtn('b', `<span class="dot b"></span>${esc(ownerName('b'))}`)}${modeBtn('couple', '👫 Both of us')}
    </div>
    <div class="trial">
      <div class="trial-left">
        <div class="stages n${owners.length}">${owners.map(stageHTML).join('')}</div>
        <div id="layer-ctl" class="layer-ctl">${layerCtlHTML()}</div>
      </div>
      <aside class="drawer">${drawerHTML()}</aside>
    </div>`;
}

function stageHTML(o) {
  const T = S.trial, st = T.stages[o], body = S.settings.people[o].bodyId;
  const showBody = body && st.body;
  const cols = [...new Set(st.layers.flatMap(L => itemById(L.itemId)?.colors || []))];
  return `<div class="stage-wrap ${T.active === o ? 'active' : ''}">
    <div class="stage-label"><button type="button" class="linkbtn" data-act="trial-active" data-v="${o}"><span class="dot ${o}"></span>${esc(ownerName(o))}</button>
      ${body ? `<label class="small"><input type="checkbox" data-change="trial-body" data-owner="${o}" ${st.body ? 'checked' : ''}> my photo</label>`
        : `<a class="small" href="#settings" title="Use your own full-length photo as the mannequin">＋ photo</a>`}</div>
    <div class="stage ${showBody ? 'has-body' : ''}" data-stage="${o}">
      ${showBody ? `<img class="body" data-img="${body}" alt="">` : FIGURE_SVG}
      ${st.layers.map((L, i) => layerHTML(o, L, i)).join('')}
      ${st.layers.length ? '' : `<p class="stage-empty">Pick pieces ${T.mode === 'couple' ? 'for ' + esc(ownerName(o)) + ' ' : ''}from the list</p>`}
    </div>
    <div class="palette" title="Colours in this outfit">${cols.map(swatch).join('') || '<span class="small muted">No colours yet</span>'}</div>
  </div>`;
}

function layerHTML(o, L, i) {
  const it = itemById(L.itemId);
  if (!it) return '';
  const sel = S.trial.sel && S.trial.sel.o === o && S.trial.sel.i === i;
  const inner = it.imageId ? `<img data-img="${it.imageId}" alt="${esc(it.name)}" draggable="false">`
    : `<div class="ph-layer">${CAT[it.category]?.emoji || '👚'}<br>${esc(it.name)}</div>`;
  return `<div class="layer ${sel ? 'sel' : ''}" data-owner="${o}" data-idx="${i}" style="${layerStyle(L)}">${inner}</div>`;
}
const layerStyle = L => `left:${L.x}%;top:${L.y}%;width:${L.w}%;z-index:${100 + L.z};transform:translate(-50%,-50%)${L.flip ? ' scaleX(-1)' : ''}`;

function drawerHTML() {
  const T = S.trial, d = T.drawer, o = T.active;
  const onStage = new Set(T.stages[o].layers.map(L => L.itemId));
  const q = d.q.trim().toLowerCase();
  const list = S.items.filter(i => (i.owner === o || i.owner === 'shared') &&
    (d.all || i.status === 'available' || onStage.has(i.id)) &&
    (!d.cat || i.category === d.cat) &&
    (!q || [i.name, i.brand, i.sub].join(' ').toLowerCase().includes(q)));
  const cats = CATEGORIES.filter(c => S.items.some(i => i.category === c.id && (i.owner === o || i.owner === 'shared')));
  return `<div class="drawer-head"><b>Dressing <span class="dot ${o}"></span>${esc(ownerName(o))}</b>
      <label class="small"><input type="checkbox" data-change="drawer-all" ${d.all ? 'checked' : ''}> include pieces that are out</label></div>
    <input type="search" placeholder="Search pieces" value="${esc(d.q)}" data-input="drawer-q" aria-label="Search pieces">
    <div class="chips scroll"><button type="button" class="chip ${!d.cat ? 'on' : ''}" data-act="drawer-cat" data-v="">All</button>${cats.map(c =>
      `<button type="button" class="chip ${d.cat === c.id ? 'on' : ''}" data-act="drawer-cat" data-v="${c.id}">${c.emoji} ${esc(c.label)}</button>`).join('')}</div>
    ${list.length ? `<div class="grid items drawer-grid">${list.map(i => itemCard(i, { act: 'trial-toggle', compact: true, picked: onStage.has(i.id) })).join('')}</div>`
      : `<p class="muted small">${S.items.length ? 'No pieces match.' : 'Your closet is empty.'} <a href="#closet">Add pieces</a></p>`}`;
}

function layerCtlHTML() {
  const T = S.trial;
  if (!T.sel) return `<p class="small muted">Tap a piece in the list to put it on. Drag to move it; pinch, scroll or use the slider to resize.</p>`;
  const L = T.stages[T.sel.o]?.layers[T.sel.i];
  const it = L && itemById(L.itemId);
  if (!it) return '';
  return `<div class="row wrap"><b class="grow">${esc(it.name)}</b>
    <label class="row small"><span class="hide-sm">Size</span> <input type="range" min="4" max="140" step="1" value="${Math.round(L.w)}" data-input="layer-size" aria-label="Size"></label>
    <button type="button" class="btn sm" data-act="layer-z" data-v="1" title="Bring to front">⬆ Front</button>
    <button type="button" class="btn sm" data-act="layer-z" data-v="-1" title="Send to back">⬇ Back</button>
    <button type="button" class="btn sm" data-act="layer-flip" title="Mirror">↔ Flip</button>
    <button type="button" class="btn sm danger" data-act="layer-remove">✕ Take off</button></div>`;
}

/* ---------- Looks */

function viewLooks() {
  const f = S.ui.looks;
  const occs = S.settings.occasions;
  const list = S.looks.filter(l => (f.occ === 'all' || l.occasion === f.occ) && (f.people === 'all' || l.people === f.people))
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const count = id => S.looks.filter(l => l.occasion === id).length;
  let html = `<div class="pagehead"><h1>Looks</h1><button class="btn primary" data-act="plan-look" data-occ="${f.occ === 'all' ? '' : f.occ}">＋ New look</button></div>
    <div class="chips"><button type="button" class="chip ${f.occ === 'all' ? 'on' : ''}" data-act="looks-occ" data-v="all">All <span class="muted">${S.looks.length}</span></button>
    ${occs.map(o => `<button type="button" class="chip ${f.occ === o.id ? 'on' : ''}" data-act="looks-occ" data-v="${o.id}">${o.emoji} ${esc(o.label)} <span class="muted">${count(o.id) || ''}</span></button>`).join('')}</div>
    <div class="seg" role="group" aria-label="Whose looks">${[['all', 'Everyone'], ['a', ownerName('a')], ['b', ownerName('b')], ['couple', 'Both of us']].map(([v, l]) =>
      `<button type="button" class="${f.people === v ? 'on' : ''}" data-act="looks-people" data-v="${v}">${esc(l)}</button>`).join('')}</div>`;

  if (f.occ !== 'all') {
    const o = occById(f.occ);
    const tips = occTips(o.id);
    html += `<section class="panel ideas"><h2>${o.emoji} ${esc(o.label)} ideas</h2>
      ${o.subs.length ? `<p class="small muted">Plan a look for:</p><div class="chips">${o.subs.map(s => {
        const have = S.looks.some(l => l.occasion === o.id && l.sub === s);
        return `<button type="button" class="chip ${have ? 'done' : ''}" data-act="plan-look" data-occ="${o.id}" data-sub="${esc(s)}">${have ? '✓' : '＋'} ${esc(s)}</button>`;
      }).join('')}</div>` : ''}
      ${tips.length ? `<ul class="tips">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</section>`;
  }

  html += list.length ? `<div class="grid looks">${list.map(lookCard).join('')}</div>`
    : empty('✨', 'No looks saved here yet', 'Put an outfit together in the trial room and save it under an occasion. Next time it is one tap away.',
      `<button class="btn primary" data-act="plan-look" data-occ="${f.occ === 'all' ? '' : f.occ}">Open the trial room</button>`);
  return html;
}

/* ---------- Trips */

function tripRow(t) {
  const items = tripItemIds(t);
  const packed = items.filter(id => t.packed?.[id]).length;
  const pct = items.length ? Math.round(packed / items.length * 100) : 0;
  return `<button type="button" class="lrow trip" data-act="trip-open" data-id="${t.id}">
    <span class="grow"><b>${esc(t.name)}</b><span class="muted small"> ${esc(t.place || '')} ${t.start ? '· ' + fmtDate(t.start) + (t.end ? '–' + fmtDate(t.end) : '') : ''}</span></span>
    <span class="small">${plural(t.lookIds.length, 'look')} · ${packed}/${items.length} packed</span>
    <span class="bar"><i style="width:${pct}%"></i></span></button>`;
}
function tripItemIds(t) {
  const ids = [];
  for (const lid of t.lookIds) { const l = lookById(lid); if (l) for (const id of lookItemIds(l)) if (!ids.includes(id)) ids.push(id); }
  for (const id of t.extraIds || []) if (itemById(id) && !ids.includes(id)) ids.push(id);
  return ids;
}

function viewTrips() {
  const t = S.ui.tripId && S.trips.find(x => x.id === S.ui.tripId);
  if (!t) {
    return `<div class="pagehead"><h1>Trips & events</h1><button class="btn primary" data-act="trip-new">＋ New trip</button></div>
      <p class="muted">Pick the looks for a holiday or a wedding and get a packing checklist for both of you.</p>
      ${S.trips.length ? `<div class="list">${[...S.trips].sort((a, b) => (b.start || '').localeCompare(a.start || '')).map(tripRow).join('')}</div>`
        : empty('🧳', 'No trips yet', 'Make one for your next holiday or a family wedding.', '<button class="btn primary" data-act="trip-new">＋ New trip</button>')}`;
  }
  const ids = tripItemIds(t);
  const packed = ids.filter(id => t.packed?.[id]).length;
  const groups = OWNERS.map(o => [o, ids.map(itemById).filter(i => i && i.owner === o)]).filter(([, l]) => l.length);
  const notReady = ids.map(itemById).filter(i => i && i.status !== 'available' && !t.packed?.[i.id]);
  return `<div class="pagehead"><div><button type="button" class="linkbtn" data-act="trip-back">← All trips</button><h1>${esc(t.name)}</h1>
      <p class="muted">${esc(t.place || '')} ${t.start ? '· ' + fmtDate(t.start) + (t.end ? ' to ' + fmtDate(t.end) : '') : ''}${t.start && t.end ? ` · ${daysBetween(t.start, t.end) + 1} days` : ''}</p></div>
      <div class="row wrap"><button class="btn" data-act="trip-edit" data-id="${t.id}">Edit</button><button class="btn danger" data-act="trip-del" data-id="${t.id}">Delete</button></div></div>
    <section class="panel"><div class="row wrap"><h2 class="grow">Looks (${t.lookIds.length})</h2><button class="btn" data-act="trip-add-looks" data-id="${t.id}">＋ Add looks</button></div>
      ${t.lookIds.length ? `<div class="grid looks small">${t.lookIds.map(lookById).filter(Boolean).map(lookCard).join('')}</div>` : '<p class="muted">Add the looks you plan to wear. Their pieces go on the packing list.</p>'}</section>
    <section class="panel"><div class="row wrap"><h2 class="grow">Packing list</h2><span class="small">${packed}/${ids.length} packed</span>
      <button class="btn sm" data-act="trip-add-items" data-id="${t.id}">＋ Extra pieces</button>
      <button class="btn sm" data-act="trip-pack-all" data-id="${t.id}">Mark all packed</button>
      <button class="btn sm" data-act="trip-unpack" data-id="${t.id}">Clear ticks</button></div>
      <div class="bar big"><i style="width:${ids.length ? packed / ids.length * 100 : 0}%"></i></div>
      ${notReady.length ? `<p class="notice">⚠️ Not in the closet right now: ${notReady.map(i => `<b>${esc(i.name)}</b> (${esc(STATUS[i.status]?.short)})`).join(', ')}</p>` : ''}
      ${groups.map(([o, list]) => `<h3><span class="dot ${o}"></span>${esc(ownerName(o))}</h3><div class="checklist">${list.map(i => `
        <label class="check ${t.packed?.[i.id] ? 'done' : ''}"><input type="checkbox" data-change="trip-pack" data-trip="${t.id}" data-id="${i.id}" ${t.packed?.[i.id] ? 'checked' : ''}>
          ${i.imageId ? `<img data-img="${i.imageId}" alt="">` : `<span class="emoji">${CAT[i.category]?.emoji || '👚'}</span>`}
          <span class="grow">${esc(i.name)} <span class="muted small">${esc(i.sub || CAT[i.category]?.label || '')}</span></span>
          ${(t.extraIds || []).includes(i.id) ? `<button type="button" class="iconbtn" data-act="trip-rm-item" data-trip="${t.id}" data-id="${i.id}" aria-label="Remove from list">✕</button>` : ''}</label>`).join('')}</div>`).join('')}
      ${ids.length ? '' : '<p class="muted">Nothing to pack yet.</p>'}</section>
    ${t.notes ? `<section class="panel"><h2>Notes</h2><p class="pre">${esc(t.notes)}</p></section>` : ''}`;
}

/* ---------- Insights */

function viewInsights() {
  if (!S.items.length) return `<div class="pagehead"><h1>Insights</h1></div>` + empty('📊', 'Nothing to count yet', 'Add pieces and log what you wear to see what earns its place.');
  const items = S.items;
  const sum = l => l.reduce((s, i) => s + (+i.price || 0), 0);
  const byOwner = OWNERS.map(o => { const l = items.filter(i => i.owner === o); return { o, n: l.length, v: sum(l) }; });
  const byCat = CATEGORIES.map(c => ({ c, n: items.filter(i => i.category === c.id).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
  const maxCat = Math.max(...byCat.map(x => x.n), 1);
  const priced = items.filter(i => +i.price > 0).map(i => ({ i, w: wearCount(i.id) })).map(x => ({ ...x, cpw: +x.i.price / Math.max(1, x.w) }));
  const best = priced.filter(x => x.w > 0).sort((a, b) => a.cpw - b.cpw).slice(0, 5);
  const worst = [...priced].sort((a, b) => b.cpw - a.cpw).slice(0, 5);
  const never = items.filter(i => !wearCount(i.id) && i.status !== 'donate');
  const colourCount = {};
  for (const i of items) for (const c of i.colors || []) colourCount[c] = (colourCount[c] || 0) + 1;
  const topColours = Object.entries(colourCount).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const statusCounts = STATUSES.map(s => ({ s, n: items.filter(i => i.status === s.id).length })).filter(x => x.n && x.s.id !== 'available');
  const wears = [...S.wears].sort((a, b) => b.date.localeCompare(a.date));
  const cpwRow = x => `<div class="lrow" data-act="item-open" data-id="${x.i.id}" role="button" tabindex="0">${x.i.imageId ? `<img class="mini" data-img="${x.i.imageId}" alt="">` : `<span class="mini emoji">${CAT[x.i.category]?.emoji || '👚'}</span>`}
    <span class="grow">${esc(x.i.name)} <span class="muted small">${money(x.i.price)} · worn ${x.w}×</span></span><b>${money(Math.round(x.cpw))}</b><span class="small muted">/wear</span></div>`;

  return `<div class="pagehead"><h1>Insights</h1></div>
    <section class="stats">${byOwner.map(x => `<div class="stat"><span class="dot ${x.o}"></span><b>${x.n}</b><span>${esc(ownerName(x.o))}${x.v ? ' · ' + money(x.v) : ''}</span></div>`).join('')}
      <div class="stat"><b>${S.wears.length}</b><span>Times logged as worn</span></div>
      <div class="stat ${never.length ? 'warn' : ''}"><b>${never.length}</b><span>Never worn</span></div></section>
    <div class="two">
      <section class="panel"><h2>By category</h2>${byCat.map(x => `<div class="hbar"><span>${x.c.emoji} ${esc(x.c.label)}</span><span class="bar"><i style="width:${x.n / maxCat * 100}%"></i></span><b>${x.n}</b></div>`).join('')}</section>
      <section class="panel"><h2>Colours you own most</h2>${topColours.length ? topColours.map(([c, n]) => `<div class="hbar"><span>${swatch(c)} ${esc(c)}</span><span class="bar"><i style="width:${n / topColours[0][1] * 100}%"></i></span><b>${n}</b></div>`).join('') : '<p class="muted">Tag colours on your pieces to see this.</p>'}
        ${statusCounts.length ? `<h3>Out of the closet</h3>${statusCounts.map(x => `<div class="hbar"><span>${esc(x.s.label)}</span><span></span><b>${x.n}</b></div>`).join('')}` : ''}</section>
    </div>
    <div class="two">
      <section class="panel"><h2>Best value</h2><p class="small muted">Lowest price per wear.</p>${best.length ? best.map(cpwRow).join('') : '<p class="muted">Add prices and log wears to see this.</p>'}</section>
      <section class="panel"><h2>Wear these more</h2><p class="small muted">Highest price per wear so far.</p>${worst.length ? worst.map(cpwRow).join('') : '<p class="muted">Add prices to see this.</p>'}</section>
    </div>
    <section class="panel"><h2>Wear log</h2>${wears.length ? `<div class="list">${wears.slice(0, 60).map(wearRow).join('')}</div>` : '<p class="muted">When you wear a look, tap <b>We wore this</b> on it. The log helps you avoid repeating an outfit with the same people.</p>'}</section>`;
}

/* ---------- Settings */

function viewSettings() {
  const st = S.settings;
  const person = o => `<div class="person"><h3><span class="dot ${o}"></span>${esc(st.people[o].name)}</h3>
    <label class="fld"><span>Name</span><input value="${esc(st.people[o].name)}" data-change="set-name" data-owner="${o}"></label>
    <div class="bodyph">${st.people[o].bodyId ? `<img data-img="${st.people[o].bodyId}" alt="Full-length photo">` : FIGURE_SVG}</div>
    <div class="row wrap"><button class="btn sm" data-act="set-body" data-owner="${o}">${st.people[o].bodyId ? 'Change photo' : 'Add full-length photo'}</button>
    ${st.people[o].bodyId ? `<button class="btn sm danger" data-act="del-body" data-owner="${o}">Remove</button>` : ''}</div></div>`;
  return `<div class="pagehead"><h1>Settings</h1></div>
    <section class="panel"><h2>The two of you</h2>
      <p class="small muted">A full-length photo is used as the mannequin in the trial room. Stand straight, facing the camera, against a plain wall, in fitted clothes. A portrait photo (taller than wide) fits best. It never leaves this device.</p>
      <div class="people">${person('a')}${person('b')}</div></section>
    <section class="panel"><h2>Occasions</h2><p class="small muted">Add your own occasions and the events under them.</p>
      <div class="list">${st.occasions.map(o => `<div class="lrow"><span>${o.emoji}</span><span class="grow"><b>${esc(o.label)}</b> <span class="muted small">${esc(o.subs.join(', '))}</span></span>
        <button class="btn sm" data-act="occ-edit" data-id="${o.id}">Edit</button></div>`).join('')}</div>
      <p><button class="btn" data-act="occ-edit" data-id="">＋ New occasion</button></p></section>
    <section class="panel"><h2>Money</h2><label class="fld inline"><span>Currency symbol</span><input value="${esc(st.currency)}" maxlength="4" size="4" data-change="set-currency"></label></section>
    <section class="panel"><h2>Backup and sharing between phones</h2>
      <p class="small muted">Your closet lives only in this browser. Download a backup now and then. To share with your partner's phone, send them the backup file and they import it: pieces, looks and trips are merged, and anything with the same ID is replaced by the imported copy.</p>
      <div class="row wrap"><button class="btn primary" data-act="export">⬇ Download backup</button>
      <button class="btn" data-act="import">⬆ Import a backup</button>
      <button class="btn danger" data-act="wipe">Erase everything</button></div>
      <p class="small muted" id="storage-est"></p></section>
    <section class="panel"><h2>About</h2><p class="small muted">Our Closet stores everything in this browser (IndexedDB). The optional AI cut-out downloads an open-source background-removal model (IMG.LY, AGPL licence) the first time you use it; your photo is processed on the device and is not uploaded.</p></section>`;
}

function viewMore() {
  return `<div class="pagehead"><h1>More</h1></div><div class="list big">
    <a class="lrow" href="#trips">🧳 <span class="grow"><b>Trips & events</b><br><span class="small muted">Packing lists from your looks</span></span>›</a>
    <a class="lrow" href="#insights">📊 <span class="grow"><b>Insights</b><br><span class="small muted">Cost per wear, never worn, wear log</span></span>›</a>
    <a class="lrow" href="#settings">⚙️ <span class="grow"><b>Settings</b><br><span class="small muted">Names, your photos, occasions, backup</span></span>›</a></div>`;
}

/* ------------------------------------------------------------------ 7. Dialogs */

const dlg = () => $('#dlg');
function openDialog(html, cls = '') {
  const d = dlg();
  d.className = cls;
  $('#dlg-body').innerHTML = html;
  hydrate(d);
  if (!d.open) d.showModal();
  const f = $('[autofocus]', d);
  if (f) f.focus();
}
function closeDialog() { if (dlg().open) dlg().close(); }
function confirmBox(msg, yes = 'Yes', danger = false) {
  return new Promise(resolve => {
    openDialog(`<h2 id="dlg-title">${esc(msg)}</h2><div class="dlg-actions"><button type="button" class="btn" data-r="0">Cancel</button><button type="button" class="btn ${danger ? 'danger' : 'primary'}" data-r="1" autofocus>${esc(yes)}</button></div>`, 'small');
    const d = dlg();
    const done = v => { d.removeEventListener('click', onClick); d.removeEventListener('close', onClose); closeDialog(); resolve(v); };
    const onClick = e => { const b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); };
    const onClose = () => done(false);
    d.addEventListener('click', onClick);
    d.addEventListener('close', onClose);
  });
}

function pickFiles({ multiple = false, capture = false } = {}) {
  return new Promise(resolve => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.multiple = multiple;
    if (capture) inp.capture = 'environment';
    inp.addEventListener('change', () => resolve([...inp.files]), { once: true });
    inp.click();
  });
}

/* ---------- item editor */

let ED = null; // editor state while the item dialog is open

function openItemEditor(item) {
  const isNew = !item;
  const it = item ? clone(item) : {
    id: uid(), name: '', owner: S.ui.closet.owner !== 'all' ? S.ui.closet.owner : 'a', category: '', sub: '', colors: [], seasons: [],
    brand: '', size: '', price: '', bought: '', formality: 3, location: '', status: 'available', notes: '', tags: [], createdAt: Date.now(),
  };
  ED = { it, isNew, orig: null, cut: undefined, preview: null, strength: 32, busy: false };
  renderItemEditor();
}

function edPreviewURL() {
  if (ED.preview) URL.revokeObjectURL(ED.preview);
  ED.preview = null;
  const blob = ED.cut || ED.orig;
  if (blob) { ED.preview = URL.createObjectURL(blob); return ED.preview; }
  return null;
}

function renderItemEditor() {
  const { it, isNew } = ED;
  const cat = CAT[it.category];
  const url = edPreviewURL();
  const hasPhoto = url || it.imageId;
  const hasCut = ED.cut || (ED.cut === undefined && it.originalId && it.originalId !== it.imageId);
  const shownId = ED.cut === null && it.originalId ? it.originalId : it.imageId;
  const opt = (v, l, cur) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`;
  openDialog(`<form data-submit="item-save" class="editor">
    <h2 id="dlg-title">${isNew ? 'Add a piece' : 'Edit piece'}</h2>
    <div class="ed-grid">
      <div class="ed-photo">
        <div class="ph checker">${url ? `<img src="${url}" alt="">` : shownId ? `<img data-img="${shownId}" alt="">` : `<span class="emoji">${cat?.emoji || '📷'}</span>`}${ED.busy ? '<div class="busy">Working…</div>' : ''}</div>
        <div class="row wrap"><button type="button" class="btn sm" data-act="ed-photo">${hasPhoto ? 'Change photo' : '📷 Add photo'}</button></div>
        ${hasPhoto ? `<details class="cut" ${hasCut && !ED.cut ? '' : 'open'}><summary>Cut out the background</summary>
          <p class="small muted">Gives a clean piece to drag onto the trial-room mannequin.</p>
          <label class="row small">Strength <input type="range" min="5" max="80" value="${ED.strength}" data-input="ed-strength"></label>
          <div class="row wrap"><button type="button" class="btn sm" data-act="ed-cut-plain" ${ED.busy ? 'disabled' : ''}>Plain background</button>
          <button type="button" class="btn sm" data-act="ed-cut-ai" ${ED.busy ? 'disabled' : ''} title="Downloads a model (about 40 MB) the first time">✨ AI cut-out</button>
          ${hasCut ? `<button type="button" class="btn sm" data-act="ed-cut-undo">Undo cut-out</button>` : ''}</div></details>` : ''}
      </div>
      <div class="ed-fields">
        <label class="fld"><span>Name</span><input name="name" value="${esc(it.name)}" placeholder="e.g. Navy linen shirt" required ${isNew ? 'autofocus' : ''}></label>
        <div class="fld"><span>Whose is it?</span>${ownerTabs(it.owner, 'ed-owner', false)}</div>
        <div class="row2">
          <label class="fld"><span>Category</span><select name="category" data-change="ed-cat" required>${opt('', 'Choose…', it.category)}${CATEGORIES.map(c => opt(c.id, `${c.emoji} ${c.label}`, it.category)).join('')}</select></label>
          <label class="fld"><span>Type</span><input name="sub" value="${esc(it.sub)}" list="sub-list" placeholder="${esc(cat?.subs[0] || 'e.g. Shirt')}"><datalist id="sub-list">${(cat?.subs || []).map(s => `<option value="${esc(s)}">`).join('')}</datalist></label>
        </div>
        <div class="fld"><span>Colours</span><div class="colors">${COLORS.map(([c]) => `<label class="cpick" title="${c}"><input type="checkbox" name="colors" value="${c}" ${it.colors.includes(c) ? 'checked' : ''}>${swatch(c)}</label>`).join('')}</div></div>
        <div class="fld"><span>Seasons</span><div class="chips">${SEASONS.map(([v, l]) => `<label class="chip check"><input type="checkbox" name="seasons" value="${v}" ${it.seasons.includes(v) ? 'checked' : ''}>${l}</label>`).join('')}</div></div>
        <div class="row2">
          <label class="fld"><span>Brand</span><input name="brand" value="${esc(it.brand)}"></label>
          <label class="fld"><span>Size</span><input name="size" value="${esc(it.size)}"></label>
        </div>
        <div class="row2">
          <label class="fld"><span>Price (${esc(S.settings.currency)})</span><input name="price" type="number" min="0" step="1" inputmode="numeric" value="${esc(it.price)}"></label>
          <label class="fld"><span>Bought on</span><input name="bought" type="date" value="${esc(it.bought)}"></label>
        </div>
        <label class="fld"><span>How dressy? <b class="small" id="form-out">${['', 'Lounge', 'Casual', 'Smart casual', 'Formal', 'Black tie / bridal'][it.formality]}</b></span>
          <input name="formality" type="range" min="1" max="5" value="${it.formality}" data-input="ed-formality"></label>
        <div class="row2">
          <label class="fld"><span>Status</span><select name="status">${STATUSES.map(s => opt(s.id, s.label, it.status)).join('')}</select></label>
          <label class="fld"><span>Kept where</span><input name="location" value="${esc(it.location)}" placeholder="e.g. Bedroom wardrobe, shelf 2" list="loc-list"><datalist id="loc-list">${[...new Set(S.items.map(i => i.location).filter(Boolean))].map(l => `<option value="${esc(l)}">`).join('')}</datalist></label>
        </div>
        <label class="fld"><span>Tags</span><input name="tags" value="${esc((it.tags || []).join(', '))}" placeholder="e.g. favourite, gift from mom, needs ironing"></label>
        <label class="fld"><span>Notes</span><textarea name="notes" rows="2" placeholder="Care instructions, who gave it, what it goes with…">${esc(it.notes)}</textarea></label>
      </div>
    </div>
    <div class="dlg-actions">${isNew ? '' : '<button type="button" class="btn danger left" data-act="ed-delete">Delete</button>'}
      <button type="button" class="btn" data-act="dlg-close">Cancel</button><button class="btn primary" ${ED.busy ? 'disabled' : ''}>${isNew ? 'Add to closet' : 'Save'}</button></div>
  </form>`, 'wide');
}

// Keep what was typed when the editor re-renders.
function readEditorForm() {
  const f = $('#dlg form.editor');
  if (!f || !ED) return;
  const fd = new FormData(f);
  const it = ED.it;
  for (const k of ['name', 'category', 'sub', 'brand', 'size', 'price', 'bought', 'status', 'location', 'notes']) it[k] = (fd.get(k) ?? '').toString().trim();
  it.formality = +fd.get('formality') || 3;
  it.colors = fd.getAll('colors');
  it.seasons = fd.getAll('seasons');
  it.tags = (fd.get('tags') || '').toString().split(',').map(s => s.trim()).filter(Boolean);
}

async function currentSourceBlob() {
  if (ED.orig) return ED.orig;
  const id = ED.it.originalId || ED.it.imageId;
  if (!id) return null;
  const rec = await db.get('images', id);
  return rec?.blob || null;
}

async function edRunCut(fn) {
  readEditorForm();
  const src = await currentSourceBlob();
  if (!src) return;
  ED.busy = true; renderItemEditor();
  try {
    ED.cut = await fn(src);
    toast('Background removed');
  } catch (err) {
    console.error(err);
    toast(err?.message?.length < 140 ? err.message : 'Could not cut out the background.');
  }
  ED.busy = false;
  renderItemEditor();
}

async function saveItemEditor() {
  readEditorForm();
  const it = ED.it;
  if (!it.category) { toast('Choose a category'); return; }
  const old = itemById(it.id);
  // New photo chosen: store the original, and the cut-out if made.
  if (ED.orig) {
    const origId = await saveImage(ED.orig);
    const cutId = ED.cut ? await saveImage(ED.cut) : null;
    if (old) { await deleteImage(old.imageId); if (old.originalId && old.originalId !== old.imageId) await deleteImage(old.originalId); }
    it.originalId = origId;
    it.imageId = cutId || origId;
  } else if (ED.cut) { // cut-out of the existing photo
    const cutId = await saveImage(ED.cut);
    if (it.imageId && it.imageId !== it.originalId) await deleteImage(it.imageId);
    it.originalId ||= it.imageId;
    it.imageId = cutId;
  } else if (ED.cut === null && it.originalId && it.imageId !== it.originalId) { // undo cut-out
    await deleteImage(it.imageId);
    it.imageId = it.originalId;
  }
  delete it.draft;
  await putItem(it);
  if (ED.preview) URL.revokeObjectURL(ED.preview);
  const wasNew = ED.isNew;
  ED = null;
  closeDialog();
  toast(wasNew ? 'Added to the closet' : 'Saved');
  render();
}

/* ---------- item detail */

function openItemDetail(id) {
  const it = itemById(id);
  if (!it) return;
  const cat = CAT[it.category];
  const wears = wearsOfItem(id).sort((a, b) => b.date.localeCompare(a.date));
  const looks = S.looks.filter(l => lookItemIds(l).includes(id));
  const wc = wears.length;
  const cpw = +it.price > 0 ? money(Math.round(it.price / Math.max(1, wc))) : '';
  const facts = [
    ['Whose', `<span class="dot ${it.owner}"></span>${esc(ownerName(it.owner))}`],
    ['Type', esc([it.sub, cat?.label].filter(Boolean).join(' · '))],
    ['Brand', esc(it.brand)], ['Size', esc(it.size)],
    ['Price', money(it.price) + (cpw ? ` <span class="muted small">(${cpw} per wear)</span>` : '')],
    ['Bought', fmtDate(it.bought)], ['Kept', esc(it.location)],
    ['Seasons', esc((it.seasons || []).map(s => SEASONS.find(x => x[0] === s)?.[1]).join(', '))],
    ['Dressy', ['', 'Lounge', 'Casual', 'Smart casual', 'Formal', 'Black tie / bridal'][it.formality] || ''],
    ['Colours', (it.colors || []).map(swatch).join('')],
    ['Tags', esc((it.tags || []).join(', '))],
  ].filter(([, v]) => v);
  openDialog(`<div class="detail"><h2 id="dlg-title">${esc(it.name || 'Untitled')}</h2>
    <div class="ed-grid">
      <div class="ed-photo"><div class="ph checker">${it.imageId ? `<img data-img="${it.imageId}" alt="">` : `<span class="emoji">${cat?.emoji || '👚'}</span>`}</div></div>
      <div>
        <label class="fld"><span>Status</span><select data-change="item-status" data-id="${it.id}">${STATUSES.map(s => `<option value="${s.id}" ${it.status === s.id ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}</select></label>
        <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
        ${it.notes ? `<p class="pre small">${esc(it.notes)}</p>` : ''}
        <p class="small"><b>Worn ${wc}×</b>${wc ? `, last ${ago(wears[0].date)}${wears[0].where ? ' at ' + esc(wears[0].where) : ''}` : ''}</p>
        ${looks.length ? `<p class="small">In ${plural(looks.length, 'look')}: ${looks.map(l => `<button type="button" class="linkbtn" data-act="look-open" data-id="${l.id}">${esc(l.name)}</button>`).join(', ')}</p>` : ''}
      </div>
    </div>
    <div class="dlg-actions"><button type="button" class="btn" data-act="item-try" data-id="${it.id}">🪞 Try it on</button>
      <button type="button" class="btn" data-act="item-wore" data-id="${it.id}">✓ Wore it today</button>
      <button type="button" class="btn" data-act="item-edit" data-id="${it.id}">Edit</button>
      <button type="button" class="btn primary" data-act="dlg-close">Done</button></div></div>`, 'wide');
}

/* ---------- look dialogs */

function openSaveLook() {
  const T = S.trial;
  const look = T.lookId ? lookById(T.lookId) : null;
  const d = look ? { name: look.name, occasion: look.occasion, sub: look.sub, weather: look.weather, rating: look.rating, notes: look.notes }
    : { name: T.preset?.sub ? `${T.preset.sub} look` : '', occasion: T.preset?.occasion || S.settings.occasions[0].id, sub: T.preset?.sub || '', weather: '', rating: 0, notes: '' };
  const occ = occById(d.occasion);
  openDialog(`<form data-submit="look-save"><h2 id="dlg-title">${look ? 'Save look' : 'Save as a look'}</h2>
    <label class="fld"><span>Name</span><input name="name" value="${esc(d.name)}" placeholder="e.g. Blue sangeet look" required autofocus></label>
    <div class="row2"><label class="fld"><span>Occasion</span><select name="occasion" data-change="save-occ">${S.settings.occasions.map(o => `<option value="${o.id}" ${o.id === d.occasion ? 'selected' : ''}>${o.emoji} ${esc(o.label)}</option>`).join('')}</select></label>
    <label class="fld"><span>Event</span><input name="sub" value="${esc(d.sub)}" list="occ-subs" placeholder="${esc(occ.subs[0] || 'Optional')}"><datalist id="occ-subs">${occ.subs.map(s => `<option value="${esc(s)}">`).join('')}</datalist></label></div>
    <div class="row2"><label class="fld"><span>Weather</span><select name="weather">${WEATHER.map(([v, l]) => `<option value="${v}" ${d.weather === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="fld"><span>How much do we love it?</span><select name="rating">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}" ${+d.rating === n ? 'selected' : ''}>${n ? '★'.repeat(n) : 'Not rated'}</option>`).join('')}</select></label></div>
    <label class="fld"><span>Notes</span><textarea name="notes" rows="2" placeholder="Hair, makeup, which dupatta drape…">${esc(d.notes)}</textarea></label>
    <div class="dlg-actions"><button type="button" class="btn" data-act="dlg-close">Cancel</button>
      ${look ? '<button class="btn" name="as" value="copy">Save as a copy</button>' : ''}<button class="btn primary" name="as" value="main">${look ? 'Update look' : 'Save look'}</button></div></form>`);
}

async function renderLookThumb(look) {
  const owners = look.people === 'couple' ? ['a', 'b'] : [look.people];
  const SW = 360, SH = 480, gap = 12;
  const c = makeCanvas(SW * owners.length + gap * (owners.length - 1), SH);
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.height);
  const load = async id => { const u = await imgURL(id); if (!u) return null; return new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = u; }); };
  for (let k = 0; k < owners.length; k++) {
    const o = owners[k], st = look.stages[o], ox = k * (SW + gap);
    x.save();
    x.beginPath(); x.rect(ox, 0, SW, SH); x.clip();
    x.fillStyle = '#f3ede6'; x.fillRect(ox, 0, SW, SH);
    const bodyId = S.settings.people[o].bodyId;
    const body = st.body && bodyId ? await load(bodyId) : null;
    if (body) {
      const s = Math.max(SW / body.naturalWidth, SH / body.naturalHeight);
      const bw = body.naturalWidth * s, bh = body.naturalHeight * s;
      x.drawImage(body, ox + (SW - bw) / 2, (SH - bh) / 2, bw, bh);
    } else {
      x.fillStyle = 'rgba(80,60,50,.08)';
      const p = new Path2D(FIGURE_SVG.match(/d="([^"]+)"/)[1]);
      x.save(); x.translate(ox, 0); x.scale(SW / 300, SH / 400); x.fill(p); x.beginPath(); x.arc(150, 44, 23, 0, Math.PI * 2); x.fill(); x.restore();
    }
    for (const L of [...st.layers].sort((a, b) => a.z - b.z)) {
      const it = itemById(L.itemId);
      if (!it) continue;
      const w = L.w / 100 * SW, cx = ox + L.x / 100 * SW, cy = L.y / 100 * SH;
      const im = it.imageId ? await load(it.imageId) : null;
      x.save(); x.translate(cx, cy); if (L.flip) x.scale(-1, 1);
      if (im) { const h = w * im.naturalHeight / im.naturalWidth; x.drawImage(im, -w / 2, -h / 2, w, h); }
      else { x.fillStyle = '#fff'; x.strokeStyle = '#ccc'; x.fillRect(-w / 2, -w / 2, w, w); x.strokeRect(-w / 2, -w / 2, w, w); x.fillStyle = '#555'; x.font = `${Math.max(10, w / 8)}px sans-serif`; x.textAlign = 'center'; x.fillText(it.name.slice(0, 18), 0, 4); }
      x.restore();
    }
    x.restore();
  }
  return canvasToBlob(c, 'image/jpeg', 0.85);
}

async function saveLookFromTrial(form, asCopy) {
  const T = S.trial;
  const fd = new FormData(form);
  const existing = T.lookId && !asCopy ? lookById(T.lookId) : null;
  const owners = T.mode === 'couple' ? ['a', 'b'] : [T.mode];
  const look = existing ? clone(existing) : { id: uid(), createdAt: Date.now() };
  Object.assign(look, {
    name: fd.get('name').toString().trim() || 'Untitled look',
    occasion: fd.get('occasion'), sub: fd.get('sub').toString().trim(),
    weather: fd.get('weather'), rating: +fd.get('rating') || 0, notes: fd.get('notes').toString().trim(),
    people: T.mode,
    stages: Object.fromEntries(owners.map(o => [o, clone(T.stages[o])])),
  });
  const thumb = await renderLookThumb(look);
  const oldThumb = existing?.thumbId;
  look.thumbId = await saveImage(thumb);
  await putLook(look);
  if (oldThumb) await deleteImage(oldThumb);
  T.lookId = look.id;
  T.preset = null;
  saveTrialDraft();
  closeDialog();
  toast(existing ? 'Look updated' : 'Look saved');
  S.ui.looks.occ = look.occasion;
  location.hash = '#looks';
  if (S.view === 'looks') render();
}

function openLookDetail(id) {
  const l = lookById(id);
  if (!l) return;
  const occ = occById(l.occasion);
  const ids = lookItemIds(l);
  const w = lookWears(l);
  const items = ids.map(itemById);
  const out = items.filter(i => i.status !== 'available');
  openDialog(`<div class="detail"><h2 id="dlg-title">${esc(l.name)}</h2>
    <p class="muted">${occ.emoji} ${esc(occ.label)}${l.sub ? ' · ' + esc(l.sub) : ''} · ${esc(peopleName(l.people))}${l.weather ? ' · ' + esc(WEATHER.find(x => x[0] === l.weather)?.[1] || '') : ''}${l.rating ? ' · ' + '★'.repeat(l.rating) : ''}</p>
    <div class="ed-grid look-grid">
      <div class="ph look-big">${l.thumbId ? `<img data-img="${l.thumbId}" alt="">` : ''}</div>
      <div>
        ${out.length ? `<p class="notice">⚠️ Not ready: ${out.map(i => `<b>${esc(i.name)}</b> is ${esc(STATUS[i.status]?.label.toLowerCase())}`).join('; ')}.</p>` : '<p class="notice ok">✓ Every piece is in the closet.</p>'}
        <h3>Pieces</h3><div class="grid items small">${items.map(i => itemCard(i, { compact: true })).join('')}</div>
        ${l.notes ? `<h3>Notes</h3><p class="pre small">${esc(l.notes)}</p>` : ''}
        <h3>Worn</h3>${w.length ? `<div class="list">${w.slice(0, 6).map(wearRow).join('')}</div>` : '<p class="small muted">Not worn yet.</p>'}
      </div>
    </div>
    <div class="dlg-actions"><button type="button" class="btn danger left" data-act="look-del" data-id="${l.id}">Delete</button>
      <button type="button" class="btn" data-act="look-dup" data-id="${l.id}">Duplicate</button>
      <button type="button" class="btn" data-act="look-edit" data-id="${l.id}">🪞 Edit in trial room</button>
      <button type="button" class="btn primary" data-act="look-wore" data-id="${l.id}">✓ We wore this</button></div></div>`, 'wide');
}

function openWearDialog({ lookId = null, itemIds = [] }) {
  const look = lookId ? lookById(lookId) : null;
  const ids = look ? lookItemIds(look) : itemIds;
  const history = look ? lookWears(look) : [];
  const places = [...new Set(S.wears.map(w => w.where).filter(Boolean))];
  const people = [...new Set(S.wears.map(w => w.with).filter(Boolean))];
  const itemHist = ids.map(id => { const it = itemById(id); const lw = wearsOfItem(id).sort((a, b) => b.date.localeCompare(a.date))[0]; return lw ? `<li><b>${esc(it.name)}</b>: ${fmtDate(lw.date)}${lw.where ? ' at ' + esc(lw.where) : ''}${lw.with ? ' with ' + esc(lw.with) : ''}</li>` : ''; }).filter(Boolean);
  openDialog(`<form data-submit="wear-save" data-look="${lookId || ''}" data-items="${ids.join(',')}"><h2 id="dlg-title">Log what you wore</h2>
    <p class="muted">${esc(look ? look.name : ids.map(id => itemById(id)?.name).join(', '))}</p>
    <div class="row2"><label class="fld"><span>Date</span><input type="date" name="date" value="${today()}" required></label>
    <label class="fld"><span>Where</span><input name="where" list="places" placeholder="e.g. Riya's sangeet"><datalist id="places">${places.map(p => `<option value="${esc(p)}">`).join('')}</datalist></label></div>
    <label class="fld"><span>With whom</span><input name="with" list="peoplel" placeholder="e.g. College friends"><datalist id="peoplel">${people.map(p => `<option value="${esc(p)}">`).join('')}</datalist></label>
    <label class="check plain"><input type="checkbox" name="laundry"> Put the clothes in the laundry pile</label>
    ${history.length || itemHist.length ? `<details open><summary class="small">Last time…</summary><ul class="small">
      ${history.slice(0, 3).map(w => `<li>This look: ${fmtDate(w.date)}${w.where ? ' at ' + esc(w.where) : ''}${w.with ? ' with ' + esc(w.with) : ''}</li>`).join('')}${itemHist.join('')}</ul></details>` : ''}
    <div class="dlg-actions"><button type="button" class="btn" data-act="dlg-close">Cancel</button><button class="btn primary">Save</button></div></form>`);
}

/* ---------- trip dialogs */

function openTripEditor(t) {
  const isNew = !t;
  t ||= { id: uid(), name: '', place: '', start: '', end: '', notes: '', lookIds: [], extraIds: [], packed: {} };
  openDialog(`<form data-submit="trip-save" data-id="${t.id}"><h2 id="dlg-title">${isNew ? 'New trip or event' : 'Edit trip'}</h2>
    <label class="fld"><span>Name</span><input name="name" value="${esc(t.name)}" placeholder="e.g. Goa in March, Riya's wedding" required autofocus></label>
    <label class="fld"><span>Where</span><input name="place" value="${esc(t.place)}"></label>
    <div class="row2"><label class="fld"><span>From</span><input type="date" name="start" value="${esc(t.start)}"></label>
    <label class="fld"><span>To</span><input type="date" name="end" value="${esc(t.end)}"></label></div>
    <label class="fld"><span>Notes</span><textarea name="notes" rows="3" placeholder="Weather, dress codes, things to buy before…">${esc(t.notes)}</textarea></label>
    <div class="dlg-actions"><button type="button" class="btn" data-act="dlg-close">Cancel</button><button class="btn primary">${isNew ? 'Create' : 'Save'}</button></div></form>`);
  openTripEditor.draft = t;
}

function openPicker({ title, kind, selected, onDone }) {
  const sel = new Set(selected);
  const draw = () => {
    const list = kind === 'looks' ? [...S.looks].sort((a, b) => (a.occasion === 'vacation' ? -1 : 0) - (b.occasion === 'vacation' ? -1 : 0))
      : S.items;
    openDialog(`<h2 id="dlg-title">${esc(title)}</h2>
      ${list.length ? `<div class="grid ${kind === 'looks' ? 'looks small' : 'items small'} pick">${list.map(x => {
        const on = sel.has(x.id);
        const label = x.name || 'Untitled';
        const img = x.thumbId || x.imageId;
        return `<button type="button" class="card ${on ? 'picked' : ''}" data-pick="${x.id}"><div class="ph ${kind === 'looks' ? 'tall' : ''}">${img ? `<img data-img="${img}" alt="">` : '<span class="emoji">✨</span>'}${on ? '<span class="tick">✓</span>' : ''}</div><div class="meta"><span class="nm">${esc(label)}</span></div>${kind === 'looks' ? `<div class="sub">${occById(x.occasion).emoji} ${esc(x.sub || occById(x.occasion).label)}</div>` : ''}</button>`;
      }).join('')}</div>` : `<p class="muted">Nothing to pick yet.</p>`}
      <div class="dlg-actions"><button type="button" class="btn" data-act="dlg-close">Cancel</button><button type="button" class="btn primary" data-pick-done>Done (${sel.size})</button></div>`, 'wide');
  };
  draw();
  const d = dlg();
  const onClick = e => {
    const p = e.target.closest('[data-pick]');
    if (p) { const id = p.dataset.pick; sel.has(id) ? sel.delete(id) : sel.add(id); const keep = $('#dlg-body .pick')?.scrollTop; draw(); if (keep) $('#dlg-body .pick').scrollTop = keep; return; }
    if (e.target.closest('[data-pick-done]')) { cleanup(); closeDialog(); onDone([...sel]); }
  };
  const cleanup = () => { d.removeEventListener('click', onClick); d.removeEventListener('close', cleanup); };
  d.addEventListener('click', onClick);
  d.addEventListener('close', cleanup);
}

function openOccasionEditor(id) {
  const o = id ? occById(id) : { id: '', label: '', emoji: '🏷️', subs: [] };
  openDialog(`<form data-submit="occ-save" data-id="${esc(o.id)}"><h2 id="dlg-title">${id ? 'Edit occasion' : 'New occasion'}</h2>
    <div class="row2"><label class="fld"><span>Emoji</span><input name="emoji" value="${esc(o.emoji)}" maxlength="4" size="3"></label>
    <label class="fld"><span>Name</span><input name="label" value="${esc(o.label)}" required autofocus></label></div>
    <label class="fld"><span>Events under it (one per line)</span><textarea name="subs" rows="6">${esc(o.subs.join('\n'))}</textarea></label>
    <div class="dlg-actions">${id && !DEFAULT_OCCASIONS.some(d => d.id === id) ? '<button type="button" class="btn danger left" data-act="occ-del" data-id="' + esc(id) + '">Delete</button>' : ''}
      <button type="button" class="btn" data-act="dlg-close">Cancel</button><button class="btn primary">Save</button></div></form>`);
}

/* ------------------------------------------------------------------ actions (event delegation) */

function goTrial() { if (location.hash === '#trial') render(); else location.hash = '#trial'; }

function addToStage(o, itemId) {
  const T = S.trial;
  const st = T.stages[o];
  const it = itemById(itemId);
  const slot = SLOT[it?.category] || { y: 50, w: 40 };
  const maxZ = st.layers.reduce((m, L) => Math.max(m, L.z), 0);
  // Outerwear and bags sit on top; underwear-ish layers below.
  const z = it?.category === 'outerwear' ? maxZ + 5 : maxZ + 1;
  st.layers.push({ itemId, x: slot.x ?? 50, y: slot.y, w: slot.w, z, flip: false });
  T.sel = { o, i: st.layers.length - 1 };
}

const ACTIONS = {
  'dlg-close': () => closeDialog(),

  // closet
  'item-new': () => openItemEditor(null),
  'item-open': el => openItemDetail(el.dataset.id),
  'item-edit': el => openItemEditor(itemById(el.dataset.id)),
  'item-try': el => {
    const it = itemById(el.dataset.id);
    closeDialog();
    const T = S.trial;
    let o = it.owner === 'shared' ? T.active : it.owner;
    if (T.mode !== 'couple' && T.mode !== o) { T.mode = o; }
    T.active = o;
    if (!T.stages[o].layers.some(L => L.itemId === it.id)) addToStage(o, it.id);
    saveTrialDraft();
    goTrial();
  },
  'item-wore': el => openWearDialog({ itemIds: [el.dataset.id] }),
  'closet-owner': el => { S.ui.closet.owner = el.dataset.v; if (S.view === 'closet') render(); },
  'closet-out': () => { Object.assign(S.ui.closet, { owner: 'all', status: 'out', drafts: false }); },
  'closet-drafts': () => { Object.assign(S.ui.closet, { owner: 'all', status: '', drafts: true }); },
  'closet-drafts-off': () => { S.ui.closet.drafts = false; render(); },
  'quick-add': async () => {
    const files = await pickFiles({ multiple: true });
    if (!files.length) return;
    const owner = S.ui.closet.owner !== 'all' ? S.ui.closet.owner : 'a';
    toast(`Adding ${plural(files.length, 'photo')}…`);
    let n = 0;
    for (const f of files) {
      try {
        const blob = await shrinkPhoto(f);
        const id = await saveImage(blob);
        await putItem({ id: uid(), name: `New piece ${++n}`, owner, category: '', sub: '', colors: [], seasons: [], brand: '', size: '', price: '', bought: '', formality: 3, location: '', status: 'available', notes: '', tags: [], imageId: id, originalId: id, draft: true, createdAt: Date.now() + n });
      } catch (err) { console.error(err); }
    }
    Object.assign(S.ui.closet, { drafts: true, owner: 'all' });
    toast(`Added ${plural(n, 'photo')}. Tap each to name it.`);
    if (location.hash !== '#closet') location.hash = '#closet'; else render();
  },
  'load-sample': () => loadSamples(),

  // item editor
  'ed-photo': async () => {
    readEditorForm();
    const [f] = await pickFiles();
    if (!f) return;
    try { ED.orig = await shrinkPhoto(f); ED.cut = null; } catch (err) { toast(err.message); }
    renderItemEditor();
  },
  'ed-owner': el => { readEditorForm(); ED.it.owner = el.dataset.v; renderItemEditor(); },
  'ed-cut-plain': () => edRunCut(b => removePlainBackground(b, ED.strength)),
  'ed-cut-ai': () => edRunCut(async b => {
    toast('Loading the AI model. The first time takes a minute…');
    try { return await aiCutout(b); } catch (err) { console.error(err); throw new Error('The AI cut-out could not load. Check the internet connection, or use "Plain background".'); }
  }),
  'ed-cut-undo': () => { readEditorForm(); ED.cut = null; renderItemEditor(); },
  'ed-delete': async () => {
    const it = itemById(ED.it.id);
    if (!await confirmBox(`Delete "${it.name}" from the closet?`, 'Delete', true)) return;
    await removeItem(it);
    toast('Deleted');
    render();
  },

  // trial room
  'trial-mode': el => { const T = S.trial; T.mode = el.dataset.v; T.active = T.mode === 'couple' ? T.active === 'b' ? 'b' : 'a' : T.mode; T.sel = null; saveTrialDraft(); render(); },
  'trial-active': el => { S.trial.active = el.dataset.v; S.trial.sel = null; render(); },
  'trial-toggle': el => {
    const T = S.trial, o = T.active, st = T.stages[o];
    const i = st.layers.findIndex(L => L.itemId === el.dataset.id);
    if (i >= 0) { st.layers.splice(i, 1); T.sel = null; } else addToStage(o, el.dataset.id);
    saveTrialDraft(); render();
  },
  'drawer-cat': el => { S.trial.drawer.cat = el.dataset.v; refreshDrawer(); },
  'trial-clear': async () => {
    if (!await confirmBox('Clear the trial room and start a new outfit?', 'Start over')) return;
    const mode = S.trial.mode;
    S.trial = blankTrial(); S.trial.mode = mode; S.trial.active = mode === 'b' ? 'b' : 'a';
    saveTrialDraft(); render();
  },
  'trial-save': () => openSaveLook(),
  'layer-z': el => {
    const T = S.trial, st = T.stages[T.sel.o], L = st.layers[T.sel.i];
    const zs = st.layers.map(x => x.z);
    L.z = +el.dataset.v > 0 ? Math.max(...zs) + 1 : Math.min(...zs) - 1;
    saveTrialDraft(); render();
  },
  'layer-flip': () => { const T = S.trial; const L = T.stages[T.sel.o].layers[T.sel.i]; L.flip = !L.flip; saveTrialDraft(); render(); },
  'layer-remove': () => { const T = S.trial; T.stages[T.sel.o].layers.splice(T.sel.i, 1); T.sel = null; saveTrialDraft(); render(); },

  // looks
  'plan-look': el => {
    const occ = el.dataset.occ || '';
    const sub = el.dataset.sub || '';
    const T = S.trial;
    // Start fresh if a saved look is open; an unsaved outfit is kept so it can be saved under this occasion.
    if (T.lookId) {
      const mode = T.mode;
      S.trial = blankTrial(); S.trial.mode = mode; S.trial.active = mode === 'b' ? 'b' : 'a';
    }
    S.trial.preset = occ ? { occasion: occ, sub } : null;
    if (occ === 'date' || occ === 'wedding') { S.trial.mode = 'couple'; S.trial.active = 'a'; }
    closeDialog();
    saveTrialDraft();
    goTrial();
  },
  'looks-occ': el => { S.ui.looks.occ = el.dataset.v; render(); },
  'looks-people': el => { S.ui.looks.people = el.dataset.v; render(); },
  'look-open': el => openLookDetail(el.dataset.id),
  'look-edit': el => {
    const l = lookById(el.dataset.id);
    const T = blankTrial();
    T.mode = l.people; T.active = l.people === 'b' ? 'b' : 'a'; T.lookId = l.id;
    for (const [o, st] of Object.entries(l.stages)) T.stages[o] = clone(st);
    S.trial = T;
    closeDialog(); saveTrialDraft(); goTrial();
  },
  'look-dup': async el => {
    const l = clone(lookById(el.dataset.id));
    l.id = uid(); l.name += ' (copy)'; l.createdAt = Date.now();
    l.thumbId = await saveImage(await renderLookThumb(l));
    await putLook(l);
    closeDialog(); toast('Duplicated'); render();
  },
  'look-del': async el => {
    const l = lookById(el.dataset.id);
    if (!await confirmBox(`Delete the look "${l.name}"? The pieces stay in the closet.`, 'Delete', true)) return;
    await db.del('looks', l.id); await deleteImage(l.thumbId);
    S.looks = S.looks.filter(x => x.id !== l.id);
    for (const t of S.trips) if (t.lookIds.includes(l.id)) { t.lookIds = t.lookIds.filter(x => x !== l.id); await putTrip(t); }
    if (S.trial.lookId === l.id) S.trial.lookId = null;
    toast('Look deleted'); render();
  },
  'look-wore': el => openWearDialog({ lookId: el.dataset.id }),
  'wear-del': async el => {
    if (!await confirmBox('Delete this wear-log entry?', 'Delete', true)) return;
    await db.del('wears', el.dataset.id);
    S.wears = S.wears.filter(w => w.id !== el.dataset.id);
    render();
  },
  'home-occ': el => { S.ui.homeOcc = S.ui.homeOcc === el.dataset.v ? '' : el.dataset.v; render(); },

  // trips
  'trip-new': () => openTripEditor(null),
  'trip-open': el => { S.ui.tripId = el.dataset.id; if (location.hash !== '#trips') location.hash = '#trips'; else render(); },
  'trip-back': () => { S.ui.tripId = null; render(); },
  'trip-edit': el => openTripEditor(clone(S.trips.find(t => t.id === el.dataset.id))),
  'trip-del': async el => {
    const t = S.trips.find(x => x.id === el.dataset.id);
    if (!await confirmBox(`Delete the trip "${t.name}"? Looks and pieces are kept.`, 'Delete', true)) return;
    await db.del('trips', t.id); S.trips = S.trips.filter(x => x.id !== t.id); S.ui.tripId = null; render();
  },
  'trip-add-looks': el => {
    const t = S.trips.find(x => x.id === el.dataset.id);
    openPicker({ title: 'Which looks are you taking?', kind: 'looks', selected: t.lookIds, onDone: async ids => { t.lookIds = ids; await putTrip(t); render(); } });
  },
  'trip-add-items': el => {
    const t = S.trips.find(x => x.id === el.dataset.id);
    openPicker({ title: 'Extra pieces to pack', kind: 'items', selected: t.extraIds || [], onDone: async ids => { t.extraIds = ids; await putTrip(t); render(); } });
  },
  'trip-pack-all': async el => { const t = S.trips.find(x => x.id === el.dataset.id); t.packed = Object.fromEntries(tripItemIds(t).map(id => [id, true])); await putTrip(t); render(); },
  'trip-unpack': async el => { const t = S.trips.find(x => x.id === el.dataset.id); t.packed = {}; await putTrip(t); render(); },
  'trip-rm-item': async el => { const t = S.trips.find(x => x.id === el.dataset.trip); t.extraIds = (t.extraIds || []).filter(x => x !== el.dataset.id); await putTrip(t); render(); },

  // settings
  'set-body': async el => {
    const [f] = await pickFiles();
    if (!f) return;
    const o = el.dataset.owner;
    const blob = await shrinkPhoto(f, 1400);
    const old = S.settings.people[o].bodyId;
    S.settings.people[o].bodyId = await saveImage(blob);
    await saveSettings();
    if (old) await deleteImage(old);
    toast('Photo saved'); render();
  },
  'del-body': async el => {
    const o = el.dataset.owner;
    await deleteImage(S.settings.people[o].bodyId);
    S.settings.people[o].bodyId = null;
    await saveSettings(); render();
  },
  'occ-edit': el => openOccasionEditor(el.dataset.id),
  'occ-del': async el => {
    const id = el.dataset.id;
    const n = S.looks.filter(l => l.occasion === id).length;
    if (!await confirmBox(n ? `Delete this occasion? Its ${plural(n, 'look')} move to "Others".` : 'Delete this occasion?', 'Delete', true)) return;
    for (const l of S.looks.filter(l => l.occasion === id)) { l.occasion = 'others'; await putLook(l); }
    S.settings.occasions = S.settings.occasions.filter(o => o.id !== id);
    await saveSettings(); render();
  },
  export: () => exportBackup(),
  import: () => importBackup(),
  wipe: async () => {
    if (!await confirmBox('Erase every piece, look, trip and photo on this device? Download a backup first if you might want them back.', 'Erase everything', true)) return;
    for (const s of STORES) await db.clear(s);
    location.reload();
  },
};

const CHANGES = {
  'closet-f': el => { S.ui.closet[el.dataset.k] = el.value; render(); },
  'item-status': async el => {
    const it = itemById(el.dataset.id);
    it.status = el.value;
    await putItem(it);
    toast(`${it.name}: ${STATUS[it.status].label.toLowerCase()}`);
    render();
  },
  'ed-cat': el => { readEditorForm(); renderItemEditor(); },
  'trial-body': el => { S.trial.stages[el.dataset.owner].body = el.checked; saveTrialDraft(); render(); },
  'drawer-all': el => { S.trial.drawer.all = el.checked; refreshDrawer(); },
  'save-occ': el => {
    const occ = occById(el.value);
    $('#occ-subs').innerHTML = occ.subs.map(s => `<option value="${esc(s)}">`).join('');
    $('input[name=sub]', dlg()).placeholder = occ.subs[0] || 'Optional';
  },
  'trip-pack': async el => {
    const t = S.trips.find(x => x.id === el.dataset.trip);
    t.packed ||= {};
    if (el.checked) t.packed[el.dataset.id] = true; else delete t.packed[el.dataset.id];
    await putTrip(t);
    render();
  },
  'set-name': async el => { S.settings.people[el.dataset.owner].name = el.value.trim() || (el.dataset.owner === 'a' ? 'Me' : 'My wife'); await saveSettings(); render(); },
  'set-currency': async el => { S.settings.currency = el.value.trim(); await saveSettings(); },
};

const INPUTS = {
  'closet-q': debounce(el => {
    S.ui.closet.q = el.value;
    const pos = el.selectionStart;
    render();
    const n = $('[data-input="closet-q"]');
    n.focus(); n.setSelectionRange(pos, pos);
  }, 200),
  'drawer-q': debounce(el => { S.trial.drawer.q = el.value; refreshDrawer(true); }, 150),
  'layer-size': el => {
    const T = S.trial; if (!T.sel) return;
    const L = T.stages[T.sel.o].layers[T.sel.i];
    L.w = +el.value;
    const node = $(`.layer[data-owner="${T.sel.o}"][data-idx="${T.sel.i}"]`);
    if (node) node.style.cssText = layerStyle(L);
    saveTrialDraft();
  },
  'ed-strength': el => { ED.strength = +el.value; },
  'ed-formality': el => { $('#form-out').textContent = ['', 'Lounge', 'Casual', 'Smart casual', 'Formal', 'Black tie / bridal'][el.value]; },
};

const SUBMITS = {
  onboard: async f => {
    const fd = new FormData(f);
    S.settings.people.a.name = fd.get('a').toString().trim() || 'Me';
    S.settings.people.b.name = fd.get('b').toString().trim() || 'My wife';
    S.settings.onboarded = true;
    await saveSettings();
    render();
  },
  'item-save': () => saveItemEditor(),
  'look-save': (f, e) => saveLookFromTrial(f, e.submitter?.value === 'copy'),
  'wear-save': async f => {
    const fd = new FormData(f);
    const itemIds = f.dataset.items.split(',').filter(Boolean);
    await putWear({ id: uid(), date: fd.get('date'), lookId: f.dataset.look || null, itemIds, where: fd.get('where').toString().trim(), with: fd.get('with').toString().trim() });
    if (fd.get('laundry')) {
      for (const id of itemIds) {
        const it = itemById(id);
        if (it && ['tops', 'bottoms', 'dresses', 'ethnic', 'activewear', 'lounge', 'outerwear'].includes(it.category) && it.status === 'available') { it.status = 'laundry'; await putItem(it); }
      }
    }
    closeDialog(); toast('Logged'); render();
  },
  'trip-save': async f => {
    const fd = new FormData(f);
    const t = openTripEditor.draft;
    Object.assign(t, { name: fd.get('name').toString().trim(), place: fd.get('place').toString().trim(), start: fd.get('start'), end: fd.get('end'), notes: fd.get('notes').toString().trim() });
    await putTrip(t);
    S.ui.tripId = t.id;
    closeDialog();
    if (location.hash !== '#trips') location.hash = '#trips'; else render();
  },
  'occ-save': async f => {
    const fd = new FormData(f);
    const id = f.dataset.id;
    const data = { label: fd.get('label').toString().trim(), emoji: fd.get('emoji').toString().trim() || '🏷️', subs: fd.get('subs').toString().split('\n').map(s => s.trim()).filter(Boolean) };
    if (id) Object.assign(S.settings.occasions.find(o => o.id === id), data);
    else S.settings.occasions.splice(S.settings.occasions.length - 1, 0, { id: 'c-' + uid(), ...data });
    await saveSettings(); closeDialog(); render();
  },
};

function refreshDrawer(keepFocus) {
  const d = $('.drawer');
  if (!d) return;
  const pos = keepFocus ? $('[data-input="drawer-q"]').selectionStart : null;
  d.innerHTML = drawerHTML();
  hydrate(d);
  if (keepFocus) { const n = $('[data-input="drawer-q"]'); n.focus(); n.setSelectionRange(pos, pos); }
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  if (el.tagName !== 'A') e.preventDefault();
  Promise.resolve(fn(el, e)).catch(err => { console.error(err); toast(err.message || 'Something went wrong'); });
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-act]')) { e.preventDefault(); e.target.click(); }
});
document.addEventListener('change', e => {
  const fn = CHANGES[e.target.dataset?.change];
  if (fn) Promise.resolve(fn(e.target, e)).catch(err => { console.error(err); toast(err.message); });
});
document.addEventListener('input', e => {
  const fn = INPUTS[e.target.dataset?.input];
  if (fn) fn(e.target, e);
});
document.addEventListener('submit', e => {
  const fn = SUBMITS[e.target.dataset?.submit];
  if (!fn) return;
  e.preventDefault();
  Promise.resolve(fn(e.target, e)).catch(err => { console.error(err); toast(err.message || 'Could not save'); });
});
dlg().addEventListener('close', () => { if (ED?.preview) URL.revokeObjectURL(ED.preview); ED = null; });
// Click on the backdrop closes the dialog.
dlg().addEventListener('click', e => { if (e.target === dlg()) closeDialog(); });

/* ------------------------------------------------------------------ 8. Trial room interaction */

let drag = null;

function selectLayer(o, i) {
  const T = S.trial;
  T.sel = { o, i };
  T.active = o;
  $$('.layer.sel').forEach(n => n.classList.remove('sel'));
  $(`.layer[data-owner="${o}"][data-idx="${i}"]`)?.classList.add('sel');
  $$('.stage-wrap').forEach(n => n.classList.toggle('active', !!$(`.stage[data-stage="${o}"]`, n)));
  $('#layer-ctl').innerHTML = layerCtlHTML();
}

function resetDragStart() {
  if (!drag) return;
  const L = S.trial.stages[drag.o].layers[drag.i];
  drag.start = { x: L.x, y: L.y, w: L.w };
  drag.startPts = new Map([...drag.pointers].map(([k, v]) => [k, { ...v }]));
}
const ptDist = m => { const [a, b] = [...m.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };

document.addEventListener('pointerdown', e => {
  if (S.view !== 'trial') return;
  const stage = e.target.closest('.stage');
  if (!stage) return;
  const layer = e.target.closest('.layer');
  if (!layer) {
    if (!drag && S.trial.sel) { S.trial.sel = null; $$('.layer.sel').forEach(n => n.classList.remove('sel')); $('#layer-ctl').innerHTML = layerCtlHTML(); }
    return;
  }
  e.preventDefault();
  const o = layer.dataset.owner, i = +layer.dataset.idx;
  if (!drag || drag.o !== o || drag.i !== i) {
    drag = { o, i, el: layer, rect: stage.getBoundingClientRect(), pointers: new Map() };
    if (S.trial.active !== o) { S.trial.active = o; refreshDrawer(); }
    selectLayer(o, i);
  }
  drag.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { layer.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  resetDragStart();
});

document.addEventListener('pointermove', e => {
  if (!drag || !drag.pointers.has(e.pointerId)) return;
  drag.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const L = S.trial.stages[drag.o].layers[drag.i];
  const r = drag.rect;
  if (drag.pointers.size === 1) {
    const p = drag.pointers.get(e.pointerId), s = drag.startPts.get(e.pointerId);
    L.x = clamp(drag.start.x + (p.x - s.x) / r.width * 100, -20, 120);
    L.y = clamp(drag.start.y + (p.y - s.y) / r.height * 100, -20, 120);
  } else {
    L.w = clamp(drag.start.w * ptDist(drag.pointers) / ptDist(drag.startPts), 4, 140);
  }
  drag.el.style.cssText = layerStyle(L);
});

function endPointer(e) {
  if (!drag || !drag.pointers.has(e.pointerId)) return;
  drag.pointers.delete(e.pointerId);
  if (drag.pointers.size) { resetDragStart(); return; }
  drag = null;
  const r = $('[data-input="layer-size"]');
  const T = S.trial;
  if (r && T.sel) r.value = Math.round(T.stages[T.sel.o].layers[T.sel.i].w);
  saveTrialDraft();
}
document.addEventListener('pointerup', endPointer);
document.addEventListener('pointercancel', endPointer);

document.addEventListener('wheel', e => {
  if (S.view !== 'trial' || !e.target.closest('.stage') || !S.trial.sel) return;
  e.preventDefault();
  const T = S.trial, L = T.stages[T.sel.o].layers[T.sel.i];
  L.w = clamp(L.w * (e.deltaY < 0 ? 1.06 : 1 / 1.06), 4, 140);
  const node = $(`.layer[data-owner="${T.sel.o}"][data-idx="${T.sel.i}"]`);
  if (node) node.style.cssText = layerStyle(L);
  const r = $('[data-input="layer-size"]');
  if (r) r.value = Math.round(L.w);
  saveTrialDraft();
}, { passive: false });

document.addEventListener('keydown', e => {
  if (S.view !== 'trial' || !S.trial.sel || dlg().open || e.target.matches('input, textarea, select')) return;
  const T = S.trial, L = T.stages[T.sel.o].layers[T.sel.i];
  const step = e.shiftKey ? 5 : 1;
  const k = { ArrowLeft: ['x', -step], ArrowRight: ['x', step], ArrowUp: ['y', -step], ArrowDown: ['y', step] }[e.key];
  if (k) { e.preventDefault(); L[k[0]] += k[1]; }
  else if (e.key === '+' || e.key === '=') L.w = clamp(L.w + step, 4, 140);
  else if (e.key === '-') L.w = clamp(L.w - step, 4, 140);
  else if (e.key === 'Delete' || e.key === 'Backspace') { ACTIONS['layer-remove'](); return; }
  else return;
  const node = $(`.layer[data-owner="${T.sel.o}"][data-idx="${T.sel.i}"]`);
  if (node) node.style.cssText = layerStyle(L);
  saveTrialDraft();
});

/* ------------------------------------------------------------------ 9. Backup */

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = () => reject(r.error); r.readAsDataURL(blob); });
}

async function exportBackup() {
  toast('Preparing backup…');
  const data = { app: 'our-closet', version: 1, exportedAt: new Date().toISOString() };
  for (const s of ['items', 'looks', 'trips', 'wears']) data[s] = await db.all(s);
  data.settings = S.settings;
  data.images = [];
  for (const rec of await db.all('images')) data.images.push({ id: rec.id, data: await blobToDataURL(rec.blob) });
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `our-closet-backup-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast(`Backup downloaded (${(blob.size / 1048576).toFixed(1)} MB)`);
}

function importBackup() {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'application/json,.json';
  inp.addEventListener('change', async () => {
    const f = inp.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (data.app !== 'our-closet') throw new Error('That is not an Our Closet backup.');
      const n = (data.items || []).length;
      if (!await confirmBox(`Import ${plural(n, 'piece')}, ${plural((data.looks || []).length, 'look')} and ${plural((data.trips || []).length, 'trip')}? They are merged with what is here.`, 'Import')) return;
      toast('Importing…');
      for (const img of data.images || []) {
        const blob = await (await fetch(img.data)).blob();
        await db.put('images', { id: img.id, blob });
      }
      for (const s of ['items', 'looks', 'trips', 'wears']) for (const rec of data[s] || []) await db.put(s, rec);
      if (data.settings) {
        // Keep this device's names and photos; add any occasions we don't have.
        for (const o of data.settings.occasions || []) if (!S.settings.occasions.some(x => x.id === o.id)) S.settings.occasions.splice(S.settings.occasions.length - 1, 0, o);
        for (const p of ['a', 'b']) if (!S.settings.people[p].bodyId && data.settings.people?.[p]?.bodyId) S.settings.people[p].bodyId = data.settings.people[p].bodyId;
        await saveSettings();
      }
      await loadAll();
      toast('Imported');
      render();
    } catch (err) { console.error(err); toast(err.message || 'Could not import that file'); }
  }, { once: true });
  inp.click();
}

/* ---------- sample data (drawn on a canvas, so the demo works offline) */

async function sampleImage(kind, color, accent = '#fff') {
  const c = makeCanvas(400, 400), x = c.getContext('2d');
  x.fillStyle = color; x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 3;
  const shapes = {
    shirt: 'M120 40 L170 30 Q200 60 230 30 L280 40 L360 110 L320 160 L290 135 L290 370 L110 370 L110 135 L80 160 L40 110 Z',
    kurta: 'M130 30 L175 22 Q200 50 225 22 L270 30 L345 100 L310 150 L285 125 L300 385 L100 385 L115 125 L90 150 L55 100 Z',
    trousers: 'M120 20 L280 20 L300 390 L220 390 L200 140 L180 390 L100 390 Z',
    dress: 'M150 20 L250 20 L245 90 Q320 200 350 385 L50 385 Q80 200 155 90 Z',
    saree: 'M140 20 L260 20 L270 120 L330 385 L70 385 L130 120 Z',
    shoe: 'M40 250 L40 180 Q60 160 120 170 L220 210 Q330 220 360 260 L360 300 L40 300 Z',
    bag: 'M90 150 L310 150 L330 360 L70 360 Z',
    watch: 'M170 40 L230 40 L230 140 L170 140 Z M170 260 L230 260 L230 360 L170 360 Z',
    necklace: '',
    sunglasses: 'M40 170 L180 170 L170 240 Q110 270 60 240 Z M220 170 L360 170 L340 240 Q290 270 230 240 Z',
  };
  if (kind === 'necklace') {
    x.lineWidth = 10; x.strokeStyle = color; x.beginPath(); x.arc(200, 120, 150, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
    x.fillStyle = accent; x.beginPath(); x.arc(200, 280, 26, 0, Math.PI * 2); x.fill();
  } else {
    const p = new Path2D(shapes[kind]);
    x.fill(p); x.stroke(p);
    if (kind === 'bag') { x.lineWidth = 12; x.strokeStyle = color; x.beginPath(); x.arc(200, 150, 70, Math.PI, 0); x.stroke(); }
    if (kind === 'watch') { x.fillStyle = accent; x.beginPath(); x.arc(200, 200, 72, 0, Math.PI * 2); x.fill(); x.stroke(); x.fillStyle = color; x.beginPath(); x.arc(200, 200, 58, 0, Math.PI * 2); x.fill(); }
    if (kind === 'saree') { x.fillStyle = accent; x.fillRect(70, 360, 260, 25); x.beginPath(); x.moveTo(140, 20); x.lineTo(190, 20); x.lineTo(330, 300); x.lineTo(300, 320); x.closePath(); x.globalAlpha = .55; x.fill(); x.globalAlpha = 1; }
    if (kind === 'kurta' || kind === 'shirt') { x.fillStyle = accent; for (let y = 80; y < 220; y += 40) { x.beginPath(); x.arc(200, y, 6, 0, Math.PI * 2); x.fill(); } }
  }
  const t = trimCanvas(c);
  return canvasToBlob(t || c, 'image/png');
}

async function loadSamples() {
  const defs = [
    ['Navy linen shirt', 'a', 'tops', 'Shirt', ['navy'], 'shirt', '#26385f'],
    ['White kurta', 'a', 'ethnic', 'Kurta', ['white'], 'kurta', '#f4f1ea', '#c9a24a'],
    ['Beige chinos', 'a', 'bottoms', 'Chinos', ['beige'], 'trousers', '#d6c19c'],
    ['Brown loafers', 'a', 'footwear', 'Loafers', ['brown'], 'shoe', '#6e4a2f'],
    ['Steel watch', 'a', 'watches', 'Watch', ['silver'], 'watch', '#9ea4aa', '#e8ecef'],
    ['Red silk saree', 'b', 'ethnic', 'Saree', ['red', 'gold'], 'saree', '#b52b36', '#d8b05a'],
    ['Floral midi dress', 'b', 'dresses', 'Dress', ['pink'], 'dress', '#e796b4'],
    ['Gold necklace', 'b', 'jewellery', 'Necklace', ['gold'], 'necklace', '#c9a24a', '#b52b36'],
    ['Tan tote', 'b', 'bags', 'Tote', ['brown'], 'bag', '#b9844f'],
    ['Black heels', 'b', 'footwear', 'Heels', ['black'], 'shoe', '#222'],
    ['Aviators', 'shared', 'eyewear', 'Sunglasses', ['black'], 'sunglasses', '#2a2a2a'],
  ];
  toast('Adding samples…');
  let n = 0;
  for (const [name, owner, category, sub, colors, kind, color, accent] of defs) {
    const id = await saveImage(await sampleImage(kind, color, accent));
    await putItem({ id: uid(), name, owner, category, sub, colors, seasons: ['all'], brand: 'Sample', size: '', price: '', bought: '', formality: 3, location: '', status: 'available', notes: 'Sample piece: delete it when you add your own.', tags: ['sample'], imageId: id, originalId: id, createdAt: Date.now() - (++n) * 1000 });
  }
  if (!S.settings.onboarded) { S.settings.onboarded = true; await saveSettings(); }
  toast('Sample pieces added');
  render();
}

/* ------------------------------------------------------------------ 10. Start-up */

async function loadAll() {
  [S.items, S.looks, S.trips, S.wears] = await Promise.all(['items', 'looks', 'trips', 'wears'].map(s => db.all(s)));
  S.items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const st = await db.get('kv', 'settings');
  S.settings = st || defaultSettings();
  if (!st) await saveSettings();
  const tr = await db.get('kv', 'trial');
  S.trial = Object.assign(blankTrial(), tr?.value || {}, { sel: null });
  S.trial.drawer ||= { cat: '', q: '', all: false };
}

async function start() {
  try {
    await loadAll();
  } catch (err) {
    console.error(err);
    $('#main').innerHTML = empty('⚠️', 'Storage is not available', 'This browser is blocking storage (private browsing can do this). Open the page in a normal window.');
    return;
  }
  window.addEventListener('hashchange', route);
  route();
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

start();
