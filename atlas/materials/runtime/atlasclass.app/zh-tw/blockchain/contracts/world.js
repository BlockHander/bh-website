// The figure: one scene per idea, spread along +x. A contract is a paper machine with its storage as a board on top;
// calls are small tokens; the EVM's stack is a tower of boxes; graphs stand on graph paper; the chain is slabs.
// Color code: red is the subject of the idea: the call in flight, the top of the stack, the base fee, the stolen
// coins, the balance that just changed, the batch posted, Bob's side of the channel. Blue is the second quantity:
// gas spent, the honest side, the base chain, Alice's side. Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, live, R, B, moved, scaleIn, board, slab, machine, token, coin, link, swarm } from '../figs.js';
import * as M from './model.js';

export const ST = { counter: 0, evm: 40, fee: 80, reenter: 120, token: 160, rollup: 200, channel: 240 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a counter contract, called three times ----------
  {
    const ox = ST.counter, mc = V(ox + 3, 0, 0), cz = i => -3 + i * 3, cx = ox - 7;
    const cg = asm('contract', root, { title: "合約", sub: "位於某個位址的程式碼與儲存空間；只在被呼叫時執行" });
    machine(cg, mc, "計數器合約", { w: 4, h: 2.4, d: 3 });
    const sg = asm('storage', root, { title: "儲存", sub: "在兩次呼叫之間保留在鏈上：這裡是一個數字" });
    board(sg, V(mc.x, 3.6, 0), 3.4, 1.6, "儲存空間：count");
    const kg = asm('callers', root, { title: "呼叫者", sub: "各自發送一筆呼叫 increment() 的交易" });
    M.CALLS.forEach((c, i) => slab(kg, V(cx, 0, cz(i)), `${c} 的交易`, { w: 2.4, d: 1.8 }));
    const tg = asm('call', root, { title: "一次呼叫", sub: "increment(): count = count + 1" });
    const tok = token(tg, "對 increment() 的呼叫", 'red', [0.6, 0.4, 0.6]);
    let st = M.counterAt(0);
    labels.push(...M.CALLS.map((c, i) => mark(c, () => V(cx - 0.6, 0.8, cz(i) + 1.2), 'val')),
      live(() => V(mc.x - 1.4, 4.9, 0.2), () => `count = ${st.count}`, "val 紅色"), mark('increment()', () => V(mc.x - 1.4, 1.4, 1.7), 'code'));
    ups.push(s => {
      st = M.counterAt(M.T(s, 'counter'));
      const i = Math.min(M.CALLS.length - 1, Math.floor(st.k)), f = M.frac(st.k);
      tok.position.lerpVectors(V(cx + 1.2, 0.6, cz(i)), V(mc.x - 2, 1.2, 0), smoothstep(f)); scaleIn(tok, st.k < M.CALLS.length && f < 0.9 ? 1 : 0);
    });
  }

  // ---------- 6.1 the EVM: the program on a board, the stack as a tower, gas as a growing bar ----------
  {
    const ox = ST.evm, px = ox - 7, sx = ox + 1, gx = ox + 6;
    const pg = asm('program', root, { title: "位元組碼", sub: "每一步一個運算碼；這一段計算 (2 + 3) × 4" });
    board(pg, V(px, 2.6, -1), 5, 4.6, "程式");
    const kg = asm('stack', root, { title: "煙囪", sub: "256 位元的字；運算碼彈出輸入並推入結果" });
    part(kg, box(2.2, 0.2, 2.2, 0.03), { pal: 'board', tone: 'lo', name: "堆疊底部", pos: [sx, 0.1, 0] });
    const cells = Array.from({ length: 3 }, (_, i) => moved(part(kg, box(1.8, 0.8, 1.6, 0.05), { pal: 'paper', tone: 'mid', name: "一個堆疊字", pos: [sx, 0.62 + i * 0.86, 0] })));
    const tops = Array.from({ length: 3 }, (_, i) => moved(part(kg, box(1.8, 0.8, 1.6, 0.05), { pal: 'red', tone: 'mid', name: "堆疊頂部", pos: [sx, 0.62 + i * 0.86, 0] })));
    const gg = asm('gas', root, { title: "氣體", sub: "每個運算碼都有固定成本；全部由發送者支付" });
    const gbar = moved(part(gg, box(1, 1, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: "已用 gas", pos: [gx, 0, 0] }));
    let st = M.evmAt(0);
    labels.push(...M.PROG.map(([op, a], i) => live(() => V(px - 2, 4.4 - i * 0.8, -0.9), () => (i === st.k ? R(`▸ ${op}${a === undefined ? '' : ' ' + a}`) : `  ${op}${a === undefined ? '' : ' ' + a}`), 'code')),
      ...[0, 1, 2].map(i => live(() => (i < M.TRACE[st.k].stack.length ? V(sx - 0.2, 0.62 + i * 0.86, 0.9) : null), () => `${M.TRACE[st.k].stack[i] ?? ''}`, 'val')),
      live(() => V(gx - 0.6, M.TRACE[st.k].gas * 0.2 + 0.5, 0), () => B(`${M.TRACE[st.k].gas} gas`), 'val'));
    ups.push(s => {
      st = M.evmAt(M.T(s, 'evm'));
      const n = M.TRACE[st.k].stack.length;
      cells.forEach((c, i) => { c.visible = i < n - 1; }); tops.forEach((c, i) => { c.visible = i === n - 1; });
      const h = M.TRACE[st.k].gas * 0.2; gbar.scale.set(1, h, 1); gbar.position.y = h / 2;
    });
  }

  // ---------- 6.2 the base fee rising through full blocks and falling through empty ones ----------
  {
    const ox = ST.fee, n = M.FULL.length, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, n], y: [0, 20], unit: [1.6, 0.32], grid: [1, 2], ticks: [1, 5], axes: true });
    const fg = asm('basefee', root, { title: "基本費用", sub: "每 gas 多少 gwei，由協定設定並被銷毀" });
    const br = bars(Bd, fg, n, { pal: 'red', name: "基本費用", opacity: 0.9 });
    const tg = asm('fullness', root, { title: "每個區塊有多滿", sub: "超過上限一半會使下一個基本費用上升；低於一半則使其下降" });
    const fb = bars(Bd, tg, n, { pal: 'blue', name: "已用 gas，佔上限的比例" });
    let st = M.feeAt(0);
    labels.push(...Bd.tickLabels({ xName: 'block', yName: 'gwei' }),
      ...M.FULL.map((f, i) => live(() => (i < st.n ? Bd.P(i + 0.1, -1.6) : null), () => `${Math.round(f * 100)}%`, 'tick')),
      live(() => Bd.P(Math.min(st.n, n) - 0.9, M.BASES[st.n - 1] + 2.2), () => R(`${M.BASES[st.n - 1].toFixed(2)}`), 'val'));
    ups.push(s => {
      st = M.feeAt(M.T(s, 'fee'));
      br.set(M.BASES.slice(0, n).map((b, i) => (i < st.n ? [i + 0.15, i + 0.6, b] : null)));
      fb.set(M.FULL.map((f, i) => (i < st.n ? [i + 0.62, i + 0.85, f * 4] : null)));
    });
  }

  // ---------- 6.3 reentrancy: the attacker's contract calls withdraw() again before the vault updates ----------
  {
    const ox = ST.reenter, vx = ox + 5, ax = ox - 5;
    const vg = asm('vault', root, { title: "有漏洞的金庫", sub: "先發送以太幣，之後才把餘額歸零" });
    machine(vg, V(vx, 0, 0), "金庫合約", { w: 3.4, h: 2.2, d: 2.8 });
    const ag = asm('attacker', root, { title: "攻擊者的合約", sub: "它的 receive 函數會再次呼叫 withdraw()" });
    machine(ag, V(ax, 0, 0), "攻擊者的合約", { w: 3, h: 1.6, d: 2.4, pal: 'red' });
    const cg = asm('coins', root, { title: "以太幣", sub: `金庫中有 ${M.VAULT} ETH，其中只有 ${M.DEPOSIT} 屬於攻擊者` });
    const coins = Array.from({ length: M.VAULT }, (_, i) => coin(cg, i ? "其他人存入的以太幣" : "攻擊者的存款", i ? 'paper' : 'red', 0.55));
    const lg = asm('loop', root, { title: "循環", sub: "withdraw → 發送 → 接收 → withdraw …，直到金庫被清空" });
    link(lg, V(ax + 1.5, 1.8, 0.5), V(vx - 1.7, 2.6, 0.5), 'withdraw()', 'dark', 0.05); link(lg, V(vx - 1.7, 1.2, -0.5), V(ax + 1.5, 0.9, -0.5), 'send', 'dark', 0.05);
    let st = M.reenterAt(0);
    labels.push(mark('withdraw()', () => V(ox - 1.4, 2.9, 0.5), 'code'), mark("發送，然後 receive()", () => V(ox - 1.8, 0.6, 1.6), 'code'),
      live(() => V(vx - 1, 3.6, 0), () => `金庫：${st.k ? M.DRAIN[st.k - 1] : M.VAULT} ETH`, 'val'),
      live(() => V(ax - 1.2, 3.2, 0), () => R(`已取走：${st.k * M.DEPOSIT} ETH`), 'val'));
    ups.push(s => {
      st = M.reenterAt(M.T(s, 'reenter'));
      coins.forEach((c, i) => { const gone = M.VAULT - 1 - i < st.k; c.position.set(gone ? ax : vx, gone ? 1.67 + 0.15 * (M.VAULT - 1 - i) : 2.27 + 0.15 * i, 0); });
    });
  }

  // ---------- 6.4 a token: one contract's table of balances, changed by transfer() ----------
  {
    const ox = ST.token, n = M.HOLDERS.length, Bd = graphBoard(root, { at: [ox - 6, 0.4, -1], x: [0, n], y: [0, 120], unit: [3.4, 0.05], grid: [1, 10], ticks: [1, 20], axes: true });
    const bg = asm('balances', root, { title: "balanceOf", sub: "代幣合約內從位址對應到數量的映射" });
    const br = bars(Bd, bg, n, { pal: 'blue', name: "一筆餘額" });
    const cg = asm('changed', root, { title: "最後一次轉帳", sub: "transfer(to, amount)：從發送者扣除，加到接收者" });
    const cb = bars(Bd, cg, n, { pal: 'red', name: "被最後一次轉帳改變" });
    let st = M.tokenAt(0);
    labels.push(...M.HOLDERS.map(([h], i) => mark(h, () => Bd.P(i + 0.3, -12), 'val')), mark('balance', () => Bd.P(-0.6, 125), 'tick'),
      ...M.HOLDERS.map((_, i) => live(() => Bd.P(i + 0.35, M.BALS[st.k][i] + 10), () => `${M.BALS[st.k][i]}`, 'val')),
      live(() => Bd.P(0, 145), () => (st.k ? `${M.HOLDERS[M.SENDS[st.k - 1][0]][0]} 發出 transfer(${M.HOLDERS[M.SENDS[st.k - 1][1]][0]}, ${M.SENDS[st.k - 1][2]})` : "尚無轉帳"), 'code'),
      mark(`總供給量 ${M.SUPPLY}`, () => Bd.P(n - 1, 110), 'val blue'));
    ups.push(s => {
      st = M.tokenAt(M.T(s, 'token'));
      const last = st.k ? M.SENDS[st.k - 1] : [];
      br.set(M.BALS[st.k].map((b, i) => (last.slice(0, 2).includes(i) ? null : [i + 0.2, i + 0.8, b])));
      cb.set(M.BALS[st.k].map((b, i) => (last.slice(0, 2).includes(i) ? [i + 0.2, i + 0.8, b] : null)));
    });
  }

  // ---------- 6.5 a rollup: transactions gathered off chain, posted to the base chain a batch at a time ----------
  {
    const ox = ST.rollup, cols = 8, gx = ox - 9, gz = -3, cell = 0.55;
    const rg = asm('l2', root, { title: "Rollup", sub: "在基礎鏈之外執行交易" });
    part(rg, box(cols * cell + 0.6, 0.2, (M.BATCH / cols) * cell * M.BATCHES / 2 + 1, 0.03), { pal: 'board', tone: 'lo', name: "Rollup", pos: [gx + cols * cell / 2 - 0.25, 0.1, gz + 2.6] });
    const tg = asm('txs', root, { title: "Rollup 交易", sub: `每批 ${M.BATCH} 筆` });
    const sw = swarm(tg, box(0.4, 0.3, 0.4, 0.04), M.BATCH * M.BATCHES, { pal: 'paper', tone: 'mid', name: "一筆 Rollup 交易", r: 12 });
    const lg = asm('l1', root, { title: "基礎鏈", sub: "以太坊：每個批次的資料，以及對新狀態的承諾" });
    const lx = i => ox + 1 + i * 3.6;
    for (let i = 0; i < 4; i++) { slab(lg, V(lx(i), 0, 0), `基礎鏈區塊 ${i + 1}`, { w: 2.8, d: 2.2, pal: 'blue' }); if (i) link(lg, V(lx(i - 1) + 1.4, 0.25, 0), V(lx(i) - 1.4, 0.25, 0), "雜湊指標"); }
    const bg = asm('batch', root, { title: "一個批次", sub: "許多交易壓縮成一次張貼" });
    const posts = Array.from({ length: M.BATCHES }, (_, i) => moved(part(bg, box(2.2, 0.3, 1.2, 0.04), { pal: 'red', tone: 'hi', name: `批次 ${i + 1}`, pos: [lx(i + 1), 0.7, 0.2] })));
    let st = M.rollupAt(0);
    labels.push(live(() => V(gx - 0.4, 0.4, gz + 7.8), () => `${Math.floor(st.n)} 筆交易 → ${Math.floor(st.n / M.BATCH)} 個批次`, 'val'),
      mark('rollup', () => V(gx - 0.4, 0.4, gz - 1), 'val'), mark("基礎鏈", () => V(lx(0) - 1, 1.2, 1.4), 'val blue'));
    ups.push(s => {
      st = M.rollupAt(M.T(s, 'rollup'));
      const done = Math.floor(st.n / M.BATCH);
      sw.begin();
      for (let k = done * M.BATCH; k < Math.floor(st.n); k++) { const j = k % M.BATCH; sw.put(gx + (j % cols) * cell, 0.35, gz + Math.floor(j / cols) * cell + 1); }
      sw.end();
      posts.forEach((p, i) => scaleIn(p, i < done ? 1 : 0));
    });
  }

  // ---------- 6.6 a payment channel: a split bar between Alice and Bob, the base chain seeing only open and close ----------
  {
    const ox = ST.channel, L = 12, x0 = ox - L / 2, ax = x0 - 2.4, bx = x0 + L + 2.4;
    const pg = asm('parties', root, { title: "Alice 與 Bob", sub: "雙方各自簽署通道資金的每一次新分配" });
    machine(pg, V(ax, 0, 0), "Alice", { w: 2.2, h: 1.6, d: 2 }); machine(pg, V(bx, 0, 0), "擺錘", { w: 2.2, h: 1.6, d: 2 });
    const cg = asm('split', root, { title: "通道", sub: `鎖定 ${M.CH.alice + M.CH.bob} ETH：藍色為 Alice 的份額，紅色為 Bob 的份額` });
    const aBar = moved(part(cg, box(1, 0.6, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: "Alice 的份額", pos: [0, 0.8, 0] }));
    const bBar = moved(part(cg, box(1, 0.6, 1.2, 0.03), { pal: 'red', tone: 'mid', name: "Bob 的份額", pos: [0, 0.8, 0] }));
    const og = asm('onchain', root, { title: "鏈上", sub: "只有兩筆交易：開啟與關閉" });
    const oc = [slab(og, V(ox - 3, 0, 4), "開啟：資金鎖定", { w: 3, d: 1.8 }), slab(og, V(ox + 3, 0, 4), "關閉：支付最終分配", { w: 3, d: 1.8 })];
    oc.forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    let st = M.channelAt(0);
    labels.push(mark("Alice", () => V(ax - 0.6, 2.2, 0), 'val blue'), mark("擺錘", () => V(bx - 0.4, 2.2, 0), "val 紅色"),
      live(() => V(ox - 2.6, 2, 0), () => `${M.CHAN[st.k][0].toFixed(2)} | ${M.CHAN[st.k][1].toFixed(2)} ETH`, 'val'),
      live(() => V(ox - 2.6, 2.6, 0), () => `${st.k} 筆鏈下付款`, 'val'),
      mark('open', () => V(ox - 3.6, 0.9, 5.2), 'val'), mark('close', () => V(ox + 2.4, 0.9, 5.2), 'val'));
    ups.push(s => {
      st = M.channelAt(M.T(s, 'channel'));
      const [a] = M.CHAN[st.k], tot = M.CH.alice + M.CH.bob, la = L * a / tot;
      aBar.scale.x = Math.max(la, 0.01); aBar.position.x = x0 + la / 2; bBar.scale.x = Math.max(L - la, 0.01); bBar.position.x = x0 + la + (L - la) / 2;
      aBar.visible = bBar.visible = st.open > 0.02;
      scaleIn(oc[0], st.open); scaleIn(oc[1], st.close);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}

const smoothstep = u => M.smooth(u);
