// The figure: one scene per idea, spread along +x. A schedule is a Gantt chart on a board, one row per job, time to
// the right, drawn in as a cursor sweeps; two policies stack one above the other so they can be compared. MLFQ is
// three queue shelves; the lottery is a strip of 100 tickets.
// Color code: red is job A, the long one (the convoy's cause, the job that sinks in MLFQ, the 75-ticket holder); blue
// the short jobs and the interactive one; grey a third job. Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, block, panel, strip, bar, rod, setRod, part, box, shadeMat, arc, scaleIn } from '../os.js';
import * as M from './model.js';

export const ST = { metrics: 0, sjf: 40, stcf: 80, rr: 120, mlfq: 160, share: 200 };
const PAL = { A: 'red', B: 'blue', C: 'dark' };
const tmp = V();

// a Gantt chart: rows for jobs, a time axis 0..end over width W, its slices drawn up to time `now`
function gantt(g, labels, { x0, y0, W, end, jobs, run, title, tick = 10, asmKey }) {
  const rows = jobs.map(j => j.name), rh = 0.62, X = t => x0 + t / end * W, Y = n => y0 + (rows.length - 1 - rows.indexOf(n)) * rh + 0.4;
  part(g, box(W + 1.6, rows.length * rh + 1.0, 0.08, 0.03), { pal: 'board', tone: 'faint', name: title, pos: [x0 + W / 2 - 0.3, y0 + rows.length * rh / 2 + 0.1, -0.5] });
  const bars = run.slices.map(s => bar(g, `${s.job}: ${s.t0}–${s.t1} ms`, PAL[s.job], { h: rh * 0.7, d: 0.4 }));
  const cur = part(g, box(0.05, rows.length * rh + 0.5, 0.12, 0.02), { pal: 'ink', tone: 'hi', name: "Ahora" }); cur.userData.home = null;
  labels.push(...rows.map(n => mark(n, V(x0 - 0.7, Y(n), 0), 'vec')), mark(title, V(x0 - 0.6, y0 + rows.length * rh + 0.45, 0), 'board'),
    ...Array.from({ length: Math.floor(end / tick) + 1 }, (_, k) => mark(`${k * tick}`, V(X(k * tick), y0 - 0.15, 0), 'tick')));
  // finish times, shown as each job completes
  labels.push(...rows.map(n => live(() => g.userData.now >= run.done[n] ? V(X(run.done[n]) + 0.15, Y(n), 0.3) : null, () => `${run.done[n]}`, 'val')));
  return now => { g.userData.now = now; run.slices.forEach((s, i) => bars[i].set(X(s.t0), X(Math.min(now, s.t1)), Y(s.job), 0)); cur.position.set(X(now), y0 + rows.length * rh / 2 + 0.1, -0.3); };
}

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  const f1 = x => (Math.round(x * 10) / 10).toString();

  // ---------- opener: FIFO on the convoy, with turnaround and response ----------
  {
    const ox = ST.metrics, W = 14;
    const g = asm('p_fifo0', root, { title: "FIFO", sub: "primero en llegar, primero en salir: A, luego B, luego C" });
    const draw = gantt(g, labels, { x0: ox - W / 2, y0: 0.4, W, end: 120, jobs: M.CONVOY, run: M.FIFO, title: "FIFO", tick: 20 });
    const mg = asm('p_metric0', root, { title: "Tiempo de retorno", sub: "fin − llegada, promediado" });
    const pm = panel(mg, [ox, 4.3, -0.6], 9.2, 1.5, "Retorno");
    let now = 0;
    labels.push(live(() => pm.line(0, 0.44), () => M.CONVOY.map(j => `${j.name} ${Math.min(now, M.FIFO.done[j.name]) >= M.FIFO.done[j.name] ? M.FIFO.done[j.name] - j.arrive : '…'}`).join('   '), 'code'),
      live(() => pm.line(1, 0.44), () => now >= 120 ? `retorno promedio ${f1(M.FIFO_T)} ms` : "retorno promedio …", 'code'));
    ups.push(s => { const w = M.sweep(M.T(s, 'k_metrics'), M.RUN.k_metrics, 120); now = w.now; draw(now); });
  }

  // ---------- 3.1: FIFO and SJF, same jobs ----------
  {
    const ox = ST.sjf, W = 14;
    const g1 = asm('p_fifo1', root, { title: "FIFO", sub: `retorno promedio ${f1(M.FIFO_T)} ms` });
    const d1 = gantt(g1, labels, { x0: ox - W / 2, y0: 3.4, W, end: 120, jobs: M.CONVOY, run: M.FIFO, title: "FIFO", tick: 20 });
    const g2 = asm('p_sjf1', root, { title: "El trabajo más corto primero", sub: `retorno promedio ${f1(M.SJF_T)} ms` });
    const d2 = gantt(g2, labels, { x0: ox - W / 2, y0: 0.2, W, end: 120, jobs: M.CONVOY, run: M.SJF, title: "SJF", tick: 20 });
    let now = 0;
    labels.push(live(() => now >= 120 ? V(ox + W / 2 + 1.3, 4.4, 0) : null, () => `avg ${f1(M.FIFO_T)}`, "val en rojo"), live(() => now >= 120 ? V(ox + W / 2 + 1.3, 1.2, 0) : null, () => `avg ${f1(M.SJF_T)}`, 'val blue'));
    ups.push(s => { now = M.sweep(M.T(s, 'k_sjf'), M.RUN.k_sjf, 120).now; d1(now); d2(now); });
  }

  // ---------- 3.2: B and C arrive at 10: SJF waits, STCF preempts ----------
  {
    const ox = ST.stcf, W = 14;
    const g1 = asm('p_sjf2', root, { title: "SJF (sin expropiación)", sub: `retorno promedio ${f1(M.SJF_LATE_T)} ms` });
    const d1 = gantt(g1, labels, { x0: ox - W / 2, y0: 3.4, W, end: 120, jobs: M.LATE, run: M.SJF_LATE, title: "SJF", tick: 20 });
    const g2 = asm('p_stcf', root, { title: "Menor tiempo restante primero", sub: `expropia a A a los 10 ms: promedio ${f1(M.STCF_T)} ms` });
    const d2 = gantt(g2, labels, { x0: ox - W / 2, y0: 0.2, W, end: 120, jobs: M.LATE, run: M.STCF, title: "STCF", tick: 20 });
    const ag = asm('p_arrive', root, { title: "llegan B y C", sub: "a los 10 ms, mientras A se ejecuta" });
    const X10 = ox - W / 2 + 10 / 120 * W, arr = [rod(ag, { r: 0.04, pal: 'blue', tone: 'hi', name: "Llegada a los 10 ms" }), rod(ag, { r: 0.04, pal: 'blue', tone: 'hi', name: "Llegada a los 10 ms" })];
    setRod(arr[0], V(X10, 3.3, 0.3), V(X10, 5.6, 0.3)); setRod(arr[1], V(X10, 0.1, 0.3), V(X10, 2.4, 0.3));
    let now = 0;
    labels.push(mark("llegan B, C", V(X10 - 0.5, 6.0, 0.3), "vec blue"),
      live(() => now >= 120 ? V(ox + W / 2 + 1.3, 4.4, 0) : null, () => `avg ${f1(M.SJF_LATE_T)}`, "val en rojo"), live(() => now >= 120 ? V(ox + W / 2 + 1.3, 1.2, 0) : null, () => `avg ${f1(M.STCF_T)}`, 'val blue'));
    ups.push(s => { now = M.sweep(M.T(s, 'k_stcf'), M.RUN.k_stcf, 120).now; d1(now); d2(now); });
  }

  // ---------- 3.3: round robin against SJF on three equal jobs ----------
  {
    const ox = ST.rr, W = 14, end = 15;
    const g1 = asm('p_sjf3', root, { title: "SJF", sub: `respuesta ${f1(M.SJF_EQ_R)} ms, retorno ${f1(M.SJF_EQ_T)} ms` });
    const d1 = gantt(g1, labels, { x0: ox - W / 2, y0: 3.4, W, end, jobs: M.EQUAL, run: M.SJF_EQ, title: "SJF", tick: 5 });
    const g2 = asm('p_rr', root, { title: `Round robin, rebanadas de ${M.RR_Q} ms`, sub: `respuesta ${f1(M.RR_R)} ms, retorno ${f1(M.RR_T)} ms` });
    const d2 = gantt(g2, labels, { x0: ox - W / 2, y0: 0.2, W, end, jobs: M.EQUAL, run: M.RR, title: "RR", tick: 5 });
    let now = 0;
    labels.push(live(() => now >= end ? V(ox - 1.2, 5.75, 0) : null, () => `respuesta ${f1(M.SJF_EQ_R)} · retorno ${f1(M.SJF_EQ_T)}`, 'val'),
      live(() => now >= end ? V(ox - 1.2, 2.55, 0) : null, () => `respuesta ${f1(M.RR_R)} · retorno ${f1(M.RR_T)}`, "val en rojo"));
    ups.push(s => { now = M.sweep(M.T(s, 'k_rr'), M.RUN.k_rr, end).now; d1(now); d2(now); });
  }

  // ---------- 3.4: MLFQ: three levels; the long job sinks, the interactive one stays up; the boost ----------
  {
    const ox = ST.mlfq, lv = M.LEVELS.length, Y = i => 4.2 - i * 1.8;
    const qg = asm('p_queues', root, { title: "Tres niveles de prioridad", sub: M.LEVELS.map((l, i) => `Q${lv - 1 - i}: ${l.q} ms`).join(' · ') });
    M.LEVELS.forEach((l, i) => part(qg, box(9, 0.16, 1.8, 0.03), { pal: i === 0 ? 'base' : 'paper', tone: 'lo', name: `Nivel ${lv - 1 - i}: rebanadas de ${l.q} ms`, pos: [ox, Y(i), 0] }));
    const lg = asm('p_longjob', root, { title: "Un trabajo largo, limitado por la CPU", sub: "usa toda su asignación: baja" });
    const longJ = block(lg, "Trabajo limitado por la CPU", 'red', [1.0, 0.7, 0.8]);
    const ig = asm('p_interactive', root, { title: "Un trabajo interactivo", sub: "ráfagas cortas y luego espera: se queda arriba" });
    const inter = block(ig, "Trabajo interactivo", 'blue', [1.0, 0.7, 0.8]);
    const bg = asm('p_boost', root, { title: "El aumento de prioridad", sub: `cada ${M.BOOST} ms, todo regresa arriba` });
    const up = rod(bg, { r: 0.06, pal: 'ink', tone: 'hi', name: "Aumento de prioridad" });
    let st = M.mlfqAt(0);
    labels.push(...M.LEVELS.map((l, i) => mark(`Q${lv - 1 - i} · ${l.q} ms`, V(ox - 6.8, Y(i) + 0.2, 0.6), i === 0 ? 'board' : 'mark')),
      mark("prioridad alta", V(ox + 4.8, Y(0) + 1.0, 0), 'tick'), mark("prioridad baja", V(ox + 4.8, Y(lv - 1) - 0.6, 0), 'tick'),
      live(() => st.boost > 0.2 ? V(ox + 5.2, Y(1), 0) : null, () => "aumento: todos arriba", 'vec'),
      live(() => longJ.position.clone().add(V(-0.9, 0.8, 0)), () => 'CPU-bound', "vec red"), live(() => V(ox + 1.2, Y(0) + 1.9, 0), () => 'interactive', "vec blue"));
    ups.push(s => {
      st = M.mlfqAt(M.T(s, 'k_mlfq'));
      longJ.position.set(ox - 2.2 + (st.long === 0 ? 0 : 0.6 * st.long), Y(st.long) + 0.45, 0); scaleIn(longJ, st.fade);
      // the interactive job hops off its level (to wait for I/O) and back, staying at the top
      inter.position.set(ox + 1.8, Y(0) + 0.45 + 0.9 * Math.sin(Math.PI * Math.min(1, st.hop * 2)) * (st.hop < 0.5 ? 1 : 0), 0); scaleIn(inter, st.fade);
      setRod(up, V(ox + 3.8, Y(lv - 1) + 0.2, 0.4), V(ox + 3.8, Y(lv - 1) + 0.2 + (Y(0) - Y(lv - 1)) * st.boost, 0.4)); up.visible = st.boost > 0.02;
    });
  }

  // ---------- 3.5: lottery: 75 tickets for A, 25 for B ----------
  {
    const ox = ST.share, n = M.TOTAL, per = 25;
    const tg = asm('p_tickets', root, { title: "Los boletos", sub: `A tiene ${M.TICKETS.A}, B tiene ${M.TICKETS.B}` });
    const rows = Array.from({ length: n / per }, (_, r) => strip(tg, { x0: ox - 7.2, y: 3.4 - r * 0.62, z: 0, n: per, w: 0.5, h: 0.5, d: 0.3, gap: 0.1, names: i => `Boleto ${r * per + i}: ${M.winnerOf(r * per + i)}` }));
    const cell = k => [rows[Math.floor(k / per)], k % per];
    const wg = asm('p_tally', root, { title: "Los sorteos hasta ahora", sub: "cada rebanada de tiempo va al dueño de un boleto al azar" });
    const ba = bar(wg, "victorias de A", 'red', { h: 0.6, d: 0.5 }), bb = bar(wg, "victorias de B", 'blue', { h: 0.6, d: 0.5 });
    let st = M.shareAt(0);
    labels.push(mark(`A: ${M.TICKETS.A} boletos`, V(ox - 7.4, 4.3, 0), "vec red"), mark(`B: ${M.TICKETS.B} boletos`, V(ox + 7.9, 1.55, 0), "vec blue"),
      live(() => V(ox - 7.4, -0.4, 0.4), () => `sorteos ${st.n}: A ${st.a} (${st.n ? Math.round(st.a / st.n * 100) : 0}%), B ${st.n - st.a}`, 'val'),
      live(() => st.last >= 0 ? cell(st.last)[0].at(cell(st.last)[1]).clone().add(V(-0.2, 0.55, 0.2)) : null, () => '▼', 'vec'));
    ups.push(s => {
      st = M.shareAt(M.T(s, 'k_share'));
      for (let k = 0; k < n; k++) { const [r, i] = cell(k); r.set(i, k === st.last ? 'ink' : M.winnerOf(k) === 'A' ? 'paper' : 'blue'); }
      const W = 14 / M.DRAWS;
      ba.set(ox - 7.4, ox - 7.4 + st.a * W, 0.6, 0); bb.set(ox - 7.4 + st.a * W, ox - 7.4 + st.n * W, 0.6, 0);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
