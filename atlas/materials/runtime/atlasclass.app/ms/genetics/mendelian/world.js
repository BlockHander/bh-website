// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: a dominant allele (and the phenotype it gives) red, a recessive one white; the probabilities and
// counts of the second kind (expected values, the other classes) blue; a pedigree's affected people ink.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { mark, card, ball, grow, grid, tile, person, pedLines, rod, setRod, glass, wrinkledGeo } from '../gen.js';
import * as M from './model.js';

export const ST = { mono: 0, branch: 20, binom: 40, chi: 60, dom: 80, epi: 100, ped: 120 };
const allele = (g, a, r = 0.16) => ball(g, a === a.toUpperCase() ? 'red' : 'paper', r, a === a.toUpperCase() ? `Alel ${a} (dominan)` : `Alel ${a} (resesif)`);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.1: Rr × Rr in a Punnett square, and the seeds it gives ----------
  {
    const X = ST.mono, s = 1.5, at = [X - 2.6, 1.8];
    card(root, [X, 0.1], [9.6, 6.6]);
    const C = grid(root, at, 2, 2, s);
    const gh = asm('monoGametes', root, { title: "Gamet", sub: "tumbuhan Rr menghasilkan gamet R dan r, separuh-separuh" });
    const gc = asm('monoCells', root, { title: "Persenyawaan", sub: "empat pasangan yang sama berkemungkinan" });
    const gs = asm('monoSeeds', root, { title: "Anak", sub: "3 bulat : 1 berkedut" });
    const egg = ['R', 'r'], sperm = ['R', 'r'];
    egg.forEach((a, i) => { const m = allele(gh, a); m.position.copy(V(at[0] - 0.55 * s, at[1] - (i + 0.5) * s, 0.05)); m.userData.home = m.position.clone(); });
    sperm.forEach((a, j) => { const m = allele(gh, a); m.position.copy(V(at[0] + (j + 0.5) * s, at[1] + 0.55 * s, 0.05)); m.userData.home = m.position.clone(); });
    const cells = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const g = M.MONO_GRID[i][j], c = C(i, j);
      const a = allele(gc, g[0], 0.13), b = allele(gc, g[1], 0.13);
      const round = g.includes('R'), sd = ball(gs, round ? 'red' : 'paper', 0.3, round ? "Biji benih bulat" : "Biji benih berkedut", 'hi');
      if (!round) sd.geometry = wrinkledGeo;
      cells.push({ a, b, sd, c, fa: V(at[0] - 0.55 * s, c.y, 0.05), fb: V(c.x, at[1] + 0.55 * s, 0.05) });
    }
    // the four seeds also line up below the square, sorted round then wrinkled
    labels.push(mark('eggs', () => V(at[0] - 0.55 * s, at[1] + 0.3, 0)), mark('sperm', () => V(at[0] + s, at[1] + 1.15 * s, 0)),
      ...cells.map((q, k) => ({ ...mark(M.MONO_GRID[k >> 1][k & 1], () => q.c.clone().add(V(0, -0.55, 0)), 'tick') })),
      mark("3 bulat : 1 berkedut", () => V(X + 2.6, -2.3, 0), 'board'));
    const tm = M.MONO, row = [V(X + 1.7, 0.6, 0.1), V(X + 2.5, 0.6, 0.1), V(X + 3.3, 0.6, 0.1), V(X + 2.5, -0.9, 0.1)];
    ups.push(st => {
      const u = M.phase(st.c, tm.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      cells.forEach((q, k) => {
        const p = M.clamp01((pu - tm.start - k * tm.step) / tm.dur), e = M.ease(p);
        q.a.position.lerpVectors(q.fa, q.c.clone().add(V(-0.22, 0.2, 0.05)), e); q.b.position.lerpVectors(q.fb, q.c.clone().add(V(0.22, 0.2, 0.05)), e);
        grow(q.a, p > 0 ? ls : 0); grow(q.b, p > 0 ? ls : 0);
        // the seed appears in its square, then walks out to its place beside the square
        const w = M.smooth(0.62, 0.8, pu);
        q.sd.position.lerpVectors(q.c.clone().add(V(0, -0.15, 0.1)), row[k === 3 ? 3 : k], w);
        grow(q.sd, M.ease((p - 0.55) / 0.45) * ls);
      });
    });
  }

  // ---------- 1.2 the branch diagram for Aa Bb × Aa Bb ----------
  {
    const X = ST.branch, x0 = X - 4.2, x1 = X - 1.6, x2 = X + 0.8, ys = [1.9, 0.6, -0.6, -1.9];
    card(root, [X, 0], [10.4, 6.2]);
    const gt = asm('tree', root, { title: "Cabang", sub: "satu persimpangan bagi setiap gen, setiap satu diberi pemberat kebarangkaliannya" });
    const gl = asm('leaves', root, { title: "Empat fenotip", sub: "darab sepanjang satu lorong: 9/16, 3/16, 3/16, 1/16" });
    const r0 = V(x0, 0, 0), mids = [V(x1, 1.25, 0), V(x1, -1.25, 0)];
    const first = mids.map(() => rod(gt, { r: 0.022, pal: 'ink', name: "Cabang: gen A" }));
    const second = ys.map(() => rod(gt, { r: 0.022, pal: 'ink', name: "Cabang: gen B" }));
    const tmp = V();
    const Bo = graphBoard(gl, { at: [x2 + 1.1, -2.2, 0], x: [0, 4], y: [0, 9], unit: [0.6, 0.48], grid: [0, 1], ticks: [1, 3] });
    const br = bars(Bo, gl, 4, { pal: 'red', name: "Pecahan zuriat (per enam belas)" });
    labels.push(
      mark("<i>A</i>_ ¾", () => mids[0].clone().add(V(-1.2, 0.5, 0))), mark("<i>aa</i> ¼", () => mids[1].clone().add(V(-1.2, -0.5, 0))),
      ...M.LEAVES.map(([a, b, n], k) => mark(`${a ? "<i>A</i>_" : "<i>aa</i>"} ${b ? "<i>B</i>_" : "<i>bb</i>"} = ${n}/16`, () => V(x2 + 0.15, ys[k], 0))),
      ...M.LEAVES.map(([a, b], k) => mark(b ? '¾' : '¼', () => V((x1 + x2) / 2 - 0.4, ys[k] + 0.25, 0), 'tick')),
      ...Bo.tickLabels({ xName: '', yName: '/16', xTicks: false }));
    ups.push(st => {
      const u = M.phase(st.c, M.BRANCH.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      mids.forEach((m, k) => setRod(first[k], r0, tmp.lerpVectors(r0, m, M.smooth(0.05, 0.22, pu) * ls)));
      ys.forEach((y, k) => { const from = mids[k >> 1]; setRod(second[k], from, tmp.lerpVectors(from, V(x2, y, 0), M.smooth(0.25 + 0.05 * k, 0.45 + 0.05 * k, pu) * ls)); });
      br.set(M.LEAVES.map(([, , n], k) => [k + 0.15, k + 0.85, n * M.smooth(0.55 + 0.06 * k, 0.7 + 0.06 * k, pu) * ls]));
    });
  }

  // ---------- 1.3 the binomial: four children, each affected with probability 1/4 ----------
  {
    const X = ST.binom, n = M.BINOM.n;
    card(root, [X, -0.2], [9.4, 6.4]);
    const B = graphBoard(root, { at: [X - 3.4, -2.6, 0], x: [-0.5, 4.5], y: [0, 0.45], unit: [1.3, 9], grid: [1, 0.05], ticks: [1, 0.1] });
    const gb = asm('binomBars', root, { title: 'P(k affected of 4)', sub: "C(4, k) (1/4)ᵏ (3/4)⁴⁻ᵏ" });
    const gk = asm('binomKey', root, { title: "Tepat dua terjejas", sub: "6 susunan × 9/256 = 54/256" });
    const others = bars(B, gb, n + 1, { pal: 'blue', name: "Kebarangkalian" }), two = bars(B, gk, 1, { pal: 'red', name: 'P(2 of 4)' });
    // a family of four: two affected (ink) in each of the 6 orders, in turn
    const fam = Array.from({ length: n }, (_, i) => { const m = ball(gk, 'paper', 0.22, "Kanak-kanak"); m.position.set(X + 1.2 + i * 0.6, 1.9, 0.1); m.userData.home = m.position.clone(); return m; });
    const inkFam = Array.from({ length: n }, (_, i) => { const m = ball(gk, 'ink', 0.22, "Anak terjejas"); m.position.copy(fam[i].position); return m; });
    const ORDERS = []; for (let b = 0; b < 16; b++) if (((b & 1) + (b >> 1 & 1) + (b >> 2 & 1) + (b >> 3 & 1)) === 2) ORDERS.push(b);
    let o = 0;
    labels.push(...B.tickLabels({ xName: 'affected', yName: 'P' }), { ...mark('', () => V(X + 2.1, 2.6, 0), 'board'), text: () => `susunan ${o + 1} daripada ${ORDERS.length}` });
    ups.push(st => {
      const u = M.phase(st.c, M.BINOM.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      others.set(M.BINOM_P.map((p, k) => k === M.BINOM.k ? null : [k - 0.35, k + 0.35, p * M.smooth(0.05 + 0.08 * k, 0.2 + 0.08 * k, pu) * ls]));
      two.set([[M.BINOM.k - 0.35, M.BINOM.k + 0.35, M.BINOM_P[M.BINOM.k] * M.smooth(0.21, 0.36, pu) * ls]]);
      o = Math.min(ORDERS.length - 1, Math.floor(pu / 0.9 * ORDERS.length));
      fam.forEach((m, i) => { const a = ORDERS[o] >> i & 1; m.visible = !a && ls > 0.01; inkFam[i].visible = !!a && ls > 0.01; });
    });
  }

  // ---------- 1.4 chi-square: Mendel's counts against 9 : 3 : 3 : 1 ----------
  {
    const X = ST.chi;
    card(root, [X, -0.1], [10.6, 6.8]);
    const B = graphBoard(root, { at: [X - 4.4, -2.7, 0], x: [0, 4], y: [0, 330], unit: [1.25, 0.013], grid: [0, 50], ticks: [1, 100] });
    const go = asm('observed', root, { title: "Diperhatikan", sub: "556 biji benih Mendel, dikira masuk" });
    const ge = asm('expected', root, { title: "Dijangka", sub: '556 × 9/16, 3/16, 3/16, 1/16' });
    const gx = asm('chiGauge', root, { title: "χ² berbanding nilai genting", sub: "df = 3, p = 0.05: 7.815" });
    const ob = bars(B, go, 4, { pal: 'red', name: "Kiraan cerapan" }), ex = bars(B, ge, 4, { pal: 'blue', name: "Kiraan jangkaan", opacity: 0.55 });
    // the gauge: a rod as long as χ² (to scale), and a mark at the critical value
    const G0 = V(X + 1.4, 1.6, 0), k = 0.4;
    const gauge = rod(gx, { r: 0.08, pal: 'red', name: "χ² setakat ini" });
    lines(gx, [G0.x, G0.y, 0, G0.x + 9 * k, G0.y, 0], COLOR.lo);
    part(gx, box(0.05, 0.7, 0.05), { pal: 'ink', tone: 'hi', name: "Nilai genting 7.815", pos: [G0.x + M.CRIT[3] * k, G0.y, 0] });
    let x2 = 0;
    labels.push(...B.tickLabels({ xName: '', yName: 'seeds', xTicks: false }),
      ...M.CLASSES.map((c, i) => mark(c.replace(' ', '<br>'), () => B.P(i + 0.5, -18).add(V(0, -0.3, 0)), 'tick')),
      mark('7.815', () => V(G0.x + M.CRIT[3] * k, G0.y + 0.55, 0), 'tick'), mark('0', () => V(G0.x, G0.y + 0.4, 0), 'tick'),
      { ...mark('', () => V(G0.x + 1.6, G0.y - 0.6, 0), 'board'), text: () => `χ² = ${x2.toFixed(3)}` });
    ups.push(st => {
      const u = M.phase(st.c, M.CHI.run), ls = M.loopScale(u), f = M.chiU(st.c) * ls;
      const o = M.OBS.map(v => v * f), e = M.EXP.map(v => v * f);
      ob.set(o.map((v, i) => [i + 0.12, i + 0.5, v])); ex.set(e.map((v, i) => [i + 0.5, i + 0.88, v]));
      x2 = f > 0.01 ? M.chi2(o, e) : 0;
      setRod(gauge, G0, V(G0.x + Math.max(x2, 0.01) * k, G0.y, 0));
    });
  }

  // ---------- 1.5 incomplete dominance (snapdragons) and a lethal allele (yellow mice) ----------
  {
    const X = ST.dom;
    card(root, [X, 0], [10.2, 6.2]);
    const gi = asm('incomplete', root, { title: "Dominan tidak lengkap", sub: "merah × putih menghasilkan merah jambu; F₂ 1 merah : 2 merah jambu : 1 putih" });
    const gl = asm('lethal', root, { title: "Alel maut resesif", sub: "YY mati sebelum lahir: 2 kuning : 1 bukan kuning" });
    const pink = glass('red', 0.42);
    const inc = M.INC.map((g, k) => { const pal = g === 'RR' ? 'red' : g === 'WW' ? 'paper' : 'red'; const m = ball(gi, pal, 0.38, g === 'RR' ? "Bunga merah (CᴿCᴿ)" : g === 'WW' ? "Bunga putih (CᵂCᵂ)" : "Bunga merah jambu (CᴿCᵂ)", 'hi', g === 'RW' ? pink : undefined); m.position.set(X - 4 + k * 1.05, 0.9, 0.1); m.userData.home = m.position.clone(); return m; });
    const let_ = M.LETHAL.map((g, k) => { const m = ball(gl, g.includes('Y') ? 'red' : 'paper', 0.38, g === 'YY' ? "Embrio YY (mati)" : g === 'Yy' ? "Tikus kuning (Yy)" : "Tikus agouti (yy)"); m.position.set(X + 0.9 + k * 1.05, 0.9, 0.1); m.userData.home = m.position.clone(); return m; });
    labels.push(mark("snapdragon: <i>C</i><sup>R</sup><i>C</i><sup>W</sup> × <i>C</i><sup>R</sup><i>C</i><sup>W</sup>", () => V(X - 2.4, 2.3, 0), 'board'),
      mark("tikus: <i>Yy</i> × <i>Yy</i>", () => V(X + 2.5, 2.3, 0), 'board'),
      ...['red', 'pink', 'pink', 'white'].map((t, k) => mark(t, () => V(X - 4 + k * 1.05, 0.1, 0), 'tick')),
      ...M.LETHAL.map((g, k) => mark(`<i>${g}</i>`, () => V(X + 0.9 + k * 1.05, 0.1, 0), 'tick')),
      mark('1 : 2 : 1', () => V(X - 2.4, -1.3, 0), 'board'), mark('2 : 1', () => V(X + 2.5, -1.3, 0), 'board'),
      mark('dies', () => V(X + 0.9, 1.7, 0)));
    ups.push(st => {
      const u = M.phase(st.c, M.DOM.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u, d = M.DOM;
      inc.forEach((m, k) => grow(m, M.ease((pu - d.start - k * d.step) / d.dur) * ls));
      let_.forEach((m, k) => grow(m, M.ease((pu - d.start - k * d.step) / d.dur) * ls * (k === 0 ? 1 - M.smooth(d.die[0], d.die[1], pu) : 1)));
    });
  }

  // ---------- 1.6 epistasis: the same 16 squares, sorted by four rules ----------
  {
    const X = ST.epi, s = 0.95, at = [X - 4.6, 1.9];
    card(root, [X, 0], [11, 6.4]);
    const C = grid(root, at, 4, 4, s);
    const gg = asm('epiGrid', root, { title: "16 zuriat daripada Aa Bb × Aa Bb", sub: "genotip yang sama, disusun mengikut apa yang gen lakukan bersama" });
    const gb = asm('epiBars', root, { title: "Nisbah", sub: "9:3:3:1 menjadi 9:3:4, 9:7 atau 12:3:1" });
    const PAL = ['red', 'blue', 'ink', 'paper'];
    // one tile per class colour per square; the one of the current class is shown
    const cells = M.DI_GRID.flatMap((row, i) => row.map((g, j) => ({ g, tiles: PAL.map(p => { const t = tile(gg, p, s * 0.86, `Zuriat ${g}`); t.position.copy(C(i, j, 0.02)); t.visible = false; return t; }) })));
    const B = graphBoard(gb, { at: [X + 0.8, -2.4, 0], x: [0, 4], y: [0, 12], unit: [0.85, 0.32], grid: [0, 3], ticks: [1, 3] });
    const bs = PAL.map(p => bars(B, gb, 1, { pal: p, name: "Petak dalam kelas" }));
    let mode = 0;
    labels.push(...B.tickLabels({ xName: '', yName: "daripada 16", xTicks: false }),
      ...M.DI_GAMETES.map((g, j) => mark(`<i>${g}</i>`, () => V(at[0] + (j + 0.5) * s, at[1] + 0.35, 0), 'tick')),
      ...M.DI_GAMETES.map((g, i) => mark(`<i>${g}</i>`, () => V(at[0] - 0.4, at[1] - (i + 0.5) * s, 0), 'tick')),
      { ...mark('', () => V(X + 2.5, 2.6, 0), 'board'), text: () => `${M.MODES[mode].name}: ${M.counts(mode).join(' : ')}` },
      { ...mark('', () => V(X + 2.5, 2.1, 0)), text: () => M.MODES[mode].ex },
      ...[0, 1, 2, 3].map(k => ({ ...mark('', () => B.P(k + 0.5, -1.3)), cls: 'tick', text: () => (M.MODES[mode].classes[k] ?? '').replace(/ \(/, '<br>(') })));
    ups.push(st => {
      mode = M.modeAt(st.c); const f = M.flipAt(st.c);
      cells.forEach(q => { const k = M.classOf(mode, q.g); q.tiles.forEach((t, p) => { t.visible = p === k; t.scale.set(s * 0.86 * Math.max(f, 0.02), s * 0.86, 1); }); });
      const n = M.counts(mode);
      bs.forEach((b, k) => b.set([k < n.length ? [k + 0.15, k + 0.85, n[k] * f] : null]));
    });
  }

  // ---------- 1.7 a pedigree: an unaffected sister of an affected brother, and her child ----------
  {
    const X = ST.ped;
    card(root, [X, 0], [9.6, 6.6]);
    const gp = asm('pedFamily', root, { title: "Keluarga itu", sub: "ibu bapa pembawa; seorang anak lelaki terjejas" });
    const gq = asm('pedRisk', root, { title: "Risiko anak", sub: '2/3 × 1 × 1/4 = 1/6' });
    const P = { I1: [-1.6, 2], I2: [0.2, 2], II1: [-2.2, 0], II2: [-0.6, 0], II3: [1.6, 0], III1: [0.5, -2] };
    const at = k => [X + P[k][0], P[k][1]];
    person(gp, at('I1'), 'm', false, "I-1, bapa tidak terjejas (pembawa)", true);
    person(gp, at('I2'), 'f', false, "I-2, ibu tidak terjejas (pembawa)", true);
    person(gp, at('II1'), 'm', true, "II-1, anak lelaki terjejas (aa)");
    person(gp, at('II2'), 'f', false, "II-2, anak perempuan tidak terjejas");
    person(gp, at('II3'), 'm', false, "II-3, pasangannya (pembawa yang diketahui)", true);
    const kid = person(gq, at('III1'), 'm', false, "III-1, anak mereka (belum lahir)");
    kid.material = glass('paper', 0.5);
    const xa = X - 1.6, xb = X + 0.2, xc = X - 0.6, xd = X + 1.6;
    pedLines(root, [[xa + 0.3, 2, xb - 0.3, 2], [(xa + xb) / 2, 2, (xa + xb) / 2, 1], [X - 2.2, 1, X - 0.6, 1], [X - 2.2, 1, X - 2.2, 0.3], [X - 0.6, 1, X - 0.6, 0.3],
      [xc + 0.3, 0, xd - 0.3, 0], [(xc + xd) / 2, 0, (xc + xd) / 2, -1.7]]);
    let step = 0;
    labels.push(mark('I', () => V(X - 3.6, 2, 0), 'board'), mark('II', () => V(X - 3.6, 0, 0), 'board'), mark('III', () => V(X - 3.6, -2, 0), 'board'),
      mark('?', () => V(X + 0.5, -2, 0.2), 'qmark'),
      mark("<i>Aa</i>", () => step >= 1 ? V(X - 1.6, 2.6, 0) : null), mark("<i>Aa</i>", () => step >= 1 ? V(X + 0.2, 2.6, 0) : null),
      mark("<i>aa</i>", () => V(X - 2.2, -0.6, 0)), mark("<i>Aa</i>", () => V(X + 1.6, -0.6, 0)),
      mark("P(<i>Aa</i>) = 2/3", () => step >= 2 ? V(X - 0.6, -0.65, 0) : null),
      mark("P(<i>aa</i> | kedua-duanya <i>Aa</i>) = 1/4", () => step >= 3 ? V(X + 2.2, -1.2, 0) : null),
      mark('2/3 × 1 × 1/4 = 1/6', () => step >= 4 ? V(X + 0.5, -2.7, 0) : null, 'board'));
    ups.push(st => { step = M.pedStep(st.c); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
