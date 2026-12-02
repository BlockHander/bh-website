// The figure for reading music: one scene per idea along +x, the camera flying between them page by page.
// Notation is AP Music Theory's kit (../staff.js): a paper staff board with ink lines, ink notes, extruded Bravura
// clefs, accidentals and time signatures; a keyboard of paper and ink keys that press. Beats are paper blocks.
// Colour code: red is what the page is about (the note sounding, the strong beat, the changed note); blue the second
// thing (the beat's pulse, the loudness). Every moving thing runs on loops that divide its scene's run; opening a
// breakdown plays it (staff.js sounds()).
import * as THREE from 'three';
import { staff, note, ledgers, accidental, keySig, timeSig, keyboard, sounds } from '../staff.js';
import { V, mark, live, block, place, paint, smooth } from '../arts.js';
import * as M from './model.js';

const { T } = M;
export const ST = { open: 0, staff: 40, values: 80, meter: 120, acc: 160, expr: 200 };
const q = ns => ns.map(n => n + 'q').join(' ');

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: C major up the staff and down the keys ----------
  {
    const X = ST.open;
    const kA = asm('keyboard', root, { title: "Keyboard", sub: "tuts putih dinamai A sampai G, berulang; tuts hitam di antaranya" });
    const kb = keyboard(kA, { at: [X - 6.3, 0, 3.2], from: 'C4', to: 'C6' });
    const sA = asm('staff0', root, { title: "Paranada", sub: "lima garis: makin tinggi pada paranada, makin tinggi nadanya" });
    const st = staff(sA, { at: [X - 8, 1.6, -1.2], s: 0.7, length: 24, clef: 'treble' });
    const cA = asm('cscale', root, { title: "Tangga nada C mayor", sub: "C D E F G A B C: delapan not, hanya tuts putih", sound: { play: q(M.C_SCALE), bpm: 120 } });
    const xs = M.C_SCALE.map((_, i) => 5 + i * 2.4);
    const notes = M.C_SCALE.map((n, i) => { const g = note(cA, { value: 'q', s: 0.7, name: T.show(n) }); g.position.copy(st.NP(xs[i], n, 0.08)); return g; });
    ledgers(st, cA, xs[0], st.stepOf('C4'));
    let a = { k: -1 };
    labels.push(live(() => a.k >= 0 ? notes[a.k].position.clone().add(V(0, -1.3, 0.3)) : null, () => a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '', "vec red"),
      mark("middle C", () => kb.top('C4').add(V(0, -0.4, 1.4)), 'tick'));
    ups.push(s => {
      a = M.openAt(s); kb.release();
      notes.forEach((g, i) => paint(g, i === a.k ? 'red' : 'ink'));
      if (a.k >= 0) kb.press(M.C_SCALE[a.k], smooth(0, 0.15, a.u) * (1 - smooth(0.75, 1, a.u)), 'red');
    });
  }

  // ---------- 5.1 the treble and bass staves: a note walking their lines and spaces ----------
  {
    const X = ST.staff;
    const tA = asm('treble', root, { title: "Kunci treble", sub: "untuk not yang lebih tinggi; lengkungannya mengitari garis G", sound: { play: q(M.LINES.treble) } });
    const ts = staff(tA, { at: [X - 7, 4.4, 0], s: 0.6, length: 22, clef: 'treble' });
    const bA = asm('bass', root, { title: "Kunci bass", sub: "untuk not yang lebih rendah; dua titiknya mengapit garis F", sound: { play: q(M.LINES.bass) } });
    const bs = staff(bA, { at: [X - 7, 0, 0], s: 0.6, length: 22, clef: 'bass' });
    const wA = asm('walker', root, { title: "Sebuah catatan", sub: "garis atau spasinya menentukan hurufnya" });
    const n1 = note(wA, { value: 'w', s: 0.6, pal: 'red', name: "Not itu" });
    const ghosts = { treble: [], bass: [] };
    for (const c of ['treble', 'bass']) for (const [i, n] of [...M.LINES[c], ...M.SPACES[c]].entries()) { const g = note(c === 'treble' ? tA : bA, { value: 'w', s: 0.6, pal: 'paper', tone: 'lo', name: T.show(n) }); g.position.copy((c === 'treble' ? ts : bs).NP(5 + i * 1.8, n, 0.06)); ghosts[c].push(g); }
    let w = { k: 0 };
    labels.push(mark(`garis: ${M.LINES.treble.map(M.letter).join(' ')} · spasi: ${M.SPACES.treble.map(M.letter).join(' ')}`, V(X - 6.6, 8.0, 0), 'board'),
      mark(`garis: ${M.LINES.bass.map(M.letter).join(' ')} · spasi: ${M.SPACES.bass.map(M.letter).join(' ')}`, V(X - 6.6, -1.6, 0), 'board'),
      live(() => n1.position.clone().add(V(0, 1.4, 0.3)), () => M.letter(M.WALK[w.k][1]), "vec red"));
    ups.push(s => {
      w = M.walkAt(s); const [c, n, kind] = M.WALK[w.k], st = c === 'treble' ? ts : bs, i = [...M.LINES[c], ...M.SPACES[c]].indexOf(n);
      n1.position.copy(st.NP(5 + i * 1.8, n, 0.12));
    });
  }

  // ---------- 5.2 note values: a whole note split into halves, quarters, eighths ----------
  {
    const X = ST.values, W = 16, gap = 0.2;
    const rows = M.VALUES.map((v, i) => {
      const n = M.count(v), A = asm(`v_${v.d}`, root, { title: `${n === 1 ? 'A' : n} ${v.name}${n > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, sub: `masing-masing ${v.beats} ketukan${v.beats === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}; bersama-sama, satu not penuh`, sound: { play: Array(n).fill(`C5${v.d}`).join(' '), bpm: 90 } });
      const y = 7.2 - i * 2.3, bw = W / n;
      const blocks = Array.from({ length: n }, (_, j) => { const b = block(A, 'paper', `${v.name}: ${v.beats} ketukan${v.beats === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`); place(b, X - W / 2 + j * bw + gap / 2, X - W / 2 + (j + 1) * bw - gap / 2, y - 0.5, y, -0.4, 0.4); return b; });
      const notes = Array.from({ length: n }, (_, j) => { const g = note(A, { value: v.d, s: 0.45, name: v.name }); g.position.set(X - W / 2 + (j + 0.5) * bw - 0.2, y + 0.4, 0.2); return g; });
      return { A, blocks, notes };
    });
    let c = { k: 0 };
    labels.push(...M.VALUES.map((v, i) => mark(`${v.name}: ${v.beats} ketukan${v.beats === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`, V(X - W / 2 - 0.4, 7.2 - i * 2.3 - 0.2, 0.4), 'tick')));
    ups.push(s => {
      c = M.valueAt(s);
      rows.forEach((r, i) => { r.blocks.forEach(b => { b.position.z = i === c.k ? 0.35 * Math.sin(Math.PI * smooth(0, 1, c.u)) : 0; }); r.notes.forEach(g => paint(g, i === c.k ? 'red' : 'ink')); });
    });
  }

  // ---------- 5.3 meter: 2/4, 3/4 and 4/4, a beat block lifting in time, the first beat strong ----------
  {
    const X = ST.meter;
    const rows = M.METERS.map((m, i) => {
      const A = asm(`m_${m.beats}`, root, { title: `birama ${m.ts}`, sub: `${m.beats} ketukan dalam satu birama; not seperempat bernilai satu ketukan`, sound: { play: Array(2).fill(Array(m.beats).fill(0).map((_, b) => (b === 0 ? "C5q>" : 'G4q')).join(' ')).join(' | '), bpm: 100 } });
      const y = 6.6 - i * 3.2, st = staff(A, { at: [X - 9, y, -0.3], s: 0.3, length: 8, clef: null, name: "Sebuah paranada" });
      timeSig(st, A, 2.5, m.ts);
      const bl = Array.from({ length: m.beats }, (_, b) => block(A, b === 0 ? 'ink' : 'paper', b === 0 ? "Ketukan 1: kuat" : `Ketukan ${b + 1}: lemah`));
      return { A, y, bl, m };
    });
    let bt = { b: 0 };
    labels.push(...rows.map(r => live(() => V(X + 6.6, r.y + 0.7, 0), () => `ketukan ${bt.b % r.m.beats + 1} dari ${r.m.beats}`, 'board')));
    ups.push(s => {
      bt = M.beatAt(s); const pulse = Math.sin(Math.PI * smooth(0, 0.6, bt.f));
      rows.forEach(r => r.bl.forEach((b, j) => {
        const on = j === bt.b % r.m.beats, h = (j === 0 ? 1.6 : 0.9) + (on ? 0.6 * pulse : 0), x = X - 4.8 + j * 2.6;
        place(b, x, x + 2.2, r.y - 0.2, r.y - 0.2 + h, -0.4, 0.4);
        paint(b, on ? (j === 0 ? 'red' : 'blue') : j === 0 ? 'ink' : 'paper');
      }));
    });
  }

  // ---------- 5.4 sharps, flats and naturals; key signatures ----------
  {
    const X = ST.acc;
    const sA = asm('staff4', root, { title: "Sebuah paranada kunci G", sub: "satu not, diubah oleh tanda kromatik" });
    const st = staff(sA, { at: [X - 9, 3.6, 0], s: 0.7, length: 12, clef: 'treble' });
    const kA = asm('kb4', root, { title: "Keyboard", sub: "setengah langkah adalah tuts berikutnya, hitam atau putih" });
    const kb = keyboard(kA, { at: [X - 7.6, -1.6, 2.6], from: 'C4', to: 'C5', w: 0.8 });
    const nA = asm('changed', root, { title: "Not itu", sub: "dinaikkan atau diturunkan setengah langkah oleh tanda kromatik" });
    const n1 = note(nA, { value: 'w', s: 0.7, pal: 'red', name: "Not itu" });
    const xN = 8;
    const glyphs = M.ACC.map(([n], i) => { const p = T.parse(n), prev = i ? T.parse(M.ACC[i - 1][0]) : null, acc = p.acc !== 0 ? p.acc : prev && prev.letter === p.letter && prev.acc !== 0 ? 0 : null;
      if (acc === null) return null; const g = accidental(st, nA, xN, st.stepOf(n), acc, { pal: 'red', tone: 'hi', partName: acc ? (acc > 0 ? "Kres" : "Mol") : "Pengembali" }); g.userData.home = null; return g; });
    const sigs = M.SIGS.map((k, i) => { const A = asm(`sig_${k}`, root, { title: `${T.keyName(k)}`, sub: M.sigText(k), sound: { play: q(T.scale(k + '4', 'major')), bpm: 120 } });
      const s2 = staff(A, { at: [X + 2.6, 6.2 - i * 3.0, 0], s: 0.45, length: 9, clef: 'treble' }); keySig(s2, A, 3.3, k, { pal: 'ink' }); return s2; });
    let a = { k: 0 };
    labels.push(live(() => n1.position.clone().add(V(0, -1.6, 0.3)), () => T.show(M.ACC[a.k][0]), "vec red"),
      ...M.SIGS.map((k, i) => mark(`${T.keyName(k)}<br><i>${M.sigText(k)}</i>`, V(X + 7.0, 7.0 - i * 3.0, 0), 'board')));
    ups.push(s => {
      a = M.accAt(s); const n = M.ACC[a.k][0];
      n1.position.copy(st.NP(xN, n, 0.1)); glyphs.forEach((g, i) => { if (g) g.visible = i === a.k; });
      kb.release(); kb.press(n, smooth(0, 0.15, a.u) * (1 - smooth(0.85, 1, a.u)), 'red');
    });
  }

  // ---------- 5.5 tempo and dynamics: three pulses at three speeds; a swell of loudness ----------
  {
    const X = ST.expr;
    const tA = asm('tempo', root, { title: "Tempo", sub: "seberapa cepat ketukannya", sound: { play: 'C5q C5q C5q C5q', bpm: 120 } });
    const balls = M.TEMPOS.map(([w]) => block(tA, 'blue', `Sebuah ketukan pada ${w}`));
    const pads = M.TEMPOS.map((t, i) => { const p = block(tA, 'paper', "Dasar ketukan"); place(p, X - 11.4 + i * 3.6, X - 9.8 + i * 3.6, -0.2, 0, -0.6, 0.6); return p; });
    const dA = asm('dynamics', root, { title: "Dinamika", sub: "seberapa keras: sebuah crescendo, lalu sebuah decrescendo", sound: { play: '{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', bpm: 90 } });
    const bars = M.SWELL.map((h, i) => block(dA, 'paper', `Not ${i + 1}: ${M.dynWord(h)}`));
    bars.forEach((b, i) => place(b, X + 0.4 + i * 1.2, X + 1.4 + i * 1.2, 0, M.SWELL[i] * 6, -0.4, 0.4));
    let k = 0;
    labels.push(...M.TEMPOS.map(([w, d, bpm], i) => mark(`${w}<br><i>${bpm} per menit</i>`, V(X - 10.6 + i * 3.6, -1.1, 0.6), 'mark')),
      mark("crescendo &lt;", V(X + 0.6, 7.0, 0), 'board'), mark("&gt; decrescendo", V(X + 5.8, 7.0, 0), 'board'),
      live(() => V(X + 0.9 + k * 1.2, M.SWELL[k] * 6 + 0.7, 0.4), () => M.dynWord(M.SWELL[k]), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'expr');
      balls.forEach((m, i) => { const h = Math.abs(Math.sin(Math.PI * M.beatsIn(M.TEMPOS[i][2]) * u)); place(m, X - 11.0 + i * 3.6, X - 10.2 + i * 3.6, h * 3.2, h * 3.2 + 0.8, -0.4, 0.4); });
      k = Math.min(M.SWELL.length - 1, Math.floor(u * M.SWELL.length)); bars.forEach((b, i) => paint(b, i === k ? 'red' : 'paper'));
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); sounds(E); } };
}
