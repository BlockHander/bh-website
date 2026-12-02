// The figure: one scene per idea, spread along +x. Threads are blocks on lanes; shared data is a cell they both
// reach; a lock is a gate in front of the critical section; a buffer is a row of slots; a semaphore is a row of
// tokens (its count). Deadlock is two threads and two locks with holds and wants as rods.
// Color code: red is thread 1 or A (and the lost update, the spinning, the deadlock cycle); blue thread 2 or B (and
// the waiting that is correct: a thread asleep on a condition, a fixed order). Every moving thing runs on its scene's
// loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, esc, arc, scaleIn, block, panel, listing, strip, bar, rod, setRod, part, box, cyl, shadeMat, chip } from '../os.js';
import * as M from './model.js';

export const ST = { threads: 0, race: 40, lock: 80, cv: 120, sem: 160, dead: 200 };
const tmp = V();

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one address space, two threads ----------
  {
    const ox = ST.threads, H = k => 0.1 + k * 0.32, x = ox - 1.6;
    const sg = asm('p_shared', root, { title: "Compartido por todos los hilos", sub: M.SHARED.join(', ') });
    part(sg, box(2.0, 16 * 0.32 + 0.1, 1.5, 0.03), { pal: 'base', tone: 'faint', name: "Espacio de direcciones", pos: [x, H(8), 0], mat: shadeMat('base', { opacity: 0.3 }) });
    [['code', 0, 1, 'paper'], ['data', 1, 2, 'paper'], ['heap', 2, 4, 'paper']].forEach(([nm, a, b, p]) => part(sg, box(1.8, (b - a) * 0.32 - 0.04, 1.3, 0.02), { pal: p, tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [x, (H(a) + H(b)) / 2, 0] }));
    const og = asm('p_stacks', root, { title: "Una pila por hilo", sub: "las llamadas y locales propios de cada hilo" });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'red', tone: 'mid', name: "Pila del hilo 1", pos: [x, (H(14) + H(16)) / 2, 0] });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'blue', tone: 'mid', name: "Pila del hilo 2", pos: [x, (H(10) + H(12)) / 2, 0] });
    const tg = asm('p_twopcs', root, { title: "Dos hilos", sub: "cada uno con sus propios registros y su propio contador de programa" });
    chip(tg, V(ox + 3.6, 0, -1.4), "Núcleo 1", { s: 1.0 }); chip(tg, V(ox + 3.6, 0, 1.6), "Núcleo 2", { s: 1.0 });
    const p1 = rod(tg, { r: 0.045, pal: 'red', tone: 'hi', name: "PC del hilo 1" }), p2 = rod(tg, { r: 0.045, pal: 'blue', tone: 'hi', name: "PC del hilo 2" });
    const s1 = rod(tg, { r: 0.03, pal: 'red', tone: 'mid', name: "SP del hilo 1" }), s2 = rod(tg, { r: 0.03, pal: 'blue', tone: 'mid', name: "SP del hilo 2" });
    labels.push(mark('code', V(x + 1.2, H(0.5), 0.8)), mark('data', V(x + 1.2, H(1.5), 0.8)), mark('heap', V(x + 1.2, H(3), 0.8)),
      mark("pila 1", V(x + 1.2, H(15), 0.8), "vec red"), mark("pila 2", V(x + 1.2, H(11), 0.8), "vec blue"),
      mark("hilo 1", V(ox + 4.6, 0.6, -1.4), "vec red"), mark("hilo 2", V(ox + 4.6, 0.6, 1.6), "vec blue"));
    ups.push(s => {
      const st = M.threadsAt(M.T(s, 'k_threads'));
      setRod(p1, V(ox + 3.0, 0.4, -1.4), V(x + 0.9, H(0.1 + 0.8 * st.pc1), -0.4)); setRod(p2, V(ox + 3.0, 0.4, 1.6), V(x + 0.9, H(0.1 + 0.8 * st.pc2), 0.4));
      setRod(s1, V(ox + 3.2, 0.5, -1.2), V(x + 0.9, H(14.4), -0.2)); setRod(s2, V(ox + 3.2, 0.5, 1.4), V(x + 0.9, H(10.4), 0.2));
    });
  }

  // ---------- 5.1 the race: counter++ interleaved ----------
  {
    const ox = ST.race, yA = 3.0, yB = 0.4;
    const ag = asm('p_t1', root, { title: "Hilo 1", sub: "counter = counter + 1" });
    const p1 = panel(ag, [ox - 5.2, yA + 0.6, 0], 5.6, 1.9, "Hilo 1");
    const bg = asm('p_t2', root, { title: "Hilo 2", sub: "counter = counter + 1" });
    const p2 = panel(bg, [ox - 5.2, yB + 0.6, 0], 5.6, 1.9, "Hilo 2");
    const cg = asm('p_counter', root, { title: "El contador compartido", sub: `empieza en ${M.START}; dos incrementos deberían dar ${M.WANT}` });
    const cell = part(cg, box(2.0, 1.2, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "counter (en memoria)", pos: [ox + 4.6, 1.8, 0] });
    const tok = block(cg, "Un valor en tránsito", 'red', [0.5, 0.36, 0.36]);
    let st = M.raceAt(0);
    const cur = () => M.STEPS[st.k - 1];
    const now = th => (st.k > 0 && cur().th === th ? cur().ins : -1);
    labels.push(...listing(M.ASM, p1.line(0, 0.5), { lh: 0.5, now: () => now(1) }), ...listing(M.ASM, p2.line(0, 0.5), { lh: 0.5, now: () => now(2) }),
      mark("hilo 1", V(ox - 8.6, yA + 1.9, 0), "vec red"), mark("hilo 2", V(ox - 8.6, yB + 1.9, 0), "vec blue"),
      live(() => V(ox - 1.7, yA + 0.8, 0.2), () => `eax = ${st.k && cur().eax1 !== null ? cur().eax1 : '—'}`, "val en rojo"),
      live(() => V(ox - 1.7, yB + 0.8, 0.2), () => `eax = ${st.k && cur().eax2 !== null ? cur().eax2 : '—'}`, 'val blue'),
      live(() => V(ox + 4.1, 1.8, 0.8), () => `${st.k ? cur().mem : M.START}`, 'val'), mark('counter', V(ox + 3.9, 0.9, 1.0), 'mark'),
      live(() => st.k === M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `${M.FINAL}, no ${M.WANT}: se perdió una actualización`, "vec red"),
      live(() => st.k > 0 && st.k < M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `paso ${st.k}: hilo ${cur().th}`, 'mark'));
    ups.push(s => {
      st = M.raceAt(M.T(s, 'k_race'));
      const c = st.k ? cur() : null; const y = c && c.th === 1 ? yA + 0.8 : yB + 0.8;
      tok.visible = !!c && c.ins !== 1 && st.fade > 0.05;
      if (c) { tok.position.set(c.ins === 0 ? ox + 1.2 : ox + 3.2, c.ins === 0 ? y : 1.8, 0.6); tok.material = shadeMat(c.th === 1 ? 'red' : 'blue'); }
      cell.material = shadeMat(st.k === M.ORDER.length ? 'red' : 'paper');
    });
  }

  // ---------- 5.2 a spin lock: A holds, B spins, A unlocks, B enters ----------
  {
    const ox = ST.lock;
    const kg = asm('p_csec', root, { title: "La sección crítica", sub: "código que toca datos compartidos: un hilo a la vez" });
    part(kg, box(3.2, 0.16, 2.4, 0.03), { pal: 'base', tone: 'lo', name: "Sección crítica", pos: [ox + 1.4, 0.08, 0] });
    const lg = asm('p_lockflag', root, { title: "El candado", sub: "una bandera: 0 libre, 1 tomado; se pone con un test-and-set atómico" });
    const gate = part(lg, box(0.25, 1.8, 2.4, 0.03), { pal: 'ink', tone: 'mid', name: "El candado" }); gate.userData.home = null;
    const cg = asm('p_tascode', root, { title: "Test-and-set", sub: "el intercambio atómico del hardware" });
    const pc = panel(cg, [ox - 5.6, 4.6, -1.6], 7.2, 4.4, "Código del candado de espera activa");
    const a = block(kg, "Hilo A", 'red', [0.8, 0.7, 0.8]), b = block(kg, "Hilo B", 'blue', [0.8, 0.7, 0.8]);
    let st = M.lockAt(0);
    labels.push(...listing(M.TAS, pc.line(0, 0.4), { lh: 0.4, now: () => (st.bSpin > 0.5 ? 6 : -1) }),
      live(() => V(ox - 0.6, 2.4, 0), () => `flag = ${M.holder(st) ? 1 : 0}`, 'val'),
      live(() => st.bSpin > 0.5 ? V(ox - 3.2, 1.4, 1.4) : null, () => "B gira: gastando CPU", "vec red"),
      live(() => M.holder(st) ? V(ox + 0.6, 1.4, 1.4) : null, () => `${M.holder(st)} tiene el candado`, 'mark'));
    ups.push(s => {
      st = M.lockAt(M.T(s, 'k_lock'));
      gate.position.set(ox - 0.3, 0.9 + (M.holder(st) ? 0 : 1.6), 0); gate.material = shadeMat(M.holder(st) ? 'ink' : 'base');
      const wait = V(ox - 2.4, 0.4, 0), inside = V(ox + 1.4, 0.4, 0), away = side => V(ox - 4.2, 0.4, side);
      a.position.copy(st.aIn > 0 ? tmp.lerpVectors(away(-0.8), inside, st.aIn) : away(-0.8));
      if (st.bIn > 0) b.position.copy(tmp.lerpVectors(wait, inside, st.bIn)); else b.position.copy(tmp.lerpVectors(away(0.8), wait, st.bSpin)).add(V(0, 0.12 * Math.abs(Math.sin(st.spin * Math.PI * 2)) * st.bSpin, 0));
      a.visible = st.aIn > 0.01 || st.bIn < 0.01; b.visible = true;
    });
  }

  // ---------- 5.3 a bounded buffer with condition variables ----------
  {
    const ox = ST.cv;
    const bg = asm('p_buffer', root, { title: "El búfer acotado", sub: `${M.SLOTS} ranuras, compartidas por el productor y el consumidor` });
    const sl = strip(bg, { x0: ox - 1.65, y: 0.4, z: 0, n: M.SLOTS, w: 1.0, h: 0.7, d: 1.0, gap: 0.1, names: () => "Ranura del búfer" });
    const pg = asm('p_producer', root, { title: "El productor", sub: "put(): espera en notFull mientras el búfer está lleno" });
    const pr = part(pg, box(1.4, 1.0, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "Productor", pos: [ox - 5.0, 0.5, 0] });
    const cg = asm('p_consumer', root, { title: "El consumidor", sub: "get(): espera en notEmpty mientras está vacío" });
    const co = part(cg, box(1.4, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "Consumidor", pos: [ox + 5.0, 0.5, 0] });
    const kg = asm('p_putcode', root, { title: 'put()', sub: "lock, espera mientras esté lleno, agrega, signal, unlock" });
    const pc = panel(kg, [ox - 1.0, 4.4, -1.6], 6.8, 3.6, 'put()');
    let st = M.cvAt(0);
    labels.push(...listing(M.PC_CODE, pc.line(0, 0.42), { lh: 0.42, now: () => (st.full ? 3 : -1) }),
      mark('producer', V(ox - 5.6, -0.3, 1.4), "vec red"), mark('consumer', V(ox + 4.4, -0.3, 1.4), "vec blue"),
      live(() => st.full ? V(ox - 6.4, 1.6, 0) : null, () => "lleno: dormido en notFull", "vec red"),
      live(() => st.empty ? V(ox + 3.6, 1.6, 0) : null, () => "vacío: dormido en notEmpty", "vec blue"),
      live(() => V(ox - 1.0, -0.4, 1.4), () => `count = ${Math.round(st.n)}`, 'val'));
    ups.push(s => {
      st = M.cvAt(M.T(s, 'k_cv'));
      for (let i = 0; i < M.SLOTS; i++) sl.set(i, i < Math.round(st.n) ? 'red' : null);
      pr.position.y = st.full ? 0.5 : 0.5 + 0.15 * Math.abs(Math.sin(st.flow * Math.PI)); co.position.y = st.empty ? 0.5 : 0.5 + 0.15 * Math.abs(Math.sin(st.flow * Math.PI + 1));
      pr.material = shadeMat(st.full ? 'dark' : 'red'); co.material = shadeMat(st.empty ? 'dark' : 'blue');
    });
  }

  // ---------- 5.4 a semaphore of 3 and five threads ----------
  {
    const ox = ST.sem, W = 14, end = Math.max(...M.SEMT.start) + M.HOLD, X = b => ox - W / 2 + b / end * W;
    const sg = asm('p_semval', root, { title: "El semáforo", sub: `empieza en ${M.SEM0}: tres conexiones libres` });
    const toks = Array.from({ length: M.SEM0 }, (_, i) => part(sg, cyl(0.38, 0.3, 32), { pal: 'blue', tone: 'mid', name: "Una conexión libre", pos: [ox - 7.4 + i * 1.0, 5.4, 0] }));
    const tg = asm('p_workers', root, { title: `${M.WORKERS} hilos`, sub: "cada uno llama a sem_wait, usa una conexión y luego sem_post" });
    const rows = Array.from({ length: M.WORKERS }, (_, i) => ({ wait: bar(tg, `Hilo ${i + 1} esperando`, 'red', { h: 0.42, d: 0.4 }), hold: bar(tg, `Hilo ${i + 1} con una conexión`, 'blue', { h: 0.42, d: 0.4 }) }));
    part(tg, box(W + 1.2, M.WORKERS * 0.7 + 0.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "Línea de tiempo", pos: [ox, 0.2 + M.WORKERS * 0.35, -0.5] });
    let st = M.semAt(0);
    const Y = i => 0.5 + (M.WORKERS - 1 - i) * 0.7;
    labels.push(...rows.map((_, i) => mark(`thread ${i + 1}`, V(X(0) - 1.6, Y(i), 0), 'tick')),
      ...Array.from({ length: end + 1 }, (_, b) => mark(`${b}`, V(X(b), -0.2, 0), 'tick')),
      live(() => V(ox - 7.6, 6.4, 0), () => `semáforo = ${M.semValue(st.beat)}`, 'val blue'),
      live(() => { const w = M.SEMT.start.findIndex((b, i) => st.beat >= i && st.beat < b); return w >= 0 ? V(X(st.beat) + 0.3, Y(w), 0.3) : null; }, () => "bloqueado en sem_wait", "vec red"));
    ups.push(s => {
      st = M.semAt(M.T(s, 'k_sem'));
      rows.forEach((r, i) => { const b0 = i, b1 = M.SEMT.start[i]; r.wait.set(X(b0), X(Math.min(st.beat, b1)), Y(i), 0); r.hold.set(X(b1), X(Math.min(st.beat, b1 + M.HOLD)), Y(i), 0); });
      const v = M.semValue(st.beat); toks.forEach((tk, i) => { tk.visible = i < v; });
    });
  }

  // ---------- 5.5 deadlock: opposite orders make a cycle; one order fixes it ----------
  {
    const ox = ST.dead, L1 = V(ox - 2.4, 0.6, -2.2), L2 = V(ox + 2.4, 0.6, -2.2), T1 = V(ox - 2.4, 0.6, 2.2), T2 = V(ox + 2.4, 0.6, 2.2);
    const lg = asm('p_locks', root, { title: "Dos candados", sub: "L1 y L2" });
    [L1, L2].forEach((p, i) => part(lg, cyl(0.7, 1.2, 6), { pal: 'paper', tone: 'mid', name: `Candado L${i + 1}`, pos: p.toArray() }));
    const tg = asm('p_dthreads', root, { title: "Dos hilos", sub: "cada uno necesita ambos candados" });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "Hilo 1", pos: T1.toArray() });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "Hilo 2", pos: T2.toArray() });
    const cg = asm('p_cycle', root, { title: "Retiene y espera", sub: "línea continua: retiene; rojo: espera a" });
    const h1 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "Retiene" }), h2 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "Retiene" });
    const w1 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "Espera a" }), w2 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "Espera a" });
    let st = M.deadAt(0);
    labels.push(mark('L1', L1.clone().add(V(-0.3, 1.2, 0)), 'vec'), mark('L2', L2.clone().add(V(-0.3, 1.2, 0)), 'vec'),
      mark("hilo 1", T1.clone().add(V(-0.7, -0.9, 1.0)), "vec red"), mark("hilo 2", T2.clone().add(V(-0.7, -0.9, 1.0)), "vec blue"),
      live(() => V(ox - 7.6, 3.4, 0), () => (st.half ? "ambos toman primero L1" : "el hilo 2 toma primero L2"), 'board'),
      live(() => (st.half === 0 && st.second > 0.9 ? V(ox - 1.4, 3.6, 0) : null), () => "un ciclo: interbloqueo", "vec red"),
      live(() => (st.half === 1 && st.done > 0.5 ? V(ox - 2.6, 3.6, 0) : null), () => "sin ciclo: el hilo 1 termina y luego el 2", "vec blue"));
    const off = (a, b, d) => { const n = V().subVectors(b, a).normalize(); return [a.clone().addScaledVector(n, d), b.clone().addScaledVector(n, -d)]; };
    const link = (r, a, b, u) => { const [p, q] = off(a, b, 0.9); setRod(r, p, tmp.lerpVectors(p, q, u)); r.visible = u > 0.02; };
    ups.push(s => {
      st = M.deadAt(M.T(s, 'k_dead'));
      if (st.half === 0) { link(h1, T1, L1, st.first); link(h2, T2, L2, st.first); link(w1, T1, L2, st.second); link(w2, T2, L1, st.second); }
      else { link(h1, T1, L1, st.first); link(w2, T2, L1, st.first); link(h2, T1, L2, st.second * (1 - st.done)); link(w1, T2, L1, 0); if (st.done > 0.5) { link(h1, T2, L1, st.done); link(w2, T2, L1, 0); } }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
