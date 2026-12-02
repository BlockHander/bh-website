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
    const ng = asm('nodes', root, { title: "Các nút", sub: `${M.NODES} máy tính, mỗi máy giữ một bản sao đầy đủ của sổ cái` });
    const copies = [];
    for (let i = 0; i < M.NODES; i++) {
      const p = at(i); part(ng, box(1.8, 0.5, 1.4, 0.06), { pal: 'paper', tone: 'mid', name: `Nút ${i + 1}`, pos: [p.x, 0.25, p.z] });
      for (let k = 0; k < 3; k++) part(ng, box(1.2, 0.22, 0.9, 0.04), { pal: 'base', tone: 'lo', name: `Nút ${i + 1}: bản sao chuỗi của nó`, pos: [p.x, 0.62 + 0.26 * k, p.z] });
      copies.push(moved(part(ng, box(1.2, 0.22, 0.9, 0.04), { pal: 'red', tone: 'mid', name: `Nút ${i + 1}: khoản thanh toán mới`, pos: [p.x, 1.4, p.z] })));
      for (const j of [i + 1, i + 3]) link(ng, V(p.x, 0.15, p.z), V(at(j % M.NODES).x, 0.15, at(j % M.NODES).z), "Liên kết ngang hàng", 'dark', 0.03);
    }
    const tg = asm('payment', root, { title: "Một khoản thanh toán", sub: "được một nút phát đi, chuyển tiếp cho đến khi mọi nút đều có" });
    const tok = Array.from({ length: M.NODES }, (_, i) => token(tg, "Khoản thanh toán, đang được chuyển tiếp", 'red', [0.5, 0.34, 0.34]));
    labels.push(mark("nút của người gửi", () => at(0).add(V(0.6, 1.9, 0)), 'mark'));
    ups.push(s => {
      const st = M.ledgerAt(M.T(s, 'ledger'));
      tok.forEach((t, i) => { const hop = Math.min(i, M.NODES - i), reach = st.spread * (M.NODES / 2) - hop + 1; t.position.lerpVectors(at(0).setY(PH + 0.4), at(i).setY(PH + 0.4), Math.min(1, Math.max(0, reach))); scaleIn(t, i && reach > 0 && reach < 1 ? st.fade : 0); });
      copies.forEach((c, i) => { const hop = Math.min(i, M.NODES - i); scaleIn(c, st.spread * (M.NODES / 2) - hop + 1 >= 1 ? st.fade : 0); });
    });
  }

  // ---------- 3.1 UTXO: two coins in, payment and change out, the rest is the fee ----------
  {
    const ox = ST.utxo, mc = V(ox, 0, 0);
    const ig = asm('inputs', root, { title: "Đầu vào", sub: "các đầu ra chưa chi của những giao dịch trước, được chi trọn vẹn" });
    const ins = M.UTXO.ins.map(([who, v], i) => { const c = coin(ig, `coin của ${who}: ${M.coins(v)}`, 'red', 0.4 + 0.12 * v / M.SAT); return [c, V(ox - 8, 0.07, -1.6 + 3.2 * i)]; });
    const tg = asm('tx', root, { title: "Giao dịch", sub: "do Alice ký: nó chi những coin nào, và các đầu ra mới" });
    machine(tg, mc, "Giao dịch", { w: 3.0, h: 2.2, d: 2.6 });
    const og = asm('outputs', root, { title: "Đầu ra", sub: "các đầu ra chưa chi mới, mỗi đầu ra bị khóa vào một địa chỉ" });
    const outs = M.UTXO.outs.map(([who, v], i) => { const c = coin(og, `${who}: ${M.coins(v)}`, 'blue', 0.4 + 0.12 * v / M.SAT); return [c, V(ox + 8, 0.07, -1.6 + 3.2 * i)]; });
    const fg = asm('fee', root, { title: "Phí", sub: "đầu vào trừ đầu ra: do thợ đào đưa giao dịch vào khối giữ" });
    const fee = coin(fg, `Fee: ${M.coins(M.FEE)}`, 'paper', 0.3);
    let st = M.utxoAt(0);
    labels.push(...M.UTXO.ins.map(([who, v], i) => mark(`${esc(who)} ${M.coins(v)}`, () => ins[i][1].clone().add(V(-1.4, 1.0, 0)), "val màu đỏ")),
      ...M.UTXO.outs.map(([who, v], i) => live(() => (st.make > 0.5 ? outs[i][1].clone().add(V(-0.8, 1.0, 0)) : null), () => B(`${esc(who)} ${M.coins(v)}`), 'val')),
      live(() => (st.make > 0.5 ? V(ox, 0.9, 3.2) : null), () => `fee ${M.coins(M.FEE)}`, 'val'),
      mark(`vào ${M.coins(M.IN_SUM)} = ra ${M.coins(M.OUT_SUM)} + phí ${M.coins(M.FEE)}`, () => V(ox - 4.4, 3.4, 0), 'val'));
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
    const cg = asm('code', root, { title: "Script", sub: "script mở khóa của người chi, rồi script khóa của đầu ra" });
    const bc = V(ox - 5.4, 3.2, -1); board(cg, bc, 7.4, 5.0, "Viết tay");
    const sg = asm('stack', root, { title: "Ống khói", sub: "mỗi thao tác đẩy vào hoặc lấy ra" });
    part(sg, box(3.4, 0.2, 2.2, 0.04), { pal: 'board', tone: 'faint', name: "Đáy ngăn xếp", pos: [sx, 0.1, -1] });
    const tiles = Array.from({ length: 5 }, (_, i) => moved(part(sg, box(3.0, 0.6, 1.8, 0.05), { pal: 'paper', tone: 'mid', name: `Ô ngăn xếp ${i + 1}`, pos: [sx, 0.5 + 0.7 * i, -1] })));
    let st = M.scriptAt(0);
    const now = () => M.RUN_OK.trace[Math.max(0, st.step - 1)][1];
    labels.push(mark('script', () => V(bc.x - 3.4, bc.y + 2.2, bc.z), 'board'), mark('stack', () => V(sx + 1.8, 0.4, -1), 'mark'),
      ...rows(n, bc.x - 3.2, bc.y + 1.5, bc.z, 0.48, i => { const s = esc(M.SCRIPT[i]), c = i < M.UNLOCK ? B(s) : s; return i === st.step - 1 ? `<span class="now">${s}</span>` : c; }),
      ...tiles.map((t, i) => live(() => (i < (st.step ? now().length : 0) ? V(sx - 1.3, 0.5 + 0.7 * i, -0.05) : null), () => { const v = now()[i] ?? ''; return v === 'TRUE' ? B(v) : esc(v); }, 'val')),
      live(() => (st.step === n ? V(sx + 1.8, 1.4, -1) : null), () => B("hợp lệ: coin được chi"), 'val'));
    ups.push(s => { st = M.scriptAt(M.T(s, 'script')); const k = st.step ? now().length : 0; tiles.forEach((t, i) => { t.visible = i < k; t.material = st.step === n ? MAT.blue() : i === k - 1 ? MAT.red() : MAT.paper(); }); });
  }

  // ---------- 3.3 the account model: two balances, a nonce, a replay refused ----------
  {
    const ox = ST.account, a = V(ox - 6, 0, 0), b = V(ox + 6, 0, 0), A = M.ACCT;
    const ag = asm('accounts', root, { title: "Tài khoản", sub: "mỗi tài khoản có một số dư và một nonce, số giao dịch nó đã gửi" });
    const ba = moved(part(ag, box(2.4, 1, 2.4, 0.06), { pal: 'paper', tone: 'mid', name: "Tài khoản của Alice", pos: [a.x, 0.5, 0] }));
    const bb = moved(part(ag, box(2.4, 1, 2.4, 0.06), { pal: 'paper', tone: 'mid', name: "Tài khoản của Bob", pos: [b.x, 0.5, 0] }));
    link(ag, V(a.x + 1.4, 0.2, 0), V(b.x - 1.4, 0.2, 0), "Lần chuyển");
    const tg = asm('acctx', root, { title: "Giao dịch", sub: `từ Alice cho Bob, ${M.coins(A.send)} coin, nonce ${A.nonce}` });
    const tk = token(tg, `Chuyển ${M.coins(A.send)}, nonce ${A.nonce}`, 'red', [0.9, 0.36, 0.6]);
    const rg = asm('replay', root, { title: "Một lần phát lại", sub: "cùng giao dịch đã ký được gửi lại: nonce của nó đã được dùng" });
    const rp = token(rg, "Bản sao phát lại", 'dark', [0.9, 0.36, 0.6]);
    let st = M.accountAt(0);
    const h = v => 0.4 + 2.2 * v / (10 * M.SAT);
    labels.push(live(() => a.clone().add(V(-1.4, h(st.applied ? M.AFTER.alice : A.alice) + 0.6, 0)), () => `Alice ${M.coins(st.applied ? M.AFTER.alice : A.alice)} · nonce ${st.applied ? M.AFTER.nonce : A.nonce}`, 'val'),
      live(() => b.clone().add(V(-1.2, h(st.applied ? M.AFTER.bob : A.bob) + 0.6, 0)), () => (st.applied ? B(`Bob ${M.coins(M.AFTER.bob)}`) : `Bob ${M.coins(A.bob)}`), 'val'),
      live(() => (st.replay > 0.9 ? V(ox - 1, 1.6, 1.2) : null), () => R(`nonce ${A.nonce} đã dùng: bị từ chối`), 'val'));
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
    const hg = asm('header', root, { title: "Tiêu đề khối", sub: `${M.HEADER_BYTES} byte: sáu trường` });
    let x = ox - W / 2;
    const fx = M.FIELDS.map(([nm, b]) => { const c = x + b * sc / 2; x += b * sc + gap; return [c, b * sc]; });
    const slabs = fx.map(([c, w], i) => moved(part(hg, box(w, 0.6, 2.2, 0.05), { pal: 'paper', tone: 'mid', name: `${M.FIELDS[i][0]}: ${M.FIELDS[i][1]} byte`, pos: [c, 0.3, 0] })));
    const dg = asm('hdrhash', root, { title: "Giá trị băm khối", sub: "SHA-256 của SHA-256 của 80 byte tiêu đề" });
    const hb = V(ox, 3.6, -2.4); board(dg, hb, 14.4, 1.6, "Giá trị băm khối");
    const G = M.GENESIS, vals = [`${G.version}`, `${G.prev.slice(0, 12)}…`, `${G.root.slice(0, 12)}…`, M.GENESIS_DATE, `0x${G.bits.toString(16)}`, `${G.nonce}`];
    let st = M.headerAt(0);
    labels.push(...fx.map(([c, w], i) => mark(`${esc(M.FIELDS[i][0])}<br>${M.FIELDS[i][1]} byte`, () => V(c - w / 2 + (i > 2 ? (i - 3) * 0.5 : 0), 0.75 - (i > 2 ? (i - 3) * 0.75 : 0), 1.3), 'val')),
      ...fx.map(([c, w], i) => live(() => (i <= st.field ? V(c - w / 2, 0.7 + (i > 2 ? (i - 3) * 0.6 : 0), -1.5) : null), () => (i === st.field && !st.hash ? R(esc(vals[i])) : esc(vals[i])), 'val')),
      mark("giá trị băm khối genesis", () => V(hb.x - 7, hb.y + 1.1, hb.z), 'board'),
      live(() => V(hb.x - 6.8, hb.y, hb.z + 0.1), () => (st.hash ? `${R(M.GENESIS_HASH.slice(0, M.ZEROS))}${M.GENESIS_HASH.slice(M.ZEROS)}` : ''), 'code'));
    ups.push(s => { st = M.headerAt(M.T(s, 'header')); slabs.forEach((m, i) => { m.material = st.hash ? MAT.blue() : i === st.field ? MAT.red() : i < st.field ? MAT.paper() : MAT.paper(); m.visible = st.hash || i <= st.field; }); });
  }

  // ---------- 3.5 four blocks chained by header hashes; one transaction edited ----------
  {
    const ox = ST.blocks, n = M.BLOCKS.length, gap = 7.4, xs = Array.from({ length: n }, (_, i) => ox - (n - 1) * gap / 2 + i * gap);
    const bg = asm('chain', root, { title: "Chuỗi điều kiện", sub: "mỗi tiêu đề chứa giá trị băm của tiêu đề trước và gốc Merkle của chính nó" });
    const sl = xs.map((x, i) => slab(bg, V(x, 0, 0), `Khối ${i + 1}`, { w: 5.0, d: 3.6 }));
    const pg = asm('prevs', root, { title: "Con trỏ khối trước", sub: "giá trị băm của khối trước, lưu trong tiêu đề" });
    const ptr = xs.slice(1).map((x, i) => link(pg, V(xs[i] + 2.5, 0.3, 0), V(x - 2.5, 0.3, 0), `Khối ${i + 2} → khối ${i + 1}`, 'blue', 0.07));
    const eg = asm('edited', root, { title: "Giao dịch bị sửa", sub: `“${M.BLOCKS[M.EDIT.b][M.EDIT.i]}” đổi thành “${M.EDIT.to}”` });
    const pen = token(eg, "Lần sửa", 'red', [0.6, 0.6, 0.6]);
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
    const mg = asm('pool', root, { title: "Mempool", sub: "các giao dịch hợp lệ chờ một khối" });
    part(mg, box(8.4, 0.1, 7.2, 0.03), { pal: 'board', tone: 'faint', name: "Mempool", pos: [pool.x, 0.05, 0] });
    const dg = asm('double', root, { title: "Chi tiêu kép", sub: `${M.CONFLICT[0]} và ${M.CONFLICT[1]} chi cùng một coin: chỉ một giao dịch được nằm trong chuỗi` });
    const home = P.map((_, i) => V(pool.x - 3 + (i % 3) * 3, 0, -2.4 + Math.floor(i / 3) * 2.4));
    const txs = P.map(([id, rate, size], i) => moved(part(M.CONFLICT.includes(id) ? dg : mg, box(1.8, 0.3 + rate * 0.012, size * u * 1.6, 0.05), { pal: M.CONFLICT.includes(id) ? 'red' : 'paper', tone: 'mid', name: `${id}: ${rate} sat/vB, ${size} vB`, pos: [home[i].x, 0.15 + rate * 0.006, home[i].z] })));
    const bg = asm('newblock', root, { title: "Khối kế tiếp", sub: `được lấp theo mức phí cao nhất trước, tối đa ${M.CAP} vB trong hình này` });
    part(bg, box(4.0, 0.1, 7.2, 0.03), { pal: 'blue', tone: 'lo', name: "Không gian khối", pos: [blk.x, 0.05, 0] });
    let st = M.mempoolAt(0);
    const order = M.BLOCK.inBlock.map(t => P.findIndex(p => p[0] === t[0]));
    let z = -3.4; const slot = order.map(i => { const d = P[i][2] * u * 1.6, c = z + d / 2; z += d + 0.1; return c; });
    labels.push(...P.map(([id, rate], i) => live(() => txs[i].position.clone().add(V(-0.8, 0.5 + rate * 0.006, 0)), () => (id === M.LOSER && st.drop > 0.5 ? R(`${id} ✕`) : `${id} ${rate}`), 'val')),
      mark("mempool (sat/vB)", () => V(pool.x - 4, 0.3, 4.2), 'board'), mark("khối kế tiếp", () => V(blk.x - 2, 0.3, 4.2), 'board'));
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
