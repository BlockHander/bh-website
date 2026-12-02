// The figure: two scenes along +x, the camera flying between them page by page.
// The nation in 1861: the Union blue, the Confederacy red; per page, the blockade ships and the Mississippi (the
// Anaconda Plan), the states where the Emancipation Proclamation applied, the battles, and Sherman's march. And the two
// sides' resources as bars.
// Colour code: red is the Confederacy (its states, its victories, its resources); blue is the Union; dark the border
// slave states, where the Proclamation did not apply.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, ship, bar, strip, own, grow, mark, live, smooth, TAU, V } from '../ush.js';
import { MISSISSIPPI } from '../lines.js';
import * as M from './model.js';

export const ST = { map: 0, sides: 60 };
export const NA = { crop: [-108, -66, 24, 46], W: 26 };
export const NP = proj('na', NA.crop, NA.W, ST.map);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the map ----------
  {
    const land = asm('land', root, { title: "América del Norte", sub: "la tierra, como relieve de papel" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 5, name: "Tierra" });
    const usa = t => t.country === 'USA';
    const cg = asm('confederacy', root, { title: "Los Estados Confederados", sub: `${M.SIDES.csaStates} estados` });
    const cL = map.layer(cg, { where: t => usa(t) && M.CSA.includes(t.state), pal: 'red', name: "La Confederación", lift: 0.45, grow: 0 });
    const ug = asm('union', root, { title: "La Unión", sub: `${M.SIDES.unionStates} estados y los territorios del oeste` });
    const uL = map.layer(ug, { where: t => usa(t) && !M.CSA.includes(t.state) && !M.BORDER.includes(t.state), pal: 'blue', name: "La Unión", lift: 0.45, grow: 0 });
    const bg = asm('border', root, { title: "Los estados fronterizos", sub: "estados esclavistas que siguieron en la Unión: Delaware, Maryland, Kentucky, Misuri y Virginia Occidental" });
    const bU = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'blue', name: "Estados fronterizos", lift: 0.45, grow: 0 }), bD = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'dark', name: "Estados fronterizos", lift: 0.45, grow: 0 });
    const ng = asm('blockade', root, { title: "El Plan Anaconda", sub: "un bloqueo naval de la costa del Sur y el control del Misisipi" });
    const ships = M.BLOCKADE.map(([lo, la], i) => { const s = own(ship(ng, { pal: 'blue', s: 0.9, masts: 2, name: "Buque de guerra de la Unión" })); s.base = map.P(lo, la, 0).setY(0.05); s.ph = i; return s; });
    const river = map.growRoute(ng, MISSISSIPPI.filter(p => p[0] <= 39.5).map(([la, lo]) => [lo, la]), { pal: 'blue', r: 0.09, lift: 0.55, name: "El río Misisipi" });
    const pg = asm('battles', root, { title: "Batallas y lugares", sub: "de Fort Sumter a Appomattox" });
    const pins = M.PLACES.map(([n, d, lo, la, w]) => { const p = map.pin(pg, lo, la, { name: `${n}, ${d}`, pal: w === 'U' ? 'blue' : 'red', s: 1.6 }); labels.push(mark(n, () => p.visible ? map.P(lo, la, 1.2) : null)); return p; });
    const sg = asm('march', root, { title: "La marcha de Sherman", sub: "De Atlanta al mar, noviembre–diciembre de 1864, y luego hacia el norte" });
    const march = map.growRoute(sg, M.SHERMAN, { pal: 'blue', r: 0.09, lift: 0.6, name: "La marcha de Sherman" });
    labels.push(mark("la Unión", V(...NP(-86, 41)).setY(1.2), "vec blue"), mark("la Confederación", V(...NP(-87.5, 33)).setY(1.2), "vec red"));
    ups.push((s, look) => {
      const L = k => (look[k] ?? 0) > 0.5, d = M.drawn(s.c), em = L('emancip');
      cL.all(1); uL.all(1); bU.all(em ? 0 : 1); bD.all(em ? 1 : 0);
      map.flush();
      const an = L('anaconda');
      ships.forEach(sh => { grow(sh, an ? smooth(sh.ph / M.BLOCKADE.length * 0.5, sh.ph / M.BLOCKADE.length * 0.5 + 0.1, d) : 0); sh.position.copy(sh.base).add(V(0, 0.05 * Math.sin(TAU * s.c / 4 + sh.ph), 0)); });
      river.visible = an; if (an) river.set(d);
      march.visible = L('end'); if (L('end')) march.set(d);
      for (const p of pins) p.visible = !em;
    });
  }

  // ---------- the two sides' resources ----------
  {
    const X = ST.sides, H = 0.3;                               // world units per million people, and per 4 percent
    const fg = asm('resources', root, { title: "Los dos bandos, 1861", sub: "población y fábricas" });
    strip(fg, 12, 4, [X, 0, 0], "Papel milimétrico");
    const ub = asm('unionres', root, { title: "La Unión", sub: `unos ${M.SIDES.unionPop} millones de habitantes; cerca del ${M.SIDES.unionMfg}% de los productos manufacturados` });
    const rb = asm('csares', root, { title: "La Confederación", sub: `unos ${M.SIDES.csaPop} millones de habitantes, de los cuales unos ${M.SIDES.enslaved} millones eran esclavizados` });
    const bars = [
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "Población de la Unión", x: X - 4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "Población libre de la Confederación", x: X - 2.4, y: 0.06 }),
      bar(rb, { w: 1.2, d: 1.2, pal: 'dark', name: "Personas esclavizadas en la Confederación", x: X - 2.4, y: 0.06 }),
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "Parte de la Unión en los productos manufacturados", x: X + 2.4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "Parte de la Confederación en los productos manufacturados", x: X + 4, y: 0.06 })];
    const P = H, F = H * 25 / 100;                             // population: 0.3 per million; factory share: 0.3 per 4%
    labels.push(mark("habitantes (millones)", V(X - 3.2, -0.4, 2.0)), mark("productos manufacturados (%)", V(X + 3.2, -0.4, 2.0)),
      mark(`${M.SIDES.unionPop}`, () => V(X - 4, M.SIDES.unionPop * P * M.sidesK(now) + 0.5, 0)), mark(`${M.SIDES.csaPop}`, () => V(X - 2.4, M.SIDES.csaPop * P * M.sidesK(now) + 0.5, 0)),
      mark(`${M.SIDES.unionMfg}%`, () => V(X + 2.4, M.SIDES.unionMfg * F * M.sidesK(now) + 0.5, 0)), mark(`${100 - M.SIDES.unionMfg}%`, () => V(X + 4, (100 - M.SIDES.unionMfg) * F * M.sidesK(now) + 0.5, 0)),
      mark('enslaved', V(X - 1.3, 0.6, 0.8), 'tick'));
    ups.push(s => {
      const k = M.sidesK(s.c), en = M.SIDES.enslaved * P * k;
      bars[0].set(M.SIDES.unionPop * P * k);
      bars[2].set(en); bars[1].set((M.SIDES.csaPop - M.SIDES.enslaved) * P * k); bars[1].position.y += en;
      bars[3].set(M.SIDES.unionMfg * F * k); bars[4].set((100 - M.SIDES.unionMfg) * F * k);
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
