// The figure for Chord progressions: one scene per idea along +x, the camera flying between them page by page. The
// opener is a map of the chords by function (paper tiles in four columns, tonic → predominant → dominant → tonic) that
// four phrases walk; every other scene is a four-part progression on a paper grand staff, its voices drawn as faint rods
// from chord to chord, playing left to right. Colour code: red is what the page is about (the chord sounding, the
// predominant or six-four in question, the move that defines it); blue the second thing (the voice that confirms it: the
// held bass, the leading tone, the static upper voices). Every loop closes on its scene's run; opening a progression's
// breakdown plays it (staff.js sounds()).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { staff, note, ledgers, accidental, keySig, barline, sounds } from '../staff.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { map: 0, predom: 44, vi: 84, deceptive: 120, seventh: 156, mediant: 192, cadences: 232, cad64: 272, passing: 310, pedal: 340, arpeggiated: 370 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const VOICE = ["소프라노", "알토", "테너", "베이스"];
const paint = (g, mat) => g.traverse(o => { if (o.isMesh) o.material = mat; });
const GHOST = shadeMat('ink', { opacity: 0.22 });
// a numeral as text: 'V65' → V⁶₅, 'iio6' → ii°⁶, upright even inside an italic label
export const rnHtml = rn => {
  const m = /^([b#]?[ivIV]+)(o|ø|\+)?(7|65|43|42|64|6)?$/.exec(rn);
  if (!m) return rn;
  const f = T.figParts(m[3] ?? ''), sym = m[2] === 'o' ? '°' : m[2] ?? '';
  return `<span style="font-style:normal">${m[1]}${sym}${f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''}</span>`;
};
// a rod from A to B, reset in place
const ROD = cyl(1, 1, 8);
function rod(parent, pal, name, r = 0.035, tone = 'lo') { const m = part(parent, ROD, { pal, tone, name }); m.userData.home = null; m.userData.r = r; return m; }
function rodTo(m, A, B) {
  const d = B.clone().sub(A), L = d.length(); m.visible = L > 0.01; if (!m.visible) return;
  m.position.copy(A).lerp(B, 0.5); m.scale.set(m.userData.r, L, m.userData.r); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
}

// A four-part progression on a grand staff, in its own assembly. Columns of whole notes (a step or unison between two
// voices on one staff puts the upper head to the right), ledger lines, accidentals the key signature doesn't give, a
// barline after each chord, the voices as faint rods, and the numerals below. Returns where each note is and a painter.
function chorale(A, p, { x, y, s = 0.45, gap = 4.6, colW = 4.4, ghost = null, bars = [], breaks = [] }) {
  const n = p.chords.length + (ghost ? 1 : 0), kw = T.signature(p.key).length * 1.1, x0 = 4.4 + kw, L = x0 + n * colW + 0.6;
  const tr = staff(A, { at: [x, y + gap, 0], s, length: L, clef: 'treble', name: "높은음자리 오선" });
  const bs = staff(A, { at: [x, y, 0], s, length: L, clef: 'bass', name: "낮은음자리 오선" });
  keySig(tr, A, 3.4, p.key); keySig(bs, A, 3.4, p.key);
  const span = gap / s + 4;
  barline(tr, A, 0, { span, name: "계" });
  const sig = T.signature(p.key), sigAcc = l => { const a = sig.find(z => z[0] === l); return a ? (a.endsWith('#') ? 1 : -1) : 0; };
  const xs = Array.from({ length: n }, (_, i) => x0 + i * colW);
  const cols = [...p.chords, ...(ghost ? [ghost] : [])].map((c, i) => {
    const mat = ghost && i === n - 1 ? GHOST : null;
    return c.n.map((nn, v) => {
      const st = v < 2 ? tr : bs, P = T.parse(nn), other = c.n[v < 2 ? 1 - v : 5 - v], up = v % 2 === 0;
      const shift = up && T.parse(other).dia >= P.dia - 1 ? 1.7 : 0, xx = xs[i] + shift;
      const g = note(A, { value: 'w', s, name: `${VOICE[v]}: ${T.show(nn)}` }); g.position.copy(st.NP(xx, nn, 0.08));
      const extra = [...ledgers(st, A, xx, st.stepOf(nn)), ...(P.acc !== sigAcc(P.letter) ? [accidental(st, A, xx, st.stepOf(nn), P.acc, { partName: `${VOICE[v]}: ${T.show(nn)}` })] : [])];
      if (mat) { paint(g, mat); extra.forEach(e => { e.material = mat; }); }
      return g;
    });
  });
  // a barline after each chord (or only where asked), and a final double bar
  (bars.length ? bars : xs.slice(0, -1).map((_, i) => i)).forEach(i => barline(tr, A, xs[i] + colW / 2 + 0.4, { span }));
  barline(tr, A, L - 0.35, { span }); barline(tr, A, L, { span, heavy: true });
  // the voices: a faint rod from each note to the next in its voice (ghost column excluded)
  const at = (i, v) => cols[i][v].position.clone();
  const rods = p.chords.slice(1).map((_, j) => [0, 1, 2, 3].map(v => { const m = rod(A, 'dark', `${VOICE[v]} line`, 0.03, 'faint'); rodTo(m, at(j, v), at(j + 1, v)); m.visible = !breaks.includes(j); return m; }));
  const ink = shadeMat('ink'), red = shadeMat('red'), blue = shadeMat('blue');
  return {
    tr, bs, xs, cols, at, rods, n: p.chords.length,
    colX: i => tr.P(xs[i] + 0.6).x,
    under: i => V(tr.P(xs[i] + 0.6).x, y - 1.5, 0.2),
    keyAt: () => V(x + 0.5, y - 1.5, 0.2),
    // paint the sounding chord red, others ink; `hold` maps voices kept blue (a held voice)
    play(k, hold = {}) { cols.slice(0, p.chords.length).forEach((c, i) => c.forEach((g, v) => paint(g, i === k ? red : hold[`${i}.${v}`] ? blue : ink))); },
    // recolour the rod from chord j to j + 1 in voice v
    seg(j, v, pal, r = 0.06) { const m = rods[j][v]; m.material = shadeMat(pal); m.userData.r = r; m.userData.tone = m.userData.baseTone = 0.8; rodTo(m, at(j, v), at(j + 1, v)); return m; },
  };
}
// the numerals under a chorale: the subject's in red, the rest grey; the key at the left
function numerals(labels, C, p, red = [], key = true) {
  if (key) labels.push(mark(`${T.show(p.key[0].toUpperCase() + p.key.slice(1) + '4', false).replace(/^./, c => p.key[0] === p.key[0].toUpperCase() ? c : c.toLowerCase())}:`, C.keyAt, 'mark'));
  p.chords.forEach((c, i) => labels.push(mark(rnHtml(c.rn), () => C.under(i), red.includes(i) ? "vec red" : 'mark')));
}
const sound = p => ({ play: M.tokens(p, 'h').join(' ||| '), bpm: 72 });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the map of functions, walked by four phrases ----------
  {
    const X = ST.map, COLS = [['T', -9, 'tonic'], ['PD', -3, 'predominant'], ['D', 3, 'dominant'], ['T2', 9, 'tonic']];
    const mA = asm('map', root, { title: "기능별 화음", sub: "으뜸, 프리도미넌트, 딸림, 으뜸", sound: { play: M.PHRASES.slice(0, 3).map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), bpm: 84 } });
    const fA = asm('flow', root, { title: "흐름", sub: "으뜸 → 프리도미넌트 → 딸림 → 으뜸" });
    const tiles = {};
    // columns: a base board each, tiles stacked; vi sits low in the tonic column (it can also lead on, a weak predominant)
    COLS.forEach(([fn, dx, word], ci) => {
      part(mA, box(4.4, 9.2, 0.3, 0.1), { pal: 'base', tone: 'faint', name: `${word[0].toUpperCase() + word.slice(1)} 화음`, pos: [X + dx, -0.6, -0.4] });
      M.MAP[fn].forEach((rn, r) => {
        const big = r === 0, pos = [X + dx, 2.4 - r * 2.7, 0];
        const t = part(mA, box(big ? 3.4 : 2.8, big ? 2.0 : 1.6, 0.5, 0.12), { pal: 'paper', tone: rn === 'iii' ? 'faint' : 'lo', name: `${rnHtml(rn).replace(/<[^>]+>/g, '')}: ${M.tileNotes(rn).map(n => T.show(n, false)).join(' ')}`, pos, ex: [0, 0, 1.2] });
        t.userData.home = null; tiles[`${fn}.${rn}`] = { t, pos: V(...pos), big };
        labels.push(mark(rnHtml(rn), () => V(...pos).add(V(0, 0, 0.4)), rn === 'iii' ? 'mark' : 'vec'));
      });
      labels.push(mark(word, () => V(X + dx - 2.0, 4.6, 0), 'board'));
    });
    // the flow arrows between the columns, and the move being made
    COLS.slice(0, 3).forEach(([, dx], i) => { const a = arrow(fA, 'ink', { name: "이어지는 곳", r: 0.07, head: 0.5, headR: 0.24 }); setArrow(a, V(X + dx + 2.3, 4.6, 0), V(1.4, 0, 0)); });
    const mv = arrow(mA, 'red', { name: "이동", r: 0.08, head: 0.55, headR: 0.26 });
    let at = M.phraseAt({ c: 0 });
    labels.push(live(() => V(X, -6.4, 0.3), () => at.p.name, "vec red"), mark(`in ${T.keyName(M.MAP_KEY)}`, () => V(X - 11.2, -6.4, 0.3), 'board'));
    ups.push(s => {
      at = M.phraseAt(s);
      Object.values(tiles).forEach(t => { t.t.material = shadeMat('paper'); t.t.position.copy(t.pos); });
      if (at.j >= 0) {
        const [fn, rn] = at.p.path[at.j], t = tiles[`${fn}.${rn}`];
        t.t.material = shadeMat('red'); t.t.position.z = 0.6 * smooth(0, 0.25, at.v);
        if (at.j > 0) {
          const [f0, r0] = at.p.path[at.j - 1], A = tiles[`${f0}.${r0}`].pos, B = t.pos, d = B.clone().sub(A), L = d.length();
          const from = A.clone().add(d.clone().multiplyScalar(1.5 / L)), to = d.clone().multiplyScalar((L - 3.0) / L * smooth(0, 0.5, at.v));
          setArrow(mv, from.add(V(0, 0, 0.5)), to);
        } else setArrow(mv, V(), V(), 0);
      } else setArrow(mv, V(), V(), 0);
    });
  }

  // ---------- a progression scene: chorale(s) playing in turn, with their special voices ----------
  // each entry: [asm key, progression, { x, y, title, sub, red: numerals in red, segs: [[j, v, pal]], hold, ghost, from, span }]
  function progScene(key, list) {
    const out = list.map(([k, p, o]) => {
      const A = asm(k, root, { title: o.title, sub: o.sub, sound: o.sound ?? sound(p) });
      const C = chorale(A, p, o);
      numerals(labels, C, p, o.red ?? [], o.keyLabel ?? true);
      (o.segs ?? []).forEach(([j, v, pal]) => C.seg(j, v, pal));
      return { A, C, p, o };
    });
    ups.push(s => out.forEach(({ C, p, o }) => { const at = M.colAt(s, key, p.chords.length, o.from ?? 0, o.span ?? 0.75); C.play(at.k, o.hold ?? {}); o.update?.(at, s, C); }));
    return out;
  }
  const holdOf = (p, v, from, to) => Object.fromEntries(p.chords.map((_, i) => [`${i}.${v}`, i >= from && i <= to]));

  // ---------- 5.1 predominants: IV and ii⁶ in C major; ii°⁶ in A minor ----------
  progScene('predom', [
    ['pdMajor', M.PREDOM, { x: ST.predom - 6.5, y: 3.4, title: "장조의 프리도미넌트", sub: "C 장조의 I – IV – ii⁶ – V – I", red: [1, 2], from: 0, span: 0.375, segs: [[1, 0, 'blue']] }],
    ['pdMinor', M.PREDOM_MINOR, { x: ST.predom - 6.5, y: -8.6, title: "단조의 프리도미넌트", sub: "A 단조의 i – ii°⁶ – V – i", red: [1], from: 0.5, span: 0.375, segs: [[1, 1, 'blue']] }],
  ]);
  labels.push(mark("T – PD – PD – D – T", () => V(ST.predom - 6.5, 11.2, 0), 'board'), mark("T – PD – D – T", () => V(ST.predom - 6.5, -0.8, 0), 'board'));

  // ---------- 5.2 vi: the bass falls in thirds, I – vi – IV ----------
  progScene('vi', [['viProg', M.VI, { x: ST.vi - 6.8, y: -1.6, title: "버금가온화음", sub: "G 장조의 I – vi – IV – V – I: 으뜸과 프리도미넌트 사이의 vi", red: [1], segs: [[0, 3, 'red'], [1, 3, 'red']] }]]);
  labels.push(mark("베이스가 3도씩 내려감: G – E – C", () => V(ST.vi - 6.8, 6.6, 0), 'board'));

  // ---------- 5.2 the deceptive progression: V – vi, with the I it was expected to reach ----------
  progScene('deceptive', [['decProg', M.DECEPTIVE, { x: ST.deceptive - 7, y: -1.6, title: "거짓 진행", sub: "V – vi: 베이스가 5도 내려가는 대신 한 음 올라감", ghost: M.EXPECTED, red: [3], segs: [[2, 3, 'red'], [2, 0, 'blue']] }]]);
  {
    const C = { x: ST.deceptive - 7 };
    labels.push(mark("기대한 화음: I", () => V(ST.deceptive + 7.2, -3.1, 0.2), 'tick'), mark("이끈음은 여전히 올라감", () => V(C.x, 6.8, 0), 'board'));
  }

  // ---------- 5.3 ii⁶₅: the seventh prepared, held, and resolved down ----------
  {
    const [{ C }] = progScene('seventh', [['sevProg', M.SEVENTH, { x: ST.seventh - 6, y: -1.6, title: "프리도미넌트 7화음", sub: "F 장조의 ii⁶₅: 7음 F가 I에서 유지되어 E로 하행 해결", red: [1], segs: [[0, M.SEV_VOICE, 'blue'], [1, M.SEV_VOICE, 'red']] }]]);
    labels.push(mark('7th', () => C.at(1, M.SEV_VOICE).add(V(1.1, 0.5, 0.2)), "vec red"), mark('prepared', () => C.at(0, M.SEV_VOICE).lerp(C.at(1, M.SEV_VOICE), 0.5).add(V(0, -0.6, 0.2)), 'mark'),
      mark("하행 해결", () => C.at(1, M.SEV_VOICE).lerp(C.at(2, M.SEV_VOICE), 0.5).add(V(0.3, -0.9, 0.2)), 'mark'));
  }

  // ---------- 5.4 iii in major, III in minor ----------
  progScene('mediant', [
    ['iiiMajor', M.MEDIANT, { x: ST.mediant - 6.8, y: 3.4, title: "장조의 가온화음", sub: "I – iii – IV – V – I: iii이 소프라노를 8̂에서 7̂로 내려보냄", red: [1], from: 0, span: 0.375, segs: [[0, 0, 'blue'], [1, 0, 'blue'], [2, 0, 'blue']] }],
    ['iiiMinor', M.MEDIANT_MINOR, { x: ST.mediant - 6.8, y: -8.6, title: "단조의 가온화음", sub: "i – III – iv – V – i: III는 관계 장조의 으뜸", red: [1], from: 0.5, span: 0.375 }],
  ]);

  // ---------- 5.5 three cadences on one grand staff (none needs a key signature) ----------
  {
    const CAD = { key: 'C', chords: M.CADENCES.flatMap(c => c.p.chords) };
    const out = progScene('cadences', [['cadences', CAD, { x: ST.cadences - 7.6, y: -1.6, colW: 4.6, title: "세 가지 종지", sub: "변격 IV–I · 프리지아 반종지 iv⁶–V · 거짓종지 V–vi", red: [0, 2, 5], bars: [1, 3], breaks: [1, 3], keyLabel: false, segs: [[2, 3, 'red'], [4, 3, 'blue']] }]]);
    const C = out[0].C;
    M.CADENCES.forEach((c, i) => labels.push(mark(c.name, () => V(C.colX(2 * i) - 1.0, 6.6, 0), 'board'), mark(c.p.key === 'C' ? 'C:' : 'a:', () => V(C.colX(2 * i) - 0.9, -3.1, 0.2), 'tick')));
  }

  // ---------- 5.6 the cadential six-four: a double suspension over a held bass ----------
  {
    const [{ C }, { C: R }] = progScene('cad64', [
      ['cad64', M.CAD64, { x: ST.cad64 - 7, y: 3.4, title: "종지 6-4 화음", sub: "G 장조의 V⁶₄–⁵₃: 베이스 D가 유지되는 동안 6도와 4도가 5도와 3도로 내려감", red: [M.CAD, M.CAD + 1], from: 0, span: 0.375, hold: holdOf(M.CAD64, 3, M.CAD, M.CAD + 1), segs: [[M.CAD, 3, 'blue']] }],
      ['retained', M.RETAINED, { x: ST.cad64 - 7, y: -8.6, title: "ii⁶₅에서 6-4 화음으로", sub: "7음 C가 6-4 화음까지 유지되었다가 한 음 내려가 해결됨", red: [2], from: 0.5, span: 0.375, segs: [[0, 0, 'blue'], [1, 0, 'blue'], [2, 0, 'red']] }],
    ]);
    // the suspension: two red arrows, 6 → 5 and 4 → 3, drawn as the six-four gives way
    const sA = asm('susp', root, { title: "이중 계류", sub: "붙든 베이스 위에서 6은 5로, 4는 3으로 내려감", sound: { play: `${M.CAD64.chords[M.CAD].n.slice(0, 2).map((n, v) => `${n}h ${M.CAD64.chords[M.CAD + 1].n[v]}h`).join(' ||| ')} ||| ${M.CAD64.chords[M.CAD].n[3]}w`, bpm: 60 } });
    const ar = M.SUSP.map(() => arrow(sA, 'red', { name: "한 음 내려가 해결", r: 0.06, head: 0.32, headR: 0.16 }));
    labels.push(...M.SUSP.map((x, i) => mark(`${x.fig}–${x.res}`, () => C.at(M.CAD, x.v).lerp(C.at(M.CAD + 1, x.v), 0.5).add(V(0, i ? -0.85 : 0.85, 0.3)), "vec red")),
      mark("베이스 유지", () => C.at(M.CAD, 3).lerp(C.at(M.CAD + 1, 3), 0.5).add(V(0, -0.9, 0.3)), 'mark'));
    ups.push(s => {
      const at = M.colAt(s, 'cad64', M.CAD64.chords.length, 0, 0.375), g = at.k === M.CAD ? 0.3 + 0.7 * smooth(0.2, 0.9, at.v) : 1;
      M.SUSP.forEach((x, i) => { const A = C.at(M.CAD, x.v).add(V(0.7, 0, 0.3)), B = C.at(M.CAD + 1, x.v).add(V(-0.7, 0, 0.3)); setArrow(ar[i], A, B.sub(A).multiplyScalar(g)); });
    });
    labels.push(mark("7음 유지", () => R.at(1, 0).lerp(R.at(2, 0), 0.5).add(V(0, 0.8, 0.2)), 'mark'));
  }

  // ---------- 5.7 the passing, pedal and arpeggiated six-fours ----------
  progScene('passing', [['passing', M.PASSING, { x: ST.passing - 4.6, y: -1.6, title: "경과 6-4 화음", sub: "I – V⁶₄ – I⁶: 베이스가 C – D – E로 경과하고, 모든 성부가 순차이거나 유지됨", red: [1], segs: [[0, 3, 'red'], [1, 3, 'red']] }]]);
  labels.push(mark("베이스: 경과음", () => V(ST.passing - 4.6, 6.6, 0), 'board'));
  progScene('pedal', [['pedal', M.PEDAL, { x: ST.pedal - 4.6, y: -1.6, title: "페달 6-4 화음", sub: "유지되는 C 위의 I – IV⁶₄ – I: 3음과 5음이 이웃음으로 올라갔다 돌아옴", red: [1], hold: holdOf(M.PEDAL, 3, 0, 2), segs: [[0, 1, 'red'], [1, 1, 'red'], [0, 2, 'red'], [1, 2, 'red'], [0, 3, 'blue'], [1, 3, 'blue']] }]]);
  labels.push(mark("베이스: 유지(페달)", () => V(ST.pedal - 4.6, 6.6, 0), 'board'));
  progScene('arpeggiated', [['arpeggiated', M.ARPEG, { x: ST.arpeggiated - 5.8, y: -1.6, title: "아르페지오 6-4 화음", sub: "하나의 으뜸화음: 위 성부가 유지되는 동안 베이스가 C – E – G를 아르페지오로 연주", red: [2], hold: Object.fromEntries(M.ARPEG.chords.flatMap((_, i) => [0, 1, 2].map(v => [`${i}.${v}`, true]))), segs: [[0, 3, 'red'], [1, 3, 'red'], [2, 3, 'red']] }]]);
  labels.push(mark("베이스: 아르페지오로 연주되는 화음", () => V(ST.arpeggiated - 5.8, 6.6, 0), 'board'));

  return {
    labels,
    update(s) { for (const f of ups) f(s); sounds(E); },
  };
}
