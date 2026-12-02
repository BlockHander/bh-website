// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a strip
// of water with waves running across it and a float riding them, a small wave beside a big one, a lamp flashing SOS in
// Morse code above its row of dots and dashes, and a picture sent square by square as 1s and 0s.
// Colour code: red for what the page is about (the float, the amplitude, the big wave, the flash being sent, the
// squares that are 1); blue for the water and for the wavelength.
import * as THREE from 'three';
import { COLOR } from '../engine/colors.js';   // first: it sets PALETTE.glow before shadeMat('glow')
import { part, box, cyl, arrow, setArrow, lines, liveTube, shadeMat } from '../engine/parts.js';
import { V, mark, mover, ball, ghost } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { wave: 0, compare: 30, morse: 60, pixels: 90 };
const GLOW = shadeMat('glow'), RED = shadeMat('red'), PAPER = shadeMat('paper'), BASE = shadeMat('base');

// a wave surface: a few parallel live tubes across z, rewritten each frame from M.height
function surface(parent, x0, half, zs, { pal = 'blue', name = "Permukaan air", n = 120 } = {}) {
  const rows = zs.map(z => { const geo = liveTube(n, 0.05, 6), m = part(parent, geo, { pal, tone: 'mid', name }); m.userData.home = null;
    return { z, geo, pts: Array.from({ length: n + 1 }, () => V()) }; });
  return (c, A) => { for (const r of rows) { for (let i = 0; i <= n; i++) { const x = -half + 2 * half * i / n; r.pts[i].set(x0 + x, M.height(x, c, A), r.z); } r.geo.update(r.pts); } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener, 5.1 and 5.2: waves on water, a float riding them ----------
  {
    const x0 = ST.wave, half = 8, D = 2.4;
    const wg = asm('water1', root, { title: "Permukaan air", sub: "puncak dan lembah bergerak ke kanan" });
    const draw = surface(wg, x0, half, [-1.2, -0.6, 0, 0.6, 1.2]);
    part(wg, box(2 * half, 1.4, D + 0.4, 0.02), { pal: 'blue', tone: 'faint', pos: [x0, -1.1, 0], name: "Air", mat: ghost('blue', 0.18) });
    const cl = asm('calm1', root, { title: "Permukaan tenang", sub: "tempat air berada tanpa gelombang" });
    part(cl, box(2 * half, 0.01, 0.01, 0.002), { pal: 'dark', tone: 'lo', pos: [x0, 0, D / 2 + 0.25], name: "Permukaan tenang" });
    lines(cl, [x0 - half, 0, D / 2 + 0.25, x0 + half, 0, D / 2 + 0.25], COLOR.lo);
    const fg = asm('float1', root, { title: "Sebuah pelampung", sub: "naik turun; tidak ikut berpindah bersama gelombang" });
    const fl = mover(fg, ball, { pal: 'red', tone: 'hi', name: "Pelampung" });
    const ag = asm('amp1', root, { title: "Amplitudo", sub: "setinggi apa puncak naik di atas permukaan tenang" });
    const amp = arrow(ag, 'red', { r: 0.05, head: 0.2, headR: 0.1, name: "Amplitudo" });
    const lg = asm('wl1', root, { title: "Panjang gelombang", sub: "jarak dari satu puncak ke puncak berikutnya" });
    const wl = [arrow(lg, 'blue', { r: 0.04, head: 0.24, headR: 0.1, name: "Panjang gelombang" }), arrow(lg, 'blue', { r: 0.04, head: 0.24, headR: 0.1, name: "Panjang gelombang" })];
    let cx = 0;
    ups.push(c => { draw(c, M.AMP);
      fl.position.set(x0, M.height(0, c) + 0.05, D / 2 + 0.3); fl.scale.setScalar(0.3);
      cx = M.crestX(c, -M.LAMBDA);
      setArrow(amp, V(x0 + cx, 0, D / 2 + 0.25), V(0, M.AMP, 0));
      const mid = V(x0 + cx + M.LAMBDA / 2, M.AMP + 0.8, 0);
      setArrow(wl[0], mid, V(-M.LAMBDA / 2, 0, 0)); setArrow(wl[1], mid, V(M.LAMBDA / 2, 0, 0));
    });
    labels.push(mark('crest', () => V(x0 + cx, M.AMP + 0.35, -1.4), 'tick'), mark('trough', () => V(x0 + cx + M.LAMBDA / 2, -M.AMP - 0.4, -1.4), 'tick'),
      mark('amplitude', () => V(x0 + cx - 0.9, M.AMP / 2, D / 2 + 0.3), "vec red"), mark('wavelength', () => V(x0 + cx + M.LAMBDA / 2, M.AMP + 1.25, 0), "vec blue"),
      mark('float', () => V(x0 + 0.6, M.height(0, now) + 0.6, D / 2 + 0.3), 'mark'), mark("permukaan tenang", () => V(x0 + half + 0.6, 0, D / 2 + 0.25), 'tick'));
  }

  // ---------- 5.3 a small wave and a big one: the big one lifts its float three times as high ----------
  {
    const x0 = ST.compare, half = 6;
    const pairs = [['small3', "Gelombang kecil", M.SMALL, 2.2, 'blue'], ['big3', "Gelombang besar", M.BIG, -2.2, 'red']].map(([key, title, A, z, pal]) => {
      const g = asm(key, root, { title, sub: `amplitudo ${A} m` });
      const draw = surface(g, x0, half, [z - 0.5, z, z + 0.5], { pal, name: title });
      part(g, box(2 * half, 0.8, 1.6, 0.02), { pal: 'blue', tone: 'faint', pos: [x0, -1.4, z], name: "Air", mat: ghost('blue', 0.15) });
      const f = mover(g, ball, { pal: 'paper', tone: 'hi', name: "Pelampung" });
      return { A, z, draw, f };
    });
    ups.push(c => { for (const P of pairs) { P.draw(c, P.A); P.f.position.set(x0, M.height(0, c, P.A) + 0.05, P.z + 0.9); P.f.scale.setScalar(0.28); } });
    labels.push(mark(`kecil: ${M.SMALL} m`, () => V(x0 + half + 1.2, 0, 2.2), "vec blue"), mark(`besar: ${M.BIG} m`, () => V(x0 + half + 1.2, 0, -2.2), "vec red"));
  }

  // ---------- 5.4 SOS in Morse code: a lamp flashes, the marks below light in turn ----------
  {
    const x0 = ST.morse, s = 0.36, left = x0 - M.FLASHES.total * s / 2;
    const lp = asm('lamp4', root, { title: "Lampu isyarat", sub: "menyala untuk titik atau garis, mati untuk jeda" });
    part(lp, cyl(0.5, 0.3, 24), { pal: 'dark', tone: 'mid', pos: [x0, 0.15, -1.5], name: "Alas lampu" });
    part(lp, cyl(0.1, 1.6, 12), { pal: 'dark', tone: 'mid', pos: [x0, 1.1, -1.5], name: "Tiang lampu" });
    const bulb = part(lp, ball, { pal: 'paper', tone: 'hi', pos: [x0, 2.3, -1.5], name: "Lampu" }); bulb.scale.setScalar(0.6);
    const mk = asm('code4', root, { title: "Kodenya", sub: `${M.WORD}: ${M.marks.join(' ')}` });
    const tiles = M.FLASHES.list.map(([t, len]) => part(mk, box(len * s - 0.06, 0.2, 0.5, 0.03), { pal: 'paper', tone: 'mid', pos: [left + (t + len / 2) * s, 0.1, 0.8], name: len === 1 ? "Titik" : "Garis putus" }));
    ups.push(c => { const k = M.flashAt(c);
      if (bulb.material !== (k >= 0 ? GLOW : PAPER)) bulb.material = k >= 0 ? GLOW : PAPER;
      tiles.forEach((m, i) => { const want = i === k ? RED : PAPER; if (m.material !== want) m.material = want; });
    });
    labels.push(...M.marks.map((_, li) => { const fl = M.FLASHES.list.filter(f => f[2] === li), a = fl[0][0], b = fl.at(-1)[0] + fl.at(-1)[1];
      return mark(M.WORD[li], () => V(left + (a + b) / 2 * s, 0.7, 0.8), 'board'); }),
      mark('on', () => M.flashAt(now) >= 0 ? V(x0 + 0.9, 2.8, -1.5) : null, "vec red"));
  }

  // ---------- 5.5 a heart sent square by square: 1 is a colored square, 0 a blank one ----------
  {
    const x0 = ST.pixels, s = 0.9;
    const gd = asm('grid5', root, { title: "Gambarnya", sub: `${M.COLS} kali ${M.ROWS} kotak, dikirim satu per satu` });
    part(gd, box(M.COLS * s + 0.3, 0.1, M.ROWS * s + 0.3, 0.02), { pal: 'base', tone: 'lo', pos: [x0, -0.05, 0], name: "Layar" });
    const on = asm('ones5', root, { title: "Angka 1", sub: "kotak berwarna" }), off = asm('zeros5', root, { title: "Angka 0", sub: "kotak kosong" });
    const cells = [];
    M.PIC.forEach((row, r) => row.split('').forEach((b, k) => { const one = b === '1';
      const m = part(one ? on : off, box(s - 0.08, 0.3, s - 0.08, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 + (k - (M.COLS - 1) / 2) * s, 0.15, (r - (M.ROWS - 1) / 2) * s], name: one ? "Angka 1: berwarna" : "Angka 0: kosong" });
      m.userData.home = null; cells.push({ m, one }); }));
    ups.push(c => { const n = M.sent(c);
      cells.forEach((C, i) => { const got = i < n, want = got ? (C.one ? RED : PAPER) : BASE; if (C.m.material !== want) C.m.material = want; C.m.scale.y = got && C.one ? 1.6 : 0.4; C.m.position.y = C.m.scale.y * 0.15; });
    });
    labels.push(...M.PIC.map((row, r) => mark(row, () => V(x0 + (M.COLS / 2) * s + 1.2, 0.2, (r - (M.ROWS - 1) / 2) * s), 'tick')));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
