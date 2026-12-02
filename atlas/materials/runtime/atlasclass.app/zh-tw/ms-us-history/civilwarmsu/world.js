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
    const land = asm('land', root, { title: "北美洲", sub: "陸地,做成紙的浮雕地形" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 5, name: "陸地" });
    const usa = t => t.country === 'USA';
    const cg = asm('confederacy', root, { title: "南方邦聯各州", sub: `${M.SIDES.csaStates} 個州` });
    const cL = map.layer(cg, { where: t => usa(t) && M.CSA.includes(t.state), pal: 'red', name: "邦聯", lift: 0.45, grow: 0 });
    const ug = asm('union', root, { title: "聯邦", sub: `${M.SIDES.unionStates} 個州,以及西部準州` });
    const uL = map.layer(ug, { where: t => usa(t) && !M.CSA.includes(t.state) && !M.BORDER.includes(t.state), pal: 'blue', name: "聯邦", lift: 0.45, grow: 0 });
    const bg = asm('border', root, { title: "邊界州", sub: "留在聯邦的蓄奴州:德拉瓦、馬里蘭、肯塔基、密蘇里和西維吉尼亞" });
    const bU = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'blue', name: "邊界州", lift: 0.45, grow: 0 }), bD = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'dark', name: "邊界州", lift: 0.45, grow: 0 });
    const ng = asm('blockade', root, { title: "蟒蛇計畫", sub: "海軍封鎖南方海岸,並控制密西西比河" });
    const ships = M.BLOCKADE.map(([lo, la], i) => { const s = own(ship(ng, { pal: 'blue', s: 0.9, masts: 2, name: "北軍軍艦" })); s.base = map.P(lo, la, 0).setY(0.05); s.ph = i; return s; });
    const river = map.growRoute(ng, MISSISSIPPI.filter(p => p[0] <= 39.5).map(([la, lo]) => [lo, la]), { pal: 'blue', r: 0.09, lift: 0.55, name: "密西西比河" });
    const pg = asm('battles', root, { title: "戰役和地點", sub: "從桑特堡到阿波馬托克斯" });
    const pins = M.PLACES.map(([n, d, lo, la, w]) => { const p = map.pin(pg, lo, la, { name: `${n}, ${d}`, pal: w === 'U' ? 'blue' : 'red', s: 1.6 }); labels.push(mark(n, () => p.visible ? map.P(lo, la, 1.2) : null)); return p; });
    const sg = asm('march', root, { title: "謝爾曼的進軍", sub: "從亞特蘭大到海邊,1864 年 11–12 月,再向北" });
    const march = map.growRoute(sg, M.SHERMAN, { pal: 'blue', r: 0.09, lift: 0.6, name: "謝爾曼的進軍" });
    labels.push(mark("聯邦", V(...NP(-86, 41)).setY(1.2), "vec blue"), mark("邦聯", V(...NP(-87.5, 33)).setY(1.2), "vec red"));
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
    const fg = asm('resources', root, { title: "1861 年的雙方", sub: "人口和工廠" });
    strip(fg, 12, 4, [X, 0, 0], "方格紙");
    const ub = asm('unionres', root, { title: "聯邦", sub: `約 ${M.SIDES.unionPop} 百萬人;約占工廠產品的 ${M.SIDES.unionMfg}%` });
    const rb = asm('csares', root, { title: "邦聯", sub: `約 ${M.SIDES.csaPop} 百萬人,其中約 ${M.SIDES.enslaved} 百萬人是奴隸` });
    const bars = [
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "北方聯邦人口", x: X - 4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "南方邦聯的自由人口", x: X - 2.4, y: 0.06 }),
      bar(rb, { w: 1.2, d: 1.2, pal: 'dark', name: "南方邦聯的奴隸", x: X - 2.4, y: 0.06 }),
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "北方聯邦占工廠產品的比例", x: X + 2.4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "南方邦聯占工廠產品的比例", x: X + 4, y: 0.06 })];
    const P = H, F = H * 25 / 100;                             // population: 0.3 per million; factory share: 0.3 per 4%
    labels.push(mark("人口(百萬)", V(X - 3.2, -0.4, 2.0)), mark("工廠產品(%)", V(X + 3.2, -0.4, 2.0)),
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
