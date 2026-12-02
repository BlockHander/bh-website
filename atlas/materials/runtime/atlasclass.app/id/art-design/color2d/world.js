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
function wheel(parent, C, { r0 = 2.2, r1 = 4.2, name = "Hue" } = {}) {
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
    const sw = asm('swatch', root, { title: "Contoh warna", sub: "satu warna: sebuah rona, pada suatu nilai, pada suatu saturasi" });
    const s0 = swatch(sw, 4.4, 2.8, SW.toArray(), [['dark', 1], ...M.DIM_HUES.map(h => [h, 0]), ['paper', 0], ['ink', 0]], { name: "Contoh warna" });
    const hd = asm('hueDial', root, { title: "Hue", sub: "keluarga warna yang mana: posisi di sekeliling roda" });
    wheel(hd, HC, { r0: 1.1, r1: 2.1 });
    const ptr = arrow(hd, 'ink', { r: 0.05, head: 0.4, headR: 0.17, name: "Penunjuk rona" });
    const vs = asm('valueScale', root, { title: "Nilai", sub: "seberapa terang atau gelap: sembilan tingkat dari hampir hitam ke putih" });
    const stepY = k => -1.8 + (k - 1) * 0.6;
    for (let k = 1; k <= M.STEPS; k++) swatch(vs, 1.1, 0.52, [VX, stepY(k), 0], [['paper', 1], ['ink', M.stepInk(k)]], { name: `Nilai tingkat ${k}` });
    const vp = arrow(vs, 'ink', { r: 0.05, head: 0.36, headR: 0.15, name: "Penunjuk nilai" });
    const ss = asm('satStrip', root, { title: "Kejenuhan", sub: "seberapa intens: dari rona murni sampai abu-abu bernilai sama" });
    const SAT = [1, 0.75, 0.5, 0.25, 0], satX = j => SX + (j - 2) * 1.0;
    // each step: white paper, an ink film to the hue's own lightness (the grey), the hue's films over it at that saturation
    const strip = SAT.map((a, j) => swatch(ss, 0.9, 1.1, [satX(j), SY, 0], [['paper', 1], ['ink', 0], ...M.DIM_HUES.map(h => [h, 0])], { name: "Tingkat saturasi" }));
    const sp = arrow(ss, 'ink', { r: 0.05, head: 0.36, headR: 0.15, name: "Penunjuk saturasi" });
    let d = M.dimsAt(0);
    labels.push(mark('hue', () => V(HC.x, HC.y - 3.1, 0)), mark('value', () => V(VX, stepY(1) - 1.0, 0)), mark('saturation', () => V(SX, SY - 1.8, 0)),
      mark('red', () => onWheel(HC, M.RED, 3.0), "vec red"), mark('blue', () => onWheel(HC, M.BLUE, 3.1), "vec blue"), mark('yellow', () => onWheel(HC, 0, 2.5), 'mark'),
      mark("9 putih", () => V(VX + 1.6, stepY(9), 0), 'tick'), mark("1 hitam", () => V(VX + 1.7, stepY(1), 0), 'tick'), mark('5', () => V(VX + 1.0, stepY(5), 0), 'tick'),
      mark('100%', () => V(satX(0) + 0.3, SY + 0.95, 0), 'tick'), mark("0%: abu-abu", () => V(satX(4) + 0.6, SY + 0.95, 0), 'tick'),
      live(() => V(SW.x - 2.2, SW.y + 2.05, 0), () => `${d.sat < 0.02 ? 'grey' : d.name}${d.tint > 0.01 ? " + putih" : d.shade > 0.01 ? " + hitam" : ''}: ${d.phase} berubah`, 'board'));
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
    const wh = asm('wheel', root, { title: "Roda warna", sub: "dua belas rona, masing-masing dengan warnanya sendiri" });
    const segs = wheel(wh, C);
    const ml = asm('mixlines', root, { title: "Apa dicampur dari apa", sub: "tiap rona baru berada di antara dua rona asal campurannya" });
    const rods = Array.from({ length: 12 }, () => rod(ml, { r: 0.06, pal: 'ink', name: "Dicampur dari" }));
    let st = { k: 0, u: 0 };
    labels.push(...M.HUES.map((h, i) => mark(h.name, () => onWheel(C, i, 5.0 + (i % 3 ? 0.3 : 0)), 'mark')),
      live(() => V(X - 5, C.y + 6.4, 0), () => [`primaries: ${M.ofOrder(0).map(M.hue).join(', ')}`, "sekunder: dua primer dicampur", "tersier: satu primer dan satu sekunder"][st.k], 'board'));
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
    const wh = asm('wheel2', root, { title: "Roda", sub: "hubungan-hubungan itu adalah posisi di roda, apa pun ronanya" });
    const segs = wheel(wh, C);
    const sc = asm('scheme', root, { title: "Skema", sub: "posisi mana yang dipilih, dan bentuk yang dibuatnya" });
    const rods = Array.from({ length: 3 }, () => rod(sc, { r: 0.07, pal: 'ink', name: "Skema" }));
    const lad = new THREE.Group(); lad.position.set(X + 6.6, 1, 0); sc.add(lad);
    M.MONO.forEach(([pal, o], j) => swatch(lad, 1.3, 0.8, [0, 2.5 - j * 1.0, 0], o ? [['red', 1], [pal, o]] : [['red', 1]], { name: "Monokromatik: merah" }));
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
      const g = asm(mx.key, root, { title: mx.name, sub: `merah dengan tambahan ${mx.adds}: ${mx.does}` });
      return M.AMOUNTS.map((a, j) => swatch(g, 1.6, 1.3, [colX(j), rowY(r), 0], a ? [['red', 1], [mx.film, a]] : [['red', 1]], { name: `${mx.name}: merah + ${Math.round(100 * a)}% ${mx.adds}` }));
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
    const ad = asm('additive', root, { title: "Pencampuran aditif: cahaya", sub: "cahaya merah, hijau, dan biru di atas hitam bertambah menuju putih (layar)" });
    slab(ad, 8.6, 8.6, 0.2, [AC.x, AC.y, -0.15], { pal: 'ink', name: "Gelap" });
    const lights = [0, 1, 2].map(i => part(ad, cyl(M.MIX.r, 0.04, 64), { name: `cahaya ${M.ADD.names[i]}`, rot: [Math.PI / 2, 0, 0], pos: [AC.x, AC.y, 0.05 + 0.05 * i], mat: blendMat(M.ADD.pal[i], THREE.AdditiveBlending), tone: 'lo' }));
    const sb = asm('subtractive', root, { title: "Pencampuran subtraktif: tinta", sub: "sian, magenta, dan kuning di atas putih mengurangi menuju hitam (cetak)" });
    slab(sb, 8.6, 8.6, 0.2, [SC.x, SC.y, -0.15], { pal: 'paper', name: "Kertas putih" });
    const inks = [0, 1, 2].map(i => part(sb, cyl(M.MIX.r, 0.04, 64), { name: `tinta ${M.SUB.names[i]}`, rot: [Math.PI / 2, 0, 0], pos: [SC.x, SC.y, 0.05 + 0.05 * i], mat: blendMat(M.SUB.pal[i], THREE.MultiplyBlending), tone: 'lo' }));
    [...lights, ...inks].forEach(m => { m.userData.home = null; });
    let dd = M.MIX.far;
    const names = (C, set, k) => [
      ...[0, 1, 2].map(i => live(() => V(C.x + dir(i)[0] * (dd + M.MIX.r + 0.35), C.y + dir(i)[1] * (dd + M.MIX.r + 0.35), 0.4), () => set.names[i], k)),
      ...[0, 1, 2].map(i => live(() => M.pairOn(dd) ? V(C.x + (dir(i)[0] + dir(i + 1)[0]) * Math.max(dd, 1.3), C.y + (dir(i)[1] + dir(i + 1)[1]) * Math.max(dd, 1.3), 0.4) : null, () => set.pairs[i], 'mark')),
      live(() => M.allOn(dd) ? V(C.x, C.y, 0.4) : null, () => set.all, 'mark')];
    labels.push(...names(AC, M.ADD, 'mark'), ...names(SC, M.SUB, 'tick'),
      mark("aditif: cahaya (RGB)", () => V(AC.x - 4.3, AC.y + 5.0, 0), 'board'), mark("subtraktif: tinta (CMY)", () => V(SC.x - 4.3, SC.y + 5.0, 0), 'board'));
    ups.push(s => {
      dd = M.mixD(M.U(s, 'mix'));
      [lights, inks].forEach((set, k) => set.forEach((m, i) => { const C = k ? SC : AC; m.position.set(C.x + dir(i)[0] * dd, C.y + dir(i)[1] * dd, 0.05 + 0.05 * i); }));
    });
  }

  // ---------- 3.6 temperature: warm hues seem to come forward from the picture plane, cool ones to sink behind it ----------
  {
    const X = ST.temp, Y = 2;
    const pl = asm('plane', root, { title: "Bidang gambar", sub: "permukaan datar: setiap contoh warna sebenarnya berada di atasnya" });
    part(pl, box(12, 6.4, 0.08, 0.04), { pal: 'paper', name: "Bidang gambar", pos: [X, Y, 0], mat: fader('paper', 0.55), tone: 'lo' });
    const SQ = [{ x: -4.2, l: [['orange', 1]], warm: 1, n: 'orange' }, { x: -1.5, l: [['red', 1]], warm: 1, n: 'red' }, { x: 1.5, l: [['blue', 1], ['paper', 0.45]], warm: 0, n: "biru muda pucat" }, { x: 4.2, l: [['blue', 1]], warm: 0, n: 'blue' }];
    const wm = asm('warm', root, { title: "Rona hangat", sub: "merah, oranye, kuning: tampak maju" }), cl = asm('cool', root, { title: "Rona dingin", sub: "biru, hijau, ungu: tampak mundur" });
    const ghosts = SQ.map(q => {
      const g = q.warm ? wm : cl; swatch(g, 2.1, 2.1, [X + q.x, Y, 0.1], q.l, { name: `${q.n} di bidang` });
      const gh = part(g, box(2.1, 2.1, 0.04, 0.04), { pal: q.l[0][0], name: `${q.n}: tampak berada di mana`, mat: fader(q.l[0][0], 0.3), tone: 'lo' }); gh.userData.home = null;
      return gh;
    });
    const arrows = SQ.map(q => arrow(q.warm ? wm : cl, q.warm ? 'red' : 'blue', { r: 0.04, head: 0.3, headR: 0.13, name: q.warm ? "Maju" : "Mundur" }));
    let e = 0;
    labels.push(mark("hangat: maju", () => V(X - 2.9, Y + 4.0, M.TEMP.depth), "vec red"), mark("dingin: mundur", () => V(X + 2.9, Y + 4.0, -M.TEMP.depth), "vec blue"),
      mark("bidang gambar", () => V(X + 6.4, Y - 3.6, 0), 'tick'));
    ups.push(s => {
      e = M.tempU(M.U(s, 'temp'));
      SQ.forEach((q, i) => { const z = (q.warm ? 1 : -1) * M.TEMP.depth * e; ghosts[i].position.set(X + q.x, Y, z + (q.warm ? 0.2 : -0.1)); setO(ghosts[i], 0.35 * smooth(0, 0.15, e));
        setArrow(arrows[i], V(X + q.x, Y + 1.4, 0.15), V(0, 0, z)); });
    });
  }

  // ---------- 3.7 simultaneous contrast: one grey on black and on white (Albers) ----------
  {
    const X = ST.albers, Y = 2, LX = X - 2.7, RX = X + 2.7;
    const gr = asm('grounds', root, { title: "Latar", sub: "hitam di kiri, putih di kanan" });
    slab(gr, 5.2, 5.2, 0.2, [LX, Y, -0.1], { pal: 'ink', name: "Latar hitam" }); slab(gr, 5.2, 5.2, 0.2, [RX, Y, -0.1], { pal: 'paper', name: "Latar putih" });
    const inn = asm('inners', root, { title: "Dua kotak kecil", sub: "di halaman berikutnya, dua abu-abu yang berbeda; di sini, abu-abu yang sama" });
    const sq = [LX, RX].map((x, i) => swatch(inn, 1.7, 1.7, [x, Y, 0.05], [['paper', 1], ['ink', M.ALB.same]], { name: i ? "Abu-abu di atas putih" : "Abu-abu di atas hitam" }));
    const br = asm('bridge', root, { title: "Jembatan", sub: "jalur dari cat yang sama, menyambung kedua kotak" });
    const halves = [LX, RX].map((x, i) => swatch(br, 2.7, 0.6, [(x + X) / 2, Y, 0.4], [['paper', 1], ['ink', M.ALB.same]], { name: i ? "Jembatan: abu-abu di atas putih" : "Jembatan: abu-abu di atas hitam" }));
    let two = 0, b = 0;
    labels.push(live(() => V(LX - 2.2, Y - 3.2, 0), () => two > 0.5 ? "abu-abu lebih gelap, di atas hitam" : "satu abu-abu, di atas hitam", 'tick'), live(() => V(RX + 2.4, Y - 3.2, 0), () => two > 0.5 ? "abu-abu lebih terang, di atas putih" : "abu-abu yang sama, di atas putih", 'tick'),
      live(() => V(X - 5.2, Y + 3.5, 0), () => b > 0.5 ? (two > 0.5 ? "tersambung: dua abu-abu yang berbeda" : "tersambung: satu abu-abu") : (two > 0.5 ? "tampak sama" : "tampak berbeda"), 'board'));
    ups.push((s, look) => {
      two = look.two || 0; b = M.bridgeU(M.U(s, 'albers'));
      const o = [lerp(M.ALB.same, M.albInk(true)[0], two), lerp(M.ALB.same, M.albInk(true)[1], two)];
      sq.forEach((g, i) => setO(g.films[0], o[i])); halves.forEach((g, i) => { setO(g.films[0], o[i]); g.position.y = lerp(Y - 3.6, Y, b); g.visible = b > 0.01; });
    });
  }

  // ---------- 3.8 value in color: two palettes, before and after, wiped into greyscale ----------
  {
    const X = ST.grey, rowY = [3.8, -0.6], colX = j => X - 3 + j * 3, W = 2.4, H = 1.9;
    const scan = asm('scan', root, { title: "Pemeriksaan skala abu-abu", sub: "apa yang ditunjukkan salinan hitam-putih dari tiap warna: nilainya saja" });
    const bar = rod(scan, { r: 0.07, pal: 'ink', name: "Filter skala abu-abu" });
    const wipes = [M.BEFORE, M.AFTER].flatMap((pal, r) => {
      const g = asm(r ? 'after' : 'before', root, r ? { title: "Setelah revisi", sub: "rona yang sama didorong berjauhan dalam nilai (rekaan)" } : { title: "Sebelum", sub: "tiga warna dengan nilai hampir sama (rekaan)" });
      return pal.map((p, j) => {
        swatch(g, W, H, [colX(j), rowY[r], 0], p.layers, { name: `${p.name}` });
        const anchor = new THREE.Group(); anchor.position.set(colX(j) - W / 2, rowY[r], 0.3); g.add(anchor);
        const gs = swatch(anchor, W, H, [W / 2, 0, 0], [['paper', 1], ['ink', p.ink]], { name: `${p.name} dalam skala abu-abu` });
        return { anchor, gs, x0: colX(j) - W / 2 };
      });
    });
    let x = 0, k = 0;
    labels.push(mark(`sebelum: nilai berselisih ${Math.round(M.spread(M.BEFORE))}`, () => V(X - 4.6, rowY[0] + 1.5, 0), 'board'), mark(`sesudah: nilai berselisih ${Math.round(M.spread(M.AFTER))}`, () => V(X - 4.6, rowY[1] + 1.5, 0), 'board'),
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
    const lo = asm('layout', root, { title: "Tata letak", sub: "sembilan bentuk: abu-abu pada satu halaman, satu keluarga biru pada halaman berikutnya" });
    slab(lo, 9.4, 8.6, 0.12, [X, Y, -0.2], { pal: 'board', tone: 'lo', name: "Halamannya" });
    const dims = { sq: [1.6, 1.6, 'sq'], disc: [1.7, 1.7, 'disc'], bar: [2.2, 0.8, 'sq'] };
    const shapes = M.SHAPES.map(([c, r, k], i) => swatch(lo, dims[k][0], dims[k][1], P(c, r), [['base', 1], ['blue', 0]], { name: "Sebuah bentuk", shape: dims[k][2] }));
    const ac = asm('accent', root, { title: "Aksen", sub: "satu-satunya merah jenuh: titik fokus" });
    const caps = M.SHAPES.map(([c, r, k], i) => { const g = swatch(ac, dims[k][0], dims[k][1], P(c, r), [['red', 1]], { name: "Aksen", shape: dims[k][2] }); g.position.z = 0.22; return g; });
    let st = { k: 0 }, uni = 0;
    labels.push(live(() => { const p = P(...M.SHAPES[M.ACCENT[st.k]]); return V(p[0], p[1] - 1.35, 0.6); }, () => "titik fokus", "vec red"),
      live(() => V(X - 4.6, Y + 5.0, 0), () => uni > 0.5 ? "kesatuan: satu keluarga rona diulang; dingin, tenang" : "penekanan: satu aksen di antara warna netral", 'board'));
    ups.push((s, look) => {
      st = M.cycle(s, 'emph', M.ACCENT.length); uni = look.uni || 0; const e = ends(st.u, 0.12);
      shapes.forEach((g, i) => setO(g.films[0], M.UNITY[i] * uni));
      caps.forEach((g, i) => { const on = i === M.ACCENT[st.k] ? e : 0; g.visible = on > 0.02; g.scale.setScalar(Math.max(on, 0.02)); });
    });
  }

  // ---------- 3.10 screen and print: the range each can show (schematic) ----------
  {
    const X = ST.gamut, S = 9.4, P = ([x, y], z = 0) => V(X - 4.4 + S * x, -2.2 + S * y, z);
    const vi = asm('visible', root, { title: "Semua warna yang bisa kita lihat", sub: "garis luar terluar (skematik)" });
    slab(vi, 10, 9.6, 0.12, [X, 2.4, -0.2], { pal: 'board', tone: 'faint', name: "Diagram" });
    part(vi, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(M.VISIBLE.map(p => P(p, 0.05)), true, 'centripetal'), 160, 0.05, 8, true), { pal: 'dark', name: "Warna yang terlihat" });
    const poly = (g, pts, pal, o, name) => {
      const shape = new THREE.Shape(pts.map(p => { const q = P(p); return new THREE.Vector2(q.x, q.y); }));
      part(g, new THREE.ShapeGeometry(shape), { pal, name, mat: fader(pal, o), tone: 'faint', pos: [0, 0, 0.02] });
      pts.forEach((p, i) => setRod(rod(g, { r: 0.06, pal, name }), P(p, 0.08), P(pts[(i + 1) % pts.length], 0.08)));
    };
    poly(asm('rgb', root, { title: "Layar: RGB", sub: "warna yang bisa dicampur cahaya merah, hijau, dan biru" }), M.RGB, 'blue', 0.16, "Gamut RGB");
    poly(asm('cmyk', root, { title: "Cetak: CMYK", sub: "warna yang bisa dicetak tinta sian, magenta, kuning, dan hitam" }), M.CMYK, 'ink', 0.14, "Gamut CMYK");
    const dt = asm('swatchDot', root, { title: "Sebuah warna layar", sub: "selalu di dalam RGB; di dalam CMYK hanya kadang-kadang" });
    const red = dot(dt, { r: 0.24, pal: 'red', name: "Warna layar" }), ghost = dot(dt, { r: 0.2, pal: 'dark', name: "Yang tercetak" }), ga = arrow(dt, 'ink', { r: 0.035, head: 0.24, headR: 0.1, name: "Bergeser ke rentang cetak" });
    [red, ghost].forEach(m => { m.userData.home = null; });
    let p = [0, 0];
    labels.push(mark("warna yang terlihat", () => P([0.2, 0.9]), 'mark'), mark("layar: RGB", () => P([0.82, 0.36]), "vec blue"), mark("cetak: CMYK", () => P([0.33, 0.485], 0.2), 'mark'), mark('schematic', () => P([0.85, 0.85]), 'tick'));
    ups.push(s => {
      p = M.gamutDot(M.U(s, 'gamut')); const q = M.nearest(M.CMYK, p), out = !M.inside(M.CMYK, p);
      red.position.copy(P(p, 0.35)); ghost.visible = out; ghost.position.copy(P(q, 0.3));
      setArrow(ga, P(p, 0.35), out ? P(q, 0.35).sub(P(p, 0.35)) : V(), out ? 1 : 0);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
