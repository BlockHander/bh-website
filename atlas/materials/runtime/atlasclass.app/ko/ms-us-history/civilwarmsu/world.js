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
    const land = asm('land', root, { title: "북아메리카", sub: "종이 부조로 만든 땅" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 5, name: "육지" });
    const usa = t => t.country === 'USA';
    const cg = asm('confederacy', root, { title: "남부연합", sub: `${M.SIDES.csaStates}개 주` });
    const cL = map.layer(cg, { where: t => usa(t) && M.CSA.includes(t.state), pal: 'red', name: "연합국", lift: 0.45, grow: 0 });
    const ug = asm('union', root, { title: "연방", sub: `${M.SIDES.unionStates}개 주와 서부 준주` });
    const uL = map.layer(ug, { where: t => usa(t) && !M.CSA.includes(t.state) && !M.BORDER.includes(t.state), pal: 'blue', name: "연방", lift: 0.45, grow: 0 });
    const bg = asm('border', root, { title: "경계주", sub: "연방에 남은 노예주: 델라웨어, 메릴랜드, 켄터키, 미주리, 웨스트버지니아" });
    const bU = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'blue', name: "경계주", lift: 0.45, grow: 0 }), bD = map.layer(bg, { where: t => usa(t) && M.BORDER.includes(t.state), pal: 'dark', name: "경계주", lift: 0.45, grow: 0 });
    const ng = asm('blockade', root, { title: "아나콘다 계획", sub: "남부 해안의 해군 봉쇄와 미시시피강 장악" });
    const ships = M.BLOCKADE.map(([lo, la], i) => { const s = own(ship(ng, { pal: 'blue', s: 0.9, masts: 2, name: "북부의 군함" })); s.base = map.P(lo, la, 0).setY(0.05); s.ph = i; return s; });
    const river = map.growRoute(ng, MISSISSIPPI.filter(p => p[0] <= 39.5).map(([la, lo]) => [lo, la]), { pal: 'blue', r: 0.09, lift: 0.55, name: "미시시피강" });
    const pg = asm('battles', root, { title: "전투와 장소", sub: "포트 섬터에서 애퍼매톡스까지" });
    const pins = M.PLACES.map(([n, d, lo, la, w]) => { const p = map.pin(pg, lo, la, { name: `${n}, ${d}`, pal: w === 'U' ? 'blue' : 'red', s: 1.6 }); labels.push(mark(n, () => p.visible ? map.P(lo, la, 1.2) : null)); return p; });
    const sg = asm('march', root, { title: "셔먼의 진군", sub: "1864년 11–12월 애틀랜타에서 바다까지, 그다음 북쪽으로" });
    const march = map.growRoute(sg, M.SHERMAN, { pal: 'blue', r: 0.09, lift: 0.6, name: "셔먼의 진군" });
    labels.push(mark("연방", V(...NP(-86, 41)).setY(1.2), "vec blue"), mark("연합국", V(...NP(-87.5, 33)).setY(1.2), "vec red"));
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
    const fg = asm('resources', root, { title: "양쪽 편, 1861년", sub: "인구와 공장" });
    strip(fg, 12, 4, [X, 0, 0], "모눈종이");
    const ub = asm('unionres', root, { title: "연방", sub: `인구 약 ${M.SIDES.unionPop}백만 명, 공장 생산품의 약 ${M.SIDES.unionMfg}%` });
    const rb = asm('csares', root, { title: "연합국", sub: `인구 약 ${M.SIDES.csaPop}백만 명, 그중 약 ${M.SIDES.enslaved}백만 명이 노예` });
    const bars = [
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "북부의 인구", x: X - 4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "남부연합의 자유민 인구", x: X - 2.4, y: 0.06 }),
      bar(rb, { w: 1.2, d: 1.2, pal: 'dark', name: "남부연합의 노예", x: X - 2.4, y: 0.06 }),
      bar(ub, { w: 1.2, d: 1.2, pal: 'blue', name: "북부의 공장 생산품 비율", x: X + 2.4, y: 0.06 }), bar(rb, { w: 1.2, d: 1.2, pal: 'red', name: "남부연합의 공장 생산품 비율", x: X + 4, y: 0.06 })];
    const P = H, F = H * 25 / 100;                             // population: 0.3 per million; factory share: 0.3 per 4%
    labels.push(mark("인구(백만 명)", V(X - 3.2, -0.4, 2.0)), mark("공장 생산품(%)", V(X + 3.2, -0.4, 2.0)),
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
