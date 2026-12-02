// The figure: three scenes along +x, the camera flying between them page by page.
// A balance of the states: free states (blue) on one pan, slave states (red) on the other, a block added as each
// state joins, 1789–1861; the beam tips toward the side with more. The enslaved population by census, 1790–1860, as
// bars. The map in 1860: free states, slave states, the Missouri Compromise line; on the last page, secession.
// Colour code: red is slavery's side (slave states, the enslaved population, states that seceded); blue the free states.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, balance, bar, strip, swarm, own, grow, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

export const ST = { balance: 0, census: 36, map: 76 };
export const NA = { crop: [-126, -66, 24, 50], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.map);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the balance of free and slave states ----------
  {
    const X = ST.balance;
    const bg = asm('scales', root, { title: 'A balance of the states', sub: 'free states on the left pan, slave states on the right' });
    const B = balance(bg, { span: 7, h: 4.2, name: 'The balance', at: [X, 0, 0], pan: 2.6 });
    const geo = box(0.36, 0.36, 0.36, 0.04);
    const fg = asm('free', root, { title: 'Free states', sub: 'states where slavery was banned or being ended' }), sg = asm('slave', root, { title: 'Slave states', sub: 'states where slavery was legal' });
    const free = swarm(fg, geo, 20, { pal: 'blue', name: 'A free state' }), slave = swarm(sg, geo, 16, { pal: 'red', name: 'A slave state' });
    labels.push(live(() => B.panTop(-1).add(V(0, 2.6, 0)), () => `free: ${M.countBy(M.balYear(now), 'F')}`, 'vec blue'),
      live(() => B.panTop(1).add(V(0, 2.6, 0)), () => `slave: ${M.countBy(M.balYear(now), 'S')}`, 'vec red'),
      live(V(X, 6.2, 0), () => `${Math.floor(M.balYear(now))}`, 'board'));
    const stack = (sw, P, n, k) => { for (let i = 0; i < n; i++) { const s = i === n - 1 ? k : 1; sw.put(P.x - 0.84 + (i % 5) * 0.42, P.y + 0.24 + Math.floor(i / 5) * 0.4, P.z, s); } };
    ups.push(s => {
      const y = M.balYear(s.c), f = M.balFade(s.c);
      const nf = M.countBy(y, 'F'), ns = M.countBy(y, 'S');
      // the newest block of each side grows in over its first months
      const lastF = M.STATES.filter(r => r[2] === 'F' && r[1] <= y).pop(), lastS = M.STATES.filter(r => r[2] === 'S' && r[1] <= y).pop();
      B.set(0.05 * (ns - nf) * f);
      free.begin(); stack(free, B.panTop(-1), Math.round(nf * f), lastF ? smooth(lastF[1], lastF[1] + 0.6, y) : 1); free.end();
      slave.begin(); stack(slave, B.panTop(1), Math.round(ns * f), lastS ? smooth(lastS[1], lastS[1] + 0.6, y) : 1); slave.end();
    });
  }

  // ---------- the enslaved population, census by census ----------
  {
    const X = ST.census, n = M.ENSLAVED.length, gap = 1.5, x0 = X - (n - 1) * gap / 2, H = 1.6;   // world units per million
    const cg = asm('census', root, { title: 'Enslaved people in the United States', sub: 'by census, millions (US Census, rounded)' });
    strip(cg, n * gap + 1.4, 3, [X, 0, 0], 'Graph paper');
    for (let m = 1; m <= 4; m++) { part(cg, box(n * gap + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: 'A million', pos: [X, 0.06 + m * H, -0.6] }); labels.push(mark(`${m} million`, V(x0 - 0.9, 0.06 + m * H, -0.6), 'tick')); }
    const bars = M.ENSLAVED.map(([y, v], i) => { labels.push(mark(`${y}`, V(x0 + i * gap, 0, 1.4), 'tick'), mark(`${v}`, () => M.barK(now, i) > 0.95 ? V(x0 + i * gap, v * H + 0.5, 0) : null)); return bar(cg, { w: 0.9, d: 0.9, pal: 'red', name: `${y}: about ${v} million`, x: x0 + i * gap, y: 0.06 }); });
    const gg = asm('gin', root, { title: 'The cotton gin, 1793', sub: 'cleaned cotton fast: cotton, and slavery, spread west' });
    part(gg, box(0.06, 7, 0.06, 0.01), { pal: 'ink', tone: 'hi', name: 'The cotton gin, 1793', pos: [x0 + (M.GIN - 1790) / 10 * gap, 3.5, 0.6] });
    labels.push(mark('cotton gin, 1793', V(x0 + 0.3 * gap + 0.2, 7.2, 0.6)));
    ups.push(s => bars.forEach((b, i) => b.set(M.ENSLAVED[i][1] * H * M.barK(s.c, i))));
  }

  // ---------- the map: free and slave states, the line of 1820, Kansas, and secession ----------
  {
    const land = asm('land', root, { title: 'North America', sub: 'the land, as paper relief' });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 10, name: 'Land' });
    const kind = Object.fromEntries(M.STATES.map(s => [s[0], s[2]])); kind.WV = 'S'; kind.ME = 'F';
    const FG = asm('freestates', root, { title: 'Free states, 1861', sub: 'nineteen, mostly in the North' }), SG = asm('slavestates', root, { title: 'Slave states, 1861', sub: 'fifteen, all in the South' });
    const fL = map.layer(FG, { where: t => kind[t.state] === 'F' && t.state !== 'KS', pal: 'blue', name: 'Free states', lift: 0.4, grow: 0 });
    const sL = map.layer(SG, { where: t => kind[t.state] === 'S' && !M.SECEDE.some(r => r[0] === t.state), pal: 'red', name: 'Slave states that stayed in the Union', lift: 0.4, grow: 0 });
    const kg = asm('kansas', root, { title: 'Kansas', sub: '“Bleeding Kansas”: free-state and proslavery settlers fought over it, 1854–1859' });
    const kL = map.layer(kg, { where: t => t.state === 'KS', pal: 'blue', name: 'Kansas', lift: 0.4 });
    const cg = asm('confederacy', root, { title: 'The seceding states', sub: 'eleven states that left the Union, December 1860 – June 1861' });
    const rows = M.SECEDE.map(([code, date, y]) => ({ y, L: map.layer(cg, { where: t => t.state === code, pal: 'red', name: `${code}, ${date}`, lift: 0.4 }) }));
    const lg = asm('line', root, { title: 'The Missouri Compromise line, 1820', sub: '36°30′: slavery banned north of it in the Louisiana Purchase (repealed 1854)' });
    const line = map.route(lg, [[-94.6, 36.5], [-98, 36.5], [-103, 36.5]], { pal: 'ink', r: 0.07, lift: 0.5, name: '36°30′ north' });
    labels.push(mark('36°30′', V(...NP(-104.5, 36.5)).setY(1.2), 'tick'), mark('free states', V(...NP(-84, 43)).setY(1.2), 'vec blue'), mark('slave states', V(...NP(-86, 33)).setY(1.2), 'vec red'),
      mark('Kansas', V(...NP(-98.5, 38.5)).setY(1.3)), live(V(...NP(-125, 49)).setY(1), () => (secOn ? M.monthOf(M.secYear(now)) : '1860'), 'board'));
    let secOn = false;
    ups.push((s, look) => {
      secOn = (look.secede ?? 0) > 0.5;
      fL.all(1); sL.all(1); line.visible = !secOn;
      const ks = (look.kansas ?? 0) > 0.5 ? 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(2 * Math.PI * s.c / 6)) : 1;
      kL.all(ks);
      const y = M.secYear(s.c), f = M.secFade(s.c);
      for (const r of rows) r.L.all(secOn ? 1 + 1.5 * smooth(r.y, r.y + 0.02, y) * f : 1);
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
