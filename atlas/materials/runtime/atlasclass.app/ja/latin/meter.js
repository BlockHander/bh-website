// Dactylic hexameter, worked out from the letters: the scansion the figures draw and the checks re-derive. No three.js,
// so the practice checks (node) use it too.
//
// scan(line) takes a line of Latin, optionally marked with what the letters can't show: a macron on a vowel long by
// nature (ā), a breve on one short by nature (ă), a diaeresis where two vowels that look like a diphthong are sounded
// apart (aëra), and j for an i sounded as a consonant where the rules below don't find it (synizesis: Lāvīnjaque).
// strip(line) removes the marks, so a marked line can be checked against the text it marks.
// It returns { syl, fits, feet, caesura }:
//   syl     the sounded syllables in order: { t: letters, q, w: word index, end: last of its word }, q being L (long:
//           a diphthong, a marked vowel, or a vowel before two consonants), S (short: a marked vowel, or a vowel before
//           another vowel in its word), C (common: before a mute and a liquid), U (unknown: long or short by nature)
//   elided  the syllables suppressed by elision: { t, w } (a final vowel, diphthong or vowel + m before a vowel or h)
//   fits    every pattern of feet 1-5 (D dactyl, S spondee; the 6th is always long + anceps) the syllables allow
//   feet    when exactly one pattern fits: the syllable indexes of each of the six feet
//   caesura when it fits: { foot, after } (a word end inside the 3rd foot, else the 4th; after = syllable index)
// The rules are the CED's (STYL-4): long by nature or by position (two consonants; x and z count as two, h as none;
// qu, and gu or su before a vowel in sanguis, suadeo and the like, are one), elision, and the hexameter's feet.

const V = 'aeiouy', MARK = /[̄̆̈]/g;
export const strip = s => s.normalize('NFD').replace(MARK, '').normalize('NFC').replace(/·/g, '').replace(/j/g, 'i').replace(/J/g, 'I');
const MUTE = 'bcdgpt', LIQ = 'lr';
// words whose vowels the rules would misread
const SPECIAL = {
  cui: ['cui'], huic: ['huic'],                 // one syllable in Vergil
  dein: ['dein'], deinde: ['dein', 'de'], proinde: ['proin', 'de'], heu: ['heu'], seu: ['seu'], neu: ['neu'], ceu: ['ceu'],
};
const CONS_I_PREFIX = /^(ad|ab|ob|sub|con|in|de|re|circum|trans)i(?=[aeiou])/;
const DIPH = ['ae', 'oe', 'au'];

// one word → its pieces: { v: vowel unit, long?, short? } and { c: consonant count, txt }
function pieces(word) {
  const w = word.normalize('NFD'), out = [];
  const raw = [...w];   // letters and marks
  const letters = [], marks = [];
  for (const ch of raw) { if (/[̄̆̈]/.test(ch)) marks[letters.length - 1] = ch; else { letters.push(ch); } }
  const s = letters.join('').toLowerCase(), n = s.length;
  const isV = i => i < n && V.includes(s[i]);
  // consonantal i: word-initial before a vowel; after a prefix; between vowels (sounded double: Troia = Troi-ia)
  const consI = new Set(), dbl = new Set(), consU = new Set();
  if (s[0] === 'i' && isV(1) && !/^(io|iuli|iulus|iulum|iule)$/.test(s)) consI.add(0);
  const pm = s.match(CONS_I_PREFIX); if (pm) consI.add(pm[1].length);
  for (let i = 1; i < n - 1; i++) if (s[i] === 'i' && isV(i - 1) && isV(i + 1) && marks[i - 1] !== '\u0306' && !(s[i - 1] === 'e' && s.slice(0, i) === 'de')) {
    // between vowels inside a word (cuius, maior, Troia); not in 'ei' diphthong words we don't scan; not after a breve-marked vowel
    if (!(s[i - 1] === 'u' && (s[i - 2] === 'q'))) { consI.add(i); dbl.add(i); }
  }
  for (let i = 1; i < n - 1; i++) if (s[i] === 'u' && isV(i + 1) && (s[i - 1] === 'q' || (s[i - 1] === 'g' && s[i - 2] === 'n') || (s[i - 1] === 's' && /sua[dv]|sue[ts]/.test(s.slice(i - 1, i + 3))))) consU.add(i);
  const sp = SPECIAL[s];
  let i = 0;
  while (i < n) {
    const ch = s[i];
    if (V.includes(ch) && !consI.has(i) && !consU.has(i)) {
      let unit = ch, j = i + 1;
      const two = s.slice(i, i + 2);
      if (!marks[i] && marks[i + 1] !== '̈' && (DIPH.includes(two) || (sp && sp.some(x => x.includes(two) && /[aeiou]{2}/.test(two))))) { unit = two; j = i + 2; }
      out.push({ v: unit, long: marks[i] === '̄' || marks[j - 1] === '̄', short: marks[i] === '̆', diph: unit.length === 2, at: i, to: j });
      i = j;
    } else {
      let c = 1;
      if (ch === 'h') c = 0;
      else if (ch === 'x' || ch === 'z') c = 2;
      else if (consI.has(i) && dbl.has(i)) c = 2;
      else if (consU.has(i)) c = 0;   // the u of qu / gu / su counts with its consonant
      out.push({ c, ch, at: i, to: i + 1 });
      i++;
    }
  }
  return { s, out };
}

export function scan(line) {
  const toks = [], gap = [];   // gap[k]: a · after word k marks hiatus (no elision: Samō· hīc)
  for (const m of line.normalize('NFC').matchAll(/[\p{L}\p{M}]+/gu)) { toks.push(m[0]); gap.push(line.normalize('NFC')[m.index + m[0].length] === '·'); }
  const W = toks.map(t => pieces(t));
  // elision: a word ending in a vowel unit (+ m) before a word beginning with a vowel or h + vowel
  const elided = [];
  W.forEach((w, k) => {
    const nx = W[k + 1]; if (!nx) return;
    const o = w.out, last = o[o.length - 1], lastV = last.v ? last : (last.ch === 'm' && o[o.length - 2]?.v ? o[o.length - 2] : null);
    const first = nx.out[0], startsV = first.v || (first.ch === 'h' && nx.out[1]?.v);
    if (lastV && startsV && w.s !== 'o' && !gap[k]) { w.elide = o.indexOf(lastV); elided.push({ w: k, t: w.s.slice(lastV.at) }); }
  });
  // the stream of vowel units and consonant counts, word by word, with the elided units dropped
  const stream = [];
  W.forEach((w, k) => w.out.forEach((p, j) => {
    if (w.elide !== undefined && j >= w.elide) { if (p.c !== undefined && j > w.elide) return; if (p.v) return; if (p.ch === 'm') return; }
    stream.push({ ...p, w: k });
  }));
  const syl = [];
  stream.forEach((p, i) => {
    if (!p.v) return;
    // consonants up to the next vowel unit
    // a mute + liquid pair inside one word (patres, or prior after fama) is common; split by a word end it is long
    let c = 0, cl = '';
    const ws = new Set();
    for (let j = i + 1; j < stream.length && !stream[j].v; j++) { c += stream[j].c; if (stream[j].c) { cl += stream[j].ch; ws.add(stream[j].w); } }
    const split = ws.size > 1;
    const nxt = stream.slice(i + 1).find(x => x.v), endOfLine = !nxt;
    let q = 'U';
    if (p.long || p.diph) q = 'L';
    else if (p.short) q = 'S';
    else if (c >= 2) q = (c === 2 && cl.length === 2 && MUTE.includes(cl[0]) && LIQ.includes(cl[1]) && !split) ? 'C' : 'L';
    else if (c === 0 && nxt && nxt.w === p.w) q = 'S';
    if (endOfLine) q = 'X';
    syl.push({ q, w: p.w, i: syl.length, v: p.v });
  });
  syl.forEach((s, k) => { s.end = !syl[k + 1] || syl[k + 1].w !== s.w; s.t = ''; });
  // the letters of each syllable, for display: a word's consonants between two vowels go to the next syllable, but
  // for the first of two or more (a mute + liquid pair stays together)
  W.forEach((w, k) => {
    const mine = syl.filter(s => s.w === k), vs = w.out.filter((p, j) => p.v && !(w.elide !== undefined && j >= w.elide));
    vs.forEach((p, m) => {
      const from = m === 0 ? 0 : cut(w, vs[m - 1], p), to = m === vs.length - 1 ? (w.elide !== undefined ? w.out[w.elide].at : w.s.length) : cut(w, p, vs[m + 1]);
      if (mine[m]) mine[m].t = toks[k].normalize('NFD').replace(MARK, '').slice(from, to);
    });
  });
  // fit the feet
  const fits = [];
  for (let b = 0; b < 32; b++) {
    const pat = [0, 1, 2, 3, 4].map(f => (b >> (4 - f)) & 1 ? 'D' : 'S').join('');
    const pos = [];
    for (const f of pat) pos.push(...(f === 'D' ? ['L', 'S', 'S'] : ['L', 'L']));
    pos.push('L', 'X');
    if (pos.length !== syl.length) continue;
    if (syl.every((s, k) => s.q === 'U' || s.q === 'C' || s.q === 'X' || pos[k] === 'X' || s.q === pos[k])) fits.push(pat);
  }
  const res = { syl, elided, fits };
  if (fits.length === 1) {
    const feet = []; let k = 0;
    for (const f of fits[0] + 'S') { const n = f === 'D' ? 3 : 2; feet.push(Array.from({ length: n }, (_, j) => k + j)); k += n; }
    res.feet = feet;
    // a word end inside a foot: the 3rd (after its first syllable, else after its second in a dactyl), else the 4th
    const inside = f => feet[f].slice(0, -1).filter(i => syl[i].end);
    const c3 = inside(2), c4 = inside(3);
    res.caesura = c3.length ? { foot: 3, after: c3[0], kind: c3[0] === feet[2][0] ? 'strong' : 'weak' } : c4.length ? { foot: 4, after: c4[0], kind: c4[0] === feet[3][0] ? 'strong' : 'weak' } : null;
  }
  return res;
}
// where to divide a word between two vowel units
function cut(w, a, b) {
  const letters = w.s.slice(a.to, b.at);
  if (letters.length <= 1 || /^(qu|gu|su|[cprt]h)$/.test(letters) || (letters.length === 2 && MUTE.includes(letters[0]) && LIQ.includes(letters[1]))) return a.to;
  return a.to + 1;
}

// the pattern as the exam writes it: D and S for feet 1-4 (the 5th is almost always a dactyl)
export const pattern = r => r.fits.length === 1 ? r.fits[0] : null;
// long/short marks under each sounded syllable: ¯ and ˘, by the one fitting pattern
export const marks = r => r.feet ? r.feet.flatMap(f => f.length === 3 ? ['¯', '˘', '˘'] : ['¯', '¯']) : null;
