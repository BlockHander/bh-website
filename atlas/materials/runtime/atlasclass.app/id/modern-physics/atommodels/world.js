// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is light given off or absorbed (spectral lines, photons, the jump that makes them) and the nucleus's
// charge; blue is the electron (and the alpha particles, the probes); grey and ink are matter at rest and the scales.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, ball, bead, dashes, packet, trail, ring, mark, live, ends } from '../rel.js';
import * as M from './model.js';

export const ST = { rutherford: 0, spectra: 28, bohr: 56, franck: 84, waves: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 5.1 alpha particles fired at a gold nucleus: most pass, a few bounce straight back ----------
  {
    const X = ST.rutherford, S = 0.62, O = V(X + 0.8, 0, 0), RU = M.RU;      // S: figure units per d (29.5 fm)
    const ng = asm('gold', root, { title: "Inti emas", sub: `Z = ${RU.Z}, jari-jari sekitar ${RU.R.toFixed(1)} fm: hampir seluruh massa atom` });
    bead(ng, 0.2, 'red', "Inti emas").position.copy(O);
    const dg = asm('closest', root, { title: "Jarak terdekat", sub: `pada tumbukan frontal, sebuah alfa ${RU.K} MeV mendekat hingga ${M.D_HEAD.toFixed(1)} fm` });
    ring(dg, 'red', "Jarak terdekat pada tumbukan frontal", 0.012).set(O, S);
    const ag = asm('alphas', root, { title: "Partikel alfa", sub: `${RU.K} MeV, muatan +2e: ditolak sepanjang hiperbola` });
    const paths = M.IMPACTS.map(b => M.path(b).map(([x, y]) => V(O.x + x * S, O.y + y * S, 0.05)));
    const tr = paths.map(() => trail(ag, 'blue', "Lintasan alfa", { n: 140, r: 0.016, tone: 'lo' }));
    const al = paths.map(() => bead(ag, 0.09, 'blue', "Partikel alfa", 'hi'));
    const tg = asm('thomson', root, { title: "Prediksi Thomson", sub: "muatan tersebar di seluruh atom: setiap alfa hampir lurus menembus" });
    for (const b of [-2.2, 0.9]) dashes(tg, V(O.x - 9 * S, O.y + b * S, 0.02), V(O.x + 9 * S, O.y + b * S, 0.02), 30, COLOR.lo);
    labels.push(mark("Au", () => O.clone().add(V(0.05, -0.45, 0.2)), 'vec red'),
      mark(`<i>d</i> = ${M.D_HEAD.toFixed(1)} fm`, () => O.clone().add(V(S + 1.1, -S - 0.5, 0.2)), 'tick'),
      { cls: 'tick', html: `${(2 * Math.atan(1 / (2 * 0.08)) * 180 / Math.PI).toFixed(0)}°`, at: () => { const k = M.IMPACTS.indexOf(-0.08), p = al[k]; return p.visible && M.ruU(cur) > 7 ? p.position.clone().add(V(0, 0.35, 0)) : null; } },
      { cls: 'tick', html: `${(2 * Math.atan(1 / (2 * 0.5)) * 180 / Math.PI).toFixed(0)}°`, at: () => { const k = M.IMPACTS.indexOf(0.5), p = al[k]; return p.visible && M.ruU(cur) > 7 ? p.position.clone().add(V(0.35, 0, 0)) : null; } });
    const n = paths[0].length - 1;
    ups.push(s => {
      const t = M.ruU(s.c), f = ends(t / RU.run, 0.06), i = Math.min(n, Math.floor(t / RU.run * 1.25 * n));
      paths.forEach((p, k) => {
        const lo = Math.max(0, i - 120), pts = p.slice(lo, i + 1);
        al[k].visible = f > 0.02; al[k].position.copy(p[i]); al[k].scale.setScalar(0.09 * Math.max(f, 1e-3));
        tr[k].set(f > 0.02 ? pts : []);
      });
    });
  }

  // ---------- 5.2 hydrogen's line spectra: three series, each crowding toward its limit ----------
  {
    const X = ST.spectra, W = 7.6, x0 = X - 4.0, ys = [2.6, 0, -2.6];
    M.SERIES.forEach((sr, k) => {
      const key = sr.name.toLowerCase(), y = ys[k], [a, b] = sr.range, at = l => x0 + (l - a) / (b - a) * W;
      const g = asm(key, root, { title: `Deret ${sr.name}`, sub: `turun ke n = ${sr.lo}, di daerah ${sr.where}` });
      part(g, box(W + 0.4, 1.1, 0.12, 0.02), { pal: 'ink', tone: 'hi', name: `Spektrum ${sr.name}`, pos: [x0 + W / 2, y, -0.08] });
      const lines = sr.ns.map(nn => { const m = part(g, box(0.07, 0.95, 0.06, 0.01), { pal: 'red', tone: 'hi', name: `n = ${nn} → ${sr.lo}`, pos: [at(M.lineNm(sr.lo, nn)), y, 0.02] }); return m; });
      const lim = 1e9 / (M.RH / sr.lo ** 2);
      dashes(root, V(at(lim), y - 0.55, 0.05), V(at(lim), y + 0.55, 0.05), 6, COLOR.lo);
      const hl = ring(g, 'blue', `${sr.name}: garis ini`, 0.022);
      labels.push(mark(`${sr.name} · ${sr.where}`, () => V(x0 + 1.4, y + 0.85, 0), 'tick'),
        mark(`${a} nm`, () => V(x0, y - 0.85, 0), 'tick'), mark(`${b} nm`, () => V(x0 + W, y - 0.85, 0), 'tick'),
        live(() => { const nn = sr.ns[M.spIndex(cur)]; return V(at(M.lineNm(sr.lo, nn)), y - 0.85, 0.2); }, () => { const nn = sr.ns[M.spIndex(cur)]; return `${nn}→${sr.lo}: ${M.lineNm(sr.lo, nn).toFixed(1)} nm`; }, "vec blue"));
      ups.push(s => {
        const j = M.spIndex(s.c), u = M.phase(s.c, M.SP.run / 6) / (M.SP.run / 6), on = ends(u, 0.15);
        hl.set(V(at(M.lineNm(sr.lo, sr.ns[j])), y, 0.1), 0.42 * Math.max(on, 0.03)); hl.visible = on > 0.03;
        lines.forEach((m, i) => m.scale.set(i === j ? 1 + 0.8 * on : 1, 1, 1));
      });
    });
  }

  // ---------- 5.3 Bohr's atom: orbits at n²a₀, a jump from n = 3 to 2 emits a 656 nm photon ----------
  {
    const X = ST.bohr, O = V(X - 3.0, 0.2, 0), K = 0.26, BO = M.BO;           // K: figure units per a₀ … drawn as n² K
    const og = asm('orbits', root, { title: "Orbit yang diperbolehkan", sub: "rₙ = n²a₀, a₀ = 0.0529 nm: hanya orbit ini, tidak ada di antaranya" });
    for (let n = 1; n <= 3; n++) ring(og, 'dark', `Orbit n = ${n}`, 0.014).set(O, n * n * K);
    const pg = asm('proton', root, { title: "Proton", sub: "inti atom hidrogen" });
    bead(pg, 0.13, 'dark', "Proton").position.copy(O);
    const eg = asm('electron', root, { title: "Elektron", sub: "dalam keadaan stasioner ia tidak memancarkan radiasi" });
    const el = bead(eg, 0.14, 'blue', "Elektron", 'hi');
    const fg = asm('photon', root, { title: "Foton", sub: `E₃ − E₂ = ${M.EX3_E.toFixed(2)} eV: cahaya merah, ${M.EX3_L.toFixed(0)} nm` });
    const ph = packet(fg, 'red', "Foton Hα", { amp: 0.16 });
    const B = graphBoard(root, { at: [X + 0.6, 2.8, 0], x: [0, 4], y: [-14, 0], unit: [0.9, 0.44], grid: [4, 2], ticks: [4, 2], axes: false });
    const lg = asm('levels', root, { title: "Tingkat energi", sub: "Eₙ = −13.6 eV / n²: merapat menuju nol, batas ionisasi" });
    for (let n = 1; n <= 6; n++) setRod(rod(lg, { r: 0.022, pal: n <= 3 ? 'ink' : 'dark', tone: n <= 3 ? 'hi' : 'lo', name: `E${n}` }), B.P(0.3, M.En(n), 0.02), B.P(3.7, M.En(n), 0.02));
    setRod(rod(lg, { r: 0.012, pal: 'dark', tone: 'lo', name: "E = 0" }), B.P(0.3, 0, 0.02), B.P(3.7, 0, 0.02));
    const ja = arrow(lg, 'red', { r: 0.045, head: 0.24, headR: 0.12, name: "Lompatan 3 → 2" });
    const ld = dot(lg, { r: 0.12, pal: 'blue', name: "Tingkat energi elektron" });
    labels.push(...[1, 2, 3].map(n => mark(`<i>n</i> = ${n}  ${M.En(n).toFixed(2)} eV`, () => B.P(3.85, M.En(n) + 0.3), 'tick')), mark('0', () => B.P(3.85, 0.3), 'tick'),
      { cls: 'vec red', html: `${M.EX3_L.toFixed(0)} nm`, at: () => ph.visible ? phHead.clone().add(V(0.2, 0.35, 0)) : null });
    const phHead = V();
    ups.push(s => {
      const t = M.boU(s.c), f = ends(t / BO.run, 0.06), on = t > BO.jump, n = on ? 2 : 3, w = Math.max(t - BO.jump, 0);
      const om = 6.0 / (n * n * n) * 2.6, a = om * t, R = n * n * K;
      const r = on && w < 0.5 ? 9 * K + (4 * K - 9 * K) * M.ease(w / 0.5) : R;
      el.position.set(O.x + r * Math.cos(a), O.y + r * Math.sin(a), 0.1); el.scale.setScalar(0.14 * Math.max(f, 1e-3));
      const head = V(O.x - 0.6 - 0.5 * w, O.y + 0.8 + 1.9 * w, 0.2), dir = tmp.set(-0.25, 0.97, 0);
      ph.visible = on && w < 4 && f > 0.02; if (ph.visible) { ph.set(head, dir, Math.min(1.4, 2.7 * w + 0.01), 0.36, -w * 12); phHead.copy(head); }
      putAt(B, ld, 0.9, M.En(n), 0.1);
      setArrow(ja, B.P(1.5, M.En(3), 0.1), tmp2.copy(B.P(1.5, M.En(2), 0.1)).sub(B.P(1.5, M.En(3), 0.1)), on ? f * M.smooth(0, 0.4, w) : 0);
    });
  }

  // ---------- 5.4 Franck–Hertz: electrons through mercury vapor lose energy only in 4.9 eV lumps ----------
  {
    const X = ST.franck, FH = M.FH, L = 6.4, CX = X - 6.0, Y = 2.1;
    const tg = asm('tube', root, { title: "Tabung", sub: "katode → uap raksa → kisi pada +V, lalu celah penghambat kecil menuju pelat" });
    part(tg, box(0.16, 1.6, 0.8, 0.02), { pal: 'ink', tone: 'mid', name: "Katode", pos: [CX, Y, 0] });
    for (let k = 0; k < 6; k++) part(tg, box(0.06, 0.18, 0.8, 0.01), { pal: 'dark', tone: 'mid', name: "Kisi", pos: [CX + L, Y - 0.7 + k * 0.28, 0] });
    part(tg, box(0.16, 1.6, 0.8, 0.02), { pal: 'dark', tone: 'mid', name: "Pelat", pos: [CX + L + 0.7, Y, 0] });
    const eg = asm('fhelectron', root, { title: "Sebuah elektron", sub: "memperoleh energi dari medan, kehilangan 4.9 eV pada setiap eksitasi" });
    const el = bead(eg, 0.11, 'blue', "Elektron", 'hi');
    const hg = asm('mercury', root, { title: "Atom raksa", sub: "menyerap tepat 4.9 eV, atau tidak sama sekali" });
    const atoms = [0, 1, 2, 3].map(() => bead(hg, 0.2, 'dark', "Atom raksa"));
    const ug = asm('uv', root, { title: "Sinar ultraviolet", sub: `setiap atom tereksitasi memancarkan foton ${FH.line} nm` });
    const uv = [0, 1, 2, 3].map(() => packet(ug, 'red', "Foton UV, 4.9 eV", { amp: 0.1 }));
    const B = graphBoard(root, { at: [X - 5.4, -4.2, 0], x: [0, 20], y: [0, 1.2], unit: [0.42, 3.0], grid: [1, 0.25], ticks: [4.9, 0.5] });
    const cg = asm('fhcurve', root, { title: "Arus pelat", sub: "turun setiap kali tegangan melewati 4.9 V berikutnya" });
    curve(B, cg, M.current, 0, 20, { r: 0.035, pal: 'blue', name: "Arus terhadap tegangan", n: 400 });
    const cd = dot(cg, { r: 0.11, pal: 'red', name: "Sekarang" });
    labels.push(...B.tickLabels({ xName: "<i>V</i> (volt)", yName: "<i>I</i>" }).filter(l => l.cls !== 'tick' || !/^0\.|^1$/.test(l.html)),
      mark('cathode', () => V(CX, Y - 1.1, 0.4), 'tick'), mark('grid', () => V(CX + L, Y - 1.1, 0.4), 'tick'),
      live(() => V(CX + L / 2, Y + 2.5, 0), () => { const v = M.fhV(cur); return `grid pada ${v.toFixed(1)} V · eksitasi per lintasan: ${Math.floor(v / FH.ex)}`; }, 'mark'));
    ups.push(s => {
      const v = M.fhV(s.c), per = 2.0, u = M.phase(s.c, per) / per, nx = Math.floor(v / FH.ex);
      // energy grows along the gap as V·x/L; at each multiple of 4.9 eV the electron hits an atom and starts again from rest
      const xs = Array.from({ length: nx }, (_, k) => (k + 1) * FH.ex / v * L);
      el.position.set(CX + 0.2 + u * (L - 0.2), Y, 0.15);
      atoms.forEach((a, k) => { a.visible = k < nx; if (a.visible) a.position.set(CX + xs[k], Y + 0.35, 0); });
      uv.forEach((p, k) => {
        const w = u * L - (k < nx ? xs[k] : 99); p.visible = k < nx && w > 0 && w < 1.6;
        if (p.visible) p.set(V(CX + xs[k] + 0.1 * w, Y + 0.6 + 0.9 * w, 0.1), tmp.set(0.1, 1, 0).normalize(), Math.min(0.9, w + 0.01), 0.16, -w * 20);
      });
      putAt(B, cd, v, M.current(v), 0.08);
    });
  }

  // ---------- 5.5 matter waves: whole wavelengths around a Bohr orbit, and electrons diffracting off nickel ----------
  {
    const X = ST.waves, O = V(X - 3.2, 0.4, 0), R = 1.9, N = 240;
    const sg = asm('standing', root, { title: "Gelombang berdiri pada sebuah orbit", sub: "2πr = nλ: aturan Bohr, seperti yang dibaca de Broglie" });
    ring(sg, 'dark', "Orbit", 0.012).set(O, R);
    const geo = liveTube(N, 0.035, 8), wv = part(sg, geo, { pal: 'blue', tone: 'hi', name: "Gelombang elektron" }); wv.userData.home = null;
    const pts = Array.from({ length: N + 1 }, () => V());
    bead(sg, 0.13, 'dark', "Inti").position.copy(O);
    // Davisson–Germer: a beam onto a nickel surface; the scattered intensity peaks at 50°
    const NX = X + 2.2, NY = -1.6;
    const ng = asm('nickel', root, { title: "Kristal nikel", sub: `deretan atom di permukaan berjarak d = ${M.DG.d} nm` });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) part(ng, ball, { pal: 'dark', tone: 'mid', name: "Atom nikel", pos: [NX - 2.4 + k * 0.6 + r * 0.3, NY - r * 0.5, 0] }).scale.setScalar(0.15);
    const bg = asm('beam', root, { title: "Berkas elektron", sub: `elektron ${M.DG.V} eV: λ = h/p = ${M.DG_L.toFixed(3)} nm` });
    const beam = packet(bg, 'blue', "Elektron datang", { amp: 0.12 });
    const lg = asm('lobe', root, { title: "Intensitas hamburan", sub: `puncak pada ${M.DG.th}°: d sin θ = λ memberi ${M.DG_LX.toFixed(3)} nm` });
    const lp = []; for (let a = 0; a <= 90; a += 1) { const r = 1.3 * M.lobe(a), t = a * Math.PI / 180; lp.push(V(NX + r * Math.sin(t), NY + 0.35 + r * Math.cos(t), 0.05)); }
    for (let a = 89; a >= 0; a -= 1) { const r = 0.35, t = a * Math.PI / 180; lp.push(V(NX + r * Math.sin(t), NY + 0.35 + r * Math.cos(t), 0.05)); }
    trail(lg, 'red', "Intensitas terhadap sudut", { n: lp.length - 1, r: 0.03, tone: 'hi' }).set(lp);
    const out = packet(lg, 'blue', "Elektron terhambur", { amp: 0.12 });
    const th = M.DG.th * Math.PI / 180;
    labels.push(live(() => O.clone().add(V(-0.4, R + 0.75, 0)), () => `<i>n</i> = ${M.dbN(cur)}: ${M.dbN(cur)} panjang gelombang mengelilingi`, "vec blue"),
      mark(`${M.DG.th}°`, () => V(NX + 0.9, NY + 1.6, 0.2), 'vec red'), mark("Ni", () => V(NX - 2.9, NY - 0.2, 0.3), 'tick'));
    ups.push(s => {
      const n = M.dbN(s.c), t = M.phase(s.c, M.DB.run), f = ends(t / M.DB.run, 0.08), A = 0.32 * f;
      for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, r = R + A * Math.sin(n * a) * Math.cos(2.4 * t); pts[i].set(O.x + r * Math.cos(a), O.y + r * Math.sin(a), 0.05); }
      geo.update(pts);
      const u = M.phase(s.c, 2.4), din = Math.min(u * 3, 2.6), dout = Math.max(u * 3 - 2.6, 0);
      beam.visible = din < 2.6 && f > 0.02; if (beam.visible) beam.set(V(NX, NY + 0.2 + 2.6 - din, 0.15), tmp.set(0, -1, 0), Math.min(1.2, din + 0.01), 0.22, -u * 20);
      out.visible = dout > 0 && f > 0.02; if (out.visible) out.set(V(NX + Math.sin(th) * (0.3 + dout), NY + 0.3 + Math.cos(th) * (0.3 + dout), 0.15), tmp2.set(Math.sin(th), Math.cos(th), 0), Math.min(1.2, dout + 0.01), 0.22, -u * 20);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
