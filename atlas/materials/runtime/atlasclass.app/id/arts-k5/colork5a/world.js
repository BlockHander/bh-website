// The figure: one scene per idea along +x, the camera flying between them page by page. The painter's wheel is cut from
// card, every wedge in its own real hue (engine/colors.js HUES: this chapter's subject is colour); a color's name is its
// label. Tints and shades are films of white paper or black ink laid over red, so they are real blends. Colour code:
// each hue is itself; the lifted wedge, the mix being made or the ring is the one lit thing. Every name and moment comes
// from model.js.
import * as THREE from 'three';
import { sheet, slab, wedge, disc, rect, stroke, setStroke, pop, V } from '../k5a.js';
import { part, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, primary: 40, mix: 80, temp: 120, value: 160, comp: 200 };

const D = Math.PI / 180;
const cap = h => h[0].toUpperCase() + h.slice(1);
const ang = i => (90 - 60 * i) * D;                    // the centre angle of hue i on the wheel (red at the top, clockwise)

// a disc of a color, in its own hue
function colorDisc(parent, h, R, { name = cap(h), depth = 0.14 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  slab(g, disc(R), { pal: h, depth, name });
  return g;
}
// the wheel: one group per hue (so it can step forward); groups[h], and where its label goes
// groupOf(h): the assembly each hue's wedge goes in
const hueAsm = (asm, root, key) => h => asm(`${key}${h}`, root, { title: cap(h), sub: M.PRIMARY.includes(h) ? "sebuah warna primer" : `sebuah warna sekunder: ${M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')}` });
function wheel(at, groupOf, { R = 3, r0 = 0.9 } = {}) {
  const groups = {}, labels = [];
  M.WHEEL.forEach((h, i) => {
    const g = groupOf(h);
    const inner = new THREE.Group(); inner.position.copy(at); g.add(inner);
    const a = ang(i);
    slab(inner, wedge(R, a - 30 * D, a + 30 * D, r0), { pal: h, depth: 0.2, name: M.PRIMARY.includes(h) ? cap(h) : `${cap(h)}: dicampur dari ${M.MIXES.find(m => m[2] === h).slice(0, 2).join(' and ')}` });
    groups[h] = { g, inner, a, lift(s) { inner.position.set(at.x + Math.cos(a) * 0.35 * s, at.y + Math.sin(a) * 0.35 * s, at.z + 0.5 * s); } };
    labels.push({ cls: 'num sm', html: h, at: () => V(inner.position.x + Math.cos(a) * (R + 0.75), inner.position.y + Math.sin(a) * (R + 0.6), inner.position.z + 0.2) });
  });
  return { groups, labels };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: the wheel, each hue stepping forward in turn ----------
  {
    const W = wheel(V(ST.open, 0, 0), hueAsm(asm, root, 'w_'));
    labels.push(...W.labels);
    ups.push(c => { const { k, u } = M.openAt(c); M.WHEEL.forEach((h, i) => W.groups[h].lift(i === k ? M.smooth(0, 0.2, u) * (1 - M.smooth(0.8, 1, u)) : 0)); });
  }

  // ---------- VA:Cr2 the three primaries: paints you cannot mix from other paints ----------
  {
    const ox = ST.primary, xs = [-3.4, 0, 3.4];
    const g = asm('jars', root, { title: "Tiga stoples cat", sub: "merah, kuning, dan biru: warna-warna primer" });
    const tops = M.PRIMARY.map((h, i) => {
      const x = ox + xs[i];
      part(g, cyl(1.05, 2.2, 48), { pal: 'paper', tone: 'mid', name: "Toples", pos: [x, -0.4, 0] });
      const t = part(g, cyl(0.98, 0.12, 48), { pal: h, tone: 'hi', name: `cat ${cap(h)}`, pos: [x, 0.72, 0] }); t.userData.home = null;
      mark(h, V(x, -2.1, 1.1), 'num');
      return t;
    });
    const dg = asm('drop', root, { title: "Setetes warna primer", sub: "tidak ada campuran cat lain yang menghasilkannya" });
    const drops = M.PRIMARY.map((h, i) => { const m = part(dg, new THREE.SphereGeometry(0.42, 28, 18), { pal: h, tone: 'hi', name: `cat ${cap(h)}` }); m.userData.home = null; m.position.set(ox + xs[i], 2.3, 0); return m; });
    ups.push(c => { const { k, u } = M.turn(c, 3); tops.forEach((t, i) => { t.position.y = 0.72 + (i === k ? 0.25 * Math.sin(Math.PI * u) : 0); }); drops.forEach((m, i) => pop(m, i === k ? M.smooth(0, 0.25, u) * (1 - M.smooth(0.75, 1, u)) : 0)); });
  }

  // ---------- VA:Cr2 two primaries mixed make a secondary ----------
  {
    const ox = ST.mix, ys = [2.7, 0, -2.7];
    sheet(asm('mixpage', root, { title: "Sebuah bagan pencampuran", sub: "dua warna primer masuk, satu warna sekunder keluar" }), 11, 8.4, [ox, 0, -0.12], { name: "Kertas" });
    M.MIXES.forEach(([a, b, s], k) => {
      const y = ys[k], g = asm(`mix_${s}`, root, { title: `${cap(a)} + ${b} = ${s}`, sub: `mencampur cat ${a} dan ${b} menghasilkan ${s}` });
      const A = colorDisc(g, a, 0.85), B = colorDisc(g, b, 0.85), S = colorDisc(g, s, 0.95, { name: cap(s) });
      [A, B, S].forEach(o => { o.userData.home = null; });
      mark('+', V(ox - 2.4, y, 0.2), 'num'); mark('=', V(ox + 0.6, y, 0.2), 'num');
      mark(s, () => S.visible ? V(ox + 2.9, y - 1.3, 0.2) : null, 'num sm');
      ups.push(c => {
        const u = M.mixU(c, k), o = 1 - M.smooth(0.93, 0.995, M.U(c)), m = M.smooth(0.1, 0.45, u) * o;
        A.position.set(ox - 3.9 + 0.3 * m, y, 0); B.position.set(ox - 0.9 - 0.3 * m, y, 0);
        pop(S, M.smooth(0.45, 0.7, u) * o); S.position.set(ox + 2.9, y, 0); S.rotation.z = 2 * Math.PI * M.smooth(0.45, 1, u);
      });
    });
  }

  // ---------- VA:Re7 warm colors and cool colors: two halves of the wheel ----------
  {
    const wg = asm('warm', root, { title: "Warna hangat", sub: "merah, jingga, dan kuning: warna api dan matahari" });
    const cg = asm('cool', root, { title: "Warna dingin", sub: "hijau, biru, dan ungu: warna air, langit, dan dedaunan" });
    const W = wheel(V(ST.temp, 0, 0), h => M.WARM.includes(h) ? wg : cg);
    labels.push(...W.labels);
    // the line that splits the wheel into its warm and cool halves
    const split = stroke(root, { r: 0.04, pal: 'ink', tone: 'lo', name: "Pembagian hangat dan dingin" });
    setStroke(split, V(ST.temp + 4 * Math.cos(120 * D), 4 * Math.sin(120 * D), 0.3), V(ST.temp + 4 * Math.cos(-60 * D), 4 * Math.sin(-60 * D), 0.3));
    mark('warm', V(ST.temp + 4.6, 2.6, 0.2), "vec red"); mark('cool', V(ST.temp - 4.6, -2.6, 0.2), "vec blue");
    ups.push(c => { const w = M.warmUp(c), k = M.coolUp(c); M.WARM.forEach(h => W.groups[h].lift(w)); M.COOL.forEach(h => W.groups[h].lift(k)); });
  }

  // ---------- VA:Cr2 tints and shades: white or black added to red ----------
  {
    const ox = ST.value, n = 2 * M.STEPS + 1, step = 1.5, x = i => ox + (i - M.STEPS) * step;
    const tg = asm('tints', root, { title: "Tint", sub: "merah yang ditambah putih: lebih terang" });
    const sg = asm('shades', root, { title: "Shade", sub: "merah yang ditambah hitam: lebih gelap" });
    const rg = asm('pure', root, { title: "Merah", sub: "warna itu sendiri, tanpa tambahan apa pun" });
    for (let i = 0; i < n; i++) {
      const v = M.STEPS - i, g = v > 0 ? tg : v < 0 ? sg : rg;
      slab(g, rect(1.25, 1.25), { pal: 'red', depth: 0.12, name: v ? `${v > 0 ? "Tint" : "Shade"} ${Math.abs(v)}` : "Merah", pos: [x(i), 0, 0] });
      if (v) slab(g, rect(1.25, 1.25), { pal: v > 0 ? 'paper' : 'ink', depth: 0.02, opacity: M.TINT(Math.abs(v)), name: v > 0 ? "Putih ditambahkan" : "Hitam ditambahkan", pos: [x(i), 0, 0.13] });
    }
    mark("tint: tambahkan putih", V(x(1), 1.4, 0.2), 'mark'); mark("shade: tambahkan hitam", V(x(5), 1.4, 0.2), 'mark'); mark('red', V(x(3), -1.3, 0.2), "vec red");
    const ring = part(asm('ring', root, { title: "Tingkat ini", sub: "satu langkah lebih terang atau lebih gelap setiap kali" }), new THREE.TorusGeometry(0.95, 0.06, 10, 48), { pal: 'ink', tone: 'hi', name: "Langkah yang sedang dilihat" });
    ring.userData.home = null;
    ups.push(c => ring.position.set(ox - M.STEPS * step * Math.sin(2 * Math.PI * M.U(c)), 0, 0.3));
  }

  // ---------- VA:Re7 complements: straight across the wheel ----------
  {
    const at = V(ST.comp, 0, 0), W = wheel(at, hueAsm(asm, root, 'c_'));
    labels.push(...W.labels);
    const rg = asm('pair', root, { title: "Warna komplementer", sub: "berseberangan pada roda warna" });
    const rod = stroke(rg, { r: 0.07, pal: 'ink', tone: 'hi', name: "Tepat berseberangan di roda warna" });
    part(rg, new THREE.SphereGeometry(0.16, 18, 12), { pal: 'ink', tone: 'hi', name: "Pusat roda warna", pos: [at.x, at.y, 0.4] });
    ups.push(c => {
      const { k, u } = M.compAt(c), a = (90 - 120 * (k + M.smooth(0.82, 1, u))) * D, lift = M.smooth(0.05, 0.2, u) * (1 - M.smooth(0.7, 0.82, u));
      M.WHEEL.forEach(h => W.groups[h].lift(M.PAIRS[k].includes(h) ? lift : 0));
      setStroke(rod, V(at.x + 2.2 * Math.cos(a), 2.2 * Math.sin(a), 0.45), V(at.x - 2.2 * Math.cos(a), -2.2 * Math.sin(a), 0.45));
    });
  }

  return { labels, update: (s) => { for (const f of ups) f(s.c); } };
}
