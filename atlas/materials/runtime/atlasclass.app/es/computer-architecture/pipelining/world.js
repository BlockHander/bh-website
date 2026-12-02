// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The opener is the
// pipeline as an assembly line: five stations, instructions stepping one station per clock. Most pages then draw a
// pipeline diagram (one row per instruction, one column per clock cycle) filling in cycle by cycle, with arrows for
// the values that must travel between instructions.
// Color code: red is what the page is about (the current cycle, the hazard's value, a misprediction, the stall);
// blue the second quantity (a second forwarded value, the predictor's state, the branch cost).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { wire, unit, mover } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { pipe0: 0, stages: 40, diagram: 80, hazard: 120, forward: 160, loaduse: 200, branch: 240, predict: 280, cpi: 320, wide: 360 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });

// a pipeline diagram: rows of instructions, columns of cycles, from (x0, y0) at the top left
export const CW = 1.9, RH = 1.15;
function grid(g, rows, x0, y0, { cw = CW, rh = RH, cols, labels }) {
  const cells = [], cx = c => x0 + (c - 0.5) * cw, cy = r => y0 - r * rh;
  rows.forEach((row, r) => {
    labels.push(mark(row.asm, V(x0 - 0.3, cy(r), 0), 'tick'));
    for (const { c, s } of row.cells) {
      const kind = M.isStage(s) ? 'stage' : s;
      const m = mover(g, box(cw - 0.14, rh - 0.18, 0.4, 0.05), { pal: kind === 'stage' ? 'paper' : 'base', tone: 'mid', name: `${row.asm}: ${M.isStage(s) ? s : s === 'st' ? 'stall' : 'flushed'} en el ciclo ${c}`, pos: [cx(c), cy(r), 0] });
      cells.push({ m, c, kind });
      labels.push(live(() => (m.visible ? V(cx(c), cy(r), 0.3) : null), () => (kind === 'stage' ? s : kind === 'st' ? 'stall' : 'flush'), 'val'));
    }
  });
  for (let c = 1; c <= cols; c++) labels.push(mark(`${c}`, V(cx(c), y0 + rh * 0.85, 0)));
  labels.push(mark('cycle', V(x0 - 0.3, y0 + rh * 0.85, 0), 'tick'));
  return {
    cx, cy,
    // the middle of a cell's edge: side l, r, t or b
    pt: (r, c, side) => V(cx(c) + (side === 'r' ? cw / 2 - 0.07 : side === 'l' ? -cw / 2 + 0.07 : 0), cy(r) + (side === 't' ? rh / 2 - 0.09 : side === 'b' ? -rh / 2 + 0.09 : 0), 0.25),
    set(cyc) { for (const x of cells) { x.m.visible = x.c <= cyc; x.m.material = shadeMat(x.c === cyc ? (x.kind === 'stage' ? 'red' : 'dark') : x.kind === 'stage' ? 'paper' : 'base'); } },
  };
}
// an arrow (a value travelling between instructions) shown from cycle `from` on
function arrow(g, pts, pal, from, ups, cycOf) {
  const ag = new THREE.Group(); g.add(ag);
  wire(ag, pts, { r: 0.07, name: "Un valor adelantado", off: pal });
  const tip = pts.at(-1), prev = pts.at(-2), d = tip.clone().sub(prev).normalize();
  const cone = part(ag, new THREE.ConeGeometry(0.2, 0.45, 12), { pal, tone: 'mid', name: "Un valor adelantado", pos: [tip.x, tip.y, tip.z] });
  cone.quaternion.setFromUnitVectors(V(0, 1, 0), d);
  ups.push(s => { ag.visible = cycOf(s) >= from; });
}

// an arrow from the right edge of one cell to the left edge of a cell in the next column, down the gap between them
const hop = (g, D, [r1, c1], [r2, c2], pal, ups, cycOf) => { const a = D.pt(r1, c1, 'r'), b = D.pt(r2, c2, 'l'), m = (a.x + b.x) / 2; arrow(g, [a, V(m, a.y, 0.25), V(m, b.y, 0.25), b], pal, c2, ups, cycOf); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // a scene that is one pipeline diagram filling in, cycle by cycle
  const diagram = (key, X, rows, title, sub, { cols, x0 = X - 7, y0 = 2.6, rh = RH, cw = CW } = {}) => {
    const g = asm(`d_${key}`, root, { title, sub });
    const n = cols ?? Math.max(...rows.flatMap(r => r.cells.map(x => x.c)));
    const D = grid(g, rows, x0, y0, { cols: n, labels, rh, cw });
    const cycOf = s => M.cycleAt(M.T(s, key), key, n);
    ups.push(s => D.set(cycOf(s)));
    return { g, D, cycOf };
  };

  // ---------- opener: the assembly line ----------
  {
    const X = ST.pipe0, sx = i => X - 8 + i * 4, n = M.DIAG_CYCLES;
    const g = asm('line', root, { title: "El pipeline de cinco etapas", sub: "entra una instrucción por ciclo de reloj" });
    M.STAGES.forEach((s, i) => {
      unit(g, V(sx(i), 0, 0), [2.6, 1.8], `${s}: ${M.SNAME[s]}`);
      labels.push(mark(s, V(sx(i), 1.6, 0), 'val'));
      if (i < 4) unit(g, V(sx(i) + 2, 0, 0), [0.22, 2.6, 0.7], "Un registro del pipeline", { pal: 'base' });
    });
    const short = M.PIPE0.map(a => a.split(' ')[0]);
    const toks = M.PIPE0.map((a, i) => mover(g, box(1.5, 0.7, 0.5, 0.06), { pal: i === 0 ? 'red' : 'blue', name: a }));
    let u = 0;
    const where = i => { const ci = Math.floor(u), f = u - ci, j = ci - i; if (j < 0 || j > 4) return null; return V(THREE.MathUtils.lerp(j ? sx(j - 1) : sx(0) - 3.5, sx(j), M.smooth(f / 0.3)), 0, 0.6); };
    toks.forEach((m, i) => labels.push(live(() => { const p = where(i); return p ? p.setY(-1.4) : null; }, () => short[i], 'val')));
    labels.push(live(() => V(X, -3.2, 0), () => `cycle ${Math.min(n, Math.floor(u) + 1)}`, "val en rojo"));
    ups.push(s => { u = Math.min(n - 0.001, M.T(s, 'pipe0') / (M.RUN.pipe0 * 0.85) * n); toks.forEach((m, i) => { const p = where(i); m.visible = !!p; if (p) m.position.copy(p); }); });
  }

  // ---------- 6.1 stage delays ----------
  {
    const X = ST.stages, sc = 15 / M.LAT_P, x0 = X - 7.5;
    const sg = asm('single', root, { title: "Ciclo único", sub: `un ciclo de ${M.TC_SC} ps por instrucción` });
    part(sg, box(M.TC_SC * sc - 0.05, 1.0, 0.4, 0.04), { pal: 'blue', tone: 'mid', name: `Ciclo único: ${M.TC_SC} ps`, pos: [x0 + M.TC_SC * sc / 2, 2.6, 0] });
    labels.push(mark(`ciclo único: ${M.TC_SC} ps`, V(x0 - 0.3, 2.6, 0), 'tick'), mark(`con pipeline: 5 × ${M.TC_P} ps`, V(x0 - 0.3, 0, 0), 'tick'));
    const pg = asm('stagebars', root, { title: "Con pipeline", sub: `cinco ciclos de ${M.TC_P} ps; cada etapa espera a la más lenta` });
    const logic = M.STAGES.map((s, i) => {
      const a = x0 + i * M.TC_P * sc, wl = M.SD[s] * sc, wr = M.REG * sc, wslack = (M.TC_P - M.REG - M.SD[s]) * sc;
      const m = mover(pg, box(wl - 0.04, 1.0, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: `${s}: ${M.SD[s]} ps de lógica`, pos: [a + wl / 2, 0, 0] });
      if (wslack > 0.01) part(pg, box(wslack - 0.04, 0.5, 0.25, 0.02), { pal: 'base', tone: 'mid', name: `${s}: ${M.TC_P - M.REG - M.SD[s]} ps de espera`, pos: [a + wl + wslack / 2, 0, 0] });
      part(pg, box(wr - 0.04, 1.0, 0.4, 0.04), { pal: 'dark', tone: 'mid', name: `Registro del pipeline: ${M.REG} ps`, pos: [a + wl + wslack + wr / 2, 0, 0] });
      labels.push(mark(s, V(a + M.TC_P * sc / 2, 1.0, 0), 'val'));
      return m;
    });
    labels.push(mark(`${M.LAT_P} ps`, V(x0 + 15, -1.0, 0), 'tick'), mark(`${M.TC_SC} ps`, V(x0 + M.TC_SC * sc, 1.7, 0), 'tick'));
    ups.push(s => { const k = M.stagesAt(M.T(s, 'stages')).k; logic.forEach((m, i) => { m.material = shadeMat(i === k ? 'red' : 'paper'); }); });
  }

  // ---------- 6.2 the pipeline diagram ----------
  diagram('diagram', ST.diagram, M.DIAG, "Un diagrama de pipeline", `${M.DIAG.length} instrucciones en ${M.DIAG_CYCLES} ciclos`);

  // ---------- 6.3 a data hazard, without forwarding: sub waits for add's write-back ----------
  {
    const { g, D, cycOf } = diagram('hazard', ST.hazard, M.HAZ, "Un riesgo de datos", `sub se detiene ${M.HAZ_STALLS} ciclos por x5`, { y0: 1.6 });
    arrow(g, [D.pt(0, 5, 'b'), D.pt(1, 5, 't')], 'red', 5, ups, cycOf);
  }
  // ---------- 6.4 forwarding ----------
  {
    const { g, D, cycOf } = diagram('forward', ST.forward, M.FWD, "Adelantamiento", "el resultado de la ALU pasa directo a la siguiente ALU", { y0: 2.2 });
    hop(g, D, [0, 3], [1, 4], 'red', ups, cycOf);
    hop(g, D, [0, 4], [2, 5], 'blue', ups, cycOf);
  }
  // ---------- 6.5 the load-use hazard ----------
  {
    const { g, D, cycOf } = diagram('loaduse', ST.loaduse, M.LU, "El riesgo de carga-uso", "una detención, incluso con adelantamiento", { y0: 1.6 });
    hop(g, D, [0, 4], [1, 5], 'red', ups, cycOf);
  }
  // ---------- 6.6 a taken branch ----------
  {
    const { g, D, cycOf } = diagram('branch', ST.branch, M.BR, "Un salto tomado", `se decide en EX: ${M.BR_PENALTY} instrucciones descartadas`, { y0: 3.0 });
    hop(g, D, [0, 3], [3, 4], 'red', ups, cycOf);
  }

  // ---------- 6.7 branch prediction ----------
  {
    const X = ST.predict, n = M.TRACE.length, cw = 0.7, x0 = X - 6.0, cx = i => x0 + (i + 0.5) * cw;
    const rows = [['outcome', 3.4], ['1-bit', 2.2], ['2-bit', 1.0]];
    const tg = asm('trace', root, { title: "Un salto de ciclo, ejecutado dos veces", sub: `tomado ${M.LOOP_N - 1} veces, luego no tomado` });
    const cells = rows.map(([nm, y], r) => M.TRACE.map((t, i) => mover(tg, box(cw - 0.1, 0.9, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `${nm}, salto ${i + 1}`, pos: [cx(i), y, 0] })));
    let k = 0;
    rows.forEach(([nm, y]) => labels.push(mark(nm, V(x0 - 0.3, y, 0), 'tick')));
    M.TRACE.forEach((t, i) => labels.push(live(() => (i <= k ? V(cx(i), 3.4, 0.25) : null), () => (t ? 'T' : 'N'), 'val')));
    const sg = asm('counter', root, { title: "El contador de 2 bits", sub: "dos errores seguidos para cambiar de opinión" });
    const states = M.STATE2.map((nm, j) => { const p = V(X - 5.4 + j * 3.6, -2.0, 0); labels.push(mark(nm.replace(' ', '<br>'), p.clone().setY(-3.4))); return unit(sg, p, [3.0, 1.2], `Estado ${j}: ${nm}`); });
    labels.push(mark("predice no tomado", V(X - 3.6, -0.9, 0), 'val'), mark("predice tomado", V(X + 3.6, -0.9, 0), 'val'));
    ups.push(s => {
      k = M.predictAt(M.T(s, 'predict')).k;
      M.TRACE.forEach((t, i) => {
        cells[0][i].visible = cells[1][i].visible = cells[2][i].visible = i <= k;
        cells[0][i].material = shadeMat(i === k ? 'blue' : 'paper');
        cells[1][i].material = shadeMat(M.P1[i].ok ? 'paper' : 'red');
        cells[2][i].material = shadeMat(M.P2[i].ok ? 'paper' : 'red');
      });
      states.forEach((m, j) => { m.material = shadeMat(j === M.P2[k].st ? 'blue' : 'paper'); });
    });
  }

  // ---------- 6.8 CPI with stalls ----------
  {
    const X = ST.cpi, x0 = X - 6, sc = 8, ts = 10 / M.TC_SC;
    const cg = asm('cpibar', root, { title: "Ciclos por instrucción", sub: `1 + ${M.CPI_LU} + ${M.CPI_BR} = ${M.CPI_P}` });
    const segs = [[1, 'paper', "cada instrucción: 1 ciclo"], [M.CPI_LU, 'red', `detenciones de carga-uso: ${M.CPI_LU}`], [M.CPI_BR, 'blue', `predicciones de salto erróneas: ${M.CPI_BR}`]];
    let acc = 0;
    const bars = segs.map(([v, pal, nm]) => { const w = v * sc, m = part(cg, box(w - 0.04, 1.0, 0.4, 0.04), { pal, tone: 'mid', name: nm, pos: [x0 + acc + w / 2, 2.4, 0] }); acc += w; return m; });
    labels.push(mark(`CPI ${M.CPI_P}`, V(x0 - 0.3, 2.4, 0), 'tick'));
    const tg = asm('timebar', root, { title: "Tiempo por instrucción", sub: `${M.TC_SC} ps frente a ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps` });
    part(tg, box(M.TC_SC * ts - 0.04, 1.0, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: `Ciclo único: ${M.TC_SC} ps`, pos: [x0 + M.TC_SC * ts / 2, -0.4, 0] });
    part(tg, box(M.PS_P * ts - 0.04, 1.0, 0.4, 0.04), { pal: 'red', tone: 'mid', name: `Con pipeline: ${M.PS_P} ps`, pos: [x0 + M.PS_P * ts / 2, -1.8, 0] });
    labels.push(mark(`ciclo único ${M.TC_SC} ps`, V(x0 - 0.3, -0.4, 0), 'tick'), mark(`con pipeline ${M.PS_P} ps`, V(x0 - 0.3, -1.8, 0), 'tick'),
      mark(`${M.SPEED_REAL}× más rápido`, V(x0 + 7, -3.2, 0), "val en rojo"));
    ups.push(s => { const k = M.cpiAt(M.T(s, 'cpi')).k; bars.forEach((m, i) => m.scale.setScalar(1).setY(i === k ? 1.25 : 1)); });
  }

  // ---------- 6.9 a 2-wide superscalar ----------
  diagram('wide', ST.wide, M.WIDE, "Emisión de dos vías", `${M.WIDE_N} instrucciones en ${M.WIDE_CYCLES} ciclos`, { y0: 3.6, rh: 0.95 });

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
