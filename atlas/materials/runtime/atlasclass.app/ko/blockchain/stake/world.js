// The figure: one scene per idea, spread along +x. Validators are paper machines with their stake as a stack of
// coins; votes and messages are small tokens or ink rods; Ethereum's slots are tiles in rows of 32 (one row per epoch)
// with a checkpoint post at the head of each row; the chain is slabs.
// Color code: red is the subject of the idea: the proposer just drawn, the lying node, the validators slashed, the
// finalized checkpoint. Blue is the second quantity: expected counts, the honest quorum, justified checkpoints, the
// proof-of-stake chain. Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { mark, live, R, moved, scaleIn, slab, machine, token, coin, link, swarm, rod, setRod } from '../figs.js';
import * as M from './model.js';

export const ST = { select: 0, bft: 40, overlap: 80, rounds: 120, epochs: 160, slash: 200, merge: 240 };
const ring = (ox, r, n, i, y = 0) => V(ox + r * Math.sin(2 * Math.PI * i / n), y, r * Math.cos(2 * Math.PI * i / n));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: six validators, their stakes as coins; proposers drawn by hash, counted on the board behind ----------
  {
    const ox = ST.select, n = M.STAKES.length, Bd = graphBoard(root, { at: [ox - 8, 0.4, -3], x: [0, n], y: [0, 100], unit: [2.6, 0.06], grid: [1, 10], ticks: [1, 20], axes: true });
    const vx = i => Bd.P(i + 0.5, 0).x;
    const vg = asm('validators', root, { title: "검증자", sub: "각자 예치금을 잠가 두었다. 지분이 클수록 더 자주 뽑힌다" });
    M.STAKES.forEach((s, i) => {
      machine(vg, V(vx(i), 0, 3), `검증자 ${i + 1}`, { w: 1.7, h: 1.0, d: 1.5 });
      for (let k = 0; k < s / 32; k++) { const c = coin(vg, `검증자 ${i + 1}: 지분 32 ETH`, 'paper', 0.5); c.position.set(vx(i), 1.07 + 0.15 * k, 3); }
    });
    const cg = asm('counts', root, { title: "제안된 블록", sub: `슬롯 ${M.SLOTS}개 중, 각 제안자는 슬롯 번호를 해시해 뽑는다` });
    const br = bars(Bd, cg, n, { pal: 'red', name: "제안자로 뽑힌 횟수", opacity: 0.9 });
    const eg = asm('fair', root, { title: "공정한 몫", sub: "슬롯 수 × 지분 ÷ 전체 지분" });
    const ex = M.STAKES.map((s, i) => rod(eg, { r: 0.05, pal: 'blue', name: `검증자 ${i + 1}: 기대값` }));
    const pg = asm('proposer', root, { title: "이 슬롯의 제안자", sub: "해시가 떨어지는 지분 구간의 주인인 검증자" });
    const tok = token(pg, "이 슬롯의 제안자", 'red', [0.7, 0.4, 0.7]);
    let st = M.selectAt(0);
    labels.push(...Bd.tickLabels({ xName: 'validator', yName: 'blocks' }),
      ...M.STAKES.map((s, i) => mark(`${s} ETH`, () => V(vx(i) - 0.5, 0.2, 4.3), 'val')),
      ...M.STAKES.map((s, i) => live(() => Bd.P(i + 0.25, M.countTo(st.n)[i] + 8), () => `${M.countTo(st.n)[i]}`, 'val')),
      live(() => V(ox - 9, 7.6, -3), () => `slot ${st.n}`, "val 빨간색"));
    ups.push(s => {
      st = M.selectAt(M.T(s, 'select'));
      const c = M.countTo(st.n);
      br.set(c.map((k, i) => [i + 0.2, i + 0.8, k]));
      M.STAKES.forEach((sk, i) => { const e = st.n * sk / M.TOTAL; setRod(ex[i], Bd.P(i + 0.1, e, 0.1), Bd.P(i + 0.9, e, 0.1)); });
      const p = M.PICKS[st.n - 1]; tok.position.set(vx(p), 1.4 + 0.15 * M.STAKES[p] / 32 + 0.3, 3); scaleIn(tok, 1);
    });
  }

  // ---------- 5.1 four nodes, one lying: every honest node still reaches the same value ----------
  {
    const ox = ST.bft, n = M.BFT_N, at = i => ring(ox, 5, n, i + 0.5);
    const ng = asm('honest', root, { title: "정직한 노드", sub: "프로토콜을 따르고 모두에게 같은 값을 보낸다" });
    const tg = asm('traitor', root, { title: "비잔틴 노드", sub: "거짓말을 하거나, 침묵하거나, 노드마다 다른 말을 할 수 있다" });
    for (let i = 0; i < n; i++) machine(i === M.TRAITOR ? tg : ng, at(i), i === M.TRAITOR ? "비잔틴 노드" : `정직한 노드 ${i + 1}`, { w: 1.8, h: 1.2, d: 1.8, pal: i === M.TRAITOR ? 'red' : 'paper' });
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) link(ng, at(i).setY(0.08), at(j).setY(0.08), "연결", 'dark', 0.03);
    const mg = asm('messages', root, { title: "메시지", sub: "각 노드는 자기 값을 나머지 셋에게 보낸다" });
    const toks = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) toks.push({ i, j, m: token(i === M.TRAITOR ? tg : mg, i === M.TRAITOR ? "충돌하는 메시지" : "정직한 메시지", i === M.TRAITOR ? 'red' : 'blue', [0.4, 0.3, 0.4]) });
    let st = M.bftAt(0);
    const lie = j => (j % 2 ? 'B' : 'A');
    labels.push(...[0, 1, 2].map(i => live(() => (st.tally > 0.5 ? at(i).add(V(-1.6, 2.2, 0)) : null), () => `A A ${lie(i)} → A`, 'val')),
      live(() => at(M.TRAITOR).add(V(-1.6, 2.2, 0)), () => R("어떤 노드에는 A를, 다른 노드에는 B를 보낸다"), 'val'),
      mark(`n = ${n}, f = ${M.BFT_F}: 정족수 ${M.quorum(n)}`, () => V(ox - 3, 0.2, 6.6), 'val blue'));
    ups.push(s => {
      st = M.bftAt(M.T(s, 'bft'));
      toks.forEach(({ i, j, m }) => { m.position.lerpVectors(at(i).setY(1.6), at(j).setY(1.6), st.send); scaleIn(m, st.send > 0.02 && st.send < 0.98 ? st.fade : 0); });
    });
  }

  // ---------- 5.2 two quorums of 5 out of 7 share at least 3 nodes: f + 1, so one honest ----------
  {
    const ox = ST.overlap, at = (i, y = 0) => ring(ox, 6, M.QN, i, y);
    const ng = asm('ring', root, { title: "검증자들", sub: `${M.QN}명, 그중 비잔틴은 많아야 ${M.QF}명` });
    for (let i = 0; i < M.QN; i++) part(ng, cyl(0.9, 0.5, 32), { pal: 'paper', tone: 'mid', name: `검증자 ${i + 1}`, pos: at(i, 0.25).toArray() });
    const ag = asm('quorumA', root, { title: "정족수 A", sub: `검증자 ${M.QQ}명이 블록 A에 서명한다` });
    const bg = asm('quorumB', root, { title: "정족수 B", sub: `검증자 ${M.QQ}명이 충돌하는 블록 B에 서명한다` });
    const og = asm('both', root, { title: "겹치는 부분", sub: `최소 2 × ${M.QQ} − ${M.QN} = ${M.minOverlap(M.QN)}명의 검증자가 둘 다에 서명했다` });
    const A = M.QA.map(i => moved(part(ag, box(0.6, 0.3, 0.6, 0.04), { pal: 'blue', tone: 'hi', name: "A에 서명", pos: at(i, 0.65).add(V(-0.35, 0, 0)).toArray() })));
    const B = M.QB.map(i => moved(part(bg, box(0.6, 0.3, 0.6, 0.04), { pal: 'red', tone: 'hi', name: "B에 서명", pos: at(i, 0.65).add(V(0.35, 0, 0)).toArray() })));
    const O = M.QBOTH.map(i => moved(part(og, cyl(1.15, 0.08, 40), { pal: 'red', tone: 'mid', name: "둘 다에 서명", pos: at(i, 0.04).toArray() })));
    let st = M.overlapAt(0);
    labels.push(live(() => (st.both > 0.5 ? V(ox - 3.4, 0.4, 8.2) : null), () => `${M.QBOTH.length}명이 둘 다에 서명: 비잔틴은 많아야 ${M.QF}명이므로 한 명은 정직하다`, "val 빨간색"),
      mark('A', () => at(0, 1.4).add(V(-0.6, 0, 0)), 'val blue'), mark('B', () => at(6, 1.4).add(V(0.4, 0, 0)), "val 빨간색"));
    ups.push(s => {
      st = M.overlapAt(M.T(s, 'overlap'));
      A.forEach(m => scaleIn(m, st.a)); B.forEach(m => scaleIn(m, st.b)); O.forEach(m => scaleIn(m, st.both));
    });
  }

  // ---------- 5.3 one round as a message chart: propose, prepare, commit ----------
  {
    const ox = ST.rounds, n = M.RN, L = 18, x0 = ox - L / 2, z = i => -3.6 + i * 2.4, seg = L / 3, px = (p, f) => x0 + seg * (p + f);
    const lg = asm('lines', root, { title: "검증자 네 명", sub: "시간은 왼쪽에서 오른쪽으로 흐르고, 한 줄이 검증자 한 명이다" });
    for (let i = 0; i < n; i++) part(lg, box(L, 0.12, 0.3, 0.02), { pal: i ? 'paper' : 'blue', tone: 'mid', name: i ? `검증자 ${i + 1}` : "검증자 1, 리더", pos: [ox, 0.06, z(i)] });
    for (let p = 1; p < 3; p++) part(lg, box(0.05, 0.05, 2.4 * n, 0.01), { pal: 'dark', tone: 'lo', name: "상 경계", pos: [px(p, 0), 0.05, z(1.5)] });
    const groups = M.PHASES.map(([name], p) => asm(name, root, { title: ["제안", "준비", "커밋"][p], sub: ["리더가 모두에게 블록을 보낸다", "모두가 모두에게 그 블록을 보았다고 알린다", "모두가 모두에게 커밋할 준비가 되었다고 알린다"][p] }));
    const arrows = M.PHASES.map(([, k], p) => {
      const out = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && (p || i === 0)) out.push(link(groups[p], V(px(p, 0.12), 0.2, z(i)), V(px(p, 0.88), 0.2, z(j)), "메시지", p === 2 ? 'red' : p ? 'blue' : 'dark', 0.035));
      return out;
    });
    let st = M.roundsAt(0);
    labels.push(...M.PHASES.map(([name, k], p) => mark(`${name}: ${k}`, () => V(px(p, 0.3), 0.3, z(-0.8)), 'val')),
      live(() => V(ox - 2, 0.3, z(n) + 0.6), () => `지금까지 메시지 ${M.PHASES.slice(0, Math.ceil(st.ph)).reduce((s, [, k]) => s + k, 0)}개`, 'val'));
    ups.push(s => {
      st = M.roundsAt(M.T(s, 'rounds'));
      arrows.forEach((a, p) => a.forEach(m => { m.visible = st.ph - p > 0.01; }));
    });
  }

  // ---------- 5.4 Ethereum's clock: rows of 32 slots, a checkpoint at the head of each ----------
  {
    const ox = ST.epochs, w = 0.5, x0 = ox - 7, z = e => -3 + e * 2.2, sx = k => x0 + k * w;
    const tg = asm('slots', root, { title: "슬롯", sub: `각각 ${M.SLOT_S}초, 슬롯마다 블록 제안자 한 명` });
    const tiles = swarm(tg, box(0.42, 0.22, 1.2, 0.03), M.NEP * M.EPOCH_SLOTS, { pal: 'paper', tone: 'mid', name: "슬롯 하나", r: 20 });
    const cg = asm('checkpoints', root, { title: "체크포인트", sub: "각 에폭의 첫 슬롯, 검증자들이 여기에 투표한다" });
    const post = (e, pal, nm) => moved(part(cg, box(0.7, 1.6, 1.4, 0.04), { pal, tone: 'mid', name: nm, pos: [x0 - 1, 0.8, z(e)] }));
    const P = Array.from({ length: M.NEP }, (_, e) => ({ p: post(e, 'paper', `체크포인트 ${e + 1}: 투표 대기 중`), j: post(e, 'blue', `체크포인트 ${e + 1}: 정당화됨`), f: post(e, 'red', `체크포인트 ${e + 1}: 최종 확정됨`) }));
    let st = M.epochsAt(0);
    labels.push(...Array.from({ length: M.NEP }, (_, e) => live(() => V(x0 + M.EPOCH_SLOTS * w + 2.6, 0.3, z(e)), () => { const k = M.status(e, st.slot); return k === 'finalized' ? R(`에폭 ${e + 1}: 최종 확정됨`) : `에폭 ${e + 1}: ${k}`; }, 'val')),
      mark(`슬롯 32개 = ${M.EPOCH_MIN}분`, () => V(x0, 0.3, z(-0.8)), 'val blue'));
    ups.push(s => {
      st = M.epochsAt(M.T(s, 'epochs'));
      tiles.begin();
      for (let k = 0; k < Math.floor(st.slot); k++) tiles.put(sx(k % M.EPOCH_SLOTS), 0.11, z(Math.floor(k / M.EPOCH_SLOTS)));
      tiles.end();
      P.forEach(({ p, j, f }, e) => { const k = M.status(e, st.slot); p.visible = k === 'pending'; j.visible = k === 'justified'; f.visible = k === 'finalized'; });
    });
  }

  // ---------- 5.5 two conflicting checkpoints, each with two-thirds: a third of the stake signed both, and is slashed ----------
  {
    const ox = ST.slash, gap = 2, vx = i => ox - 8 + i * gap;
    const vg = asm('stakers', root, { title: "검증자", sub: `지분이 같은 ${M.SN}명` });
    const stacks = Array.from({ length: M.SN }, (_, i) => { machine(vg, V(vx(i), 0, 3), `검증자 ${i + 1}`, { w: 1.4, h: 0.8, d: 1.2 }); return [0, 1, 2].map(k => { const c = coin(vg, `검증자 ${i + 1}: 지분`, 'paper', 0.45); c.position.set(vx(i), 0.87 + 0.15 * k, 3); return c; }); });
    const ag = asm('checkA', root, { title: "체크포인트 A", sub: `${M.SN}표 중 ${M.SQ}표로 최종 확정됨` });
    const bg = asm('checkB', root, { title: "체크포인트 B", sub: "충돌하는 체크포인트, 역시 삼분의 이를 얻음" });
    const cA = V(ox - 4, 0, -4), cB = V(ox + 6, 0, -4);
    slab(ag, cA, "체크포인트 A", { w: 3.2, d: 2.2 }); slab(bg, cB, "체크포인트 B", { w: 3.2, d: 2.2 });
    const LA = M.SA.map(i => link(ag, V(vx(i), 0.9, 3), cA.clone().setY(0.6), "A에 투표", 'blue', 0.04));
    const LB = M.SB.map(i => link(bg, V(vx(i), 0.9, 3), cB.clone().setY(0.6), "B에 투표", 'red', 0.04));
    const xg = asm('slashed', root, { title: "슬래싱됨", sub: "둘 다에 서명: 본인의 서명으로 증명 가능" });
    const X = M.SBOTH.map(i => moved(part(xg, box(1.6, 0.06, 1.4, 0.02), { pal: 'red', tone: 'hi', name: "슬래싱된 검증자", pos: [vx(i), 0.03, 3] })));
    let st = M.slashAt(0);
    labels.push(live(() => (st.cut > 0.5 ? V(vx(2.6), 0.2, 5) : null), () => R(`${M.SN}명 중 ${M.SBOTH.length}명이 슬래싱됨: 지분의 삼분의 일`), 'val'));
    ups.push(s => {
      st = M.slashAt(M.T(s, 'slash'));
      LA.forEach(m => { m.visible = st.a > 0.02; }); LB.forEach(m => { m.visible = st.b > 0.02; }); X.forEach(m => scaleIn(m, st.both));
      M.SBOTH.forEach(i => stacks[i].forEach((c, k) => scaleIn(c, Math.min(1, Math.max(0, 3 * (1 - st.cut) - k)))));
    });
  }

  // ---------- 5.6 the Merge: proof-of-work blocks, then slots with validators; energy before and after ----------
  {
    const ox = ST.merge, gap = 3.4, x = i => ox - 12 + i * gap + (i >= M.POW_N ? 1.4 : 0);
    const wg = asm('powchain', root, { title: "작업 증명 블록", sub: "2022년 9월 15일 이전: 채굴" });
    const sg = asm('poschain', root, { title: "지분 증명 블록", sub: "더 머지 이후: 검증자가 12초 슬롯마다 하나씩 제안" });
    const blocks = Array.from({ length: M.POW_N + M.POS_N }, (_, i) => {
      const pos = i >= M.POW_N, g = slab(pos ? sg : wg, V(x(i), 0, 0), pos ? `슬롯 ${i - M.POW_N + 1}` : `채굴된 블록 ${i + 1}`, { w: 2.4, d: 2.0, pal: pos ? 'blue' : 'paper' });
      g.traverse(o => { if (o.isMesh) o.userData.home = null; });
      if (i) link(pos ? sg : wg, V(x(i - 1) + 1.2, 0.25, 0), V(x(i) - 1.2, 0.25, 0), "해시 포인터");
      return g;
    });
    const mg = asm('merge', root, { title: "더 머지", sub: `${M.MERGE}: 같은 체인, 합의하는 새로운 방식` });
    part(mg, box(0.12, 2.4, 3.2, 0.02), { pal: 'red', tone: 'hi', name: "더 머지", pos: [(x(M.POW_N - 1) + x(M.POW_N)) / 2, 1.2, 0] });
    let st = M.mergeAt(0);
    labels.push(mark("더 머지", () => V((x(M.POW_N - 1) + x(M.POW_N)) / 2 - 1, 2.8, 0), "val 빨간색"),
      mark('mined', () => V(x(1), 1.2, 1.4), 'val'), mark('validated', () => V(x(M.POW_N + 2), 1.2, 1.4), 'val blue'),
      mark(`에너지: −${M.ENERGY_CUT}%`, () => V(x(M.POW_N + 1), 2.4, 0), 'val'));
    ups.push(s => { st = M.mergeAt(M.T(s, 'merge')); blocks.forEach((g, i) => scaleIn(g, Math.min(1, Math.max(0, st.k - i)))); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
