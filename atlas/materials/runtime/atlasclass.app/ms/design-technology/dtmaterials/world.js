// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Samples of each
// class of material, chains in a polymer, a shape-memory spring, specimens loaded to failure, stress–strain lines on
// graph paper, bars carrying heat, an Ashby chart, and three bicycle tubes of equal stiffness. Colour code: red is
// what the page is about (the class in focus, cross-links, the heated spring, stress, the steel line, toughness, heat,
// the selection guideline, the chosen tube, cost per tube); blue the second thing (a load, aluminum, a brittle
// ceramic, the materials that beat the guideline, cost per kilogram).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, setLineThrough, bars, region } from '../kit.js';
import { V, smooth, ends, mark, live, slab, stick, fader, fade } from '../dt.js';
import * as M from './model.js';

export const ST = { classes: 0, plastics: 40, sma: 80, strength: 120, stiff: 160, tough: 200, conduct: 240, ashby: 280, tubes: 320, impact: 360 };
const TAU = 2 * Math.PI, lg = Math.log10;
// a coil spring standing on y = 0, height h; a round tube along x, centred, outer radius ro, wall to ri
const helix = (R, h, turns, r) => { const n = turns * 24, pts = Array.from({ length: n + 1 }, (_, i) => V(R * Math.cos(i / n * turns * TAU), h * i / n, R * Math.sin(i / n * turns * TAU))); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, r, 10); };
const ring = (ro, ri, len) => { const s = new THREE.Shape(); s.absarc(0, 0, ro, 0, TAU); const h = new THREE.Path(); h.absarc(0, 0, ri, 0, TAU, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 40 }).translate(0, 0, -len / 2).rotateY(Math.PI / 2); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };

  // ---------- opener: a sample of each class on a bench; a ring moves from one to the next ----------
  {
    const x0 = ST.classes, xs = M.CLASSES.map((_, i) => x0 + (i - 3) * 3.6);
    const key = ['metals', 'polymers', 'ceramics', 'composites', 'timbers', 'textiles', 'smart'];
    const gs = M.CLASSES.map(([n, sub, ex], i) => asm(key[i], root, { title: n[0].toUpperCase() + n.slice(1), sub }));
    part(gs[0], cyl(0.5, 2.6, 32), { pal: 'dark', tone: 'mid', name: "Bar keluli", pos: [xs[0], 1.3, 0] });
    part(gs[1], box(2, 1.2, 1.5, 0.3), { pal: 'base', tone: 'mid', name: "Bahagian teracu", pos: [xs[1], 0.6, 0] });
    part(gs[1], cyl(0.35, 0.5, 24), { pal: 'base', tone: 'mid', name: "Bahagian teracu: bos", pos: [xs[1], 1.45, 0] });
    part(gs[2], cyl(0.75, 1.7, 40, 0.8), { pal: 'paper', tone: 'mid', name: "Cawan", pos: [xs[2], 0.85, 0] });
    part(gs[2], new THREE.TorusGeometry(0.42, 0.1, 12, 32, Math.PI), { pal: 'paper', tone: 'mid', name: "Cawan: pemegang", pos: [xs[2] + 0.75, 0.9, 0], rot: [0, 0, -Math.PI / 2] });
    for (let i = 0; i < 5; i++) part(gs[3], box(2.2, 0.12, 1.6, 0.01), { pal: i % 2 ? 'dark' : 'ink', tone: 'mid', name: `Lapisan ${i + 1} (gentian ${i % 2 ? '90°' : '0°'})`, pos: [xs[3], 0.07 + i * 0.13, 0] });
    part(gs[4], box(2.6, 0.45, 1.3, 0.03), { pal: 'base', tone: 'lo', name: "Papan", pos: [xs[4], 0.23, 0] });
    for (let i = 0; i < 7; i++) {
      const o = (i - 3) * 0.28, w = i % 2 ? 0.03 : -0.03;
      stick(gs[5], V(xs[5] - 1.1, 0.14 + w, o), V(xs[5] + 1.1, 0.14 - w, o), 0.06, { pal: 'paper', tone: 'mid', name: "Benang loseng" });
      stick(gs[5], V(xs[5] + o, 0.14 - w, -1.0), V(xs[5] + o, 0.14 + w, 1.0), 0.06, { pal: 'paper', tone: 'lo', name: "Benang pakan" });
    }
    part(gs[6], helix(0.5, 2.2, 6, 0.07), { pal: 'dark', tone: 'hi', name: "Spring SMA", pos: [xs[6], 0, 0] });
    slab(gs[0], 27, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Meja kerja" });
    const mg = asm('classmark', root, { title: "Kelas ini", sub: "tujuh kelas bahan" });
    const rg = home(part(mg, new THREE.TorusGeometry(1.6, 0.07, 10, 60), { pal: 'red', tone: 'hi', name: "Kelas ini", rot: [Math.PI / 2, 0, 0] }));
    labels.push(...M.CLASSES.map(([n], i) => mark(n, () => V(xs[i], 3.3, 0))));
    ups.push(s => { const { k, u } = M.cycle(s, 'classes', 7); rg.position.set(xs[k], 0.06, 0); rg.scale.setScalar(0.92 + 0.08 * Math.sin(Math.PI * u)); });
  }

  // ---------- A3.1 chains: a thermoplastic's slide apart when hot, a thermoset's are cross-linked ----------
  {
    const x0 = ST.plastics, cx = [x0 - 4.5, x0 + 4.5], N = 5;
    const kinds = [['tplastic', "Termoplastik", "rantai panjang dipegang oleh daya lemah di antaranya: haba membolehkannya menggelongsor, jadi ia melembut dan boleh diacu semula"], ['tset', "Termoset", "rantai disambung oleh pautan silang yang kuat: haba tidak dapat membebaskannya, jadi ia tidak melembut (ia rentung)"]];
    const gs = kinds.map(([k, t, sub]) => asm(k, root, { title: t, sub }));
    const boards = cx.map(c => graphBoard(root, { at: [c - 4, 2.2, 0], x: [0, 10], y: [0, 5], unit: 0.8, grid: [0, 0], axes: false }));
    const chains = boards.map((B, b) => Array.from({ length: N }, (_, j) => liveCurve(B, gs[b], { n: 90, r: 0.05, pal: 'ink', tone: 'mid', name: "Rantai polimer" })));
    const xg = asm('xlinks', root, { title: "Taut silang", sub: "ikatan kovalen antara rantai: mengeras selama-lamanya apabila resin mengeras" });
    const XS = [[2, 6.5], [4.2, 8.4], [1.4, 5.5], [3.2, 7.4]];
    const links = XS.flatMap((xx, j) => xx.map(x => ({ m: rod(xg, { r: 0.06, pal: 'red', name: "Taut silang" }), j, x })));
    const hg = asm('hotplate', root, { title: "Plat panas", sub: `${M.TEMP.room} °C hingga ${M.TEMP.hot} °C dan kembali` });
    const samples = cx.map((c, b) => { slab(hg, 3.4, 0.3, 2.2, [c, 0.15, 0], { pal: 'dark', tone: 'mid', name: "Plat pemanas" }); return home(part(gs[b], box(2.4, 0.7, 1.2, 0.08), { pal: b ? 'base' : 'paper', tone: 'mid', name: `sampel ${kinds[b][1]}` })); });
    const ys = (j, A, ph) => x => 0.6 + j * 0.95 + A * Math.sin(1.7 * x + j * 1.3 + ph);
    labels.push(mark('thermoplastic', () => V(cx[0], 6.8, 0), 'board'), mark('thermoset', () => V(cx[1], 6.8, 0), 'board'),
      ...cx.map(c => live(() => V(c, -0.7, 1.2), () => `${M.r0(M.tempAt(M.U(now, 'plastics')))} °C`, 'tick')));
    ups.push(s => {
      const u = M.U(s, 'plastics'), h = (M.tempAt(u) - M.TEMP.room) / (M.TEMP.hot - M.TEMP.room), w = u * TAU * 6, soft = smooth(0.45, 0.95, h);
      chains[0].forEach((m, j) => { const sh = h * 0.8 * Math.sin(w / 2 + j) * (j % 2 ? 1 : -1); m.set(ys(j, 0.2 + 0.12 * h * Math.sin(w + j), sh * 1.7), 1 + sh, 9 + sh); });
      const fs = chains[1].map((m, j) => { const fn = ys(j, 0.2 + 0.03 * h * Math.sin(w + j), 0); m.set(fn, 0.6, 9.4); return fn; });
      for (const { m, j, x } of links) setRod(m, boards[1].P(x, fs[j](x), 0.06), boards[1].P(x, fs[j + 1](x), 0.06));
      samples[0].scale.set(1 + 0.35 * soft, 1 - 0.45 * soft, 1 + 0.2 * soft); samples[0].position.set(cx[0], 0.3 + 0.35 * (1 - 0.45 * soft), 0);
      samples[1].position.set(cx[1], 0.65, 0);
    });
  }

  // ---------- A3.1 smart materials: a shape-memory spring squashed cold, then heated past its transition ----------
  {
    const x0 = ST.sma, H0 = 3.2, xb = x0 - 2;
    const sg = asm('spring', root, { title: "Spring aloi ingatan bentuk", sub: `nitinol: diubah bentuk semasa sejuk, ia kembali ke bentuk terlatihnya di atas kira-kira ${M.SMA.af} °C` });
    const sp = new THREE.Group(); sp.position.set(xb, 0.35, 0); sg.add(sp);
    part(sp, helix(0.8, H0, 7, 0.1), { pal: 'dark', tone: 'mid', name: "Spring SMA" });
    const hot = part(sp, helix(0.8, H0, 7, 0.103), { pal: 'red', tone: 'hi', name: "Spring SMA (panas)", mat: fader('red', 0) });
    const wg = asm('press', root, { title: "Sebuah beban", sub: "memicit spring yang sejuk; ia kekal terpicit apabila beban dibuang" });
    const plate = home(part(wg, box(2.2, 0.25, 2.2, 0.04), { pal: 'paper', tone: 'mid', name: "Plat penekan" }));
    const ar = arrow(wg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Beban" });
    const bg = asm('heater', root, { title: "Sebuah pemanas", sub: "air suam atau arus melalui wayar" });
    slab(bg, 3, 0.35, 3, [xb, 0.17, 0], { pal: 'ink', tone: 'mid', name: "Pemanas" });
    const tg = asm('thermo', root, { title: "Jubin termokromik", sub: "pigmen yang berubah warna mengikut suhu" });
    slab(tg, 2.6, 0.2, 2.6, [x0 + 3.5, 0.45, 0], { pal: 'blue', tone: 'mid', name: "Jubin termokromik (sejuk)" });
    const tw = part(tg, box(2.62, 0.22, 2.62, 0.04), { pal: 'red', tone: 'mid', name: "Jubin termokromik (suam)", pos: [x0 + 3.5, 0.45, 0], mat: fader('red', 0) });
    slab(tg, 3.2, 0.35, 3.2, [x0 + 3.5, 0.17, 0], { pal: 'ink', tone: 'mid', name: "Pemanas" });
    slab(bg, 13, 0.1, 6, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Meja kerja" });
    const temp = u => M.TEMP.room + (M.SMA.af + 20 - M.TEMP.room) * M.smaAt(u).heat;
    labels.push(live(() => V(xb, -0.8, 1.6), () => `${M.r0(temp(M.U(now, 'sma')))} °C`, 'mark'), mark(`A<sub>f</sub> = ${M.SMA.af} °C`, () => V(xb + 2.4, 3.9, 0), "vec red"),
      live(() => V(x0 + 3.5, -0.8, 1.6), () => `${M.r0(temp(M.U(now, 'sma')))} °C`, 'mark'));
    ups.push(s => {
      const { squash, heat, load } = M.smaAt(M.U(s, 'sma')), k = 1 - 0.55 * squash, top = 0.35 + H0 * k;
      sp.scale.y = k; fade(hot, 0.9 * heat); fade(tw, 0.95 * heat);
      plate.visible = load > 0.02; plate.position.set(xb, top + 0.15, 0);
      setArrow(ar, V(xb, top + 0.35 + 2.2 * load, 0), V(0, -2.2 * load, 0), load);
    });
  }

  // ---------- A3.1 strength: concrete crushed in compression, and cracking far sooner in tension ----------
  {
    const x0 = ST.strength, C = M.CONC, R = 1.2, xc = x0 - 5, xt = x0 + 3.5, yt = 2.2;
    let ub = 0; while (M.loadAt(ub) < C.Ft / C.Fc && ub < 1) ub += 1e-3;   // when the tension bar cracks
    const cg = asm('compcyl', root, { title: "Konkrit dalam mampatan", sub: `hancur pada kira-kira ${C.comp} MPa` });
    part(cg, cyl(R, 3.6, 40), { pal: 'paper', tone: 'mid', name: "Silinder konkrit", pos: [xc, 2.2, 0] });
    const cr = part(cg, cyl(R * 1.01, 3.62, 40), { pal: 'red', tone: 'hi', name: "Tekanan", pos: [xc, 2.2, 0], mat: fader('red', 0) });
    const pg = asm('platens', root, { title: "Plat mesin ujian", sub: "plat keluli yang menghimpit silinder" });
    for (const y of [0.2, 4.2]) slab(pg, 3.4, 0.4, 3.4, [xc, y, 0], { pal: 'dark', tone: 'mid', name: "Platen" });
    const tg = asm('tensbar', root, { title: "Konkrit dalam tegangan", sub: `keratan yang sama retak pada kira-kira ${C.tens} MPa, satu persepuluh kekuatan mampatannya` });
    const halves = [-1, 1].map(sd => ({ sd, m: home(part(tg, cyl(R, 3.4, 40).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Bar konkrit" })), o: home(part(tg, cyl(R * 1.01, 3.42, 40).rotateZ(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Tekanan", mat: fader('red', 0) })), gr: home(part(tg, box(0.8, 3, 3, 0.05), { pal: 'dark', tone: 'mid', name: "Cengkaman" })) }));
    const lg = asm('loads', root, { title: "Beban", sub: "menolak silinder, menarik palang" });
    const ac = arrow(lg, 'blue', { r: 0.08, head: 0.45, headR: 0.22, name: "Beban mampatan" });
    const at = [arrow(lg, 'blue', { r: 0.08, head: 0.45, headR: 0.22, name: "Beban tegangan" }), arrow(lg, 'blue', { r: 0.08, head: 0.45, headR: 0.22, name: "Beban tegangan" })];
    const blk = asm('block', root, { title: "Seketul aluminium", sub: `${M.DENS.a} × ${M.DENS.b} × ${M.DENS.c} mm, ${M.DENS.m} g` });
    slab(blk, 2, 0.8, 1.6, [x0 - 10, 0.5, 0], { pal: 'dark', tone: 'hi', name: "Bongkah aluminium" });
    slab(blk, 2.6, 0.1, 2.2, [x0 - 10, 0.05, 0], { pal: 'ink', tone: 'mid', name: "Pinggan penimbang" });
    slab(lg, 23, 0.1, 6, [x0 - 2, -0.05, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    const F = u => C.Fc * M.loadAt(u);
    const brk = u => smooth(ub, ub + 0.03, u) * (1 - smooth(0.9, 0.97, u));
    labels.push(live(() => V(xc + 2.6, 5.4, 0), () => { const x = F(M.U(now, 'strength')); return `${M.r0(x)} kN · ${M.f(x * 1000 / C.A, 1)} MPa`; }, "vec blue"),
      live(() => V(xt, 4.3, 0), () => { const u = M.U(now, 'strength'); return brk(u) > 0.5 ? `retak pada ${M.f(C.Ft, 1)} kN` : `${M.f(Math.min(F(u), C.Ft), 1)} kN · ${M.f(Math.min(F(u), C.Ft) * 1000 / C.A, 2)} MPa`; }, "vec blue"),
      mark(`${M.DENS.m} g`, () => V(x0 - 10, 1.4, 0)));
    ups.push(s => {
      const u = M.U(s, 'strength'), w = M.loadAt(u), b = brk(u), ft = b > 0.01 ? 0 : Math.min(F(u), C.Ft) / C.Ft, L = 0.4 + 2 * w;
      fade(cr, 0.85 * w);
      setArrow(ac, V(xc, 4.4 + L, 0), V(0, -L, 0), w);
      for (const { sd, m, o, gr } of halves) { const x = xt + sd * (1.7 + 0.5 * b); m.position.set(x, yt, 0); o.position.set(x, yt, 0); gr.position.set(x + sd * 1.9, yt, 0); gr.rotation.z = m.rotation.z; m.rotation.z = o.rotation.z = sd * 0.04 * b; fade(o, 0.85 * ft); }
      at.forEach((a, i) => { const sd = i ? 1 : -1, l = 0.4 + 1.6 * ft; setArrow(a, V(xt + sd * 4.1, yt, 0), V(sd * l, 0, 0), ft > 0.01 ? 1 : 0); });
    });
  }

  // ---------- A3.1 stiffness: three materials under one stress; σ–ε lines and the bars stretching ----------
  {
    const x0 = ST.stiff, PALS = { steel: 'red', CFRP: 'ink', aluminum: 'blue' }, X = 0.7, L0 = 5;
    const B = graphBoard(root, { at: [x0 - 9, -0.8, 0], x: [0, 2.2], y: [0, 160], unit: [3.2, 0.04], grid: [0.2, 20], ticks: [0.5, 40] });
    const gs = M.ELINES.map(([n, E]) => asm(`e_${n}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: `E = ${E} GPa` }));
    M.ELINES.forEach(([n, E], i) => curve(B, gs[i], x => E * x, 0, Math.min(2.2, 160 / E), { pal: PALS[n], tone: 'hi', r: 0.045, name: `${n}: σ = Eε` }));
    const dots = M.ELINES.map(([n], i) => home(dot(gs[i], { r: 0.15, pal: PALS[n], name: `${n} sekarang` })));
    const wall = asm('wall', root, { title: "Penyokong tegar", sub: "hujung kiri bar dipasang tetap" });
    slab(wall, 0.5, 5.6, 2, [x0 + 0.6, 1.9, 0], { pal: 'dark', tone: 'mid', name: "Penyokong" });
    const ys = [4, 2.2, 0.4];
    const bs = M.ELINES.map(([n], i) => home(part(gs[i], box(1, 0.5, 0.5, 0.04), { pal: PALS[n], tone: 'mid', name: `Rod ${n}` })));
    const pull = M.ELINES.map(() => arrow(wall, 'ink', { r: 0.05, head: 0.3, headR: 0.14, name: "Tarikan" }));
    const sig = s => M.sweep(M.U(s, 'stiff'), 0, M.SIG);
    labels.push(...B.tickLabels({ xName: "terikan ε (×10<sup>−3</sup>)", yName: "tegasan σ (MPa)" }),
      ...M.ELINES.map(([n, E], i) => mark(n, () => B.P(Math.min(1.9, [125, 105, 85][i] / E), Math.min([125, 105, 85][i], 1.9 * E)).add(V(0.35, -0.3, 0)), PALS[n] === 'ink' ? 'mark' : `vec ${PALS[n]}`)),
      ...M.ELINES.map(([n], i) => mark(n, () => V(x0 + 0.85 + L0 / 2, ys[i] + 0.6, 0), 'mark')),
      live(() => V(x0 + 4, 5.6, 0), () => `σ = ${M.r0(sig(now))} MPa pada setiap palang`, 'mark'));
    ups.push(s => {
      const sg = sig(s);
      M.ELINES.forEach(([, E], i) => {
        const e = sg / E; dots[i].position.copy(B.P(e, sg, 0.08));
        const len = L0 + X * e; bs[i].scale.x = len; bs[i].position.set(x0 + 0.85 + len / 2, ys[i], 0);
        setArrow(pull[i], V(x0 + 0.85 + len + 0.05, ys[i], 0), V(0.3 + 1.5 * sg / M.SIG, 0, 0), sg > 2 ? 1 : 0);
      });
    });
  }

  // ---------- A3.1 toughness: a ductile metal's curve traced and the area under it filled; a brittle ceramic; a hardness dent ----------
  {
    const x0 = ST.tough, D = M.DUCT, Bc = M.BRIT;
    const B = graphBoard(root, { at: [x0 - 9, -1.2, 0], x: [0, 0.32], y: [0, 450], unit: [28, 0.015], grid: [0.04, 50], ticks: [0.08, 100] });
    const dg = asm('ductile', root, { title: "Satu logam mulur", sub: `alah pada ${D.sy} MPa, kemudian meregang sehingga ${M.PCT_EL}% sebelum patah` });
    const dc = liveCurve(B, dg, { r: 0.045, pal: 'ink', tone: 'hi', name: "Logam mulur" });
    const ag = asm('toughness', root, { title: "Keliatan", sub: "luas di bawah lengkung: tenaga yang diserap bagi setiap unit isi padu sebelum patah" });
    const ar = region(B, ag, { pal: 'red', opacity: 0.35, name: "Luas di bawah lengkung" });
    const bg = asm('brittle', root, { title: "Satu seramik rapuh", sub: `patah pada ${Bc.sf} MPa dengan hampir tiada terikan` });
    const bc = liveCurve(B, bg, { r: 0.045, pal: 'blue', tone: 'hi', name: "Seramik rapuh", n: 20 });
    const bd = home(dot(bg, { r: 0.14, pal: 'blue', name: "Rekahan" })), dd = home(dot(dg, { r: 0.14, pal: 'ink', name: "Rekahan" }));
    const ig = asm('indenter', root, { title: "Satu ujian kekerasan", sub: "piramid berlian ditekan masuk di bawah beban tetap; semakin kecil lekukan, semakin keras" });
    const xi = x0 + 5.5;
    slab(ig, 3.2, 1.2, 2.6, [xi, 0.6, 0], { pal: 'dark', tone: 'mid', name: "Blok ujian" });
    const ind = home(part(ig, cyl(0.7, 1.0, 4, 0).rotateX(Math.PI), { pal: 'paper', tone: 'hi', name: "Piramid berlian" }));
    const shaft = home(part(ig, cyl(0.25, 2.2, 20), { pal: 'dark', tone: 'hi', name: "Batang pengelukis" }));
    const dent = home(part(ig, box(0.5, 0.02, 0.5, 0.005), { pal: 'ink', tone: 'mid', name: "Lekukan", pos: [xi, 1.21, 0], rot: [0, Math.PI / 4, 0] }));
    const eAt = u => D.ef * smooth(0.05, 0.75, u) * (1 - smooth(0.93, 0.99, u));
    labels.push(...B.tickLabels({ xName: "terikan ε", yName: "tegasan σ (MPa)" }), mark('ductile', () => B.P(0.22, D.su).add(V(0, 0.5, 0)), 'tick'), mark('brittle', () => B.P(0, Bc.sf).add(V(0.6, 1.1, 0)), "vec blue"),
      live(() => B.P(0.16, 120).add(V(0, 0, 0.1)), () => `${M.f(M.area(M.ductile, 0, Math.max(eAt(M.U(now, 'tough')), 1e-6), 400), 0)} MJ/m³`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'tough'), e = Math.max(eAt(u), 1e-5), eb = Math.min(e, Bc.ef);
      dc.set(M.ductile, 0, e); ar.set(() => 0, M.ductile, 0, e);
      bc.set(x => Bc.E * x, 0, eb); bd.position.copy(B.P(eb, Bc.E * eb, 0.08)); dd.position.copy(B.P(e, M.ductile(e), 0.08));
      dd.visible = e > 0.002;
      const p = smooth(0.15, 0.35, u) * (1 - smooth(0.5, 0.65, u)), y = 1.2 + 0.02 + 1.6 * (1 - p);
      ind.position.set(xi, y + 0.5, 0); shaft.position.set(xi, y + 1.0 + 1.1, 0); dent.visible = u > 0.3 && u < 0.95;
    });
  }

  // ---------- A3.1 conductivity: four bars with one end on a hot plate; heat creeps along each ----------
  {
    const x0 = ST.conduct, Lb = 10, k = Lb / 200, xa = x0 - 5;          // the bars are 200 mm long
    const hg = asm('hot', root, { title: "Seketul blok panas", sub: "keempat-empat palang bermula pada suhunya di satu hujung" });
    slab(hg, 1.4, 5.4, 2, [xa - 0.7, 1.6, 0], { pal: 'ink', tone: 'mid', name: "Blok panas" });
    const ys = [3.6, 2.3, 1.0, -0.3];
    const fg = asm('fronts', root, { title: "Setakat mana haba telah sampai", sub: "kira-kira 2√(αt), dengan α ialah kemeresapan terma" });
    const rows = M.COND.map(([n, kk, a, rho], i) => {
      const g = asm(`bar_${i}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: `k = ${kk} W/m K` });
      slab(g, Lb, 0.7, 0.7, [xa + Lb / 2, ys[i], 0], { pal: n === 'glass' ? 'board' : 'paper', tone: 'mid', name: `Rod ${n}` });
      const o = home(part(fg, box(1, 0.72, 0.72, 0.02), { pal: 'red', tone: 'hi', name: `Haba masuk ${n}`, mat: fader('red', 0) }));
      return { n, a, o, y: ys[i] };
    });
    const t = u => M.HEAT_T * smooth(0.02, 0.85, u);
    labels.push(...rows.map(r => live(() => V(xa + Lb + 2.2, r.y, 0), () => `${r.n}: ${M.r0(Math.min(M.front(r.a, t(M.U(now, 'conduct'))) * 1000, 200))} mm`, 'mark')),
      live(() => V(x0, 4.8, 0), () => `t = ${M.r0(t(M.U(now, 'conduct')))} s`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'conduct'), o = 1 - smooth(0.92, 0.99, u);
      for (const r of rows) { const L = Math.max(Math.min(M.front(r.a, t(u)) * 1000, 200) * k, 0.01); r.o.scale.x = L; r.o.position.set(xa + L / 2, r.y, 0); fade(r.o, 0.8 * o); }
    });
  }

  // ---------- B3.1 the Ashby chart: Young's modulus against density, log scales; a guideline E/ρ = c sweeps ----------
  {
    const x0 = ST.ashby, ux = 3, uy = 1.3;
    const B = graphBoard(root, { at: [x0 + 0.35 * ux, 1, 0], x: [-2, 1.3], y: [-3, 3], unit: [ux, uy], grid: [1, 1], axes: false });
    const disc = cyl(1, 0.05, 48).rotateX(Math.PI / 2);
    
    const bub = asm('bubbles', root, { title: "Keluarga bahan", sub: "setiap gelembung merangkumi julat ketumpatan dan kekakuan sesuatu keluarga" });
    const beat = asm('beats', root, { title: "Di atas garis", sub: "lebih kaku bagi beratnya berbanding garis panduan: E/ρ lebih tinggi" });
    const rows = M.ASHBY.map(r => {
      const [a, b] = r[2].map(lg), [c, d] = r[3].map(lg), sx = Math.max((b - a) / 2 * ux, 0.16), sy = Math.max((d - c) / 2 * uy, 0.16), p = B.P((a + b) / 2, (c + d) / 2);
      const m = part(bub, disc, { pal: 'dark', tone: 'mid', name: `${r[0]} (${r[1]})`, mat: fader('dark', 0.45), pos: [p.x, p.y, 0.03] }); m.scale.set(sx, sy, 1);
      const o = part(beat, disc, { pal: 'blue', tone: 'mid', name: `${r[0]}: mengatasi garis`, mat: fader('blue', 0), pos: [p.x, p.y, 0.07] }); o.scale.set(sx * 1.02, sy * 1.02, 1);
      return { r, o, sp: M.specific(r) };
    });
    const gg = asm('guide', root, { title: "Satu garis panduan pemilihan", sub: "E/ρ = c: garis lurus berkecerunan 1 pada skala log. Setiap bahan padanya sama kaku bagi beratnya dalam tegangan" });
    const gl = rod(gg, { r: 0.06, pal: 'red', name: "E/ρ = c" });
    const L = [['steel', 0, 1.0, 0], ["aluminium, kaca", 1, 1.6, -0.55], ['titanium', 2, -0.2, 0.45], ['CFRP', 4, -1.0, 0.25], ['GFRP', 5, -0.95, 0], ['alumina', 6, 0, 0.5], ['concrete', 8, 0.2, -0.65], ["kayu ∥ bijian", 9, -1.6, 0], ["kayu ⊥ bijian", 10, -1.6, 0], ['polymers', 11, 1.3, 0], ['elastomers', 12, 1.5, 0], ['foams', 13, 0, 0.8]];
    const mid = i => { const r = M.ASHBY[i]; return B.P(lg(M.gm(r[2])), lg(M.gm(r[3])), 0.2); };
    labels.push(...[-2, -1, 0, 1].map(x => mark(`${10 ** x}`, () => B.P(x, -3).add(V(0, -0.35, 0)), 'mark')), ...[-3, -2, -1, 0, 1, 2, 3].map(y => mark(`${10 ** y}`, () => B.P(-2, y).add(V(-0.08, 0, 0)), 'tick')),
      mark("ketumpatan ρ (Mg/m³)", () => B.P(-0.35, -3).add(V(0, -1.0, 0)), 'axis'), mark("Modulus Young <i>E</i> (GPa)", () => B.P(-2, 3).add(V(0.25, 0.5, 0)), 'axis'),
      ...L.map(([n, i, dx, dy]) => mark(n, () => mid(i).add(V(dx, dy, 0)), 'mark')),
      live(() => { const c = lg(M.guideAt(M.U(now, 'ashby'))), x = Math.min(-0.6, 2.4 - c); return B.P(x, x + c).add(V(-0.9, 0.45, 0.2)); }, () => `E/ρ = ${M.f(M.guideAt(M.U(now, 'ashby')), 0)}`, "vec red"));
    ups.push(s => {
      const c = M.guideAt(M.U(s, 'ashby'));
      setLineThrough(B, gl, 0, lg(c), 1, B.x0, B.x1, 0.12);
      for (const { o, sp } of rows) fade(o, sp > c ? 0.75 : 0);
    });
  }

  // ---------- B3.1 three bicycle tubes of equal stiffness, each bending the same under one load; their masses ----------
  {
    const x0 = ST.tubes, k = 0.04, Lw = 8, n = 12, xa = x0 - 10, ys = [4.4, 2.5, 0.6], dmax = 0.35, PALS = ['dark', 'paper', 'red'];
    const sg = asm('supports', root, { title: "Menyokong", sub: "setiap tiub terletak pada dua penyokong, lenturan tiga titik" });
    const lg2 = asm('tload', root, { title: "Beban yang sama", sub: "di tengah-tengah setiap tiub" });
    const tubes = M.TUBES.map((T, i) => {
      const g = asm(`tube_${T.n}`, root, { title: `Tiub ${T.n[0].toUpperCase() + T.n.slice(1)}`, sub: `${M.TUBE.D} mm lebar, dinding ${M.f(T.t, 2)} mm, ${M.f(T.m * 1000, 0)} g` });
      const geo = ring(M.TUBE.D / 2 * k, (M.TUBE.D / 2 - T.t) * k, Lw / n * 1.01);
      const segs = Array.from({ length: n }, () => home(part(g, geo, { pal: PALS[i], tone: 'mid', name: `Tiub ${T.n}` })));
      for (const x of [xa + 0.3, xa + Lw - 0.3]) part(sg, cyl(0.35, 0.5, 3).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Penyokong", pos: [x, ys[i] - 0.85, 0] });
      return { segs, y: ys[i], a: arrow(lg2, 'blue', { r: 0.06, head: 0.35, headR: 0.17, name: "Beban" }) };
    });
    const sh = x => { const L = Lw - 0.6, s = Math.min(x, L - x); return (3 * L * L * s - 4 * s ** 3) / (L ** 3); };   // shape of the bend, 1 at the middle
    const B = graphBoard(root, { at: [x0 + 0.5, 0, 0], x: [0.5, 3.5], y: [0, 0.5], unit: [2, 10], grid: [0, 0.1], ticks: [1, 0.1] });
    const mg = asm('massbars', root, { title: "Jisim setiap tiub", sub: `${M.TUBE.L * 1000} mm panjang, sama kaku` });
    const bs = M.TUBES.map((T, i) => bars(B, mg, 1, { pal: PALS[i], opacity: 0.95, depth: 0.04, name: `${T.n}: jisim` }));
    labels.push(...B.tickLabels({ xName: '', yName: "jisim (kg)", xTicks: false }), ...M.TUBES.map((T, i) => mark(T.n, () => B.P(i + 1, 0).add(V(0, -0.4, 0)), 'mark')),
      ...M.TUBES.map((T, i) => live(() => (M.U(now, 'tubes') > 0.3 ? B.P(i + 1, T.m).add(V(0, 0.35, 0.2)) : null), () => `${M.f(T.m * 1000, 0)} g`, i === 2 ? "vec red" : 'mark')),
      ...M.TUBES.map((T, i) => mark(`${T.n}<br>dinding ${M.f(T.t, 2)} mm`, () => V(xa - 0.5, ys[i], 0), 'tick')));
    ups.push(s => {
      const u = M.U(s, 'tubes'), w = M.sweep(u, 0, 1), g = smooth(0.05, 0.3, u) * (1 - smooth(0.92, 0.99, u));
      for (const { segs, y, a } of tubes) {
        segs.forEach((m, j) => { const xm = (j + 0.5) / n * Lw, d = -dmax * w * sh(Math.max(xm - 0.3, 0)), d2 = -dmax * w * sh(Math.max(xm - 0.3 + 0.01, 0)); m.position.set(xa + xm, y + d, 0); m.rotation.z = Math.atan((d2 - d) / 0.01); });
        setArrow(a, V(xa + Lw / 2, y + M.TUBE.D / 2 * k - dmax * w + 0.25 + 1.0 * w, 0), V(0, -0.2 - 1.0 * w, 0), w > 0.03 ? 1 : 0);
      }
      bs.forEach((b, i) => b.set([[i + 0.6, i + 1.4, M.TUBES[i].m * g]]));
    });
  }

  // ---------- B3.1 cost and embodied energy, per kilogram and per tube ----------
  {
    const x0 = ST.impact, cols = [x0 - 4.6, x0 + 4.6], rows = [2.6, -3.4];
    const spec = [['ee', 'energy', 300, 50, 100, 'MJ/kg', 'energy', 100, 20, 50, 'MJ'], ['cost', 'price', 50, 10, 25, '$/kg', 'price', 8, 1, 2, '$']];
    const kg = asm('perkg', root, { title: "Setiap kilogram", sub: "tenaga terkandung dan harga setiap bahan, nilai lazim yang kasar" });
    const tb = asm('pertube', root, { title: "Setiap tiub", sub: "darab jisim setiap tiub: kos sebenar reka bentuk itu" });
    const sets = [];
    spec.forEach(([kk, kt, y1, gy, ty, unit, kt2, y2, gy2, ty2, unit2], r) => {
      [[y1, gy, ty, unit, kg, 'blue', T => T[kk]], [y2, gy2, ty2, unit2, tb, 'red', T => T[kt]]].forEach(([top, gr, tk, un, grp, pal, val], c) => {
        const uy = 4 / top, B = graphBoard(root, { at: [cols[c] - 2 * 2, rows[r], 0], x: [0.5, 3.5], y: [0, top], unit: [2, uy], grid: [0, gr], ticks: [1, tk] });
        const bb = M.TUBES.map((T, i) => bars(B, grp, 1, { pal, opacity: 0.9, depth: 0.04, name: `${T.n}: ${kk === 'ee' ? "tenaga terkandung" : 'price'} ${c ? "setiap tiub" : "per kg"}` }));
        labels.push(...B.tickLabels({ xName: '', yName: `${kk === 'ee' ? "tenaga terkandung" : 'price'} (${un})`, xTicks: false }), ...M.TUBES.map((T, i) => mark(T.n, () => B.P(i + 1, 0).add(V(0, -0.35, 0)), 'mark')),
          ...M.TUBES.map((T, i) => live(() => (sets.length && M.U(now, 'impact') > (c ? 0.6 : 0.3) ? B.P(i + 1, val(T)).add(V(0, 0.3, 0.2)) : null), () => `${un.startsWith('$') ? '$' : ''}${val(T) < 10 ? M.f(val(T), un === '$' ? 2 : 1) : M.r0(val(T))}`, c ? "vec red" : "vec blue")));
        sets.push({ bb, c, val });
      });
    });
    ups.push(s => {
      const u = M.U(s, 'impact'), o = 1 - smooth(0.92, 0.99, u);
      for (const { bb, c, val } of sets) { const g = smooth(c ? 0.35 : 0.05, c ? 0.6 : 0.3, u) * o; bb.forEach((b, i) => b.set([[i + 0.6, i + 1.4, val(M.TUBES[i]) * g]])); }
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
