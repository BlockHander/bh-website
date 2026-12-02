// The figure: one scene per idea, spread along +x. Earth cut open to its layers; seismic rays from one earthquake with
// the shadow zones they leave; a slice of mantle turning over under moving plates; the three kinds of plate boundary;
// and a plate carrying volcanic islands away from a hot spot while erosion wears them down.
// Colour code: red for what the page is about (the core, S waves, rising hot rock, the plates' motion, the hot spot),
// blue for a second quantity (P waves, sinking cold rock, the sea).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, D2R, mark, mover, ends, ring, slab, tube, path } from '../es.js';
import * as M from './model.js';

export const ST = { layers: 0, seismic: 28, convect: 56, bounds: 84, hotspot: 114 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 20, 14);

  // ---------- 5.1 Earth cut open (a wedge removed, radii to scale) ----------
  {
    const x0 = ST.layers, R = 4.5, s = R / M.R_E, pals = { crust: 'dark', mantle: 'base', outer: 'red', inner: 'paper' };
    M.LAYERS.forEach((L, i) => {
      const g = asm(L.key, root, { title: L.name, sub: `${L.top.toLocaleString('en-US')}–${L.bot.toLocaleString('en-US')} km 깊이: ${L.state}` });
      const r1 = (M.R_E - L.top) * s, r0 = (M.R_E - L.bot) * s;
      // the crust is too thin to see at this scale: drawn 4 times thicker
      const r0d = L.key === 'crust' ? R - 4 * L.bot * s : r0;
      const r1d = L.key === 'mantle' ? R - 4 * M.LAYERS[0].bot * s : r1;
      part(g, ring(Math.max(r0d, 0), r1d, 1.2 + 0.25 * i, 96), { pal: pals[L.key], tone: 'mid', pos: [x0, 0, 0], name: L.name, ex: [0, 0, 0.5 * i] });
      const rm = (Math.max(r0d, 0) + r1d) / 2;
      labels.push(mark(L.name.toLowerCase(), () => V(x0 + rm * Math.cos(0.6), rm * Math.sin(0.6), 0.8 + 0.15 * i), L.key === 'outer' ? 'board' : 'tick'));
    });
    for (const d of [0, 2890, 5150, 6371]) labels.push(mark(`${d.toLocaleString('en-US')} km`, () => V(x0 + (M.R_E - d) * s * Math.cos(Math.PI + 0.25) - 0.1, (M.R_E - d) * s * Math.sin(Math.PI + 0.25) - 0.25, 0.9), 'tick'));
    // the outer core's liquid iron churning (it makes Earth's magnetic field)
    const ch = asm('dynamo', root, { title: "휘저어지는 액체 철", sub: "외핵의 흐름이 지구의 자기장을 만듦" });
    const flecks = [...Array(14)].map((_, i) => ({ m: mover(ch, ball, { pal: 'red', tone: 'hi', name: "움직이는 액체 철" }), r: (M.CMB_R - 600 + 900 * ((i * 37) % 10) / 10) * s, a: TAU * i / 14 }));
    ups.push(st => { const u = M.frac(st.c / M.LAYER.run); flecks.forEach((F, i) => { const a = F.a + TAU * u * (i % 2 ? 1 : -1); F.m.position.set(x0 + F.r * Math.cos(a), F.r * Math.sin(a), 1.0); F.m.scale.setScalar(0.07); }); });
  }

  // ---------- 5.2 seismic rays and shadow zones (schematic paths) ----------
  {
    const x0 = ST.seismic, R = 4.5, rc = R * M.CMB_R / M.R_E, at = deg => V(x0 + R * Math.sin(deg * D2R), R * Math.cos(deg * D2R), 0);
    const ea = asm('globe', root, { title: "지구의 단면", sub: "액체 상태의 외핵(빨강)을 둘러싼 맨틀과 지각(연한 색)" });
    part(ea, ring(rc, R, 0.3, 96), { pal: 'base', tone: 'mid', pos: [x0, 0, -0.2], name: "맨틀" });
    part(ea, ring(0, rc, 0.32, 96), { pal: 'red', tone: 'lo', pos: [x0, 0, -0.2], name: "코어", mat: shadeMat('red', { opacity: 0.55 }) });
    const quake = asm('quake', root, { title: "지진", sub: "P파와 S파가 진원에서 퍼져 나감" });
    part(quake, new THREE.OctahedronGeometry(0.3), { pal: 'ink', tone: 'hi', pos: at(0).toArray(), name: "초점" });
    // straight-chord rays through the mantle for the stations reached, sagging a little as real rays curve
    const chord = deg => { const a = at(0), b = at(deg), m = a.clone().lerp(b, 0.5), sag = 0.12 * deg / 100; return [a, m.clone().lerp(V(x0, 0, 0), sag), b].map(p => p.setZ(0.25)); };
    const sw = asm('swave', root, { title: "S파", sub: "횡파: 액체 상태의 외핵을 통과하지 못함" });
    const pw = asm('pwave', root, { title: "P파", sub: "종파: 고체와 액체를 통과하며 핵에서 휘어짐" });
    const rays = [];
    M.RAYS_MANTLE.forEach(d => { const pts = chord(d); tube(pw, pts.map(p => p.clone().setZ(0.22)), { r: 0.02, pal: 'blue', tone: 'lo', name: "P파 경로" }); rays.push({ p: path(pts), kind: 'P', m: mover(pw, ball, { pal: 'blue', tone: 'hi', name: "P파" }) }, { p: path(pts), kind: 'S', m: mover(sw, ball, { pal: 'red', tone: 'hi', name: "S파" }) }); });
    // P rays bent through the core to the far side: in at 0.32 of the way round, out at 0.68 (schematic)
    const pol = (deg, r) => V(x0 + r * Math.sin(deg * D2R), r * Math.cos(deg * D2R), 0.25);
    M.RAYS_CORE.forEach(d => {
      const pts = [pol(0, R), pol(0.32 * d, rc), pol(0.68 * d, rc), pol(d, R)];
      tube(pw, pts.map(p => p.clone().setZ(0.22)), { r: 0.02, pal: 'blue', tone: 'lo', name: "핵을 통과하는 P파 경로" });
      rays.push({ p: path(pts), kind: 'P', m: mover(pw, ball, { pal: 'blue', tone: 'hi', name: "P파" }) });
    });
    // shadow zones on the surface: no S beyond 104°, no direct P from 104° to 140° (both sides)
    const sh = asm('shadow', root, { title: "그림자 구역", sub: `${M.SHADOW.s}° 너머에는 S파가 없고, ${M.SHADOW.p0}°에서 ${M.SHADOW.p1}° 사이에는 직접 도달하는 P파가 없음` });
    for (const sd of [1, -1]) { const [a0, a1] = sd > 0 ? [Math.PI / 2 - M.SHADOW.p1 * D2R, Math.PI / 2 - M.SHADOW.p0 * D2R] : [Math.PI / 2 + M.SHADOW.p0 * D2R, Math.PI / 2 + M.SHADOW.p1 * D2R];
      part(sh, ring(R + 0.12, R + 0.32, 0.3, 48, a0, a1), { pal: 'blue', tone: 'mid', pos: [x0, 0, 0], name: "P파 그림자 구역" }); }
    part(sh, ring(R + 0.36, R + 0.56, 0.3, 64, Math.PI / 2 + M.SHADOW.s * D2R, Math.PI / 2 + (360 - M.SHADOW.s) * D2R), { pal: 'red', tone: 'mid', pos: [x0, 0, 0], name: "S파 그림자 구역" });
    ups.push(s => { const u = M.waveU(s.c); rays.forEach(Rr => { const v = Rr.kind === 'S' ? u * 0.6 / 0.85 : u / 0.85; Rr.p.at(Math.min(v, 1), Rr.m.position); Rr.m.scale.setScalar(0.13 * ends(u, 0.05) * (v <= 1.02 ? 1 : 0)); }); });
    labels.push(mark('earthquake', () => at(0).add(V(0, 0.6, 0)), 'board'), mark(`${M.SHADOW.s}°`, () => at(M.SHADOW.s).multiplyScalar(1).add(V(0.6, 0, 0)), 'tick'), mark(`${M.SHADOW.p1}°`, () => at(M.SHADOW.p1).add(V(0.6, -0.2, 0)), 'tick'),
      mark("S파 그림자", () => at(180).add(V(0, -0.85, 0)), 'tick'), mark("P파 그림자", () => at(-122).add(V(-0.9, 0, 0)), 'tick'));
  }

  // ---------- 5.3 the mantle turning over beneath the plates ----------
  {
    const x0 = ST.convect, W = 12, H = 5, D = 2.4, yb = -3.3;
    const mt = asm('mantle2', root, { title: "맨틀", sub: "해마다 몇 센티미터씩 흐르는 고체 암석" });
    part(mt, box(W, H, D), { pal: 'base', tone: 'faint', pos: [x0, yb + H / 2, 0], name: "맨틀", mat: shadeMat('base', { opacity: 0.5 }) });
    part(mt, box(W, 0.6, D + 0.1), { pal: 'red', tone: 'lo', pos: [x0, yb - 0.3, 0], name: "아래의 뜨거운 핵", mat: shadeMat('red', { opacity: 0.35 }) });
    // two rolls: rising in the middle, sinking at the edges
    const loop = (cx, sense) => { const pts = []; for (let i = 0; i < 64; i++) { const t = TAU * i / 64; pts.push(V(cx + 2.5 * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.6, yb + H / 2 + 1.9 * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.6 * sense, 0)); } return pts; };
    const cv = asm('cells', root, { title: "대류", sub: "뜨거운 암석은 올라가 퍼지고, 식어서 가라앉음" });
    const rolls = [[x0 - 2.8, 1], [x0 + 2.8, -1]].map(([cx, sn]) => { const pts = loop(cx, sn); tube(cv, [...pts, pts[0]].map(p => p.clone().setZ(D / 2 + 0.02)), { r: 0.025, pal: 'dark', tone: 'lo', name: "흐름" }); return { p: path([...pts, pts[0]]), cx }; });
    const blobs = [];
    rolls.forEach(Rl => { for (let i = 0; i < 8; i++) blobs.push({ Rl, ph: i / 8, m: mover(cv, ball, { pal: 'dark', tone: 'hi', name: "암석" }) }); });
    // the plates riding on top, carried apart over the rising limb
    const pl = asm('plates2', root, { title: "극판", sub: "뜨거운 암석이 올라오는 곳에서는 멀어지고, 차가운 판이 가라앉는 곳에서는 끌려 내려감" });
    part(pl, box(W / 2 - 0.15, 0.4, D), { pal: 'dark', tone: 'mid', pos: [x0 - W / 4 - 0.08, yb + H + 0.2, 0], name: "극판" }); part(pl, box(W / 2 - 0.15, 0.4, D), { pal: 'dark', tone: 'mid', pos: [x0 + W / 4 + 0.08, yb + H + 0.2, 0], name: "극판" });
    const am = [arrow(pl, 'red', { name: "판의 운동" }), arrow(pl, 'red', { name: "판의 운동" })];
    setArrow(am[0], V(x0 - 0.4, yb + H + 0.9, 0), V(-2, 0, 0)); setArrow(am[1], V(x0 + 0.4, yb + H + 0.9, 0), V(2, 0, 0));
    ups.push(s => { const u = M.frac(s.c / M.CONV.run); blobs.forEach(B => { B.Rl.p.at(M.frac(u + B.ph), B.m.position); B.m.position.z = D / 2 + 0.05; B.m.scale.setScalar(0.16); }); });
    // which way the rock goes: up in the middle (hot), down at the edges (cold)
    const fl = asm('flow', root, { title: "뜨거운 것은 위로, 차가운 것은 아래로", sub: "아래에서 가열된 암석은 밀도가 작아 올라감" });
    setArrow(arrow(fl, 'red', { name: "올라오는 뜨거운 암석" }), V(x0, yb + 0.8, D / 2 + 0.3), V(0, 3.2, 0));
    for (const sd of [1, -1]) setArrow(arrow(fl, 'blue', { name: "가라앉는 차가운 암석" }), V(x0 + sd * 5.5, yb + H - 0.6, D / 2 + 0.3), V(0, -3.2, 0));
    labels.push(mark("뜨거운 암석이 올라감", () => V(x0, yb + 1.1, D / 2), 'tick'), mark("차가운 암석이 가라앉음", () => V(x0 + 5.3, yb + 4.3, D / 2), 'tick'), mark('core', () => V(x0 - 5, yb - 0.3, D / 2), 'tick'), mark('ridge', () => V(x0, yb + H + 1.4, 0), 'board'));
  }

  // ---------- 5.4 the three kinds of plate boundary ----------
  {
    const x0 = ST.bounds, D = 2.4, th = 0.5;
    const mk = (key, title, sub) => asm(key, root, { title, sub });
    // divergent: two plates parting, magma rising between
    const dv = mk('divergent', "발산 경계", "판이 서로 멀어지고 마그마가 틈을 채움: 해령과 열곡");
    const d1 = mover(dv, box(2.4, th, D), { pal: 'paper', tone: 'mid', name: "극판" }), d2 = mover(dv, box(2.4, th, D), { pal: 'paper', tone: 'mid', name: "극판" });
    const mg = part(dv, box(0.3, th, D - 0.05), { pal: 'red', tone: 'hi', pos: [x0 - 6.5, 0, 0], name: "마그마" });
    // convergent: an oceanic plate diving under a continental one
    const cvg = mk('convergent', "수렴형 경계", "판이 충돌함: 한쪽이 가라앉거나(섭입) 양쪽이 구겨져 산이 됨");
    part(cvg, slab([[0, 0.25], [2.6, 0.25], [2.6, 1.2], [0.3, 1.2]], D), { pal: 'dark', tone: 'mid', pos: [x0 + 0.1, -0.5, 0], name: "대륙판" });
    const sub = mover(cvg, box(3.2, th, D - 0.1), { pal: 'paper', tone: 'mid', name: "해양판" });
    // transform: two plates sliding past along a fault, seen from above
    const tf = mk('transform', "보존형 경계", "판이 서로 스치며 미끄러짐: 단층과 지진, 지각이 새로 생기거나 사라지지 않음");
    const t1 = mover(tf, box(2.4, th, D / 2 - 0.05), { pal: 'paper', tone: 'mid', name: "극판" }), t2 = mover(tf, box(2.4, th, D / 2 - 0.05), { pal: 'base', tone: 'mid', name: "극판" });
    const strip1 = mover(tf, box(0.12, th + 0.02, D / 2 - 0.05), { pal: 'red', tone: 'hi', name: "단층을 가로지르는 도로" }), strip2 = mover(tf, box(0.12, th + 0.02, D / 2 - 0.05), { pal: 'red', tone: 'hi', name: "단층을 가로지르는 도로" });
    const arr = [...Array(6)].map(() => arrow(root, 'red', { name: "판의 운동" }));
    ups.push(s => {
      const u = M.boundU(s.c), g = M.BOUND.slide * u, f = ends(u, 0.06);
      d1.position.set(x0 - 6.5 - 1.35 - g / 2, 0, 0); d2.position.set(x0 - 6.5 + 1.35 + g / 2, 0, 0); mg.scale.set(1 + g / 0.3, 1, 1);
      const a = 0.45, sx = x0 - 1.4 + g * Math.cos(a); sub.position.set(sx, -0.05 - g * Math.sin(a) - 0.05, 0); sub.rotation.z = -a * Math.min(1, 0.4 + g);
      t1.position.set(x0 + 6.5 + g / 2 - 0.4, 0, -D / 4); t2.position.set(x0 + 6.5 - g / 2 + 0.4, 0, D / 4);
      strip1.position.set(x0 + 6.5 + g / 2, 0.02, -D / 4); strip2.position.set(x0 + 6.5 - g / 2, 0.02, D / 4);
      setArrow(arr[0], V(x0 - 7.4, 0.7, 0), V(-1, 0, 0), f); setArrow(arr[1], V(x0 - 5.6, 0.7, 0), V(1, 0, 0), f);
      setArrow(arr[2], V(x0 - 2.6, 0.7, 0), V(1, 0, 0), f); setArrow(arr[3], V(x0 + 2.8, 1.2, 0), V(-0.6, 0, 0), f);
      setArrow(arr[4], V(x0 + 6.0, 0.6, -D / 4), V(1, 0, 0), f); setArrow(arr[5], V(x0 + 7.0, 0.6, D / 4), V(-1, 0, 0), f);
    });
    labels.push(mark('divergent', () => V(x0 - 6.5, 1.6, 0), 'board'), mark('convergent', () => V(x0, 2.1, 0), 'board'), mark('transform', () => V(x0 + 6.5, 1.6, 0), 'board'),
      mark('magma', () => V(x0 - 6.5, -0.7, D / 2), 'tick'), mark('trench', () => V(x0 - 0.1, -0.6, D / 2), 'tick'), mark('fault', () => V(x0 + 6.5, -0.6, D / 2), 'tick'));
  }

  // ---------- 5.5 a plate carrying islands off a hot spot, erosion wearing them down ----------
  {
    const x0 = ST.hotspot, H = M.HOT, D = 3, W = 14, yp = -0.6;
    const pl = asm('plate5', root, { title: "해양판", sub: `열점 위를 해마다 약 ${M.RATE.toFixed(1)} cm씩 움직임` });
    part(pl, box(W, 0.6, D), { pal: 'dark', tone: 'mid', pos: [x0, yp, 0], name: "해양판" });
    const sea = asm('sea5', root, { title: "바다", sub: "섬은 나이를 먹고 식고 침식되면서 그 아래로 가라앉음" });
    part(sea, box(W, 0.05, D, 0.01), { pal: 'blue', tone: 'lo', pos: [x0, yp + 0.95, 0], name: "해수면", mat: shadeMat('blue', { opacity: 0.35 }) });
    const hs = asm('plume', root, { title: "열점", sub: "판이 움직이는 동안 제자리에 머무르는 뜨거운 맨틀 기둥" });
    part(hs, cyl(0.6, 3.2, 24, 0.9), { pal: 'red', tone: 'mid', pos: [x0 + W / 2 - 2, yp - 1.9, 0], name: "맨틀 플룸", mat: shadeMat('red', { opacity: 0.6 }) });
    const isl = asm('islands', root, { title: "화산섬", sub: "열점 위에서 만들어진 뒤 실려 나가고 닳음" });
    const cones = [...Array(H.islands)].map((_, i) => ({ i, m: mover(isl, new THREE.ConeGeometry(1, 1, 32), { pal: 'paper', tone: 'mid', name: "화산섬" }) }));
    ups.push(s => {
      const u = M.frac(s.c / H.run);
      cones.forEach(C => {
        const age = C.i + u, x = x0 + W / 2 - 2 - age * H.spacing, grow = M.smooth(age / 0.5), wear = Math.max(0.15, 1 - 0.2 * age);
        const h = 2.2 * grow * wear, r = 1.0 * grow * (0.8 + 0.08 * age);
        C.m.visible = x > x0 - W / 2 + r && h > 0.02; C.m.scale.set(r, h, r); C.m.position.set(x, yp + 0.3 + h / 2 - 0.12 * age, 0);
      });
    });
    const mv = asm('motion5', root, { title: "판의 운동", sub: "열도는 판이 움직여 온 방향을 가리킴" });
    setArrow(arrow(mv, 'ink', { name: "판의 운동" }), V(x0 + 2, yp + 3.2, 0), V(-3, 0, 0));
    labels.push(mark("열점", () => V(x0 + W / 2 - 2, yp - 3.8, 0), 'board'), mark('youngest', () => V(x0 + W / 2 - 2, yp + 2.9, 0), 'tick'), mark("가장 오래되어 닳음", () => V(x0 - W / 2 + 2.2, yp + 1.7, 0), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
