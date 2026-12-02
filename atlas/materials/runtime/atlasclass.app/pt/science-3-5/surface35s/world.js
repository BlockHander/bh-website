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
    const g = asm('layers1', root, { title: "Camadas de rocha", sub: "depositadas uma sobre a outra: a mais antiga embaixo" });
    const slabs = M.LAYERS.map(([name], i) => mover(g, box(W, 1, D, 0.02), { pal: pals[i], tone: 'mid', name: `${name[0].toUpperCase() + name.slice(1)}: camada ${i + 1}` }));
    const fg = asm('fossil1', root, { title: "Um fóssil de concha", sub: "em uma camada depositada debaixo de um mar raso" });
    const shell = new THREE.Group(); fg.add(shell);
    const sh = part(shell, new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "Fóssil de concha" }); sh.scale.set(0.5, 0.3, 0.42);
    for (let k = -2; k <= 2; k++) part(shell, box(0.04, 0.32, 0.86, 0.01), { pal: 'red', tone: 'hi', pos: [k * 0.17, 0.05, 0], rot: [0, 0, k * 0.25], name: "Fóssil de concha" });
    sh.userData.home = null;
    const sea = asm('sea1', root, { title: "O mar antigo", sub: "a água já cobriu este lugar enquanto o calcário se formava" });
    const water = mover(sea, box(W, 1.2, D, 0.02), { pal: 'blue', tone: 'faint', name: "Água do mar", mat: ghost('blue', 0.25) });
    ground(g, x0, W + 3, D + 1, { name: "Rocha matriz", y: -0.02 });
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
    const gr = asm('ground2', root, { title: "O fundo", sub: "uma rocha grande fica em cima dele" });
    ground(gr, x0, 10, 5);
    const rk = asm('rock2', root, { title: "Um matacão", sub: "rachado e partido mais a cada vez que a água congela" });
    const halves = [-1, 1].map(s => mover(rk, box(2.2, H, D, 0.25), { pal: 'base', tone: 'mid', name: "Rocha" }));
    const ic = asm('ice2', root, { title: "Água na fenda", sub: `congela, aumenta cerca de ${M.SWELL}% e empurra a rocha para separá-la` });
    const fill = mover(ic, box(1, H * 0.8, D * 0.9, 0.01), { pal: 'blue', tone: 'mid', name: "Água ou gelo" });
    const BLUE = shadeMat('blue'), RED = shadeMat('red');
    const pushes = [-1, 1].map(() => arrow(ic, 'red', { r: 0.05, head: 0.26, headR: 0.12, name: "Gelo empurrando" }));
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
    const pl = asm('plateau3', root, { title: "A terra", sub: "camadas de rocha que o rio vai cortando" });
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) part(pl, box(L, T / 3, (D - gw) / 2, 0.02), { pal: k === 1 ? 'dark' : 'base', tone: 'mid', pos: [x0 - 1, T / 6 + k * T / 3, s * (gw / 2 + (D - gw) / 4)], name: "Camada de rocha" });
    const core = mover(pl, box(L, 1, gw, 0.01), { pal: 'base', tone: 'mid', name: "Rocha que o rio ainda não cortou" });
    const rv = asm('river3', root, { title: "O rio", sub: "água corrente: ela leva areia e pedras embora" });
    const river = mover(rv, box(L + 3, 0.12, gw * 0.9, 0.02), { pal: 'blue', tone: 'mid', name: "Rio" });
    const sea = asm('sea3', root, { title: "O mar", sub: "onde o rio fica mais lento e deixa a carga que leva" });
    part(sea, box(6, 0.2, D + 4, 0.02), { pal: 'blue', tone: 'faint', pos: [x0 + L / 2 + 2.5, -0.1, 0], name: "Mar", mat: ghost('blue', 0.4) });
    const sd = asm('sand3', root, { title: "Areia e lama", sub: "levadas pelo rio: erosão; deixadas no mar: deposição" });
    const delta = mover(sd, new THREE.CylinderGeometry(1, 1, 0.2, 32, 1, false, 0, Math.PI), { pal: 'red', tone: 'mid', name: "Delta" });
    const grains = [...Array(M.GRAINS)].map((_, i) => ({ i, m: mover(sd, ball, { pal: 'red', tone: 'hi', name: "Areia" }) }));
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
    const oc = asm('pacific4', root, { title: "O oceano Pacífico", sub: "o maior oceano, cercado por bordas de placas" });
    part(oc, new THREE.CylinderGeometry(1, 1, 0.08, 64).scale(A, 1, B), { pal: 'blue', tone: 'lo', pos: [x0, 0, 0], name: "Oceano Pacífico", mat: ghost('blue', 0.45) });
    const ld = asm('land4', root, { title: "As terras em volta dele", sub: "Ásia e Austrália a oeste; as Américas a leste" });
    part(ld, slab([[-11, -6], [-6.4, -6], [-5.5, -2], [-6.4, 1], [-5.6, 4], [-6.8, 6.5], [-11, 6.5]], 0.3).rotateX(-Math.PI / 2).translate(x0, 0, 0), { pal: 'paper', tone: 'mid', name: "Ásia e Austrália" });
    part(ld, slab([[11, -6], [6.2, -6], [5.6, -2.5], [6.6, 0.5], [5.4, 3.5], [6.6, 6.5], [11, 6.5]], 0.3).rotateX(-Math.PI / 2).translate(x0, 0, 0), { pal: 'paper', tone: 'mid', name: "As Américas" });
    const vg = asm('volcanoes4', root, { title: "Vulcões", sub: "uma longa cadeia de vulcões cerca o Pacífico" });
    const cone = new THREE.ConeGeometry(0.32, 0.7, 16);
    const rim = t => V(x0 + (A + 0.1) * Math.cos(t), 0.35, -(B + 0.1) * Math.sin(t));
    for (let i = 0; i < 20; i++) { const t = Math.PI * (1.65 + 1.7 * i / 19); /* all the way round but the south, Antarctica's side */ part(vg, cone, { pal: 'red', tone: 'hi', pos: rim(t).toArray(), name: "Vulcão" }); }
    const qg = asm('quakes4', root, { title: "Terremotos", sub: `cerca de ${M.RING_PCT}% dos maiores acontecem neste círculo` });
    const ringGeo = new THREE.TorusGeometry(1, 0.05, 6, 32).rotateX(Math.PI / 2);
    const qs = [...Array(M.QUAKES)].map((_, i) => ({ i, t: Math.PI * (1.7 + 1.6 * i / (M.QUAKES - 1)), m: mover(qg, ringGeo, { pal: 'ink', tone: 'mid', name: "Terremoto" }) }));
    ups.push(c => qs.forEach(Q => { const u = M.quakeU(c, Q.i); Q.m.position.copy(rim(Q.t)).setY(0.08); Q.m.scale.setScalar(0.1 + 0.45 * u); Q.m.visible = u < 0.9; }));
    labels.push(mark("Oceano Pacífico", () => V(x0, 0.3, 0), 'board'), mark("Círculo de Fogo", () => V(x0, 0.6, -B - 1.2), "vec red"),
      mark("Ásia", () => V(x0 - 8.5, 0.5, -3), 'tick'), mark("Austrália", () => V(x0 - 8.5, 0.5, 4), 'tick'), mark("América do Norte", () => V(x0 + 8.5, 0.5, -3), 'tick'), mark("América do Sul", () => V(x0 + 8.5, 0.5, 4), 'tick'));
  }

  // ---------- 7.5 two towers on a shaking table ----------
  {
    const x0 = ST.shake, bh = 0.9, n = 5;
    const tb = asm('table5', root, { title: "A mesa de vibração", sub: "desliza para a frente e para trás como o chão em um terremoto" });
    ground(tb, x0, 10, 4, { name: "Chão", y: -0.4 });
    const deck = new THREE.Group(); tb.add(deck);
    part(deck, box(8, 0.3, 3, 0.03), { pal: 'dark', tone: 'mid', pos: [0, -0.15, 0], name: "Tampo da mesa" });
    const tower = (key, title, sub, x, braced) => {
      const g = asm(key, root, { title, sub }); const piv = new THREE.Group(); piv.userData.dx = x;
      for (let k = 0; k < n; k++) for (const sx of [-1, 1]) part(piv, box(0.14, bh, 0.14, 0.02), { pal: 'paper', tone: 'mid', pos: [sx * 0.7, k * bh + bh / 2, 0], name: "Poste" });
      for (let k = 1; k <= n; k++) part(piv, box(1.7, 0.12, 1.2, 0.02), { pal: 'paper', tone: 'mid', pos: [0, k * bh, 0], name: "Chão" });
      if (braced) for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const len = Math.hypot(1.4, bh); part(piv, box(0.06, len, 0.06, 0.01), { pal: 'red', tone: 'hi', pos: [0, k * bh + bh / 2, 0.62], rot: [0, 0, s * Math.atan2(1.4, bh)], name: "Reforço cruzado" }); }
      g.add(piv); return piv;
    };
    const plain = tower('plain5', "Uma torre simples", "balança muito, e as juntas se soltam", -2, false);
    const brace = tower('braced5', "Uma torre com reforços cruzados", "os reforços enrijecem cada andar, então ela balança menos", 2, true);
    ups.push(c => { const s = M.shake(c); deck.position.set(x0 + s, 0, 0); for (const t of [plain, brace]) t.position.x = x0 + s + t.userData.dx;
      plain.rotation.z = -0.35 * s; brace.rotation.z = -0.08 * s; });
    labels.push(mark('plain', () => V(x0 - 2, n * bh + 0.8, 0), 'mark'), mark("reforços cruzados", () => V(x0 + 2, n * bh + 0.8, 0), "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
