// The figure for musical styles and form: one scene per idea along +x, the camera flying between them.
// A piece is drawn as its sections, paper blocks in a row whose widths are their lengths and whose letters say which
// music they hold (the same letter, the same music). The blues is twelve bar blocks; history is a paper timeline.
// Colour code: red is the section sounding now (and the chorus, the hook; the V chord's pull); blue the contrasting
// material (B sections, verses, the IV chord, the genres). Every moving thing runs on loops that divide its scene's
// run; opening a breakdown plays it (../staff.js sounds()).
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { sounds } from '../staff.js';
import { V, mark, live, block, place, paint, smooth } from '../arts.js';
import * as M from './model.js';

export const ST = { open: 0, binary: 40, rondo: 80, song: 120, blues: 160, eras: 200 };
const lift = u => Math.sin(Math.PI * smooth(0, 0.25, u)) * 0.5 + 0.5 * smooth(0.1, 0.3, u) * (1 - smooth(0.8, 1, u));
const palFor = l => l[0] === 'A' ? 'paper' : l[0] === 'B' ? 'blue' : 'ink';

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // a row of sections centred on X at height y, each w wide; returns the blocks
  const row = (A, X, y, letters, w = 3.2, names = letters) => letters.map((l, i) => { const b = block(A, palFor(l), `Sección ${names[i]}`); const x = X - letters.length * w / 2 + i * w; place(b, x + 0.12, x + w - 0.12, y, y + 2, -0.7, 0.7); b.userData.y = y; return b; });
  const light = (blocks, letters, k, u) => blocks.forEach((b, i) => { paint(b, i === k ? 'red' : palFor(letters[i])); b.position.z = i === k ? 0.8 * lift(u) : 0; });

  // ---------- opener: Twinkle, Twinkle as A B A ----------
  {
    const X = ST.open;
    const A = asm('twinkleForm', root, { title: "“Twinkle, Twinkle” en secciones", sub: "A, luego B, luego A otra vez", sound: { play: M.tokens(M.TW_FORM), bpm: 140 } });
    const bl = row(A, X, 1, M.TW_FORM, 5);
    labels.push(...M.TW_FORM.map((l, i) => mark(l, V(X - 7.5 + i * 5 + 2.3, 4.0, 0.8), 'vec')), ...M.TW_FORM.map((l, i) => mark(M.TW_WORDS[l].split(' / ')[0], V(X - 7.5 + i * 5 + 2.5, 0.2, 1.2), 'mark')));
    ups.push(s => { const c = M.through(s, 'open', M.TW_FORM.length); light(bl, M.TW_FORM, c.k, c.u); });
  }

  // ---------- 8.1 binary and ternary: A B, then A B A ----------
  {
    const X = ST.binary;
    const forms = M.FORMS.map(([n, ls, d], i) => { const A = asm(`f_${n}`, root, { title: `Forma ${n[0].toUpperCase() + n.slice(1)}`, sub: `${ls.join(' ')}: ${d}`, sound: { play: M.tokens(ls), bpm: 140 } }); return { A, ls, bl: row(A, X, 4.4 - i * 4.2, ls, 4) }; });
    labels.push(...M.FORMS.map(([n, ls], i) => mark(`${n}: ${ls.join(' ')}`, V(X - 6.2, 7.2 - i * 4.2, 0), 'board')));
    ups.push(s => {
      const c = M.formAt(s), f = forms[c.k], k = Math.min(f.ls.length - 1, Math.floor(c.u * f.ls.length));
      forms.forEach((g, i) => light(g.bl, g.ls, i === c.k ? k : -1, (c.u * f.ls.length) % 1));
    });
  }

  // ---------- 8.2 rondo (A B A C A) and theme and variations (A A1 A2 A3) ----------
  {
    const X = ST.rondo;
    const rows = M.LONG.map(([n, ls, d], i) => { const A = asm(i ? 'variations' : 'rondoForm', root, { title: n[0].toUpperCase() + n.slice(1), sub: `${ls.join(' ')}: ${d}`, ...(i ? { sound: { play: `${M.TW.A} | ${M.VARIATION}`, bpm: 120 } } : {}) }); return { A, ls, bl: row(A, X, 4.4 - i * 4.2, ls, 3.6) }; });
    // each variation wears more decoration: small paper studs on its top, one more each time
    rows[1].bl.forEach((b, i) => { for (let j = 0; j < i * 2; j++) { const st = part(rows[1].A, box(0.3, 0.3, 0.3, 0.05), { pal: 'paper', tone: 'lo', name: "Adorno" }); st.position.set(b.position.x - 1.2 + j * (2.4 / Math.max(1, i * 2 - 1)), 2.37, 0); } });
    labels.push(...M.LONG.flatMap(([n, ls], i) => ls.map((l, j) => mark(l, V(X - ls.length * 1.8 + j * 3.6 + 1.4, 7.0 - i * 4.2, 0.8), 'vec'))),
      ...M.LONG.map(([n], i) => mark(n, V(X - 9.8, 5.2 - i * 4.2, 0), 'board')));
    ups.push(s => {
      const c = M.longAt(s), r = rows[c.k], k = Math.min(r.ls.length - 1, Math.floor(c.u * r.ls.length));
      rows.forEach((g, i) => light(g.bl, g.ls, i === c.k ? k : -1, (c.u * r.ls.length) % 1));
    });
  }

  // ---------- 8.3 verse–chorus: a song's sections in order, widths by length ----------
  {
    const X = ST.song, W = 22, unit = W / M.SONG_LEN;
    const A = asm('songForm', root, { title: "Una canción de estrofa y coro", sub: `${M.SONG.length} secciones; el coro ${M.choruses} veces` });
    const col = k => k === 'C' ? 'red' : k === 'V' ? 'blue' : k === 'B' ? 'ink' : 'paper';
    let x = X - W / 2;
    const bl = M.SONG.map(([n, k, len]) => { const b = block(A, col(k), n); place(b, x + 0.1, x + len * unit - 0.1, 1, 3, -0.7, 0.7); b.userData.x = x; x += len * unit; return b; });
    labels.push(...M.SONG.map(([n, , len], i) => mark(n, V(bl[i].userData.x + len * unit / 2, i % 2 ? 4.4 : 5.2, 0.8), 'mark')));
    ups.push(s => { const c = M.songAt(s); bl.forEach((b, i) => { b.position.z = i === c.k ? 0.9 * lift(c.u) : 0; b.scale.y = i === c.k ? 2 + 0.8 * lift(c.u) : 2; b.position.y = 1 + b.scale.y / 2; }); });
  }

  // ---------- 8.4 the 12-bar blues: three lines of four bars ----------
  {
    const X = ST.blues;
    const A = asm('blues', root, { title: "El blues de 12 compases", sub: "I I I I | IV IV I I | V IV I I", sound: { play: M.bluesTokens(), bpm: 160 } });
    const col = c => c === 'I' ? 'paper' : c === 'IV' ? 'blue' : 'red';
    const bl = M.BLUES.map((c, i) => { const b = block(A, col(c), `Compás ${i + 1}: ${c}`); const x = X - 8 + (i % 4) * 4, y = 7 - Math.floor(i / 4) * 2.8; place(b, x + 0.15, x + 3.85, y, y + 2, -0.6, 0.6); return b; });
    labels.push(...M.BLUES.map((c, i) => mark(c, V(X - 6.4 + (i % 4) * 4, 8 - Math.floor(i / 4) * 2.8, 0.9), 'vec')),
      ...[0, 1, 2].map(r => mark(`line ${r + 1}`, V(X - 8.4, 8 - r * 2.8, 0.4), 'tick')));
    ups.push(s => { const c = M.barAt(s); bl.forEach((b, i) => { b.position.z = i === c.k ? 0.8 * Math.sin(Math.PI * smooth(0, 1, c.u)) : 0; }); });
  }

  // ---------- 8.5 eras and genres on a timeline, 1600 to 2000 ----------
  {
    const X = ST.eras, W = 24, xOf = y => X - W / 2 + W * (y - M.Y0) / (M.Y1 - M.Y0);
    const eA = asm('eras', root, { title: "Épocas de la música clásica occidental", sub: "Barroco, Clásico, Romántico y después" });
    const gA = asm('genres', root, { title: "Estilos populares", sub: "el blues, el jazz, el rock and roll, el hip-hop" });
    const bands = M.ERAS.map(([n, a, b], i) => { const m = block(eA, i % 2 ? 'base' : 'paper', `${n}, ${a}–${b}`); place(m, xOf(a) + 0.06, xOf(b) - 0.06, 0, 1.4, -0.8, 0.8); return m; });
    const posts = M.GENRES.map(([n, y]) => { const m = block(gA, 'blue', `${n}, alrededor de ${y}`); place(m, xOf(y) - 0.25, xOf(y) + 0.25, 1.4, 4, -0.25, 0.25); return m; });
    labels.push(...M.ERAS.map(([n, a, b, who], i) => mark(`${n}<br><i>${who}</i>`, V((xOf(a) + xOf(b)) / 2, i % 2 ? -2.4 : -1.0, 1.0), 'mark')),
      ...M.GENRES.map(([n, y], i) => mark(n, V(xOf(y) - 0.4, 4.6 + (i % 2) * 0.9, 0), "vec blue")),
      ...[1600, 1700, 1800, 1900, 2000].map(y => mark(`${y}`, V(xOf(y) + 0.3, 1.9, 1.0), 'tick')));
    ups.push(s => {
      const c = M.eraAt(s), n = M.ERAS.length;
      bands.forEach((m, i) => { paint(m, i === c.k ? 'red' : i % 2 ? 'base' : 'paper'); m.position.z = i === c.k ? 0.4 : 0; });
      posts.forEach((m, i) => { paint(m, i === c.k - n ? 'red' : 'blue'); m.scale.y = i === c.k - n ? 2.6 + 1.2 * Math.sin(Math.PI * smooth(0, 1, c.u)) : 2.6; m.position.y = 1.4 + m.scale.y / 2; });
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); sounds(E); } };
}
