// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from ../kit.js; atoms from ../molecules.js. Colour code: red is energy spent or released (ATP spent,
// the phosphates, the irreversible steps, the bypasses); blue is energy captured (ATP made, NADH).
import * as THREE from 'three';
import { graphBoard, bars, curve, liveCurve, dot, putAt, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { atom } from '../molecules.js';
import * as M from './model.js';

export const ST = { atp: 0, path: 28, profile: 56, pfk: 84, ferm: 112 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };
const ball = (parent, r, pal, name, tone = 'mid') => free(part(parent, new THREE.SphereGeometry(r, 18, 12), { pal, tone, name }));
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 4.1 ATP: the γ phosphate comes off and goes back on ----------
  {
    const X = ST.atp;
    const ad = asm('adenosine', root, { title: "Adenosina", sub: "adenina (sejenis bes) pada ribosa (sejenis gula)" });
    part(ad, cyl(0.85, 0.35, 6), { pal: 'ink', pos: [X - 4.6, 1.2, 0], rot: [Math.PI / 2, 0, 0], name: "Adenina" });
    part(ad, cyl(0.7, 0.35, 5), { pal: 'paper', pos: [X - 3.0, 0, 0], rot: [Math.PI / 2, 0, 0], name: "Ribosa" });
    part(ad, cyl(0.08, 1.4, 8), { pal: 'dark', pos: [X - 3.8, 0.6, 0], rot: [0, 0, 0.9], name: "Ikatan glikosida" });
    const ph = asm('phosphates', root, { title: "Fosfat α dan β", sub: "disambung oleh ikatan fosfoanhidrida" });
    const PX = [X - 1.4, X + 0.2], PG = V(X + 1.8, 0, 0);
    PX.forEach((x, i) => { atom(ph, 'P', [x, 0, 0], { scale: 1.6, name: `Fosfat ${'αβ'[i]}` }); part(ph, cyl(0.08, 1.0, 8), { pal: 'dark', pos: [x - 0.8, 0, 0], rot: [0, 0, Math.PI / 2], name: "Ikatan" }); });
    const gg = asm('gamma', root, { title: "Fosfat γ", sub: "yang dipindahkan atau dibebaskan" });
    const gp = free(part(gg, new THREE.SphereGeometry(0.67, 24, 16), { pal: 'red', tone: 'hi', name: "fosfat γ" }));
    const gb = free(part(gg, cyl(0.08, 1.0, 8), { pal: 'red', pos: [X + 1.0, 0, 0], rot: [0, 0, Math.PI / 2], name: "Ikatan fosfoanhidrida" }));
    // two bars: ΔG°′ and ΔG in a red cell
    const B = graphBoard(root, { at: [X - 3, -2.4, 0], x: [0, 6], y: [-60, 0], unit: [1, 0.05], grid: [0, 10], ticks: [10, 20], axes: false });
    const bv = asm('dgbars', root, { title: "ΔG hidrolisis ATP", sub: "piawai, dan dalam sel hidup" });
    const b1 = bars(B, bv, 1, { pal: 'blue', name: "ΔG°′" }), b2 = bars(B, bv, 1, { pal: 'red', name: "ΔG dalam sel" });
    b1.set([[0.8, 2.4, M.ATP.dG0]]); b2.set([[3.6, 5.2, M.dGcell]]);
    let g = 0;
    labels.push(mark('adenine', () => V(X - 4.6, 2.3, 0)), mark('ribose', () => V(X - 3, 0.95, 0)), mark('α', () => V(PX[0], 0.95, 0), 'vec'), mark('β', () => V(PX[1], 0.95, 0), 'vec'),
      live(() => gp.position.clone().add(V(0, 0.95, 0)), () => g < 0.5 ? 'γ' : "P<sub>i</sub>", "vec red"),
      live(() => V(X + 0.2, 2.6, 0), () => g < 0.05 ? 'ATP' : g > 0.95 ? "ADP + P<sub>i</sub>" : "ATP ⇌ ADP + P<sub>i</sub>", 'board'),
      mark(`Δ<i>G</i>°′ ${M.ATP.dG0}`, () => B.P(1.6, M.ATP.dG0 - 6), "vec blue"), mark(`Δ<i>G</i> dalam sel darah merah ${M.dGcell.toFixed(1)}`, () => B.P(4.4, M.dGcell - 6), "vec red"),
      mark('kJ/mol', () => B.P(-0.4, -5), 'axis'));
    ups.push(({ c }) => {
      g = M.gamma(c);
      gp.position.copy(PG).add(V(2.2 * g, 0.9 * Math.sin(Math.PI * g), 0.6 * g));
      gb.visible = g < 0.08; gb.position.set(X + 1.0, 0, 0);
    });
  }

  // ---------- 4.2 and 4.6 the pathway: six carbons in, two times three out ----------
  const PATHX = ST.path;
  {
    const X = PATHX, col = [X - 3.2, X + 2.4], top = 4.6, dy = [2.6, 1.6];
    const posOf = i => { const [, cl] = M.METS[i], k = cl ? i - 4 : i; return V(col[cl], top - k * dy[cl] - (cl ? 0.2 : 0), 0); };
    const st = asm('stations', root, { title: "Perantaraan", sub: "setiap satu dihasilkan daripada yang sebelumnya oleh satu enzim" });
    M.METS.forEach((m, i) => { const p = posOf(i); part(st, box(m[1] ? 3.0 : 2.2, 0.08, 1.1, 0.02), { pal: 'board', tone: 'faint', pos: [p.x, p.y - 0.45, 0], name: m[0] }); labels.push(mark(m[0], () => posOf(i).add(V(m[1] ? 1.75 : -1.3, -0.15, 0)), 'board')); });
    const cg = asm('carbons', root, { title: "Rangka karbon", sub: "enam karbon glukosa, berpecah kepada dua bahagian yang masing-masing tiga" });
    const C = Array.from({ length: 6 }, (_, j) => ball(cg, 0.2, 'ink', "Karbon"));
    const P = Array.from({ length: 4 }, () => ball(cg, 0.17, 'red', "Fosfat", 'hi'));
    const io = asm('energy', root, { title: "ATP dan NADH", sub: "digunakan (merah) dan dihasilkan (biru), bagi setiap glukosa" });
    const chips = M.MOVES.map((m, i) => {
      const n = m.atp ? m.atp : m.nadh ? m.nadh : 0; if (!n) return null;
      const g = new THREE.Group(); io.add(g);
      const a = posOf(i), b = posOf(i + 1), mid = a.clone().lerp(b, 0.5).add(V(i < 3 ? -2.2 : -2.3, 0, 0));
      part(g, box(0.95, 0.42, 0.2, 0.08), { pal: m.nadh ? 'blue' : m.atp > 0 ? 'blue' : 'red', tone: 'hi', pos: mid.toArray(), name: m.nadh ? "2 NADH dihasilkan" : m.atp > 0 ? "2 ATP dihasilkan" : "1 ATP digunakan" });
      labels.push(live(() => mid.clone().add(V(0, 0.45, 0)), () => g.visible ? (m.nadh ? `+${m.nadh} NADH` : `${sgn(m.atp)} ATP`) : '', m.atp < 0 ? "vec red" : "vec blue"));
      return { g, i };
    });
    // the gluconeogenic bypasses (4.6): three arcs back up past the irreversible steps
    const bp = asm('bypass', root, { title: "Laluan pintas glukoneogenesis", sub: "enzim baharu di sekitar langkah 1, 3 dan 10" });
    const arc = (i, side) => { const a = posOf(i + 1), b = posOf(i), mid = a.clone().lerp(b, 0.5).add(V(side, 0, 0.6)); part(bp, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a.clone().add(V(side * 0.3, 0, 0.3)), mid, b.clone().add(V(side * 0.3, 0, 0.3))), 24, 0.07, 8), { pal: 'red', tone: 'hi', name: "Laluan pintas" }); };
    arc(0, 1.2); arc(2, 1.2); arc(8, 1.9);
    bp.visible = false;
    const tmp = V();
    let tl = { atp: 0, nadh: 0, k: 0 };
    labels.push(mark("fasa persediaan", () => V(col[0], top + 1.2, 0), 'mark'), mark("fasa pulangan (×2)", () => V(col[1], top + 1.2, 0), 'mark'),
      live(() => V(X - 0.4, -6.2, 0), () => `ATP bersih ${sgn(tl.atp) || 0}   NADH ${tl.nadh}`));
    ups.push(({ c }, look) => {
      bp.visible = (look?.gng ?? 0) > 0.5;
      const a = M.pathAt(c), i = Math.min(Math.floor(a), M.MOVES.length - 1), u = M.smooth(0.15, 0.85, a - i), mv = a >= M.MOVES.length ? M.METS.length - 1 : null;
      tl = M.tally(c);
      const from = mv ?? i, to = mv ?? i + 1, uu = mv ? 0 : u;
      tmp.lerpVectors(posOf(from), posOf(to), uu);
      const split = M.METS[to][1] === 1 && M.METS[from][1] === 1 ? 1 : M.METS[to][1] === 1 ? uu : 0;
      // carbons: one row of six, or two rows of three side by side
      C.forEach((b, j) => { const half = j < 3 ? 0 : 1, k = j % 3; const one = V((j - 2.5) * 0.42, 0.05, 0), two = V((k - 1) * 0.42 + (half ? 0.75 : -0.75), 0.05, half ? -0.3 : 0.3); b.position.copy(tmp).add(one.lerp(two, split)); });
      const nP = uu < 0.5 ? M.METS[from][2] : M.METS[to][2];
      P.forEach((p, k) => {
        if (split < 0.5) { p.visible = k < nP; p.position.copy(tmp).add(V(k ? 1.3 : -1.3, 0.3, 0)); return; }
        const mol = k % 2, idx = Math.floor(k / 2);
        p.visible = idx < nP; p.position.copy(tmp).add(V((mol ? 0.75 : -0.75) + (idx ? 0.62 : -0.62), 0.3, mol ? -0.3 : 0.3));
      });
      chips.forEach(ch => { if (ch) ch.g.visible = tl.k > ch.i; });
    });
  }

  // ---------- 4.3 free-energy change of each step, in a red cell ----------
  {
    const X = ST.profile, n = M.STEPS.length;
    const B = graphBoard(root, { at: [X - 4.5, 1.5, 0], x: [0, n], y: [-35, 5], unit: [1, 0.16], grid: [1, 5], ticks: [100, 10] });
    const big = asm('irrev', root, { title: "Tiga langkah tak boleh balik", sub: "heksokinase, PFK-1, piruvat kinase: jauh daripada keseimbangan" });
    const small = asm('rev', root, { title: "Langkah hampir keseimbangan", sub: "ΔG hampir sifar: ia berjalan ke kedua-dua arah" });
    const bb = bars(B, big, 3, { pal: 'red', name: "Langkah tak boleh balik" }), bs = bars(B, small, n, { pal: 'dark', name: "Langkah boleh balik" });
    bb.set(M.STEPS.map((s, i) => M.IRREV.includes(s[0]) ? [i + 0.15, i + 0.85, s[4]] : null).filter(Boolean));
    bs.set(M.STEPS.map((s, i) => M.IRREV.includes(s[0]) ? null : [i + 0.15, i + 0.85, s[4]]).filter(Boolean));
    const hi = dot(root, { pal: 'blue', r: 0.14, name: "Langkah ini" });
    let k = 0;
    labels.push(...M.STEPS.map((s, i) => mark(`${s[0]}`, () => B.P(i + 0.5, 2.5), 'tick')), mark('step', () => B.P(n + 0.5, 2.5), 'axis'),
      ...M.STEPS.map((s, i) => mark(`${s[4] > 0 ? '+' : '−'}${Math.abs(s[4])}`, () => B.P(i + 0.5, Math.min(s[4], 0) - 2.5), M.IRREV.includes(s[0]) ? "vec red" : 'tick')),
      mark("Δ<i>G</i> dalam sel darah merah (kJ/mol)", () => B.P(-0.2, 7.5), 'axis'),
      live(() => V(X, -5.6, 0), () => `langkah ${M.STEPS[k][0]}: ${M.STEPS[k][2]}`));
    ups.push(({ c }) => { k = Math.floor(c / 1.6) % n; putAt(B, hi, k + 0.5, 3.8, 0.2); });
  }

  // ---------- 4.4 phosphofructokinase-1: ATP raises its K0.5 ----------
  {
    const X = ST.pfk, P = M.PFK;
    const B = graphBoard(root, { at: [X - 3.6, -3, 0], x: [0, P.max], y: [0, 1], unit: [0.72, 6], grid: [1, 0.1], ticks: [2, 0.5] });
    const lo = asm('lowATP', root, { title: "ATP rendah (atau AMP, F2,6BP hadir)", sub: `K0.5 ${P.lowATP} mM: enzim berjalan` });
    const hiA = asm('highATP', root, { title: "ATP tinggi (atau sitrat)", sub: `K0.5 ${P.highATP} mM: enzim menjadi perlahan` });
    curve(B, lo, S => M.pfkRate(S, P.lowATP), 0, P.max, { pal: 'blue', r: 0.04, name: "ATP rendah" });
    curve(B, hiA, S => M.pfkRate(S, P.highATP), 0, P.max, { pal: 'dark', r: 0.04, name: "ATP tinggi" });
    const now = asm('pfkNow', root, { title: "PFK-1 sekarang", sub: "apabila ATP sel naik dan turun" });
    const lc = liveCurve(B, now, { pal: 'red', r: 0.05, name: "PFK-1 sekarang" });
    let K = P.lowATP;
    labels.push(...B.tickLabels({ xName: "[fruktosa 6-P] (mM)", yName: "kadar PFK-1 / maks" }), mark("ATP rendah", () => B.P(1.2, 0.9), "vec blue"), mark("ATP tinggi", () => B.P(6.2, 0.55)),
      live(() => B.P(7, 0.25), () => `<i>K</i><sub>0.5</sub> ${K.toFixed(1)} mM`, "vec red"));
    ups.push(({ c }) => { K = M.pfkK(c); lc.set(S => M.pfkRate(S, K), 0, P.max); });
  }

  // ---------- 4.5 fermentation: NAD⁺ made into NADH at GAPDH, and back at lactate dehydrogenase ----------
  {
    const X = ST.ferm, R0 = 2.8;
    const ring = asm('loop', root, { title: "Gelung NAD⁺", sub: "sel mempunyai sedikit NAD⁺: ia mesti dijana semula" });
    part(ring, new THREE.TorusGeometry(R0, 0.06, 8, 96), { pal: 'dark', pos: [X, 0, 0], name: "Laluan ulang-alik" });
    const ga = asm('gapdh', root, { title: "GAPDH (glikolisis langkah 6)", sub: "mengoksidakan gliseraldehid 3-P, menurunkan NAD⁺ kepada NADH" });
    part(ga, box(1.6, 1.0, 1.0, 0.1), { pal: 'paper', pos: [X - R0, 0, 0], name: "Gliseraldehid 3-fosfat dehidrogenase" });
    const ld = asm('ldh', root, { title: "Laktat dehidrogenase", sub: "menurunkan piruvat kepada laktat, mengoksidakan NADH kembali kepada NAD⁺" });
    part(ld, box(1.6, 1.0, 1.0, 0.1), { pal: 'paper', pos: [X + R0, 0, 0], name: "Laktat dehidrogenase" });
    const cf = asm('carriers', root, { title: "NAD⁺ dan NADH", sub: "pembawa yang sama, kosong (putih) dan sarat dengan elektron (biru)" });
    const tok = [0, 1].map(() => ({ ox: ball(cf, 0.36, 'paper', 'NAD⁺', 'hi'), red: ball(cf, 0.36, 'blue', 'NADH', 'hi') }));
    labels.push(mark('GAPDH', () => V(X - R0, 0.85, 0), 'board'), mark('LDH', () => V(X + R0, 0.85, 0), 'board'),
      mark("gliseraldehid 3-P → 1,3-BPG", () => V(X - R0 - 0.2, -1.1, 0)), mark("piruvat → laktat", () => V(X + R0 + 0.2, -1.1, 0)),
      mark('NADH', () => V(X, -R0 - 0.6, 0), "vec blue"), mark("NAD<sup>+</sup>", () => V(X, R0 + 0.6, 0)));
    ups.push(({ c }) => {
      tok.forEach((t, k) => {
        // angle runs from the top (NAD⁺) left through GAPDH, along the bottom (NADH) to LDH and back to the top
        const u = M.nadU(c, k), a = Math.PI / 2 + TAU * u, p = V(X + R0 * Math.cos(a), R0 * Math.sin(a), 0.25);
        const loaded = u > 0.25 && u < 0.75;
        t.ox.visible = !loaded; t.red.visible = loaded; t.ox.position.copy(p); t.red.position.copy(p);
      });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
