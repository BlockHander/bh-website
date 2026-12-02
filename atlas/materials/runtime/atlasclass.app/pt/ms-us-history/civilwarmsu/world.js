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
    const land = asm('land', root, { title: "América do Norte", sub: "a terra, em relevo de papel" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 5, name: "Terra" });
    const usa = t => t.country === 'USA';
    const cg = asm('confederacy', root, { title: "Os Estados Confederados", sub: `${M.SIDES.csaStates} estados` });
    const cL = map.layer(cg, { where: t => usa(t) && M.CSA.includes(t.state), pal: 'red', name: "A Confederação", lift: 0.45, grow: 0 });
    const ug = asm('union', root, { title: "A União", sub: `${M.SIDES.unionStates} estados e os territórios do oeste` });
    const uL = map.layer(ug, { where: t => usa(t) && !M.CSA.includes(t.state) && !M.BORDER.includes(t.state), pal: 'blue', name: "A União", lift: 0.45, grow: 0 });
    const bg = asm('border', root, { title: "Os estados fronteiriços", sub: "estados escravistas que ficaram na União: Delaware, Maryland, Kentucky, Missouri e Virgínia Ocidental" });
    const bU = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'blue', name: "Estados fronteiriços", lift: 0.45, grow: 0 }), bD = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'dark', name: "Estados fronteiriços", lift: 0.45, grow: 0 });
    const ng = asm('blockade', root, { title: "O Plano Anaconda", sub: "um bloqueio naval da costa do Sul e o controle do Mississippi" });
    const ships = M.BLOCKADE.map(([lo, la], i) => { const s = own(ship(ng, { pal: 'blue', s: 0.9, masts: 2, name: "Navio de guerra da União" })); s.base = map.P(lo, la, 0).setY(0.05); s.ph = i; return s; });
    const river = map.growRoute(ng, MISSISSIPPI.filter(p => p[0] <= 39.5).map(([la, lo]) => [lo, la]), { pal: 'blue', r: 0.09, lift: 0.55, name: "O rio Mississippi" });
    const pg = asm('battles', root, { title: "Batalhas e lugares", sub: "de Fort Sumter a Appomattox" });
    const pins = M.PLACES.map(([n, d, lo, la, w]) => { const p = map.pin(pg, lo, la, { name: `${n}, ${d}`, pal: w === 'U' ? 'blue' : 'red', s: 1.6 }); labels.push(mark(n, () => p.visible ? map.P(lo, la, 1.2) : null)); return p; });
    const sg = asm('march', root, { title: "A marcha de Sherman", sub: "De Atlanta ao mar, novembro e dezembro de 1864, e depois para o norte" });
    const march = map.growRoute(sg, M.SHERMAN, { pal: 'blue', r: 0.09, lift: 0.6, name: "A marcha de Sherman" });
    labels.push(mark("a União", V(...NP(-86, 41)).setY(1.2), "vec blue"), mark("a Confederação", V(...NP(-87.5, 33)).setY(1.2), "vec red"));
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
    const fg = asm('resources', root, { title: "Os dois lados, 1861", sub: "pessoas e fábricas" });
    strip(fg, 12, 4, [X, 0, 0], "Papel quadriculado");
    const ub = asm('unionres', root, { title: "A União", sub: `cerca de ${M.SIDES.unionPop} milhões de pessoas; cerca de ${M.SIDES.unionMfg}% dos produtos industrializados` });
    const rb = asm('csares', root, { title: "A Confederação", sub: `cerca de ${M.SIDES.csaPop} milhões de pessoas, das quais cerca de ${M.SIDES.enslaved} milhões eram escravizadas` });
    const bars = [
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "População da União", x: X - 4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "População livre da Confederação", x: X - 2.4, y: 0.06 }),
      bar(rb, { w: 1.2, d: 1.2, pal: 'dark', name: "Pessoas escravizadas na Confederação", x: X - 2.4, y: 0.06 }),
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "Parte da União nos produtos industrializados", x: X + 2.4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "Parte da Confederação nos produtos industrializados", x: X + 4, y: 0.06 })];
    const P = H, F = H * 25 / 100;                             // population: 0.3 per million; factory share: 0.3 per 4%
    labels.push(mark("pessoas (milhões)", V(X - 3.2, -0.4, 2.0)), mark("produtos industrializados (%)", V(X + 3.2, -0.4, 2.0)),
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
