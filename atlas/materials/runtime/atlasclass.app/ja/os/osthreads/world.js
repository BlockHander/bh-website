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
    const sg = asm('p_shared', root, { title: "すべてのスレッドが共有する", sub: M.SHARED.join(', ') });
    part(sg, box(2.0, 16 * 0.32 + 0.1, 1.5, 0.03), { pal: 'base', tone: 'faint', name: "アドレス空間", pos: [x, H(8), 0], mat: shadeMat('base', { opacity: 0.3 }) });
    [['code', 0, 1, 'paper'], ['data', 1, 2, 'paper'], ['heap', 2, 4, 'paper']].forEach(([nm, a, b, p]) => part(sg, box(1.8, (b - a) * 0.32 - 0.04, 1.3, 0.02), { pal: p, tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [x, (H(a) + H(b)) / 2, 0] }));
    const og = asm('p_stacks', root, { title: "スレッドごとに1つのスタック", sub: "各スレッド自身の呼び出しとローカル変数" });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'red', tone: 'mid', name: "スレッド 1 のスタック", pos: [x, (H(14) + H(16)) / 2, 0] });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'blue', tone: 'mid', name: "スレッド 2 のスタック", pos: [x, (H(10) + H(12)) / 2, 0] });
    const tg = asm('p_twopcs', root, { title: "2つのスレッド", sub: "それぞれが自分のレジスタとプログラムカウンタを持つ" });
    chip(tg, V(ox + 3.6, 0, -1.4), "コア 1", { s: 1.0 }); chip(tg, V(ox + 3.6, 0, 1.6), "コア 2", { s: 1.0 });
    const p1 = rod(tg, { r: 0.045, pal: 'red', tone: 'hi', name: "スレッド 1 の PC" }), p2 = rod(tg, { r: 0.045, pal: 'blue', tone: 'hi', name: "スレッド 2 の PC" });
    const s1 = rod(tg, { r: 0.03, pal: 'red', tone: 'mid', name: "スレッド 1 の SP" }), s2 = rod(tg, { r: 0.03, pal: 'blue', tone: 'mid', name: "スレッド 2 の SP" });
    labels.push(mark('code', V(x + 1.2, H(0.5), 0.8)), mark('data', V(x + 1.2, H(1.5), 0.8)), mark('heap', V(x + 1.2, H(3), 0.8)),
      mark("スタック 1", V(x + 1.2, H(15), 0.8), "vec red"), mark("スタック 2", V(x + 1.2, H(11), 0.8), "vec blue"),
      mark("スレッド 1", V(ox + 4.6, 0.6, -1.4), "vec red"), mark("スレッド 2", V(ox + 4.6, 0.6, 1.6), "vec blue"));
    ups.push(s => {
      const st = M.threadsAt(M.T(s, 'k_threads'));
      setRod(p1, V(ox + 3.0, 0.4, -1.4), V(x + 0.9, H(0.1 + 0.8 * st.pc1), -0.4)); setRod(p2, V(ox + 3.0, 0.4, 1.6), V(x + 0.9, H(0.1 + 0.8 * st.pc2), 0.4));
      setRod(s1, V(ox + 3.2, 0.5, -1.2), V(x + 0.9, H(14.4), -0.2)); setRod(s2, V(ox + 3.2, 0.5, 1.4), V(x + 0.9, H(10.4), 0.2));
    });
  }

  // ---------- 5.1 the race: counter++ interleaved ----------
  {
    const ox = ST.race, yA = 3.0, yB = 0.4;
    const ag = asm('p_t1', root, { title: "スレッド 1", sub: "counter = counter + 1" });
    const p1 = panel(ag, [ox - 5.2, yA + 0.6, 0], 5.6, 1.9, "スレッド 1");
    const bg = asm('p_t2', root, { title: "スレッド 2", sub: "counter = counter + 1" });
    const p2 = panel(bg, [ox - 5.2, yB + 0.6, 0], 5.6, 1.9, "スレッド 2");
    const cg = asm('p_counter', root, { title: "共有カウンタ", sub: `${M.START} から始まり、2回のインクリメントで ${M.WANT} になるはず` });
    const cell = part(cg, box(2.0, 1.2, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "counter（メモリ内）", pos: [ox + 4.6, 1.8, 0] });
    const tok = block(cg, "途中にある値", 'red', [0.5, 0.36, 0.36]);
    let st = M.raceAt(0);
    const cur = () => M.STEPS[st.k - 1];
    const now = th => (st.k > 0 && cur().th === th ? cur().ins : -1);
    labels.push(...listing(M.ASM, p1.line(0, 0.5), { lh: 0.5, now: () => now(1) }), ...listing(M.ASM, p2.line(0, 0.5), { lh: 0.5, now: () => now(2) }),
      mark("スレッド 1", V(ox - 8.6, yA + 1.9, 0), "vec red"), mark("スレッド 2", V(ox - 8.6, yB + 1.9, 0), "vec blue"),
      live(() => V(ox - 1.7, yA + 0.8, 0.2), () => `eax = ${st.k && cur().eax1 !== null ? cur().eax1 : '—'}`, "val red"),
      live(() => V(ox - 1.7, yB + 0.8, 0.2), () => `eax = ${st.k && cur().eax2 !== null ? cur().eax2 : '—'}`, 'val blue'),
      live(() => V(ox + 4.1, 1.8, 0.8), () => `${st.k ? cur().mem : M.START}`, 'val'), mark('counter', V(ox + 3.9, 0.9, 1.0), 'mark'),
      live(() => st.k === M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `${M.WANT} ではなく ${M.FINAL}：更新が失われた`, "vec red"),
      live(() => st.k > 0 && st.k < M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `ステップ ${st.k}：スレッド ${cur().th}`, 'mark'));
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
    const kg = asm('p_csec', root, { title: "クリティカルセクション", sub: "共有データに触れるコード：一度に1つのスレッドだけ" });
    part(kg, box(3.2, 0.16, 2.4, 0.03), { pal: 'base', tone: 'lo', name: "クリティカルセクション", pos: [ox + 1.4, 0.08, 0] });
    const lg = asm('p_lockflag', root, { title: "ロック", sub: "フラグ：0 は空き、1 は保持中。アトミックな test-and-set で設定する" });
    const gate = part(lg, box(0.25, 1.8, 2.4, 0.03), { pal: 'ink', tone: 'mid', name: "ロック" }); gate.userData.home = null;
    const cg = asm('p_tascode', root, { title: "Test-and-set", sub: "ハードウェアのアトミックな交換" });
    const pc = panel(cg, [ox - 5.6, 4.6, -1.6], 7.2, 4.4, "スピンロックのコード");
    const a = block(kg, "スレッド A", 'red', [0.8, 0.7, 0.8]), b = block(kg, "スレッド B", 'blue', [0.8, 0.7, 0.8]);
    let st = M.lockAt(0);
    labels.push(...listing(M.TAS, pc.line(0, 0.4), { lh: 0.4, now: () => (st.bSpin > 0.5 ? 6 : -1) }),
      live(() => V(ox - 0.6, 2.4, 0), () => `flag = ${M.holder(st) ? 1 : 0}`, 'val'),
      live(() => st.bSpin > 0.5 ? V(ox - 3.2, 1.4, 1.4) : null, () => "B がスピン中：CPU を浪費している", "vec red"),
      live(() => M.holder(st) ? V(ox + 0.6, 1.4, 1.4) : null, () => `${M.holder(st)} がロックを持っている`, 'mark'));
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
    const bg = asm('p_buffer', root, { title: "有限バッファ", sub: `生産者と消費者が共有する ${M.SLOTS} スロット` });
    const sl = strip(bg, { x0: ox - 1.65, y: 0.4, z: 0, n: M.SLOTS, w: 1.0, h: 0.7, d: 1.0, gap: 0.1, names: () => "バッファのスロット" });
    const pg = asm('p_producer', root, { title: "生産者", sub: "put()：バッファが満杯のあいだ notFull で待つ" });
    const pr = part(pg, box(1.4, 1.0, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "生産者", pos: [ox - 5.0, 0.5, 0] });
    const cg = asm('p_consumer', root, { title: "消費者", sub: "get()：空のあいだ notEmpty で待つ" });
    const co = part(cg, box(1.4, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "消費者", pos: [ox + 5.0, 0.5, 0] });
    const kg = asm('p_putcode', root, { title: 'put()', sub: "ロック、満杯のあいだ待つ、追加、signal、アンロック" });
    const pc = panel(kg, [ox - 1.0, 4.4, -1.6], 6.8, 3.6, 'put()');
    let st = M.cvAt(0);
    labels.push(...listing(M.PC_CODE, pc.line(0, 0.42), { lh: 0.42, now: () => (st.full ? 3 : -1) }),
      mark('producer', V(ox - 5.6, -0.3, 1.4), "vec red"), mark('consumer', V(ox + 4.4, -0.3, 1.4), "vec blue"),
      live(() => st.full ? V(ox - 6.4, 1.6, 0) : null, () => "満杯：notFull で眠っている", "vec red"),
      live(() => st.empty ? V(ox + 3.6, 1.6, 0) : null, () => "空：notEmpty で眠っている", "vec blue"),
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
    const sg = asm('p_semval', root, { title: "セマフォ", sub: `${M.SEM0} から始まる：3本の接続が空いている` });
    const toks = Array.from({ length: M.SEM0 }, (_, i) => part(sg, cyl(0.38, 0.3, 32), { pal: 'blue', tone: 'mid', name: "空いている接続", pos: [ox - 7.4 + i * 1.0, 5.4, 0] }));
    const tg = asm('p_workers', root, { title: `${M.WORKERS} 個のスレッド`, sub: "それぞれが sem_wait を呼び、接続を使い、sem_post を呼ぶ" });
    const rows = Array.from({ length: M.WORKERS }, (_, i) => ({ wait: bar(tg, `スレッド ${i + 1} が待っている`, 'red', { h: 0.42, d: 0.4 }), hold: bar(tg, `スレッド ${i + 1} が接続を持っている`, 'blue', { h: 0.42, d: 0.4 }) }));
    part(tg, box(W + 1.2, M.WORKERS * 0.7 + 0.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "年表", pos: [ox, 0.2 + M.WORKERS * 0.35, -0.5] });
    let st = M.semAt(0);
    const Y = i => 0.5 + (M.WORKERS - 1 - i) * 0.7;
    labels.push(...rows.map((_, i) => mark(`thread ${i + 1}`, V(X(0) - 1.6, Y(i), 0), 'tick')),
      ...Array.from({ length: end + 1 }, (_, b) => mark(`${b}`, V(X(b), -0.2, 0), 'tick')),
      live(() => V(ox - 7.6, 6.4, 0), () => `semaphore = ${M.semValue(st.beat)}`, 'val blue'),
      live(() => { const w = M.SEMT.start.findIndex((b, i) => st.beat >= i && st.beat < b); return w >= 0 ? V(X(st.beat) + 0.3, Y(w), 0.3) : null; }, () => "sem_wait で待たされている", "vec red"));
    ups.push(s => {
      st = M.semAt(M.T(s, 'k_sem'));
      rows.forEach((r, i) => { const b0 = i, b1 = M.SEMT.start[i]; r.wait.set(X(b0), X(Math.min(st.beat, b1)), Y(i), 0); r.hold.set(X(b1), X(Math.min(st.beat, b1 + M.HOLD)), Y(i), 0); });
      const v = M.semValue(st.beat); toks.forEach((tk, i) => { tk.visible = i < v; });
    });
  }

  // ---------- 5.5 deadlock: opposite orders make a cycle; one order fixes it ----------
  {
    const ox = ST.dead, L1 = V(ox - 2.4, 0.6, -2.2), L2 = V(ox + 2.4, 0.6, -2.2), T1 = V(ox - 2.4, 0.6, 2.2), T2 = V(ox + 2.4, 0.6, 2.2);
    const lg = asm('p_locks', root, { title: "2つのロック", sub: "L1 and L2" });
    [L1, L2].forEach((p, i) => part(lg, cyl(0.7, 1.2, 6), { pal: 'paper', tone: 'mid', name: `ロック L${i + 1}`, pos: p.toArray() }));
    const tg = asm('p_dthreads', root, { title: "2つのスレッド", sub: "それぞれが両方のロックを必要とする" });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "スレッド 1", pos: T1.toArray() });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "スレッド 2", pos: T2.toArray() });
    const cg = asm('p_cycle', root, { title: "持って、待つ", sub: "実線：持っている。赤：待っている相手" });
    const h1 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "持っている" }), h2 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "持っている" });
    const w1 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "待っている相手" }), w2 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "待っている相手" });
    let st = M.deadAt(0);
    labels.push(mark('L1', L1.clone().add(V(-0.3, 1.2, 0)), 'vec'), mark('L2', L2.clone().add(V(-0.3, 1.2, 0)), 'vec'),
      mark("スレッド 1", T1.clone().add(V(-0.7, -0.9, 1.0)), "vec red"), mark("スレッド 2", T2.clone().add(V(-0.7, -0.9, 1.0)), "vec blue"),
      live(() => V(ox - 7.6, 3.4, 0), () => (st.half ? "どちらも先に L1 をロックする" : "スレッド 2 が先に L2 をロックする"), 'board'),
      live(() => (st.half === 0 && st.second > 0.9 ? V(ox - 1.4, 3.6, 0) : null), () => "循環：デッドロック", "vec red"),
      live(() => (st.half === 1 && st.done > 0.5 ? V(ox - 2.6, 3.6, 0) : null), () => "循環なし：スレッド 1 が終わり、次に 2", "vec blue"));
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
