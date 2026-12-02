// The figure for Music fundamentals I: one scene per idea along +x, the camera flying between them page by page.
// Notation is paper and ink (a staff board with ink lines, ink notes, extruded Bravura clefs and accidentals); the
// keyboard is paper white keys and ink black keys that press. Colour code: red is what the page is about (the note
// sounding, the half step, the key being shown, the beat); blue the second thing (whole steps, the beat's divisions, the
// other clef's view of the same note). Every moving thing runs on loops that divide its scene's run; opening a breakdown
// sounds it (staff.js sounds()).
import * as THREE from 'three';
import { part, box, cyl, liveTube, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { staff, note, ledgers, accidental, keySig, timeSig, keyboard, glyph, sounds, BLOCK } from '../staff.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { keys: 0, clefs: 40, values: 80, steps: 118, scale: 150, circle: 186, division: 220, meter: 252, patterns: 284, tempo: 318, dynamics: 352 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const mats = {};
const matOf = (pal, o = 1) => o >= 1 ? shadeMat(pal) : (mats[pal + o] ||= shadeMat(pal, { opacity: o }));
// a block moved and sized every frame
function block(parent, pal, name, { tone = 'mid', ex } = {}) { const m = part(parent, BLOCK, { pal, tone, name, ex }); m.userData.home = null; return m; }
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// recolour every mesh in a group (a note lighting red as it sounds)
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
// an arc from A to B (a step on the keyboard), a tube rewritten in place
function arc(parent, pal, name) {
  const n = 32, geo = liveTube(n, 0.06, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return { m, set(A, B, h, u = 1) { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) { const t = u * i / n; pts[i].set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t)); } geo.update(pts); } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the C major scale up the keyboard and up the staff ----------
  {
    const X = ST.keys;
    const kbA = asm('keyboard', root, { title: "Papan kekunci", sub: "dua belas kekunci setiap oktaf: tujuh putih, lima hitam" });
    const kb = keyboard(kbA, { at: [X - 9.9, 0, 3.2], from: 'C3', to: 'C6' });
    const stA = asm('staff', root, { title: "Staf", sub: "lima garisan; lebih tinggi pada staf bermakna nada lebih tinggi" });
    const st = staff(stA, { at: [X - 8, 1.6, -1.2], s: 0.7, length: 24, clef: 'treble' });
    const scA = asm('cscale', root, { title: "Skala C major", sub: "C D E F G A B C: kekunci putih sahaja", sound: { play: M.C_SCALE.map(n => n + 'q').join(' '), bpm: 120 } });
    const xs = M.C_SCALE.map((_, i) => 4.5 + i * 2.4);
    const notes = M.C_SCALE.map((n, i) => { const g = note(scA, { value: 'q', up: true, s: 0.7, name: `${T.show(n)}` }); g.position.copy(st.NP(xs[i], n, 0.08)); return g; });
    ledgers(st, scA, xs[0], st.stepOf('C4'));
    const lead = part(scA, cyl(0.03, 1, 8), { pal: 'red', tone: 'hi', name: "Daripada nota kepada kekunci" }); lead.userData.home = null;
    let at = { k: -1 };
    labels.push(live(() => at.k >= 0 ? notes[at.k].position.clone().add(V(0, -1.2, 0.3)) : null, () => at.k >= 0 ? T.show(M.C_SCALE[at.k]) : '', "vec red"),
      mark("C tengah", () => kb.top('C4').add(V(0, -0.4, 1.4)), 'tick'));
    ups.push(s => {
      at = M.openAt(s); kb.release();
      notes.forEach((g, i) => paint(g, i === at.k ? 'red' : 'ink'));
      if (at.k >= 0) {
        const n = M.C_SCALE[at.k]; kb.press(n, smooth(0, 0.15, at.u) * (1 - smooth(0.75, 1, at.u)), 'red');
        const A = kb.top(n), B = notes[at.k].position.clone().add(V(0, -0.5, 0));
        lead.visible = true; lead.position.copy(A).lerp(B, 0.5); lead.scale.set(1, A.distanceTo(B), 1); lead.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize());
      } else lead.visible = false;
    });
  }

  // ---------- 1.1 the grand staff: one note walking through both clefs, its key, its frequency ----------
  {
    const X = ST.clefs;
    const tr = asm('treble', root, { title: "Kunci treble", sub: "kunci G: lengkungnya mengelilingi G di atas C tengah", sound: { play: 'G4w' } });
    const tst = staff(tr, { at: [X - 7, 4.2, 0], s: 0.6, length: 22, clef: 'treble' });
    const bs = asm('bass', root, { title: "Kunci bes", sub: "kunci F: dua titiknya mengapit F di bawah C tengah", sound: { play: 'F3w' } });
    const bst = staff(bs, { at: [X - 7, 0, 0], s: 0.6, length: 22, clef: 'bass' });
    // the brace side: a bar joining the two staves into a grand staff
    part(tr, cyl(0.04, 4.2 + 2.4, 8), { pal: 'ink', tone: 'lo', name: "Paranada besar", pos: [X - 7, 2.4 + 0.9, 0.02] });
    const al = asm('alto', root, { title: "Kunci alto", sub: "kunci C: pusatnya menandakan C tengah, di sini garisan tengah", sound: { play: 'C4w', timbre: 'strings' } });
    const ast = staff(al, { at: [X + 9.6, 2.1, 0], s: 0.6, length: 9, clef: 'alto' });
    const mc = note(al, { value: 'w', s: 0.6, pal: 'blue', name: "C tengah (kunci alto)" }); mc.position.copy(ast.NP(5.5, 'C4', 0.08));
    const wk = asm('walker', root, { title: "Satu nada", sub: "satu not: kedudukannya pada staf, hurufnya, oktafnya, frekuensinya", sound: () => ({ play: `${M.walkAt({ c: clk0 }).n}w` }) });
    const n1 = note(wk, { value: 'w', s: 0.6, pal: 'red', name: "Not" });
    const ledg = new THREE.Group(); wk.add(ledg);
    const kA = asm('kb11', root, { title: "Papan kekunci", sub: "nada yang sama, sebagai kekunci" });
    const kb = keyboard(kA, { at: [X - 6.8, -4.6, 2.2], from: 'A2', to: 'E5', w: 0.62 });
    let at = M.walkAt({ c: 0 }), clk0 = 0, lastN = '';
    labels.push(mark('treble', () => V(X - 8.6, 5.4, 0), 'tick'), mark('bass', () => V(X - 8.6, 1.2, 0), 'tick'), mark('alto', () => V(X + 9.4, 4.9, 0), 'tick'),
      live(() => n1.position.clone().add(V(1.5, 0.9, 0.3)), () => `<b>${T.show(at.n)}</b> · ${M.hz(at.n).toFixed(1)} Hz`, "vec red"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.clefs : s.c;
      at = M.walkAt(s);
      const onTreble = T.parse(at.n).dia >= T.parse('C4').dia && at.k < 5, stf = onTreble ? tst : bst;
      n1.position.copy(stf.NP(11, at.n, 0.1));
      if (at.n !== lastN) {                                   // ledger lines for this note, rebuilt when it changes
        lastN = at.n; for (const c of [...ledg.children]) { ledg.remove(c); }
        ledgers(stf, ledg, 11, stf.stepOf(at.n));
      }
      kb.release(); kb.press(at.n, smooth(0, 0.12, at.u), 'red');
    });
  }

  // ---------- 1.2 note values: one whole note split in two, four, eight, sixteen ----------
  {
    const X = ST.values, L = 16, H = 1.15;
    const rows = M.VALUES.map((v, r) => {
      const a = asm(v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth', root,
        { title: `${v.name[0].toUpperCase() + v.name.slice(1)}s`, sub: `${v.n} bagi satu not penuh; ${v.beats} denyut${v.beats === 1 ? '' : 's'} setiap satu dalam 4/4`,
          sound: { play: Array(v.n).fill(`C5${v.d}`).join(' '), bpm: 72 } });
      const y = 6 - r * H * 1.35, w = L / v.n;
      const blocks = Array.from({ length: v.n }, (_, i) => { const b = part(a, box(w - 0.08, H, 0.5, 0.05), { pal: 'paper', tone: 'lo', name: v.name, pos: [X - L / 2 + w * (i + 0.5), y, 0], ex: [0, 0, 0.4] }); return b; });
      const nt = note(a, { value: v.d, s: 0.42, name: v.name, up: true }); nt.position.set(X - L / 2 - 1.2, y - 0.45, 0.3);
      return { a, blocks, y };
    });
    let at = { k: 0, u: 0 };
    labels.push(...M.VALUES.map((v, r) => mark(`${v.n}`, () => V(X + L / 2 + 0.9, rows[r].y, 0), 'tick')),
      mark("not dalam satu not penuh", () => V(X + L / 2 + 0.6, 7.6, 0), 'tick'),
      live(() => V(X, rows[at.k].y + 1.05, 0.4), () => `satu ${M.VALUES[at.k].name} = ${M.VALUES[at.k].beats} denyut${M.VALUES[at.k].beats === 1 ? '' : 's'}`, "vec red"));
    ups.push(s => {
      at = M.valueAt(s);
      rows.forEach((row, r) => row.blocks.forEach((b, i) => {
        // the lit row: each block sounds in turn, sinking as a key does
        const on = r === at.k && Math.floor(at.u * row.blocks.length) === i;
        b.material = shadeMat(r === at.k ? (on ? 'red' : 'paper') : 'paper'); b.position.z = on ? -0.15 : 0;
      }));
    });
  }

  // ---------- 1.3 half steps and whole steps ----------
  {
    const X = ST.steps;
    const kA = asm('kb13', root, { title: "Satu oktaf kekunci", sub: "dua belas separuh nada: setiap kekunci ke yang seterusnya, hitam atau putih" });
    const kb = keyboard(kA, { at: [X - 6.3, 0, 0], from: 'C4', to: 'E5', w: 1.05 });
    const sA = asm('step', root, { title: "Langkah yang ditunjukkan", sub: "separuh nada: kekunci seterusnya; nada penuh: dua separuh nada", sound: () => { const p = M.STEPS[M.stepAt({ c: clk0 }).k]; return { play: `${p.a}h ${p.b}h` }; } });
    const half = arc(sA, 'red', "Separuh nada"), whole = arc(sA, 'blue', "Nada penuh");
    let at = { k: 0, u: 0 }, clk0 = 0;
    // the step's name, red for a half step and blue for a whole step (one label per colour, the other hidden)
    const stepText = () => { const p = M.STEPS[at.k], n = M.semis(p.a, p.b); return `${T.show(p.a, false)} → ${T.show(p.b, false)}: langkah ${p.kind} (${n} separuh nada${n > 1 ? 's' : ''})`; };
    const stepAtV = kind => () => { const p = M.STEPS[at.k]; return p.kind === kind ? kb.top(p.a).lerp(kb.top(p.b), 0.5).add(V(0, 2.2, 0)) : null; };
    labels.push(live(stepAtV('half'), stepText, "vec red"), live(stepAtV('whole'), stepText, "vec blue"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.steps : s.c;
      at = M.stepAt(s); const p = M.STEPS[at.k], pal = p.kind === 'half' ? 'red' : 'blue', g = ends(at.u, 0.12);
      kb.release(); kb.press(p.a, g, pal); kb.press(p.b, smooth(0.35, 0.5, at.u) * g, pal);
      (p.kind === 'half' ? half : whole).set(kb.top(p.a).add(V(0, 0.3, 0)), kb.top(p.b).add(V(0, 0.3, 0)), 1.4, smooth(0.1, 0.45, at.u) * (g > 0.02 ? 1 : 0));
      (p.kind === 'half' ? whole : half).set(V(), V(), 0, 0);
    });
  }

  // ---------- 1.4 the major scale: W W H W W W H, played up the keyboard ----------
  {
    const X = ST.scale;
    const kA = asm('kb14', root, { title: "Papan kekunci", sub: "D ke D: dua kekunci hitam diperlukan" });
    const kb = keyboard(kA, { at: [X - 6.6, 0, 0], from: 'C4', to: 'E5', w: 1.1 });
    const dA = asm('dscale', root, { title: "D major", sub: "D E F♯ G A B C♯ D", sound: { play: M.SCALE.map(n => n + 'q').join(' ') + ' ' + M.SCALE.slice().reverse().map(n => n + 'q').join(' '), bpm: 132 } });
    const pA = asm('pattern', root, { title: "Coraknya", sub: "penuh, penuh, separuh, penuh, penuh, penuh, separuh" });
    const arcs = M.PATTERN.map((w, i) => arc(pA, w === 'H' ? 'red' : 'blue', w === 'H' ? "Separuh nada" : "Nada penuh"));
    const st = staff(dA, { at: [X - 6.6, 3.6, -2.6], s: 0.55, length: 26, clef: 'treble' });
    const kw = keySig(st, dA, 3.3, M.SCALE_KEY);
    const xs = M.SCALE.map((_, i) => 4.8 + kw + i * 2.4);
    const nts = M.SCALE.map((n, i) => { const g = note(dA, { value: 'q', s: 0.55, name: T.show(n) }); g.position.copy(st.NP(xs[i], n, 0.08)); return g; });
    let at = { k: 0 };
    labels.push(...M.SCALE.map((n, i) => live(() => at.k >= i ? kb.top(n).add(V(0, -0.3, 1.6)) : null, () => `${i % 7 + 1}`, 'tick')),
      ...M.PATTERN.map((w, i) => live(() => at.k > i ? kb.top(M.SCALE[i]).lerp(kb.top(M.SCALE[i + 1]), 0.5).add(V(0, 1.3, 0)) : null, () => w, `vec ${w === 'H' ? 'red' : 'blue'}`)));
    ups.push(s => {
      at = M.scaleAt(s); kb.release();
      M.SCALE.forEach((n, i) => { if (i <= at.k) kb.press(n, i === at.k && !at.done ? smooth(0, 0.2, at.u) : 0.35, 'red'); paint(nts[i], i === at.k && !at.done ? 'red' : 'ink'); });
      arcs.forEach((a, i) => a.set(kb.top(M.SCALE[i]).add(V(0, 0.3, 0)), kb.top(M.SCALE[i + 1]).add(V(0, 0.3, 0)), 0.9, at.k > i ? 1 : at.k === i ? smooth(0.2, 0.8, at.u) * 0 : 0));
    });
  }

  // ---------- 1.5 the circle of fifths, and the signature of the key shown ----------
  {
    const X = ST.circle, R = 6;
    const cA = asm('circle', root, { title: "Bulatan kelima", sub: "setiap langkah ikut arah jam: satu kelima ke atas, satu kres lebih banyak (atau satu mol lebih sedikit)" });
    part(cA, cyl(R + 1.4, 0.3, 64), { pal: 'base', tone: 'faint', name: "Bulatan kelima", pos: [X, 0, -0.4] }).rotation.x = Math.PI / 2;
    const tiles = M.CIRCLE.map((k, i) => {
      const a = Math.PI / 2 - i * Math.PI / 6;
      const t = part(cA, box(1.9, 1.3, 0.35, 0.08), { pal: 'paper', tone: 'lo', name: `${T.keyName(k)}`, pos: [X + R * Math.cos(a), R * Math.sin(a), 0] }); t.userData.home = null;
      // the signature's count as a stack of tokens, red sharps outward, blue flats
      const n = T.count(k);
      for (let j = 0; j < Math.abs(n); j++) part(cA, cyl(0.13, 0.12, 16), { pal: n > 0 ? 'red' : 'blue', tone: 'lo', name: `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}`, pos: [X + (R - 1.2 - j * 0.3) * Math.cos(a), (R - 1.2 - j * 0.3) * Math.sin(a), 0.1] }).rotation.x = Math.PI / 2;
      return { t, a };
    });
    const sA = asm('sig', root, { title: "Tanda kuncinya", sub: "kres mengikut urutan F C G D A E B; mol mengikut urutan B E A D G C F" });
    const st = staff(sA, { at: [X - 2.6, -1.0, 0.2], s: 0.5, length: 10.4, clef: 'treble' });
    const sigs = M.CIRCLE.map(k => { const g = new THREE.Group(); sA.add(g); keySig(st, g, 3.4, k); g.visible = false; return g; });
    let at = { k: 0, u: 0 };
    labels.push(...M.CIRCLE.map((k, i) => mark(`${T.show(k + '4', false)}${M.ENHARM[k] ? ` / ${T.show(M.ENHARM[k] + '4', false)}` : ''}`, () => V(X + (R + 0.05) * Math.cos(tiles[i].a), R * Math.sin(tiles[i].a) - 0.05, 0.5), 'mark')),
      live(() => V(X, 1.9, 0.3), () => { const k = M.CIRCLE[at.k], n = T.count(k); return `${T.keyName(k)}: ${n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : "tiada sharp atau flat"}`; }, "vec red"));
    ups.push(s => {
      at = M.circleAt(s);
      tiles.forEach((t, i) => { t.t.material = shadeMat(i === at.k ? 'red' : 'paper'); t.t.position.z = i === at.k ? 0.5 * ends(at.u, 0.15) : 0; });
      sigs.forEach((g, i) => { g.visible = i === at.k; });
    });
  }

  // ---------- 1.6 simple and compound: a beat split in two, a beat split in three ----------
  {
    const X = ST.division, L = 14;
    const lanes = [['simple', M.DIVISION.simple], ['compound', M.DIVISION.compound]].map(([key, d], r) => {
      const a = asm(key, root, { title: key === 'simple' ? "Metrum mudah" : "Metrum majmuk", sub: key === 'simple' ? `${d.ts}: setiap denyut dibahagi kepada dua` : `${d.ts}: setiap denyut dibahagi kepada tiga`,
        sound: { play: key === 'simple' ? "C5e C5e G4e G4e C5e C5e G4e G4e ||| C3q G2q C3q G2q" : "C5e C5e C5e G4e G4e G4e C5e C5e C5e G4e G4e G4e ||| C3q. G2q. C3q. G2q.", bpm: 72 } });
      const y = r ? -1.6 : 2.2, beats = 4, bw = L / beats;
      const beatB = Array.from({ length: beats }, (_, i) => part(a, box(bw - 0.12, 1.1, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: "Ketukan", pos: [X - L / 2 + bw * (i + 0.5), y + 1.0, 0] }));
      const divB = Array.from({ length: beats * d.per }, (_, i) => { const w = bw / d.per; const b = part(a, box(w - 0.1, 0.6, 0.5, 0.04), { pal: 'paper', tone: 'lo', name: "Pembahagian", pos: [X - L / 2 + w * (i + 0.5), y, 0] }); b.userData.home = null; return b; });
      timeSig({ P: (x, step) => V(X - L / 2 - 2.6, y - 0.3 + step * 0.25, 0.1), s: 0.5 }, a, 0, d.ts);
      beatB.forEach(b => { b.userData.home = null; });
      return { beatB, divB, per: d.per, y };
    });
    const head = part(root, box(0.08, 6.4, 0.08), { pal: 'red', tone: 'hi', name: "Sekarang" }); head.userData.home = null;
    let ph = 0;
    labels.push(mark('beats', () => V(X + L / 2 + 0.9, 3.2, 0), 'tick'), mark('divisions', () => V(X + L / 2 + 0.9, 2.2, 0), 'tick'),
      mark('beats', () => V(X + L / 2 + 0.9, -0.6, 0), 'tick'), mark('divisions', () => V(X + L / 2 + 0.9, -1.6, 0), 'tick'),
      mark("dua setiap denyut: mudah", () => V(X, 4.4, 0), 'board'), mark("tiga setiap denyut: majmuk", () => V(X, -3.0, 0), 'board'));
    ups.push(s => {
      ph = M.frac(M.clk(s, 'division') / M.RUN.division);
      head.position.set(X - L / 2 + L * ph, 1.4, 0.4);
      lanes.forEach(l => {
        const nb = l.beatB.length, bi = Math.floor(ph * nb), di = Math.floor(ph * l.divB.length);
        l.beatB.forEach((b, i) => { b.material = shadeMat(i === bi ? 'red' : 'paper'); });
        l.divB.forEach((b, i) => { b.material = shadeMat(i === di ? 'blue' : 'paper'); b.position.z = i === di ? -0.12 : 0; });
      });
    });
  }

  // ---------- 1.7 meter: measure, beats, divisions, and which beats are strong ----------
  {
    const X = ST.meter, L = 14;
    const groups = M.METER_SHOW.map(ts => {
      const m = M.METERS.find(x => x.ts === ts), a = new THREE.Group(); a.visible = false;
      const div = m.kind === 'compound' ? 3 : 2, bw = L / m.beats;
      const beats = Array.from({ length: m.beats }, (_, b) => { const h = 0.6 + 2.6 * M.stress(m, b); const p = part(a, box(bw - 0.14, h, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: `Denyut ${b + 1}`, pos: [X - L / 2 + bw * (b + 0.5), -0.2 + h / 2, 0] }); p.userData.home = null; return p; });
      const divs = Array.from({ length: m.beats * div }, (_, i) => { const w = bw / div; const p = part(a, box(w - 0.1, 0.45, 0.4, 0.04), { pal: 'paper', tone: 'lo', name: "Pembahagian", pos: [X - L / 2 + w * (i + 0.5), -0.9, 0] }); p.userData.home = null; return p; });
      part(a, box(L - 0.1, 0.5, 0.5, 0.05), { pal: 'base', tone: 'lo', name: "Langkah itu", pos: [X, -1.75, 0] });
      timeSig({ P: (x, step) => V(X - L / 2 - 2.8, 0.2 + step * 0.3, 0.1), s: 0.6 }, a, 0, ts);
      return { m, a, beats, divs };
    });
    const mA = asm('meter', root, { title: "Metrum", sub: "tiga nadi serentak: pembahagian, denyut, bar", sound: () => { const g = M.meterAt({ c: clk0 }).m; return { play: `${Array.from({ length: g.beats }, (_, b) => (b ? 'G4' : 'C5') + (g.kind === 'compound' ? 'q.' : 'q')).join(' ')} ${Array.from({ length: g.beats }, (_, b) => (b ? 'G4' : 'C5') + (g.kind === 'compound' ? 'q.' : 'q')).join(' ')}`, bpm: 90 }; } });
    groups.forEach(g => mA.add(g.a));
    let at = M.meterAt({ c: 0 }), clk0 = 0;
    labels.push(mark('measure', () => V(X + L / 2 + 1, -1.75, 0), 'tick'), mark('divisions', () => V(X + L / 2 + 1, -0.9, 0), 'tick'), mark('beats', () => V(X + L / 2 + 1, 1.0, 0), 'tick'),
      live(() => V(X, 3.9, 0.3), () => `${at.m.ts}: ${at.m.kind} ${at.m.type}`, "vec red"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.meter : s.c;
      at = M.meterAt(s);
      groups.forEach((g, i) => { g.a.visible = i === at.k; });
      const g = groups[at.k], ph = M.frac(at.u * 2), bi = Math.floor(ph * g.m.beats), di = Math.floor(ph * g.divs.length);   // two measures per showing
      g.beats.forEach((b, i) => { b.material = shadeMat(i === bi ? 'red' : 'paper'); });
      g.divs.forEach((b, i) => { b.material = shadeMat(i === di ? 'blue' : 'paper'); });
    });
  }

  // ---------- 1.8 rhythmic patterns: four beats, each filled a different way; a swung pair ----------
  {
    const X = ST.patterns, L = 16, show = [M.PATTERNS.simple[0], M.PATTERNS.simple[1], M.PATTERNS.simple[2], M.PATTERNS.simple[3]];
    const pA = asm('beats8', root, { title: "Empat cara mengisi satu denyut", sub: "suku · dua per lapan · empat per enam belas · per lapan bertitik dan per enam belas",
      sound: { play: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s ||| C3q C3q C3q C3q", bpm: 76 } });
    const bw = L / 4, cells = [];
    show.forEach((pat, b) => {
      let t = 0;
      for (const v of pat) {
        const d = T.DUR[v[0]] * (v.endsWith('.') ? 1.5 : 1), x0 = X - L / 2 + bw * (b + t), w = bw * d;
        const c = part(pA, box(w - 0.1, 1.0, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: `${v.endsWith('.') ? 'dotted ' : ''}${M.VALUES.find(x => x.d === v[0]).name}`, pos: [x0 + w / 2, 1.6, 0] }); c.userData.home = null;
        const n = note(pA, { value: v[0], s: 0.5, dot: v.endsWith('.'), name: c.userData.part }); n.position.set(x0 + 0.35, 3.0, 0.2);
        cells.push({ c, t0: (b + t) / 4, t1: (b + t + d) / 4 }); t += d;
      }
    });
    const sw = asm('swing', root, { title: "Swing", sub: "dua not per lapan ditulis sama rata; yang kedua dimainkan lewat", sound: { play: "C5q3 C5e3 C5q3 C5e3 ||| C3q C3q", bpm: 120 } });
    const ev = [0, 1].map(i => { const p = part(sw, box(bw / 2 - 0.1, 0.7, 0.4, 0.05), { pal: 'paper', tone: 'lo', name: "Ditulis: per lapan sama rata", pos: [X - L / 4 + (i - 0.5) * bw / 2, -1.0, 0] }); return p; });
    const swg = [0, 1].map(i => { const w = bw * (i ? 1 - M.SWING.played : M.SWING.played); const p = part(sw, box(w - 0.1, 0.7, 0.4, 0.05), { pal: 'blue', tone: 'lo', name: "Dimainkan: panjang, pendek", pos: [X - L / 4 - bw / 2 + (i ? bw * M.SWING.played : 0) + w / 2, -2.1, 0] }); return p; });
    const head = part(root, box(0.08, 2.4, 0.08), { pal: 'red', tone: 'hi', name: "Sekarang" }); head.userData.home = null;
    labels.push(mark('written', () => V(X - L / 4 - bw / 2 - 1.1, -1.0, 0), 'tick'), mark('swung', () => V(X - L / 4 - bw / 2 - 1.1, -2.1, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'patterns');
      head.position.set(X - L / 2 + L * u, 1.6, 0.4);
      cells.forEach(c => { const on = u >= c.t0 && u < c.t1; c.c.material = shadeMat(on ? 'red' : 'paper'); c.c.position.z = on ? -0.12 : 0; });
    });
  }

  // ---------- 1.9 tempo: three metronome markings, the same twelve seconds ----------
  {
    const X = ST.tempo, L = 16;
    const lanes = M.TEMPO_SHOW.map((t, r) => {
      const a = asm(t.it, root, { title: `${t.it[0].toUpperCase() + t.it.slice(1)}`, sub: `not suku = ${t.bpm}: ${M.tempoBeats(t.bpm)} denyut dalam ${M.RUN.tempo} saat`, sound: { play: Array(8).fill('C5q').join(' '), bpm: t.bpm, timbre: 'piano' } });
      const y = 2.6 - r * 2.2, nb = M.tempoBeats(t.bpm);
      part(a, box(L + 0.6, 0.25, 0.8, 0.05), { pal: 'base', tone: 'faint', name: "Dua belas saat", pos: [X, y - 0.3, 0] });
      const ticks = Array.from({ length: nb }, (_, i) => { const p = part(a, box(0.22, 0.7, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: "Ketukan", pos: [X - L / 2 + L * (i + 0.5) / nb, y + 0.2, 0] }); p.userData.home = null; return p; });
      return { a, ticks, nb, y, t };
    });
    const head = part(root, box(0.08, 6.6, 0.08), { pal: 'red', tone: 'hi', name: "Sekarang" }); head.userData.home = null;
    labels.push(...lanes.map(l => mark(`<i>${l.t.it}</i>, suku = ${l.t.bpm}`, () => V(X - L / 2 - 0.5, l.y + 0.2, 0), 'tick')), mark("0 s", () => V(X - L / 2, -4.2, 0), 'tick'), mark(`${M.RUN.tempo} s`, () => V(X + L / 2 + 0.6, -4.2, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'tempo'); head.position.set(X - L / 2 + L * u, 0.4, 0.45);
      lanes.forEach(l => { const k = Math.floor(u * l.nb); l.ticks.forEach((p, i) => { p.material = shadeMat(i === k ? 'red' : 'paper'); p.scale.y = i === k ? 1.35 : 1; }); });
    });
  }

  // ---------- 1.10 dynamics (loudness over time) and articulation (how each note starts and ends) ----------
  {
    const X = ST.dynamics, L = 16, N = 64;
    const dA = asm('dyn', root, { title: "Dinamik", sub: "pp, crescendo ke ff, subito p, diminuendo ke pp", sound: { play: "{pp} C5q {p} D5q {mp} E5q {mf} F5q {f} G5q {ff} A5q G5q {p} F5q {pp} E5h", bpm: 96 } });
    const bars = Array.from({ length: N }, (_, i) => { const h = 0.2 + 3.4 * M.loud((i + 0.5) / N); return part(dA, box(L / N - 0.04, h, 0.5, 0.02), { pal: 'paper', tone: 'lo', name: "Kenyaringan", pos: [X - L / 2 + L * (i + 0.5) / N, 1.0 + h / 2, 0] }); });
    bars.forEach(b => { b.userData.home = null; });
    const aA = asm('artic', root, { title: "Artikulasi", sub: "berapa lama setiap not berbunyi, dan seberapa keras ia bermula", sound: { play: "C5q G4q C5q G4q C5q' G4q' C5q> G4q> C5q^ r", bpm: 100 } });
    const art = M.ARTIC.map((a, i) => { const w = L / M.ARTIC.length; const p = part(aA, box((w - 0.4) * a.len, 0.4 + 0.8 * a.attack, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: a.name, pos: [X - L / 2 + w * i + 0.2 + (w - 0.4) * a.len / 2, -2.4 + (0.4 + 0.8 * a.attack) / 2, 0] }); p.userData.home = null; return { p, a, w }; });
    const head = part(root, box(0.08, 4.4, 0.08), { pal: 'red', tone: 'hi', name: "Sekarang" }); head.userData.home = null;
    let u = 0;
    labels.push(...[['pp', 0.03], ['cresc.', 0.27], ['ff', 0.5], ["subito p", 0.585], ['dim.', 0.77], ['pp', 0.96]].map(([t, p]) => mark(`<i>${t}</i>`, () => V(X - L / 2 + L * p, 0.4, 0.3), 'tick')),
      ...art.map(({ a, w }, i) => mark(a.name, () => V(X - L / 2 + w * (i + 0.5) + 0.4, -2.9, 0.3), 'tick')),
      live(() => V(X - L / 2 + L * u, 5.0, 0.4), () => `<i>${M.dynWord(u)}</i>`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'dynamics'); head.position.set(X - L / 2 + L * u, 2.6, 0.45);
      const k = Math.floor(u * N); bars.forEach((b, i) => { b.material = shadeMat(i === k ? 'red' : i < k ? 'blue' : 'paper'); });
    });
  }

  return {
    labels,
    update(s) { for (const f of ups) f(s); sounds(E); },
  };
}
