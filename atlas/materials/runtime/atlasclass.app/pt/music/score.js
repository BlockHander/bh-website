// Scores as inline SVG: a staff (or a grand staff, or SATB) with clef, key and time signatures, notes, rests, beams,
// accidentals, ledger lines, ties, and text under or over the notes (Roman numerals, figures, scale degrees, labels).
// A pure function returning a string, so pages.js, the practice questions and the exam pools all draw notation the same
// way. Glyphs are SMuFL symbols from Bravura, referenced as <use href="#m-gClef">: site/js/music.js puts the sprite
// (and the colours) on any page that shows a score. Ink is currentColor (dark mode follows); a note marked ! is red (the
// thing the question is about), ~ blue (the second thing). Every score can carry its own play button (play: true).
//
// Notes are written as text, one event per token (see parseVoice):
//   C4q  F#4h.  Bb3e  [C4 E4 G4]w  rq  re.  |   (barline)   ||  (double barline)
//   durations: w h q e s (whole … sixteenth), . dotted, 3 a triplet (qe3: an eighth-note triplet member)
//   after the duration: _ tie to the next, ! red, ~ blue, > accent, ' staccato, - tenuto, ^ fermata
//   {p} {mf} {f} {sfz} … a dynamic under the next note (ponytail: no hairpins; write cresc. as under-text)
import * as T from './theory.js';

const W = { gClef: 2.684, fClef: 2.736, cClef: 2.796, noteheadBlack: 1.18, noteheadHalf: 1.18, noteheadWhole: 1.688,
  accidentalFlat: 0.904, accidentalNatural: 0.672, accidentalSharp: 0.996, accidentalDoubleSharp: 0.988, accidentalDoubleFlat: 1.644 };
const ACC_GLYPH = { '-2': 'accidentalDoubleFlat', '-1': 'accidentalFlat', 0: 'accidentalNatural', 1: 'accidentalSharp', 2: 'accidentalDoubleSharp' };
// each clef: the note on the top line (as a diatonic index), where its glyph sits, and the key-signature positions
const CLEFS = {
  treble: { top: T.parse('F5').dia, glyph: 'gClef', y: 3, sharps: ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], flats: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'] },
  bass: { top: T.parse('A3').dia, glyph: 'fClef', y: 1, sharps: ['F3', 'C3', 'G3', 'D3', 'A2', 'E3', 'B2'], flats: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F2'] },
  alto: { top: T.parse('G4').dia, glyph: 'cClef', y: 2, sharps: ['F4', 'C4', 'G4', 'D4', 'A3', 'E4', 'B3'], flats: ['B3', 'E4', 'A3', 'D4', 'G3', 'C4', 'F3'] },
  tenor: { top: T.parse('E4').dia, glyph: 'cClef', y: 1, sharps: ['F3', 'C4', 'G3', 'D4', 'A3', 'E4', 'B3'], flats: ['B3', 'E4', 'A3', 'D4', 'G3', 'C4', 'F3'] },
};
const f3 = x => +x.toFixed(3);
const use = (g, x, y, cls = '') => `<use href="#m-${g}" x="${f3(x)}" y="${f3(y)}"${cls ? ` class="${cls}"` : ''}/>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------- parsing ----------
const TOKEN = /^(\{[^}]+\}|\|\||\||(?:\[[^\]]+\]|r|[A-G](?:bb|b|n|#|x)?-?\d)(?:[whqes])(?:\.)?(?:3)?[_!~>'\-^]*)$/;
export function parseVoice(src) {
  const out = [];
  let dyn = null, hair = null;
  for (const tok of src.trim().split(/\s+(?![^[]*\])/).filter(Boolean)) {
    if (!TOKEN.test(tok)) throw new Error(`token inválido: ${tok}`);
    if (tok === '|' || tok === '||') { out.push({ bar: tok }); continue; }
    if (tok[0] === '{') { const d = tok.slice(1, -1); if (d === '<' || d === '>') hair = d; else dyn = d; continue; }
    const m = /^(\[[^\]]+\]|r|[^whqes]+)([whqes])(\.)?(3)?(.*)$/.exec(tok);
    const [, pitch, d, dot, trip, marks] = m;
    const notes = pitch === 'r' ? [] : pitch[0] === '[' ? pitch.slice(1, -1).trim().split(/\s+/) : [pitch];
    let dur = T.DUR[d] * (dot ? 1.5 : 1) * (trip ? 2 / 3 : 1);
    out.push({ notes, d, dot: !!dot, trip: !!trip, dur, tie: marks.includes('_'), hl: marks.includes('!') ? 'r' : marks.includes('~') ? 'b' : '',
      art: marks.includes('>') ? 'articAccentAbove' : marks.includes("'") ? 'articStaccatoAbove' : marks.includes('-') ? 'articTenutoAbove' : null,
      fermata: marks.includes('^'), dyn, hair });
    dyn = null; hair = null;
  }
  return out;
}
// a voice's events with their onsets (in quarter notes)
const timed = evs => { let t = 0; return evs.map(e => { const o = { ...e, t }; if (!e.bar) t += e.dur; return o; }); };

// what plays: the same tokens, as site/js/music.js reads them (voices joined by ||| play together)
export const playString = voices => voices.map(v => v.trim()).join(' ||| ');

// ---------- drawing ----------
// spec: { staves: [{ clef, voices: [{ notes, stem: 'up' | 'down' | 'auto' }] }] }   or the short form { clef, notes }
//   key: 'D' | 'f#' … (signature drawn on every staff); time: '3/4' | 'C' | 'C|'; under / over: text per event column
//   (null to skip; figures written 'V65' set as stacked numbers; '6/4' a figured-bass stack); width: px; play: a button;
//   bpm, timbre: for the button; label: aria-label (a description of what the score shows, for screen readers)
export function score(spec) {
  const staves = spec.staves ?? [{ clef: spec.clef ?? 'treble', voices: [{ notes: spec.notes, stem: spec.stem ?? 'auto' }] }];
  const GAP = spec.gap ?? 7;                                   // staff spaces from one staff's top line to the next
  const sig = spec.key ? T.signature(spec.key) : [];
  barAcc = new Map();
  const S = staves.map((st, si) => ({ ...st, c: CLEFS[st.clef], y0: si * (4 + GAP), voices: st.voices.map(v => ({ ...v, evs: timed(parseVoice(v.notes)) })) }));
  // beams: consecutive eighths / sixteenths inside one beat share a beam (a dotted quarter in compound meter)
  const beat = spec.time && /\//.test(spec.time) ? T.meter(spec.time).beat : 1;
  for (const st of S) for (const v of st.voices) {
    let g = [];
    const flush = () => { if (g.length > 1) { const ys = g.flatMap(e => e.notes.map(n => st.y0 + yOf(st.c, n))), avg = ys.reduce((a, b) => a + b) / ys.length;
      const up = v.stem === 'up' || (v.stem !== 'down' && avg >= st.y0 + 2); g.forEach(e => { e.beam = g; e.up = up; }); } g = []; };
    for (const e of v.evs) {
      if (e.bar || !e.notes.length || (e.d !== 'e' && e.d !== 's') || spec.beam === false) { flush(); continue; }
      if (g.length && Math.floor(e.t / beat + 1e-6) !== Math.floor(g[0].t / beat + 1e-6)) flush();
      g.push(e);
    }
    flush();
  }
  // columns: every distinct onset (and barline) across all voices, in time order
  const cols = new Map(), key = (t, bar) => bar ? `b${t}` : `n${t}`;
  for (const st of S) for (const v of st.voices) for (const e of v.evs) {
    const k = key(e.t, e.bar); if (!cols.has(k)) cols.set(k, { t: e.t, bar: e.bar, evs: [] }); cols.get(k).evs.push({ e, st, v });
  }
  const order = [...cols.values()].sort((a, b) => a.t - b.t || (a.bar ? -1 : 0) - (b.bar ? -1 : 0));
  // the head: clef, key signature, time signature
  let x = 0.8;
  const head = [];
  for (const st of S) head.push(use(st.c.glyph, x, st.y0 + st.c.y));
  x += 3.4;
  if (sig.length) {
    for (const st of S) sig.forEach((a, i) => { const pos = (a.endsWith('#') ? st.c.sharps : st.c.flats)[i]; head.push(use(a.endsWith('#') ? 'accidentalSharp' : 'accidentalFlat', x + i * 1.05, st.y0 + yOf(st.c, pos))); });
    x += sig.length * 1.05 + 0.6;
  }
  if (spec.time) {
    for (const st of S) {
      if (spec.time === 'C' || spec.time === 'C|') head.push(use(spec.time === 'C' ? 'timeSigCommon' : 'timeSigCutCommon', x, st.y0 + 2));
      else { const [n, d] = spec.time.split('/'); head.push(digits(n, x, st.y0 + 1), digits(d, x, st.y0 + 3)); }
    }
    x += 2.6;
  }
  x += 0.8;
  // body: place each column; its width from the longest event starting there and the accidentals it needs
  const body = [], under = [], over = [], beams = [], ties = [];
  let ci = 0, lastDyn = [];
  const colX = [];
  const textCols = order.filter(c => !c.bar);
  for (const col of order) {
    if (col.bar) {
      barAcc = new Map();
      x += 0.4;
      const yTop = S[0].y0, yBot = S[S.length - 1].y0 + 4;
      body.push(col.bar === '||' ? `<path d="M${f3(x)} ${yTop}V${yBot}M${f3(x + 0.9)} ${yTop}V${yBot}" class="bl" stroke-width="0.16"/><path d="M${f3(x + 0.95)} ${yTop}V${yBot}" class="bl" stroke-width="0.5"/>` : `<path d="M${f3(x)} ${yTop}V${yBot}" class="bl" stroke-width="0.16"/>`);
      x += 1.6; continue;
    }
    const accW = Math.max(0, ...col.evs.map(({ e }) => e.notes.some(n => needsAcc(n, sig, spec)) ? 1.5 : 0));
    x += accW;
    colX.push(x);
    const dur = Math.min(...col.evs.map(({ e }) => e.dur));
    for (const { e, st, v } of col.evs) drawEvent(e, st, v, x, body, beams, ties, sig, spec);
    // text and dynamics are placed once every note is drawn, clear of the lowest (or highest) note and stem
    if (spec.under?.[ci] != null && spec.under[ci] !== '') under.push([spec.under[ci], x + 0.59]);
    if (spec.over?.[ci] != null && spec.over[ci] !== '') over.push([spec.over[ci], x + 0.59]);
    for (const { e, st } of col.evs) if (e.dyn) lastDyn.push([e.dyn, x, st]);
    x += 2.2 + 3.2 * Math.sqrt(dur) * (spec.spread ?? 1);
    ci++;
  }
  if (order.length && !order[order.length - 1].bar && spec.end !== false) {
    const yTop = S[0].y0, yBot = S[S.length - 1].y0 + 4;
    body.push(`<path d="M${f3(x)} ${yTop}V${yBot}" class="bl" stroke-width="0.16"/><path d="M${f3(x + 0.75)} ${yTop}V${yBot}" class="bl" stroke-width="0.5"/>`);
    x += 1.1;
  } else x -= 1;
  const width = x + 0.4;
  // the lowest and highest ink of each staff (notes, stems), for the text under and over it
  const ext = S.map(st => { let lo = st.y0 + 4, hi = st.y0; for (const v of st.voices) for (const e of v.evs) if (e.notes?.length) {
    const ys = e.notes.map(n => st.y0 + yOf(st.c, n)); lo = Math.max(lo, ...ys, e._stem?.y ?? lo); hi = Math.min(hi, ...ys, e._stem?.y ?? hi); } return { lo, hi }; });
  const yU = Math.max(S[S.length - 1].y0 + 4 + 3.4, ext[ext.length - 1].lo + 2.8) + (spec.underY ?? 0), yO = Math.min(-3, ext[0].hi - 1.6) - (spec.overY ?? 0);
  const underTx = under.map(([s, ux]) => label(s, ux, yU)), overTx = over.map(([s, ox]) => label(s, ox, yO));
  const dynTx = lastDyn.map(([d, dx, st]) => dynamic(d, dx, Math.max(st.y0 + 4 + 3, ext[S.indexOf(st)].lo + 3.4)));
  // beams, now every stem in a group has its x
  for (const st of S) for (const v of st.voices) for (const g of new Set(v.evs.filter(e => e.beam).map(e => e.beam))) {
    const up = g[0].up, tip = up ? Math.min(...g.map(e => e._stem.y)) : Math.max(...g.map(e => e._stem.y)), th = 0.5, x0 = g[0]._stem.x, x1 = g[g.length - 1]._stem.x;
    for (const e of g) beams.push(`<path d="M${f3(e._stem.x)} ${f3(e._stem.from)}V${f3(tip)}" stroke="currentColor" stroke-width="0.12"${e.hl ? ` class="${e.hl}"` : ''}/>`);
    const bar = (a, b, y) => `<path d="M${f3(a - 0.06)} ${f3(y)}H${f3(b + 0.06)}v${up ? th : -th}H${f3(a - 0.06)}z"/>`;
    beams.push(bar(x0, x1, tip));
    // sixteenths: a second beam, across each run of them (a lone one gets a stub)
    g.forEach((e, i) => { if (e.d !== 's') return; const a = e._stem.x, nb = g[i + 1]?.d === 's' ? g[i + 1]._stem.x : null, pv = g[i - 1]?.d === 's';
      if (nb !== null) beams.push(bar(a, nb, tip + (up ? 0.75 : -0.75))); else if (!pv) beams.push(bar(i ? a - 1 : a, i ? a : a + 1, tip + (up ? 0.75 : -0.75))); });
  }
  // triplet brackets: a 3 over each run of three
  for (const st of S) for (const v of st.voices) { const tr = v.evs.filter(e => e.trip && e._x !== undefined);
    for (let i = 0; i + 2 < tr.length; i += 3) { const a = tr[i], b = tr[i + 2], up = a.up ?? true, y = up ? Math.min(...[a, tr[i + 1], b].map(e => e._stem?.y ?? st.y0)) - 1.6 : Math.max(...[a, tr[i + 1], b].map(e => e._stem?.y ?? st.y0 + 4)) + 2.4;
      beams.push(use('tuplet3', (a._x + b._x) / 2, y)); } }
  // staff lines, and a brace or bracket joining staves
  const lines = S.map(st => `<path d="${[0, 1, 2, 3, 4].map(i => `M0 ${st.y0 + i}H${f3(width)}`).join('')}" class="sl" stroke-width="0.13"/>`).join('');
  const join = S.length > 1 ? `<path d="M0 0V${S[S.length - 1].y0 + 4}" class="bl" stroke-width="0.16"/>` : '';
  // the drawing's bounds: room above and below for ledger lines and text
  const top = Math.min(-(spec.top ?? 3), ext[0].hi - 1, over.length ? yO - 2.6 : 0), bottom = Math.max(S[S.length - 1].y0 + 4 + (spec.bottom ?? 3), ext[ext.length - 1].lo + 1.2,
    under.length ? yU + (spec.under.some(s => /\d\d|\//.test(s ?? '')) ? 2.4 : 1) : 0, dynTx.length ? Math.max(...lastDyn.map(([, , st]) => Math.max(st.y0 + 4 + 3, ext[S.indexOf(st)].lo + 3.4))) + 1.2 : 0);
  const H = bottom - top, px = spec.px ?? 7.5;                   // px per staff space
  const svg = `<svg class="score" viewBox="-0.4 ${f3(top)} ${f3(width + 0.8)} ${f3(H)}" width="${Math.round((width + 0.8) * px)}" height="${Math.round(H * px)}" role="img" aria-label="${esc(spec.label ?? "Notação musical")}"><g fill="currentColor" stroke="currentColor" stroke-width="0">${lines}${join}${head.join('')}${body.join('')}${beams.join('')}${ties.join('')}${dynTx.join('')}</g>${underTx.join('')}${overTx.join('')}</svg>`;
  if (!spec.play) return svg;
  const play = playString(S.flatMap(st => st.voices.map(v => v.notes)));
  return `<span class="scorebox">${svg}${button(play, spec)}</span>`;
}
// a play button by itself: what a listening question gives instead of a score
export const button = (play, { bpm = 80, timbre = 'piano', text = "Reproduzir" } = {}) =>
  `<button type="button" class="listen" data-play="${esc(play)}" data-bpm="${bpm}" data-timbre="${timbre}" aria-label="${esc(text)}">${esc(text)}</button>`;
export const listen = (notes, opts = {}) => button(Array.isArray(notes) ? playString(notes) : notes, opts);

// y (staff spaces, down from the top line) of a note on a clef
export const yOf = (c, n) => (c.top - T.parse(n).dia) * 0.5;
const needsAcc = (n, sig, spec) => { const p = T.parse(n), a = sig.find(s => s[0] === p.letter); return (a ? (a.endsWith('#') ? 1 : -1) : 0) !== p.acc || spec.courtesy || [...barAcc.keys()].some(k => k.endsWith(p.letter + p.oct)); };
const digits = (s, x, y) => { let out = '', w = 0; for (const ch of String(s)) { out += use(`timeSig${ch}`, x + w, y); w += 1.9; } return out; };

// measure-local accidentals: an accidental shown once holds to the barline (keyed by clef, letter and octave)
// ponytail: beams are flat at the outermost stem tip; engravers slant them with the melody
let barAcc = new Map();
function drawEvent(e, st, v, x, body, beams, ties, sig, spec) {
  const c = st.c, y0 = st.y0, cls = e.hl;
  if (!e.notes.length) {                                    // a rest
    const g = { w: 'restWhole', h: 'restHalf', q: "restQuarter", e: 'rest8th', s: 'rest16th' }[e.d];
    const ry = y0 + (e.d === 'w' ? 1 : 2) + (v.stem === 'up' ? -2 : v.stem === 'down' ? 2 : 0);
    body.push(use(g, x, ry, cls));
    if (e.dot) body.push(use('augmentationDot', x + 1.5, ry - 0.5, cls));
    return;
  }
  const ys = e.notes.map(n => y0 + yOf(c, n)), head = e.d === 'w' ? 'noteheadWhole' : e.d === 'h' ? 'noteheadHalf' : 'noteheadBlack', hw = W[head];
  const mid = y0 + 2, up = v.stem === 'up' || (v.stem !== 'down' && (Math.max(...ys) + Math.min(...ys)) / 2 >= mid);
  // seconds in a chord: the upper (stem up) or lower (stem down) note of each adjacent pair sits on the other side of the stem
  const order = ys.map((y, i) => [y, i]).sort((a, b) => up ? b[0] - a[0] : a[0] - b[0]);
  const side = new Array(ys.length).fill(0);
  for (let k = 1; k < order.length; k++) if (Math.abs(order[k][0] - order[k - 1][0]) === 0.5 && !side[order[k - 1][1]]) side[order[k][1]] = up ? 1 : -1;
  e.notes.forEach((n, i) => {
    const y = ys[i], hx = x + side[i] * (hw - 0.12);
    // ledger lines
    for (let l = -1; l >= y - y0 - 0.01; l--) body.push(`<path d="M${f3(hx - 0.4)} ${y0 + l}H${f3(hx + hw + 0.4)}" class="sl" stroke-width="0.16"/>`);
    for (let l = 5; l <= y - y0 + 0.01; l++) body.push(`<path d="M${f3(hx - 0.4)} ${y0 + l}H${f3(hx + hw + 0.4)}" class="sl" stroke-width="0.16"/>`);
    body.push(use(head, hx, y, cls));
    const p = T.parse(n), sigAcc = (s => s ? (s.endsWith('#') ? 1 : -1) : 0)(sig.find(s => s[0] === p.letter)), mk = `${st.clef}${p.letter}${p.oct}`;
    const tied = v._tie?.includes(n), shown = barAcc.has(mk) ? barAcc.get(mk) : sigAcc;
    if (v._tie?.includes(n)) ties.push(tieArc(v._tieAt, hx, y, up));
    if (!tied && (p.acc !== shown || spec.courtesy)) barAcc.set(mk, p.acc);
    if (!tied && (p.acc !== shown || spec.courtesy)) body.push(use(ACC_GLYPH[p.acc], x - W[ACC_GLYPH[p.acc]] - 0.25 - (i % 2 && e.notes.length > 2 ? 0.9 : 0), y, cls));
    if (e.dot) body.push(use('augmentationDot', x + hw + 0.35 + (side.some(s => s > 0) ? hw : 0), Math.abs((y - y0) % 1) < 0.01 ? y - 0.5 : y, cls));
  });
  e._x = x; e.up = e.up ?? up;
  v._tie = e.tie ? e.notes : null; v._tieAt = e.tie ? { x: x + hw, ys, up } : null;
  // stem, flag
  if (e.d !== 'w') {
    const U = e.beam ? e.up : up, yA = U ? Math.max(...ys) : Math.min(...ys), yB = up ? Math.min(...ys) - 3.5 : Math.max(...ys) + 3.5, sx = up ? x + hw - 0.06 : x + 0.06;
    const tip = U ? Math.min(yB, mid) : Math.max(yB, mid);   // stems reach the middle line at least
    e._stem = { x: U ? x + hw - 0.06 : x + 0.06, y: tip, up: U, from: U ? Math.max(...ys) : Math.min(...ys) };
    if (e.beam) return;
    body.push(`<path d="M${f3(sx)} ${f3(yA)}V${f3(tip)}"${cls ? ` class="${cls}"` : ''} stroke="currentColor" stroke-width="0.12"/>`);
    if (e.d === 'e' || e.d === 's') body.push(use(`flag${e.d === 'e' ? '8th' : '16th'}${up ? "Para cima" : "Para baixo"}`, sx - 0.06, tip, cls));
  }
  if (e.art) body.push(use(e.art.replace('Above', up ? 'Below' : 'Above').replace('Below', 'Above'), x + hw / 2 - 0.3, up ? Math.max(...ys) + 1.4 : Math.min(...ys) - 1.4, cls));
  if (e.fermata) body.push(use('fermataAbove', x + hw / 2 - 1.2, Math.min(y0 - 1.2, Math.min(...ys) - 1.5), cls));
}
// a tie: a thin crescent from the end of one notehead to the start of the next, curving away from the stems
function tieArc(at, x1, y, up) {
  const x0 = at.x + 0.2, xe = x1 - 0.2, d = up ? 0.55 : -0.55, yy = y + (up ? 0.6 : -0.6), m = (x0 + xe) / 2;
  return `<path d="M${f3(x0)} ${f3(yy)}Q${f3(m)} ${f3(yy + 2 * d)} ${f3(xe)} ${f3(yy)}Q${f3(m)} ${f3(yy + 2 * d + (up ? -0.25 : 0.25))} ${f3(x0)} ${f3(yy)}z"/>`;
}
// text under / over a column: a Roman numeral with its figures stacked ('V65' → V with 6 over 5), '6/4' a figure stack
function label(s, x, y) {
  const m = /^([b#]?(?:N|It|Fr|Ger|[ivIV]+)(?:o|ø|\+)?)(7|65|43|42|64|6)?(\/.*)?$/.exec(s);
  if (m && !/^\d/.test(s)) {
    const figs = T.figParts(m[2] ?? ''), base = m[1].replace(/^b/, '♭').replace(/^#/, '♯').replace(/o$/, '°').replace(/o(?=\d|$)/, '°');
    const sub = figs.length === 2 ? `<tspan dx="0.15" dy="-0.9" font-size="1.55">${figs[0]}</tspan><tspan dx="-0.9" dy="1.5" font-size="1.55">${figs[1]}</tspan>` : figs.length ? `<tspan dx="0.15" dy="-0.9" font-size="1.55">${figs[0]}</tspan>` : '';
    const tail = m[3] ? `<tspan dy="${figs.length === 2 ? -0.6 : figs.length ? 0.9 : 0}">${esc(m[3].replace(/o/g, '°'))}</tspan>` : '';
    return `<text x="${f3(x)}" y="${f3(y)}" class="rn" text-anchor="middle" font-size="2.3">${esc(base)}${sub}${tail}</text>`;
  }
  if (/^[\d#b♯♭n/]+$/.test(s) && s.includes('/')) {          // a figured-bass stack: '6/4', '#'
    return s.split('/').map((d, i) => `<text x="${f3(x)}" y="${f3(y + i * 1.7)}" class="fig" text-anchor="middle" font-size="1.8">${esc(d.replace('#', '♯').replace(/^b$/, '♭'))}</text>`).join('');
  }
  return `<text x="${f3(x)}" y="${f3(y)}" class="tx" text-anchor="middle" font-size="1.9">${esc(s)}</text>`;
}
const DYN = { p: 'dynamicPiano', m: 'dynamicMezzo', f: 'dynamicForte', s: 'dynamicSforzando', z: 'dynamicZ' };
const DYNW = { p: 1.4, m: 1.6, f: 1.1, s: 0.9, z: 1.1 };
function dynamic(d, x, y) { let out = '', w = 0; for (const ch of d) { out += use(DYN[ch], x + w, y); w += DYNW[ch] ?? 1.2; } return out; }
