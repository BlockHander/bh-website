// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: rock
// layers laid down one on another with a shell fossil, a boulder split by ice, a river cutting a canyon and dropping
// its sand at the sea, the volcanoes ringing the Pacific, and two towers on a shaking table.
// Colour code: red for what the page is about (the fossil, the ice in the crack, the sand the river carries, the
// volcanoes, the cross braces); blue for water (the sea, the water in the crack, the river, the ocean).
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, mark, mover, ends, ground, ball, ghost, slab } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { layers: 0, weather: 30, river: 60, map: 90, shake: 120 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 7.1: layers laid down one at a time, oldest at the bottom ----------
  {
    const x0 = ST.layers, W = 7, D = 3, h = 1.0, pals = ['base', 'dark', 'paper', 'base'];
    const g = asm('layers1', root, { title: "암석 층", sub: "차곡차곡 쌓여요: 가장 오래된 층이 맨 아래예요" });
    const slabs = M.LAYERS.map(([name], i) => mover(g, box(W, 1, D, 0.02), { pal: pals[i], tone: 'mid', name: `${name[0].toUpperCase() + name.slice(1)} 층 ${i + 1}` }));
    const fg = asm('fossil1', root, { title: "조개 화석", sub: "얕은 바다 밑에서 쌓인 층 속에 있어요" });
    const shell = new THREE.Group(); fg.add(shell);
    const sh = part(shell, new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "조개 화석" }); sh.scale.set(0.5, 0.3, 0.42);
    for (let k = -2; k <= 2; k++) part(shell, box(0.04, 0.32, 0.86, 0.01), { pal: 'red', tone: 'hi', pos: [k * 0.17, 0.05, 0], rot: [0, 0, k * 0.25], name: "조개 화석" });
    sh.userData.home = null;
    const sea = asm('sea1', root, { title: "옛날 바다", sub: "석회암이 만들어지는 동안 물이 이곳을 덮고 있었어요" });
    const water = mover(sea, box(W, 1.2, D, 0.02), { pal: 'blue', tone: 'faint', name: "바닷물", mat: ghost('blue', 0.25) });
    ground(g, x0, W + 3, D + 1, { name: "기반암", y: -0.02 });
    const yOf = i => i * h;
    ups.push(c => { const n = M.laid(c);
      slabs.forEach((m, i) => { const t = Math.min(1, Math.max(0, n - i)); m.scale.y = Math.max(t * h, 0.001); m.position.set(x0, yOf(i) + t * h / 2, 0); m.visible = t > 0.01; });
      const tf = Math.min(1, Math.max(0, n - M.FOSSIL)); shell.position.set(x0 + 1.5, yOf(M.FOSSIL) + 0.12, D / 2 - 0.2); shell.visible = tf > 0.2;
      // the sea stands over the land while the shale and limestone are laid down
      const seaOn = n > 1 && n < M.FOSSIL + 1.05; water.visible = seaOn; water.position.set(x0, n * h + 0.6, 0); });
    M.LAYERS.forEach(([name, from], i) => labels.push({ cls: 'tick', html: `${i + 1}. ${name}: ${from}`, at: () => M.laid(now) > i + 0.5 ? V(x0 + W / 2 + 4.6, yOf(i) + h / 2, D / 2) : null }));
    labels.push(mark('oldest', () => V(x0 - W / 2 - 1.1, h / 2, 0), 'vec'), mark('youngest', () => M.laid(now) > 3.5 ? V(x0 - W / 2 - 1.2, 3.5 * h, 0) : null, 'vec'),
      mark('fossil', () => M.laid(now) > M.FOSSIL + 0.3 ? V(x0 + 1.5, yOf(M.FOSSIL) + 0.6, D / 2 + 0.4) : null, "vec red"));
  }

  // ---------- 7.2 weathering: ice wedging a boulder apart ----------
  {
    const x0 = ST.weather, H = 2.6, D = 2.4;
    const gr = asm('ground2', root, { title: "배경", sub: "큰 바위가 그 위에 놓여 있어요" });
    ground(gr, x0, 10, 5);
    const rk = asm('rock2', root, { title: "큰 바위", sub: "금이 갔고, 물이 얼 때마다 더 벌어져요" });
    const halves = [-1, 1].map(s => mover(rk, box(2.2, H, D, 0.25), { pal: 'base', tone: 'mid', name: "암석" }));
    const ic = asm('ice2', root, { title: "틈 속의 물", sub: `얼면 부피가 약 ${M.SWELL}% 늘어나 바위를 밀어 벌려요` });
    const fill = mover(ic, box(1, H * 0.8, D * 0.9, 0.01), { pal: 'blue', tone: 'mid', name: "물 또는 얼음" });
    const BLUE = shadeMat('blue'), RED = shadeMat('red');
    const pushes = [-1, 1].map(() => arrow(ic, 'red', { r: 0.05, head: 0.26, headR: 0.12, name: "미는 얼음" }));
    let w = 0;
    ups.push(c => { const f = M.freeze(c); w = 0.08 + 0.35 * M.crack(c) + 0.06 * f;
      halves.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(x0 + s * (1.1 + w / 2), H / 2, 0); m.rotation.z = -s * 0.06 * M.crack(c); });
      fill.scale.set(Math.max(w - 0.02, 0.01), 1, 1); fill.position.set(x0, H * 0.45, 0); fill.material = f > 0.5 ? RED : BLUE;
      pushes.forEach((a, i) => setArrow(a, V(x0 + (i ? 1 : -1) * (w / 2 + 0.05), H * 0.6, D / 2 + 0.2), V((i ? 1 : -1) * 0.9, 0, 0), f > 0.5 ? 1 : 0)); });
    labels.push(mark('crack', () => V(x0, H + 0.5, 0), 'mark'), mark('ice', () => M.freeze(now) > 0.5 ? V(x0, H * 0.6, D / 2 + 0.9) : null, "vec red"),
      mark('water', () => M.freeze(now) <= 0.5 ? V(x0, H * 0.6, D / 2 + 0.9) : null, "vec blue"));
  }

  // ---------- 7.3 erosion and deposition: a river cutting down, its sand dropped where it meets the sea ----------
  {
    const x0 = ST.river, L = 12, D = 6, T = 3, gw = 1.2;   // plateau length along x, depth along z, thickness, gorge width
    const pl = asm('plateau3', root, { title: "토지", sub: "강이 깎아 내려가는 바위 층" });
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) part(pl, box(L, T / 3, (D - gw) / 2, 0.02), { pal: k === 1 ? 'dark' : 'base', tone: 'mid', pos: [x0 - 1, T / 6 + k * T / 3, s * (gw / 2 + (D - gw) / 4)], name: "바위 층" });
    const core = mover(pl, box(L, 1, gw, 0.01), { pal: 'base', tone: 'mid', name: "강이 아직 깎지 않은 바위" });
    const rv = asm('river3', root, { title: "강", sub: "흐르는 물: 모래와 돌을 실어 가요" });
    const river = mover(rv, box(L + 3, 0.12, gw * 0.9, 0.02), { pal: 'blue', tone: 'mid', name: "강" });
    const sea = asm('sea3', root, { title: "바다", sub: "강이 느려지고 실어 온 것을 내려놓는 곳" });
    part(sea, box(6, 0.2, D + 4, 0.02), { pal: 'blue', tone: 'faint', pos: [x0 + L / 2 + 2.5, -0.1, 0], name: "바다", mat: ghost('blue', 0.4) });
    const sd = asm('sand3', root, { title: "모래와 진흙", sub: "강이 실어 가요: 침식. 바다에서 내려놓아요: 퇴적" });
    const delta = mover(sd, new THREE.CylinderGeometry(1, 1, 0.2, 32, 1, false, 0, Math.PI), { pal: 'red', tone: 'mid', name: "삼각주" });
    const grains = [...Array(M.GRAINS)].map((_, i) => ({ i, m: mover(sd, ball, { pal: 'red', tone: 'hi', name: "모래" }) }));
    let top = T;
    ups.push(c => { const k = M.cut(c); top = T * (1 - 0.85 * k);
      core.scale.y = top; core.position.set(x0 - 1, top / 2, 0);
      river.position.set(x0 + 0.5, top + 0.06, 0);
      delta.scale.set(0.3 + 1.6 * k, 1, 0.3 + 1.6 * k); delta.position.set(x0 + L / 2 + 0.2, 0.02, 0);
      grains.forEach(G => { const t = M.grainU(c, G.i); G.m.position.set(x0 - L / 2 + (L + 1.5) * t, top + 0.2, (G.i % 3 - 1) * 0.3); G.m.scale.setScalar(0.1 * ends(t, 0.1)); }); });
    labels.push(mark('river', () => V(x0 - 4, top + 0.6, 0), "vec blue"), mark('canyon', () => V(x0 - 1, T + 0.8, 0), 'mark'),
      mark('delta', () => V(x0 + L / 2 + 1.4, 0.7, 0), "vec red"), mark('sea', () => V(x0 + L / 2 + 4, 0.5, 3), 'tick'));
  }

  // ---------- 7.4 a map: volcanoes and earthquakes ring the Pacific Ocean ----------
  {
    const x0 = ST.map, A = 6, B = 4.2;            // the ring's half-widths across (x) and up the map (z)
    const oc = asm('pacific4', root, { title: "태평양", sub: "가장 큰 바다로, 판의 경계가 둘러싸고 있어요" });
    part(oc, new THREE.CylinderGeometry(1, 1, 0.08, 64).scale(A, 1, B), { pal: 'blue', tone: 'lo', pos: [x0, 0, 0], name: "태평양", mat: ghost('blue', 0.45) });
    const ld = asm('land4', root, { title: "주변의 땅", sub: "서쪽에 아시아와 오스트레일리아, 동쪽에 아메리카" });
    part(ld, slab([[-11, -6], [-6.4, -6], [-5.5, -2], [-6.4, 1], [-5.6, 4], [-6.8, 6.5], [-11, 6.5]], 0.3).rotateX(-Math.PI / 2).translate(x0, 0, 0), { pal: 'paper', tone: 'mid', name: "아시아와 오스트레일리아" });
    part(ld, slab([[11, -6], [6.2, -6], [5.6, -2.5], [6.6, 0.5], [5.4, 3.5], [6.6, 6.5], [11, 6.5]], 0.3).rotateX(-Math.PI / 2).translate(x0, 0, 0), { pal: 'paper', tone: 'mid', name: "아메리카" });
    const vg = asm('volcanoes4', root, { title: "화산", sub: "태평양 둘레에 긴 화산 줄이 서 있어요" });
    const cone = new THREE.ConeGeometry(0.32, 0.7, 16);
    const rim = t => V(x0 + (A + 0.1) * Math.cos(t), 0.35, -(B + 0.1) * Math.sin(t));
    for (let i = 0; i < 20; i++) { const t = Math.PI * (1.65 + 1.7 * i / 19); /* all the way round but the south, Antarctica's side */ part(vg, cone, { pal: 'red', tone: 'hi', pos: rim(t).toArray(), name: "화산" }); }
    const qg = asm('quakes4', root, { title: "지진", sub: `가장 큰 지진의 약 ${M.RING_PCT}%가 이 고리에서 일어나요` });
    const ringGeo = new THREE.TorusGeometry(1, 0.05, 6, 32).rotateX(Math.PI / 2);
    const qs = [...Array(M.QUAKES)].map((_, i) => ({ i, t: Math.PI * (1.7 + 1.6 * i / (M.QUAKES - 1)), m: mover(qg, ringGeo, { pal: 'ink', tone: 'mid', name: "지진" }) }));
    ups.push(c => qs.forEach(Q => { const u = M.quakeU(c, Q.i); Q.m.position.copy(rim(Q.t)).setY(0.08); Q.m.scale.setScalar(0.1 + 0.45 * u); Q.m.visible = u < 0.9; }));
    labels.push(mark("태평양", () => V(x0, 0.3, 0), 'board'), mark("불의 고리", () => V(x0, 0.6, -B - 1.2), "vec red"),
      mark("아시아", () => V(x0 - 8.5, 0.5, -3), 'tick'), mark("오스트레일리아", () => V(x0 - 8.5, 0.5, 4), 'tick'), mark("북아메리카", () => V(x0 + 8.5, 0.5, -3), 'tick'), mark("남아메리카", () => V(x0 + 8.5, 0.5, 4), 'tick'));
  }

  // ---------- 7.5 two towers on a shaking table ----------
  {
    const x0 = ST.shake, bh = 0.9, n = 5;
    const tb = asm('table5', root, { title: "흔들림 탁자", sub: "지진 때의 땅처럼 앞뒤로 움직여요" });
    ground(tb, x0, 10, 4, { name: "바닥", y: -0.4 });
    const deck = new THREE.Group(); tb.add(deck);
    part(deck, box(8, 0.3, 3, 0.03), { pal: 'dark', tone: 'mid', pos: [0, -0.15, 0], name: "탁자 윗면" });
    const tower = (key, title, sub, x, braced) => {
      const g = asm(key, root, { title, sub }); const piv = new THREE.Group(); piv.userData.dx = x;
      for (let k = 0; k < n; k++) for (const sx of [-1, 1]) part(piv, box(0.14, bh, 0.14, 0.02), { pal: 'paper', tone: 'mid', pos: [sx * 0.7, k * bh + bh / 2, 0], name: "기둥" });
      for (let k = 1; k <= n; k++) part(piv, box(1.7, 0.12, 1.2, 0.02), { pal: 'paper', tone: 'mid', pos: [0, k * bh, 0], name: "바닥" });
      if (braced) for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const len = Math.hypot(1.4, bh); part(piv, box(0.06, len, 0.06, 0.01), { pal: 'red', tone: 'hi', pos: [0, k * bh + bh / 2, 0.62], rot: [0, 0, s * Math.atan2(1.4, bh)], name: "가새" }); }
      g.add(piv); return piv;
    };
    const plain = tower('plain5', "아무것도 없는 탑", "많이 흔들리고 이음매가 헐거워져요", -2, false);
    const brace = tower('braced5', "가새가 있는 탑", "가새가 각 층을 단단하게 해서 덜 흔들려요", 2, true);
    ups.push(c => { const s = M.shake(c); deck.position.set(x0 + s, 0, 0); for (const t of [plain, brace]) t.position.x = x0 + s + t.userData.dx;
      plain.rotation.z = -0.35 * s; brace.rotation.z = -0.08 * s; });
    labels.push(mark('plain', () => V(x0 - 2, n * bh + 0.8, 0), 'mark'), mark("가새", () => V(x0 + 2, n * bh + 0.8, 0), "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
