// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: van
// Helmont's willow growing in its pot, a food chain from the Sun to a fox, a food web on a board, and the loop that
// carries matter from plants to animals to decomposers to the soil and back.
// Colour code: red for what is passed along (carbon dioxide taken from the air, the Sun's energy, the matter moving
// through the web and around the loop); blue for water (rain soaking up into the willow) and the soil's weight.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { V, mark, mover, ground, ball, ring, seeded, bar, setBar, ends } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { willow: 0, chain: 30, web: 60, cycle: 92 };

// a living thing as a few paper solids, standing on y = 0 of its group, s its size
function critter(parent, kind, pos, { s = 1, pal = 'paper', name } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, p, sc, o = {}) => { const m = part(g, geo, { pal, tone: 'mid', pos: p, name: name ?? kind, ...o }); if (sc) m.scale.set(...sc); return m; };
  const cone = (r, h) => new THREE.ConeGeometry(r, h, 16);
  if (kind === 'grass') for (let i = 0; i < 7; i++) P(cone(0.08, 0.9 + 0.3 * (i % 3)), [-0.45 + 0.15 * i, 0.5, 0.1 * (i % 2)], null, { rot: [0, 0, (i - 3) * 0.08] });
  if (kind === 'oak') { P(cyl(0.18, 1.6, 16), [0, 0.8, 0]); P(ball, [0, 2.0, 0], [0.9, 0.75, 0.9]); }
  if (kind === 'rabbit') { P(ball, [0, 0.4, 0], [0.5, 0.4, 0.35]); P(ball, [0.45, 0.72, 0], [0.24, 0.22, 0.22]); for (const z of [-0.08, 0.08]) P(box(0.07, 0.36, 0.05, 0.02), [0.38, 1.0, z], null, { rot: [z * 3, 0, 0.35] }); }
  if (kind === 'fox') { P(ball, [0, 0.55, 0], [0.75, 0.32, 0.28]); P(ball, [0.75, 0.75, 0], [0.24, 0.22, 0.22]); P(cone(0.12, 0.35), [1.05, 0.72, 0], null, { rot: [0, 0, -Math.PI / 2] }); P(ball, [-0.85, 0.6, 0], [0.4, 0.13, 0.13]);
    for (const x of [-0.4, 0.4]) P(cyl(0.05, 0.4, 8), [x, 0.2, 0]); }
  if (kind === 'mouse') { P(ball, [0, 0.22, 0], [0.32, 0.2, 0.2]); P(ball, [0.3, 0.3, 0], [0.12, 0.12, 0.12]); P(ball, [0.28, 0.44, 0], [0.08, 0.08, 0.03]); }
  if (kind === 'grasshopper') { P(new THREE.CapsuleGeometry(0.1, 0.5, 4, 8), [0, 0.25, 0], null, { rot: [0, 0, Math.PI / 2] }); for (const z of [-0.1, 0.1]) P(cyl(0.025, 0.45, 6), [-0.1, 0.25, z], null, { rot: [0, 0, 0.9] }); }
  if (kind === 'snake') { const pts = []; for (let i = 0; i <= 16; i++) pts.push(V(-0.8 + 0.1 * i, 0.1, 0.18 * Math.sin(i * 0.8))); part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.08, 8), { pal, tone: 'mid', name: name ?? 'snake' }); P(ball, [0.85, 0.12, 0.18 * Math.sin(12.8)], [0.13, 0.1, 0.11]); }
  if (kind === 'owl') { P(ball, [0, 0.5, 0], [0.32, 0.45, 0.3]); P(ball, [0, 1.05, 0], [0.26, 0.24, 0.24]); for (const x of [-0.14, 0.14]) P(cone(0.06, 0.2), [x, 1.3, 0]); }
  if (kind === 'mushroom') { P(cyl(0.08, 0.35, 12), [0, 0.17, 0]); P(new THREE.SphereGeometry(0.28, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), [0, 0.32, 0]); }
  if (kind === 'leaves') for (let i = 0; i < 6; i++) P(box(0.4, 0.03, 0.22, 0.01), [0.3 * Math.cos(i * 2.2), 0.02 + 0.02 * i, 0.3 * Math.sin(i * 2.2)], null, { rot: [0, i, 0] });
  if (kind === 'sun') P(ball, [0, 0, 0], [0.9, 0.9, 0.9]);
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 9.1 van Helmont's willow: 5 lb to 169 lb, while the soil barely changed ----------
  {
    const x0 = ST.willow, rand = seeded(4);
    const pt = asm('pot1', root, { title: "装土壤的花盆", sub: `${M.WILLOW.soil} lb 干燥的土壤` });
    ground(pt, x0, 14, 4);
    part(pt, cyl(1.5, 1.4, 40, 1.2), { pal: 'dark', tone: 'mid', pos: [x0 - 2, 0.7, 0], name: "锅" });
    part(pt, cyl(1.45, 0.1, 40), { pal: 'base', tone: 'mid', pos: [x0 - 2, 1.36, 0], name: "土壤" });
    const tr = asm('tree1', root, { title: "柳树", sub: `种下时 ${M.WILLOW.start} lb，${M.WILLOW.years} 年后约 ${M.WILLOW.end} lb` });
    const tree = new THREE.Group(); tree.position.set(x0 - 2, 1.4, 0); tr.add(tree);
    part(tree, cyl(0.12, 1, 12, 0.2), { pal: 'paper', tone: 'mid', pos: [0, 0.5, 0], name: "树干" });
    for (let i = 0; i < 6; i++) { const m = part(tree, ball, { pal: 'paper', tone: 'lo', pos: [0.5 * Math.cos(i), 1.3 + 0.25 * (i % 2), 0.5 * Math.sin(i)], name: "树叶" }); m.scale.setScalar(0.5); }
    const ag = asm('air1', root, { title: "空气中的二氧化碳", sub: "叶子把它吸收进去：树的大部分都是由它构成的" });
    const gas = [...Array(8)].map((_, i) => ({ i, a: rand() * 6.28, m: mover(ag, ball, { pal: 'red', tone: 'hi', name: "二氧化碳" }) }));
    const wg = asm('water1', root, { title: "水", sub: "雨水渗入土壤，根把它吸上来" });
    const drops = [...Array(5)].map((_, i) => ({ i, m: mover(wg, ball, { pal: 'blue', tone: 'hi', name: "水" }) }));
    const bg = asm('bars1', root, { title: "称重", sub: "树增加了很多；土壤几乎没有变化" });
    const tb = bar(bg, x0 + 2.2, { pal: 'red', name: "树的重量" }), sb = bar(bg, x0 + 3.6, { pal: 'blue', name: "土壤的重量" });
    const k = 4 / M.WILLOW.soil;                                    // bar height per pound
    let h = 0;
    ups.push(c => {
      const gr = M.grow(c), sc = 0.35 + 1.65 * gr; h = sc;
      tree.scale.setScalar(sc);
      const w = M.WILLOW.start + M.GAIN * gr;
      setBar(tb, w * k); setBar(sb, (M.WILLOW.soil - M.WILLOW.lostOz / M.OZ_PER_LB * gr) * k);
      gas.forEach(G => { const t = M.frac(G.i / 8 + 2 * c / M.RUN), r = 3 * (1 - t) + 0.4; G.m.position.set(x0 - 2 + r * Math.cos(G.a), 1.4 + (1.3 + 0.2 * (G.i % 2)) * sc + 0.8 * (1 - t), r * Math.sin(G.a)); G.m.scale.setScalar(0.1 * ends(t, 0.15)); });
      drops.forEach(D => { const t = M.frac(D.i / 5 + 3 * c / M.RUN); D.m.position.set(x0 - 2 + 0.05 * Math.sin(D.i), 1.0 + t * (1.2 * sc + 0.4), 0.3); D.m.scale.setScalar(0.08 * ends(t, 0.2)); });
    });
    labels.push({ cls: 'vec red', html: '', at: () => V(x0 + 2.2, 0.4 + (M.WILLOW.start + M.GAIN * M.grow(now)) * k, 0.5), text: () => M.grow(now) < 0.02 ? `树 ${M.WILLOW.start} lb` : M.grow(now) > 0.98 ? `树约 ${M.WILLOW.end} lb` : "正在生长的树" },
      mark(`土壤 ${M.WILLOW.soil} lb`, () => V(x0 + 3.6, 4.5, 0.5), "vec blue"),
      { cls: 'tick', html: '', at: () => V(x0 - 2, -0.4, 2), text: () => `year ${M.year(now)}` });
  }

  // ---------- 9.2 a food chain: the Sun's energy passed from grass to rabbit to fox ----------
  {
    const x0 = ST.chain, xs = [x0 - 6, x0 - 2, x0 + 1.5, x0 + 5.2];
    const gd = asm('ground2', root, { title: "一片草地", sub: "食物链上演的地方" });
    ground(gd, x0 + 0.5, 14, 4);
    const su = asm('sun2', root, { title: "太阳", sub: "这一切中能量的来源" });
    critter(su, 'sun', [xs[0], 4.2, 0], { name: "太阳" });
    const gr = asm('grass2', root, { title: "草", sub: "捕获阳光，并把能量储存在自己制造的食物里" });
    critter(gr, 'grass', [xs[1], 0, 0], { s: 1.3, name: "草" });
    const rb = asm('rabbit2', root, { title: "一只兔子", sub: "吃草来获得能量" });
    critter(rb, 'rabbit', [xs[2], 0, 0], { s: 1.3, name: "兔子" });
    const fx = asm('fox2', root, { title: "一只狐狸", sub: "吃兔子来获得能量" });
    critter(fx, 'fox', [xs[3], 0, 0], { s: 1.3, name: "狐" });
    const ag = asm('arrows2', root, { title: "箭头", sub: "每个箭头都从食物指向吃它的生物" });
    const ends3 = [V(xs[0] + 0.8, 3.6, 0), V(xs[1], 1.6, 0), V(xs[2], 1.7, 0), V(xs[3], 1.5, 0)];
    for (let i = 0; i < 3; i++) { const a = ends3[i].clone(), b = ends3[i + 1].clone(), d = b.clone().sub(a); setArrow(arrow(ag, 'dark', { r: 0.03, head: 0.22, headR: 0.09, name: "传递出去的能量" }), a.addScaledVector(d, 0.12), d.multiplyScalar(0.72)); }
    const eg = asm('energy2', root, { title: "能量", sub: "每一步只传下去一点点；大部分都被生命活动用掉了" });
    const dot = mover(eg, ball, { pal: 'red', tone: 'hi', name: "能量" });
    ups.push(c => { const a = M.along(c), i = Math.min(2, Math.floor(a)), t = a - i;
      dot.position.copy(ends3[i]).lerp(ends3[i + 1], t); dot.position.y += 0.6 * Math.sin(Math.PI * t);
      dot.scale.setScalar(0.32 * Math.pow(0.55, i + t) * ends(M.U(c), 0.04) + 0.001); });
    for (let i = 0; i < 3; i++) labels.push(mark(`${M.ENERGY[i]} units`, () => V(xs[i + 1], -0.4, 1.6), 'tick'));
    labels.push(mark("太阳", () => V(xs[0], 5.4, 0), 'board'));
  }

  // ---------- 9.3 a food web on a board ----------
  {
    const x0 = ST.web, W = 14, H = 9;
    const bd = asm('board3', root, { title: "一张食物网", sub: "每个箭头都从食物指向吃它的生物" });
    part(bd, box(W, H, 0.2, 0.05), { pal: 'board', tone: 'faint', pos: [x0, H / 2 - 0.5, -0.4], name: "看板" });
    const at = { grass: [-3.5, 0.3], oak: [3.5, 0.3], grasshopper: [-5, 3], rabbit: [-1.5, 3.2], mouse: [2.2, 3.2], snake: [5, 5.4], owl: [0.5, 6.6], fox: [-4, 6.4] };
    const keyOf = n => `${n}3`;
    for (const [n, [x, y]] of Object.entries(at)) {
      const g = asm(keyOf(n), root, { title: n[0].toUpperCase() + n.slice(1), sub: M.NODES[n] === 'producer' ? "生产者：自己制造食物" : `吃 ${M.foodOf(n).join(', ')}` });
      critter(g, n, [x0 + x, y, 0], { s: n === 'oak' ? 0.8 : 1, pal: M.NODES[n] === 'producer' ? 'base' : 'paper', name: n });
      labels.push(mark(n, () => V(x0 + x, y - 0.35, 0.6), 'tick'));
    }
    const mid = n => V(x0 + at[n][0], at[n][1] + (n === 'oak' ? 1.2 : 0.45), 0);
    const ag = asm('links3', root, { title: "谁吃谁", sub: `${M.EATS.length} 条连线` });
    M.EATS.forEach(([f, e]) => { const a = mid(f), d = mid(e).sub(a), A = arrow(ag, 'dark', { r: 0.025, head: 0.2, headR: 0.08, name: `${f}至${e}` });
      setArrow(A, a.clone().addScaledVector(d, 0.2), d.clone().multiplyScalar(0.6)); });
    const mg = asm('matter3', root, { title: "物质和能量在流动", sub: M.PATH3.join(' → ') });
    const dot = mover(mg, ball, { pal: 'red', tone: 'hi', name: "食物" });
    ups.push(c => { const a = M.step3(c), i = Math.min(M.PATH3.length - 2, Math.floor(a)), t = a - i;
      dot.position.copy(mid(M.PATH3[i])).lerp(mid(M.PATH3[i + 1]), t); dot.position.z = 0.4; dot.scale.setScalar(0.2 * ends(M.U(c), 0.04) + 0.001); });
  }

  // ---------- 9.4 the cycle of matter: plant, animal, leftovers, decomposers, soil, plant ----------
  {
    const x0 = ST.cycle, R = 4.2, n = M.CYCLE.length;
    const gd = asm('ground4', root, { title: "林地地面", sub: "循环闭合的地方" });
    ground(gd, x0, 13, 12);
    const ang = i => Math.PI / 2 - i / n * 2 * Math.PI, P = i => V(x0 + R * Math.cos(ang(i)), 0, -R * Math.sin(ang(i)));
    const kinds = ['oak', 'rabbit', 'leaves', 'mushroom', null];
    const keys = ['plant4', 'animal4', 'waste4', 'decomp4', 'soil4'];
    const subs = ["从土壤中吸收水、空气和矿物质", "吃植物：植物的物质变成它的身体", "落叶、粪便和死去的身体",
      "蚯蚓、真菌和细菌把剩下的东西分解", "矿物质还回土壤，又可以供植物使用"];
    M.CYCLE.forEach((name, i) => { const g = asm(keys[i], root, { title: name[0].toUpperCase() + name.slice(1), sub: subs[i] }); const p = P(i);
      if (kinds[i]) critter(g, kinds[i], [p.x, 0, p.z], { s: kinds[i] === 'oak' ? 0.9 : kinds[i] === 'mushroom' ? 2.2 : 1.2, name });
      else part(g, box(1.6, 0.3, 1.2, 0.05), { pal: 'dark', tone: 'mid', pos: [p.x, 0.15, p.z], name: "土壤" });
      labels.push(mark(name, () => p.clone().add(V(0, -0.3, 1.1)), 'tick')); });
    const lp = asm('loop4', root, { title: "循环往复", sub: "同样的物质一圈又一圈地循环" });
    ring(lp, V(x0, 0.06, 0), R, { pal: 'dark', tone: 'lo', name: "物质的路径" });
    const mg = asm('matter4', root, { title: "物质", sub: "在循环中被带着走：没有什么被浪费" });
    const dot = mover(mg, ball, { pal: 'red', tone: 'hi', name: "物质" });
    ups.push(c => { const a = ang(M.around(c) * n); dot.position.set(x0 + R * Math.cos(a), 0.5, -R * Math.sin(a)); dot.scale.setScalar(0.22); });
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
