// The figure for Diffraction: one scene per idea, spread along +x. Wavefronts and intensity curves are live tubes on
// graph paper. Colour code: red is the light arriving (or the first source), blue the light leaving (or the second
// source); ink is the total pattern. In 6.4 the three colors of light are drawn red, ink (green) and blue.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, arc, wave, trace, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { huygens: 0, single: 32, airy: 64, grating: 96, bragg: 128 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);

  // ---------- 6.1 Huygens: every point of the gap a new source; the wave spreads past the edges ----------
  {
    const X = ST.huygens, U = 0.55, xs = [-6, 14], ys = 10, B = graphBoard(root, { at: [X, 0, 0], x: xs, y: [-ys, ys], unit: U, grid: [1, 1], axes: false });
    const bg = asm('gap', root, { title: "Sebuah celah pada penghalang", sub: "selebar beberapa panjang gelombang, menyempit dan melebar" });
    const top = part(bg, box(0.3, 1, 0.6, 0.02), { pal: 'dark', tone: 'mid', name: "Penghalang" }), bot = part(bg, box(0.3, 1, 0.6, 0.02), { pal: 'dark', tone: 'mid', name: "Penghalang" });
    top.userData.home = bot.userData.home = null;
    const ig = asm('plane', root, { title: "Gelombang yang datang", sub: "puncak-puncak lurus, berjarak satu panjang gelombang" });
    const inc = Array.from({ length: 6 }, () => trace(ig, { n: 2, pal: 'red', r: 0.03, name: "Puncak datang" }));
    const og = asm('spread', root, { title: "Gelombang di balik celah", sub: "lurus di tengah, melengkung di tepi-tepinya" });
    const outC = Array.from({ length: 14 }, () => trace(og, { n: 60, pal: 'blue', r: 0.03, name: "Puncak di balik celah" }));
    const wg = asm('wavelets', root, { title: "Gelombang kecil Huygens", sub: "lingkaran-lingkaran kecil dari titik-titik di sepanjang celah; puncak baru adalah selubungnya" });
    const wl = Array.from({ length: 7 }, () => trace(wg, { n: 40, pal: 'ink', tone: 'lo', r: 0.015, name: "Gelombang kecil" }));
    const sp = [1, -1].map(() => dashed(og, "Arah gelap pertama", 16, { pal: 'ink', tone: 'mid' }));
    let a = 0; const tmp = [];
    labels.push(live(() => B.P(-5.6, ys - 0.8), () => `celah <i>a</i> = ${a.toFixed(1)}<i>λ</i>`, 'vec'), live(() => B.P(9, ys - 0.8), () => `sebaran ±${M.spreadOf(a).toFixed(0)}°`, "vec blue"));
    ups.push(s => {
      const c = t(s, 'huygens'), u = (c / M.PERIOD) % 1; a = M.gapOf(c);
      const h = a / 2;
      top.scale.y = (ys - h) * U; top.position.copy(B.P(0, (ys + h) / 2, 0.1)); bot.scale.y = (ys - h) * U; bot.position.copy(B.P(0, -(ys + h) / 2, 0.1));
      inc.forEach((p, i) => { const x = -(i + 1) + u; p.set([B.P(x, -ys, 0.15), B.P(x, ys, 0.15)]); });
      outC.forEach((p, i) => {
        const r = i + u; tmp.length = 0;
        // the crest r past the gap: quarter-circles of radius r about each edge, joined by the straight part across the gap
        for (let j = 0; j <= 20; j++) { const th = Math.PI / 2 * (1 - j / 20); tmp.push([r * Math.cos(th), h + r * Math.sin(th)]); }
        for (let j = 1; j <= 20; j++) { const th = -Math.PI / 2 * j / 20; tmp.push([r * Math.cos(th), -h + r * Math.sin(th)]); }
        const pts = tmp.filter(([x, y]) => x <= xs[1] && Math.abs(y) <= ys).map(([x, y]) => B.P(x, y, 0.15));
        p.visible = pts.length > 1; if (p.visible) p.set(pts);
      });
      const r0 = 2 + u; // wavelets for one crest
      wl.forEach((w, k) => { const y0 = -h + 2 * h * k / 6, pts = []; for (let j = 0; j <= 40; j++) { const th = -Math.PI / 2 + Math.PI * j / 40; pts.push(B.P(r0 * Math.cos(th), y0 + r0 * Math.sin(th), 0.12)); } w.set(pts); });
      const th = M.spreadOf(a) * Math.PI / 180;
      sp.forEach((d, i) => d(B.P(0, 0, 0.12), B.P(13 * Math.cos(th), (i ? -1 : 1) * Math.min(13 * Math.sin(th), ys), 0.12)));
    });
  }

  // ---------- 6.2 the single slit: a bright center twice as wide as the side fringes ----------
  {
    const X = ST.single, ym = 30, B = graphBoard(root, { at: [X, 0, 0], x: [-ym, ym], y: [0, 1.1], unit: [0.36, 7], grid: [2.5, 0.1], ticks: [10, 0.5], axes: false });
    lines(root, [...B.P(-ym, 0, 0.01).toArray(), ...B.P(ym, 0, 0.01).toArray()], COLOR.axis);
    const pg = asm('slitPattern', root, { title: "Pola pada layar", sub: "I = I₀ (sin β / β)², β = π a sin θ / λ" });
    const cv = wave(B, pg, { pal: 'ink', name: "Intensitas", n: 400 });
    const dg = asm('darks', root, { title: "Pita gelap pertama", sub: "di mana a sin θ = ±λ" });
    const dk = [1, -1].map(() => { const m = dot(dg, { name: "Pita gelap pertama", pal: 'red', r: 0.12 }); m.userData.home = null; return m; });
    const wg = asm('central', root, { title: "Maksimum pusat", sub: "di antara pita gelap pertama: selebar 2λL/a" });
    const span = rod(wg, { r: 0.05, pal: 'blue', name: "Lebar pusat" });
    let a = 0;
    labels.push(...[-30, -20, -10, 10, 20, 30].map(y => ({ cls: 'tick', html: fmt(y, 0), at: () => B.P(y, 0).add(V(0.12, -0.3, 0)) })), mark("mm pada layar", () => B.P(ym, 0).add(V(0.4, -0.6, 0)), 'axis'),
      live(() => B.P(-ym + 1, 1.0), () => `celah <i>a</i> = ${a.toFixed(3)} mm`, 'vec'), live(() => B.P(4, -0.12), () => `${M.centralWidth(a).toFixed(1)} mm`, "vec blue"));
    ups.push(s => {
      a = M.slitA(t(s, 'single'));
      cv.set(y => M.slitI(y, a), -ym, ym);
      const d1 = M.darkY(1, a); dk[0].position.copy(B.P(d1, 0, 0.2)); dk[1].position.copy(B.P(-d1, 0, 0.2));
      setRod(span, B.P(-d1, -0.05, 0.15), B.P(d1, -0.05, 0.15));
    });
  }

  // ---------- 6.3 two point sources through a round aperture: resolved, just resolved, merged ----------
  {
    const X = ST.airy, xm = 12, B = graphBoard(root, { at: [X, -1.6, 0], x: [-xm, xm], y: [0, 1.6], unit: [0.62, 4.2], grid: [1, 0.2], axes: false });
    lines(root, [...B.P(-xm, 0, 0.01).toArray(), ...B.P(xm, 0, 0.01).toArray()], COLOR.axis);
    const ag = asm('starA', root, { title: "Bayangan sumber pertama", sub: "pola Airy: (2J₁(x)/x)²" }), bg2 = asm('starB', root, { title: "Bayangan sumber kedua", sub: "pola yang sama, bergeser sebesar jarak pisah keduanya" });
    const ca = wave(B, ag, { pal: 'red', name: "Bayangan pertama", n: 300, r: 0.025 }), cb = wave(B, bg2, { pal: 'blue', name: "Bayangan kedua", n: 300, r: 0.025 });
    const sg = asm('sumAiry', root, { title: "Apa yang dilihat detektor", sub: "kedua intensitas dijumlahkan" });
    const cs = wave(B, sg, { pal: 'ink', name: "Total", n: 300, r: 0.04 });
    let sep = 0;
    labels.push(live(() => B.P(-xm + 0.5, 1.5), () => `jarak pisah ${sep.toFixed(2)} × 1.22λ/<i>D</i>`, 'vec'), live(() => B.P(4.5, 1.5), () => sep < 0.97 ? "tidak terpisah" : sep < 1.03 ? "tepat terpisah" : 'resolved', 'board'));
    ups.push(s => {
      sep = M.sepOf(t(s, 'airy'));
      const dx = sep * M.FIRST_ZERO, o = -dx / 2;
      ca.set(x => M.airy(x - o), -xm, xm); cb.set(x => M.airy(x - o - dx), -xm, xm); cs.set(x => M.airy(x - o) + M.airy(x - o - dx), -xm, xm);
    });
  }

  // ---------- 6.4 a grating: each wavelength in its own direction, order by order ----------
  {
    const X = ST.grating, L = 7;
    const gg = asm('grating', root, { title: "Kisi difraksi", sub: "ratusan celah sejajar per milimeter" });
    part(gg, box(0.18, 4.2, 1.2, 0.02), { pal: 'dark', tone: 'mid', name: "Kisi", pos: [X, 0, 0] });
    for (let i = -10; i <= 10; i++) lines(gg, [X + 0.1, i * 0.2, 0.62, X + 0.1, i * 0.2 + 0.1, 0.62], COLOR.ink);
    const ig = asm('beamIn', root, { title: "Cahaya putih yang datang", sub: "biru, hijau, dan merah bersama-sama" });
    ray(ig, "Cahaya datang", { legs: 1 })([V(X - 6, 0, 0.5), V(X, 0, 0.5)]);
    const og = asm('orders', root, { title: "Orde-orde", sub: "m = 0 lurus ke depan; m = ±1, ±2 … pada d sin θ = mλ" });
    const pals = ['blue', 'ink', 'red'], legs = [];
    for (const m of [-3, -2, -1, 1, 2, 3]) for (let k = 0; k < 3; k++) legs.push({ m, k, set: ray(og, `Orde ${m}, ${M.GR.lam[k]} nm`, { legs: 1, pal: pals[k], r: 0.028 }) });
    const zero = ray(og, "Orde 0 (semua warna)", { legs: 1 });
    zero([V(X, 0, 0.5), V(X + L, 0, 0.5)]);
    const ag = asm('gAngle', root, { title: "Sudut orde pertama untuk hijau", sub: "sin θ = λ/d" });
    const a1 = arc(ag, 'ink', "θ₁ untuk hijau");
    let lp = 0;
    labels.push(live(() => V(X - 5.8, 3.4, 0), () => `${lp.toFixed(0)} garis/mm &nbsp; <i>d</i> = ${(M.dOf(lp)).toFixed(0)} nm`, 'vec'), mark("<i>m</i> = 0", () => V(X + L + 0.3, 0, 0)),
      live(() => { const th = M.orderAngle(1, M.GR.lam[1], lp) * Math.PI / 180; return V(X + (L + 0.6) * Math.cos(th), (L + 0.6) * Math.sin(th), 0); }, () => "<i>m</i> = 1"),
      live(() => { const th = M.orderAngle(2, M.GR.lam[1], lp); return Number.isFinite(th) ? V(X + (L + 0.6) * Math.cos(th * Math.PI / 180), (L + 0.6) * Math.sin(th * Math.PI / 180), 0) : null; }, () => "<i>m</i> = 2"));
    ups.push(s => {
      lp = M.gratingLines(t(s, 'grating'));
      legs.forEach(({ m, k, set }) => {
        const th = M.orderAngle(m, M.GR.lam[k], lp);
        if (!Number.isFinite(th) || Math.abs(th) > 85) { set([]); return; }
        const r = th * Math.PI / 180; set([V(X, 0, 0.5), V(X + L * Math.cos(r), L * Math.sin(r), 0.5)]);
      });
      a1.set(V(X, 0, 0.5), 2.2, 0, M.orderAngle(1, M.GR.lam[1], lp));
    });
  }

  // ---------- 6.5 Bragg: X-rays off planes of atoms, in step when 2d sin θ = mλ ----------
  {
    const X = ST.bragg, sp = 1.6, nx = 9, ny = 4;
    const cg = asm('crystal', root, { title: "Sebuah kristal", sub: `bidang-bidang atom berjarak d = ${M.NACL.d.toFixed(3)} nm (garam batu)` });
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const m = dot(cg, { name: "Atom", pal: (i + j) % 2 ? 'dark' : 'paper', r: 0.22 }); m.position.set(X + (i - (nx - 1) / 2) * sp, -j * sp, 0); }
    const ig = asm('xIn', root, { title: "Sinar-X yang datang", sub: `Kα tembaga, λ = ${M.CU_KA} nm, pada sudut miring θ` });
    const og = asm('xOut', root, { title: "Sinar-X yang dipantulkan", sub: "dari setiap bidang pada sudut yang sama" });
    const ins = [0, 1].map(() => ray(ig, "Sinar-X masuk", { legs: 1, pal: 'red' })), outs = [0, 1].map(() => ray(og, "Sinar-X keluar", { legs: 1, pal: 'blue' }));
    const pg = asm('extra', root, { title: "Jalur tambahan", sub: "2d sin θ: selisih lintasan sinar bawah" });
    const ex = [0, 1].map(() => rod(pg, { r: 0.05, pal: 'red', name: "Jalur tambahan" }));
    const ag = asm('glance', root, { title: "Sudut miring", sub: "diukur dari bidang, bukan dari garis normal" });
    const a1 = arc(ag, 'ink', 'θ');
    let th = 0;
    labels.push(live(() => V(X - 7, 2.8, 0), () => `<i>θ</i> = ${th.toFixed(1)}°`, 'vec'), live(() => V(X + 3, 2.8, 0), () => `2<i>d</i> sin <i>θ</i> = ${M.braggPath(th).toFixed(2)}<i>λ</i>`, "vec red"),
      mark("<i>d</i>", () => V(X + (nx / 2) * sp + 0.2, -sp / 2, 0)));
    ups.push(s => {
      th = M.braggTheta(t(s, 'bragg'));
      const r = th * Math.PI / 180, din = V(Math.cos(r), -Math.sin(r), 0), dout = V(Math.cos(r), Math.sin(r), 0), P0 = V(X, 0, 0.4), P1 = V(X, -sp, 0.4);
      ins[0]([P0.clone().addScaledVector(din, -7), P0]); outs[0]([P0, P0.clone().addScaledVector(dout, 7)]);
      ins[1]([P1.clone().addScaledVector(din, -7.5), P1]); outs[1]([P1, P1.clone().addScaledVector(dout, 7.5)]);
      // the detour: from the foot of the perpendicular on the lower incoming ray to P1, and from P1 out to the matching foot
      const fIn = P1.clone().addScaledVector(din, -sp * Math.sin(r)), fOut = P1.clone().addScaledVector(dout, sp * Math.sin(r));
      setRod(ex[0], fIn.setZ(0.5), P1.clone().setZ(0.5)); setRod(ex[1], P1.clone().setZ(0.5), fOut.setZ(0.5));
      a1.set(P0, 1.8, 180 - th, 180);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
