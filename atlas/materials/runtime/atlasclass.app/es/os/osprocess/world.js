// The figure: one scene per idea, spread along +x. A process's memory is a column (its address space, low addresses
// at the bottom); processes are blocks; the kernel's records of them (PCBs) are board panels; a pipe is a row of
// slots in the kernel between two processes.
// Color code: red is what the page is about (the heap that grows, the running process, the child fork() makes, the
// bytes in the pipe); blue the second thing (the stack, a waiting process, the parent, values being restored).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, esc, arc, scaleIn, block, panel, listing, chip, strip, bar, rod, setRod, part, box, shadeMat } from '../os.js';
import * as M from './model.js';

export const ST = { space: 0, states: 40, ctx: 80, fork: 120, exec: 160, pipe: 200 };
const tmp = V();

// an address-space column at x, from y0, KB to height; returns setters for each segment
function column(g, x, y0, kb, name) {
  const H = kb => y0 + kb * 0.32;
  part(g, box(1.9, M.SPACE_KB * 0.32 + 0.1, 1.5, 0.03), { pal: 'base', tone: 'faint', name, pos: [x, H(M.SPACE_KB / 2), 0], mat: shadeMat('base', { opacity: 0.3 }) });
  const seg = (nm, pal) => bar(g, nm, pal, { h: 1, d: 1.4 });
  return { H, seg, set: (b, a, z, pal) => { const y = (H(a) + H(z)) / 2, h = Math.max(0.001, H(z) - H(a)); b.m.visible = h > 0.01; b.m.scale.set(1.7, h - 0.04, 1.3); b.m.position.set(x, y, 0); if (pal) b.m.material = shadeMat(pal); } };
}

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one process's address space; the heap and the stack grow toward each other ----------
  {
    const ox = ST.space, y0 = 0.1;
    const sg = asm('p_space', root, { title: "El espacio de direcciones", sub: `la memoria propia del proceso, de 0 a ${M.SPACE_KB} KB` });
    const c = column(sg, ox - 2.2, y0, M.SPACE_KB, "Espacio de direcciones");
    const [code, data] = [c.seg("Código: las instrucciones del programa", 'paper'), c.seg("Datos: variables globales", 'paper')];
    c.set(code, 0, 1); c.set(data, 1, 2);
    const hg = asm('p_heap', root, { title: "El heap", sub: "memoria de malloc(); crece hacia arriba" }), heap = c.seg("Heap", 'red');
    const kg = asm('p_stack', root, { title: "La chimenea", sub: "un marco por llamada; crece hacia abajo" }), stack = c.seg("Chimenea", 'blue');
    const rg = asm('p_regs', root, { title: "Los registros de la CPU", sub: "también parte del proceso: PC, SP y el resto" });
    chip(rg, V(ox + 3.8, 0, 0.4), 'CPU', { s: 1.2 });
    const pc = rod(rg, { r: 0.04, pal: 'ink', tone: 'hi', name: "PC: la siguiente instrucción" }), sp = rod(rg, { r: 0.04, pal: 'blue', tone: 'hi', name: "SP: la cima de la pila" });
    const fg = asm('p_files', root, { title: "Archivos abiertos", sub: "numerados 0, 1, 2 … (primero stdin, stdout, stderr)" });
    const pf = panel(fg, [ox + 3.8, 4.4, -1.4], 4.4, 1.9, "Archivos abiertos");
    let st = M.spaceAt(0);
    labels.push(...[0, 4, 8, 12, 16].map(k => mark(`${k} KB`, V(ox - 3.3, c.H(k), 0.7), 'tick')),
      mark('code', () => V(ox - 1.1, c.H(0.5), 0.8)), mark('data', () => V(ox - 1.1, c.H(1.5), 0.8)),
      live(() => V(ox - 1.1, c.H((2 + st.heap) / 2), 0.8), () => "heap ↑", "vec red"),
      live(() => V(ox - 1.1, c.H((st.stack + M.STACK_TOP) / 2), 0.8), () => "pila ↓", "vec blue"),
      live(() => V(ox - 1.1, c.H((st.heap + st.stack) / 2), 0.8), () => `libre: ${(st.stack - st.heap).toFixed(1)} KB`, 'mark'),
      mark('PC', V(ox + 1.2, c.H(0.6) + 0.5, 0.9), 'vec'), mark('SP', () => V(ox + 1.2, c.H(st.stack) + 0.4, 0.9), "vec blue"),
      ...["0  stdin  (teclado)", "1  stdout (terminal)", "2  stderr (terminal)"].map((l, i) => mark(esc(l), pf.line(i, 0.42), 'code')));
    ups.push(s => {
      st = M.spaceAt(M.T(s, 'k_space'));
      c.set(heap, 2, st.heap); c.set(stack, st.stack, M.STACK_TOP);
      const chipTop = V(ox + 3.8, 0.4, 0.4);
      setRod(pc, chipTop.clone().add(V(-0.6, 0, 0)), V(ox - 1.2, c.H(0.15 + 0.7 * st.pc), 0.4));
      setRod(sp, chipTop.clone().add(V(-0.3, 0.1, 0)), V(ox - 1.2, c.H(st.stack), 0.4));
    });
  }

  // ---------- the three states: one process's tour ----------
  {
    const ox = ST.states, P = { running: V(ox, 0, -2.6), ready: V(ox - 4.4, 0, 2.2), blocked: V(ox + 4.4, 0, 2.2) };
    const ng = asm('p_nodes', root, { title: "Los tres estados", sub: "en ejecución, listo, bloqueado" });
    const pads = Object.fromEntries(M.STATES.map(sn => [sn, part(ng, new THREE.CylinderGeometry(1.5, 1.5, 0.3, 48), { pal: 'paper', tone: 'mid', name: sn[0].toUpperCase() + sn.slice(1), pos: P[sn].clone().setY(0.15).toArray() })]));
    const eg = asm('p_edges', root, { title: "Las transiciones", sub: "planificado, expropiado, bloqueado por E/S, E/S terminada" });
    const link = (a, b, off, nm) => { const r = rod(eg, { r: 0.04, name: nm }); const d = V().subVectors(P[b], P[a]).normalize(), n = V(-d.z, 0, d.x).multiplyScalar(off); setRod(r, P[a].clone().add(d.clone().multiplyScalar(1.6)).add(n).setY(0.2), P[b].clone().sub(d.clone().multiplyScalar(1.6)).add(n).setY(0.2)); };
    link('ready', 'running', 0.35, "Planificado"); link('running', 'ready', 0.35, "Expropiado"); link('running', 'blocked', 0, "Bloqueado: espera E/S"); link('blocked', 'ready', 0, "E/S terminada");
    part(ng, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'ink', tone: 'mid', name: "CPU", pos: [ox, 0.5, -2.6] });
    const pg = asm('p_proc', root, { title: "Un proceso", sub: "uno a la vez en la CPU" });
    const p = block(pg, "El proceso", 'red', [0.9, 0.6, 0.7]);
    let st = M.statesAt(0);
    labels.push(...M.STATES.map(sn => mark(sn, P[sn].clone().add(V(-0.6, -0.2, 2.0)), 'board')),
      mark('scheduled', V(ox - 3.3, 0.3, -0.9), 'tick'), mark('preempted', V(ox - 1.2, 0.3, 0.9), 'tick'),
      mark("espera E/S", V(ox + 3.6, 0.3, -0.7), 'tick'), mark("E/S terminada", V(ox + 0.6, 0.3, 3.0), 'tick'),
      live(() => V(ox - 3.4, 3.2, 0), () => M.TOUR[st.k][2], "vec red"));
    ups.push(s => {
      st = M.statesAt(M.T(s, 'k_states'));
      const [a, b] = M.TOUR[st.k];
      p.position.copy(arc(tmp, P[a].clone().setY(0.6), P[b].clone().setY(0.6), st.move, a === b ? 0 : 1.2));
      p.material = shadeMat(st.at === M.STATES[0] ? 'red' : st.at === M.STATES[2] ? 'dark' : 'blue');
      M.STATES.forEach(sn => { pads[sn].material = shadeMat(sn === st.at ? 'base' : 'paper'); });
    });
  }

  // ---------- the PCB and a context switch: save A, load B ----------
  {
    const ox = ST.ctx, yR = 1.2;
    const cg = asm('p_cpuregs', root, { title: "Los registros de la CPU", sub: "le pertenecen al proceso que se esté ejecutando" });
    chip(cg, V(ox, 0, 1.8), 'CPU', { s: 1.4 });
    const regs = strip(cg, { x0: ox - 2.85, y: yR + 0.4, z: 1.8, n: M.REGS.length, w: 1.8, h: 0.5, d: 0.6, names: i => `Registro ${M.REGS[i]}` });
    const ag = asm('p_pcbA', root, { title: `PCB del proceso ${M.PCB_A.pid}`, sub: "el registro que el kernel lleva del proceso A" });
    const pa = panel(ag, [ox - 5.6, 3.0, -1.4], 5.0, 3.0, "PCB A");
    const bg = asm('p_pcbB', root, { title: `PCB del proceso ${M.PCB_B.pid}`, sub: "el registro que el kernel lleva del proceso B" });
    const pb = panel(bg, [ox + 5.6, 3.0, -1.4], 5.0, 3.0, "PCB B");
    const fly = M.REGS.map((r, i) => block(cg, `Registro ${r}`, 'red', [0.36, 0.26, 0.26]));
    let st = M.ctxAt(0);
    // half 0: A was running and B is next; half 1 the reverse
    const who = () => st.half === 0 ? [M.PCB_A, M.PCB_B, pa, pb] : [M.PCB_B, M.PCB_A, pb, pa];
    const run = () => (st.half === 0) === (st.load < 0.5) ? 'A' : 'B';
    const cpuVal = i => { const [o, n] = who(); return (st.load > 0.5 ? n : o).regs[i]; };
    // what a PCB shows: its saved registers, or "(in the CPU)" while its process is the one running
    const pcbVal = (P, i) => { const [o, n] = who(); const running = P === o ? st.save < 0.5 : st.load > 0.5; return running ? "(en la CPU)" : P.regs[i]; };
    labels.push(...M.REGS.map((r, i) => mark(r, regs.at(i).clone().add(V(-0.2, 0.55, 0.3)), 'tick')),
      ...M.REGS.map((r, i) => live(() => regs.at(i).clone().add(V(-0.8, -0.6, 0.5)), () => esc(cpuVal(i)), 'val')),
      ...[[M.PCB_A, pa, 'A'], [M.PCB_B, pb, 'B']].flatMap(([P, pn, nm]) => [
        live(() => pn.line(0, 0.42), () => esc(`${nm} · pid ${P.pid} · ${run() === nm ? 'running' : 'ready'}`), 'code'),
        ...M.REGS.map((r, i) => live(() => pn.line(i + 1.2, 0.42), () => esc(`${r.padEnd(4)} ${pcbVal(P, i)}`), 'code'))]),
      live(() => V(ox - 2.6, 5.4, 0), () => st.load > 0.5 ? `cargado: se ejecuta el proceso ${run()}` : st.save > 0.1 ? `guardando los registros del proceso ${run()}` : `proceso ${run()} en ejecución`, 'board'));
    ups.push(s => {
      st = M.ctxAt(M.T(s, 'k_ctx'));
      const [, , pOut, pIn] = who();
      fly.forEach((b, i) => {
        const R = regs.at(i).clone().add(V(0, 0.4, 0)), A = pOut.line(i + 1.2, 0.42).add(V(1.6, 0, 0.2)), B = pIn.line(i + 1.2, 0.42).add(V(1.6, 0, 0.2));
        if (st.load > 0.01) { b.position.copy(arc(tmp, B, R, st.load, 1.2)); b.material = shadeMat('blue'); b.visible = st.load < 0.99; }
        else { b.position.copy(arc(tmp, R, A, st.save, 1.2)); b.material = shadeMat('red'); b.visible = st.save > 0.01 && st.save < 0.99; }
      });
    });
  }

  // ---------- fork(): one process becomes two ----------
  {
    const ox = ST.fork;
    const cg = asm('p_forkcode', root, { title: "El programa", sub: "llama a fork() una vez; regresa dos veces" });
    const pc = panel(cg, [ox - 4.6, 4.2, -1.6], 7.6, 3.8, "Código del programa");
    const pg = asm('p_parent', root, { title: `El padre, PID ${M.PARENT}`, sub: `fork() devuelve ${M.CHILD}, el PID del hijo` });
    const parent = part(pg, box(1.5, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: `Proceso padre ${M.PARENT}`, pos: [ox + 1.6, 0.5, 0.6] });
    const kg = asm('p_child', root, { title: `El hijo, PID ${M.CHILD}`, sub: "una copia del padre; fork() devuelve 0" });
    const child = block(kg, `Proceso hijo ${M.CHILD}`, 'red', [1.5, 1.0, 1.2]);
    let st = M.forkAt(0);
    labels.push(...listing(M.FORK_CODE, pc.line(0), { lh: 0.42, now: () => st.copy < 0.05 ? 1 : st.child > 0.5 ? 4 : st.ret > 0.5 ? 6 : 1 }),
      mark(`padre · PID ${M.PARENT}`, V(ox + 0.6, -0.3, 1.8), "vec blue"),
      live(() => st.copy > 0.5 ? V(ox + 4.8, -0.3, 1.8) : null, () => `hijo · PID ${M.CHILD}`, "vec red"),
      live(() => st.ret > 0.5 ? V(ox + 0.6, 1.6, 0.6) : null, () => `pid = ${M.CHILD}  x = ${M.X0}`, 'val blue'),
      live(() => st.ret > 0.5 ? V(ox + 4.8, 1.6, 0.6) : null, () => `pid = 0  x = ${st.child > 0.5 ? M.X0 + 1 : M.X0}`, "val en rojo"),
      live(() => st.child > 0.5 ? V(ox - 0.6, 3.4, 0) : null, () => esc(`hijo: x = ${M.X0 + 1}   padre: el hijo es ${M.CHILD}`), 'code'));
    ups.push(s => {
      st = M.forkAt(M.T(s, 'k_fork'));
      child.position.copy(arc(tmp, V(ox + 1.6, 0.5, 0.6), V(ox + 5.8, 0.5, 0.6), st.copy, 1.2)); scaleIn(child, Math.min(1, st.copy * 3) * st.fade);
    });
  }

  // ---------- exec() and wait(): a shell runs ls ----------
  {
    const ox = ST.exec;
    const cg = asm('p_shell', root, { title: "El shell", sub: "fork, exec, wait: una vez por comando" });
    const pc = panel(cg, [ox - 5.0, 4.2, -1.6], 7.4, 3.4, "Ciclo del shell");
    const shell = part(cg, box(1.5, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "El shell (padre)", pos: [ox + 0.6, 0.5, 0.6] });
    const kg = asm('p_lschild', root, { title: "El niño", sub: "una copia del shell, y luego ls tras exec" });
    const child = block(kg, "Proceso hijo", 'red', [1.5, 1.0, 1.2]);
    const zg = asm('p_zombie', root, { title: "Un zombi", sub: "terminó; su estado de salida espera a ser recogido" });
    const ghost = part(zg, box(1.5, 1.0, 1.2, 0.05), { pal: 'dark', tone: 'lo', name: "Zombi: solo el estado de salida", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ox + 5.2, 0.5, 0.6] }); ghost.userData.home = null;
    let st = M.execAt(0);
    labels.push(...listing(M.SHELL, pc.line(0), { lh: 0.42, now: () => [2, 4, 5, 5, 5][st.k] }),
      live(() => V(ox - 2.6, -0.6, 2.4), () => M.EXEC_STEPS[st.k], "vec red"),
      mark('shell', V(ox + 0.2, -0.3, 1.8), "vec blue"),
      live(() => st.k >= 1 && st.k < 4 ? V(ox + 4.6, 1.5, 0.6) : null, () => st.k >= 3 ? "exit(0): zombi" : st.w > 0.5 || st.k > 1 ? "ahora en ejecución: ls" : "una copia del shell", "val en rojo"),
      live(() => st.k === 4 ? V(ox + 0.2, 1.5, 0.6) : null, () => "status = 0: recogido", 'val blue'));
    ups.push(s => {
      st = M.execAt(M.T(s, 'k_exec'));
      const out = st.k === 0 ? st.w : 1;
      child.position.copy(arc(tmp, V(ox + 0.6, 0.5, 0.6), V(ox + 5.2, 0.5, 0.6), out, 1.2));
      const alive = st.k < 3 || (st.k === 3 && st.w < 0.3);
      scaleIn(child, alive ? Math.min(1, out * 3) * st.fade : 0);
      child.material = shadeMat(st.k >= 1 && (st.k > 1 || st.w > 0.5) ? 'red' : 'blue');
      ghost.visible = !alive && st.k <= 3;
      shell.position.y = 0.5 + (st.k === 2 || st.k === 3 ? 0 : 0);
    });
  }

  // ---------- pipes: ls | wc -l ----------
  {
    const ox = ST.pipe;
    const wg = asm('p_writer', root, { title: "ls", sub: "escribe su salida en la tubería" });
    part(wg, box(1.6, 1.0, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "ls (escritor)", pos: [ox - 6.4, 0.5, 0], ex: [-1, 0, 0] });
    const rg = asm('p_reader', root, { title: "wc -l", sub: "lee la tubería, cuenta líneas" });
    part(rg, box(1.6, 1.0, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "wc -l (lector)", pos: [ox + 6.4, 0.5, 0], ex: [1, 0, 0] });
    const pg = asm('p_pipebuf', root, { title: "La tubería", sub: `un búfer en el kernel (${M.PIPE_BYTES.toLocaleString('en-US')} bytes en Linux)` });
    part(pg, box(M.SLOTS * 1.0 + 0.6, 0.12, 1.4, 0.03), { pal: 'dark', tone: 'lo', name: "Memoria del kernel", pos: [ox, 0.06, 0] });
    const slots = strip(pg, { x0: ox - (M.SLOTS - 1) * 0.5, y: 0.45, z: 0, n: M.SLOTS, w: 0.92, h: 0.6, d: 1.0, gap: 0.08, names: () => "Búfer de la tubería" });
    let st = M.pipeAt(0);
    labels.push(mark('ls', V(ox - 6.8, -0.3, 1.4), 'vec'), mark("wc -l", V(ox + 6.0, -0.3, 1.4), 'vec'),
      mark("$ ls | wc -l", V(ox - 2.0, 3.4, 0), 'code'), mark("la tubería (kernel)", V(ox - 1.6, -0.4, 1.4), 'mark'),
      live(() => st.full ? V(ox - 7.6, 1.8, 0) : null, () => "tubería llena: ls se bloquea", "vec red"),
      live(() => st.empty ? V(ox + 5.0, 1.8, 0) : null, () => "tubería vacía: wc se bloquea", "vec blue"));
    ups.push(s => {
      st = M.pipeAt(M.T(s, 'k_pipe'));
      // bytes leave from the reader's end, so the filled slots sit at the reader's side
      for (let i = 0; i < M.SLOTS; i++) slots.set(M.SLOTS - 1 - i, i < Math.round(st.fill) ? 'red' : null);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
