// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Swatches are paper tiles; a color's value, tint or tone is a transparent film laid over a tile (white paper, grey,
// black ink), so every mix in the figure is a real blend. The wheel is cut from card, each segment in its own real hue
// (engine/colors.js HUES: this chapter's subject is colour); lights add on black and inks multiply on white, so each
// overlap shows the color it makes. Colour code: on the wheels each hue is itself, and the chosen segments lift, joined
// by ink lines; elsewhere red is the color the page is about (the swatch, the accent, the screen color out of print's
// range) and blue the second hue (the cool side, the unifying family, the screen's range); orange and red are warmth.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { dims: 0, wheel: 40, scheme: 80, tts: 120, mix: 160, temp: 200, albers: 240, grey: 280, emph: 320, gamut: 360 };

const TAU = 2 * Math.PI, { smooth, lerp } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V(), T2 = V();

// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat } = {}) => part(parent, box(w, h, d, 0.05), { pal, tone, name, pos, ex, mat });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
// a light that adds to what is under it, or an ink that multiplies it (premultiplied: three.js needs it for multiply)
const blendMat = (pal, blending) => { const m = fader(pal, 1); m.blending = blending; m.premultipliedAlpha = true; return m; };
const setO = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.004; };
// a swatch: an opaque tile with films over it, in a group (so it can lift); layers [[pal, opacity], …], the first opaque.
// shape: 'sq' a w × h tile, 'disc' a disc of diameter w
function swatch(parent, w, h, pos, layers, { name, tone = 'mid', shape = 'sq' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const geo = (d, k) => shape === 'disc' ? cyl(w / 2 * k, d, 48) : box(w * k, h * k, d, 0.04);
  const rot = shape === 'disc' ? [Math.PI / 2, 0, 0] : undefined;
  part(g, geo(0.14, 1), { pal: layers[0][0], tone, name, rot });
  g.films = layers.slice(1).map(([pal, o], i) => { const m = part(g, geo(0.03, 0.999), { pal, tone: 'faint', name, rot, pos: [0, 0, 0.09 + 0.035 * i], mat: fader(pal, o) }); setO(m, o); return m; });
  return g;
}
// a flat shape cut out of paper, given depth and centred on z
const cut = (poly, depth, bevel = 0.06) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 }).translate(0, 0, -depth / 2);
const arcPoly = (r0, r1, a0, a1, n = 16) => [...Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r1 * Math.cos(a), r1 * Math.sin(a)]; }),
  ...Array.from({ length: n + 1 }, (_, i) => { const a = a1 - (a1 - a0) * i / n; return [r0 * Math.cos(a), r0 * Math.sin(a)]; })];
// the wheel: twelve segments, each in its own hue; each segment moves itself (lifts)
function wheel(parent, C, { r0 = 2.2, r1 = 4.2, name = "順化" } = {}) {
  const half = Math.PI / M.N - 0.03;
  return M.HUES.map((h, i) => {
    const a = M.angleOf(i), m = part(parent, cut(arcPoly(r0, r1, a - half, a + half), 0.3), { pal: h.name, name: `${name}: ${h.name}`, pos: C.toArray() });
    m.userData.home = null; return m;
  });
}
const onWheel = (C, i, r, z = 0, out = V()) => out.set(C.x + r * Math.cos(M.angleOf(i)), C.y + r * Math.sin(M.angleOf(i)), C.z + z);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.1: hue, value and saturation, three dials turned one at a time ----------
  {
    const X = ST.dims, SW = V(X, 6.4, 0), HC = V(X - 6.6, 0.6, 0), VX = X, SX = X + 5.2, SY = 0.6;
    const sw = asm('swatch', root, { title: "色塊", sub: "一個顏色：某個色相、某個明度、某個彩度" });
    const s0 = swatch(sw, 4.4, 2.8, SW.toArray(), [['dark', 1], ...M.DIM_HUES.map(h => [h, 0]), ['paper', 0], ['ink', 0]], { name: "色塊" });
    const hd = asm('hueDial', root, { title: "順化", sub: "哪個色彩家族：色相環上的一個位置" });
    wheel(hd, HC, { r0: 1.1, r1: 2.1 });
    const ptr = arrow(hd, 'ink', { r: 0.05, head: 0.4, headR: 0.17, name: "色相指針" });
    const vs = asm('valueScale', root, { title: "數值", sub: "多亮或多暗：從近黑到白的九階" });
    const stepY = k => -1.8 + (k - 1) * 0.6;
    for (let k = 1; k <= M.STEPS; k++) swatch(vs, 1.1, 0.52, [VX, stepY(k), 0], [['paper', 1], ['ink', M.stepInk(k)]], { name: `明度階 ${k}` });
    const vp = arrow(vs, 'ink', { r: 0.05, head: 0.36, headR: 0.15, name: "明度指針" });
    const ss = asm('satStrip', root, { title: "飽和", sub: "多強烈：從純色相降到同明度的灰" });
    const SAT = [1, 0.75, 0.5, 0.25, 0], satX = j => SX + (j - 2) * 1.0;
    // each step: white paper, an ink film to the hue's own lightness (the grey), the hue's films over it at that saturation
    const strip = SAT.map((a, j) => swatch(ss, 0.9, 1.1, [satX(j), SY, 0], [['paper', 1], ['ink', 0], ...M.DIM_HUES.map(h => [h, 0])], { name: "彩度階" }));
    const sp = arrow(ss, 'ink', { r: 0.05, head: 0.36, headR: 0.15, name: "彩度指針" });
    let d = M.dimsAt(0);
    labels.push(mark('hue', () => V(HC.x, HC.y - 3.1, 0)), mark('value', () => V(VX, stepY(1) - 1.0, 0)), mark('saturation', () => V(SX, SY - 1.8, 0)),
      mark('red', () => onWheel(HC, M.RED, 3.0), "vec red"), mark('blue', () => onWheel(HC, M.BLUE, 3.1), "vec blue"), mark('yellow', () => onWheel(HC, 0, 2.5), 'mark'),
      mark("9 白", () => V(VX + 1.6, stepY(9), 0), 'tick'), mark("1 黑", () => V(VX + 1.7, stepY(1), 0), 'tick'), mark('5', () => V(VX + 1.0, stepY(5), 0), 'tick'),
      mark('100%', () => V(satX(0) + 0.3, SY + 0.95, 0), 'tick'), mark("0%：灰", () => V(satX(4) + 0.6, SY + 0.95, 0), 'tick'),
      live(() => V(SW.x - 2.2, SW.y + 2.05, 0), () => `${d.sat < 0.02 ? 'grey' : d.name}${d.tint > 0.01 ? " + 白" : d.shade > 0.01 ? " + 黑" : ''}：${d.phase} 改變`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'dims'); d = M.dimsAt(u);
      const f = s0.films, n = M.DIM_HUES.length; d.films.forEach((o, j) => setO(f[j], o)); setO(f[n], d.tint); setO(f[n + 1], d.shade);
      const a = M.angleOf(d.pos); setArrow(ptr, HC.clone().setZ(0.4), T1.set(Math.cos(a), Math.sin(a), 0).multiplyScalar(2.0));
      const y = lerp(stepY(1), stepY(9), (d.step - 1) / (M.STEPS - 1)); setArrow(vp, T2.set(VX - 1.9, y, 0.3), V(1.1, 0, 0));
      strip.forEach((g, j) => { setO(g.films[0], d.greyInk); M.hueFilms(d.pos, SAT[j]).forEach((o, k) => setO(g.films[1 + k], o)); });
      setArrow(sp, V(lerp(satX(4), satX(0), d.sat), SY - 1.5, 0.3), V(0, 0.8, 0));
    });
  }

  // ---------- 3.2 the wheel: primaries, then the secondaries mixed from them, then the tertiaries ----------
  {
    const X = ST.wheel, C = V(X, 1, 0);
    const wh = asm('wheel', root, { title: "色相環", sub: "十二個色相，每一個都用它自己的顏色" });
    const segs = wheel(wh, C);
    const ml = asm('mixlines', root, { title: "什麼調出什麼", sub: "每個新色相位在調出它的兩個色相之間" });
    const rods = Array.from({ length: 12 }, () => rod(ml, { r: 0.06, pal: 'ink', name: "調自" }));
    let st = { k: 0, u: 0 };
    labels.push(...M.HUES.map((h, i) => mark(h.name, () => onWheel(C, i, 5.0 + (i % 3 ? 0.3 : 0)), 'mark')),
      live(() => V(X - 5, C.y + 6.4, 0), () => [`primaries: ${M.ofOrder(0).map(M.hue).join(', ')}`, "間色：兩個原色混合", "再間色：一個原色與一個間色"][st.k], 'board'));
    ups.push(s => {
      st = M.cycle(s, 'wheel', 3); const e = M.wheelU(st.u), on = M.ofOrder(st.k);
      segs.forEach((m, i) => { m.position.z = M.HUES[i].order === st.k ? 0.9 * e : M.HUES[i].order < st.k ? 0.25 : 0; });
      const pairs = st.k === 0 ? on.map((i, j) => [i, on[(j + 1) % on.length]]) : on.flatMap(i => M.parents(i).map(p => [p, i]));
      rods.forEach((m, j) => { const p = pairs[j]; if (!p || e < 0.05) { m.visible = false; return; }
        onWheel(C, p[0], 3.2, 0.5, T1); onWheel(C, p[1], 3.2, 0.5 + 0.9 * e, T2); setRod(m, T1, T1.clone().lerp(T2, e)); });
    });
  }

  // ---------- 3.3 relationships: positions on the wheel, keyed on red ----------
  {
    const X = ST.scheme, C = V(X, 1, 0);
    const wh = asm('wheel2', root, { title: "輪子", sub: "這些關係是環上的位置，與色相無關" });
    const segs = wheel(wh, C);
    const sc = asm('scheme', root, { title: "配色", sub: "選了哪些位置，以及它們構成的形狀" });
    const rods = Array.from({ length: 3 }, () => rod(sc, { r: 0.07, pal: 'ink', name: "配色" }));
    const lad = new THREE.Group(); lad.position.set(X + 6.6, 1, 0); sc.add(lad);
    M.MONO.forEach(([pal, o], j) => swatch(lad, 1.3, 0.8, [0, 2.5 - j * 1.0, 0], o ? [['red', 1], [pal, o]] : [['red', 1]], { name: "單色：紅" }));
    let sch = M.SCHEMES[0], e = 0;
    labels.push(...[0, 1, 2].map(j => live(() => sch.at[j] !== undefined && e > 0.5 ? onWheel(C, sch.at[j], 5.3) : null, () => M.hue(sch.at[j]), j ? 'mark' : "vec red")),
      live(() => V(X - 5, C.y + 6.4, 0), () => `${sch.name}: ${sch.text}`, 'board'),
      ...['tint', '', 'pure', 'tone', 'shade', ''].map((t, j) => live(() => t && sch.key === 'mono' && e > 0.5 ? V(X + 8.0, 3.5 - j * 1.0, 0) : null, () => t, 'mark')));
    ups.push((s, look) => {
      sch = M.schemeOf(s, (look.near || 0) > 0.5); e = ends(sch.u, 0.12);
      segs.forEach((m, i) => { m.position.z = sch.at.includes(i) ? 0.9 * e : 0; });
      const pts = sch.at.map(i => onWheel(C, i, 3.2, 1.0, V())), pairs = sch.key === 'analog' ? [[1, 0], [1, 2]] : pts.length === 2 ? [[0, 1]] : pts.length === 3 ? [[0, 1], [1, 2], [2, 0]] : [];
      rods.forEach((m, j) => { const p = pairs[j]; if (!p || e < 0.05) { m.visible = false; return; } setRod(m, pts[p[0]], pts[p[0]].clone().lerp(pts[p[1]], e)); });
      const mono = sch.key === 'mono' ? e : 0; lad.visible = mono > 0.02; lad.scale.setScalar(Math.max(mono, 0.02));
    });
  }

  // ---------- 3.4 tints, shades and tones: red with white, black or grey added in steps ----------
  {
    const X = ST.tts, rowY = r => 3.2 - r * 2.2, colX = j => X - 4 + j * 2;
    const rows = M.MIXES.map((mx, r) => {
      const g = asm(mx.key, root, { title: mx.name, sub: `紅色加入 ${mx.adds}：${mx.does}` });
      return M.AMOUNTS.map((a, j) => swatch(g, 1.6, 1.3, [colX(j), rowY(r), 0], a ? [['red', 1], [mx.film, a]] : [['red', 1]], { name: `${mx.name}：紅 + ${Math.round(100 * a)}% ${mx.adds}` }));
    });
    let t = { row: 0, j: 0 };
    labels.push(...M.MIXES.map((mx, r) => mark(`${mx.name.toLowerCase()}: + ${mx.adds}`, () => V(colX(0) - 1.3, rowY(r), 0), 'tick')),
      ...M.AMOUNTS.map((a, j) => mark(`${Math.round(100 * a)}%`, () => V(colX(j) + 0.3, rowY(0) + 1.1, 0), 'tick')),
      live(() => V(colX(t.j), rowY(t.row) - 1.05, 0.8), () => `<i>L</i>* ${Math.round(M.MIX_L[t.row][t.j])}`, "vec red"));
    ups.push(s => {
      t = M.ttsAt(s); const e = ends(t.u, 0.05);
      rows.forEach((row, r) => row.forEach((g, j) => { g.position.z = r === t.row && j === t.j ? 0.7 * e : 0; }));
    });
  }

  // ---------- 3.5 mixing: three lights on black add toward white; three inks on white subtract toward black ----------
  {
    const X = ST.mix, AC = V(X - 4.7, 1.2, 0), SC = V(X + 4.7, 1.2, 0), dir = i => { const a = Math.PI / 2 + i * TAU / 3; return [Math.cos(a), Math.sin(a)]; };
    const ad = asm('additive', root, { title: "加法混色：光", sub: "黑底上的紅、綠、藍光相加，趨向白色（螢幕）" });
    slab(ad, 8.6, 8.6, 0.2, [AC.x, AC.y, -0.15], { pal: 'ink', name: "黑暗" });
    const lights = [0, 1, 2].map(i => part(ad, cyl(M.MIX.r, 0.04, 64), { name: `${M.ADD.names[i]} 光`, rot: [Math.PI / 2, 0, 0], pos: [AC.x, AC.y, 0.05 + 0.05 * i], mat: blendMat(M.ADD.pal[i], THREE.AdditiveBlending), tone: 'lo' }));
    const sb = asm('subtractive', root, { title: "減法混色：油墨", sub: "白底上的青、洋紅、黃向黑色疊減（印刷）" });
    slab(sb, 8.6, 8.6, 0.2, [SC.x, SC.y, -0.15], { pal: 'paper', name: "白紙" });
    const inks = [0, 1, 2].map(i => part(sb, cyl(M.MIX.r, 0.04, 64), { name: `${M.SUB.names[i]} 墨`, rot: [Math.PI / 2, 0, 0], pos: [SC.x, SC.y, 0.05 + 0.05 * i], mat: blendMat(M.SUB.pal[i], THREE.MultiplyBlending), tone: 'lo' }));
    [...lights, ...inks].forEach(m => { m.userData.home = null; });
    let dd = M.MIX.far;
    const names = (C, set, k) => [
      ...[0, 1, 2].map(i => live(() => V(C.x + dir(i)[0] * (dd + M.MIX.r + 0.35), C.y + dir(i)[1] * (dd + M.MIX.r + 0.35), 0.4), () => set.names[i], k)),
      ...[0, 1, 2].map(i => live(() => M.pairOn(dd) ? V(C.x + (dir(i)[0] + dir(i + 1)[0]) * Math.max(dd, 1.3), C.y + (dir(i)[1] + dir(i + 1)[1]) * Math.max(dd, 1.3), 0.4) : null, () => set.pairs[i], 'mark')),
      live(() => M.allOn(dd) ? V(C.x, C.y, 0.4) : null, () => set.all, 'mark')];
    labels.push(...names(AC, M.ADD, 'mark'), ...names(SC, M.SUB, 'tick'),
      mark("加法：色光（RGB）", () => V(AC.x - 4.3, AC.y + 5.0, 0), 'board'), mark("減法：油墨（CMY）", () => V(SC.x - 4.3, SC.y + 5.0, 0), 'board'));
    ups.push(s => {
      dd = M.mixD(M.U(s, 'mix'));
      [lights, inks].forEach((set, k) => set.forEach((m, i) => { const C = k ? SC : AC; m.position.set(C.x + dir(i)[0] * dd, C.y + dir(i)[1] * dd, 0.05 + 0.05 * i); }));
    });
  }

  // ---------- 3.6 temperature: warm hues seem to come forward from the picture plane, cool ones to sink behind it ----------
  {
    const X = ST.temp, Y = 2;
    const pl = asm('plane', root, { title: "畫面平面", sub: "平坦的表面：每個色塊其實都在上面" });
    part(pl, box(12, 6.4, 0.08, 0.04), { pal: 'paper', name: "畫面", pos: [X, Y, 0], mat: fader('paper', 0.55), tone: 'lo' });
    const SQ = [{ x: -4.2, l: [['orange', 1]], warm: 1, n: 'orange' }, { x: -1.5, l: [['red', 1]], warm: 1, n: 'red' }, { x: 1.5, l: [['blue', 1], ['paper', 0.45]], warm: 0, n: "淺藍" }, { x: 4.2, l: [['blue', 1]], warm: 0, n: 'blue' }];
    const wm = asm('warm', root, { title: "暖色相", sub: "紅、橙、黃：看起來向前突出" }), cl = asm('cool', root, { title: "冷色相", sub: "藍、綠、紫：看起來向後退" });
    const ghosts = SQ.map(q => {
      const g = q.warm ? wm : cl; swatch(g, 2.1, 2.1, [X + q.x, Y, 0.1], q.l, { name: `在畫面上的 ${q.n}` });
      const gh = part(g, box(2.1, 2.1, 0.04, 0.04), { pal: q.l[0][0], name: `${q.n}：看起來所在的位置`, mat: fader(q.l[0][0], 0.3), tone: 'lo' }); gh.userData.home = null;
      return gh;
    });
    const arrows = SQ.map(q => arrow(q.warm ? wm : cl, q.warm ? 'red' : 'blue', { r: 0.04, head: 0.3, headR: 0.13, name: q.warm ? "前進" : "後退" }));
    let e = 0;
    labels.push(mark("暖色：前進", () => V(X - 2.9, Y + 4.0, M.TEMP.depth), "vec red"), mark("冷色：後退", () => V(X + 2.9, Y + 4.0, -M.TEMP.depth), "vec blue"),
      mark("畫面平面", () => V(X + 6.4, Y - 3.6, 0), 'tick'));
    ups.push(s => {
      e = M.tempU(M.U(s, 'temp'));
      SQ.forEach((q, i) => { const z = (q.warm ? 1 : -1) * M.TEMP.depth * e; ghosts[i].position.set(X + q.x, Y, z + (q.warm ? 0.2 : -0.1)); setO(ghosts[i], 0.35 * smooth(0, 0.15, e));
        setArrow(arrows[i], V(X + q.x, Y + 1.4, 0.15), V(0, 0, z)); });
    });
  }

  // ---------- 3.7 simultaneous contrast: one grey on black and on white (Albers) ----------
  {
    const X = ST.albers, Y = 2, LX = X - 2.7, RX = X + 2.7;
    const gr = asm('grounds', root, { title: "底色", sub: "左邊是黑，右邊是白" });
    slab(gr, 5.2, 5.2, 0.2, [LX, Y, -0.1], { pal: 'ink', name: "黑底" }); slab(gr, 5.2, 5.2, 0.2, [RX, Y, -0.1], { pal: 'paper', name: "白底" });
    const inn = asm('inners', root, { title: "兩個小方塊", sub: "下一頁是兩個不同的灰；這裡是同一個灰" });
    const sq = [LX, RX].map((x, i) => swatch(inn, 1.7, 1.7, [x, Y, 0.05], [['paper', 1], ['ink', M.ALB.same]], { name: i ? "白底上的灰" : "黑底上的灰" }));
    const br = asm('bridge', root, { title: "橋", sub: "一條同樣顏料的色帶，連接兩個方塊" });
    const halves = [LX, RX].map((x, i) => swatch(br, 2.7, 0.6, [(x + X) / 2, Y, 0.4], [['paper', 1], ['ink', M.ALB.same]], { name: i ? "橋：白底上的灰" : "橋：黑底上的灰" }));
    let two = 0, b = 0;
    labels.push(live(() => V(LX - 2.2, Y - 3.2, 0), () => two > 0.5 ? "較暗的灰，在黑底上" : "同一個灰，在黑底上", 'tick'), live(() => V(RX + 2.4, Y - 3.2, 0), () => two > 0.5 ? "較亮的灰，在白底上" : "同一個灰，在白底上", 'tick'),
      live(() => V(X - 5.2, Y + 3.5, 0), () => b > 0.5 ? (two > 0.5 ? "相接：兩個不同的灰" : "相接：同一個灰") : (two > 0.5 ? "它們看起來相同" : "它們看起來不同"), 'board'));
    ups.push((s, look) => {
      two = look.two || 0; b = M.bridgeU(M.U(s, 'albers'));
      const o = [lerp(M.ALB.same, M.albInk(true)[0], two), lerp(M.ALB.same, M.albInk(true)[1], two)];
      sq.forEach((g, i) => setO(g.films[0], o[i])); halves.forEach((g, i) => { setO(g.films[0], o[i]); g.position.y = lerp(Y - 3.6, Y, b); g.visible = b > 0.01; });
    });
  }

  // ---------- 3.8 value in color: two palettes, before and after, wiped into greyscale ----------
  {
    const X = ST.grey, rowY = [3.8, -0.6], colX = j => X - 3 + j * 3, W = 2.4, H = 1.9;
    const scan = asm('scan', root, { title: "灰階檢查", sub: "每個顏色的黑白影印會呈現什麼：只剩明度" });
    const bar = rod(scan, { r: 0.07, pal: 'ink', name: "灰階濾鏡" });
    const wipes = [M.BEFORE, M.AFTER].flatMap((pal, r) => {
      const g = asm(r ? 'after' : 'before', root, r ? { title: "修改後", sub: "相同的色相，在明度上被拉開（假設）" } : { title: "選擇前", sub: "三個明度幾乎相同的顏色（假設）" });
      return pal.map((p, j) => {
        swatch(g, W, H, [colX(j), rowY[r], 0], p.layers, { name: `${p.name}` });
        const anchor = new THREE.Group(); anchor.position.set(colX(j) - W / 2, rowY[r], 0.3); g.add(anchor);
        const gs = swatch(anchor, W, H, [W / 2, 0, 0], [['paper', 1], ['ink', p.ink]], { name: `灰階中的 ${p.name}` });
        return { anchor, gs, x0: colX(j) - W / 2 };
      });
    });
    let x = 0, k = 0;
    labels.push(mark(`之前：明度相差 ${Math.round(M.spread(M.BEFORE))}`, () => V(X - 4.6, rowY[0] + 1.5, 0), 'board'), mark(`之後：明度相差 ${Math.round(M.spread(M.AFTER))}`, () => V(X - 4.6, rowY[1] + 1.5, 0), 'board'),
      ...[M.BEFORE, M.AFTER].flatMap((pal, r) => pal.map((p, j) => live(() => V(colX(j), rowY[r] - 1.35, 0.4), () => k > (j + 0.5) / 3 ? `<i>L</i>* ${Math.round(p.L)}` : p.name, 'mark'))));
    ups.push(s => {
      k = M.scanU(M.U(s, 'grey')); x = lerp(X - 4.6, X + 4.6, k);
      setRod(bar, V(x, rowY[1] - 1.5, 0.6), V(x, rowY[0] + 1.3, 0.6)); bar.visible = k > 0.005 && k < 0.995;
      wipes.forEach(w => { const f = Math.min(Math.max((x - w.x0) / W, 0), 1); w.anchor.visible = f > 0.005; w.anchor.scale.x = Math.max(f, 0.005); });
    });
  }

  // ---------- 3.9 emphasis, unity and mood: nine shapes on a page, one accent ----------
  {
    const X = ST.emph, Y = 2, P = (c, r) => [X + (c - 1) * 2.8, Y + (1 - r) * 2.6, 0];
    const lo = asm('layout', root, { title: "版面", sub: "九個形狀：一頁是灰色，下一頁是同一個藍色系" });
    slab(lo, 9.4, 8.6, 0.12, [X, Y, -0.2], { pal: 'board', tone: 'lo', name: "這一頁" });
    const dims = { sq: [1.6, 1.6, 'sq'], disc: [1.7, 1.7, 'disc'], bar: [2.2, 0.8, 'sq'] };
    const shapes = M.SHAPES.map(([c, r, k], i) => swatch(lo, dims[k][0], dims[k][1], P(c, r), [['base', 1], ['blue', 0]], { name: "一個形狀", shape: dims[k][2] }));
    const ac = asm('accent', root, { title: "重點色", sub: "唯一高彩度的紅：視覺焦點" });
    const caps = M.SHAPES.map(([c, r, k], i) => { const g = swatch(ac, dims[k][0], dims[k][1], P(c, r), [['red', 1]], { name: "重點色", shape: dims[k][2] }); g.position.z = 0.22; return g; });
    let st = { k: 0 }, uni = 0;
    labels.push(live(() => { const p = P(...M.SHAPES[M.ACCENT[st.k]]); return V(p[0], p[1] - 1.35, 0.6); }, () => "視覺焦點", "vec red"),
      live(() => V(X - 4.6, Y + 5.0, 0), () => uni > 0.5 ? "統一：重複同一個色相系；冷靜、平穩" : "強調：中性色中的一個重點色", 'board'));
    ups.push((s, look) => {
      st = M.cycle(s, 'emph', M.ACCENT.length); uni = look.uni || 0; const e = ends(st.u, 0.12);
      shapes.forEach((g, i) => setO(g.films[0], M.UNITY[i] * uni));
      caps.forEach((g, i) => { const on = i === M.ACCENT[st.k] ? e : 0; g.visible = on > 0.02; g.scale.setScalar(Math.max(on, 0.02)); });
    });
  }

  // ---------- 3.10 screen and print: the range each can show (schematic) ----------
  {
    const X = ST.gamut, S = 9.4, P = ([x, y], z = 0) => V(X - 4.4 + S * x, -2.2 + S * y, z);
    const vi = asm('visible', root, { title: "我們能看見的所有顏色", sub: "最外圈的輪廓（示意）" });
    slab(vi, 10, 9.6, 0.12, [X, 2.4, -0.2], { pal: 'board', tone: 'faint', name: "圖解" });
    part(vi, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(M.VISIBLE.map(p => P(p, 0.05)), true, 'centripetal'), 160, 0.05, 8, true), { pal: 'dark', name: "可見的顏色" });
    const poly = (g, pts, pal, o, name) => {
      const shape = new THREE.Shape(pts.map(p => { const q = P(p); return new THREE.Vector2(q.x, q.y); }));
      part(g, new THREE.ShapeGeometry(shape), { pal, name, mat: fader(pal, o), tone: 'faint', pos: [0, 0, 0.02] });
      pts.forEach((p, i) => setRod(rod(g, { r: 0.06, pal, name }), P(p, 0.08), P(pts[(i + 1) % pts.length], 0.08)));
    };
    poly(asm('rgb', root, { title: "螢幕：RGB", sub: "紅、綠、藍光能混出的顏色" }), M.RGB, 'blue', 0.16, "RGB 色域");
    poly(asm('cmyk', root, { title: "印刷：CMYK", sub: "青、洋紅、黃、黑墨能印出的顏色" }), M.CMYK, 'ink', 0.14, "CMYK 色域");
    const dt = asm('swatchDot', root, { title: "一個螢幕顏色", sub: "一定在 RGB 之內；只有部分時候在 CMYK 之內" });
    const red = dot(dt, { r: 0.24, pal: 'red', name: "螢幕顏色" }), ghost = dot(dt, { r: 0.2, pal: 'dark', name: "印得出來的" }), ga = arrow(dt, 'ink', { r: 0.035, head: 0.24, headR: 0.1, name: "移到印刷範圍內" });
    [red, ghost].forEach(m => { m.userData.home = null; });
    let p = [0, 0];
    labels.push(mark("可見的顏色", () => P([0.2, 0.9]), 'mark'), mark("螢幕：RGB", () => P([0.82, 0.36]), "vec blue"), mark("印刷：CMYK", () => P([0.33, 0.485], 0.2), 'mark'), mark('schematic', () => P([0.85, 0.85]), 'tick'));
    ups.push(s => {
      p = M.gamutDot(M.U(s, 'gamut')); const q = M.nearest(M.CMYK, p), out = !M.inside(M.CMYK, p);
      red.position.copy(P(p, 0.35)); ghost.visible = out; ghost.position.copy(P(q, 0.3));
      setArrow(ga, P(p, 0.35), out ? P(q, 0.35).sub(P(p, 0.35)) : V(), out ? 1 : 0);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
