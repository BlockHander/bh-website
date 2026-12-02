// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The kidneys, a nephron and the buffer as paper solids (../body.js). Colour code: red is what the page is about (the
// organ or part lit, blood, the step lit, H⁺); blue the second thing (filtrate and urine, water, bicarbonate). Every
// moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { organs: 0, nephron: 36, filter: 74, reabs: 110, adh: 148, raas: 186, ph: 228 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };
// a nephron's path, from the capsule to the bottom of the collecting duct, at (X, 0)
const wig = (a, b, n = 3, amp = 0.35) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return V(lerp(a.x, b.x, t), lerp(a.y, b.y, t) + amp * Math.sin(t * n * Math.PI), 0); });
const nephron = X => ({
  pct: wig(V(X - 4.3, 7.2, 0), V(X - 1.8, 6.6, 0)),
  loop: [V(X - 1.8, 6.6, 0), V(X - 1.7, 3.5, 0), V(X - 1.5, 1.0, 0), V(X - 1.0, 0.5, 0), V(X - 0.5, 1.0, 0), V(X - 0.4, 3.5, 0), V(X - 0.4, 6.4, 0)],
  dct: wig(V(X - 0.4, 6.4, 0), V(X + 1.8, 7.4, 0), 3, 0.3),
  duct: [V(X + 1.8, 7.4, 0), V(X + 2.4, 8.4, 0), V(X + 2.4, 3, 0), V(X + 2.4, -0.6, 0)],
});

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the urinary organs ----------
  {
    const X = ST.organs, by = {}, z = -0.1;
    const bd = asm('bodyU', root, { title: "Badan", sub: "dilukis lutsinar" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.25) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.ORGANS.find(o => o.key === k).name, sub: M.ORGANS.find(o => o.key === k).does }));
    for (const s of [-1, 1]) { ball(g('kidneys'), 0.32, [X + 0.55 * s, 5.45 + (s < 0 ? -0.1 : 0), z], { name: s < 0 ? "Buah pinggang kanan" : "Buah pinggang kiri", s: [0.7, 1.15, 0.6] });
      tube(g('ureters'), [V(X + 0.45 * s, 5.1, z), V(X + 0.42 * s, 4.6, z), V(X + 0.2 * s, 4.15, z + 0.2)], 0.035, { name: "Ureter" }); }
    ball(g('bladder'), 0.28, [X, 4.05, 0.3], { name: "Pundi kencing", s: [1.1, 0.9, 0.9] });
    stick(g('urethra'), V(X, 3.8, 0.3), V(X, 3.55, 0.35), 0.04, { name: "Uretra" });
    const light = lighter(M.ORGANS.map(o => meshes(by[o.key])), RED);
    const AT = { kidneys: [1.2, 5.6], ureters: [1.1, 4.7], bladder: [0.8, 4.0], urethra: [0.6, 3.4] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.ORGANS[k].key]; return V(X + a[0], a[1], 0.6); }, () => M.ORGANS[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 2.6, 9.6, 0), () => M.ORGANS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'organs', M.ORGANS.length).k; light(k); });
  }

  // ---------- 9.1 a nephron, part by part ----------
  {
    const X = ST.nephron, P = nephron(X), by = {};
    const bg = asm('regions', root, { title: "Korteks dan medula", sub: "sengkang nefron dan duktus pengumpul menjunam ke dalam medula" });
    slab(bg, 9.5, 3.6, 0.2, [X - 0.6, 7.2, -0.8], { pal: 'board', name: "Korteks" }); slab(bg, 9.5, 5.6, 0.2, [X - 0.6, 2.4, -0.8], { pal: 'base', name: "Medula", mat: fader('base', 0.5) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.PARTS.find(p => p.key === k).name, sub: M.PARTS.find(p => p.key === k).does }));
    for (let i = 0; i < 7; i++) { const a = i * 0.9; ball(g('glom'), 0.32, [X - 5.2 + 0.35 * Math.cos(a), 7.3 + 0.35 * Math.sin(a), 0.2 * Math.sin(2 * a)], { name: "Kapilari glomerulus" }); }
    ball(g('capsule'), 0.95, [X - 5.1, 7.3, 0], { name: "Kapsul glomerulus", mat: fader('paper', 0.35) });
    tube(g('pct'), P.pct, 0.2, { name: "Tubul berlingkar proksimal" }); tube(g('loop'), P.loop, 0.16, { name: "Sengkang nefron" });
    tube(g('dct'), P.dct, 0.18, { name: "Tubul berlingkar distal" }); tube(g('duct'), P.duct, 0.26, { name: "Duktus pengumpul" });
    const light = lighter(M.PARTS.map(p => meshes(by[p.key])), RED);
    const fl = asm('filtrateN', root, { title: "Filtrat", sub: "mengalir dari kapsul ke duktus pengumpul" });
    const PATH = [V(X - 4.3, 7.2, 0), ...P.pct.slice(1), ...P.loop.slice(1), ...P.dct.slice(1), ...P.duct.slice(1)];
    const tk = swarm(fl, TOKEN, 10, { pal: 'blue', tone: 'hi', name: "Filtrat", o: [X, 4, 0], r: 9 });
    const AT = { glom: [-6.8, 8.4], capsule: [-6.8, 6.0], pct: [-3.6, 8.2], loop: [-3.6, 2.0], dct: [0.4, 8.2], duct: [3.2, 4.0] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.PARTS[k].key]; return V(X + a[0], a[1], 0.4); }, () => M.PARTS[k].name.toLowerCase(), "vec red"),
      mark('cortex', () => V(X + 4.4, 8.6, 0), 'tick'), mark('medulla', () => V(X + 4.4, 4.0, 0), 'tick'),
      live(() => V(X - 5.4, 10.4, 0), () => M.PARTS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'nephron', M.PARTS.length).k; light(k); const t = M.clk(s, 'nephron'); tk.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 9 + j / 10); along(PATH, f, T1); tk.put(T1.x, T1.y, T1.z + 0.25, 1.2 * ends(f, 0.05)); } tk.end(); });
  }

  // ---------- 9.2 filtration at the glomerulus ----------
  {
    const X = ST.filter, C = V(X, 5, 0);
    const cp = asm('capsuleF', root, { title: "Kapsul glomerulus", sub: "dinding dalamnya membalut kapilari; filtrat terkumpul dalam ruang itu" });
    ball(cp, 3.2, C.toArray(), { name: "Kapsul glomerulus", mat: fader('paper', 0.25) });
    stick(cp, V(C.x + 2.9, C.y - 1.0, 0), V(C.x + 6, C.y - 1.6, 0), 0.5, { name: "Tubul proksimal (permulaan)", mat: fader('paper', 0.4) });
    const gl = asm('glomF', root, { title: "Glomerulus", sub: "darah bertekanan tinggi: arteriol aferen lebih lebar daripada arteriol eferen" });
    const CAP = Array.from({ length: 25 }, (_, i) => { const a = i * 0.75; return V(C.x - 0.2 + 1.5 * Math.cos(a) * (0.6 + 0.4 * Math.sin(i * 0.5)), C.y + 1.4 * Math.sin(a) * (0.6 + 0.4 * Math.cos(i * 0.3)), 0.6 * Math.sin(2 * a)); });
    tube(gl, [V(X - 6, C.y + 1.6, 0), V(X - 3, C.y + 0.8, 0), ...CAP, V(X - 3, C.y - 0.8, 0), V(X - 6, C.y - 1.4, 0)], 0.22, { pal: 'red', name: "Kapilari glomerulus", seg: 220 });
    const pr = asm('passes', root, { title: "Apa yang melepasi", sub: "air dan bahan larut kecil (biru) ke dalam kapsul; protein dan sel (gelap) kekal dalam darah" });
    const sm = swarm(pr, TOKEN, 8, { pal: 'blue', tone: 'hi', name: "Air dan bahan larut kecil", o: C.toArray(), r: 8 }), big = swarm(pr, TOKEN, 5, { pal: 'dark', tone: 'hi', name: "Protein atau sel darah", o: C.toArray(), r: 8 });
    labels.push(mark("arteriol aferen (masuk)", () => V(X - 7.4, C.y + 2.4, 0), "vec red"), mark("arteriol eferen (keluar)", () => V(X - 7.4, C.y - 2.2, 0), 'tick'), mark('capsule', () => V(C.x + 1.0, C.y + 3.6, 0), 'tick'),
      mark("ke tubul", () => V(C.x + 4.2, C.y - 2.4, 0), "vec blue"),
      live(() => V(X - 5.5, 10.6, 0), () => `GFR kira-kira ${M.GFR.men} mL/min: ${M.GFR.men} × ${M.MIN_DAY} min ≈ ${M.FILT_L} L filtrat sehari`, 'board'));
    ups.push(s => { const t = M.clk(s, 'filter'); sm.begin(); big.begin();
      for (let j = 0; j < 8; j++) { const f = frac(t / 3 + j / 8), a = j * 0.8; const r = lerp(0.9, 2.6, smooth(0, 0.6, f)), out = smooth(0.6, 1, f);
        sm.put(C.x + r * Math.cos(a) * (1 - out) + lerp(0, 4.2, out), C.y + r * Math.sin(a) * (1 - out) + lerp(0, -1.4, out), 0.5, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 3 + j / 5); along(CAP, f, T1); big.put(T1.x, T1.y, T1.z + 0.15, 1.6); }
      sm.end(); big.end(); });
  }

  // ---------- 9.3 reabsorption: the volume left along the tubule ----------
  {
    const X = ST.reabs, P = nephron(X);
    const nf = asm('tubuleR', root, { title: "Tubul", sub: "tubul proksimal, sengkang, tubul distal, duktus pengumpul" });
    tube(nf, P.pct, 0.2, { name: "Tubul berlingkar proksimal" }); tube(nf, P.loop, 0.16, { name: "Sengkang nefron" }); tube(nf, P.dct, 0.18, { name: "Tubul berlingkar distal" }); tube(nf, P.duct, 0.26, { name: "Duktus pengumpul" });
    ball(nf, 0.95, [X - 5.1, 7.3, 0], { name: "Kapsul glomerulus", mat: fader('paper', 0.35) });
    const pc = asm('peritub', root, { title: "Kapilari peritubul", sub: "mengambil semula apa yang diserap semula oleh tubul" });
    tube(pc, [V(X - 4.6, 8.4, -0.4), V(X - 2, 8.0, -0.4), V(X, 8.2, -0.4), V(X + 2, 8.6, -0.4)], 0.12, { pal: 'red', name: "Kapilari peritubul" });
    const rb = asm('reabsorbed', root, { title: "Diserap semula", sub: `kira-kira ${M.REABS}% filtrat kembali ke dalam darah` });
    const back = swarm(rb, TOKEN, 8, { pal: 'blue', tone: 'hi', name: "Air dan bahan larut kembali", o: [X, 7, 0], r: 8 });
    const vb = asm('volumeR', root, { title: "Isi padu yang tinggal", sub: "bahagian filtrat yang masih ada dalam tubul (ilustrasi)" });
    const bars = M.SEGS.map((sg, i) => { slab(vb, 1.0, 0.05, 0.4, [X + 5 + i * 1.3, -0.6, 0], { pal: 'board', name: "Bes" }); return still(slab(vb, 0.8, 1, 0.4, [X + 5 + i * 1.3, 0, 0], { pal: 'blue', name: sg[0] })); });
    let u = 0;
    labels.push(mark("kapilari peritubul", () => V(X - 4.6, 9.2, 0), "vec red"), mark("glukosa: hampir semuanya kembali di sini", () => V(X - 3.4, 5.6, 0.3), 'tick'), mark('urine', () => V(X + 2.8, -1.0, 0), "vec blue"),
      ...M.SEGS.map((sg, i) => mark(`${Math.round(sg[1] * 100)}%`, () => V(X + 4.8 + i * 1.3, -0.6 + 6 * sg[1] + 0.4, 0), 'tick')), mark("isi padu yang tinggal", () => V(X + 5.4, 6.8, 0), 'axis'),
      live(() => V(X - 5.4, 11, 0), () => `daripada kira-kira ${M.FILT_L} L filtrat sehari, kira-kira ${M.URINE[0]}–${M.URINE[1]} L keluar sebagai air kencing`, 'board'));
    ups.push(s => { u = M.U(s, 'reabs'); const t = M.clk(s, 'reabs'); back.begin();
      for (let j = 0; j < 8; j++) { const f = frac(t / 2 + j / 8), x = lerp(X - 4, X + 1.6, j / 7); back.put(x, lerp(7.0, 8.3, f), lerp(0, -0.4, f), 1.2 * ends(f, 0.15)); } back.end();
      bars.forEach((b, i) => { const g = smooth(i / 6, (i + 1) / 6, u), h = Math.max(6 * M.SEGS[i][1], 0.03) * g + 0.001; b.scale.y = h; b.position.y = -0.6 + h / 2; }); });
  }

  // ---------- 9.4 ADH and the collecting duct ----------
  {
    const X = ST.adh, Y0 = 0, Y1 = 9;
    const md = asm('medullaU', root, { title: "Medula yang masin", sub: "bertambah masin ke bawah, dikekalkan begitu oleh sengkang nefron" });
    for (let i = 0; i < 5; i++) slab(md, 9, 1.8, 0.2, [X, Y0 + 0.9 + 1.8 * i, -1], { pal: 'base', name: "Medula", mat: fader('base', 0.15 + 0.12 * (4 - i)) });
    const cd = asm('ductA', root, { title: "Duktus pengumpul", sub: "dengan ADH, selnya memasukkan akuaporin (saluran air)" });
    stick(cd, V(X, Y1, 0), V(X, Y0, 0), 0.9, { name: "Duktus pengumpul", mat: fader('paper', 0.4) });
    const aq = asm('aquaporins', root, { title: "Akuaporin", sub: "saluran air, dimasukkan apabila ADH hadir" });
    const ch = [-1, 1].flatMap(s => [2, 4, 6, 8].map(y => still(slab(aq, 0.25, 0.5, 0.5, [X + 0.95 * s, y, 0], { pal: 'blue', name: "Akuaporin" }))));
    const wt = asm('waterA', root, { title: "Air", sub: "meninggalkan duktus melalui osmosis ke dalam medula yang masin" });
    const w = swarm(wt, TOKEN, 12, { pal: 'blue', tone: 'hi', name: "Air", o: [X, 4, 0], r: 8 });
    const ur = asm('urineA', root, { title: "Air kencing", sub: "pekat dengan ADH, cair tanpa ADH" });
    const drop = swarm(ur, TOKEN, 6, { pal: 'dark', tone: 'hi', name: "Air kencing", o: [X, 4, 0], r: 8 });
    let a = 0;
    labels.push(mark("duktus pengumpul", () => V(X - 3.6, Y1 + 0.4, 0), 'tick'), mark('saltier', () => V(X + 4.6, 0.8, 0), 'tick'), mark('aquaporins', () => V(X + 1.6, 8.4, 0.4), "vec blue"),
      live(() => V(X - 4.4, Y1 + 2.2, 0), () => a > 0.5 ? "ADH tinggi (kekurangan air): saluran air masuk, air keluar: air kencing sedikit dan pekat" : "ADH rendah (terhidrat dengan baik): saluran sedikit: air kencing banyak dan cair", 'board'));
    ups.push(s => { const u = M.U(s, 'adh'), t = M.clk(s, 'adh'); a = M.adhAt(u);
      ch.forEach(m => { m.visible = a > 0.05; m.scale.set(1, a + 1e-3, 1); });
      w.begin(); for (let j = 0; j < 12; j++) { const f = frac(t / 2 + j / 12), sd = j % 2 ? 1 : -1, y = 2 + 2 * (j % 4); w.put(X + sd * lerp(0.5, 3.4, f), y, 0.2, 1.3 * ends(f, 0.15) * smooth(0.2, 0.6, a)); } w.end();
      drop.begin(); for (let j = 0; j < 6; j++) { const f = frac(t / 3 + j / 6); drop.put(X + 0.2 * Math.sin(j * 2), lerp(Y1 - 0.5, Y0 + 0.3, f), 0.3, lerp(1.6, 0.9, a) * ends(f, 0.08)); } drop.end(); });
  }

  // ---------- 9.5 the renin–angiotensin–aldosterone system ----------
  {
    const X = ST.raas, by = {};
    const POS = [[-5, 8.6], [-5, 5.6], [-5, 2.6], [0, 2.6], [5, 2.6], [5, 7.4]];
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.RAAS.find(r => r.key === k).name, sub: M.RAAS.find(r => r.key === k).say }));
    const SHAPE = { lowbp: 'slab', renin: 'kidney', ace: 'lung', ang2: 'slab', aldo: 'gland', upbp: 'slab' };
    M.RAAS.forEach((r, i) => { const p = [X + POS[i][0], POS[i][1], 0], sh = SHAPE[r.key];
      if (sh === 'kidney') ball(g(r.key), 0.8, p, { name: "Buah pinggang", s: [0.75, 1.2, 0.6] });
      else if (sh === 'lung') ball(g(r.key), 0.9, p, { name: "Peparu", s: [1.2, 1.1, 0.6] });
      else if (sh === 'gland') { ball(g(r.key), 0.8, [p[0], p[1] - 0.4, 0], { name: "Buah pinggang", s: [0.75, 1.2, 0.6] }); ball(g(r.key), 0.4, [p[0], p[1] + 0.8, 0], { name: "Kelenjar adrenal", s: [1.2, 0.7, 0.8] }); }
      else slab(g(r.key), 2.4, 1.0, 0.5, p, { name: r.name }); });
    const light = lighter(M.RAAS.map(r => meshes(by[r.key])), RED);
    const ar = asm('raasArrows', root, { title: "Rantaian", sub: "setiap langkah mencetuskan yang seterusnya; yang terakhir mematikan yang pertama" });
    const arrows = POS.map((p, i) => { const q = POS[(i + 1) % POS.length], a = arrow(ar, i === POS.length - 1 ? 'blue' : 'dark', { name: "Langkah", r: 0.05, head: 0.35, headR: 0.18 });
      const A = V(X + p[0], p[1], 0.5), B = V(X + q[0], q[1], 0.5), d = B.clone().sub(A), L = d.length(); setArrow(a, A.clone().addScaledVector(d, 1.2 / L), d.multiplyScalar((L - 2.4) / L)); return a; });
    let k = 0;
    labels.push(...M.RAAS.map((r, i) => mark(r.key === 'lowbp' ? "tekanan rendah" : r.key === 'upbp' ? "tekanan naik" : r.key === 'renin' ? "buah pinggang: renin" : r.key === 'ace' ? "paru-paru: ACE" : r.key === 'ang2' ? "angiotensin II" : "adrenal: aldosteron", () => V(X + POS[i][0] - 1.0, POS[i][1] - 1.5, 0), 'tick')),
      mark('feedback', () => V(X - 0.6, 9.4, 0), "vec blue"),
      live(() => V(X - 6, 11.4, 0), () => `${M.RAAS[k].name}: ${M.RAAS[k].say}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'raas', M.RAAS.length).k; light(k); });
  }

  // ---------- 9.6 the bicarbonate buffer and blood pH ----------
  {
    const X = ST.ph, Y = 3;
    const bc = asm('bicarb', root, { title: "Bikarbonat (HCO₃⁻)", sub: "bes: menyerap H⁺" });
    const ca = asm('carbonic', root, { title: "Asid karbonik (H₂CO₃)", sub: "asid: dihasilkan daripada CO₂ dan air" });
    const hb = Array.from({ length: 20 }, (_, i) => still(ball(bc, 0.28, [X - 5 + 0.7 * (i % 5), Y + 0.7 * Math.floor(i / 5), 0], { pal: 'blue', name: "Bikarbonat" })));
    const ha = Array.from({ length: 20 }, (_, i) => still(ball(ca, 0.28, [X + 1.6 + 0.7 * (i % 5), Y + 0.7 * Math.floor(i / 5), 0], { pal: 'red', name: "Asid karbonik" })));
    const sc = asm('phScale', root, { title: "pH darah", sub: `dikekalkan antara ${M.PH_RANGE[0]} dan ${M.PH_RANGE[1]}` });
    const x0 = X - 5, ux = 14, P = ph => x0 + (ph - 6.9) * ux;
    slab(sc, (7.6 - 6.9) * ux, 0.25, 0.4, [P(7.25), Y - 2, 0], { pal: 'board', name: "Skala pH" });
    slab(sc, (M.PH_RANGE[1] - M.PH_RANGE[0]) * ux, 0.35, 0.45, [P((M.PH_RANGE[0] + M.PH_RANGE[1]) / 2), Y - 2, 0.02], { pal: 'blue', name: "Julat normal" });
    const needle = still(stick(sc, V(0, -0.6, 0), V(0, 0.6, 0), 0.08, { pal: 'red', name: "pH sekarang" }));
    let r = M.RATIO, u = 0;
    labels.push(mark('HCO₃⁻', () => V(X - 5.4, Y + 3.6, 0), "vec blue"), mark('H₂CO₃', () => V(X + 1.4, Y + 3.6, 0), "vec red"),
      ...[7.0, 7.2, 7.4, 7.6].map(p => mark(p.toFixed(1), () => V(P(p) - 0.2, Y - 2.8, 0), 'tick')), mark('pH', () => V(P(7.6) + 0.6, Y - 2.8, 0), 'axis'),
      live(() => V(X - 5, Y + 4.8, 0), () => `nisbah ${r.toFixed(0)} : 1, pH = ${M.PKA} + log(${r.toFixed(0)}) = ${M.phOf(r).toFixed(2)}`, 'board'),
      live(() => V(X - 2, Y + 6.0, 0), () => M.phSay(u), 'tick'));
    ups.push(s => { u = M.U(s, 'ph'); r = M.ratioAt(u);
      hb.forEach((m, i) => { m.visible = i < Math.round(r); });
      ha.forEach((m, i) => { m.visible = i < 1; });
      needle.position.set(P(Math.max(6.9, Math.min(7.6, M.phOf(r)))), Y - 2, 0.3); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
