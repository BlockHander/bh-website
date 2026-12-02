// The figure: one scene per idea, spread along +x. Memory is a column of cells or frames standing on the table
// (physical memory tall, a process's virtual space short); an address is a block that travels through the
// translation; a page table is a strip of entries; the bits of an address are a row of small cells.
// Color code: red is the address being translated and what it reaches (the access, the miss, the fault, the page
// evicted); blue the translation's own machinery and its successes (base and bounds, the page table, TLB hits, the
// page brought in). Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, esc, arc, scaleIn, block, panel, strip, bar, rod, setRod, part, box, shadeMat, disk } from '../os.js';
import * as M from './model.js';

export const ST = { bounds: 0, paging: 40, size: 80, tlb: 120, fault: 160, replace: 200 };
const tmp = V();

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: base and bounds ----------
  {
    const ox = ST.bounds, kb = 0.09, phx = ox + 4.2, vx = ox - 5.2;
    const vg = asm('p_vspace', root, { title: "El espacio de direcciones del proceso", sub: `de 0 a ${M.BOUNDS / M.KB} KB: lo que ve el programa` });
    part(vg, box(1.8, M.BOUNDS / M.KB * kb, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "Espacio de direcciones virtual", pos: [vx, M.BOUNDS / M.KB * kb / 2, 0] });
    const pg = asm('p_phys', root, { title: "Memoria física", sub: `${M.PHYS_KB} KB` });
    part(pg, box(1.8, M.PHYS_KB * kb, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "Memoria física", pos: [phx, M.PHYS_KB * kb / 2, 0], mat: shadeMat('base', { opacity: 0.5 }) });
    part(pg, box(1.9, M.BOUNDS / M.KB * kb, 1.3, 0.03), { pal: 'blue', tone: 'mid', name: "El proceso, colocado en la base", pos: [phx, (M.BASE + M.BOUNDS / 2) / M.KB * kb, 0], mat: shadeMat('blue', { opacity: 0.55 }) });
    const rg = asm('p_mmu', root, { title: "Registros de base y límite", sub: "el hardware los comprueba y suma en cada acceso" });
    const pr = panel(rg, [ox - 0.4, 4.0, -0.6], 4.4, 1.6, "Registros de la MMU");
    const tok = block(vg, "La dirección", 'red', [0.5, 0.36, 0.36]);
    let st = M.boundsAt(0);
    const vy = va => va / M.KB * kb, py = a => a / M.KB * kb;
    labels.push(mark(`base   ${M.BASE.toLocaleString('en-US')}`, pr.line(0, 0.5), 'code'), mark(`bounds ${M.BOUNDS.toLocaleString('en-US')}`, pr.line(1, 0.5), 'code'),
      ...[0, 16, 32, 48, 64].map(k => mark(`${k} KB`, V(phx + 1.9, py(k * M.KB), 0), 'tick')), ...[0, 16].map(k => mark(`${k} KB`, V(vx - 1.0, vy(k * M.KB), 0), 'tick')),
      mark('virtual', V(vx - 0.6, -0.4, 1.0), 'mark'), mark('physical', V(phx - 0.6, -0.4, 1.0), 'mark'),
      live(() => V(ox - 3.0, 0.2, 2.2), () => st.half === 0 ? `va ${M.GOOD_VA} < ${M.BOUNDS}: pa = ${M.GOOD_VA} + ${M.BASE} = ${M.GOOD.pa}` : `va ${M.BAD_VA} ≥ ${M.BOUNDS}: fallo`, 'val'),
      live(() => st.half === 1 && st.add > 0.5 ? V(ox - 1.4, 2.4, 1.4) : null, () => "✕ fuera de los límites: se llama al kernel", "vec red"));
    ups.push(s => {
      st = M.boundsAt(M.T(s, 'k_bounds'));
      const va = st.half === 0 ? M.GOOD_VA : M.BAD_VA;
      const A = V(vx + 1.1, Math.min(vy(va), vy(M.BOUNDS) + 0.4), 0.8), Mid = V(ox - 0.4, 2.6, 0.8), B = V(phx - 1.1, py(M.GOOD.pa), 0.8);
      if (st.add > 0) tok.position.copy(st.half === 0 ? arc(tmp, Mid, B, st.add, 0.6) : Mid.clone().add(V(0, -0.3 * st.add, 0))); else tok.position.copy(arc(tmp, A, Mid, st.go, 0.6));
      tok.material = shadeMat(st.half === 1 && st.add > 0.3 ? 'red' : st.add > 0.5 ? 'blue' : 'red'); scaleIn(tok, st.fade);
    });
  }

  // ---------- 4.1 paging: va 21 → VPN 1, offset 5 → PFN 7 → pa 117 ----------
  {
    const ox = ST.paging, { vpn, off } = M.split(M.VA), pfn = M.PTABLE[vpn];
    const bg = asm('p_vabits', root, { title: "La dirección virtual", sub: `${M.VA_BITS} bits: ${M.VPN_BITS} para la página, ${M.OFF_BITS} para el desplazamiento` });
    const vb = strip(bg, { x0: ox - 7.4, y: 4.6, z: 0, n: M.VA_BITS, w: 0.6, h: 0.6, d: 0.4, names: i => (i < M.VPN_BITS ? "Bit de VPN" : "Bit de desplazamiento") });
    const tg = asm('p_ptable', root, { title: "La tabla de páginas", sub: "una entrada por página virtual: su marco físico" });
    const pt = strip(tg, { x0: ox - 1.0, y: 0.6, z: 0, n: M.PTABLE.length, w: 1.2, h: 0.6, d: 0.9, dir: 'y', names: i => `VPN ${i} → PFN ${M.PTABLE[i]}` });
    const fg = asm('p_frames', root, { title: "Memoria física", sub: `${M.FRAMES} marcos de ${M.PAGE_B} bytes` });
    const fr = strip(fg, { x0: ox + 4.0, y: 0.5, z: 0, n: M.FRAMES, w: 1.6, h: 0.5, d: 0.9, gap: 0.06, dir: 'y', names: i => `Cuadro ${i}` });
    const tok = block(bg, `Página virtual ${vpn}`, 'red', [0.5, 0.36, 0.36]);
    let st = M.pagingAt(0);
    const B = M.bits(M.VA, M.VA_BITS);
    labels.push(...[...B].map((b, i) => mark(b, vb.at(i).clone().add(V(-0.08, 0, 0.3)), 'val')),
      live(() => st.split > 0.5 ? V(ox - 7.2, 5.5, 0) : null, () => `VPN ${vpn}`, "vec red"), live(() => st.split > 0.5 ? V(ox - 6.0, 5.5, 0) : null, () => `offset ${off}`, "vec blue"),
      mark(`va = ${M.VA}`, V(ox - 7.6, 3.6, 0), 'val'),
      ...M.PTABLE.map((p, i) => mark(`${i} → ${p}`, pt.at(i).clone().add(V(-0.45, 0, 0.6)), 'code')),
      ...Array.from({ length: M.FRAMES }, (_, i) => mark(`${i}`, fr.at(i).clone().add(V(-1.25, 0, 0.3)), 'tick')),
      mark("tabla de páginas", V(ox - 1.6, -0.3, 1.2), 'mark'), mark('frames', V(ox + 3.6, -0.3, 1.2), 'mark'),
      live(() => st.out > 0.5 ? fr.at(pfn).clone().add(V(1.0, 0, 0.3)) : null, () => `pa = ${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`, "val en rojo"));
    ups.push(s => {
      st = M.pagingAt(M.T(s, 'k_paging'));
      for (let i = 0; i < M.VA_BITS; i++) vb.set(i, st.split > 0.5 ? (i < M.VPN_BITS ? 'red' : 'blue') : 'paper');
      for (let i = 0; i < M.PTABLE.length; i++) pt.set(i, i === vpn && st.look > 0.5 ? 'red' : 'paper');
      for (let i = 0; i < M.FRAMES; i++) fr.set(i, i === pfn && st.out > 0.5 ? 'red' : M.PTABLE.includes(i) ? 'base' : 'paper');
      const A = vb.at(0).clone().add(V(0.3, -0.6, 0.5)), Bp = pt.at(vpn).clone().add(V(-0.9, 0, 0.5)), C = fr.at(pfn).clone().add(V(-1.0, 0, 0.5));
      tok.position.copy(st.out > 0 ? arc(tmp, Bp, C, st.out, 0.6) : arc(tmp, A, Bp, st.look, 0.6)); scaleIn(tok, st.fade * (st.split > 0.5 ? 1 : 0));
    });
  }

  // ---------- 4.2 a linear page table against two levels ----------
  {
    const ox = ST.size, H = 5.2;
    const lg = asm('p_linear', root, { title: "Una tabla de páginas lineal", sub: `${M.ENTRIES.toLocaleString('en-US')} entradas × ${M.PTE} B = ${M.LINEAR / M.KB / M.KB} MB, casi todo sin usar` });
    const lin = bar(lg, "Tabla de páginas lineal", 'red', { h: 1, d: 1.4 });
    const used = [0.04, 0.45, 0.96].map(y => part(lg, box(2.0, 0.12, 1.5, 0.02), { pal: 'blue', tone: 'mid', name: "Entradas en uso", pos: [ox - 4, y * H, 0] }));
    const tg = asm('p_twolevel', root, { title: "Una tabla de páginas de dos niveles", sub: `un directorio de ${M.PAGE4K / M.KB} KB y una tabla de ${M.PAGE4K / M.KB} KB por cada región en uso` });
    const dir = part(tg, box(2.0, H / 256 * 4 + 0.25, 1.4, 0.03), { pal: 'blue', tone: 'mid', name: "Directorio de páginas: 1024 entradas", pos: [ox + 2.2, 2.6, 0] }); dir.userData.home = null;
    const tabs = Array.from({ length: M.USED_REGIONS }, (_, i) => { const m = part(tg, box(1.6, 0.36, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: `Tabla de páginas de la región ${i + 1}` }); m.userData.home = null; return m; });
    const links = tabs.map(() => rod(tg, { r: 0.03, pal: 'ink', tone: 'mid', name: "Entrada del directorio → tabla" }));
    let st = M.sizeAt(0);
    labels.push(live(() => V(ox - 5.6, H * st.grow + 0.5, 0), () => `${(M.LINEAR / M.KB / M.KB * st.grow).toFixed(1)} MB`, "val en rojo"),
      mark('linear', V(ox - 4.6, -0.4, 1.2), 'mark'), mark("dos niveles", V(ox + 2.6, -0.4, 1.2), 'mark'),
      live(() => st.tree > 0.5 ? V(ox + 1.6, 4.4, 0) : null, () => `${M.TWO_LEVEL / M.KB} KB`, 'val blue'),
      mark(`direcciones de ${M.VA32} bits · páginas de ${M.PAGE4K / M.KB} KB · entradas de ${M.PTE} B`, V(ox - 5.6, H + 1.4, 0), 'board'));
    ups.push(s => {
      st = M.sizeAt(M.T(s, 'k_size'));
      lin.m.scale.set(2.0, Math.max(0.001, H * st.grow), 1.4); lin.m.position.set(ox - 4, H * st.grow / 2, 0); lin.m.visible = st.grow > 0.01;
      used.forEach((u, i) => { u.visible = st.grow > [0.04, 0.45, 0.96][i]; });
      scaleIn(dir, st.tree);
      tabs.forEach((m, i) => { const p = V(ox + 5.0, 0.6 + i * 1.6, 0); m.position.copy(p); scaleIn(m, ss01(st.tree * 1.4 - i * 0.15)); setRod(links[i], V(ox + 3.2, 2.6, 0.3), p.clone().add(V(-0.8, 0, 0.3))); links[i].visible = st.tree > 0.3 + i * 0.1; });
    });
  }

  // ---------- 4.3 the TLB: walking an array across three pages ----------
  {
    const ox = ST.tlb;
    const ag = asm('p_array', root, { title: "Un arreglo de 10 enteros", sub: `4 bytes cada uno, a partir de la dirección ${M.ARR.at}` });
    const cells = strip(ag, { x0: ox - 6.6, y: 0.35, z: 0, n: M.ARR.n, w: 1.1, h: 0.6, d: 0.9, gap: 0.06, names: i => `a[${i}] en la dirección ${M.addrOf(i)}` });
    const pg = asm('p_pages', root, { title: "Las páginas que abarca", sub: `páginas de ${M.PAGE_B} bytes: VPN ${M.PAGES_TOUCHED.join(', ')}` });
    let i0 = 0;
    M.PAGES_TOUCHED.forEach(v => { const idx = M.WALK.filter(w => w.vpn === v).map(w => w.i), a = cells.at(idx[0]), b = cells.at(idx.at(-1));
      part(pg, box(b.x - a.x + 1.2, 0.08, 1.2, 0.02), { pal: 'dark', tone: 'lo', name: `Página ${v}`, pos: [(a.x + b.x) / 2, 0.02, 0] }); i0++; });
    const tg = asm('p_tlb', root, { title: "El TLB", sub: "una caché pequeña de traducciones recientes, dentro de la CPU" });
    const tl = strip(tg, { x0: ox - 1.6, y: 3.6, z: -0.8, n: 4, w: 1.4, h: 0.6, d: 0.8, names: () => "Entrada del TLB" });
    let st = M.tlbAt(0);
    labels.push(...M.WALK.map(w => mark(`a[${w.i}]`, cells.at(w.i).clone().add(V(-0.35, 0.55, 0.3)), 'tick')),
      ...M.PAGES_TOUCHED.map(v => { const idx = M.WALK.filter(w => w.vpn === v).map(w => w.i); return mark(`page ${v}`, cells.at(idx[0]).clone().add(V(-0.4, -0.55, 0.8)), 'mark'); }),
      ...[0, 1, 2, 3].map(k => live(() => { const pgs = [...new Set(M.WALK.slice(0, st.done).map(w => w.vpn))]; return k < pgs.length ? tl.at(k).clone().add(V(-0.55, 0, 0.5)) : null; }, () => `VPN ${[...new Set(M.WALK.slice(0, st.done).map(w => w.vpn))][k]}`, 'code')),
      mark('TLB', V(ox - 2.6, 4.4, -0.8), 'board'),
      live(() => st.done > 0 ? cells.at(Math.min(st.done, M.ARR.n) - 1).clone().add(V(-0.4, 1.4, 0)) : null, () => M.WALK[Math.max(0, st.done - 1)].hit ? 'hit' : 'miss', 'val'),
      live(() => V(ox + 4.4, 3.8, 0), () => { const d = M.WALK.slice(0, st.done), h = d.filter(w => w.hit).length; return `aciertos ${h} · fallos ${d.length - h}`; }, 'val'));
    ups.push(s => {
      st = M.tlbAt(M.T(s, 'k_tlb'));
      M.WALK.forEach((w, i) => cells.set(i, i >= st.done ? 'paper' : w.hit ? 'blue' : 'red'));
      const pgs = [...new Set(M.WALK.slice(0, st.done).map(w => w.vpn))];
      for (let k = 0; k < 4; k++) tl.set(k, k < pgs.length ? 'base' : null);
    });
  }

  // ---------- 4.4 a page fault ----------
  {
    const ox = ST.fault;
    const mg = asm('p_fmem', root, { title: "Memoria física", sub: "un marco libre recibe la página" });
    const fr = strip(mg, { x0: ox - 3.2, y: 0.4, z: 0, n: 6, w: 1.1, h: 0.7, d: 1.0, gap: 0.08, names: i => `Cuadro ${i}` });
    const dg = asm('p_swap', root, { title: "El disco", sub: "las páginas que no están en memoria viven aquí (swap o el archivo del programa)" });
    const dk = disk(dg, V(ox + 6.0, 0, -0.4), "Disco", { s: 0.9 });
    const pg = asm('p_present', root, { title: "La entrada de la tabla de páginas", sub: "un bit de presente: 0 significa “en disco”" });
    const pn = panel(pg, [ox - 4.4, 3.8, -1.2], 5.4, 1.6, "Entrada de la tabla de páginas");
    const tok = block(dg, "La página", 'red', [0.9, 0.6, 0.8]);
    let st = M.faultAt(0);
    const FR = 4;
    labels.push(live(() => pn.line(0, 0.5), () => esc(`VPN 9   presente ${st.k >= 3 ? 1 : 0}   marco ${st.k >= 3 ? FR : '—'}`), 'code'),
      live(() => V(ox - 4.4, -0.5, 2.2), () => `${st.k + 1}. ${M.FAULT_STEPS[st.k]}`, st.k >= 3 ? "vec blue" : "vec red"),
      mark("memoria · 100 ns", V(ox - 3.6, 1.5, 0), 'mark'), mark("disco · 10 ms", V(ox + 5.0, 1.5, 0), 'mark'));
    ups.push(s => {
      st = M.faultAt(M.T(s, 'k_fault'));
      for (let i = 0; i < 6; i++) fr.set(i, i === FR ? (st.k >= 3 || (st.k === 2 && st.w > 0.8) ? 'red' : null) : 'paper');
      const D = V(ox + 6.0, 1.0, -0.4), F = fr.at(FR).clone().add(V(0, 0.1, 0));
      tok.position.copy(st.k === 2 ? arc(tmp, D, F, ss01((st.w - 0.3) / 0.6), 1.4) : st.k > 2 ? F : D); tok.visible = st.k === 2 && st.w > 0.3 && st.w < 0.95;
      dk.spin(M.T(s, 'k_fault') * Math.PI * 2 / (M.RUN.k_fault / 9)); dk.seek(st.k === 2 ? 0.6 : 0.1); dk.sector(st.k === 2);
    });
  }

  // ---------- 4.5 replacement: FIFO and LRU over the same references, three frames ----------
  {
    const ox = ST.replace, n = M.REFS.length, cw = 1.05, X = t => ox - 6 + t * cw;
    const mk = (key, pol, title, y0) => {
      const g = asm(key, root, { title, sub: `${M.RES[pol].misses} fallos en ${n} referencias` });
      const cells = Array.from({ length: M.NF }, (_, r) => strip(g, { x0: X(0), y: y0 + (M.NF - 1 - r) * 0.56, z: 0, n, w: 0.9, h: 0.48, d: 0.5, gap: cw - 0.9, names: () => `${title}: marco` }));
      labels.push(mark(title, V(X(0) - 2.4, y0 + 0.6, 0), 'board'),
        ...M.RES[pol].steps.flatMap((stp, t) => stp.frames.map((p, r) => live(() => g.userData.done > t ? cells[r].at(t).clone().add(V(-0.1, 0, 0.3)) : null, () => `${p}`, 'val'))),
        live(() => V(X(n) + 0.2, y0 + 0.6, 0), () => `${M.RES[pol].steps.slice(0, g.userData.done).filter(x => !x.hit).length} misses`, pol === 'fifo' ? "val en rojo" : 'val blue'));
      return d => { g.userData.done = d; M.RES[pol].steps.forEach((stp, t) => { for (let r = 0; r < M.NF; r++) cells[r].set(t, t >= d || r >= stp.frames.length ? null : !stp.hit && stp.frames[r] === stp.p ? 'red' : 'paper'); }); };
    };
    const d1 = mk('p_fifo', 'fifo', 'FIFO', 3.4), d2 = mk('p_lru', 'lru', 'LRU', 0.6);
    const rg = asm('p_refs', root, { title: "Las referencias", sub: "las páginas que toca el programa, en orden" });
    labels.push(...M.REFS.map((p, t) => mark(`${p}`, V(X(t) - 0.08, 5.6, 0), 'vec')), mark("página buscada", V(X(0) - 2.8, 5.6, 0), 'mark'));
    part(rg, box(n * cw + 0.4, 0.08, 0.6, 0.02), { pal: 'dark', tone: 'lo', name: "Cadena de referencias", pos: [X((n - 1) / 2), 5.2, 0] });
    ups.push(s => { const st = M.replaceAt(M.T(s, 'k_replace')); d1(st.done); d2(st.done); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const ss01 = u => Math.min(1, Math.max(0, u));
