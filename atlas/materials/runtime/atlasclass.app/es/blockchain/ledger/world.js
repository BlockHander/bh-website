// The figure: one scene per idea, spread along +x. Nodes are paper boxes each holding a small stack of blocks; coins
// are discs; a transaction is a paper machine with coins going in and coming out; a script runs on a stack of paper
// tiles; a block header is six slabs as wide as their bytes; blocks are slabs joined by hash pointers.
// Color code: red is the subject of the idea: the payment being made or checked, the spent coins, the edited
// transaction and everything it breaks, the losing double spend. Blue is the second quantity: the new outputs, the
// stored pointers, the balances after, the transactions a miner picks. Every moving thing runs on its scene's loop
// (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { esc, R, B, mark, live, MAT, moved, scaleIn, board, rows, slab, machine, token, coin, link, along } from '../figs.js';
import * as M from './model.js';

export const ST = { ledger: 0, utxo: 40, script: 80, account: 120, header: 160, blocks: 200, mempool: 240 };
const PH = 0.5;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: eight nodes, each with its own copy; one payment spreading to all ----------
  {
    const ox = ST.ledger, r = 8, at = i => V(ox + r * Math.cos(2 * Math.PI * i / M.NODES), 0, r * Math.sin(2 * Math.PI * i / M.NODES));
    const ng = asm('nodes', root, { title: "Los nodos", sub: `${M.NODES} computadoras, cada una con una copia completa del libro contable` });
    const copies = [];
    for (let i = 0; i < M.NODES; i++) {
      const p = at(i); part(ng, box(1.8, 0.5, 1.4, 0.06), { pal: 'paper', tone: 'mid', name: `Nodo ${i + 1}`, pos: [p.x, 0.25, p.z] });
      for (let k = 0; k < 3; k++) part(ng, box(1.2, 0.22, 0.9, 0.04), { pal: 'base', tone: 'lo', name: `Nodo ${i + 1}: su copia de la cadena`, pos: [p.x, 0.62 + 0.26 * k, p.z] });
      copies.push(moved(part(ng, box(1.2, 0.22, 0.9, 0.04), { pal: 'red', tone: 'mid', name: `Nodo ${i + 1}: el pago nuevo`, pos: [p.x, 1.4, p.z] })));
      for (const j of [i + 1, i + 3]) link(ng, V(p.x, 0.15, p.z), V(at(j % M.NODES).x, 0.15, at(j % M.NODES).z), "Enlace de igual a igual", 'dark', 0.03);
    }
    const tg = asm('payment', root, { title: "Un pago", sub: "difundido por un nodo, retransmitido hasta que todos los nodos lo tienen" });
    const tok = Array.from({ length: M.NODES }, (_, i) => token(tg, "El pago, retransmitiéndose", 'red', [0.5, 0.34, 0.34]));
    labels.push(mark("el nodo de quien envía", () => at(0).add(V(0.6, 1.9, 0)), 'mark'));
    ups.push(s => {
      const st = M.ledgerAt(M.T(s, 'ledger'));
      tok.forEach((t, i) => { const hop = Math.min(i, M.NODES - i), reach = st.spread * (M.NODES / 2) - hop + 1; t.position.lerpVectors(at(0).setY(PH + 0.4), at(i).setY(PH + 0.4), Math.min(1, Math.max(0, reach))); scaleIn(t, i && reach > 0 && reach < 1 ? st.fade : 0); });
      copies.forEach((c, i) => { const hop = Math.min(i, M.NODES - i); scaleIn(c, st.spread * (M.NODES / 2) - hop + 1 >= 1 ? st.fade : 0); });
    });
  }

  // ---------- 3.1 UTXO: two coins in, payment and change out, the rest is the fee ----------
  {
    const ox = ST.utxo, mc = V(ox, 0, 0);
    const ig = asm('inputs', root, { title: "Entradas", sub: "salidas no gastadas de transacciones anteriores, gastadas enteras" });
    const ins = M.UTXO.ins.map(([who, v], i) => { const c = coin(ig, `Moneda de ${who}: ${M.coins(v)}`, 'red', 0.4 + 0.12 * v / M.SAT); return [c, V(ox - 8, 0.07, -1.6 + 3.2 * i)]; });
    const tg = asm('tx', root, { title: "La transacción", sub: "firmada por Alice: qué monedas gasta y las salidas nuevas" });
    machine(tg, mc, "Transacción", { w: 3.0, h: 2.2, d: 2.6 });
    const og = asm('outputs', root, { title: "Salidas", sub: "salidas nuevas no gastadas, cada una bloqueada a una dirección" });
    const outs = M.UTXO.outs.map(([who, v], i) => { const c = coin(og, `${who}: ${M.coins(v)}`, 'blue', 0.4 + 0.12 * v / M.SAT); return [c, V(ox + 8, 0.07, -1.6 + 3.2 * i)]; });
    const fg = asm('fee', root, { title: "La comisión", sub: "entradas menos salidas: se la queda el minero que la incluye" });
    const fee = coin(fg, `Fee: ${M.coins(M.FEE)}`, 'paper', 0.3);
    let st = M.utxoAt(0);
    labels.push(...M.UTXO.ins.map(([who, v], i) => mark(`${esc(who)} ${M.coins(v)}`, () => ins[i][1].clone().add(V(-1.4, 1.0, 0)), "val en rojo")),
      ...M.UTXO.outs.map(([who, v], i) => live(() => (st.make > 0.5 ? outs[i][1].clone().add(V(-0.8, 1.0, 0)) : null), () => B(`${esc(who)} ${M.coins(v)}`), 'val')),
      live(() => (st.make > 0.5 ? V(ox, 0.9, 3.2) : null), () => `fee ${M.coins(M.FEE)}`, 'val'),
      mark(`entrada ${M.coins(M.IN_SUM)} = salida ${M.coins(M.OUT_SUM)} + comisión ${M.coins(M.FEE)}`, () => V(ox - 4.4, 3.4, 0), 'val'));
    ups.push(s => {
      st = M.utxoAt(M.T(s, 'utxo'));
      ins.forEach(([c, p]) => { c.position.lerpVectors(p, mc.clone().add(V(-1.2, 1.1, 0)), st.consume); scaleIn(c, (1 - ss01(st.consume)) * st.fade); });
      outs.forEach(([c, p]) => { c.position.lerpVectors(mc.clone().add(V(1.2, 1.1, 0)), p, st.make); scaleIn(c, st.make > 0.02 ? st.fade : 0); });
      fee.position.lerpVectors(mc.clone().add(V(0, 0.3, 1.0)), V(ox, 0.07, 2.4), st.make); scaleIn(fee, st.make > 0.02 ? st.fade : 0);
    });
  }
  function ss01(u) { return u > 0.95 ? (u - 0.95) * 20 : 0; }

  // ---------- 3.2 a P2PKH script, run on a stack ----------
  {
    const ox = ST.script, sx = ox + 3.2, n = M.SCRIPT.length;
    const cg = asm('code', root, { title: "El script", sub: "el script de desbloqueo de quien gasta, luego el script de bloqueo de la salida" });
    const bc = V(ox - 5.4, 3.2, -1); board(cg, bc, 7.4, 5.0, "Script");
    const sg = asm('stack', root, { title: "La chimenea", sub: "cada operación apila o desapila" });
    part(sg, box(3.4, 0.2, 2.2, 0.04), { pal: 'board', tone: 'faint', name: "Fondo de la pila", pos: [sx, 0.1, -1] });
    const tiles = Array.from({ length: 5 }, (_, i) => moved(part(sg, box(3.0, 0.6, 1.8, 0.05), { pal: 'paper', tone: 'mid', name: `Posición ${i + 1} de la pila`, pos: [sx, 0.5 + 0.7 * i, -1] })));
    let st = M.scriptAt(0);
    const now = () => M.RUN_OK.trace[Math.max(0, st.step - 1)][1];
    labels.push(mark('script', () => V(bc.x - 3.4, bc.y + 2.2, bc.z), 'board'), mark('stack', () => V(sx + 1.8, 0.4, -1), 'mark'),
      ...rows(n, bc.x - 3.2, bc.y + 1.5, bc.z, 0.48, i => { const s = esc(M.SCRIPT[i]), c = i < M.UNLOCK ? B(s) : s; return i === st.step - 1 ? `<span class="now">${s}</span>` : c; }),
      ...tiles.map((t, i) => live(() => (i < (st.step ? now().length : 0) ? V(sx - 1.3, 0.5 + 0.7 * i, -0.05) : null), () => { const v = now()[i] ?? ''; return v === 'TRUE' ? B(v) : esc(v); }, 'val')),
      live(() => (st.step === n ? V(sx + 1.8, 1.4, -1) : null), () => B("válido: la moneda puede gastarse"), 'val'));
    ups.push(s => { st = M.scriptAt(M.T(s, 'script')); const k = st.step ? now().length : 0; tiles.forEach((t, i) => { t.visible = i < k; t.material = st.step === n ? MAT.blue() : i === k - 1 ? MAT.red() : MAT.paper(); }); });
  }

  // ---------- 3.3 the account model: two balances, a nonce, a replay refused ----------
  {
    const ox = ST.account, a = V(ox - 6, 0, 0), b = V(ox + 6, 0, 0), A = M.ACCT;
    const ag = asm('accounts', root, { title: "Cuentas", sub: "cada una con un saldo y un nonce, el conteo de transacciones que ha enviado" });
    const ba = moved(part(ag, box(2.4, 1, 2.4, 0.06), { pal: 'paper', tone: 'mid', name: "La cuenta de Alice", pos: [a.x, 0.5, 0] }));
    const bb = moved(part(ag, box(2.4, 1, 2.4, 0.06), { pal: 'paper', tone: 'mid', name: "La cuenta de Bob", pos: [b.x, 0.5, 0] }));
    link(ag, V(a.x + 1.4, 0.2, 0), V(b.x - 1.4, 0.2, 0), "Transferencia");
    const tg = asm('acctx', root, { title: "La transacción", sub: `de Alice a Bob, ${M.coins(A.send)} monedas, nonce ${A.nonce}` });
    const tk = token(tg, `Transferencia de ${M.coins(A.send)}, nonce ${A.nonce}`, 'red', [0.9, 0.36, 0.6]);
    const rg = asm('replay', root, { title: "Una repetición", sub: "la misma transacción firmada enviada de nuevo: su nonce ya se usó" });
    const rp = token(rg, "Copia repetida", 'dark', [0.9, 0.36, 0.6]);
    let st = M.accountAt(0);
    const h = v => 0.4 + 2.2 * v / (10 * M.SAT);
    labels.push(live(() => a.clone().add(V(-1.4, h(st.applied ? M.AFTER.alice : A.alice) + 0.6, 0)), () => `Alice ${M.coins(st.applied ? M.AFTER.alice : A.alice)} · nonce ${st.applied ? M.AFTER.nonce : A.nonce}`, 'val'),
      live(() => b.clone().add(V(-1.2, h(st.applied ? M.AFTER.bob : A.bob) + 0.6, 0)), () => (st.applied ? B(`Bob ${M.coins(M.AFTER.bob)}`) : `Bob ${M.coins(A.bob)}`), 'val'),
      live(() => (st.replay > 0.9 ? V(ox - 1, 1.6, 1.2) : null), () => R(`nonce ${A.nonce} ya usado: rechazada`), 'val'));
    ups.push(s => {
      st = M.accountAt(M.T(s, 'account'));
      const ha = h(st.applied ? M.AFTER.alice : A.alice), hb = h(st.applied ? M.AFTER.bob : A.bob);
      ba.scale.set(1, ha, 1); ba.position.y = ha / 2; bb.scale.set(1, hb, 1); bb.position.y = hb / 2;
      tk.position.lerpVectors(V(a.x + 1.4, PH, 0), V(b.x - 1.4, PH, 0), st.send); scaleIn(tk, st.send > 0.01 && st.send < 0.99 ? 1 : 0);
      rp.position.lerpVectors(V(a.x + 1.4, PH, 0.6), V(ox, PH, 0.6), st.replay); rp.position.y -= Math.max(0, st.replay - 0.9) * 3; scaleIn(rp, st.replay > 0.01 ? st.fade : 0);
    });
  }

  // ---------- 3.4 the genesis block's header: six fields, 80 bytes, hashed twice ----------
  {
    const ox = ST.header, sc = 0.28, gap = 0.25, W = M.FIELDS.reduce((s, [, b]) => s + b * sc + gap, -gap);
    const hg = asm('header', root, { title: "El encabezado del bloque", sub: `${M.HEADER_BYTES} bytes: seis campos` });
    let x = ox - W / 2;
    const fx = M.FIELDS.map(([nm, b]) => { const c = x + b * sc / 2; x += b * sc + gap; return [c, b * sc]; });
    const slabs = fx.map(([c, w], i) => moved(part(hg, box(w, 0.6, 2.2, 0.05), { pal: 'paper', tone: 'mid', name: `${M.FIELDS[i][0]}: ${M.FIELDS[i][1]} bytes`, pos: [c, 0.3, 0] })));
    const dg = asm('hdrhash', root, { title: "El hash del bloque", sub: "SHA-256 de SHA-256 de los 80 bytes del encabezado" });
    const hb = V(ox, 3.6, -2.4); board(dg, hb, 14.4, 1.6, "Hash del bloque");
    const G = M.GENESIS, vals = [`${G.version}`, `${G.prev.slice(0, 12)}…`, `${G.root.slice(0, 12)}…`, M.GENESIS_DATE, `0x${G.bits.toString(16)}`, `${G.nonce}`];
    let st = M.headerAt(0);
    labels.push(...fx.map(([c, w], i) => mark(`${esc(M.FIELDS[i][0])}<br>${M.FIELDS[i][1]} bytes`, () => V(c - w / 2 + (i > 2 ? (i - 3) * 0.5 : 0), 0.75 - (i > 2 ? (i - 3) * 0.75 : 0), 1.3), 'val')),
      ...fx.map(([c, w], i) => live(() => (i <= st.field ? V(c - w / 2, 0.7 + (i > 2 ? (i - 3) * 0.6 : 0), -1.5) : null), () => (i === st.field && !st.hash ? R(esc(vals[i])) : esc(vals[i])), 'val')),
      mark("hash del bloque génesis", () => V(hb.x - 7, hb.y + 1.1, hb.z), 'board'),
      live(() => V(hb.x - 6.8, hb.y, hb.z + 0.1), () => (st.hash ? `${R(M.GENESIS_HASH.slice(0, M.ZEROS))}${M.GENESIS_HASH.slice(M.ZEROS)}` : ''), 'code'));
    ups.push(s => { st = M.headerAt(M.T(s, 'header')); slabs.forEach((m, i) => { m.material = st.hash ? MAT.blue() : i === st.field ? MAT.red() : i < st.field ? MAT.paper() : MAT.paper(); m.visible = st.hash || i <= st.field; }); });
  }

  // ---------- 3.5 four blocks chained by header hashes; one transaction edited ----------
  {
    const ox = ST.blocks, n = M.BLOCKS.length, gap = 7.4, xs = Array.from({ length: n }, (_, i) => ox - (n - 1) * gap / 2 + i * gap);
    const bg = asm('chain', root, { title: "La cadena", sub: "cada encabezado guarda el hash del encabezado anterior y su propia raíz de Merkle" });
    const sl = xs.map((x, i) => slab(bg, V(x, 0, 0), `Bloque ${i + 1}`, { w: 5.0, d: 3.6 }));
    const pg = asm('prevs', root, { title: "Punteros al bloque anterior", sub: "el hash del bloque anterior, guardado en el encabezado" });
    const ptr = xs.slice(1).map((x, i) => link(pg, V(xs[i] + 2.5, 0.3, 0), V(x - 2.5, 0.3, 0), `Bloque ${i + 2} → bloque ${i + 1}`, 'blue', 0.07));
    const eg = asm('edited', root, { title: "La transacción editada", sub: `“${M.BLOCKS[M.EDIT.b][M.EDIT.i]}” cambió a “${M.EDIT.to}”` });
    const pen = token(eg, "La edición", 'red', [0.6, 0.6, 0.6]);
    let st = M.blocksAt(0);
    const on = () => st.edit > 0.5, ch = i => on() && i >= M.EDIT.b && st.wave >= i - M.EDIT.b;
    labels.push(...xs.flatMap((x, i) => [
      mark(`block ${i + 1}`, () => V(x - 2.3, 0.8, -2.1), 'board'),
      live(() => V(x - 2.2, 0.62, -0.7), () => `prev ${i && ch(i - 1) ? R(M.HDR[i].prev.slice(0, 8)) : B(M.HDR[i].prev.slice(0, 8))}`, 'val'),
      live(() => V(x - 2.2, 0.62, 0.0), () => `root ${ch(i) ? R(M.HDR_T[i].root.slice(0, 8)) : M.HDR[i].root.slice(0, 8)}`, 'val'),
      live(() => V(x - 2.2, 0.62, 0.7), () => M.BLOCKS[i].map((t, j) => (on() && i === M.EDIT.b && j === M.EDIT.i ? R(esc(M.EDIT.to)) : esc(t))).join(' · '), 'val'),
      live(() => V(x - 2.2, 0.62, 1.4), () => `hash ${ch(i) ? R(M.HDR_T[i].hash.slice(0, 8)) : M.HDR[i].hash.slice(0, 8)}`, 'val')]));
    ups.push(s => {
      st = M.blocksAt(M.T(s, 'blocks'));
      pen.position.set(xs[M.EDIT.b] - 1.6, 1.4, 2.4); scaleIn(pen, st.edit);
      ptr.forEach((p, j) => { p.material = ch(j) && st.wave >= j + 1 - M.EDIT.b ? MAT.red() : MAT.blue(); });
      sl.forEach((g, i) => { g.children[1].material = ch(i) ? MAT.red() : MAT.paper(); });
    });
  }

  // ---------- 3.6 the mempool: transactions by fee rate, a block filled, a double spend dropped ----------
  {
    const ox = ST.mempool, P = M.POOL, pool = V(ox - 6, 0, 0), blk = V(ox + 6, 0, 0), u = 0.0026;
    const mg = asm('pool', root, { title: "La mempool", sub: "transacciones válidas a la espera de un bloque" });
    part(mg, box(8.4, 0.1, 7.2, 0.03), { pal: 'board', tone: 'faint', name: "Mempool", pos: [pool.x, 0.05, 0] });
    const dg = asm('double', root, { title: "El doble gasto", sub: `${M.CONFLICT[0]} y ${M.CONFLICT[1]} gastan la misma moneda: solo una puede estar en la cadena` });
    const home = P.map((_, i) => V(pool.x - 3 + (i % 3) * 3, 0, -2.4 + Math.floor(i / 3) * 2.4));
    const txs = P.map(([id, rate, size], i) => moved(part(M.CONFLICT.includes(id) ? dg : mg, box(1.8, 0.3 + rate * 0.012, size * u * 1.6, 0.05), { pal: M.CONFLICT.includes(id) ? 'red' : 'paper', tone: 'mid', name: `${id}: ${rate} sat/vB, ${size} vB`, pos: [home[i].x, 0.15 + rate * 0.006, home[i].z] })));
    const bg = asm('newblock', root, { title: "El siguiente bloque", sub: `se llena primero con la mayor tasa de comisión, hasta ${M.CAP} vB en esta figura` });
    part(bg, box(4.0, 0.1, 7.2, 0.03), { pal: 'blue', tone: 'lo', name: "Espacio del bloque", pos: [blk.x, 0.05, 0] });
    let st = M.mempoolAt(0);
    const order = M.BLOCK.inBlock.map(t => P.findIndex(p => p[0] === t[0]));
    let z = -3.4; const slot = order.map(i => { const d = P[i][2] * u * 1.6, c = z + d / 2; z += d + 0.1; return c; });
    labels.push(...P.map(([id, rate], i) => live(() => txs[i].position.clone().add(V(-0.8, 0.5 + rate * 0.006, 0)), () => (id === M.LOSER && st.drop > 0.5 ? R(`${id} ✕`) : `${id} ${rate}`), 'val')),
      mark("mempool (sat/vB)", () => V(pool.x - 4, 0.3, 4.2), 'board'), mark("siguiente bloque", () => V(blk.x - 2, 0.3, 4.2), 'board'));
    ups.push(s => {
      st = M.mempoolAt(M.T(s, 'mempool'));
      txs.forEach((m, i) => {
        const k = order.indexOf(i), y = 0.15 + P[i][1] * 0.006;
        if (k >= 0 && k < st.pick) m.position.set(blk.x, y, slot[k]); else m.position.set(home[i].x, y, home[i].z);
        if (P[i][0] === M.LOSER) { m.position.y = y - st.drop * 1.2; m.material = st.drop > 0.5 ? MAT.grey() : MAT.red(); scaleIn(m, 1 - st.drop * 0.6); }
        else m.material = k >= 0 && k < st.pick ? MAT.blue() : M.CONFLICT.includes(P[i][0]) ? MAT.red() : MAT.paper();
      });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
