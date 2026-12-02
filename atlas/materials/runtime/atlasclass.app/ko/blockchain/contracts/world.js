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
    const cg = asm('contract', root, { title: "컨트랙트", sub: "주소에 있는 코드와 저장소. 호출될 때만 실행된다" });
    machine(cg, mc, "카운터 컨트랙트", { w: 4, h: 2.4, d: 3 });
    const sg = asm('storage', root, { title: "저장소", sub: "호출 사이에 체인에 보관된다. 여기서는 숫자 하나" });
    board(sg, V(mc.x, 3.6, 0), 3.4, 1.6, "저장소: count");
    const kg = asm('callers', root, { title: "호출자", sub: "각자 increment()를 호출하는 트랜잭션을 보낸다" });
    M.CALLS.forEach((c, i) => slab(kg, V(cx, 0, cz(i)), `${c}의 트랜잭션`, { w: 2.4, d: 1.8 }));
    const tg = asm('call', root, { title: "호출", sub: "increment(): count = count + 1" });
    const tok = token(tg, "increment() 호출", 'red', [0.6, 0.4, 0.6]);
    let st = M.counterAt(0);
    labels.push(...M.CALLS.map((c, i) => mark(c, () => V(cx - 0.6, 0.8, cz(i) + 1.2), 'val')),
      live(() => V(mc.x - 1.4, 4.9, 0.2), () => `count = ${st.count}`, "val 빨간색"), mark('increment()', () => V(mc.x - 1.4, 1.4, 1.7), 'code'));
    ups.push(s => {
      st = M.counterAt(M.T(s, 'counter'));
      const i = Math.min(M.CALLS.length - 1, Math.floor(st.k)), f = M.frac(st.k);
      tok.position.lerpVectors(V(cx + 1.2, 0.6, cz(i)), V(mc.x - 2, 1.2, 0), smoothstep(f)); scaleIn(tok, st.k < M.CALLS.length && f < 0.9 ? 1 : 0);
    });
  }

  // ---------- 6.1 the EVM: the program on a board, the stack as a tower, gas as a growing bar ----------
  {
    const ox = ST.evm, px = ox - 7, sx = ox + 1, gx = ox + 6;
    const pg = asm('program', root, { title: "바이트코드", sub: "한 단계에 옵코드 하나. 이것은 (2 + 3) × 4를 계산한다" });
    board(pg, V(px, 2.6, -1), 5, 4.6, "프로그램");
    const kg = asm('stack', root, { title: "굴뚝", sub: "256비트 워드. 옵코드는 입력을 꺼내고 결과를 넣는다" });
    part(kg, box(2.2, 0.2, 2.2, 0.03), { pal: 'board', tone: 'lo', name: "스택의 맨 아래", pos: [sx, 0.1, 0] });
    const cells = Array.from({ length: 3 }, (_, i) => moved(part(kg, box(1.8, 0.8, 1.6, 0.05), { pal: 'paper', tone: 'mid', name: "스택 워드", pos: [sx, 0.62 + i * 0.86, 0] })));
    const tops = Array.from({ length: 3 }, (_, i) => moved(part(kg, box(1.8, 0.8, 1.6, 0.05), { pal: 'red', tone: 'mid', name: "스택의 맨 위", pos: [sx, 0.62 + i * 0.86, 0] })));
    const gg = asm('gas', root, { title: "기체", sub: "모든 옵코드에 정해진 비용이 있으며, 전부 보낸 사람이 낸다" });
    const gbar = moved(part(gg, box(1, 1, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: "사용한 가스", pos: [gx, 0, 0] }));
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
    const fg = asm('basefee', root, { title: "기본 수수료", sub: "가스당 gwei, 프로토콜이 정하며 소각된다" });
    const br = bars(Bd, fg, n, { pal: 'red', name: "기본 수수료", opacity: 0.9 });
    const tg = asm('fullness', root, { title: "각 블록이 얼마나 찼는가", sub: "한도의 절반을 넘으면 다음 기본 수수료가 오르고, 절반 미만이면 내린다" });
    const fb = bars(Bd, tg, n, { pal: 'blue', name: "사용한 가스, 한도 대비 비율" });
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
    const vg = asm('vault', root, { title: "취약한 금고", sub: "이더를 먼저 보내고, 나중에 잔액을 0으로 만든다" });
    machine(vg, V(vx, 0, 0), "금고 컨트랙트", { w: 3.4, h: 2.2, d: 2.8 });
    const ag = asm('attacker', root, { title: "공격자의 컨트랙트", sub: "수신 함수가 withdraw()를 다시 호출한다" });
    machine(ag, V(ax, 0, 0), "공격자의 컨트랙트", { w: 3, h: 1.6, d: 2.4, pal: 'red' });
    const cg = asm('coins', root, { title: "이더", sub: `금고에 ${M.VAULT} ETH가 있고, 그중 공격자의 몫은 ${M.DEPOSIT}뿐이다` });
    const coins = Array.from({ length: M.VAULT }, (_, i) => coin(cg, i ? "다른 사람들이 예치한 이더" : "공격자의 예치금", i ? 'paper' : 'red', 0.55));
    const lg = asm('loop', root, { title: "순환 고리", sub: "withdraw → 송금 → 수신 → withdraw …, 금고가 빌 때까지" });
    link(lg, V(ax + 1.5, 1.8, 0.5), V(vx - 1.7, 2.6, 0.5), 'withdraw()', 'dark', 0.05); link(lg, V(vx - 1.7, 1.2, -0.5), V(ax + 1.5, 0.9, -0.5), 'send', 'dark', 0.05);
    let st = M.reenterAt(0);
    labels.push(mark('withdraw()', () => V(ox - 1.4, 2.9, 0.5), 'code'), mark("송금, 그다음 receive()", () => V(ox - 1.8, 0.6, 1.6), 'code'),
      live(() => V(vx - 1, 3.6, 0), () => `금고: ${st.k ? M.DRAIN[st.k - 1] : M.VAULT} ETH`, 'val'),
      live(() => V(ax - 1.2, 3.2, 0), () => R(`가져간 양: ${st.k * M.DEPOSIT} ETH`), 'val'));
    ups.push(s => {
      st = M.reenterAt(M.T(s, 'reenter'));
      coins.forEach((c, i) => { const gone = M.VAULT - 1 - i < st.k; c.position.set(gone ? ax : vx, gone ? 1.67 + 0.15 * (M.VAULT - 1 - i) : 2.27 + 0.15 * i, 0); });
    });
  }

  // ---------- 6.4 a token: one contract's table of balances, changed by transfer() ----------
  {
    const ox = ST.token, n = M.HOLDERS.length, Bd = graphBoard(root, { at: [ox - 6, 0.4, -1], x: [0, n], y: [0, 120], unit: [3.4, 0.05], grid: [1, 10], ticks: [1, 20], axes: true });
    const bg = asm('balances', root, { title: "balanceOf", sub: "토큰 컨트랙트 안에서 주소를 금액에 대응시키는 매핑" });
    const br = bars(Bd, bg, n, { pal: 'blue', name: "잔액" });
    const cg = asm('changed', root, { title: "마지막 전송", sub: "transfer(to, amount): 보낸 사람에서 빼고 받는 사람에게 더한다" });
    const cb = bars(Bd, cg, n, { pal: 'red', name: "마지막 전송으로 바뀐 것" });
    let st = M.tokenAt(0);
    labels.push(...M.HOLDERS.map(([h], i) => mark(h, () => Bd.P(i + 0.3, -12), 'val')), mark('balance', () => Bd.P(-0.6, 125), 'tick'),
      ...M.HOLDERS.map((_, i) => live(() => Bd.P(i + 0.35, M.BALS[st.k][i] + 10), () => `${M.BALS[st.k][i]}`, 'val')),
      live(() => Bd.P(0, 145), () => (st.k ? `${M.HOLDERS[M.SENDS[st.k - 1][0]][0]}에서 transfer(${M.HOLDERS[M.SENDS[st.k - 1][1]][0]}, ${M.SENDS[st.k - 1][2]})` : "아직 전송 없음"), 'code'),
      mark(`총공급량 ${M.SUPPLY}`, () => Bd.P(n - 1, 110), 'val blue'));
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
    const rg = asm('l2', root, { title: "롤업", sub: "기반 체인 밖에서 트랜잭션을 실행한다" });
    part(rg, box(cols * cell + 0.6, 0.2, (M.BATCH / cols) * cell * M.BATCHES / 2 + 1, 0.03), { pal: 'board', tone: 'lo', name: "롤업", pos: [gx + cols * cell / 2 - 0.25, 0.1, gz + 2.6] });
    const tg = asm('txs', root, { title: "롤업 트랜잭션", sub: `배치당 ${M.BATCH}개` });
    const sw = swarm(tg, box(0.4, 0.3, 0.4, 0.04), M.BATCH * M.BATCHES, { pal: 'paper', tone: 'mid', name: "롤업 트랜잭션", r: 12 });
    const lg = asm('l1', root, { title: "기반 체인", sub: "이더리움: 각 배치의 데이터와 새 상태에 대한 커밋먼트" });
    const lx = i => ox + 1 + i * 3.6;
    for (let i = 0; i < 4; i++) { slab(lg, V(lx(i), 0, 0), `기반 체인 블록 ${i + 1}`, { w: 2.8, d: 2.2, pal: 'blue' }); if (i) link(lg, V(lx(i - 1) + 1.4, 0.25, 0), V(lx(i) - 1.4, 0.25, 0), "해시 포인터"); }
    const bg = asm('batch', root, { title: "배치", sub: "많은 트랜잭션을 압축한 게시 한 건" });
    const posts = Array.from({ length: M.BATCHES }, (_, i) => moved(part(bg, box(2.2, 0.3, 1.2, 0.04), { pal: 'red', tone: 'hi', name: `배치 ${i + 1}`, pos: [lx(i + 1), 0.7, 0.2] })));
    let st = M.rollupAt(0);
    labels.push(live(() => V(gx - 0.4, 0.4, gz + 7.8), () => `트랜잭션 ${Math.floor(st.n)}개 → 배치 ${Math.floor(st.n / M.BATCH)}개`, 'val'),
      mark('rollup', () => V(gx - 0.4, 0.4, gz - 1), 'val'), mark("기반 체인", () => V(lx(0) - 1, 1.2, 1.4), 'val blue'));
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
    const pg = asm('parties', root, { title: "앨리스와 밥", sub: "채널 자금의 새 분배마다 각자 서명한다" });
    machine(pg, V(ax, 0, 0), "Alice", { w: 2.2, h: 1.6, d: 2 }); machine(pg, V(bx, 0, 0), "추", { w: 2.2, h: 1.6, d: 2 });
    const cg = asm('split', root, { title: "채널", sub: `${M.CH.alice + M.CH.bob} ETH 잠김: 앨리스의 몫은 파랑, 밥의 몫은 빨강` });
    const aBar = moved(part(cg, box(1, 0.6, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: "앨리스의 몫", pos: [0, 0.8, 0] }));
    const bBar = moved(part(cg, box(1, 0.6, 1.2, 0.03), { pal: 'red', tone: 'mid', name: "밥의 몫", pos: [0, 0.8, 0] }));
    const og = asm('onchain', root, { title: "온체인", sub: "트랜잭션은 열기와 닫기 두 개뿐" });
    const oc = [slab(og, V(ox - 3, 0, 4), "열기: 자금 잠금", { w: 3, d: 1.8 }), slab(og, V(ox + 3, 0, 4), "닫기: 최종 분배 지급", { w: 3, d: 1.8 })];
    oc.forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    let st = M.channelAt(0);
    labels.push(mark("Alice", () => V(ax - 0.6, 2.2, 0), 'val blue'), mark("추", () => V(bx - 0.4, 2.2, 0), "val 빨간색"),
      live(() => V(ox - 2.6, 2, 0), () => `${M.CHAN[st.k][0].toFixed(2)} | ${M.CHAN[st.k][1].toFixed(2)} ETH`, 'val'),
      live(() => V(ox - 2.6, 2.6, 0), () => `오프체인 결제 ${st.k}회`, 'val'),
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
