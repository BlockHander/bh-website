// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: the thing being looked at (the current object on the ruler, the summed image, emitted light, the
// pellet just spun down) red; the second quantity (each point's own image, the exciting light, the electron beam) blue.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, region } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, mark, card, ball, grow, glass, capsule, slab, rod, setRod, swarm, prng, moving } from '../cyto.js';
import * as M from './model.js';

export const ST = { scale: 0, res: 22, fluor: 44, em: 66, spin: 88 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.1: a log ruler from 1 nm to 1 mm, with a cell's parts and some cells along it ----------
  {
    const X = ST.scale, U = 1.7, x0 = X - 5.1, xOf = m => x0 + (Math.log10(m) - M.SCALE.lo) * U, y = -0.6;
    card(root, [X, 0], [12.4, 7]);
    const gr = asm('ruler', root, { title: "直尺", sub: "每一格是前一格的十倍" });
    part(gr, box(10.2 + 0.2, 0.08, 0.08, 0.02), { pal: 'ink', tone: 'mid', name: "對數尺度", pos: [X, y, 0] });
    const seg = [];
    for (let d = M.SCALE.lo; d <= M.SCALE.hi; d++) {
      seg.push(xOf(10 ** d), y - 0.25, 0, xOf(10 ** d), y + 0.25, 0);
      for (let k = 2; k < 10 && d < M.SCALE.hi; k++) seg.push(xOf(k * 10 ** d), y - 0.1, 0, xOf(k * 10 ** d), y + 0.1, 0);
      labels.push(mark(M.fmtSize(10 ** d), () => V(xOf(10 ** d), y - 0.55, 0), 'tick'));
    }
    lines(gr, seg, COLOR.mid);
    const gt = asm('things', root, { title: "細胞及其組成部分", sub: "依大小排列，從細胞膜到卵細胞" });
    const shapes = M.THINGS.map((t, i) => {
      const x = xOf(t.size), r = 0.12 + 0.055 * (Math.log10(t.size) - M.SCALE.lo), at = [x, y + 0.45 + r, 0];
      let m;
      if (i === 0) m = slab(gt, 'dark', [0.12, 0.5, 0.5], at, "細胞膜（側視）");
      else if (i === 3) m = capsule(gt, 'red', r * 0.55, r * 0.9, "粒線體");
      else if (i === 4) m = capsule(gt, 'paper', r * 0.5, r * 1.2, "大腸桿菌");
      else if (i === 5) { m = part(gt, cyl(r, r * 0.35, 40), { pal: 'paper', tone: 'mid', name: "紅血球" }); m.rotation.x = Math.PI / 2.6; }
      else m = part(gt, new THREE.SphereGeometry(r, 28, 18), { pal: 'paper', tone: 'mid', name: t.name.replace(/<[^>]+>/g, '') });
      m.position.set(...at); m.userData.home = m.position.clone();
      labels.push(mark(t.name, () => V(x, i % 2 ? y + 2.25 + r : y + 1.25 + 2 * r, 0), 'tick'));
      return { m, x, r };
    });
    // what each instrument can separate: a bar from its limit up to the top of the ruler
    const gl = asm('limits', root, { title: "各儀器的解析範圍", sub: "肉眼 0.1 mm，光學 0.2 µm，電子 0.2 nm" });
    M.LIMITS.forEach(([name, m], k) => {
      const a = Math.max(xOf(m), x0 - 0.1), yy = y - 1.2 - 0.45 * k;
      setRod(rod(gl, { r: 0.05, pal: k === 1 ? 'blue' : 'dark', tone: 'mid', name: `${name}：可分辨到 ${M.fmtSize(m)}` }), V(a, yy, 0), V(xOf(1e-3), yy, 0));
      labels.push(mark(name, () => V(xOf(1e-3) - 0.9, yy + 0.24, 0), 'tick'));
    });
    const ptr = arrow(gt, 'red', { name: "觀察的對象" });
    labels.push({ ...mark('', () => V(X, 3, 0), 'board'), text: () => { const t = M.THINGS[cur]; return `${t.name}: ${M.fmtSize(t.size)}`; } });
    let cur = 0;
    ups.push(st => {
      cur = M.thingAt(st.c);
      const u = (M.phase(st.c, M.SCALE.run) * M.THINGS.length) % 1, s = shapes[cur];
      setArrow(ptr, V(s.x, s.m.position.y + s.r + 1.1, 0), V(0, -0.75 + 0.1 * Math.sin(TAU * u), 0));
      shapes.forEach((q, k) => q.m.scale.setScalar(k === cur ? 1 + 0.25 * M.ends(u, 0.2) : 1));
    });
  }

  // ---------- 1.2 two points' images, blurred into Airy patterns, closing in and out past the Rayleigh limit ----------
  {
    const X = ST.res;
    card(root, [X, 0], [10.6, 6.6]);
    const B = graphBoard(root, { at: [X, -2.3, 0], x: [-2.6, 2.6], y: [0, 2.1], unit: [1.75, 1.9], grid: [0.5, 0.5], ticks: [1, 1] });
    const ga = asm('airyA', root, { title: "每個點的影像", sub: "艾里斑：一個明亮的圓盤和淡淡的環" });
    const gs = asm('airySum', root, { title: "眼睛看到的", sub: "兩個影像相加" });
    const a = liveCurve(B, ga, { pal: 'blue', name: "點 A 的影像", r: 0.025 }), b = liveCurve(B, ga, { pal: 'blue', name: "點 B 的影像", r: 0.025 });
    const sum = liveCurve(B, gs, { pal: 'red', name: "相加後的影像", r: 0.04 });
    const pa = dot(ga, { pal: 'ink', r: 0.1, name: "A 點" }), pb = dot(ga, { pal: 'ink', r: 0.1, name: "點 B" });
    moving(pa); moving(pb);
    labels.push(...B.tickLabels({ xName: "位置（瑞利距離）", yName: 'brightness' }),
      { ...mark('', () => V(X, 2.9, 0), 'board'), text: () => sep >= 1 ? "可分辨：兩個峰" : "不可分辨：一團模糊" });
    let sep = 1;
    ups.push(st => {
      sep = M.sepAt(st.c);
      a.set(x => M.airy(x + sep / 2), -2.6, 2.6); b.set(x => M.airy(x - sep / 2), -2.6, 2.6);
      sum.set(x => M.airy(x + sep / 2) + M.airy(x - sep / 2), -2.6, 2.6);
      putAt(B, pa, -sep / 2, 0, 0.1); putAt(B, pb, sep / 2, 0, 0.1);
    });
  }

  // ---------- 1.3 fluorescence: GFP's spectra, the filter cube's bands, and a photon in and a photon out ----------
  {
    const X = ST.fluor, x0 = 420, x1 = 600;
    card(root, [X, 0], [10.8, 7]);
    const B = graphBoard(root, { at: [X - 4.6 - x0 * 0.05, -2.6, 0], x: [x0, x1], y: [0, 1.15], unit: [0.05, 3], grid: [20, 0.25], ticks: [40, 0.5] });
    const ge = asm('excite', root, { title: "激發", sub: "各種顏色被吸收的程度；峰值 488 nm" });
    const gm = asm('emit', root, { title: "發射", sub: "放回的顏色；峰值 507 nm" });
    const gf = asm('filters', root, { title: "濾光片組", sub: "讓 470–495 nm 進入，510–550 nm 出來" });
    curve(B, ge, M.exc, x0, x1, { pal: 'blue', name: "激發光譜" });
    curve(B, gm, M.emi, x0, x1, { pal: 'red', name: "發射光譜" });
    region(B, gf, { pal: 'blue', opacity: 0.16, name: "激發濾光片" }).set(() => 0, () => 1.15, ...M.FILTER.ex);
    region(B, gf, { pal: 'red', opacity: 0.16, name: "發射濾光片" }).set(() => 0, () => 1.15, ...M.FILTER.em);
    // a GFP barrel above the graph: a blue photon falls in, a red one leaves
    const gg = asm('gfp', root, { title: "綠色螢光蛋白", sub: "一個由 11 條股組成、圍繞發色團的桶" });
    const G = V(X + 2.6, 2.3, 0);
    part(gg, cyl(0.55, 1.1, 22), { pal: 'paper', tone: 'mid', name: "GFP β 桶", pos: G.toArray(), mat: glass('paper', 0.45) });
    part(gg, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'ink', tone: 'hi', name: "發色團", pos: G.toArray() });
    const pin = ball(ge, 'blue', 0.13, "被吸收的光子（488 nm）", 'hi'), pout = ball(gm, 'red', 0.13, "被發射的光子（507 nm）", 'hi');
    labels.push(...B.tickLabels({ xName: "波長（nm）", yName: 'relative' }),
      mark('488', () => B.P(M.FLUOR.ex, 1.07), 'tick'), mark('507', () => B.P(M.FLUOR.em + 8, 1.07), 'tick'), mark('GFP', () => G.clone().add(V(0, 0.95, 0))));
    ups.push(st => {
      const u = M.phase(st.c, M.FLUOR.run);
      pin.position.lerpVectors(V(G.x - 3.4, G.y + 0.4, 0), G, M.smooth(0.05, 0.4, u)); grow(pin, 1 - M.smooth(0.38, 0.42, u));
      pout.position.lerpVectors(G, V(G.x + 2.2, G.y - 0.6, 0), M.smooth(0.55, 0.9, u)); grow(pout, M.smooth(0.53, 0.56, u) * (1 - M.smooth(0.92, 0.97, u)));
    });
  }

  // ---------- 1.4 a transmission electron microscope: gun, magnetic lenses, specimen, screen; the beam in flight ----------
  {
    const X = ST.em, top = 3, bot = -3, lens = [1.7, 0.1, -1.2, -2];   // condenser, specimen, objective, projector heights
    card(root, [X, 0], [8, 7.4]);
    const gg = asm('gun', root, { title: "電子槍", sub: "100 kV：每個電子的波長為 3.7 pm" });
    slab(gg, 'ink', [1.2, 0.5, 0.8], [X, top, 0], "電子槍（陰極與陽極）");
    part(gg, cyl(0.42, 6.2, 24), { pal: 'paper', tone: 'faint', name: "鏡柱，處於真空中", pos: [X, -0.1, 0], mat: glass('paper', 0.18) });
    const gl = asm('lenses', root, { title: "磁透鏡", sub: "使電子偏折的線圈，如同玻璃使光偏折" });
    [[lens[0], "聚光鏡"], [lens[2], "物鏡"], [lens[3], "投影鏡"]].forEach(([y, n]) => part(gl, new THREE.TorusGeometry(0.62, 0.16, 12, 40).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: n, pos: [X, y, 0] }));
    const gs = asm('specimen', root, { title: "標本", sub: "厚約 50–100 nm 的切片，以重金屬染色" });
    slab(gs, 'red', [0.9, 0.05, 0.9], [X, lens[1], 0], "載網上的薄切片");
    const gc = asm('screen', root, { title: "螢光幕或相機", sub: "放大影像形成的地方" });
    slab(gc, 'base', [2.2, 0.12, 1.4], [X, bot - 0.5, 0], "偵測器");
    const gb = asm('beam', root, { title: "橫樑", sub: "電子，被每個透鏡聚焦並散開" });
    const n = M.EM.n, rand = prng(5), e = swarm(gb, new THREE.SphereGeometry(0.05, 8, 6), n * 3, { pal: 'blue', tone: 'hi', name: "電子", o: [X, 0, 0] });
    const lanes = Array.from({ length: n * 3 }, () => ({ a: rand() * TAU, r: rand(), off: rand() }));
    // the beam's half-width at height y: narrow at the gun, focused on the specimen, spread wide below the projector
    const width = y => y > lens[0] ? 0.08 + 0.12 * (top - y) / (top - lens[0]) : y > lens[1] ? 0.2 * (y - lens[1]) / (lens[0] - lens[1]) + 0.03 : y > lens[3] ? 0.03 + 0.12 * (lens[1] - y) / (lens[1] - lens[3]) : 0.15 + 0.6 * (lens[3] - y) / (lens[3] - bot);
    labels.push(mark("電子槍", () => V(X + 1.7, top, 0)), mark('condenser', () => V(X + 1.6, lens[0], 0), 'tick'), mark('specimen', () => V(X + 1.6, lens[1], 0)),
      mark('objective', () => V(X + 1.6, lens[2], 0), 'tick'), mark('projector', () => V(X + 1.6, lens[3], 0), 'tick'), mark('image', () => V(X + 1.9, bot - 0.5, 0)));
    ups.push(st => {
      const t = st.c / M.EM.run;
      e.begin();
      for (const l of lanes) { const y = top - 0.3 - (((t + l.off) % 1 + 1) % 1) * (top - bot - 0.2), w = width(y) * l.r; e.put(X + w * Math.cos(l.a), y, w * Math.sin(l.a)); }
      e.end();
    });
  }

  // ---------- 1.5 differential centrifugation: a rotor spinning, and four tubes, each spun harder than the last ----------
  {
    const X = ST.spin, R = V(X - 2.4, 0.2, 0);
    card(root, [X, 0], [11, 7]);
    const gr = asm('rotor', root, { title: "轉子", sub: "r = 10 cm、10,000 rpm：11,180 × g" });
    const rot = new THREE.Group(); rot.position.copy(R); gr.add(rot);
    part(rot, cyl(0.45, 0.4, 32).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "轉子中心" });
    for (let k = 0; k < 4; k++) {
      const a = TAU * k / 4, arm = new THREE.Group(); arm.rotation.z = a; rot.add(arm);
      part(arm, box(1.9, 0.18, 0.18), { pal: 'dark', tone: 'mid', name: "轉子臂", pos: [1.1, 0, 0] });
      part(arm, new THREE.CapsuleGeometry(0.2, 0.7, 6, 16).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "試管（被甩向外側）", pos: [2.3, 0, 0], mat: glass('paper', 0.55) });
      part(arm, new THREE.SphereGeometry(0.14, 12, 8), { pal: 'red', tone: 'hi', name: "沉澱物，在試管的外側末端", pos: [2.62, 0, 0] });
    }
    moving(rot);
    const gt = asm('tubes', root, { title: "四次離心", sub: "1,000 g、20,000 g、80,000 g、150,000 g" });
    const tubes = M.STEPS.map((s, k) => {
      const x = X + 1.6 + k * 1.05, g = new THREE.Group(); g.position.set(x, -0.2, 0); gt.add(g);
      part(g, new THREE.CapsuleGeometry(0.28, 1.8, 6, 18), { pal: 'paper', tone: 'mid', name: `試管 ${k + 1}`, mat: glass('paper', 0.4) });
      const fluid = part(g, cyl(0.25, 1, 24), { pal: 'blue', tone: 'lo', name: "上清液，倒入下一支試管", mat: glass('blue', 0.25) });
      const pel = ball(g, 'red', 0.2 - 0.03 * k, `Pellet: ${s.pellet}`, 'hi'); pel.scale.y = 0.5; pel.position.set(0, -1.05, 0);
      labels.push(mark(`${(s.g / 1000).toLocaleString('en-US')}k g`, () => V(x, -2.1, 0), 'tick'), mark(s.time, () => V(x, -2.5, 0), 'tick'));
      return { fluid, pel };
    });
    labels.push(mark('rotor', () => R.clone().add(V(0, 3, 0))), { ...mark('', () => V(X + 2.2, 2.6, 0), 'board'), text: () => `第 ${k1 + 1} 次離心：${M.STEPS[k1].pellet}` });
    let k1 = 0;
    ups.push(st => {
      const u = M.phase(st.c, M.SPIN.run); k1 = M.stepAt(st.c);
      const v = (u * M.STEPS.length) % 1;
      rot.rotation.z = -TAU * 12 * u;
      tubes.forEach((t, k) => {
        const p = k < k1 ? 1 : k === k1 ? M.smooth(0.1, 0.8, v) : 0, f = k === k1 ? 1 : k < k1 ? 0.35 : 0;
        grow(t.pel, p); t.pel.scale.y = t.pel.scale.x * 0.5;
        t.fluid.visible = f > 0; t.fluid.scale.y = Math.max(f, 0.01) * 1.5; t.fluid.position.y = -1.05 + 0.75 * f;
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
