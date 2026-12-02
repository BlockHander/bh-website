// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// balloon filling with air, sugar dissolving in a glass of water on a scale, an ice cube melting on a scale, a magnet
// sweeping over a row of materials, and baking soda fizzing with vinegar in a sealed bag on a scale.
// Colour code: red for the matter the page is about (the air particles, the sugar, the pulled nail, the new gas);
// blue for water (the water in the glass, the melt, the vinegar) and the magnet's south pole.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, mover, ground, ball, ghost, seeded } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { air: 0, dissolve: 30, melt: 60, props: 90, react: 120 };

// a kitchen scale: a base, a pan on top (its top at y = 0.5) and a display, at x
function scale(parent, x, name = "저울") {
  part(parent, box(3.4, 0.36, 2.4, 0.06), { pal: 'dark', tone: 'mid', pos: [x, 0.18, 0], name });
  part(parent, box(3, 0.1, 2.2, 0.03), { pal: 'base', tone: 'mid', pos: [x, 0.42, 0], name: `${name} 접시` });
  part(parent, box(1.1, 0.24, 0.06, 0.02), { pal: 'board', tone: 'lo', pos: [x, 0.2, 1.22], name: "표시창" });
}
// a random point in a unit ball, from a seeded sequence
const inBall = rand => { for (;;) { const p = V(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1); if (p.lengthSq() < 1) return p; } };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const tw = (i, k) => Math.sin(2 * Math.PI * (k * now / M.RUN) + i * 1.7);   // a wobble that closes on the run

  // ---------- 8.1 a balloon filling with air particles ----------
  {
    const x0 = ST.air, cy = 3.2, rand = seeded(11);
    const st = asm('stand1', root, { title: "펌프", sub: "풍선에 공기를 밀어 넣어요" });
    ground(st, x0, 10, 4);
    part(st, cyl(0.12, cy - 1.2, 16), { pal: 'dark', tone: 'mid', pos: [x0, (cy - 1.2) / 2, 0], name: "펌프 관" });
    part(st, box(1.4, 0.5, 1, 0.05), { pal: 'dark', tone: 'mid', pos: [x0, 0.25, 0], name: "주유기" });
    const bg = asm('balloon1', root, { title: "풍선", sub: "공기가 공간을 차지해서 커져요" });
    const skin = mover(bg, ball, { pal: 'blue', tone: 'lo', name: "풍선", mat: ghost('blue', 0.22) });
    const pg = asm('air1', root, { title: "공기 입자", sub: "눈에 보이지 않을 만큼 작지만 밀고, 무게도 있어요" });
    const pts = [...Array(M.PUMPED)].map((_, i) => ({ i, at: inBall(rand).multiplyScalar(0.8), m: mover(pg, ball, { pal: 'red', tone: 'hi', name: "공기 입자" }) }));
    let R = 0;
    ups.push(c => {
      const f = M.fillB(c), shown = Math.round(M.PUMPED * f); R = 0.35 + 1.75 * Math.cbrt(f);
      skin.position.set(x0, cy - 1.2 + R, 0); skin.scale.setScalar(R);
      pts.forEach(P => { P.m.visible = P.i < shown;
        P.m.position.set(x0 + R * (P.at.x + 0.1 * tw(P.i, 3)), cy - 1.2 + R + R * (P.at.y + 0.1 * tw(P.i + 5, 2)), R * (P.at.z + 0.1 * tw(P.i + 9, 4))); P.m.scale.setScalar(0.09); });
    });
    labels.push({ cls: 'vec red', html: '', at: () => V(x0 + R + 0.6, cy - 1.2 + R, 0), text: () => `공기 ${M.BALLOON_L} L ≈ ${M.BALLOON_AIR_G} g` });
  }

  // ---------- 8.2 sugar dissolving in water, on a scale ----------
  {
    const x0 = ST.dissolve, rand = seeded(5), Rg = 1, Hg = 2.4, y0 = 0.5;
    const sc = asm('scale2', root, { title: "척도", sub: `섞기 전과 후에 ${M.SOLUTION_G} g` });
    ground(sc, x0, 10, 4); scale(sc, x0);
    const gl = asm('glass2', root, { title: "물 한 잔", sub: `물 ${M.WATER_G} g` });
    part(gl, cyl(Rg, Hg, 40), { pal: 'paper', tone: 'mid', pos: [x0, y0 + Hg / 2, 0], name: "유리", mat: ghost('paper', 0.18) });
    part(gl, cyl(Rg * 0.95, Hg * 0.8, 40), { pal: 'blue', tone: 'faint', pos: [x0, y0 + Hg * 0.4, 0], name: "물", mat: ghost('blue', 0.2) });
    const water = [...Array(M.WATER_N)].map((_, i) => ({ i, at: V((rand() * 2 - 1) * 0.75, 0.15 + rand() * 1.6, (rand() * 2 - 1) * 0.6), m: mover(gl, ball, { pal: 'blue', tone: 'mid', name: "물 입자" }) }));
    const sg = asm('sugar2', root, { title: "설탕", sub: `${M.SUGAR_G} g: 눈에 보이지 않을 만큼 작은 입자로 나뉘어요` });
    const sugar = [...Array(M.SUGAR_N)].map((_, i) => ({ i, lump: V(0.18 * ((i % 3) - 1), 0.12 + 0.16 * Math.floor(i / 9), 0.18 * (Math.floor(i / 3) % 3 - 1)), to: V((rand() * 2 - 1) * 0.75, 0.15 + rand() * 1.6, (rand() * 2 - 1) * 0.6), m: mover(sg, ball, { pal: 'red', tone: 'hi', name: "설탕 입자" }) }));
    ups.push(c => {
      const s = M.spread(c);
      water.forEach(W => { W.m.position.set(x0 + W.at.x + 0.06 * tw(W.i, 2), y0 + W.at.y + 0.06 * tw(W.i + 3, 3), W.at.z); W.m.scale.setScalar(0.08); });
      sugar.forEach(S => { const p = S.lump.clone().lerp(S.to, s); S.m.position.set(x0 + p.x + 0.05 * s * tw(S.i, 2), y0 + p.y, p.z); S.m.scale.setScalar(0.08 + 0.02 * (1 - s)); });
    });
    labels.push(mark(`${M.SOLUTION_G} g`, () => V(x0, 0.2, 1.6), 'vec red'),
      { cls: 'tick', html: '', at: () => V(x0 + 2.2, 1.8, 0), text: () => M.spread(now) > 0.5 ? "녹았지만 아직 있어요" : "설탕 덩어리" });
  }

  // ---------- 8.3 an ice cube melting on a scale ----------
  {
    const x0 = ST.melt;
    const sc = asm('scale3', root, { title: "척도", sub: `내내 ${M.ICE_G} g` });
    ground(sc, x0, 10, 4); scale(sc, x0);
    const ic = asm('ice3', root, { title: "얼음 조각", sub: "고체인 물, 녹아서 액체가 돼요" });
    const ice = mover(ic, box(1.2, 1.2, 1.2, 0.08), { pal: 'paper', tone: 'hi', name: "얼음", mat: ghost('paper', 0.7) });
    const wg = asm('melt3', root, { title: "녹은 물", sub: "같은 물이 이제 액체가 되었어요" });
    const pud = mover(wg, cyl(1, 0.06, 40), { pal: 'blue', tone: 'mid', name: "녹은 물" });
    ups.push(c => {
      const m = M.melt(c), k = Math.cbrt(Math.max(1 - m, 0.001));
      ice.scale.setScalar(k); ice.position.set(x0, 0.47 + 0.6 * k + 0.06 * m, 0); ice.visible = m < 0.995;
      pud.scale.set(0.3 + 0.95 * m, 1, 0.3 + 0.65 * m); pud.position.set(x0, 0.5, 0); pud.visible = m > 0.01;
    });
    labels.push(mark(`${M.ICE_G} g`, () => V(x0, 0.2, 1.6), 'vec red'),
      { cls: 'tick', html: '', at: () => V(x0 + 2.2, 1.6, 0), text: () => M.melt(now) > 0.5 ? 'liquid' : 'solid' });
  }

  // ---------- 8.4 a magnet sweeping over a row of materials ----------
  {
    const x0 = ST.props, gap = 1.8, n = M.OBJECTS.length, xs = M.OBJECTS.map((_, i) => x0 + (i - (n - 1) / 2) * gap);
    const tb = asm('table4', root, { title: "표", sub: "한 줄로 놓인 여섯 개의 물체" });
    ground(tb, x0, 13, 3, { name: "탁자" });
    const things = {};
    const make = (key, i, title, sub, build) => { const g = asm(key, root, { title, sub }); things[key] = build(g, xs[i]); };
    make('nail4', 0, "강철 못", "반짝이고, 전기가 통하고, 자석에 끌려요", (g, x) => mover(g, cyl(0.06, 1.1, 12), { pal: 'red', tone: 'hi', name: "강철 못" }));
    make('coin4', 1, "구리 동전", "반짝이고, 전기가 통하고, 자석에 끌리지 않아요", (g, x) => part(g, cyl(0.35, 0.08, 32), { pal: 'dark', tone: 'mid', pos: [x, 0.04, 0], name: "구리 동전" }));
    make('foil4', 2, "알루미늄 포일", "반짝이고, 전기가 통하고, 자석에 끌리지 않아요", (g, x) => part(g, box(0.9, 0.03, 0.7, 0.01), { pal: 'paper', tone: 'hi', pos: [x, 0.02, 0], name: "알루미늄 포일" }));
    make('marble4', 3, "유리 구슬", "반짝이지만 전기가 통하지 않아요", (g, x) => { const m = part(g, ball, { pal: 'blue', tone: 'mid', pos: [x, 0.3, 0], name: "유리 구슬", mat: ghost('blue', 0.5) }); m.scale.setScalar(0.3); return m; });
    make('spoon4', 4, "플라스틱 숟가락", "반짝이지 않고, 자석에 끌리지 않고, 전기가 통하지 않아요", (g, x) => { part(g, box(0.16, 0.06, 1, 0.02), { pal: 'paper', tone: 'mid', pos: [x, 0.04, 0.2], name: "플라스틱 숟가락" }); const b = part(g, ball, { pal: 'paper', tone: 'mid', pos: [x, 0.08, -0.45], name: "플라스틱 숟가락" }); b.scale.set(0.3, 0.08, 0.34); return b; });
    make('salt4', 5, "솔트", "물에 녹는 하얀 알갱이", (g, x) => { for (let k = 0; k < 7; k++) part(g, box(0.14, 0.14, 0.14, 0.01), { pal: 'paper', tone: 'mid', pos: [x + 0.2 * Math.cos(k * 2.4) * (k > 0), 0.07 + 0.12 * (k === 0), 0.2 * Math.sin(k * 2.4) * (k > 0)], name: "소금 알갱이" }); });
    const mg = asm('magnet4', root, { title: "자석", sub: "철과 강철은 끌어당기지만 대부분의 다른 물질은 끌어당기지 않아요" });
    const mag = new THREE.Group(); mg.add(mag);
    part(mag, box(0.6, 0.5, 0.6, 0.03), { pal: 'red', tone: 'hi', pos: [0, 0.25, 0], name: "N극" });
    part(mag, box(0.6, 0.5, 0.6, 0.03), { pal: 'blue', tone: 'mid', pos: [0, 0.75, 0], name: "S극" });
    const H = 2.2, span = xs[n - 1] - xs[0] + 1.6;
    let lift = 0;
    ups.push(c => {
      const t = M.magnetX(c), mx = x0 + t * span / 2;
      mag.position.set(mx, H, 0);
      const near = Math.max(0, 1 - Math.abs(mx - xs[0]) / 0.9); lift = near;
      things.nail4.position.set(xs[0], 0.06 + (H - 0.7) * Math.min(1, near * 1.6), 0);
      things.nail4.rotation.set(0, 0, Math.PI / 2 * (1 - Math.min(1, near * 1.6)));
    });
    M.OBJECTS.forEach((o, i) => labels.push(mark(o[1], () => V(xs[i], -0.35, 1.3), 'tick')));
    labels.push({ cls: 'vec red', html: 'pulled', at: () => lift > 0.4 ? V(xs[0] - 0.9, 1.6, 0) : null });
  }

  // ---------- 8.5 baking soda and vinegar in a sealed bag, on a scale ----------
  {
    const x0 = ST.react, rand = seeded(9), y0 = 0.5;
    const sc = asm('scale5', root, { title: "척도", sub: `전과 후에 ${M.BAG_G} g` });
    ground(sc, x0, 10, 4); scale(sc, x0);
    const bg = asm('bag5', root, { title: "밀폐 봉지", sub: "아무것도 들어오거나 나가지 않아요" });
    const bag = mover(bg, box(2.4, 1, 1.6, 0.3), { pal: 'paper', tone: 'mid', name: "밀폐된 봉지", mat: ghost('paper', 0.25) });
    const vg = asm('vinegar5', root, { title: "식초", sub: `${M.BAG.vinegar} g, 액체` });
    part(vg, box(2.1, 0.25, 1.3, 0.1), { pal: 'blue', tone: 'lo', pos: [x0, y0 + 0.16, 0], name: "식초", mat: ghost('blue', 0.45) });
    const sg = asm('soda5', root, { title: "베이킹 소다", sub: `${M.BAG.soda} g, 하얀 가루` });
    const pile = mover(sg, new THREE.ConeGeometry(0.4, 0.4, 24), { pal: 'paper', tone: 'mid', name: "베이킹 소다" });
    const gg = asm('gas5', root, { title: "새로운 기체", sub: "이산화 탄소: 전에는 없던 물질" });
    const bub = [...Array(M.BUBBLES)].map((_, i) => ({ i, x: (rand() * 2 - 1) * 0.9, z: (rand() * 2 - 1) * 0.5, m: mover(gg, ball, { pal: 'red', tone: 'hi', name: "기체 기포" }) }));
    let top = 0;
    ups.push(c => {
      const f = M.fizz(c), h = 1 + 1.3 * f; top = y0 + h;
      bag.scale.set(1, h, 1 + 0.25 * f); bag.position.set(x0, y0 + h / 2, 0);
      pile.position.set(x0 - 0.5, y0 + 0.3, 0); pile.scale.setScalar(Math.max(1 - f, 0.001)); pile.visible = f < 0.99;
      bub.forEach(B => { const t = M.frac(B.i / M.BUBBLES + 3 * now / M.RUN); B.m.visible = f > 0.05; B.m.position.set(x0 + B.x, y0 + 0.3 + t * (h - 0.5), B.z); B.m.scale.setScalar(0.09 * Math.min(1, f * 3)); });
    });
    labels.push(mark(`${M.BAG_G} g`, () => V(x0, 0.2, 1.6), 'vec red'),
      { cls: 'tick', html: '', at: () => V(x0 + 1.9, top, 0), text: () => M.fizz(now) > 0.3 ? "기체가 봉지를 부풀려요" : "아직 섞이지 않았어요" });
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
