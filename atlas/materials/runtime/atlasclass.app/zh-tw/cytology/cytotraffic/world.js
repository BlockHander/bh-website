// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Membranes are pale slabs, vesicles translucent spheres. Colour code: cargo red; coats, Rabs and t-SNAREs blue; the
// vesicle's own v-SNARE red; dynamin ink.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, glass, sheet, strand, swarm, moving, prng, wob } from '../cyto.js';
import * as M from './model.js';

export const ST = { bud: 0, snare: 24, golgi: 48, secrete: 72, ldl: 96 };
const lerp3 = (a, b, u, out = V()) => out.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);
// n points spread evenly over a unit sphere (a coat's subunits)
const fib = n => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return V(r * Math.cos(a), y, r * Math.sin(a)); });
const vesicle = (g, r, name, op = 0.4) => { const m = moving(part(g, new THREE.SphereGeometry(1, 32, 22), { pal: 'paper', tone: 'mid', name, mat: glass('paper', op) })); m.scale.setScalar(r); m.userData.r = r; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.1: a clathrin-coated pit deepening, pinched off by dynamin, and the coat falling away ----------
  {
    const X = ST.bud, my = 1.2, R = 1;
    card(root, [X, 0], [10, 7.6], -2.6);
    const gm = asm('pm', root, { title: "細胞膜", sub: "上方是細胞外，下方是細胞質基質" });
    for (const s of [-1, 1]) sheet(gm, [X + s * 2.75, my, 0], [4.3, 3.6], "細胞膜", 'base', 0.24);
    const gv = asm('budVesicle', root, { title: "出芽中的囊泡", sub: `直徑約 ${M.BUD.d} nm` });
    const ves = vesicle(gv, R, "囊泡膜", 0.45);
    const cargo = Array.from({ length: 5 }, (_, k) => ball(gv, 'red', 0.13, "貨物受體與它的貨物", 'hi'));
    const gc = asm('clathrin', root, { title: "網格蛋白外被", sub: "三腳複合體組成六邊形和五邊形的籠" });
    const pts = fib(70).filter(p => p.y < 0.55), coat = swarm(gc, new THREE.SphereGeometry(0.11, 10, 8), pts.length, { pal: 'blue', tone: 'mid', name: "網格蛋白三腳複合體", o: [X, 0, 0] });
    const gd = asm('dynamin', root, { title: "發動蛋白", sub: "捏斷頸部的 GTP 酶環" });
    const ring = moving(part(gd, new THREE.TorusGeometry(0.32, 0.09, 10, 28).rotateX(Math.PI / 2), { pal: 'ink', tone: 'hi', name: "發動蛋白" }));
    labels.push(mark('outside', () => V(X - 4, 2.6, 0), 'tick'), mark('cytosol', () => V(X - 4, -2.8, 0), 'tick'), { ...mark('', () => V(X + 1.8, 3.2, 0), 'board'), text: () => M.budStep(cur) });
    let cur = 0;
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.BUD.run), s = u * 5;
      const depth = M.smooth(0.6, 2.6, s), off = M.smooth(3.2, 4.2, s), C = V(X, my - 0.15 - R * (0.2 + 1.1 * depth) - 1.4 * off, 0);
      ves.position.copy(C); grow(ves, M.smooth(0.4, 0.9, s) * (1 - M.smooth(4.75, 5, s)));
      cargo.forEach((b, k) => { const a = -0.5 + k * 0.25, p = V(Math.sin(a * 2.2), -Math.cos(a * 2.2), 0.2).multiplyScalar(0.82); b.position.copy(C).add(p); grow(b, M.smooth(0.1 + 0.1 * k, 0.4 + 0.1 * k, s) * (1 - M.smooth(4.8, 5, s))); });
      const cov = M.smooth(0.4, 2, s), fall = M.smooth(4, 4.6, s);
      coat.begin(); pts.forEach((p, i) => { if ((1 - p.y) / 1.6 < cov) coat.put(C.x + p.x * (1.08 + fall * 1.2), C.y + p.y * (1.08 + fall * 1.2), p.z * (1.08 + fall * 1.2), 1 - fall); }); coat.end();
      ring.position.set(X, C.y + R + 0.05, 0); grow(ring, M.smooth(2.6, 3, s) * (1 - M.smooth(3.4, 3.8, s))); ring.scale.setScalar(Math.max(1e-4, ring.scale.x * (1 - 0.5 * M.smooth(3, 3.3, s))));
    });
  }

  // ---------- 4.2 a vesicle docks: Rab catches it, SNAREs zip, the bilayers fuse ----------
  {
    const X = ST.snare, my = -1.4, R = 0.9;
    card(root, [X, 0], [10, 7.4], -2.6);
    const gm = asm('target', root, { title: "目標膜", sub: "帶有它的 t-SNARE" });
    const left = sheet(gm, [X - 2.6, my, 0], [4.2, 3.4], "目標膜"), right = sheet(gm, [X + 2.6, my, 0], [4.2, 3.4], "目標膜");
    moving(left); moving(right);
    const gv = asm('dockVesicle', root, { title: "運輸囊泡", sub: "它的 v-SNARE（紅色）與目標的 t-SNARE 配對" });
    const ves = vesicle(gv, R, "運輸囊泡", 0.45);
    const load = Array.from({ length: 6 }, () => ball(gv, 'red', 0.12, "運送物", 'hi'));
    const gs = asm('snares', root, { title: "SNARE 束", sub: "一條 v-SNARE 螺旋和三條 t-SNARE 螺旋" });
    const v = strand(gs, 20, 0.06, 'red', "v-SNARE（突觸小泡蛋白）"), t = [0, 1, 2].map(k => strand(gs, 20, 0.06, 'blue', k ? "SNAP-25 螺旋 (t-SNARE)" : "突觸融合蛋白 (t-SNARE)"));
    const gr = asm('rab', root, { title: "Rab 與它的拴繫蛋白", sub: "囊泡上的 Rab-GTP，被拴繫蛋白捕獲" });
    const rab = ball(gr, 'blue', 0.18, 'Rab-GTP'), teth = strand(gr, 16, 0.04, 'dark', "拴繫蛋白", 'mid');
    labels.push(mark('vesicle', () => V(X - 2.4, 2.4, 0), 'tick'), mark('target', () => V(X - 4, my - 0.6, 0), 'tick'), { ...mark('', () => V(X + 1.6, 3.2, 0), 'board'), text: () => M.fuseStep(cur) });
    let cur = 0;
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.SNARE.run), s = u * 5, rand = prng(3);
      const down = M.smooth(0.1, 1.6, s), zip = M.smooth(2, 3, s), fuse = M.smooth(3, 3.7, s);
      const C = V(X, 2.6 - (2.6 - (my + R + 0.35)) * down + -0.6 * zip, 0);
      ves.position.copy(C); grow(ves, M.ends(u, 0.04) * (1 - fuse));
      load.forEach((b, k) => { const a = TAU * k / 6, p = V(0.45 * Math.cos(a), 0.3 * Math.sin(a), 0.2 * Math.sin(2 * a)); b.position.copy(C).add(p); if (fuse > 0) b.position.y -= 2.4 * M.smooth(3.2, 4.5, s) + 0.1 * k; grow(b, M.ends(u, 0.04)); });
      // a fusion pore: the membrane's two halves part where the vesicle was
      left.position.x = X - 2.6 - 0.5 * fuse * (1 - M.smooth(4.3, 4.9, s)); right.position.x = X + 2.6 + 0.5 * fuse * (1 - M.smooth(4.3, 4.9, s));
      const top = C.y - R * 0.6, base = my + 0.15, pull = M.smooth(4, 4.8, s);
      v.set((a, out) => out.set(X - 0.35 + 0.25 * zip + 0.05 * Math.sin(a * 12 + zip * 6), top + (base + 0.5 - top) * a * (0.3 + 0.7 * zip), 0.25));
      t.forEach((m, k) => m.set((a, out) => out.set(X + 0.35 - 0.25 * zip * (1 - pull) + (k - 1) * 0.12 + 0.05 * Math.cos(a * 12 + k), base + (0.6 + 0.6 * zip) * (1 - a), 0.25 + 0.12 * (k - 1))));
      v.visible = s < 4.2; rab.position.copy(C).add(V(-0.75, -0.35, 0.3)); grow(rab, (1 - fuse) * M.ends(u, 0.04));
      teth.set((a, out) => out.set(X - 1.4 + (rab.position.x - X + 1.4) * a, base + 0.1 + (rab.position.y - base - 0.1) * a * M.smooth(0.8, 1.4, s), 0.3)); teth.visible = s > 0.8 && s < 3.4;
    });
  }

  // ---------- 4.3 a Golgi stack: cargo moves cis to trans as the cisternae mature; COPI carries escapees back ----------
  {
    const X = ST.golgi, n = M.GOLGI.n;
    card(root, [X, 0], [10, 7.6], -2.6);
    const gs = asm('stack', root, { title: "高基氏體堆疊", sub: "順面（入口，下方）到反面（出口，上方）" });
    const cis = Array.from({ length: n + 1 }, (_, k) => { const m = moving(part(gs, box(4.4, 0.28, 1.8, 0.14), { pal: k === n - 1 ? 'blue' : 'base', tone: 'mid', name: "高基氏體扁囊" })); return m; });
    const gc = asm('golgiCargo', root, { title: "運送物", sub: "分泌蛋白隨著扁囊成熟而被帶上去" });
    const cargo = Array.from({ length: 6 }, () => ball(gc, 'red', 0.13, "分泌蛋白", 'hi'));
    const gr = asm('retrieval', root, { title: "COPI 回收", sub: "囊泡把高基氏體酵素和逃逸的內質網蛋白帶回去" });
    const back = [0, 1].map(() => vesicle(gr, 0.25, "COPI 囊泡", 0.55));
    const gi = asm('erExit', root, { title: "來自內質網", sub: "COPII 囊泡融合成新的順面扁囊" });
    const er = part(gi, box(5, 0.24, 1.8, 0.1), { pal: 'base', tone: 'lo', name: "內質網出口位點", pos: [X, -3, 0] });
    labels.push(mark('cis', () => V(X - 3, -1.6, 0), 'tick'), mark('trans', () => V(X - 3, 1.7, 0), 'tick'), mark('ER', () => V(X - 3, -3, 0), 'tick'), mark("前往溶酶體、顆粒、細胞表面", () => V(X + 0.4, 3.2, 0), 'tick'));
    const H = 0.75, y0 = -2.1;
    ups.push(st => {
      const u = M.phase(st.c, M.GOLGI.run), p = (u * n) % 1;
      // every cisterna climbs one place per n-th of the run; the top one buds off and a new one forms at the bottom
      cis.forEach((m, k) => { const lvl = k + p; m.position.set(X + 0.1 * Math.sin(k), y0 + lvl * H, 0); const sc = k === n ? 1 - M.ease(p) : k === 0 ? M.ease(p) : 1; m.scale.set(Math.max(sc, 1e-3), 1, 1); m.visible = sc > 0.02; });
      cargo.forEach((b, k) => { const lvl = (u * n + k * n / 6) % n; b.position.set(X - 1.4 + 0.5 * k, y0 + lvl * H + 0.22, 0.4); grow(b, M.smooth(0, 0.3, lvl) * (1 - M.smooth(n - 0.4, n, lvl))); });
      back.forEach((b, k) => { const q = (p + k / 2) % 1; b.position.set(X + 2.6, y0 + (n - 1.5 - 3 * q) * H, 0.2); grow(b, M.ends(q, 0.15)); });
    });
  }

  // ---------- 4.4 secretion: constitutive vesicles fuse all the time; regulated granules wait for a Ca²⁺ signal ----------
  {
    const X = ST.secrete, my = 2;
    card(root, [X, 0], [10.6, 7.6], -2.6);
    const gm = asm('cellEdge', root, { title: "細胞表面", sub: "兩種囊泡都在此融合" });
    sheet(gm, [X, my, 0], [9.6, 3.4], "細胞膜", 'base', 0.24);
    const gc = asm('constitutive', root, { title: "持續性分泌", sub: "每個細胞、隨時進行、不需訊號" });
    const cv = [0, 1, 2].map(() => vesicle(gc, 0.3, "持續性囊泡", 0.5));
    const gg = asm('granules', root, { title: "調節性分泌", sub: "分泌顆粒在膜下等待" });
    const gr = Array.from({ length: 6 }, (_, k) => { const b = vesicle(gg, 0.42, "分泌顆粒（緻密核心）", 0.4); const core = ball(gg, 'red', 0.3, "濃縮的貨物（例如胰島素）", 'mid'); return { b, core, x: X + 0.6 + 0.85 * (k % 3) + 0.4 * (k > 2), y: my - 0.75 - 0.9 * (k > 2) }; });
    const gca = asm('calcium', root, { title: "觸發語", sub: "Ca²⁺ 從 0.1 µM 升到約 1 µM" });
    const ca = swarm(gca, new THREE.SphereGeometry(0.07, 8, 6), 40, { pal: 'blue', tone: 'hi', name: "Ca²⁺", o: [X + 1.8, my - 1.2, 0] });
    const rand = prng(17), cas = Array.from({ length: 40 }, () => [X + 0.2 + rand() * 3.6, my - 0.4 - rand() * 2.4, rand() * 1.2 - 0.6, rand() * TAU]);
    const outs = Array.from({ length: 6 }, () => ball(gg, 'red', 0.12, "被釋放的貨物", 'hi'));
    labels.push(mark('outside', () => V(X - 4.4, 3.1, 0), 'tick'), mark('cytosol', () => V(X - 4.4, -2.8, 0), 'tick'), mark('constitutive', () => V(X - 2.4, -3, 0), 'tick'), mark('regulated', () => V(X + 2, -3, 0), 'tick'));
    ups.push(st => {
      const u = M.phase(st.c, M.SEC.run), trig = M.smooth(0.5, 0.54, u) * (1 - M.smooth(0.62, 0.68, u)), fusing = M.smooth(0.54, 0.66, u);
      cv.forEach((b, k) => { const q = (u * 3 + k / 3) % 1; b.position.set(X - 3.2 + 1.1 * k, -2.6 + (my - 0.3 + 2.6) * M.ease(q / 0.85), 0); grow(b, M.smooth(0, 0.1, q) * (1 - M.smooth(0.85, 0.95, q))); });
      gr.forEach(({ b, core, x, y }, k) => { const go = k < 3 ? fusing : 0; b.position.set(x, y + 0.6 * go, 0); core.position.copy(b.position); const back = M.smooth(0.85, 1, u); grow(b, (1 - go) + back * go); grow(core, (1 - go) + back * go); });
      outs.forEach((o, k) => { const g = gr[k % 3]; o.position.set(g.x + 0.25 * (k > 2 ? 1 : -1), my + 0.5 + 1.2 * M.smooth(0.6, 0.8, u), 0); grow(o, M.smooth(0.6, 0.64, u) * (1 - M.smooth(0.85, 0.92, u))); });
      ca.begin(); cas.forEach(([x, y, z, a]) => ca.put(x + 0.1 * Math.sin(a + TAU * u * 4), y, z, trig)); ca.end();
    });
  }

  // ---------- 4.5 receptor-mediated endocytosis of LDL: pit, vesicle, endosome, receptor recycling, lysosome ----------
  {
    const X = ST.ldl, my = 2.4;
    card(root, [X, 0], [11, 7.8], -2.6);
    const gm = asm('ldlMembrane', root, { title: "細胞膜", sub: "LDL 受體聚集在包被小窩中" });
    sheet(gm, [X, my, 0], [10, 3.4], "細胞膜", 'base', 0.24);
    const gl = asm('ldl', root, { title: "LDL 顆粒", sub: `約 ${M.LDL.d} nm，每個約含 ${M.LDL.esters.toLocaleString('en-US')} 個膽固醇酯` });
    const ldl = [0, 1, 2].map(() => ball(gl, 'red', 0.2, "LDL 顆粒", 'hi'));
    const gr = asm('ldlR', root, { title: "LDL 受體", sub: "反覆使用：約每 10 分鐘往返一趟" });
    const rec = [0, 1, 2].map(() => moving(part(gr, box(0.12, 0.4, 0.12, 0.03), { pal: 'blue', tone: 'hi', name: "LDL 受體" })));
    const ge = asm('endosome', root, { title: "早期內體", sub: `pH 約 ${M.PH.earlyEndo}：LDL 放開它的受體` });
    const endo = vesicle(ge, 0.85, "早期內體", 0.4); endo.position.set(X - 0.2, -0.6, 0); endo.userData.home = endo.position.clone();
    const glys = asm('lysosome', root, { title: "溶體", sub: `pH 約 ${M.PH.lyso}，約有 ${M.HYDROLASES} 種酸性水解酶` });
    const lyso = vesicle(glys, 0.75, "溶體", 0.55); lyso.position.set(X + 3, -2.4, 0);
    part(glys, new THREE.SphereGeometry(0.4, 16, 12), { pal: 'dark', tone: 'lo', name: "酸性水解酶", pos: [X + 3, -2.4, 0], mat: glass('dark', 0.35) });
    const ves = vesicle(gl, 0.45, "包被囊泡", 0.45), back = vesicle(gr, 0.28, "再循環囊泡", 0.5);
    labels.push(mark('outside', () => V(X - 4.6, 3.3, 0), 'tick'), mark('cytosol', () => V(X - 4.6, -3, 0), 'tick'), mark('endosome', () => V(X - 0.2, 0.55, 0.9), 'tick'), mark('lysosome', () => V(X + 3, -1.4, 0.9), 'tick'),
      { ...mark('', () => V(X - 1.6, 3.5, 0), 'board'), text: () => M.ldlStep(cur) });
    let cur = 0;
    const pit = [X - 2.6, my - 0.5, 0], E0 = [X - 0.2, -0.6, 0], L0 = [X + 3, -2.4, 0], top = [X + 2, my - 0.2, 0];
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.LDL.run), s = u * 5;
      // the vesicle: pit → endosome (1–2), then it has fused (hidden)
      lerp3(pit, E0, M.smooth(1, 2, s), ves.position); grow(ves, M.smooth(0.6, 1, s) * (1 - M.smooth(1.9, 2.1, s)));
      ldl.forEach((b, k) => {
        const off = V(-0.25 + 0.25 * k, 0, 0.2);
        if (s < 1) lerp3([pit[0] - 0.8 + 0.8 * k, my + 1.8, 0.2], [pit[0] - 0.25 + 0.25 * k, my - 0.1, 0.2], M.ease(s), b.position);
        else if (s < 2) b.position.copy(ves.position).add(off);
        else if (s < 4) b.position.set(E0[0] - 0.25 + 0.25 * k, E0[1] - 0.25, 0.2);
        else lerp3([E0[0] - 0.25 + 0.25 * k, E0[1] - 0.25, 0.2], [L0[0] - 0.2 + 0.2 * k, L0[1], 0.2], M.ease(s - 4), b.position);
        grow(b, s < 4.6 ? M.ends(u, 0.03) : 1 - M.smooth(4.6, 5, s));
      });
      rec.forEach((r, k) => {
        if (s < 1) r.position.set(pit[0] - 0.25 + 0.25 * k, my - 0.35, 0.2);
        else if (s < 2) r.position.copy(ves.position).add(V(-0.25 + 0.25 * k, 0.3, 0.2));
        else if (s < 3) r.position.set(E0[0] - 0.25 + 0.25 * k, E0[1] + 0.45, 0.2);
        else if (s < 4) lerp3([E0[0], E0[1] + 0.9, 0.2], top, M.ease(s - 3), r.position).add(V(-0.1 + 0.1 * k, 0, 0));
        else lerp3([top[0] - 0.1 + 0.1 * k, top[1] - 0.15, 0.2], [pit[0] - 0.25 + 0.25 * k, my - 0.35, 0.2], M.ease(s - 4), r.position);
      });
      lerp3([E0[0], E0[1] + 0.9, 0], top, M.ease(s - 3), back.position); grow(back, s > 3 && s < 4 ? 1 : 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
