// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The memory
// hierarchy as a stack of levels; an array walked word by word through cache blocks; an address split into its
// fields; tiny caches filling access by access; the cost of misses as bars; writes; and the translation of a
// virtual address through a page table and a TLB.
// Color code: red is what the page is about (a miss, the index, the dirty line, the page number); blue the second
// quantity (a hit, the offset, the forwarded write).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { bitRow, unit, mover } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { hier: 0, locality: 40, split: 80, dm: 120, assoc: 160, amat: 200, writes: 240, vm: 280, tlb: 320 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const FPAL = { tag: 'base', index: 'red', offset: 'blue' };
const short = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the hierarchy ----------
  {
    const X = ST.hier, y = j => 4.2 - j * 1.45;
    const g = asm('levels', root, { title: "La jerarquía de memoria", sub: "pequeña y rápida arriba, grande y lenta abajo" });
    const bl = M.LEVELS.map(([nm, lat, size, w], j) => {
      labels.push(mark(nm, V(X, y(j), 0.35), 'val'), mark(lat, V(X - 7.6, y(j), 0), 'tick'), mark(size, V(X + 7.6, y(j), 0)));
      return part(g, box(w, 1.1, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: `${nm}: ${lat}, ${size}`, pos: [X, y(j), 0] });
    });
    labels.push(mark('latency', V(X - 7.6, y(-1) - 0.3, 0), 'tick'), mark('size', V(X + 7.6, y(-1) - 0.3, 0)));
    ups.push(s => { const k = M.hierAt(M.T(s, 'hier')).k; bl.forEach((m, j) => { m.material = shadeMat(j === k ? 'red' : 'paper'); }); });
  }

  // ---------- 7.1 spatial locality ----------
  {
    const X = ST.locality;
    const g = asm('array', root, { title: "Un arreglo en memoria", sub: `${M.ARR_N} palabras, ${M.WORDS_PER_BLOCK} por bloque` });
    const row = bitRow(g, M.ARR_N, V(X, 2.0, 0), { w: 0.9, h: 0.9, group: M.WORDS_PER_BLOCK, ggap: 0.5, name: "Palabra" });
    M.LOC.forEach(({ i }) => labels.push(mark(`a[${i}]`, V(row.x(i), 0.95, 0), 'val')));
    const cg = asm('blocks', root, { title: "La caché", sub: "cada fallo trae un bloque completo" });
    const nb = M.ARR_N / M.WORDS_PER_BLOCK, blocks = [...Array(nb)].map((_, b) => mover(cg, box(3.6, 1.0, 0.4, 0.05), { pal: 'paper', name: `Bloque ${b}: de a[${b * 4}] a a[${b * 4 + 3}]`, pos: [row.x(b * 4 + 1.5) , -1.4, 0] }));
    blocks.forEach((m, b) => labels.push(live(() => (m.visible ? V(m.position.x, -1.4, 0.3) : null), () => `a[${b * 4}..${b * 4 + 3}]`, 'val')));
    labels.push(mark('memory', V(row.x(0) - 0.8, 2.0, 0), 'tick'), mark('cache', V(row.x(0) - 0.8, -1.4, 0), 'tick'));
    let k = 0;
    labels.push(live(() => V(X, -3.0, 0), () => { const m = M.LOC.slice(0, k + 1).filter(x => !x.hit).length; return `lecturas: ${k + 1} · <span class="r">fallos: ${m}</span> · <span class="b">aciertos: ${k + 1 - m}</span>`; }, 'val'));
    ups.push(s => {
      k = M.localityAt(M.T(s, 'locality')).k;
      row.cells.forEach((m, i) => { m.material = shadeMat(i > k ? 'paper' : M.LOC[i].hit ? 'blue' : 'red'); m.position.z = i === k ? 0.3 : 0; });
      blocks.forEach((m, b) => { m.visible = k >= b * M.WORDS_PER_BLOCK; });
    });
  }

  // ---------- 7.2 an address split into tag, index and offset ----------
  {
    const X = ST.split;
    const g = asm('addr', root, { title: `Dirección ${M.hex(M.ADDR)}`, sub: `etiqueta ${M.TAG_BITS} bits, índice ${M.IDX_BITS}, desplazamiento ${M.OFF_BITS}` });
    const row = bitRow(g, M.ABITS, V(X, 4.4, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "Bit de la dirección" });
    row.set(Array(M.ABITS).fill(1), i => FPAL[M.field(i)], 0);
    M.bitsOf(M.ADDR, M.ABITS).forEach((b, i) => labels.push(mark(`${b}`, row.at(i), 'val')));
    const mid = (a, b) => (row.x(a) + row.x(b)) / 2;
    labels.push(mark(`etiqueta = ${M.SPLIT.tag}`, V(mid(0, M.TAG_BITS - 1), 5.3, 0)), mark(`índice = ${M.SPLIT.idx}`, V(mid(M.TAG_BITS, M.TAG_BITS + M.IDX_BITS - 1), 5.3, 0)),
      mark(`desplazamiento = ${M.SPLIT.off}`, V(mid(M.ABITS - M.OFF_BITS, M.ABITS - 1) + 0.6, 5.3, 0)));
    const cg = asm('dmcache', root, { title: "Una caché de mapeo directo", sub: `${M.SETS} conjuntos × bloques de ${M.BLOCK} bytes = ${M.CAP} bytes` });
    const ry = j => 2.6 - j * 0.85, rows = [...Array(M.SETS)].map((_, j) => [
      mover(cg, box(0.7, 0.7, 0.4, 0.04), { pal: 'paper', name: `Conjunto ${j}: bit de validez`, pos: [X - 3.6, ry(j), 0] }),
      mover(cg, box(2.4, 0.7, 0.4, 0.04), { pal: 'paper', name: `Conjunto ${j}: etiqueta`, pos: [X - 1.9, ry(j), 0] }),
      mover(cg, box(4.6, 0.7, 0.4, 0.04), { pal: 'paper', name: `Conjunto ${j}: ${M.BLOCK} bytes de datos`, pos: [X + 1.8, ry(j), 0] })]);
    rows.forEach((r, j) => labels.push(mark(`${j}`, V(X - 4.2, ry(j), 0), 'tick')));
    labels.push(mark('set', V(X - 4.2, ry(-1) + 0.1, 0), 'tick'), mark('V', V(X - 3.6, ry(-1) + 0.1, 0)), mark('tag', V(X - 1.9, ry(-1) + 0.1, 0)), mark('data', V(X + 1.8, ry(-1) + 0.1, 0)));
    let k = 0;
    labels.push(live(() => (k >= 1 ? V(X - 1.9, ry(M.SPLIT.idx), 0.3) : null), () => `${M.SPLIT.tag}`, 'val'), live(() => (k >= 1 ? V(X - 3.6, ry(M.SPLIT.idx), 0.3) : null), () => '1', 'val'),
      live(() => (k >= 2 ? V(X + 1.8, ry(M.SPLIT.idx), 0.3) : null), () => `byte ${M.SPLIT.off}`, 'val'),
      live(() => V(X, ry(M.SETS) - 0.4, 0), () => ["la dirección", `el índice ${M.SPLIT.idx} elige el conjunto`, `la etiqueta ${M.SPLIT.tag} coincide: acierto, byte ${M.SPLIT.off}`][k], "val en rojo"));
    ups.push(s => {
      k = Math.min(2, Math.floor(M.T(s, 'split') / M.RUN.split * 3));
      rows.forEach((r, j) => r.forEach((m, c) => { m.material = shadeMat(j === M.SPLIT.idx && k >= 1 ? (c === 2 ? (k >= 2 ? 'blue' : 'paper') : 'red') : 'paper'); }));
    });
  }

  // ---------- 7.3–7.4 a tiny cache, access by access ----------
  const tiny = (key, X, sim, ways, title, sub) => {
    const g = asm(`c_${key}`, root, { title, sub });
    const n = M.TRACE.length, ty = i => 4.0 - i * 1.0, sets = 4 / ways, sy = j => 2.4 - j * 1.5;
    const acc = M.TRACE.map((a, i) => mover(g, box(1.6, 0.8, 0.4, 0.04), { pal: 'paper', name: `Acceso ${i + 1}: ${short(a)}`, pos: [X - 6.5, ty(i), 0] }));
    M.TRACE.forEach((a, i) => labels.push(mark(short(a), V(X - 6.5, ty(i), 0.3), 'val'), live(() => (i <= k ? V(X - 4.2, ty(i), 0) : null), () => (sim.steps[i].kind === 'hit' ? "<span class=\"b\">acierto</span>" : `<span class="r">${sim.steps[i].kind}</span>`), 'val')));
    const way = [...Array(sets)].map((_, j) => [...Array(ways)].map((_, w) => mover(g, box(2.4, 1.1, 0.4, 0.05), { pal: 'paper', name: `Conjunto ${j}, vía ${w}`, pos: [X + 0.6 + w * 2.8, sy(j), 0] })));
    way.forEach((ws, j) => { labels.push(mark(`set ${j}`, V(X - 0.9, sy(j), 0), 'tick')); ws.forEach((m, w) => labels.push(live(() => V(m.position.x, sy(j), 0.3), () => { const c = sim.steps[k].sets[j][w]; return c === undefined ? '–' : `mem[${short(c)}]`; }, 'val'))); });
    labels.push(mark('accesses', V(X - 6.5, ty(-1) + 0.2, 0)), mark(ways === 1 ? "caché: 4 conjuntos × 1 vía" : "caché: 2 conjuntos × 2 vías", V(X + 0.6 + (ways - 1) * 1.4, ty(-1) + 0.2, 0)),
      live(() => V(X + 2, sy(sets) + 0.2 - (ways === 2 ? 1.5 : 0), 0), () => { const h = sim.steps.slice(0, k + 1).filter(x => x.kind === 'hit').length; return `aciertos: ${h} de ${k + 1}`; }, "val en rojo"));
    let k = 0;
    ups.push(s => {
      k = M.traceAt(M.T(s, key), key).k; const st = sim.steps[k];
      acc.forEach((m, i) => { m.material = shadeMat(i === k ? (st.kind === 'hit' ? 'blue' : 'red') : 'paper'); });
      way.forEach((ws, j) => ws.forEach((m, w) => { const c = st.sets[j][w]; m.material = shadeMat(j === st.set && c === st.a ? (st.kind === 'hit' ? 'blue' : 'red') : c === undefined ? 'base' : 'paper'); }));
    });
  };
  tiny('dm', ST.dm, M.DM, 1, 'Direct-mapped', `${M.DM.hits} aciertos de ${M.TRACE.length}`);
  tiny('assoc', ST.assoc, M.SA, 2, "Asociativa por conjuntos de dos vías", `${M.SA.hits} aciertos de ${M.TRACE.length}`);

  // ---------- 7.5 average memory access time ----------
  {
    const X = ST.amat, x0 = X - 5, sc = 2;
    const rows = [["Solo L1", 1.6, [[M.A1.hit, 'paper', "tiempo de acierto"], [M.A1.miss * M.A1.penalty, 'red', `${M.A1.miss} × ${M.A1.penalty}`]], M.AMAT1],
      ["L1 + L2", -0.8, [[M.A1.hit, 'paper', "tiempo de acierto"], [M.A1.miss * M.L2_TIME, 'blue', `${M.A1.miss} × ${M.L2_TIME}`]], M.AMAT2]];
    const bars = rows.map(([nm, y, segs, tot], r) => {
      const g = asm(r ? 'amat2' : 'amat1', root, { title: nm, sub: `AMAT = ${tot} ciclos` });
      let acc = 0;
      const ms = segs.map(([v, pal, lab]) => { const w = v * sc, m = part(g, box(w - 0.04, 1.1, 0.4, 0.04), { pal, tone: 'mid', name: `${nm}: ${lab} = ${v} ciclos`, pos: [x0 + acc + w / 2, y, 0] }); labels.push(mark(lab, V(x0 + acc + w / 2, y + 0.95, 0), 'tick')); acc += w; return m; });
      labels.push(mark(nm, V(x0 - 0.3, y, 0), 'tick'), mark(`${tot} cycles`, V(x0 + acc + 1.4, y, 0), 'val'));
      return ms;
    });
    labels.push(mark("tiempo medio de acceso a memoria, en ciclos", V(x0 + 6, -2.6, 0), 'tick'));
    ups.push(s => { const k = M.amatAt(M.T(s, 'amat')).k; bars.forEach((ms, r) => ms.forEach(m => { m.position.z = r === k ? 0.25 : 0; })); });
  }

  // ---------- 7.6 writes ----------
  {
    const X = ST.writes, rows = [['write-through', 2.0], ['write-back', -1.6]];
    const parts = rows.map(([nm, y], r) => {
      const g = asm(r ? 'wb' : 'wt', root, { title: nm, sub: r ? "la memoria se escribe una vez, al expulsar" : "cada store también va a la memoria" });
      const line = unit(g, V(X - 4.5, y, 0), [3.0, 1.4], `${nm}: la línea de caché`);
      unit(g, V(X + 4.5, y, 0), [3.0, 1.4], "Memoria principal", { pal: 'base' });
      const tok = mover(g, box(0.6, 0.4, 0.3, 0.04), { pal: 'blue', name: "Una escritura en la memoria" });
      labels.push(mark(nm, V(X - 6.3, y, 0), 'tick'), mark('cache', V(X - 4.5, y + 1.1, 0)), mark('memory', V(X + 4.5, y + 1.1, 0)));
      return { line, tok, y };
    });
    let st = M.writesAt(0);
    labels.push(live(() => V(X, parts[0].y - 1.3, 0), () => `escrituras a memoria: ${st.stores}`, 'val'), live(() => V(X, parts[1].y - 1.3, 0), () => `escrituras a memoria: ${st.evicted ? M.WB_WRITES : 0}`, 'val'),
      live(() => V(X - 4.5, parts[1].y, 0.4), () => (st.stores > 0 && !st.evicted ? 'dirty' : st.evicted ? 'evicted' : 'clean'), 'val'),
      live(() => V(X, 4.4, 0), () => (st.evicted ? "línea expulsada" : `store ${Math.max(1, st.stores)} de ${M.STORES}`), "val en rojo"));
    ups.push(s => {
      const t = M.T(s, 'writes'), u = t / (M.RUN.writes * 0.9) * (M.STORES + 2), f = Math.min(1, (u - Math.floor(u)) / 0.6); st = M.writesAt(t);
      const [wt, wb] = parts;
      wt.tok.visible = st.k >= 1 && st.k <= M.STORES; wt.tok.position.set(X - 3 + 6 * f, wt.y, 0.5);
      wt.line.material = shadeMat(st.k >= 1 && st.k <= M.STORES ? 'red' : 'paper');
      wb.line.material = shadeMat(st.stores > 0 && !st.evicted ? 'red' : 'paper');
      wb.tok.visible = st.evicted; wb.tok.position.set(X - 3 + 6 * f, wb.y, 0.5);
    });
  }

  // ---------- 7.7 virtual memory ----------
  {
    const X = ST.vm, fpal = i => (i < M.VPN_BITS ? 'red' : 'blue');
    const g = asm('va', root, { title: `Dirección virtual ${M.hex(M.VA)}`, sub: `número de página ${M.VPN_BITS} bits, desplazamiento ${M.PO_BITS}` });
    const va = bitRow(g, 32, V(X, 4.2, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "Bit de la dirección virtual" });
    va.set(Array(32).fill(1), fpal, 0);
    M.bitsOf(M.VA, 32).forEach((b, i) => labels.push(mark(`${b}`, va.at(i), 'val')));
    labels.push(mark(`página virtual ${M.hex(M.VPN, 5)}`, V((va.x(0) + va.x(19)) / 2, 5.1, 0)), mark(`offset ${M.hex(M.PO, 3)}`, V((va.x(20) + va.x(31)) / 2, 5.1, 0)));
    const pg = asm('ptable', root, { title: "La tabla de páginas", sub: "página virtual → página física (entradas hipotéticas)" });
    const ENT = [[M.VPN - 2, 0x0A7], [M.VPN - 1, 0x3C1], [M.VPN, M.PPN], [M.VPN + 1, 0x0B8], [M.VPN + 2, 0x2E5]];
    const ey = j => 2.2 - j * 0.85, ents = ENT.map(([v, p], j) => { labels.push(mark(`${M.hex(v, 5)} → ${M.hex(p, 5)}`, V(X, ey(j), 0.3), 'val')); return mover(pg, box(6.0, 0.7, 0.4, 0.04), { pal: 'paper', name: `Entrada ${M.hex(v, 5)} de la tabla de páginas`, pos: [X, ey(j), 0] }); });
    const ppg = asm('pa', root, { title: `Dirección física ${M.hex(M.PA)}`, sub: "mismo desplazamiento, nuevo número de página" });
    const pa = bitRow(ppg, 32, V(X, -3.0, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "Bit de la dirección física" });
    M.bitsOf(M.PA, 32).forEach((b, i) => labels.push(live(() => (k >= 2 ? pa.at(i) : null), () => `${b}`, 'val')));
    labels.push(live(() => (k >= 2 ? V((pa.x(0) + pa.x(19)) / 2, -3.9, 0) : null), () => `página física ${M.hex(M.PPN, 5)}`), live(() => (k >= 2 ? V((pa.x(20) + pa.x(31)) / 2, -3.9, 0) : null), () => `offset ${M.hex(M.PO, 3)}`));
    let k = 0;
    ups.push(s => { k = M.vmAt(M.T(s, 'vm')).k; ents.forEach((m, j) => { m.material = shadeMat(k >= 1 && ENT[j][0] === M.VPN ? 'red' : 'paper'); }); pa.set(Array(32).fill(k >= 2 ? 1 : 0), fpal, 0); });
  }

  // ---------- 7.8 the TLB ----------
  {
    const X = ST.tlb, n = M.PAGES_TRACE.length, cw = 1.3, x0 = X - (n * cw) / 2, cx = i => x0 + (i + 0.5) * cw;
    const g = asm('vpns', root, { title: "Números de página usados", sub: `${n} accesos a memoria` });
    const acc = M.PAGES_TRACE.map((v, i) => { labels.push(mark(M.hex(v, 3), V(cx(i), 2.6, 0.3), 'val')); return mover(g, box(cw - 0.12, 0.8, 0.4, 0.04), { pal: 'paper', name: `Acceso ${i + 1}: página ${M.hex(v, 3)}`, pos: [cx(i), 2.6, 0] }); });
    const tg = asm('tlbt', root, { title: "El TLB", sub: `${M.TLB_N} entradas, se reemplaza la menos usada recientemente` });
    const ents = [...Array(M.TLB_N)].map((_, j) => mover(tg, box(2.6, 1.0, 0.4, 0.05), { pal: 'paper', name: `Entrada ${j} del TLB`, pos: [X - 4.5 + j * 3, -0.6, 0] }));
    let k = 0;
    ents.forEach((m, j) => labels.push(live(() => V(m.position.x, -0.6, 0.3), () => { const v = M.TLB.steps[k].E[j]; return v === undefined ? '–' : `page ${M.hex(v, 3)}`; }, 'val')));
    M.PAGES_TRACE.forEach((v, i) => labels.push(live(() => (i <= k ? V(cx(i), 1.7, 0) : null), () => (M.TLB.steps[i].hit ? "<span class=\"b\">acierto</span>" : "<span class=\"r\">fallo</span>"), 'val')));
    labels.push(live(() => V(X, -2.2, 0), () => { const h = M.TLB.steps.slice(0, k + 1).filter(x => x.hit).length; return `${h} aciertos de ${k + 1}`; }, "val en rojo"));
    ups.push(s => {
      k = M.tlbAt(M.T(s, 'tlb')).k; const st = M.TLB.steps[k];
      acc.forEach((m, i) => { m.material = shadeMat(i === k ? (st.hit ? 'blue' : 'red') : 'paper'); });
      ents.forEach((m, j) => { m.material = shadeMat(st.E[j] === st.v ? (st.hit ? 'blue' : 'red') : st.E[j] === undefined ? 'base' : 'paper'); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
