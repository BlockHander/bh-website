// The figure: one scene per idea, spread along +x. A disk is the kit's platter and arm; inodes are small paper
// blocks, directories boards of name → number rows, pointers rods; the on-disk layout is a wall of 64 blocks; the
// journal a row of log blocks above the blocks' real places; RAID four disks of stacked blocks.
// Color code: red is what is being read or written right now (the wanted sector, the block a pointer leads to, a
// write in flight, a rebuilt block); blue the structure that makes it safe or findable (the inode table, the
// commit block, parity). Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, block, panel, listing, strip, bar, rod, setRod, part, box, cyl, shadeMat, disk } from '../os.js';
import * as M from './model.js';

export const ST = { disk: 0, path: 40, inode: 80, layout: 120, journal: 160, raid: 200 };
const tmp = V();
const ghost = () => shadeMat('base', { opacity: 0.4 });

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one random read on a hard disk ----------
  {
    const ox = ST.disk;
    const pg = asm('p_platter', root, { title: "El disco", sub: `${M.RPM} RPM: una vuelta cada ${M.ROT.toFixed(2)} ms` });
    const dk = disk(pg, V(ox - 1.6, 0, 0), "Disco duro", { s: 1.6 });
    const tg = asm('p_arm', root, { title: "Una lectura aleatoria", sub: "búsqueda, luego espera de rotación, luego transferencia" });
    const PH = [['seek', M.SEEK], ['rotate', M.HALF], ['transfer', M.XFER]], X0 = ox + 2.6, SC = 0.42;
    part(tg, box(4.4, 2.4, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "Línea de tiempo", pos: [ox + 4.3, 1.6, -1.0] });
    const bars = PH.map((_, i) => bar(tg, ["Búsqueda", "Espera de rotación", "Transferencia"][i], i === 1 ? 'red' : 'blue', { h: 0.4, d: 0.3 }));
    let st = M.diskAt(0);
    labels.push(...PH.map(([nm, v], i) => mark(`${nm} ${v < 0.1 ? v.toFixed(2) : v.toFixed(1)} ms`, V(X0, 2.5 - i * 0.7 + 0.32, -0.8), 'tick')),
      live(() => V(ox - 3.0, 2.0, 1.6), () => (st.ph === 3 ? "lectura de bloque" : st.phase), "vec red"));
    ups.push(s => {
      st = M.diskAt(M.T(s, 'k_disk'));
      dk.seek(st.r);
      // during the rotational wait the red sector comes round; it is under the head as the transfer starts
      const wait = st.ph === 1 ? (st.w - 0.3) / 0.48 : st.ph === 0 ? 0 : 1;
      dk.spin(st.spin * 0.02 + wait * Math.PI);
      const k = st.ph, f = k === 0 ? st.w / 0.3 : k === 1 ? wait : 1;
      bars.forEach((b, i) => { const full = PH[i][1] * SC + (i === 2 ? 0.06 : 0); b.set(X0, X0 + (i < k ? full : i === k ? full * f : 0), 2.5 - i * 0.7 - 0.1, -0.8); });
    });
  }

  // ---------- 6.1 a path, one component at a time ----------
  {
    const ox = ST.path, X = i => ox - 7.2 + i * 4.8;
    const dg = asm('p_dirs', root, { title: "Directorios", sub: "cada uno una lista de nombres y números de inodo" });
    const ig = asm('p_inodes', root, { title: "Inodos", sub: "uno por archivo o directorio, que se encuentra por su número" });
    const boards = M.DIRS.map((d, i) => panel(dg, [X(i) + 1.6, 4.2, -0.6], 3.6, 2.2, `Directorio ${M.PATH[i]}`));
    const inos = M.INUM.map((num, i) => part(ig, box(1.2, 0.8, 1.0, 0.04), { pal: 'paper', tone: 'mid', name: `Inodo ${num}`, pos: [X(i), 0.4, 0.6] }));
    const links = M.DIRS.map(() => rod(dg, { r: 0.04, pal: 'red', tone: 'hi', name: "Nombre a inodo" }));
    let st = M.pathAt(0);
    labels.push(...M.INUM.map((num, i) => mark(`inode ${num}`, V(X(i) - 0.6, -0.4, 1.4), 'tick')),
      ...M.PATH.map((p, i) => mark(p, V(X(i) - 0.4, 1.2, 0.8), i === M.PATH.length - 1 ? "vec red" : 'mark')),
      ...M.DIRS.flatMap((d, i) => listing(d.map(([nm, num]) => `${nm.padEnd(10)}${num}`), boards[i].line(0, 0.45), { lh: 0.45, now: () => (st.k >= 2 * (i + 1) ? 2 : -1) })),
      live(() => V(ox - 9.2, 6.4, 0), () => (st.k ? `lectura ${st.k}: ${['inode', "datos del directorio"][M.READS[st.k - 1][0]]} ${M.READS[st.k - 1][1]}` : 'open("/home/ana/notes.txt")'), 'val'));
    ups.push(s => {
      st = M.pathAt(M.T(s, 'k_path'));
      inos.forEach((m, i) => { m.material = shadeMat(st.k > 2 * i ? (i === M.INUM.length - 1 ? 'red' : 'blue') : 'paper'); });
      links.forEach((r, i) => { const on = st.k >= 2 * (i + 1); r.visible = on; if (on) setRod(r, V(X(i) + 3.2, 4.2 - 2 * 0.45 + 0.6, -0.4), V(X(i + 1), 0.9, 0.6)); });
    });
  }

  // ---------- 6.2 an inode's pointers, walked for three byte offsets ----------
  {
    const ox = ST.inode, SY = i => 0.3 + i * 0.4, SX = ox - 5.2;
    const pg = asm('p_ptrs', root, { title: "Los 15 apuntadores del inodo", sub: "12 directos, indirecto simple, doble, triple" });
    const slots = strip(pg, { x0: SX, y: SY(0), z: 0, n: 15, w: 1.6, h: 0.32, d: 0.8, gap: 0.08, dir: 'y', names: i => (i < M.DIRECT ? `Apuntador directo ${i}` : ["Apuntador indirecto simple", "Apuntador indirecto doble", "Apuntador indirecto triple"][i - M.DIRECT]) });
    const bg = asm('p_iblocks', root, { title: "Bloques indirectos y de datos", sub: `un bloque indirecto contiene ${M.PER} apuntadores` });
    const IB = { single: V(ox - 1.2, 2.6, 0), d1: V(ox - 1.2, 5.0, 0), d2: V(ox + 2.6, 5.0, 0) };
    const ib = Object.entries(IB).map(([k, p]) => strip(bg, { x0: p.x - 1.4, y: p.y, z: 0, n: 8, w: 0.36, h: 0.5, d: 0.6, gap: 0.04, names: () => `Bloque indirecto (${M.PER} apuntadores)`, pal: 'blue', tone: 'lo' }));
    const DATA = [V(ox + 6.0, SY(4), 0), V(ox + 6.0, 2.6, 0), V(ox + 6.0, 5.0, 0)];
    const datas = DATA.map(p => part(bg, box(1.0, 0.8, 0.8, 0.04), { pal: 'paper', tone: 'mid', name: "Bloque de datos", pos: p.toArray() }));
    const segs = [0, 1, 2].map(() => rod(bg, { r: 0.05, pal: 'red', tone: 'hi', name: "Apuntador seguido" }));
    const slotOf = l => (l.lv === 0 ? l.idx[0] : 11 + l.lv);
    const route = i => { const l = M.LOCS[i], s = V(SX + 0.8, SY(slotOf(l)), 0);
      if (l.lv === 0) return [s, DATA[0].clone().add(V(-0.5, 0, 0))];
      if (l.lv === 1) return [s, IB.single.clone().add(V(-1.6, 0, 0)), DATA[1].clone().add(V(-0.5, 0, 0))];
      return [s, IB.d1.clone().add(V(-1.6, 0, 0)), IB.d2.clone().add(V(-1.6, 0, 0)), DATA[2].clone().add(V(-0.5, 0, 0))]; };
    const gh = ghost();
    let st = M.inodeAt(0);
    labels.push(mark("directo 0", V(SX - 2.4, SY(0), 0.4), 'tick'), mark("directo 11", V(SX - 2.6, SY(11), 0.4), 'tick'),
      mark('single', V(SX - 2.2, SY(12), 0.4), 'tick'), mark('double', V(SX - 2.3, SY(13), 0.4), 'tick'), mark('triple', V(SX - 2.2, SY(14), 0.4), 'tick'),
      mark(`${M.PER} pointers`, V(IB.single.x - 1.4, IB.single.y - 0.8, 0.4), 'tick'),
      live(() => V(ox - 2.4, 7.0, 0), () => { const l = M.LOCS[st.i]; return `byte ${M.OFFS[st.i].toLocaleString('en-US')} → bloque ${l.block.toLocaleString('en-US')}: ${l.label}`; }, 'val'),
      live(() => (st.walk > 0.95 ? V(ox + 5.0, DATA[Math.min(st.i, 2)].y + 0.9, 0.4) : null), () => `lecturas de disco: ${M.LOCS[st.i].reads}`, "vec red"));
    ups.push(s => {
      st = M.inodeAt(M.T(s, 'k_inode'));
      const pts = route(st.i), n = pts.length - 1, u = st.walk * n;
      segs.forEach((r, j) => { if (j >= n || u <= j || st.fade < 0.05) { r.visible = false; return; } setRod(r, pts[j], tmp.lerpVectors(pts[j], pts[j + 1], Math.min(1, u - j))); });
      for (let j = 0; j < 15; j++) slots.set(j, j === slotOf(M.LOCS[st.i]) && st.fade > 0.05 ? 'red' : j < M.DIRECT ? 'paper' : 'blue');
      datas.forEach((m, j) => { m.material = shadeMat(j === st.i && st.walk > 0.95 && st.fade > 0.05 ? 'red' : 'paper'); });
      ib.forEach((b, j) => { const used = st.i === 1 ? j === 0 : st.i === 2 ? j > 0 : false; b.cells.forEach(c => { c.material = used && st.fade > 0.05 ? shadeMat('blue') : gh; }); });
    });
  }

  // ---------- 6.3 a tiny file system: 64 blocks ----------
  {
    const ox = ST.layout, COLS = 16, W = 0.8, G = 0.1, at = b => V(ox - (COLS * (W + G)) / 2 + (b % COLS) * (W + G) + W / 2, 3.8 - Math.floor(b / COLS) * 1.05, 0);
    const rg = asm('p_regions', root, { title: `${M.NBLK} bloques`, sub: "superbloque, mapas de bits, tabla de inodos, datos" });
    const PAL = { S: 'dark', i: 'board', d: 'board', I: 'blue', D: 'paper' };
    const region = b => M.REGIONS.findIndex(([, , a, z]) => b >= a && b < z);
    const cells = Array.from({ length: M.NBLK }, (_, b) => { const m = part(rg, box(W, 0.9, 0.5, 0.03), { pal: PAL[M.REGIONS[region(b)][0]], tone: 'mid', name: `Bloque ${b}: ${M.REGIONS[region(b)][1]}`, pos: at(b).toArray() }); m.userData.home = null; return m; });
    const wg = asm('p_writes', root, { title: "Un append", sub: "tres escrituras: mapa de bits de datos, inodo, bloque de datos" });
    const drops = M.APPEND.map(([w]) => block(wg, `Write: ${w}`, 'red', [0.6, 0.5, 0.4]));
    const gh = ghost();
    let st = M.layoutAt(0);
    labels.push(...M.REGIONS.map(([k, , a]) => mark(k, at(a).add(V(-0.15, 0.1, 0.4)), 'tick')),
      ...M.APPEND.map(([w, b], i) => live(() => (st.k > i ? at(b).add(V(-0.4, 0.9, 0.4)) : null), () => `${i + 1}. ${w}`, "vec red")),
      live(() => V(ox - 5.4, -0.6, 0.4), () => (st.k ? `escrituras hasta ahora: ${st.k} de ${M.APPEND.length}` : "S superbloque · i, d mapas de bits · I tabla de inodos · D datos"), 'val'));
    ups.push(s => {
      st = M.layoutAt(M.T(s, 'k_layout'));
      cells.forEach((m, b) => { const r = region(b), on = st.regs > r + 0.5; const hit = M.APPEND.findIndex(([, x]) => x === b);
        m.material = hit >= 0 && st.k > hit && st.fade > 0.05 ? shadeMat('red') : on ? shadeMat(PAL[M.REGIONS[r][0]]) : gh; });
      drops.forEach((d, i) => { const p = at(M.APPEND[i][1]); const f = Math.min(1, Math.max(0, st.k - i)); d.visible = st.k > i && st.fade > 0.05; d.position.set(p.x, p.y + 0.7 + 1.2 * (1 - f), 0.5); });
    });
  }

  // ---------- 6.4 a journaled write ----------
  {
    const ox = ST.journal, JX = i => ox - 5.4 + i * 1.5, HX = i => ox - 1.6 + i * 2.6;
    const jg = asm('p_journal', root, { title: "La bitácora", sub: "la transacción va aquí primero" });
    part(jg, box(8.6, 0.2, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "Área de la bitácora", pos: [ox - 2.4, 3.4, 0] });
    const logs = M.TX.map((x, i) => part(jg, box(1.2, 0.9, 1.0, 0.04), { pal: i === M.TX.length - 1 ? 'blue' : 'red', tone: 'mid', name: `Bloque ${x} de la bitácora`, pos: [JX(i), 4.0, 0] }));
    const hg = asm('p_home', root, { title: "Los lugares reales de los bloques", sub: "se escribe en el punto de control, después de la confirmación" });
    const HOME = ['inode', 'bitmap', 'data'];
    part(hg, box(8.0, 0.2, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "Sistema de archivos", pos: [ox + 1.0, -0.1, 0] });
    const homes = HOME.map((h, i) => part(hg, box(1.4, 0.9, 1.0, 0.04), { pal: 'paper', tone: 'mid', name: `Lugar final: ${h}`, pos: [HX(i), 0.45, 0] }));
    const fly = block(hg, "Escritura del punto de control", 'red', [0.6, 0.5, 0.5]);
    let st = M.journalAt(0);
    labels.push(...M.TX.map((x, i) => live(() => (st.log > i && st.free < 0.5 ? V(JX(i) - 0.45, 4.85, 0.6) : null), () => x, 'tick')),
      ...HOME.map((h, i) => mark(h, V(HX(i) - 0.4, -0.75, 0.9), 'tick')),
      mark('journal', V(ox - 9.4, 4.0, 0), 'mark'), mark("sistema de archivos", V(ox - 5.6, 0.45, 0), 'mark'),
      live(() => V(ox - 2.4, 6.0, 0), () => st.step, 'val'),
      live(() => (st.log === M.TX.length && st.cp === 0 ? V(ox + 3.4, 4.1, 0.4) : null), () => "confirmada: segura para repetirse", "vec blue"));
    ups.push(s => {
      st = M.journalAt(M.T(s, 'k_journal'));
      logs.forEach((m, i) => { m.visible = st.log > i && st.free < 0.5; });
      homes.forEach((m, i) => { m.material = shadeMat(st.cp > i ? 'red' : 'paper'); });
      const moving = st.si === 2 && st.cp < 3; fly.visible = moving;
      if (moving) { const j = st.cp, a = V(JX(j + 1), 3.6, 0.8), b = V(HX(j), 1.2, 0.8); fly.position.lerpVectors(a, b, 0.5 + 0.5 * Math.sin(M.T(s, 'k_journal') * 4)); }
    });
  }

  // ---------- 6.5 RAID 5: four disks, one fails, its blocks are rebuilt by XOR ----------
  {
    const ox = ST.raid, DX = d => ox - 4.2 + d * 2.8, Y = s => 0.6 + s * 0.85;
    const dg = asm('p_disks', root, { title: `${M.NDISK} discos, RAID 5`, sub: "datos repartidos en los cuatro" });
    const pgp = asm('p_parity', root, { title: "Paridad", sub: "el XOR de los bloques de datos de la franja" });
    const bases = Array.from({ length: M.NDISK }, (_, d) => part(dg, cyl(1.0, 0.24, 40), { pal: 'dark', tone: 'mid', name: `Disco ${d}`, pos: [DX(d), 0.12, 0] }));
    const cells = [];
    for (let s = 0; s < M.STRIPES; s++) for (let d = 0; d < M.NDISK; d++) {
      const par = M.parityDisk(s) === d, m = part(par ? pgp : dg, box(1.6, 0.7, 1.2, 0.04), { pal: par ? 'blue' : 'paper', tone: 'mid', name: par ? `Paridad de la franja ${s}` : `Bloque de datos, franja ${s}`, pos: [DX(d), Y(s), 0] });
      m.userData.home = null; cells.push({ m, s, d, par });
    }
    let st = M.raidAt(0);
    const dataNo = (s, d) => { let k = 0; for (let x = 0; x < d; x++) if (M.parityDisk(s) !== x) k++; return s * (M.NDISK - 1) + k; };
    labels.push(...cells.map(c => live(() => (st.fill > c.s + 0.5 && !(c.d === M.FAILED && st.fail > 0.5 && st.rebuild < c.s + 0.5) ? V(DX(c.d) - 0.25, Y(c.s) + 0.05, 0.7) : null), () => (c.par ? `P${c.s}` : `${dataNo(c.s, c.d)}`), c.par ? "vec blue" : 'tick')),
      ...bases.map((_, d) => mark(`disk ${d}`, V(DX(d) - 0.5, -0.6, 1.2), 'tick')),
      live(() => (st.fail > 0.5 ? V(DX(M.FAILED) - 0.6, Y(M.STRIPES) + 0.2, 0) : null), () => (st.rebuild >= M.STRIPES - 0.01 ? 'rebuilt' : 'failed'), "vec red"),
      live(() => V(ox - 6.2, Y(M.STRIPES) + 1.2, 0), () => (st.fail > 0.5 ? `perdido = ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[1])}` : `paridad = ${M.PBYTES.map(M.bits).join(' ⊕ ')} = ${M.bits(M.PARITY)}`), 'val'));
    ups.push(s => {
      st = M.raidAt(M.T(s, 'k_raid'));
      bases[M.FAILED].material = shadeMat(st.fail > 0.5 ? 'red' : 'dark');
      cells.forEach(c => {
        const shown = st.fill > c.s + 0.5, lost = c.d === M.FAILED && st.fail > 0.5, back = st.rebuild > c.s + 0.5;
        c.m.visible = shown && (!lost || back);
        c.m.material = shadeMat(lost && back ? 'red' : c.par ? 'blue' : 'paper');
      });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
