// The figure: one scene per idea along +x, the camera flying between them page by page. A melody is dots (or ink notes
// on a staff) placed higher for higher pitches, a xylophone is paper bars getting shorter, the scale a paper staircase
// over the keyboard. Colour code: red is the note sounding now (the dot, the struck bar, the note on the staff, the step
// climbed) and the contour line it draws; blue the second thing (the space notes beside the line notes, the
// keyboard keys of the scale). Opening a breakdown plays it (staff.js sounds()). Every note comes from model.js.
import * as THREE from 'three';
import { part, shadeMat } from '../engine/parts.js';
import { staff, note, barline, keyboard, sounds } from '../staff.js';
import { xylophone, mallet, pen, block, place, paint, V } from '../k5a.js';
import * as M from './model.js';

const { T } = M;
// where each scene sits along x
export const ST = { open: 0, high: 40, contour: 80, staff: 120, steps: 160, scale: 200 };

const D4 = T.parse('C4').dia;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'mark') => labels.push({ cls, html: '', at, text });
  let now = 0;
  const thump = c => Math.exp(-((c / M.BEAT) % 1) * 6);

  // ---------- opener: a melody as dots, higher for higher notes, joined by its line ----------
  {
    const X = ST.open, w = 0.72, x0 = X - 8 * w, yOf = n => (T.parse(n).dia - D4) * 0.42 - 1.4;
    const g = asm('melody', root, { title: "“Twinkle, Twinkle, Little Star”", sub: "dua baris pertamanya, sebagai titik-titik: titik yang lebih tinggi adalah nada yang lebih tinggi", sound: { play: M.play(M.TWINKLE), bpm: M.BPM } });
    const P = M.TWINKLE.map(o => V(x0 + (o.t + 0.5) * w, yOf(o.n), 0));
    const dots = P.map((p, i) => part(g, new THREE.SphereGeometry(0.22, 24, 16), { pal: 'paper', tone: 'mid', name: `${T.show(M.TWINKLE[i].n, false)} (“${M.TWINKLE_WORDS[i].replace(/[-,]/g, '')}”)`, pos: p.toArray() }));
    dots.forEach(d => { d.userData.home = null; });
    const lA = asm('tuneLine', root, { title: "Garis melodi", sub: "naik ketika nada naik, turun ketika nada turun" });
    const line = pen(lA, { pal: 'red', r: 0.045, n: 200, name: "Garis dari melodi" });
    M.TWINKLE_WORDS.forEach((wd, i) => mark(wd, V(P[i].x, -2.4, 0.2), "num sm"));
    ups.push(c => {
      const k = M.at(M.TWINKLE, c);
      dots.forEach((d, i) => { d.material = shadeMat(i === k ? 'red' : i < k ? 'dark' : 'paper'); d.scale.setScalar(i === k ? 1 + 0.3 * thump(c) : 1); });
      line.set(P.slice(0, k + 1).length > 1 ? P.slice(0, k + 1) : [P[0], P[0].clone().add(V(1e-3, 0, 0))], k > 0 ? 1 : 0);
    });
  }

  // ---------- MU:Re7 high and low: shorter bars sound higher ----------
  {
    const X = ST.high;
    const g = asm('xylo', root, { title: "Sebuah xilofon", sub: "delapan bilah, dari C ke C: makin pendek bilahnya, makin tinggi bunyinya", sound: { play: M.STRIKES.map(n => n + 'q').join(' '), bpm: 120 } });
    const xy = xylophone(g, { n: 8, L0: 3.2, L1: 1.8, w: 0.7, gap: 0.22, names: M.BARS.map(n => `${T.show(n)} bar`) });
    xy.group.position.set(X, 0, 0);
    M.BARS.forEach((n, i) => mark(T.show(n, false), V(X + xy.bars[i].position.x, -2.1, 0.3), 'num'));
    mark('low', V(X - 3.3, 2.1, 0.3), 'mark'); mark('high', V(X + 3.3, 2.1, 0.3), 'mark');
    const mA = asm('mallet', root, { title: "Pemukul", sub: "satu pukulan pada setiap ketukan: naik melewati bilah-bilah, lalu turun lagi", sound: { play: "C4q G4q C5h", bpm: 100 } });
    const ml = mallet(mA, { len: 2, r: 0.2, name: "Pemukul" }); ml.userData.home = null;
    ups.push(c => {
      const k = M.strikeAt(c), bi = k < 8 ? k : 15 - k, th = thump(c), up = 1 - th;   // up the bars, then back down
      xy.bars.forEach((b, j) => { b.material = shadeMat(j === bi ? 'red' : 'paper'); b.position.z = 0.1 - (j === bi ? 0.08 * th : 0); });
      ml.position.set(X + xy.bars[bi].position.x, 0.2 + 0.9 * up, 0.42 + 0.5 * up); ml.rotation.x = -0.6 * up;
    });
  }

  // ---------- MU:Pr4 melody moves up, down, or stays: “Mary Had a Little Lamb” on the staff ----------
  {
    const X = ST.contour, s = 0.5, at = [X - 6.35, -0.8, 0];
    const sA = asm('staff62', root, { title: "Paranada", sub: "makin tinggi pada paranada, makin tinggi tinggi nadanya" });
    const st = staff(sA, { at, s, length: 25.4, clef: 'treble' });
    const xOf = t => 3.8 + t * 1.3;
    for (const b of [4, 8, 12]) barline(st, sA, xOf(b) - 0.5);
    const g = asm('mary', root, { title: "“Mary Had a Little Lamb”", sub: "turun, lalu naik; kemudian nada yang sama tiga kali", sound: { play: M.play(M.MARY), bpm: M.BPM } });
    const notes = M.MARY.map((o, i) => { const n = note(g, { value: o.d, s, name: `${T.show(o.n, false)} (“${M.MARY_WORDS[i].replace(/[-,]/g, '')}”)` }); n.position.copy(st.NP(xOf(o.t), o.n, 0.08)); return n; });
    const cA = asm('contour', root, { title: "Kontur", sub: "bentuk melodi: garis yang melewati nada-nadanya" });
    const line = pen(cA, { pal: 'red', r: 0.04, n: 200, name: "Garis kontur" });
    const P = notes.map(n => n.position.clone().add(V(0, 0, 0.3)));
    M.MARY_WORDS.forEach((wd, i) => mark(wd, V(notes[i].position.x, at[1] - 1.1, 0.2), "num sm"));
    live(() => { const k = M.at(M.MARY, now); return k > 0 ? P[k].clone().add(V(0, -0.75, 0)) : null; }, () => { const k = M.at(M.MARY, now); return k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : ''; }, "vec red");
    ups.push(c => {
      const k = M.at(M.MARY, c);
      notes.forEach((n, i) => paint(n, i === k ? 'red' : 'ink'));
      line.set(k > 0 ? P.slice(0, k + 1) : [P[0], P[0].clone().add(V(1e-3, 0, 0))], k > 0 ? 1 : 0);
    });
  }

  // ---------- MU:Pr4 the treble staff: line notes and space notes ----------
  {
    const X = ST.staff, s = 0.7, at = [X - 4.55, -1.4, 0];
    const sA = asm('staff63', root, { title: "Paranada kunci G", sub: "lima garis dan empat spasi, dihitung dari bawah" });
    const st = staff(sA, { at, s, length: 13, clef: 'treble' });
    M.LINES.forEach(n => mark(T.show(n, false), st.NP(-0.9, n, 0.1), 'num'));
    M.SPACES.forEach(n => mark(T.show(n, false), st.NP(13.9, n, 0.1), "num blue"));
    const g = asm('walker', root, { title: "Sebuah catatan", sub: "pada garis, garis melewatinya; pada spasi, ia berada di antara dua garis", sound: { play: M.WALK.map(n => n + 'q').join(' '), bpm: 90 } });
    const nt = note(g, { value: 'w', s, pal: 'red', name: "Not itu" });
    live(() => nt.position.clone().add(V(1.4, 0, 0.2)), () => { const n = M.WALK[M.walkAt(now)]; return `${T.show(n, false)}: ${M.LINES.includes(n) ? "sebuah garis" : "sebuah spasi"}`; }, "vec red");
    ups.push(c => { const k = M.walkAt(c); nt.position.copy(st.NP(4 + k * 0.8, M.WALK[k], 0.1)); });
  }

  // ---------- MU:Pr4 steps, skips and leaps, from E ----------
  {
    const X = ST.steps, s = 0.6, at = [X - 5.7, -1.2, 0];
    const st = staff(asm('staff64', root, { title: "Paranada", sub: "setiap gerakan dimulai dari garis paling bawah, E" }), { at, s, length: 19, clef: 'treble' });
    M.MOVES.forEach(([kind, a, b], j) => {
      const x = 2.6 + j * 6, g = asm(kind, root, { title: `A ${kind}`, sub: { step: "ke huruf yang tepat berikutnya: dari garis ke spasi", skip: "melewati satu huruf: dari garis ke garis berikutnya", leap: "lebih jauh daripada lompatan kecil" }[kind], sound: { play: `${a}h ${b}h`, bpm: 90 } });
      const na = note(g, { value: 'h', s, name: T.show(a, false) }), nb = note(g, { value: 'h', s, name: T.show(b, false) });
      na.position.copy(st.NP(x, a, 0.08)); nb.position.copy(st.NP(x + 2.8, b, 0.08));
      const A = na.position.clone().add(V(0.25, 0.3, 0.15)), B = nb.position.clone().add(V(-0.25, 0.3, 0.15));
      const arcP = Array.from({ length: 31 }, (_, i) => { const t = i / 30; return A.clone().lerp(B, t).add(V(0, 1.2 * Math.sin(Math.PI * t), 0)); });
      const arc = pen(g, { pal: 'ink', r: 0.04, n: 60, name: `${kind[0].toUpperCase() + kind.slice(1)}: ${T.show(a, false)} ke ${T.show(b, false)}` });
      mark(kind, V(st.NP(x + 1.4, a).x, at[1] - 1, 0.2), 'num');
      ups.push(c => { const m = M.moveAt(c), on = m.k === j; arc.set(arcP, on ? M.smooth(0.05, 0.5, m.u) : 1); arc.material = shadeMat(on ? 'red' : 'dark'); paint(na, on ? 'red' : 'ink'); paint(nb, on && m.u > 0.45 ? 'red' : 'ink'); });
    });
  }

  // ---------- MU:Pr4 the scale: a staircase from do to do, over the keyboard ----------
  {
    const X = ST.scale, w = 1.0, x0 = X - 3.5;
    const kA = asm('keys', root, { title: "Keyboard", sub: "C ke C: tuts putih, delapan nada", sound: { play: M.SCALE.map(n => n + 'q').join(' '), bpm: 120 } });
    const kb = keyboard(kA, { at: [x0, -2.4, 1.6], from: 'C4', to: 'C5', w });
    const sA = asm('stairs', root, { title: "Skala", sub: "setiap nada satu langkah lebih tinggi daripada nada sebelumnya", sound: { play: [...M.SCALE, ...M.SCALE.slice().reverse()].map(n => n + 'q').join(' '), bpm: 120 } });
    const steps = M.SCALE.map((n, i) => { const m = block(sA, { pal: 'paper', name: `${M.SOLFA[i]} (${T.show(n, false)})` }); place(m, x0 + i * w - w / 2 + 0.04, x0 + i * w + w / 2 - 0.04, -1.6, -1.6 + 0.45 * (i + 1), -0.5, 0.5); return m; });
    M.SOLFA.forEach((sf, i) => mark(sf, V(x0 + i * w, -1.6 + 0.45 * (i + 1) - 0.22, 0.6), "num sm"));
    const hA = asm('climber', root, { title: "Menaiki tangga nada", sub: "naik dari do ke do, lalu turun kembali ke rumah", sound: { play: [...M.SCALE, ...M.SCALE.slice().reverse()].map(n => n + 'q').join(' '), bpm: 80 } });
    const ball = part(hA, new THREE.SphereGeometry(0.24, 24, 16), { pal: 'red', tone: 'hi', name: "Nada sekarang" }); ball.userData.home = null;
    ups.push(c => {
      const k = M.climbAt(c), th = thump(c);
      steps.forEach((m, i) => m.material = shadeMat(i === k ? 'red' : 'paper'));
      ball.position.set(x0 + k * w, -1.6 + 0.45 * (k + 1) + 0.24 + 0.4 * th, 0);
      kb.release(); kb.press(M.SCALE[k], 1 - 0.5 * (1 - th), 'blue');
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); sounds(E); } };
}
