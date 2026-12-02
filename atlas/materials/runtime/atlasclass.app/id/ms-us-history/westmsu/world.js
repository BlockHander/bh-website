// The figure: three scenes along +x, the camera flying between them page by page.
// The United States growing west, acquisition by acquisition, 1783–1853 (the newest land red, the rest blue); on the
// removal page, the Cherokee Trail of Tears to Indian Territory. The Erie Canal as a stair of locks lifting a boat.
// The Declaration of Sentiments, its 100 signers filling in.
// Colour code: red is what the page is about (the newest acquisition, the one a page discusses, the people forced
// west, the canal boat, the women who signed); blue the rest of the nation, the water, the men who signed; dark
// Indian Territory.
import * as THREE from 'three';
import { part, box, shadeMat } from '../engine/parts.js';
import { fitMap, proj, sheet, tally, strip, crowd, own, grow, mark, live, smooth, fadeMat, V } from '../ush.js';
import { MISSISSIPPI, lonAt } from '../lines.js';
import * as M from './model.js';

export const ST = { grow: 0, canal: 60, seneca: 96 };
export const NA = { crop: [-126, -66, 24, 50], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.grow);

// which acquisition a tile of today's United States came in with (drawn on today's state lines, so approximate)
const LP = ['AR', 'MO', 'IA', 'ND', 'SD', 'NE', 'KS', 'OK', 'LA', 'MN'];
export function acqOf(t) {
  const west = t.lon < lonAt(MISSISSIPPI, t.lat), s = t.state;
  if (s === 'FL' || (!west && t.lat < 31 && t.lon > -90.5)) return 'florida';
  if (!west) return 'us1783';
  if (s === 'TX' || (s === 'OK' && t.lon < -100)) return 'texas';
  if (LP.includes(s) || (s === 'MT' && t.lon > -112.5) || (s === 'WY' && t.lon > -109.5) || (s === 'CO' && t.lon > -106)) return 'louisiana';
  if (['WA', 'OR', 'ID', 'MT'].includes(s) || (s === 'WY' && t.lon < -110.5 && t.lat > 42)) return 'oregon';
  if (['AZ', 'NM'].includes(s) && t.lat < 32.6 && t.lon < -106.5) return 'gadsden';
  if (['CA', 'NV', 'UT', 'AZ', 'NM', 'CO', 'WY'].includes(s)) return 'cession';
  return null;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the nation growing west; the Trail of Tears ----------
  {
    const land = asm('land', root, { title: "Amerika Utara", sub: "daratan sebagai relief kertas (batas negara bagian masa kini)" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.grow, 0, { graticule: 10, name: "Daratan" });
    for (const t of map.tiles) t.acq = t.country === 'USA' ? acqOf(t) : null;
    const L = M.ACQ.map(([key, name, year, how]) => {
      const g = asm(key, root, { title: `${name} (${year})`, sub: how });
      return { key, year, red: map.layer(g, { where: t => t.acq === key, pal: 'red', name, lift: 0.45 }), blue: map.layer(g, { where: t => t.acq === key, pal: 'blue', name, lift: 0.45 }) };
    });
    const ig = asm('territory', root, { title: "Wilayah Indian", sub: "tempat bangsa-bangsa yang dipindahkan dikirim: Oklahoma masa kini" });
    const itL = map.layer(ig, { where: t => t.state === 'OK' && t.lon > -100, pal: 'dark', name: "Wilayah Indian", lift: 0.6 });
    const tg = asm('trail', root, { title: "Trail of Tears", sub: `pemindahan paksa bangsa Cherokee, ${M.REMOVAL.trail}` });
    const route = map.route(tg, M.TRAIL, { pal: 'ink', r: 0.06, lift: 0.5, name: "Trail of Tears" });
    const N = 28, ppl = crowd(tg, N, { pal: 'red', tone: 'mid', name: "orang Cherokee yang dipaksa ke barat" });
    const LBL = { louisiana: [-99, 42], florida: [-82, 28.5], texas: [-99, 31], oregon: [-120, 45], cession: [-116, 38], gadsden: [-110, 31.5], us1783: [-83, 37] };
    for (const [key, name, year] of M.ACQ) labels.push(mark(`${name.replace(', 1783', '')} ${year === 1783 ? '' : year}`, () => {
      const y = M.growYear(now); return (focusAll || y >= year) && !trailOn ? V(...NP(...LBL[key])).setY(1.3) : null; }, 'tick'));
    labels.push(mark("Wilayah Indian", () => trailOn ? V(...NP(-97, 35.2)).setY(1.4) : null, 'vec'), live(V(...NP(-125, 49)).setY(1), () => trailOn ? M.REMOVAL.trail : `${Math.floor(M.growYear(now))}`, 'board'));
    let focusAll = false, trailOn = false;
    const FOCUS = { tx: ['texas'], or: ['oregon'], mc: ['cession', 'gadsden'] };
    ups.push((s, look) => {
      const y = M.growYear(s.c), f = M.growFade(s.c);
      trailOn = (look.trail ?? 0) > 0.5;
      const fk = Object.keys(FOCUS).find(k => (look[k] ?? 0) > 0.5), focus = fk ? FOCUS[fk] : null;
      focusAll = !!focus;
      const newest = M.latest(y)?.[0];
      for (const a of L) {
        const u = trailOn ? (a.year <= 1830 ? 1 : 0) : focus ? 1 : smooth(a.year, a.year + 1.2, y) * f;
        const red = trailOn ? false : focus ? focus.includes(a.key) : a.key === newest;
        a.red.all(red ? u : 0); a.blue.all(red ? 0 : u);
      }
      itL.all(trailOn ? 1 : 0);
      map.flush();
      route.visible = trailOn; ppl.visible = trailOn;
      if (trailOn) { const u = M.trailU(s.c); ppl.begin(); for (let i = 0; i < N; i++) { const w = (u + i / N) % 1; if (w < 0.97) { const p = route.at(w); ppl.put(p.x, p.y - 0.05, p.z, 1.5); } } ppl.end(); }
    });
  }

  // ---------- the Erie Canal: a stair of locks ----------
  {
    const X = ST.canal, n = M.STEPS_DRAWN, w = 2.4, dh = 0.7, x0 = X - (n + 2) * w / 2, D = 1.6;
    const cg = asm('canal', root, { title: "Terusan Erie", sub: `${M.ERIE.miles} mil, ${M.ERIE.locks} pintu air, naik sekitar ${M.ERIE.rise} kaki` });
    strip(cg, (n + 2) * w + 1, 5, [X, 0, 0], "Tanah");
    // the ground under each pool, stepping up; walls on the far side
    for (let i = 0; i <= n + 1; i++) {
      const top = Math.max(0, Math.min(i, n)) * dh, x = x0 + (i + 0.5) * w;
      part(cg, box(w, top + 0.3, D + 1.2, 0.02), { pal: 'paper', tone: 'mid', name: "Tepi terusan", pos: [x, (top + 0.3) / 2, -D / 2 - 0.6] });
      if (top > 0) part(cg, box(w, top, D, 0.02), { pal: 'base', tone: 'lo', name: "Dasar terusan", pos: [x, top / 2 + 0.06, 0.3] });
    }
    const lg = asm('locks', root, { title: "Kunci (lock)", sub: `masing-masing mengangkat perahu sekitar ${M.perLock().toFixed(1)} kaki` });
    const water = [], wm = fadeMat('blue', 0.45);
    for (let i = 0; i <= n + 1; i++) {
      const m = part(lg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'lo', name: i === 0 ? "Sisi Sungai Hudson" : i === n + 1 ? "Sisi Danau Erie" : "Air di dalam pintu air", mat: wm });
      m.userData.home = null; water.push(m);
      if (i > 0 && i <= n) part(lg, box(0.14, dh * (i + 1.2), D + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Gerbang pintu air", pos: [x0 + i * w, dh * (i + 1.2) / 2 + 0.06, 0.3] });
    }
    const bg = asm('boat', root, { title: "Perahu kanal", sub: "ditarik keledai di jalan tepi terusan" });
    const boat = new THREE.Group(); bg.add(boat);
    part(boat, box(1.5, 0.35, 0.8, 0.06), { pal: 'red', tone: 'mid', name: "Perahu terusan" }); part(boat, box(0.7, 0.3, 0.6, 0.04), { pal: 'paper', tone: 'mid', name: "Kabin", pos: [-0.2, 0.32, 0] });
    own(boat);
    labels.push(mark("Sisi Sungai Hudson", V(x0 + 0.5 * w, 0.6, 2.2)), mark("menuju Danau Erie", V(x0 + (n + 1.5) * w, n * dh + 0.6, 2.2)),
      live(V(X, n * dh + 2.6, 0), () => `pintu air ${Math.min(n, Math.floor(M.boatAt(now)) + 1)} dari ${n} yang digambar (terusan yang sebenarnya punya ${M.ERIE.locks})`, 'board'));
    const level = (c, i) => i === 0 ? 0 : i === n + 1 ? n * dh : (i - 1 + M.lockLevel(c, i - 1)) * dh;   // pool i's surface
    ups.push(s => {
      for (let i = 0; i <= n + 1; i++) { const top = level(s.c, i) + 0.5, base = Math.max(0, Math.min(i, n)) * dh; const m = water[i]; m.scale.set(w - 0.16, Math.max(top - base, 0.02), D); m.position.set(x0 + (i + 0.5) * w, base + 0.06 + (top - base) / 2, 0.3); }
      const b = M.boatAt(s.c), i = Math.min(n, Math.floor(b));
      boat.position.set(x0 + (b + 0.5) * w, level(s.c, Math.min(n + 1, i + (b - i > 0.5 ? 1 : 0))) + 0.75, 0.3);
    });
  }

  // ---------- Seneca Falls: the Declaration of Sentiments and its signers ----------
  {
    const X = ST.seneca, W = 6, Hh = 7;
    const dg = asm('sentiments', root, { title: "Declaration of Sentiments", sub: `Seneca Falls, New York, ${M.SENECA.dates}` });
    sheet(dg, { w: W, h: Hh, rows: 20, name: "Declaration of Sentiments", at: [X, 0, 0] });
    part(dg, box(W - 0.5, 0.8, 0.03, 0.02), { pal: 'red', tone: 'lo', name: "all men and women are created equal", pos: [X, Hh - 1.4, 0.04] });
    const wg = asm('women', root, { title: "Para perempuan yang menandatangani", sub: `${M.SENECA.women} perempuan` }), mg = asm('men', root, { title: "Para laki-laki yang menandatangani", sub: `${M.SENECA.men} laki-laki, di bawah “the gentlemen present”` });
    const tw = tally(wg, M.SENECA.women, { at: [X - W / 2 - 4.6, 0.2, 0.2], per: 10, s: 0.3, gap: 0.08, pal: 'red', name: "Seorang perempuan yang menandatangani" });
    const tm = tally(mg, M.SENECA.men, { at: [X + W / 2 + 0.6, 0.2, 0.2], per: 10, s: 0.3, gap: 0.08, pal: 'blue', name: "Seorang laki-laki yang menandatangani" });
    labels.push(mark("“all men and women are created equal”", V(X + W / 2 + 0.3, Hh - 1.4, 0.2), "vec red"), mark('women', V(X - W / 2 - 2.7, 3.4, 0.2)), mark('men', V(X + W / 2 + 2.5, 2.0, 0.2)),
      live(V(X, -0.6, 0.6), () => `${M.signedN(now)} dari ${M.SIGNERS} penandatangan`, 'mark'));
    ups.push(s => { const k = M.signedN(s.c); tw.show(Math.min(k, M.SENECA.women)); tm.show(Math.max(0, k - M.SENECA.women)); });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
