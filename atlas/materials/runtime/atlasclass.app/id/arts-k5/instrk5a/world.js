// The figure: one scene per idea along +x, the camera flying between them page by page. Instruments are plain paper
// solids (the kit's drum, xylophone, fiddle, horn, flute, triangle); waves are tubes on graph paper. Colour code: red is
// what is sounding right now (the family taking its turn, the shaking string, the buzzing lips, the mallet, the wave
// heard, the loudness now); blue the sound spreading out and the second thing (the rings in the air, the ghost of the
// whole crescendo). Opening a breakdown plays it (staff.js sounds()). Every number comes from model.js.
import * as THREE from 'three';
import { sheet, pen, path, drum, xylophone, mallet, fiddle, horn, flute, triangleInst, fader, setO, stroke, setStroke, V } from '../k5a.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve } from '../kit.js';
import { sounds } from '../staff.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, vibrate: 40, strings: 80, brass: 120, timbre: 160, dynamics: 200 };

const cap = s => s[0].toUpperCase() + s.slice(1);
// a clarinet: a dark tube with a small flared bell, lying along +x
function clarinet(parent, { len = 2.6, name = "Klarinet" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.09, len, 16).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name, pos: [len / 2, 0, 0] });
  part(g, cyl(0.09, 0.45, 24, 0.24).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: `${name}: corong`, pos: [len + 0.22, 0, 0] });
  part(g, box(0.25, 0.05, 0.12, 0.02), { pal: 'dark', tone: 'mid', name: `${name}: lidah buluh`, pos: [-0.1, -0.08, 0] });
  return g;
}
// a flat marker under the thing taking its turn
const marker = (parent, w, name) => { const m = part(parent, box(w, 0.08, 0.9, 0.03), { pal: 'red', tone: 'hi', name }); m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: the four families, each taking a turn ----------
  {
    const ox = ST.open, xs = [-6, -2, 2, 6], floor = -1.8;
    const things = M.FAMILIES.map((f, i) => {
      const g = asm(f.key, root, { title: cap(f.name), sub: f.how, sound: { play: f.play, bpm: 100, timbre: f.timbre } });
      const x = ox + xs[i], h = new THREE.Group(); g.add(h); h.position.set(x, 0, 0);
      if (i === 0) { const v = fiddle(h, { s: 0.85 }); v.position.y = floor + 1.17 * 0.85 - 0; }
      if (i === 1) flute(h, { len: 3 }).position.set(-1.5, -0.4, 0);
      if (i === 2) horn(h, { len: 2 }).position.set(-1.6, -0.4, 0);
      if (i === 3) { const d = drum(h, { r: 0.9 }); d.position.y = floor; d.rotation.x = 0.35; }
      mark(f.name, V(x, -2.6, 0.2), 'mark');
      return h;
    });
    const mk = marker(root, 3, "Mendapat gilirannya");
    ups.push(c => {
      const k = M.turn(c, 4), u = M.turnU(c, 4);
      things.forEach((h, i) => h.scale.setScalar(i === k ? 1 + 0.06 * Math.sin(Math.PI * u) : 1));
      mk.position.set(ox + xs[k], floor - 0.15, 0);
    });
  }

  // ---------- MU:Re7 every sound starts with a shake: a plucked string and a struck drum ----------
  {
    const ox = ST.vibrate, a = ox - 6, b = ox - 1, y = 1;
    const sg = asm('string', root, { title: "Dawai yang dipetik", sub: "ia bergetar maju mundur, dan getaran itulah yang membuat bunyi", sound: { play: 'G3h', timbre: 'strings' } });
    for (const x of [a, b]) part(sg, box(0.25, 1.4, 0.25, 0.04), { pal: 'dark', tone: 'mid', name: "Tiang", pos: [x, y - 0.5, 0] });
    const s = pen(sg, { pal: 'red', r: 0.045, n: 80, name: "Tali" });
    const pts = Array.from({ length: 41 }, () => V());
    const dg = asm('drum', root, { title: "Sebuah genderang", sub: "membrannya bergetar naik turun ketika dipukul", sound: { play: "C3q' C3q' C3q' C3q'", timbre: 'piano', bpm: 80 } });
    const d = drum(dg, { r: 1.2, h: 1 }); d.position.set(ox + 3.5, -2, 0); d.rotation.x = 0.3;
    const st = mallet(dg, { len: 1.5, name: "Tongkat drum" }); st.rotation.z = -0.5;
    const rg = asm('waves', root, { title: "Bunyi di udara", sub: "getaran mendorong udara, dan dorongan itu menyebar sampai ke telingamu" });
    const rings = Array.from({ length: 3 }, () => { const m = part(rg, new THREE.TorusGeometry(1, 0.03, 8, 64), { pal: 'blue', tone: 'mid', name: "Gelombang bunyi", mat: fader('blue', 0.6) }); m.userData.home = null; return m; });
    mark('pluck', V((a + b) / 2, y + 1.1, 0.2), 'mark');
    ups.push(c => {
      const w = M.swing(c);
      for (let i = 0; i <= 40; i++) { const t = i / 40; pts[i].set(a + (b - a) * t, y + 0.6 * w * Math.sin(Math.PI * t), 0.05); }
      s.set(pts, 1);
      const ph = (c % M.PLUCK) / M.PLUCK, lift = M.smooth(0.05, 0.6, ph) * (1 - M.smooth(0.85, 1, ph));
      st.position.set(ox + 3.9 + 0.5 * lift, -0.75 + 1.4 * lift, 0.5);
      d.userData.head.position.y = 1.03 + 0.05 * w;
      rings.forEach((m, i) => { const f = (ph + i / 3) % 1, r = 1.3 + 1.8 * f; m.scale.set(r, r * 0.8, 1); m.position.set(ox + 3.5, -0.7, 0); setO(m, 0.55 * (1 - f)); });
    });
  }

  // ---------- MU:Re7 strings (bigger is lower) and woodwinds ----------
  {
    const ox = ST.strings, floor = -3, xs = [-6, -4.7, -2.8, 0.1];
    M.STRINGS.forEach((k, i) => {
      const g = asm(k.name.replace(' ', ''), root, { title: cap(k.name), sub: `panjangnya sekitar ${k.cm} cm; dawai terendahnya ${k.low}`, sound: { play: `${k.low}h`, timbre: 'strings', bpm: 60 } });
      const v = fiddle(g, { s: k.s, name: cap(k.name) }); v.position.set(ox + xs[i], floor + 1.17 * k.s, 0);
      mark(k.name, V(ox + xs[i], floor - 0.5, 0.2), 'mark');
    });
    const mk = marker(root, 1.6, "Sedang berbunyi");
    const ww = asm('woodwinds2', root, { title: "Alat tiup kayu", sub: "udara yang ditiupkan ke dalam tabung: seruling melintasi sebuah lubang, klarinet melalui lidah buluh", sound: { play: "G5q B5q D6h", timbre: 'flute', bpm: 100 } });
    flute(ww, { len: 3.2, name: "Flute" }).position.set(ox + 2.6, 1.2, 0);
    clarinet(ww).position.set(ox + 2.8, -1.2, 0);
    mark('flute', V(ox + 4.2, 0.6, 0.2)); mark('clarinet', V(ox + 4.2, -1.85, 0.2));
    sheet(root, 15, 0.12, [ox - 0.2, floor - 0.06, 0], { pal: 'board', name: "Lantai", d: 1.2 });
    ups.push(c => { const k = M.turn(c, 4); mk.scale.x = 0.6 + 0.4 * M.STRINGS[k].s; mk.position.set(ox + xs[k], floor + 0.06, 0.5); });
  }

  // ---------- MU:Re7 brass (buzzing lips) and percussion (struck) ----------
  {
    const ox = ST.brass;
    const bg = asm('brass2', root, { title: "Alat tiup logam", sub: "pemain menggetarkan bibirnya pada corong", sound: { play: 'C4q E4q G4q C5h', timbre: 'trumpet', bpm: 100 } });
    horn(bg, { len: 2.4, name: "Trompet" }).position.set(ox - 7, 1.6, 0);
    const tuba = horn(bg, { len: 2.8, bell: 1.0, name: "Tuba" }); tuba.position.set(ox - 7, -1.4, 0);
    mark('trumpet', V(ox - 5.3, 2.4, 0.2)); mark('tuba', V(ox - 5.2, -2.7, 0.2));
    const lg = asm('lips', root, { title: "Bibir yang bergetar", sub: "getaran itu menggetarkan udara di dalam tabung" });
    const lips = [1.6, -1.4].map(y => { const m = part(lg, new THREE.SphereGeometry(0.14, 16, 12), { pal: 'red', tone: 'hi', name: "Bibir", pos: [ox - 7.35, y, 0] }); m.userData.home = null; return m; });
    const pg = asm('perc2', root, { title: "Perkusi", sub: "dipukul, digoyang, atau digesek", sound: { play: "C5q D5q E5q F5q G5q A5q", timbre: 'piano', bpm: 60 } });
    const d = drum(pg, { r: 1, h: 0.9 }); d.position.set(ox + 1, -2.4, 0); d.rotation.x = 0.3;
    const xy = xylophone(pg, { n: 6, L0: 1.8, L1: 1.1 }); xy.group.position.set(ox + 5, -1.6, 0);
    const tri = triangleInst(pg, { a: 1.3 }); tri.position.set(ox + 1.2, 1.8, 0);
    part(pg, cyl(0.01, 0.8, 6), { pal: 'dark', tone: 'lo', name: "Segitiga: dawai", pos: [ox + 1.2, 2.95, 0] });
    mark('drum', V(ox + 1, -3.1, 0.2)); mark('xylophone', V(ox + 5, -2.95, 0.2)); mark('triangle', V(ox + 2.4, 2.4, 0.2));
    const mg = asm('mallets', root, { title: "Sebuah pemukul", sub: "memukul: bilah atau membran drum bergetar, lalu berbunyi" });
    const m1 = mallet(mg, { len: 1.3, name: "Tongkat drum" }), m2 = mallet(mg, { len: 1.3, name: "Pemukul xilofon" });
    ups.push(c => {
      const h = M.hitU(c), lift = M.smooth(0.05, 0.6, h) * (1 - M.smooth(0.85, 1, h));
      m1.position.set(ox + 1.3, -1.35 + 1.2 * lift, 0.6); m1.rotation.z = -0.4;
      const k = Math.floor(c / M.HIT) % 6;
      m2.position.copy(xy.bars[k].position).add(xy.group.position).add(V(0, 0.2 + 1.1 * lift, 0.35)); m2.rotation.x = -0.6;
      xy.bars.forEach((b, i) => b.material = shadeMat(i === k && lift < 0.3 ? 'red' : 'paper'));
      lips.forEach(m => m.scale.setScalar(1 + 0.25 * Math.sin(2 * Math.PI * c * 4)));
    });
  }

  // ---------- MU:Re7 timbre: one pitch, three tone colors, three wave shapes ----------
  {
    const ox = ST.timbre;
    const B = graphBoard(asm('board', root, { title: "Bentuk sebuah bunyi", sub: "bagaimana udara didorong, selama dua getaran" }), { at: [ox - 4.4, 1, 0], x: [0, 2], y: [-1.2, 1.2], unit: [4.4, 1.5], grid: [0.25, 0.4], axes: true });
    const wv = asm('wave', root, { title: "Gelombang yang terdengar", sub: `nada yang sama (${M.TONE_NOTE}), dengan bentuk berbeda untuk setiap alat musik` });
    const lc = liveCurve(B, wv, { pal: 'red', r: 0.05, n: 240, name: "Gelombang" });
    const peaks = M.TIMBRES.map(t => M.peak(t.p));
    const xs = [-4.5, 0, 4.5], icons = [];
    M.TIMBRES.forEach((t, i) => {
      const g = asm(t.name, root, { title: cap(t.name), sub: `${M.TONE_NOTE}, dalam warna bunyi khas ${t.name}`, sound: { play: `${M.TONE_NOTE}w`, timbre: t.name, bpm: 80 } });
      const x = ox + xs[i] - 1.4, y = -2.6;
      if (i === 0) flute(g, { len: 2.8 }).position.set(x, y, 0);
      if (i === 1) clarinet(g, { len: 2.4 }).position.set(x, y, 0);
      if (i === 2) horn(g, { len: 2 }).position.set(x, y, 0);
      mark(t.name, V(ox + xs[i], y - 0.75, 0.2));
      icons.push(g);
    });
    const mk = marker(root, 3.2, "Sedang dimainkan");
    ups.push(c => {
      const k = M.turn(c, 3), t = M.TIMBRES[k], sh = c / M.SLIDE;
      lc.set(x => 1.05 * M.wave(t.p, x - sh) / peaks[k], 0, 2);
      mk.position.set(ox + xs[k], -3.3, 0);
    });
  }

  // ---------- MU:Pr4 dynamics: a crescendo and a decrescendo, drawn as loudness over time ----------
  {
    const ox = ST.dynamics;
    const B = graphBoard(asm('board5', root, { title: "Keras lembut dari waktu ke waktu", sub: "gelombang yang lebih tinggi lebih keras" }), { at: [ox - 5, 0.8, 0], x: [0, 1], y: [-1.1, 1.1], unit: [10, 1.6], grid: [0.1, 0.55], axes: false });
    const f = x => { const c = x * M.RUN; return M.level(c) * Math.sin(2 * Math.PI * 24 * x); };
    curve(B, asm('ghost', root, { title: "Seluruh bagian", sub: "lembut, lebih keras, paling keras, lebih lembut, lembut" }), f, 0, 1, { n: 600, r: 0.015, pal: 'blue', tone: 'lo', name: "Seluruh bagian" });
    const now5 = asm('now', root, { title: "Musik sejauh ini", sub: "apa yang sudah kamu dengar sampai sekarang", sound: { play: "{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h", bpm: 100, timbre: 'strings' } });
    const lc = liveCurve(B, now5, { pal: 'red', r: 0.04, n: 600, name: "Yang terdengar sejauh ini" });
    // the hairpins: opening (crescendo), closing (decrescendo)
    const hg = asm('hairpins', root, { title: "Tanda garpu", sub: "baji yang membuka: crescendo; baji yang menutup: decrescendo" });
    const y = -1.95, P = (u, dy) => V(ox - 5 + 10 * u, y + dy, 0.05);
    [[0.05, 0.45, 1], [0.55, 0.95, -1]].forEach(([u0, u1, s]) => {
      const tip = s > 0 ? u0 : u1, wide = s > 0 ? u1 : u0;
      for (const dy of [0.35, -0.35]) setStroke(stroke(hg, { r: 0.04, name: s > 0 ? "Crescendo" : "Decrescendo" }), P(tip, 0), P(wide, dy));
    });
    for (const [u, t] of [[0.02, 'pp'], [0.5, 'ff'], [0.98, 'pp']]) mark(`<b><i>${t}</i></b>`, P(u, -0.85), 'num');
    mark('crescendo', P(0.25, -0.75)); mark('decrescendo', P(0.75, -0.75));
    const dot = part(now5, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'red', tone: 'hi', name: "Sekarang" }); dot.userData.home = null;
    ups.push(c => { const u = Math.max(M.U(c), 0.004); lc.set(f, 0, u); dot.position.copy(B.P(u, 0, 0.1)); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); sounds(E); } };
}
