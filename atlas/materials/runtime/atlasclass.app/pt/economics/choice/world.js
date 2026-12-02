// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every curve and table; resources as small paper solids; costs and benefits as blocks.
// Red is cost, whatever is given up: opportunity cost on a frontier, marginal cost, the implicit cost, dollars spent, the
// utility lost to one taco too many, the curve that shifts. Blue is benefit: what is gained (one more unit, output),
// marginal benefit, total and marginal utility, the range of terms of trade. Ink is the chosen point.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { margin: 0, scarce: 32, systems: 62, ppc: 92, eff: 120, shapes: 150, grow: 182, trade: 212, cost: 244, net: 272, utility: 304, budget: 334 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1), sg = v => (v < -1e-9 ? '−' : '') + Math.abs(v);
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
// a block moved and sized every frame or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = x1 - x0 > 1e-3 && Math.abs(y1 - y0) > 1e-3; if (y1 < y0) [y0, y1] = [y1, y0]; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a bar on board B from math (xa, y0) to (xb, y1), standing d out of the paper
const barOn = (B, m, xa, xb, y1, d = 0.3, y0 = 0) => { const a = B.P(xa, y0), b = B.P(xb, y1); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// a polyline through math points as rods, re-set with .set(points)
function polyline(B, parent, n, opts) {
  const rs = Array.from({ length: n - 1 }, () => rod(parent, opts));
  return { rods: rs, set: pts => rs.forEach((r, i) => setRod(r, B.P(...pts[i], 0.05), B.P(...pts[i + 1], 0.05))) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.6: the margin. Crew by crew, marginal benefit against marginal cost ----------
  {
    const B = board(root, ST.margin - 3.4, -3, [0, 7], [0, 60], [0.95, 0.1], [0, 5], [1, 10]);
    const mb = asm('mb', root, { title: "Benefício marginal", sub: "o que cada equipe extra acrescenta: cada vez menos" });
    const mc = asm('mc', root, { title: "Custo marginal", sub: "o que cada equipe extra custa: cada vez mais" });
    const dim = k => k > M.QSTAR ? { opacity: 0.35, tone: 'lo' } : {};
    const bBars = M.MB.map((_, i) => block(mb, 'blue', `Benefício marginal da equipe ${i + 1}`, dim(i + 1)));
    const cBars = M.MC.map((_, i) => block(mc, 'red', `Custo marginal da equipe ${i + 1}`, dim(i + 1)));
    const st = asm('stop', root, { title: "Onde parar", sub: `depois da equipe ${M.QSTAR}: a próxima custa mais do que acrescenta` });
    setRod(rod(st, { r: 0.04, pal: 'ink', name: "Quantidade ótima" }), B.P(M.QSTAR + 0.5, 0, 0.06), B.P(M.QSTAR + 0.5, 56, 0.06));
    let n = 0;
    const g = k => M.clamp(n - (k - 1));
    labels.push(...B.tickLabels({ xTicks: false, xName: 'crews', yName: "$ mil", skipY: [60] }),
      ...M.MB.map((_, i) => mark(`${i + 1}`, () => B.P(i + 1, 0).add(V(0, -0.3, 0)), 'tick')),
      ...M.MB.map((v, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 0.8, v).add(V(0, 0.28, 0.3)) : null, () => `${v}`, "vec blue")),
      ...M.MC.map((v, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 1.2, v).add(V(0, 0.28, 0.3)) : null, () => `${v}`, "vec red")),
      mark('MB', () => B.P(0.8, M.MB[0]).add(V(-0.75, 0.3, 0)), "vec blue"), mark('MC', () => B.P(6.2, M.MC[5]).add(V(0.6, 0, 0)), "vec red"),
      mark(`<i>q</i>* = ${M.QSTAR}`, () => B.P(M.QSTAR + 0.5, 56).add(V(0, 0.3, 0)), 'tick'),
      live(() => B.P(3.5, 60).add(V(0, 0.55, 0)), () => { const k = Math.min(M.NC, Math.max(1, Math.round(n + 0.4))), b = M.MB[k - 1], c = M.MC[k - 1];
        return n < 0.3 ? "uma equipe de cada vez" : `equipe ${k}: MB ${b} ${b >= c ? '≥' : '<'} MC ${c}: ${b >= c ? 'hire' : 'don’t'}`; }, 'board'));
    ups.push(s => {
      n = M.margQ(M.clk(s, 'margin'));
      M.MB.forEach((v, i) => barOn(B, bBars[i], i + 0.62, i + 0.98, v * g(i + 1), 0.4));
      M.MC.forEach((v, i) => barOn(B, cBars[i], i + 1.02, i + 1.38, v * g(i + 1), 0.4));
    });
  }

  // ---------- 1.1 scarcity: 20 units of resources, each at the bakery or the bike works; know-how used by both ----------
  {
    const S = 0.6, RH = 0.62, y0 = 0.2, W = 5 * S, H = 4 * RH, xa = ST.scarce - 6.2, xb = ST.scarce + 1.8;
    const tr = asm('shops', root, { title: "Dois usos", sub: "cada unidade de recursos trabalha na padaria ou na fábrica de bicicletas, não nas duas" });
    for (const x0 of [xa, xb]) part(tr, box(W + 0.2, H + 0.2, 0.08, 0.02), { pal: 'board', tone: 'faint', name: x0 === xa ? "A padaria" : "A fábrica de bicicletas", pos: [x0 + W / 2, y0 + H / 2, -0.04] });
    const fa = asm('factors', root, { title: "Os fatores de produção", sub: `terra, trabalho, capital e empreendedorismo: ${M.RES.n} unidades, e nada mais` });
    const geos = [box(0.4, 0.4, 0.1, 0.02), new THREE.CylinderGeometry(0.13, 0.13, 0.4, 20), box(0.3, 0.3, 0.3, 0.03), new THREE.ConeGeometry(0.17, 0.4, 24)];
    const slot = (x0, i) => V(x0 + S / 2 + Math.floor(i / 4) * S, y0 + (3.5 - i % 4) * RH, 0.2);
    const toks = Array.from({ length: M.RES.n }, (_, i) => moved(part(fa, geos[i % 4], { pal: 'paper', tone: 'mid', name: M.FACTORS[i % 4][0].toUpperCase() + M.FACTORS[i % 4].slice(1) })));
    // know-how: one recipe sheet, at work in both shops at once (non-rival)
    const kn = asm('knowhow', root, { title: "Know-how", sub: "conhecimento estabelecido: usá-lo em uma oficina deixa tudo dele para a outra" });
    for (const x0 of [xa, xb]) part(kn, box(0.9, 0.62, 0.05, 0.02), { pal: 'blue', tone: 'mid', name: "Know-how", pos: [x0 + W / 2, y0 + H + 0.75, 0.1], rot: [0, 0, 0.06] });
    // what gets made, against what people want
    const G1 = board(root, xa + 0.6, -4.6, [0, 1], [0, 40], [1.8, 0.075], [0, 10], [10, 10]);
    const G2 = board(root, xb + 0.6, -4.6, [0, 1], [0, 10], [1.8, 0.3], [0, 1], [10, 2]);
    const out = asm('outputs', root, { title: "O que é produzido", sub: "pão e bicicletas a partir dos recursos em uso em cada uma" });
    const breadBar = block(out, 'blue', "Pão produzido"), bikeBar = block(out, 'blue', "Bicicletas produzidas");
    const wa = asm('wants', root, { title: "O que as pessoas querem", sub: "mais do que qualquer divisão dos recursos produz" });
    barOn(G1, block(wa, 'dark', "Pão desejado", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.bread, 0.05);
    barOn(G2, block(wa, 'dark', "Bicicletas desejadas", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.bikes, 0.05);
    let n = 0;
    const x = () => M.bikesOf(n);
    labels.push(...G1.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...G2.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark('bakery', () => V(xa + W / 2, y0 + H + 1.45, 0), 'board'), mark("fábrica de bicicletas", () => V(xb + W / 2, y0 + H + 1.45, 0), 'board'),
      mark('know-how', () => V((xa + W + xb) / 2, y0 + H + 0.75, 0), "vec blue"),
      ...M.FACTORS.map((f, r) => mark(f, () => V((xa + W + xb) / 2, y0 + (3.5 - r) * RH, 0))),
      mark("pão (mil pães)", () => G1.P(0.5, 0).add(V(0, -0.45, 0)), 'board'), mark("bicicletas (centenas)", () => G2.P(0.5, 0).add(V(0, -0.45, 0)), 'board'),
      mark(`wanted ${M.WANT.bread}`, () => G1.P(1, M.WANT.bread).add(V(0.85, 0, 0)), "vec grey"), mark(`wanted ${M.WANT.bikes}`, () => G2.P(1, M.WANT.bikes).add(V(0.85, 0, 0)), "vec grey"),
      live(() => G1.P(1, M.bread(x())).add(V(0.55, 0, 0)), () => f1(M.bread(x())), "vec blue"),
      live(() => G2.P(1, x()).add(V(0.55, 0, 0)), () => f1(x()), "vec blue"));
    const red = shadeMat('red'), paper = shadeMat('paper');
    ups.push(s => {
      n = M.resN(M.clk(s, 'scarce'));
      const k = Math.floor(n), p = M.smooth(0.1, 0.9, n - k);
      toks.forEach((m, i) => {
        const a = slot(xa, i), b = slot(xb, i), u = i < k ? 1 : i === k ? p : 0;
        m.position.lerpVectors(a, b, u); m.position.z += 1.4 * Math.sin(Math.PI * u);
        m.material = i === k && p > 0.01 && p < 0.99 ? red : paper;
      });
      barOn(G1, breadBar, 0.25, 0.75, M.bread(x()), 0.4);
      barOn(G2, bikeBar, 0.25, 0.75, x(), 0.4);
    });
  }

  // ---------- 1.2 economic systems: who answers what, how and for whom, from a plan to prices ----------
  {
    const L = 7.6, x0 = ST.systems - 3.2, rows = M.SYS.rows, yR = r => 2.2 - r * 1.5;
    const pl = asm('plan', root, { title: "O plano", sub: "o governo decide: é dono dos recursos e define a produção" });
    const pr = asm('prices', root, { title: "Preços e mercados", sub: "compradores e vendedores decidem, por meio dos preços, com propriedade privada" });
    const plan = rows.map(r => block(pl, 'dark', `${r[0].toUpperCase() + r.slice(1)}: decidido pelo plano`));
    const mkt = rows.map(r => block(pr, 'blue', `${r[0].toUpperCase() + r.slice(1)}: decidido pelos mercados`));
    const sp = asm('spectrum', root, { title: "Sistemas econômicos", sub: "planificado em um extremo, de mercado no outro; toda economia real é mista" });
    setRod(rod(sp, { r: 0.035, pal: 'ink', name: "Do plano ao mercado" }), V(x0, -3.1, 0.05), V(x0 + L, -3.1, 0.05));
    for (const u of [0, 0.5, 1]) setRod(rod(sp, { r: 0.025, pal: 'ink', name: "Marca" }), V(x0 + u * L, -3.3, 0.05), V(x0 + u * L, -2.9, 0.05));
    const pt = asm('pointer', root, { title: "Esta economia", sub: "onde ela fica entre um plano e os preços" });
    const ptr = moved(part(pt, new THREE.ConeGeometry(0.2, 0.45, 24), { pal: 'red', tone: 'hi', name: "Esta economia", rot: [Math.PI, 0, 0] }));
    let st = M.sysAt(0);
    labels.push(...rows.map((r, i) => mark(r, () => V(x0, yR(i) + 0.5, 0), 'board')),
      mark('command', () => V(x0, -3.75, 0), 'tick'), mark('mixed', () => V(x0 + L / 2, -3.75, 0), 'tick'), mark('market', () => V(x0 + L, -3.75, 0), 'tick'),
      mark('plan', () => V(x0 - 0.7, yR(1), 0), "vec grey"), mark('prices', () => V(x0 + L + 0.8, yR(1), 0), "vec blue"),
      live(() => V(x0 + L / 2, 3.7, 0), () => M.SYS.names[st.k], 'board'));
    ups.push(s => {
      st = M.sysAt(M.clk(s, 'systems'));
      rows.forEach((_, r) => { const m = M.sysShare(st, r), y = yR(r); place(plan[r], x0, x0 + L * (1 - m), y - 0.3, y + 0.3, 0.02, 0.42); place(mkt[r], x0 + L * (1 - m), x0 + L, y - 0.3, y + 0.3, 0.02, 0.42); });
      ptr.position.set(x0 + L * st.at, -2.6, 0.1);
    });
  }

  // ---------- 1.3 the bowed frontier, walked A → F: each hundred bicycles costs more bread ----------
  {
    const B = board(root, ST.ppc - 3.4, -3, [0, 6], [0, 28], [0.95, 0.22], [0.5, 1], [1, 5]);
    const fr = asm('frontier', root, { title: "A curva de possibilidades de produção", sub: "toda combinação de bicicletas e pão que o máximo possível produz" });
    curve(B, fr, M.bread, 0, M.MAXX, { r: 0.045, pal: 'ink', name: "Fronteira de possibilidades de produção" });
    M.TABLE.forEach(p => putAt(B, dot(fr, { r: 0.1, pal: 'ink', name: `Ponto ${p.name}` }), p.bikes, p.bread, 0.05));
    const st = asm('steps', root, { title: "Os degraus", sub: "azul: cem bicicletas a mais; vermelho: o pão sacrificado por elas" });
    const across = M.OC.map(() => rod(st, { r: 0.04, pal: 'blue', name: "Cem bicicletas a mais" }));
    const drops = M.OC.map(() => block(st, 'red', "Pão sacrificado"));
    const pt = asm('walker', root, { title: "A escolha da cidade", sub: "um ponto da curva, indo de A a F" });
    const ball = moved(dot(pt, { r: 0.2, pal: 'ink', name: "Combinação escolhida" }));
    let x = 0;
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread', skipY: [25] }),
      ...M.TABLE.map(p => mark(p.name, () => B.P(p.bikes, p.bread).add(V(0.25, 0.3, 0)), 'tick')),
      ...M.OC.map((h, k) => live(() => x > k + 0.98 ? B.P(k + 1, M.bread(k) - h / 2).add(V(0.45, 0, 0.3)) : null, () => `−${h}`, "vec red")),
      live(() => B.P(x, M.bread(x)).add(V(-1.1, -0.55, 0)), () => `(${f1(x)}, ${f1(M.bread(x))})`, 'vec'),
      mark("bicicletas em centenas, pão em milhares de pães", () => B.P(3, 0).add(V(0, -0.85, 0)), 'tick'));
    ups.push(s => {
      x = M.ppcX(M.clk(s, 'ppc'));
      putAt(B, ball, x, M.bread(x), 0.12);
      M.OC.forEach((h, k) => {
        const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = M.bread(k);
        setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
        const a = B.P(k + 1, y0 - h * vv), b = B.P(k + 1, y0);
        place(drops[k], a.x - 0.07, a.x + 0.07, a.y, b.y, 0.02, 0.22);
      });
    });
  }

  // ---------- 1.3 inside, on and outside the frontier ----------
  {
    const B = board(root, ST.eff - 3.4, -3, [0, 6], [0, 28], [0.95, 0.22], [0.5, 1], [1, 5]);
    const fr = asm('effcurve', root, { title: "A fronteira e o que ela delimita", sub: "sobre ou dentro: atingível; fora: inatingível, com os recursos de hoje" });
    curve(B, fr, M.bread, 0, M.MAXX, { r: 0.045, pal: 'ink', name: "Fronteira de possibilidades de produção" });
    region(B, fr, { pal: 'blue', opacity: 0.1, name: "Atingível" }).set(() => 0, M.bread, 0, M.MAXX);
    const mv = asm('mover', root, { title: "Um ponto de produção", sub: "dentro, sobre e fora da curva, em sequência" });
    const ball = moved(dot(mv, { r: 0.2, pal: 'ink', name: "Ponto de produção" }));
    const gp = asm('waste', root, { title: "Produção perdida", sub: "o que recursos ociosos ou mal usados poderiam ter produzido, sem custo" });
    const gap = rod(gp, { r: 0.07, pal: 'red', name: "Pão não produzido" });
    let at = M.effAt(0);
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread' }),
      mark('attainable', () => B.P(1.1, 5)), mark('unattainable', () => B.P(4.5, 21)),
      live(() => at.k === 0 && Math.abs(at.bikes - M.STOPS[0].bikes) < 0.05 ? B.P(M.STOPS[0].bikes, (M.STOPS[0].bread + M.bread(2)) / 2).add(V(0.95, 0, 0)) : null, () => `+${M.bread(2) - M.STOPS[0].bread} grátis`, "vec red"),
      live(() => B.P(3, 28).add(V(0, 0.5, 0)), () => M.STOPS[at.k].kind, 'board'));
    ups.push(s => {
      at = M.effAt(M.clk(s, 'eff')); putAt(B, ball, at.bikes, at.bread, 0.12);
      const inside = at.bread < M.bread(at.bikes) - 0.3;
      gap.visible = inside; if (inside) setRod(gap, B.P(at.bikes, at.bread + 0.9, 0.08), B.P(at.bikes, M.bread(at.bikes), 0.08));
    });
  }

  // ---------- 1.3 three shapes: constant, increasing, decreasing opportunity cost ----------
  {
    const U = [0.55, 0.17];
    M.SHAPES.forEach((sh, j) => {
      const B = board(root, ST.shapes - 6.6 + j * 4.6, -2.4, [0, 5], [0, 25], U, [0.5, 1], [1, 5]);
      const g = asm(sh.key, root, { title: sh.name[0].toUpperCase() + sh.name.slice(1), sub: { constant: "recursos igualmente bons nos dois: uma reta", increasing: "recursos especializados: arqueada para fora", decreasing: "cada passo mais barato que o anterior: arqueada para dentro" }[sh.key] });
      curve(B, g, sh.f, 0, M.MAXX, { r: 0.04, pal: 'ink', name: `Fronteira ${sh.name}` });
      const across = sh.oc.map(() => rod(g, { r: 0.035, pal: 'blue', name: "Cem bicicletas a mais" }));
      const drops = sh.oc.map(() => block(g, 'red', "Pão sacrificado"));
      const ball = moved(dot(g, { r: 0.15, pal: 'ink', name: "Combinação escolhida" }));
      let x = 0;
      labels.push(...B.tickLabels({ xName: 'bikes', yName: 'bread', skipY: [25] }), mark(sh.name, () => B.P(2.5, 25).add(V(0, 0.75, 0)), 'board'),
        ...sh.oc.map((h, k) => live(() => x > k + 0.98 ? B.P(k + 1, sh.f(k) - h / 2).add(V(0.32, 0, 0.3)) : null, () => `${h}`, "vec red")));
      ups.push(s => {
        x = M.shapeX(M.clk(s, 'shapes'));
        putAt(B, ball, x, sh.f(x), 0.1);
        sh.oc.forEach((h, k) => {
          const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = sh.f(k);
          setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
          const a = B.P(k + 1, y0 - h * vv), b = B.P(k + 1, y0);
          place(drops[k], a.x - 0.05, a.x + 0.05, a.y, b.y, 0.02, 0.18);
        });
      });
    });
  }

  // ---------- 1.3 the frontier shifts: out, pivots, and in ----------
  {
    const B = board(root, ST.grow - 3.4, -3, [0, 7.5], [0, 34], [0.8, 0.17], [0.5, 2], [1, 5]);
    const g0 = asm('ppc0', root, { title: "A fronteira hoje", sub: "recursos e tecnologia como estão" });
    curve(B, g0, M.bread, 0, M.MAXX, { r: 0.035, pal: 'dark', name: "Fronteira original" });
    const g1 = asm('ppc1', root, { title: "A fronteira deslocada", sub: "mais ou menos recursos, tecnologia melhor" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: "Nova fronteira" });
    let g = M.growAt(0);
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread' }),
      mark("PPC<sub>1</sub>", () => B.P(1.4, M.bread(1.4)).add(V(-0.3, -0.4, 0)), "vec grey"),
      live(() => g.g > 0.05 ? B.P(3.2 * g.kx, M.scaled(g.kx, g.ky)(3.2 * g.kx)).add(V(0.5, 0.35, 0)) : null, () => "PPC<sub>2</sub>", "vec red"),
      live(() => B.P(3.75, 34).add(V(0, 0.5, 0)), () => M.GROW.cases[g.k].name, 'board'));
    ups.push(s => { g = M.growAt(M.clk(s, 'grow')); cv.set(M.scaled(g.kx, g.ky), 0, M.MAXX * g.kx); cv.visible = g.g > 0.002; });
  }

  // ---------- 1.4 Alta and Bora: specialize, trade, consume beyond the frontier ----------
  {
    const T = M.TR, U = [0.075, 0.12], X = [0, 90], Y = [0, 45];
    const A = board(root, ST.trade - 8.2, -1.6, X, Y, U, [5, 5], [20, 10]);
    const Bb = board(root, ST.trade + 1.2, -1.6, X, Y, U, [5, 5], [20, 10]);
    const pa = asm('ppcA', root, { title: "Fronteira de Alta", sub: `${T.Alta.corn} toneladas de milho ou ${T.Alta.steel} de aço` });
    setRod(rod(pa, { r: 0.045, pal: 'ink', name: "Fronteira de Alta" }), A.P(0, T.Alta.steel, 0.04), A.P(T.Alta.corn, 0, 0.04));
    const pb = asm('ppcB', root, { title: "Fronteira de Bora", sub: `${T.Bora.corn} toneladas de milho ou ${T.Bora.steel} de aço` });
    setRod(rod(pb, { r: 0.045, pal: 'ink', name: "Fronteira de Bora" }), Bb.P(0, T.Bora.steel, 0.04), Bb.P(T.Bora.corn, 0, 0.04));
    const cs = asm('consume', root, { title: "O que cada país consome", sub: "antes do comércio, sobre a fronteira; depois, além dela" });
    putAt(A, dot(cs, { r: 0.12, pal: 'dark', name: "Alta sem comércio" }), ...T.aut.Alta, 0.05);
    putAt(Bb, dot(cs, { r: 0.12, pal: 'dark', name: "Bora sem comércio" }), ...T.aut.Bora, 0.05);
    const da = moved(dot(cs, { r: 0.2, pal: 'ink', name: "Alta consome" })), db = moved(dot(cs, { r: 0.2, pal: 'ink', name: "Bora consome" }));
    const cr = asm('crates', root, { title: "O comércio", sub: `${T.sent} toneladas de milho de Alta por ${M.GOT} de aço de Bora` });
    const cc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'paper', tone: 'mid', name: `${T.sent} toneladas de milho` }));
    const sc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'dark', tone: 'mid', name: `${M.GOT} toneladas de aço` }));
    // the terms of trade: any price between the two opportunity costs helps both
    const R = board(root, ST.trade - 4, -4.9, [0.3, 1.2], [0, 1], [8, 0.5], [0.05, 0], [0.25, 0]);
    const tm = asm('terms', root, { title: "Termos de troca", sub: "aço pago por tonelada de milho: entre os dois custos de oportunidade" });
    region(R, tm, { pal: 'blue', opacity: 0.22, name: "Termos que ambos aceitam" }).set(() => 0, () => 1, M.OCC.Alta, M.OCC.Bora);
    putAt(R, dot(tm, { r: 0.15, pal: 'ink', name: "Termos acordados" }), T.terms, 0.5, 0.05);
    let t = M.tradeAt(0);
    const arc = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, h * Math.sin(Math.PI * u), 0.6 * Math.sin(Math.PI * u)));
    labels.push(...A.tickLabels({ xName: 'corn', yName: 'steel' }), ...Bb.tickLabels({ xName: 'corn', yName: 'steel' }),
      mark("Alta", () => A.P(45, 45).add(V(0, 0.45, 0)), 'board'), mark("Bora", () => Bb.P(45, 45).add(V(0, 0.45, 0)), 'board'),
      mark(`1 milho custa ${M.OCC.Alta} de aço`, () => A.P(58, 30)), mark(`1 milho custa ${M.OCC.Bora} de aço`, () => Bb.P(52, 30)),
      ...R.tickLabels({ xName: "aço por milho", yName: '' }),
      mark("Custo de Alta", () => R.P(M.OCC.Alta, 1).add(V(-0.4, 0.3, 0)), 'tick'), mark("Custo de Bora", () => R.P(M.OCC.Bora, 1).add(V(0.4, 0.3, 0)), 'tick'),
      mark('terms', () => R.P(T.terms, 1).add(V(0, 0.8, 0)), 'vec'),
      live(() => A.P(...t.Alta).add(V(0.55, 0.45, 0)), () => `(${t.Alta[0].toFixed(0)}, ${t.Alta[1].toFixed(0)})`, 'vec'),
      live(() => Bb.P(...t.Bora).add(V(0.55, 0.45, 0)), () => `(${t.Bora[0].toFixed(0)}, ${t.Bora[1].toFixed(0)})`, 'vec'),
      live(() => V(ST.trade - 0.4, 4.6, 0), () => t.phase, 'board'),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? cc.position.clone().add(V(0, 0.45, 0)) : null, () => `${T.sent} corn`, "vec grey"),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? sc.position.clone().add(V(0, -0.45, 0)) : null, () => `${M.GOT} steel`, "vec grey"));
    ups.push(s => {
      t = M.tradeAt(M.clk(s, 'trade'));
      putAt(A, da, ...t.Alta, 0.12); putAt(Bb, db, ...t.Bora, 0.12);
      cc.visible = sc.visible = t.ship > 0.01 && t.ship < 0.99;
      cc.position.copy(arc(A.P(T.Alta.corn, 4, 0.3), Bb.P(6, 4, 0.3), t.ship, 2.6));
      sc.position.copy(arc(Bb.P(4, T.Bora.steel, 0.3), A.P(T.Alta.corn - 10, 16, 0.3), t.ship, 1.4));
    });
  }

  // ---------- 1.5 Sam's concert: explicit costs, the implicit one, and the benefit ----------
  {
    const G = M.GIG, B = board(root, ST.cost - 3, -3, [0, 5], [0, 160], [1.2, 0.036], [0, 20], [1, 20]);
    const ex = asm('explicit', root, { title: "Custos explícitos", sub: "dinheiro desembolsado: o ingresso e a viagem" });
    const tk = block(ex, 'dark', "Ingresso"), tv = block(ex, 'dark', "Viagem", { tone: 'lo' });
    const im = asm('implicit', root, { title: "Custo implícito", sub: "nenhum dinheiro muda de mãos: o pagamento do turno a que Sam renuncia" });
    const sh = block(im, 'red', "Turno a que renuncia");
    const be = asm('benefit', root, { title: "O benefício", sub: "quanto o show vale para Sam" });
    const wb = block(be, 'blue', "Vale para Sam");
    const ln = guide(root, COLOR.blue);
    let a = M.costAt(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: '$', skipY: [160] }),
      mark('cost', () => B.P(0.9, 0).add(V(0, -0.35, 0)), 'board'), mark('benefit', () => B.P(4.1, 0).add(V(0, -0.35, 0)), 'board'),
      live(() => a.ticket > 0.9 ? B.P(2.5, G.ticket / 2) : null, () => `ingresso $${G.ticket}`, "vec grey"),
      live(() => a.travel > 0.9 ? B.P(2.5, G.ticket + G.travel / 2) : null, () => `viagem $${G.travel}`, "vec grey"),
      live(() => a.shift > 0.9 ? B.P(2.5, M.EXPLICIT + G.shift / 2) : null, () => `turno a que renuncia $${G.shift}`, "vec red"),
      live(() => a.worth > 0.9 ? B.P(4.1, G.worth).add(V(0, 0.35, 0.4)) : null, () => `vale $${G.worth}`, "vec blue"),
      live(() => a.shift > 0.9 ? B.P(0.9, M.ECON).add(V(0, 0.35, 0.4)) : null, () => `$${M.ECON}`, "vec red"),
      live(() => B.P(2.5, 160).add(V(0, 0.5, 0)), () => a.phase, 'board'));
    ups.push(s => {
      a = M.costAt(M.clk(s, 'cost'));
      barOn(B, tk, 0.4, 1.4, G.ticket * a.ticket, 0.4);
      barOn(B, tv, 0.4, 1.4, G.ticket + G.travel * a.travel, 0.4, G.ticket); tv.visible = a.travel > 0.01;
      barOn(B, sh, 0.4, 1.4, M.EXPLICIT + G.shift * a.shift, 0.4, M.EXPLICIT); sh.visible = a.shift > 0.01;
      barOn(B, wb, 3.6, 4.6, G.worth * a.worth, 0.4);
      ln.visible = a.worth > 0.9; ln.set(B.P(0.2, G.worth, 0.45), B.P(4.8, G.worth, 0.45));
    });
  }

  // ---------- 1.5 total benefit and total cost of litter crews; net benefit, and a sunk cost that changes nothing ----------
  {
    const B = board(root, ST.net - 7.2, -3, [0, 6.5], [0, 220], [0.9, 0.025], [0.5, 20], [1, 50]);
    const N = board(root, ST.net + 1.4, -1.25, [0, 6.5], [-70, 60], [0.75, 0.03], [0.5, 10], [1, 30]);
    const tb = asm('tb', root, { title: "Benefício total", sub: "o que todas as equipes juntas valem para a cidade" });
    const tbl = polyline(B, tb, M.NC + 1, { r: 0.045, pal: 'blue', name: "Benefício total" }); tbl.set(M.TB.map((v, i) => [i, v]));
    M.TB.forEach((v, i) => putAt(B, dot(tb, { r: 0.09, pal: 'blue', name: `Benefício total, ${i} equipes` }), i, v, 0.06));
    const tc = asm('tc', root, { title: "Custo total", sub: "o que todas as equipes juntas custam; com um custo irrecuperável, elevado na mesma quantia em todo lugar" });
    const tcl = polyline(B, tc, M.NC + 1, { r: 0.045, pal: 'red', name: "Custo total" });
    const tcd = M.TC.map((_, i) => moved(dot(tc, { r: 0.09, pal: 'red', name: `Custo total, ${i} equipes` })));
    const gh = asm('tc0', root, { title: "Custo total antes do custo irrecuperável", sub: "as mesmas equipes, sem o caminhão já comprado" });
    curve(B, gh, x => { const i = Math.min(Math.floor(x), M.NC - 1); return M.TC[i] + (M.TC[i + 1] - M.TC[i]) * (x - i); }, 0, M.NC, { r: 0.025, pal: 'dark', name: "Custo total sem o custo irrecuperável" });
    const nb = asm('nb', root, { title: "Benefício líquido", sub: "benefício total menos custo total: máximo na melhor escolha" });
    const nbars = M.NB.map((_, i) => block(nb, 'blue', `Benefício líquido, ${i} equipes`));
    const cu = asm('cursor', root, { title: "O número de equipes", sub: "e a diferença entre o benefício total e o custo total nele" });
    const gap = rod(cu, { r: 0.06, pal: 'ink', name: "Benefício líquido" });
    let q = 0, F = 0;
    const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
    const tcAt = x => lin(M.TC, x) + F;
    labels.push(...B.tickLabels({ xName: 'crews', yName: "$ mil" }), ...N.tickLabels({ xName: 'crews', yName: "benefício líquido" }),
      mark('TB', () => B.P(6, M.TB[6]).add(V(0.5, 0.25, 0)), "vec blue"), mark('TC', () => B.P(6.2, 200).add(V(0.3, 0.2, 0)), "vec red"),
      live(() => F > 1 ? B.P(1, M.TC[1] + F).add(V(-0.5, 0.4, 0)) : null, () => `+ $${M.FIXED} irrecuperáveis`, "vec red"),
      live(() => B.P(q, (lin(M.TB, q) + tcAt(q)) / 2).add(V(-0.6, 0, 0.2)), () => `${sg(Math.round(lin(M.TB, q) - tcAt(q)))}`, 'vec'),
      live(() => q > M.QSTAR - 0.02 ? N.P(M.QSTAR, M.NB[M.QSTAR] - F).add(V(0, 0.4, 0.3)) : null, () => `best: ${M.QSTAR}`, "vec blue"));
    const blue = shadeMat('blue'), red = shadeMat('red');
    ups.push((s, look) => {
      q = M.netQ(M.clk(s, 'net')); F = M.FIXED * (look.fixed || 0);
      tcl.set(M.TC.map((v, i) => [i, v + F])); M.TC.forEach((v, i) => putAt(B, tcd[i], i, v + F, 0.06));
      gh.visible = F > 0.5;
      setRod(gap, B.P(q, lin(M.TB, q), 0.1), B.P(q, tcAt(q), 0.1));
      M.NB.forEach((v, i) => { const h = v - F; barOn(N, nbars[i], i - 0.3, i + 0.3, i <= q + 0.02 ? h : 0, 0.35); nbars[i].material = h < 0 ? red : blue; });
    });
  }

  // ---------- 1.6 Jo's tacos: total utility climbs ever more slowly, marginal utility falls ----------
  {
    const B = board(root, ST.utility - 7, -3, [0, 8.5], [0, 90], [0.62, 0.06], [0.5, 10], [1, 20]);
    const R = board(root, ST.utility + 1.4, -1.7, [0, 8.5], [-8, 28], [0.62, 0.15], [0.5, 4], [1, 8]);
    const tu = asm('tu', root, { title: "Utilidade total", sub: "A satisfação de Jo com todos os tacos até agora" });
    const base = M.MUX.map((_, i) => block(tu, 'blue', `Utilidade total antes do taco ${i + 1}`, { opacity: 0.35, tone: 'lo' }));
    const top = M.MUX.map((u, i) => block(tu, u < 0 ? 'red' : 'blue', u < 0 ? `Utilidade perdida com o taco ${i + 1}` : `Utilidade acrescentada pelo taco ${i + 1}`));
    const mu = asm('mu', root, { title: "Utilidade marginal", sub: "o que cada taco extra acrescenta: menos a cada vez" });
    const mbar = M.MUX.map((u, i) => block(mu, u < 0 ? 'red' : 'blue', `Utilidade marginal do taco ${i + 1}`));
    let n = 0;
    const g = k => M.clamp(n - (k - 1));
    labels.push(...B.tickLabels({ xName: 'tacos', yName: 'utils' }), ...R.tickLabels({ xName: 'tacos', yName: 'MU' }),
      mark("utilidade total", () => B.P(4.25, 90).add(V(0, 0.5, 0)), 'board'), mark("utilidade marginal", () => R.P(4.25, 28).add(V(0, 0.5, 0)), 'board'),
      ...M.MUX.map((u, i) => live(() => g(i + 1) > 0.95 ? R.P(i + 1, u).add(V(0, u < 0 ? -0.3 : 0.3, 0.3)) : null, () => sg(u), u < 0 ? "vec red" : "vec blue")),
      ...M.TUX.slice(1).map((t, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 1, Math.max(t, M.TUX[i])).add(V(0, 0.3, 0.3)) : null, () => `${t}`, 'tick')),
      live(() => n > M.SATED + 0.95 ? R.P(M.SATED + 1, 0).add(V(0, 0.75, 0.3)) : null, () => "MU 0: TU no topo", 'vec'));
    ups.push(s => {
      n = M.eatN(M.clk(s, 'utility'));
      M.MUX.forEach((u, i) => {
        const p = g(i + 1), t0 = M.TUX[i];
        barOn(B, base[i], i + 0.65, i + 1.35, p > 0 ? t0 : 0, 0.35); base[i].visible = p > 0.01;
        barOn(B, top[i], i + 0.65, i + 1.35, t0 + u * p, 0.4, t0); top[i].visible = p > 0.01;
        barOn(R, mbar[i], i + 0.65, i + 1.35, u * p, 0.4); mbar[i].visible = p > 0.01;
      });
    });
  }

  // ---------- 1.6 spending $24: each purchase on the higher marginal utility per dollar ----------
  {
    const U = [0.55, 0.3];
    const BX = board(root, ST.budget - 8, -2.6, [0, 6.5], [0, 16], U, [0.5, 1], [1, 4]);
    const BY = board(root, ST.budget - 2.6, -2.6, [0, 6.5], [0, 16], U, [0.5, 1], [1, 4]);
    const W = board(root, ST.budget + 2.6, -2.6, [0, 1], [0, 24], [1.1, 0.2], [0, 2], [10, 4]);
    const tx = asm('tacos', root, { title: "Tacos, $2 cada", sub: "utilidade marginal por dólar de cada taco" });
    const ty = asm('smoothies', root, { title: "Vitaminas, $4 cada", sub: "utilidade marginal por dólar de cada vitamina" });
    const ghost = (g, n, name) => Array.from({ length: n }, (_, i) => block(g, 'dark', `${name} ${i + 1}, não comprado`, { opacity: 0.14, tone: 'faint' }));
    const gx = ghost(tx, M.NX, "Taco"), gy = ghost(ty, M.NY, "Vitamina");
    const bx = M.MUPX.map((_, i) => block(tx, 'blue', `Taco ${i + 1}`)), by = M.MUPY.map((_, i) => block(ty, 'blue', `Vitamina ${i + 1}`));
    M.MUPX.forEach((v, i) => barOn(BX, gx[i], i + 0.65, i + 1.35, v, 0.05));
    M.MUPY.forEach((v, i) => barOn(BY, gy[i], i + 0.65, i + 1.35, v, 0.05));
    const wa = asm('wallet', root, { title: "O orçamento", sub: `$${M.INCOME}: fica vermelho à medida que é gasto` });
    barOn(W, block(wa, 'dark', "Orçamento", { opacity: 0.14, tone: 'faint' }), 0.2, 0.8, M.INCOME, 0.05);
    const spent = block(wa, 'red', "Gasto");
    const lv = asm('level', root, { title: "A última compra", sub: "sua utilidade marginal por dólar, nos dois bens" });
    const line = rod(lv, { r: 0.03, pal: 'ink', name: "Utilidade marginal por dólar da última compra" });
    let n = 0;
    const cur = () => M.BUYS[Math.min(Math.floor(n), M.BUYS.length - 1)], done = () => Math.min(Math.round(n), M.BUYS.length);
    const sp = () => { const k = Math.floor(n), prev = k ? M.BUYS[k - 1].spent : 0; return k >= M.BUYS.length ? M.INCOME : prev + (M.BUYS[k].spent - prev) * (n - k); };
    labels.push(...BX.tickLabels({ xName: 'tacos', yName: "MU por $", skipY: [16] }), ...BY.tickLabels({ xName: 'smoothies', yName: "MU por $", skipY: [16] }),
      ...W.tickLabels({ xTicks: false, xName: '', yName: '$' }).slice(0, -2),
      mark("tacos, $2", () => BX.P(3.25, 16).add(V(0, 0.5, 0)), 'board'), mark("vitaminas, $4", () => BY.P(3.25, 16).add(V(0, 0.5, 0)), 'board'), mark(`orçamento $${M.INCOME}`, () => W.P(0.5, 24).add(V(0, 0.5, 0)), 'board'),
      ...M.MUPX.map((v, i) => mark(`${v}`, () => BX.P(i + 1, v).add(V(0, 0.28, 0.1)), 'tick')),
      ...M.MUPY.map((v, i) => mark(`${v}`, () => BY.P(i + 1, v).add(V(0, 0.28, 0.1)), 'tick')),
      live(() => W.P(1, sp()).add(V(0.55, 0, 0)), () => `$${Math.round(sp())}`, "vec red"),
      live(() => V(ST.budget - 2, 3.4, 0), () => { if (n < 0.05) return `$${M.INCOME} para gastar`; const b = M.BUYS[Math.min(Math.ceil(n) - 1, M.BUYS.length - 1)];
        return `compre ${b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`}: ${b.mup} utils por dólar`; }, 'board'));
    ups.push(s => {
      n = M.buyN(M.clk(s, 'budget'));
      const k = Math.floor(n), have = { x: 0, y: 0 }, now = k < M.BUYS.length ? cur() : null, p = n - k;
      M.BUYS.slice(0, k).forEach(b => { have[b.g] = b.k; });
      bx.forEach((m, i) => { const g = i < have.x ? 1 : now && now.g === 'x' && now.k === i + 1 ? p : 0; barOn(BX, m, i + 0.65, i + 1.35, M.MUPX[i] * g, 0.35); m.visible = g > 0.01; });
      by.forEach((m, i) => { const g = i < have.y ? 1 : now && now.g === 'y' && now.k === i + 1 ? p : 0; barOn(BY, m, i + 0.65, i + 1.35, M.MUPY[i] * g, 0.35); m.visible = g > 0.01; });
      barOn(W, spent, 0.25, 0.75, sp(), 0.35);
      const last = done() ? M.BUYS[done() - 1].mup : 0;
      line.visible = done() > 0; if (line.visible) setRod(line, BX.P(0, last, 0.4), BY.P(6.5, last, 0.4));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
