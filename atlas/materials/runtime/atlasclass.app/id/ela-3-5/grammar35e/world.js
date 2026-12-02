// The figure: sentences as rows of word tiles, one scene per page along +x. Colour code: red is what the page is about
// (the part of speech being shown, the verb in its tense, the verb that must agree, the joining comma and conjunction,
// the commas, the quotation marks, the word being placed); blue is what it answers to (the subject, the other half
// of a compound sentence, the slot a word fits).
import * as THREE from 'three';
import { tile, tileW, slab, swarm, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, V } from '../ela.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

export const SPOT = { parts: [0, 0], tense: [30, 0], agree: [60, 0], compound: [90, 0], commas: [120, 0], quotes: [150, 0], mixed: [180, 0] };
const GAP = 0.2;
// a row of tiles centred on cx; returns them with x0 (their resting x) set
function sentence(g, labels, words, cx, y, o = {}) {
  const W = words.reduce((s, w) => s + tileW(w) + GAP, -GAP);
  let x = cx - W / 2;
  return words.map((w, i) => { const t = tile(g, labels, w, { ...o, pal: typeof o.pal === 'function' ? o.pal(i) : o.pal ?? 'paper', pos: [x + tileW(w) / 2, y, 0], moves: true }); t.x0 = x + tileW(w) / 2; x += tileW(w) + GAP; return t; });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 7.1 (and the opener) parts of speech: each kind of word lifts and lights in turn ----------
  {
    const [cx, cy] = SPOT.parts;
    const g = asm('psSentence', root, { title: "Sebuah kalimat", sub: "setiap kata adalah sebuah jenis kata" });
    const ts = sentence(g, labels, M.SENT.map(s => s[0]), cx, cy);
    ups.push(c => { const p = M.pos1(c); ts.forEach((t, i) => { const on = M.SENT[i][1] === p; paint(t, on ? 'red' : 'paper'); t.position.y = cy + (on ? 1.1 : 0); }); });
    labels.push(live(() => V(cx, cy + 2.4, 0), () => `${M.pos1(now)}s`, "vec red"),
      ...M.SENT.map(([, p], i) => live(() => V(ts[i].x0, cy - 0.85, 0.3), () => p === M.pos1(now) ? p : '', 'mark')));
  }

  // ---------- 7.2 tenses: a timeline from past to future; the verb moves along it ----------
  {
    const [cx, cy] = SPOT.tense, xs = [cx - 4.4, cx, cx + 4.4], ys = [cy + 1.6, cy, cy - 1.6];
    const tl = asm('tnLine', root, { title: "Garis waktu", sub: "lampau, kini, masa depan" });
    slab(tl, 13, 0.18, 0.4, [cx, cy - 2.9, 0], { pal: 'base', name: "Waktu" });
    xs.forEach((x, i) => { slab(tl, 0.2, 0.6, 0.5, [x, cy - 2.9, 0], { pal: i === 1 ? 'blue' : 'dark', name: M.TIMES[i] }); labels.push(mark(M.TIMES[i], () => V(x, cy - 3.5, 0.5), i === 1 ? "vec blue" : 'vec')); });
    M.TENSES.forEach(([k], r) => labels.push(mark(k, () => V(cx - 6.8, ys[r], 0.3), 'tick')));
    const vb = asm('tnVerb', root, { title: "Kata kerja", sub: "walk, pada setiap tense" });
    const t = tile(vb, labels, () => { const [r, k] = M.tense2(now); return M.TENSES[r][k + 1]; }, { pal: 'red', w: 3.8, moves: true, name: "Kata kerja" });
    ups.push(c => { const [r, k] = M.tense2(c), n = r * 3 + k, p = (n + 8) % 9, a = smooth(0, 0.35, M.frac(M.U(c) * 9));
      t.position.set(lerp(xs[p % 3], xs[k], a), lerp(ys[Math.floor(p / 3)], ys[r], a), 0.2); });
  }

  // ---------- 7.3 agreement: the subject and its verb, linked; both change together ----------
  {
    const [cx, cy] = SPOT.agree;
    const sb = asm('agSubject', root, { title: "Subjek", sub: "satu, atau lebih dari satu" });
    const s = tile(sb, labels, () => M.AGREE[M.agree3(now)][0], { pal: 'blue', w: 3.6, pos: [cx - 2.6, cy, 0], name: "Subjek" });
    const vb = asm('agVerb', root, { title: "Kata kerja", sub: "ia harus sesuai dengan subjek" });
    const v = tile(vb, labels, () => M.AGREE[M.agree3(now)][1], { pal: 'red', w: 2.4, pos: [cx + 1.8, cy, 0], name: "Kata kerja", moves: true });
    const link = rod(vb, { r: 0.05, pal: 'red', name: "Kesesuaian" });
    ups.push(c => { const k = M.flip3(c); v.position.y = cy + 1.3 * (1 - k); v.scale.y = 1; setRod(link, V(cx - 0.8, cy, 0.3), V(cx + 0.6, v.position.y, 0.3)); });
    labels.push(live(() => V(cx - 2.6, cy - 0.95, 0.4), () => M.AGREE[M.agree3(now)][2], 'mark'), mark('subject', () => V(cx - 2.6, cy + 0.95, 0.4)), mark('verb', () => V(cx + 1.8, cy - 0.95, 0.4)));
  }

  // ---------- 7.4 compound sentence: two sentences slide together and “, but” drops between them ----------
  {
    const [cx, cy] = SPOT.compound;
    const a = asm('cpA', root, { title: "Kalimat 1", sub: M.A4 });
    const b = asm('cpB', root, { title: "Kalimat 2", sub: M.B4 });
    const j = asm('cpJoin', root, { title: "Koma dan kata hubung", sub: "menggabungkan dua kalimat menjadi satu" });
    const wa = tileW(M.A4, 0.22), wb = tileW(M.B4, 0.22), wj = tileW(M.JOIN4);
    const ta = tile(a, labels, M.A4, { w: wa, moves: true }), tb = tile(b, labels, M.B4, { w: wb, pal: 'blue', moves: true }), tj = tile(j, labels, M.JOIN4, { w: wj, pal: 'red', moves: true });
    const W = wa + wb + wj + 2 * GAP;
    ups.push(c => { const k = M.join4(c), spread = 1.6 * (1 - k);
      ta.position.set(cx - W / 2 + wa / 2 - spread, cy, 0); tb.position.set(cx + W / 2 - wb / 2 + spread, cy, 0);
      tj.position.set(cx - W / 2 + wa + GAP + wj / 2, cy + 2.2 * (1 - k), 0); tj.visible = k > 0.02; });
    labels.push(live(() => V(cx, cy - 1.2, 0.3), () => M.join4(now) > 0.9 ? "satu kalimat majemuk" : "dua kalimat sederhana", 'mark'));
  }

  // ---------- 7.5 commas: in a list, two commas drop into place ----------
  {
    const [cx, cy] = SPOT.commas;
    const g = asm('cmList', root, { title: "Sebuah daftar", sub: M.LIST5.join(' ').replace(/ ,/g, ',') });
    const cm = asm('cmCommas', root, { title: "Koma", sub: "di antara butir-butir dalam daftar" });
    const W = M.LIST5.reduce((s, w) => s + (w === ',' ? 0.5 : tileW(w)) + GAP, -GAP);
    let x = cx - W / 2, k = 0;
    const ts = M.LIST5.map(w => { const isC = w === ',', ww = isC ? 0.5 : tileW(w), t = tile(isC ? cm : g, labels, w, { w: ww, pal: isC ? 'red' : 'paper', moves: true, name: isC ? "Sebuah koma" : `“${w}”` }); t.x0 = x + ww / 2; t.ci = isC ? k++ : -1; x += ww + GAP; return t; });
    ups.push(c => ts.forEach(t => { const d = t.ci >= 0 ? M.drop5(c, t.ci) : 1; t.position.set(t.x0, cy + (t.ci >= 0 ? 2.2 * (1 - d) : 0), 0); t.visible = d > 0.02; }));
  }

  // ---------- 7.6 quotation marks close around the spoken words ----------
  {
    const [cx, cy] = SPOT.quotes;
    const sp = asm('qtSpoken', root, { title: "Kata-kata yang diucapkan", sub: M.SPOKEN.join(' ') });
    const qm = asm('qtMarks', root, { title: "Tanda petik", sub: "mengelilingi persis apa yang dikatakan" });
    const ws = sentence(sp, labels, M.SPOKEN, cx - 1.2, cy, { pal: 'blue' });
    const W = ws.at(-1).x0 - ws[0].x0 + tileW(M.SPOKEN[0]) / 2 + tileW(M.SPOKEN.at(-1)) / 2;
    const L = tile(qm, labels, '“', { w: 0.6, pal: 'red', moves: true, name: "Tanda kutip pembuka" }), R = tile(qm, labels, '”', { w: 0.6, pal: 'red', moves: true, name: "Tanda kutip penutup" });
    const left = ws[0].x0 - tileW(M.SPOKEN[0]) / 2, right = left + W;
    const s = tile(sp, labels, M.SAID, { pos: [right + 0.8 + tileW(M.SAID) / 2, cy, 0], name: "“said Kai.”" });
    ups.push(c => { const k = M.wrap6(c); L.position.set(left - 0.5 - 1.6 * (1 - k), cy + 1.4 * (1 - k), 0); R.position.set(right + 0.5 + 1.6 * (1 - k), cy + 1.4 * (1 - k), 0); });
  }

  // ---------- 7.7 there, their, they’re: each word drops into the sentence it fits ----------
  {
    const [cx, cy] = SPOT.mixed;
    const sl = asm('mxSlots', root, { title: "Tiga kalimat", sub: "masing-masing dengan satu kata yang kosong" });
    const wd = asm('mxWords', root, { title: "there, their, they’re", sub: "terdengar sama tetapi artinya berbeda" });
    const ys = M.MIXED.map((_, i) => cy + 1.8 - 1.6 * i);
    M.MIXED.forEach(([w, , ex], i) => { const blank = ex.replace(new RegExp(w, 'i'), '____'); slab(sl, 7.4, 0.7, 0.3, [cx + 1.2, ys[i], -0.2], { pal: 'base', tone: 'lo', name: `“${blank}”` }); labels.push(mark(blank, () => V(cx + 1.2, ys[i], 0.2), 'mark')); });
    const order = [2, 0, 1], ts = M.MIXED.map(([w]) => tile(wd, labels, w, { pal: 'red', w: 1.8, moves: true, name: `“${w}”` }));
    ups.push(c => M.MIXED.forEach((_, i) => { const k = M.fit7(c, i); ts[i].position.set(lerp(cx - 5.2, cx - 3.4, k), lerp(ys[order[i]], ys[i], k), 0.3 + 0.3 * Math.sin(Math.PI * k)); }));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
