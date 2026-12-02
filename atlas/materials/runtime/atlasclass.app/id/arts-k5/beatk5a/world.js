// The figure: one scene per idea along +x, the camera flying between them page by page. Beats are paper blocks in a
// row, notes are the music kit's ink notes, a metronome is a paper box with an ink arm. Colour code: red is what sounds
// right now (the beat being played, the note or word being sung, the strong beat of a measure, the fast metronome);
// blue the steady beat underneath a rhythm. Opening a breakdown plays it (staff.js sounds()). Every beat, value and
// tempo comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { note, glyph, sounds } from '../staff.js';
import { drum, mallet, block, place, stroke, setStroke, paint, V } from '../k5a.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, beat: 40, rhythm: 80, notes: 120, meter: 160, tempo: 200 };

const one = (n, d) => Array(n).fill(`C5${d}`).join(' ');

// a metronome: a paper box with an arm that swings from a pivot at its foot; set(angle)
function metronome(parent, at, { name = "Metronom", pal = 'dark' } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, new THREE.CylinderGeometry(0.45, 1.05, 2.6, 4, 1).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', name, pos: [0, 1.3, -0.5] });
  const arm = new THREE.Group(); arm.position.set(0, 0.35, 0.6); g.add(arm);
  part(arm, cyl(0.04, 2.9, 8), { pal: 'ink', tone: 'hi', name: `${name}: lengan`, pos: [0, 1.45, 0] }).userData.home = null;
  const w = part(arm, box(0.36, 0.3, 0.2, 0.04), { pal, tone: 'hi', name: `${name}: bobot`, pos: [0, 2.1, 0] }); w.userData.home = null;
  return { group: g, set: a => { arm.rotation.z = a; } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'mark') => labels.push({ cls, html: '', at, text });
  // a row of n beat blocks from x0, each w wide; returns the meshes
  const row = (g, n, x0, y, w, { h = 0.7, pal = 'paper', name = "Ketukan" } = {}) => Array.from({ length: n }, (_, i) => { const m = block(g, { pal, tone: 'mid', name: `${name} ${i + 1}` }); place(m, x0 + i * w + 0.06, x0 + (i + 1) * w - 0.06, y, y + h, -0.3, 0.3); return m; });
  const lift = (m, y, h, k) => { m.position.y = y + h / 2 + 0.35 * k; };

  // ---------- opener: a drum keeps a steady beat; each beat lights the next block ----------
  {
    const X = ST.open, w = 1.05, x0 = X - 2.6, y = -0.4;
    const dA = asm('drum', root, { title: "Sebuah genderang", sub: "satu ketukan untuk setiap ketukan", sound: { play: one(8, 'q'), bpm: M.BPM } });
    const d = drum(dA, { r: 1.1, h: 1.2, name: "Drum" }); d.position.set(X - 5.2, -1.6, 0);
    const st = mallet(dA, { name: "Tongkat drum", len: 1.8 }); st.userData.home = null;
    const bA = asm('beats', root, { title: "Ketukan", sub: "denyut tetap, seperti detak jantung atau detak jam", sound: { play: one(8, 'q'), bpm: M.BPM } });
    const bs = row(bA, 8, x0, y, w);
    bs.forEach((_, i) => mark(String(i + 1), V(x0 + (i + 0.5) * w, y - 0.6, 0.3), "num sm"));
    ups.push(c => {
      const { b, u } = M.beatAt(c), k = b % 8, th = M.thump(u);
      bs.forEach((m, i) => { m.material = shadeMat(i === k ? 'red' : 'paper'); lift(m, y, 0.7, i === k ? th : 0); });
      const up = 1 - th;   // the stick strikes at the start of each beat, then lifts
      st.position.set(X - 5.2 + 0.35, -1.6 + 1.32 + 0.14 + 1.1 * up, 0.25); st.rotation.z = -0.5 * up;
      d.userData.head.position.y = 1.23 - 0.04 * th;
    });
  }

  // ---------- MU:Pr4 the beat: a metronome swings once for each beat, and the beats light in turn ----------
  {
    const X = ST.beat, w = 1.05, x0 = X - 1.6, y = -0.2;
    const mA = asm('metronome', root, { title: "Sebuah metronom", sub: `ia berayun satu kali untuk setiap ketukan; di sini ${M.BPM} ketukan per menit`, sound: { play: one(8, 'q'), bpm: M.BPM } });
    const mt = metronome(mA, V(X - 4.4, -2, 0));
    const bA = asm('steady', root, { title: "Ketukan yang tetap", sub: "setiap ketukan berjarak sama dalam waktu", sound: { play: one(8, 'q'), bpm: M.BPM } });
    const discs = Array.from({ length: 8 }, (_, i) => part(bA, cyl(0.38, 0.14, 32).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: `Ketukan ${i + 1}`, pos: [x0 + (i + 0.5) * w, y, 0] }));
    discs.forEach(m => { m.userData.home = null; });
    discs.forEach((_, i) => mark(String(i % 4 + 1), V(x0 + (i + 0.5) * w, y - 0.75, 0.3), "num sm"));
    ups.push(c => {
      const { b, u } = M.beatAt(c), k = b % 8, th = M.thump(u);
      mt.set(0.42 * Math.sin(Math.PI * (c / M.BEAT)));
      discs.forEach((m, i) => { m.material = shadeMat(i === k ? 'red' : 'blue'); m.scale.setScalar(1 + (i === k ? 0.25 * th : 0)); });
    });
  }

  // ---------- MU:Pr4 rhythm: the long and short sounds of “Hot cross buns” over a steady beat ----------
  {
    const X = ST.rhythm, w = 1.1, n = M.total(M.BUNS), x0 = X - n * w / 2, yb = -1.4, yr = 0.2;
    const bA = asm('beatRow', root, { title: "Ketukan", sub: `${n} ketukan tetap di bawah kata-kata`, sound: { play: one(n, 'q'), bpm: M.BPM } });
    const beats = row(bA, n, x0, yb, w, { h: 0.5, pal: 'blue', name: "Ketukan" });
    const rA = asm('words', root, { title: "Ritme", sub: "bunyi panjang dan pendek: satu balok untuk setiap kata", sound: { play: M.BUNS.map(([, d]) => `C5${d}`).join(' '), bpm: M.BPM } });
    const rs = M.BUNS_ON.map(o => { const m = block(rA, { pal: 'paper', name: `“${o.w.replace(',', '')}”: ${M.NAMES[o.d]}` }); place(m, x0 + o.t * w + 0.08, x0 + (o.t + o.len) * w - 0.08, yr, yr + 0.9, -0.3, 0.3); return m; });
    M.BUNS_ON.forEach(o => mark(o.w.replace(',', ''), V(x0 + (o.t + o.len / 2) * w, yr + 1.4, 0.3), 'num'));
    const pA = asm('playhead', root, { title: "Sekarang", sub: "garis bergerak maju dengan kecepatan ketukan" });
    const ph = stroke(pA, { r: 0.04, pal: 'red', name: "Sekarang" });
    ups.push(c => {
      const { b, u } = M.beatAt(c), t = (b % n) + u;
      setStroke(ph, V(x0 + t * w, yb - 0.4, 0.45), V(x0 + t * w, yr + 1.05, 0.45));
      beats.forEach((m, i) => m.material = shadeMat(i === b % n ? 'red' : 'blue'));
      rs.forEach((m, i) => { const o = M.BUNS_ON[i]; m.material = shadeMat(t >= o.t && t < o.t + o.len ? 'red' : 'paper'); });
    });
  }

  // ---------- MU:Pr4 reading rhythm: quarter, eighths, half, rest, whole, each over its beats ----------
  {
    const X = ST.notes, w = 1.15, x0 = X - M.READ_BEATS * w / 2, y = -1.2;
    let t = 0;
    const items = M.READ.map(([v, sounds, say], k) => {
      const len = M.readLen(k), key = { q: "seperempat", e: 'eighths', h: 'half', r: 'rest', w: 'whole' }[v];
      const a = asm(key, root, { title: v === 'e' ? "Dua not seperdelapan" : `A ${M.NAMES[v]}`, sub: v === 'r' ? "satu ketukan hening" : v === 'e' ? "dua bunyi dalam satu ketukan: “ti-ti”" : `${M.VAL[v]} ketukan${M.VAL[v] > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}: “${say}”`,
        sound: { play: v === 'e' ? "C5e C5e" : v === 'r' ? "C5q rq C5q" : `C5${v}`, bpm: M.BPM } });
      const parts = v === 'e' ? [0, 0.5] : [0];
      const blocks = parts.map(p => { const m = block(a, { pal: sounds ? 'paper' : 'board', name: v === 'r' ? "Hening" : M.NAMES[v] }); const sw = v === 'e' ? 0.5 : len; place(m, x0 + (t + p) * w + 0.06, x0 + (t + p + sw) * w - 0.06, y, y + 0.6, -0.3, 0.3); return m; });
      const syms = v === 'r'
        ? [glyph(a, 'restQuarter', { s: 0.55, pos: [x0 + (t + 0.5) * w - 0.15, y + 1.9, 0.1], partName: "Rest seperempat" })]
        : parts.map(p => { const g = note(a, { value: v, s: 0.5, name: M.NAMES[v] }); g.position.set(x0 + (t + p + (v === 'e' ? 0.25 : 0.5)) * w - (v === 'w' ? 0 : 0.15), y + 1.4, 0.1); return g; });
      mark(say, V(x0 + (t + len / 2) * w, y - 0.55, 0.3), "num sm");
      const it = { a, blocks, syms, t0: t, len }; t += len; return it;
    });
    const pA = asm('playhead2', root, { title: "Sekarang", sub: "menghitung bersama, satu ketukan demi satu ketukan" });
    const ph = stroke(pA, { r: 0.04, pal: 'red', name: "Sekarang" });
    ups.push(c => {
      const { b, u } = M.beatAt(c), tt = b + u, on = tt < M.READ_BEATS;
      ph.visible = on; if (on) setStroke(ph, V(x0 + tt * w, y - 0.25, 0.45), V(x0 + tt * w, y + 3.2, 0.45));
      items.forEach((it, k) => {
        const now = on && tt >= it.t0 && tt < it.t0 + it.len;
        it.blocks.forEach((m, j) => m.material = shadeMat(now && (it.blocks.length === 1 || Math.floor((tt - it.t0) * 2) === j) ? (M.READ[k][1] ? 'red' : 'dark') : M.READ[k][1] ? 'paper' : 'board'));
        it.syms.forEach(g => paint(g, now ? 'red' : 'ink'));
      });
    });
  }

  // ---------- MU:Pr4 meter: beats in groups, the first of each group strong ----------
  {
    const X = ST.meter, w = 0.82, x0 = X - M.SHOWN * w / 2 + 0.6;
    M.METERS.forEach(([n, feel], j) => {
      const y = 0.9 - j * 2.8, key = n === 4 ? 'four' : 'three';
      const a = asm(key, root, { title: `Kelompok ${n}`, sub: `${n}/4: a strong beat, then ${n - 1} weak ones, like a ${feel}`,
        sound: { play: Array.from({ length: n * (n === 4 ? 3 : 4) }, (_, i) => i % n ? 'C5q' : "C5q>").join(' '), bpm: 120 } });
      const hs = Array.from({ length: M.SHOWN }, (_, i) => i % n ? 0.5 : 1.1);
      const bs = hs.map((h, i) => { const m = block(a, { pal: 'paper', name: i % n ? "Ketukan lemah" : "Ketukan kuat" }); place(m, x0 + i * w + 0.06, x0 + (i + 1) * w - 0.06, y, y + h, -0.3, 0.3); return m; });
      for (let i = 0; i <= M.SHOWN; i += n) { const s = stroke(a, { r: 0.03, pal: 'ink', tone: 'mid', name: "Garis birama" }); setStroke(s, V(x0 + i * w, y - 0.1, 0), V(x0 + i * w, y + 1.4, 0)); }
      mark(`${n}/4`, V(x0 - 0.9, y + 0.5, 0.3), 'num');
      hs.forEach((_, i) => mark(String(i % n + 1), V(x0 + (i + 0.5) * w, y - 0.45, 0.3), "num sm"));
      ups.push(c => { const { b, u } = M.beatAt(c, M.MBEAT), k = b % M.SHOWN, th = M.thump(u); bs.forEach((m, i) => { m.material = shadeMat(i === k ? (i % n ? 'blue' : 'red') : 'paper'); m.position.y = y + hs[i] / 2 + (i === k ? 0.25 * th : 0); }); });
    });
  }

  // ---------- MU:Pr4 tempo: three metronomes, slow, middle and fast ----------
  {
    const X = ST.tempo;
    M.TEMPI.forEach(([term, means, bpm], j) => {
      const a = asm(term, root, { title: `${term[0].toUpperCase() + term.slice(1)}: ${means}`, sub: `${bpm} ketukan per menit`, sound: { play: one(8, 'q'), bpm } });
      const mt = metronome(a, V(X - 4.2 + j * 4.2, -2, 0), { name: `Metronom pada ${bpm}`, pal: j === 2 ? 'red' : 'dark' });
      mark(`<i>${term}</i>`, V(X - 4.2 + j * 4.2, -2.7, 0.3), "num sm");
      mark(`${bpm} per menit`, V(X - 4.2 + j * 4.2, -3.25, 0.3), 'mark');
      const per = 60 / bpm;
      ups.push(c => mt.set(0.42 * Math.sin(Math.PI * c / per)));
    });
  }

  return { labels, update: (s) => { for (const f of ups) f(s.c); sounds(E); } };
}
