// The figure: a made-up family of three generations, a week of days, a child's timeline, things from long ago beside
// today's, and a box of clues from the past, one scene per idea along +x. Boards and strips face the reader (xy);
// people stand on them. Colour code: red is now (me, today, the marker on a timeline, the thing being looked at);
// blue is the past (the older generations, the days gone by, the long-ago things). Every age and day comes from model.js.
import * as THREE from 'three';
import { person, child, car, pop, stroke, setStroke, V } from '../town.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, tree: 40, week: 80, line: 120, then: 160, clues: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const shelf = (g, x, y, w, name) => part(g, box(w, 0.12, 1.2, 0.02), { pal: 'board', tone: 'lo', name, pos: [x, y - 0.06, 0] });

  // ---------- opener: Grandma, Mom and me, oldest first ----------
  {
    const ox = ST.open;
    const keys = ['grandma0', 'mom0', 'me0'];
    const fg = M.FAMILY0.map(([nm, age], i) => {
      const g = asm(keys[i], root, { title: nm, sub: `${age} years old` });
      (i === 2 ? child : person)(g, { pal: i === 2 ? 'red' : 'blue', name: nm, s: i === 2 ? 1.3 : 1.6 }).position.set(0, 0, 0);
      g.position.set(ox - 2.6 + i * 2.6, 0, 0);
      mark(nm, V(ox - 2.6 + i * 2.6, -0.45, 0.4), i === 2 ? 'num sm red' : 'mark');
      mark(`${age}`, () => M.shown0(now) > i ? V(ox - 2.6 + i * 2.6, -1.0, 0.4) : null, i === 2 ? 'num red' : 'num');
      return g;
    });
    shelf(root, ox, 0, 8.4, 'The floor');
    ups.push(c => { const n = M.shown0(c); fg.forEach((g, i) => pop(g, n > i ? 1 : 0)); });
  }

  // ---------- D2.His.1.K-2 generations: a family tree, oldest at the top ----------
  {
    const ox = ST.tree, rowY = [3.0, 0.6, -1.2], keys = ['gen1a', 'gen1b', 'gen1c'];
    const xs = [[-3.3, -2.1, 2.1, 3.3], [-2.7, 2.7], [-0.7, 0.7]];
    const rows = M.GEN1.map(([nm, n], r) => {
      const g = asm(keys[r], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: r === 0 ? 'the oldest generation: the parents of my parents' : r === 1 ? 'my mom and dad' : 'me and my brother' });
      xs[r].forEach((x, i) => (r === 2 ? child : person)(g, { pal: r === 2 ? (i === 0 ? 'red' : 'paper') : 'blue', name: r === 2 && i === 0 ? 'Me' : nm }).position.set(ox + x, rowY[r], 0));
      mark(nm, V(ox - 5.4, rowY[r] + 0.45, 0));
      return g;
    });
    const lg = asm('links1', root, { title: 'Who comes from whom', sub: 'each line joins a parent to a child' });
    const ln = [[-2.7, 3.0, -2.7, 1.6], [2.7, 3.0, 2.7, 1.6], [0, 1.1, 0, -1.35], [-3.3, 3.0, -2.1, 3.0], [2.1, 3.0, 3.3, 3.0], [-2.7, 1.1, 2.7, 1.1], [-0.7, -1.35, 0.7, -1.35]].map(([a, b, c2, d]) => {
      const s = stroke(lg, { r: 0.03, pal: 'dark', tone: 'mid', name: 'Family line' }); setStroke(s, V(ox + a, b + 0.45, -0.2), V(ox + c2, d + 0.45, -0.2)); return s;
    });
    const need = [2, 2, 3, 1, 1, 2, 3];   // how many generations must show before each line does
    ups.push(c => { const n = M.gen1(c); rows.forEach((g, r) => { g.visible = n > r; }); ln.forEach((s, k) => { s.visible = n >= need[k]; }); });
  }

  // ---------- D2.His.1.K-2 past, present, future: a week ----------
  {
    const ox = ST.week, W = 1.5, x0 = ox - 3 * W;
    const wg = asm('week2', root, { title: 'One week', sub: '7 days, one after another' });
    const tiles = M.DAYS2.map((d, i) => { const m = part(wg, box(W - 0.12, 1.1, 0.3, 0.05), { pal: 'paper', tone: 'mid', name: d, pos: [x0 + i * W, 0, 0] }); m.userData.home = null; mark(d.slice(0, 3), V(x0 + i * W, -0.95, 0.2)); return m; });
    const tg = asm('today2', root, { title: 'Today', sub: 'the present: what is happening now' });
    const pin = part(tg, new THREE.ConeGeometry(0.28, 0.6, 24).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: 'Today' }); pin.userData.home = null;
    live(() => V(ox, 2.3, 0), () => M.DAYS2[M.day2(now)], 'num red');
    mark('past', () => M.day2(now) > 0 ? V(x0 + (M.day2(now) - 1) * W / 2, 1.2, 0.2) : null, 'mark');
    mark('future', () => M.day2(now) < 6 ? V(x0 + (M.day2(now) + 7) * W / 2, 1.2, 0.2) : null, 'mark');
    ups.push(c => { const t = M.day2(c); tiles.forEach((m, i) => { m.material = shadeMat(i < t ? 'blue' : 'paper'); }); });
    ups.push(c => { const t = M.day2(c), p = M.frac(M.U(c) * 7); pin.position.set(x0 + t * W, 1.0 + Math.abs(Math.sin(p * Math.PI)) * 0.2, 0.2); tiles.forEach((m, i) => { m.position.y = i < t ? -0.15 : 0; m.scale.z = i === t ? 1.6 : 1; }); });
  }

  // ---------- D2.His.1.K-2 my timeline ----------
  {
    const ox = ST.line, L = 10, x0 = ox - L / 2, X = a => x0 + a / M.AGE3 * L;
    const lg = asm('line3', root, { title: 'My timeline', sub: `from when I was born to now, age ${M.AGE3}` });
    part(lg, box(L + 0.4, 0.22, 0.2, 0.05), { pal: 'board', tone: 'mid', name: 'Timeline', pos: [ox, 0, 0] });
    for (let a = 0; a <= M.AGE3; a++) { part(lg, box(0.04, 0.4, 0.22, 0.01), { pal: 'dark', tone: 'lo', name: `Age ${a}`, pos: [X(a), 0, 0.02] }); mark(String(a), V(X(a), -0.6, 0.1), 'tick k2'); }
    mark('age', V(x0 - 0.9, -0.6, 0.1), 'tick k2');
    const eg = asm('events3', root, { title: 'Things that happened', sub: 'in the order they happened' });
    const dots = M.EVENTS3.map(([a, txt], i) => { const m = part(eg, new THREE.SphereGeometry(0.18, 18, 12), { pal: 'blue', tone: 'mid', name: txt, pos: [X(a), 0, 0.15] }); m.userData.home = null; mark(txt, () => M.seen3(now) > i ? V(X(a), i % 2 ? -1.5 : 1.0, 0.1) : null); return m; });
    const ng = asm('now3', root, { title: 'Now', sub: 'the marker moves along as I grow' });
    const mk = part(ng, new THREE.ConeGeometry(0.22, 0.5, 24).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: 'Now' }); mk.userData.home = null;
    ups.push(c => { mk.position.set(X(M.age3(c)), 0.55, 0.1); const n = M.seen3(c); dots.forEach((d, i) => pop(d, n > i ? 1 : 0)); });
  }

  // ---------- D2.His.2.K-2 then and now ----------
  {
    const ox = ST.then, xs = [-3.6, 0, 3.6], yT = 1.4, yN = -1.4;
    const thenG = asm('then4', root, { title: 'Long ago', sub: 'how people did things long ago' });
    const nowG = asm('now4', root, { title: 'Today', sub: 'how we do the same things today' });
    shelf(thenG, ox, yT, 10.6, 'Long ago'); shelf(nowG, ox, yN, 10.6, 'Today');
    mark('long ago', V(ox - 6.4, yT + 0.4, 0)); mark('today', V(ox - 6.4, yN + 0.4, 0));
    // light: a candle; an electric bulb
    part(thenG, cyl(0.16, 0.8, 20), { pal: 'paper', tone: 'mid', name: 'A candle', pos: [ox + xs[0], yT + 0.4, 0] });
    part(thenG, new THREE.ConeGeometry(0.1, 0.3, 16), { pal: 'blue', tone: 'mid', name: 'Flame', pos: [ox + xs[0], yT + 0.97, 0] });
    part(nowG, cyl(0.14, 0.3, 20), { pal: 'dark', tone: 'mid', name: 'An electric light', pos: [ox + xs[0], yN + 0.15, 0] });
    part(nowG, new THREE.SphereGeometry(0.34, 24, 16), { pal: 'paper', tone: 'mid', name: 'An electric light', pos: [ox + xs[0], yN + 0.6, 0] });
    // getting around: a wagon with big wheels; a car
    part(thenG, box(1.4, 0.4, 0.7, 0.03), { pal: 'base', tone: 'mid', name: 'A wagon', pos: [ox + xs[1], yT + 0.6, 0] });
    for (const sx of [-0.5, 0.5]) part(thenG, cyl(0.32, 0.08, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: 'A wagon wheel', pos: [ox + xs[1] + sx, yT + 0.32, 0.4] });
    part(thenG, box(0.9, 0.08, 0.08, 0.02), { pal: 'dark', tone: 'mid', name: 'The pole for the horse', pos: [ox + xs[1] + 1.1, yT + 0.5, 0] });
    car(nowG, { len: 1.5, name: 'A car' }).position.set(ox + xs[1], yN, 0);
    // talking far away: a letter in an envelope; a phone
    part(thenG, box(0.9, 0.6, 0.04, 0.01), { pal: 'paper', tone: 'mid', name: 'A letter', pos: [ox + xs[2], yT + 0.32, 0], rot: [0, 0, 0] });
    part(thenG, new THREE.ConeGeometry(0.5, 0.25, 4).rotateZ(Math.PI).rotateY(Math.PI / 4), { pal: 'base', tone: 'lo', name: 'A letter', pos: [ox + xs[2], yT + 0.5, 0.03] });
    part(nowG, box(0.45, 0.85, 0.08, 0.06), { pal: 'ink', tone: 'mid', name: 'A phone', pos: [ox + xs[2], yN + 0.45, 0] });
    M.PAIRS4.forEach(([what], i) => mark(what, V(ox + xs[i], yT + 1.6, 0)));
    const lg = asm('link4', root, { title: 'The same need', sub: 'long ago and today, people needed it; the way changed' });
    const ar = part(lg, new THREE.ConeGeometry(0.2, 0.45, 20).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: 'Then to now' }); ar.userData.home = null;
    const st = stroke(lg, { r: 0.05, pal: 'red', name: 'Then to now' });
    ups.push(c => { const i = M.pair4(c), l = M.lift4(c), x = ox + xs[i]; setStroke(st, V(x + 0.95, yT + 0.3, 0.2), V(x + 0.95, yT + 0.3 - (yT - yN - 0.4) * l, 0.2)); ar.position.set(x + 0.95, yT + 0.2 - (yT - yN - 0.4) * l, 0.2); ar.visible = l > 0.02; });
  }

  // ---------- D2.His.9.K-2 clues from the past ----------
  {
    const ox = ST.clues, xs = [-3.3, -1.1, 1.1, 3.3];
    const tg = asm('table5', root, { title: 'Clues from the past', sub: 'things that tell us about long ago' });
    part(tg, box(9.4, 0.15, 1.6, 0.03), { pal: 'board', tone: 'lo', name: 'Table', pos: [ox, -0.08, 0] });
    const cg = asm('clues5', root, { title: 'Four kinds of clues', sub: M.CLUES5.map(([k]) => k).join(', ') });
    part(cg, box(1.1, 0.85, 0.05, 0.02), { pal: 'paper', tone: 'mid', name: 'An old photo', pos: [ox + xs[0], 0.55, 0] });
    part(cg, box(0.8, 0.55, 0.06, 0.02), { pal: 'base', tone: 'lo', name: 'An old photo', pos: [ox + xs[0], 0.6, 0.03] });
    part(cg, box(0.85, 1.05, 0.03, 0.01), { pal: 'paper', tone: 'mid', name: 'A letter', pos: [ox + xs[1], 0.55, 0], rot: [0, 0, 0.08] });
    for (let k = 0; k < 5; k++) part(cg, box(0.6, 0.03, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: 'A letter', pos: [ox + xs[1] + 0.03 - k * 0.016, 0.85 - k * 0.15, 0.03], rot: [0, 0, 0.08] });
    part(cg, box(0.7, 0.3, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: 'An old toy', pos: [ox + xs[2], 0.3, 0] });
    for (const sx of [-0.22, 0.22]) part(cg, cyl(0.11, 0.06, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: 'An old toy', pos: [ox + xs[2] + sx, 0.08, 0.22] });
    person(cg, { pal: 'blue', name: 'A grandparent' }).position.set(ox + xs[3], 0, 0);
    M.CLUES5.forEach(([k], i) => mark(k, V(ox + xs[i], -0.55, 0.6)));
    const mg = asm('glass5', root, { title: 'A magnifying glass', sub: 'look closely, and ask questions' });
    const lens = new THREE.Group(); mg.add(lens);
    part(lens, new THREE.TorusGeometry(0.42, 0.06, 10, 40), { pal: 'red', tone: 'hi', name: 'Magnifying glass' });
    part(lens, cyl(0.05, 0.7, 10), { pal: 'red', tone: 'hi', name: 'Magnifying glass', pos: [0.5, -0.5, 0], rot: [0, 0, Math.PI / 4] });
    ups.push(c => { const i = M.clue5(c), p = M.look5(c), j = (i + 1) % xs.length, m = M.smooth(0.8, 1, p); lens.position.set(ox + xs[i] + (xs[j] - xs[i]) * (i === xs.length - 1 ? 0 : m), 1.0 + Math.sin(p * Math.PI * 2) * 0.1, 0.6); lens.visible = !(i === xs.length - 1 && p > 0.85); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
