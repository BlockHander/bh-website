// The figure: one scene per idea along +x, the camera flying between them page by page. Letters are paper tiles and
// words are paper blocks standing on the page, facing the reader. Colour code: red is what is being read or said
// right now (the letter just said, the word the finger is on, the new first sound, the clap, the sound pushed into
// its box); blue what stays the same or is done (the -at ending, the matched small letters). Every letter and count
// comes from model.js.
import * as THREE from 'three';
import { tile, tiles, sentence, soundBoxes, chip, card, wordW, stroke, setStroke, pop, paint, face, T, V } from '../k2e.js';
import { part, box } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, print: 40, cases: 80, rhyme: 120, syllables: 160, sounds: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: the alphabet, 26 tiles in two rows, said one at a time ----------
  {
    const ox = ST.open, g = asm('abc', root, { title: "Alfabet", sub: "26 huruf, a sampai z" });
    const now0 = asm('said', root, { title: "Huruf yang sedang diucapkan", sub: "setiap huruf punya nama dan bunyi" });
    part(g, box(13 * T + 0.5, 2 * T + 0.9, 0.06, 0.03), { pal: 'board', tone: 'faint', name: "Deretan alfabet", pos: [ox, 0, -0.14] });
    const ts = M.ABC.map((L, i) => { const m = tile(g, { name: `Huruf ${L}`, pos: [ox + (i % 13 - 6) * T, (i < 13 ? 0.5 : -0.5) * (T + 0.1), 0] }); m.userData.home = null; return m; });
    const hi = tile(now0, { pal: 'red', name: "Huruf yang sedang diucapkan" }); hi.userData.home = null;
    ts.forEach((m, i) => labels.push({ cls: 'let', html: M.ABC[i], at: () => M.said0(now) > i && out(now) > 0.5 ? m.position.clone().setZ(0.16) : null }));
    ups.push(c => {
      const n = M.said0(c), o = out(c);
      ts.forEach((m, i) => pop(m, n > i ? o : 0));
      hi.visible = n > 0 && o > 0.5; if (hi.visible) hi.position.copy(ts[n - 1].position).setZ(0.03);
    });
  }

  // ---------- how print works: a page of three lines, read word by word ----------
  {
    const ox = ST.print, g = asm('page1', root, { title: "Satu halaman tulisan cetak", sub: "tiga baris, dibaca dari kiri ke kanan dan dari atas ke bawah" });
    card(g, 9.6, 5.2, [ox, 0.2, -0.16], { pal: 'paper', tone: 'lo', name: "Halamannya" });
    const rows = M.LINES1.map((ws, l) => { const S = sentence(g, ws, V(ox - 4.2, 1.5 - l * 1.3, 0), { left: true }); labels.push(...S.labels); return S; });
    const fg = asm('finger1', root, { title: "Di mana kita membaca", sub: "kata yang sedang dibaca diberi garis bawah; garisnya bergerak ke kanan, lalu turun ke baris berikutnya" });
    const under = stroke(fg, { r: 0.05, pal: 'red', name: "Penunjuk di bawah kata" });
    mark("mulai dari sini", V(ox - 4.6, 2.35, 0), 'cap');
    ups.push(c => {
      const n = M.read1(c), o = out(c), [l, k] = M.where1(Math.max(n, 1));
      rows.forEach((S, r) => S.blocks.forEach((m, i) => paint(m, n > 0 && o > 0.5 && r === l && i === k ? 'red' : 'paper')));
      const b = rows[l].blocks[k], hw = wordW(M.LINES1[l][k]) / 2;
      under.visible = n > 0 && o > 0.5; if (under.visible) setStroke(under, V(b.position.x - hw, b.position.y - 0.45, 0.1), V(b.position.x + hw, b.position.y - 0.45, 0.1));
    });
  }

  // ---------- capital and small letters: each small letter slides under its capital ----------
  {
    const ox = ST.cases, n = M.PAIRS2.length, step = 1.3, x0 = ox - (n - 1) / 2 * step;
    const cg = asm('caps2', root, { title: "Huruf kapital", sub: "huruf-huruf besar, di awal nama dan kalimat" });
    const sg = asm('small2', root, { title: "Huruf kecil", sub: "kebanyakan huruf dalam sebuah buku adalah huruf kecil" });
    M.PAIRS2.forEach(([C], i) => { const m = tile(cg, { name: `Kapital ${C}`, pos: [x0 + i * step, 1.1, 0] }); labels.push({ cls: 'let', html: C, at: face(m) }); });
    const order = [3, 0, 5, 1, 4, 2];                   // where each small letter starts, mixed up along the bottom
    const sm = M.PAIRS2.map(([, s], i) => { const m = tile(sg, { name: `Kecil ${s}` }); m.userData.home = null; labels.push({ cls: 'let', html: s, at: face(m) }); return m; });
    const mg = asm('match2', root, { title: "Pasangan yang cocok", sub: "huruf kapital dan huruf kecil punya nama dan bunyi yang sama" });
    const ring = part(mg, new THREE.TorusGeometry(0.56, 0.03, 8, 48), { pal: 'red', tone: 'hi', name: "Pasangan yang sedang dicocokkan" }); ring.userData.home = null;
    ups.push(c => {
      const done = M.matched2(c), t = M.smooth(0, 0.7, M.move2(c)), o = out(c);
      sm.forEach((m, i) => {
        const A = V(x0 + order[i] * step, -1.9, 0), B = V(x0 + i * step, 0.1, 0), k = i < done - 1 ? 1 : i === done - 1 ? t : 0;
        m.position.lerpVectors(A, B, k * o).y += Math.sin(Math.PI * k) * 0.6;
        paint(m, i === done - 1 && o > 0.5 ? 'red' : i < done - 1 && o > 0.5 ? 'blue' : 'paper');
      });
      ring.visible = done > 0 && o > 0.5; if (ring.visible) ring.position.set(x0 + (done - 1) * step, 0.6, 0.16), ring.scale.set(1.05, 1.75, 1);
    });
  }

  // ---------- rhyming words: the -at stays, a new first letter comes in ----------
  {
    const ox = ST.rhyme;
    const rg = asm('rime3', root, { title: "Akhiran: -at", sub: "kata-kata berima berakhir dengan bunyi yang sama" });
    const R = tiles(rg, M.RIME3, V(ox + 0.45, 1.2, 0), { pal: () => 'blue' }); labels.push(...R.labels);
    const og = asm('onset3', root, { title: "Bunyi pertama", sub: "ganti bunyi pertamanya, dan katanya berubah, tetapi tetap berima" });
    const on = tile(og, { pal: 'red', name: "Huruf pertama yang baru" }); on.userData.home = null;
    labels.push({ cls: 'let', html: '', at: face(on), text: () => M.ONSETS3[Math.max(M.on3(now), 1) - 1] });
    const lg = asm('list3', root, { title: "Kata-kata berima", sub: M.RHYMES3.join(', ') });
    const list = M.RHYMES3.map((w, i) => { const m = part(lg, box(1.3, 0.62, 0.16, 0.05), { pal: 'paper', tone: 'lo', name: `Kata ${w}` }); m.userData.home = null; m.position.set(ox - 3.2 + i * 1.6, -1.2, 0); labels.push({ cls: 'word big', html: w, at: face(m) }); return m; });
    const xOn = ox + 0.45 - R.W / 2 - T * 0.5 - 0.08;
    ups.push(c => {
      const n = M.on3(c), u = M.U(c), o = out(c), k = M.smooth(0, 0.35, M.stepPart(u, M.ONSETS3.length, 0.04, 0.84));
      on.visible = n > 0 && o > 0.5; on.position.set(xOn - (1 - k) * 1.4, 1.2 + (1 - k) * 0.9, 0);
      list.forEach((m, i) => pop(m, i < n - 1 || (i === n - 1 && k > 0.95) ? o : 0));
    });
  }

  // ---------- syllables: each word splits into the parts you clap ----------
  {
    const ox = ST.syllables;
    const keys = ['dog4', 'rabbit4', 'picnic4', 'butterfly4'];
    const words = M.WORDS4.map((parts, w) => {
      const g = asm(keys[w], root, { title: parts.join(''), sub: `${parts.length} ${parts.length === 1 ? "bagian: satu tepukan" : 'parts: ' + parts.length + ' claps'}` });
      const y = 2.1 - w * 1.4;
      const W = parts.map(p => 0.24 * p.length + 0.3);
      const ms = parts.map((p, i) => { const m = part(g, box(W[i], 0.7, 0.24, 0.05), { pal: 'paper', tone: 'mid', name: `Bagian “${p}”` }); m.userData.home = null; labels.push({ cls: 'word big', html: p, at: face(m) }); return m; });
      const tot = W.reduce((a, b) => a + b, 0);
      const place = gap => { let x = ox - 1.2 - (tot + gap * (parts.length - 1)) / 2; ms.forEach((m, i) => { m.position.set(x + W[i] / 2, y, 0); x += W[i] + gap; }); };
      mark(String(parts.length), () => M.clap4(now) >= M.WORDS4.slice(0, w + 1).flat().length && out(now) > 0.5 ? V(ox + 2.9, y, 0) : null, "num red");
      return { ms, place };
    });
    mark('claps', V(ox + 2.9, 2.9, 0), 'cap');
    ups.push(c => {
      const n = M.clap4(c), [cw, cp] = M.which4(Math.max(n, 1)), o = out(c);
      words.forEach(({ ms, place }, w) => {
        const split = n > 0 && o > 0.5 && (w < cw || w === cw) ? 1 : 0;
        place(0.32 * split);
        ms.forEach((m, i) => paint(m, n > 0 && o > 0.5 && w === cw && i === cp ? 'red' : split && (w < cw || i < cp) ? 'blue' : 'paper'));
      });
    });
  }

  // ---------- the sounds in a word: a chip into a box for each sound ----------
  {
    const ox = ST.sounds;
    const rows = M.WORDS5.map(({ w, sounds }, r) => {
      const y = 1.7 - r * 3.2;
      const g = asm(`word5${r}`, root, { title: `Kata ${w}`, sub: `${w.length} huruf, ${sounds.length} bunyi` });
      const L = tiles(g, w.split(''), V(ox, y + 0.95, 0)); labels.push(...L.labels);
      const B = soundBoxes(g, V(ox, y - 0.15, 0), sounds.length, { name: `Kotak bunyi untuk ${w}` });
      const cg = asm(`chips5${r}`, root, { title: `Bunyi dalam ${w}`, sub: sounds.map(s => `/${s}/`).join(' ') });
      const cs = sounds.map((s, i) => chip(cg, { name: `Bunyi /${s}/` }));
      return { L, B, cs, y };
    });
    ups.push(c => {
      const n = M.push5(c), [wr, k] = M.which5(Math.max(n, 1)), t = M.smooth(0, 0.6, M.slide5(c)), o = out(c);
      rows.forEach(({ L, B, cs, y }, r) => cs.forEach((m, i) => {
        const done = n > 0 && (r < wr || (r === wr && i <= k)), cur = r === wr && i === k && n > 0;
        const A = V(ox - B.W / 2 - 1.4, y - 1.25, 0.08), P = B.cell(i);
        m.position.lerpVectors(A, P, done ? (cur ? t : 1) : 0);
        pop(m, done && o > 0.5 ? 1 : 0);
        paint(m, cur ? 'red' : 'blue');
        paint(L.tiles[i], cur && o > 0.5 ? 'red' : 'paper');
      }));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
