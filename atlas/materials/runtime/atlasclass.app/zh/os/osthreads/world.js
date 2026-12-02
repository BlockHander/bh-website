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
    const sg = asm('p_shared', root, { title: "被所有线程共享", sub: M.SHARED.join(', ') });
    part(sg, box(2.0, 16 * 0.32 + 0.1, 1.5, 0.03), { pal: 'base', tone: 'faint', name: "地址空间", pos: [x, H(8), 0], mat: shadeMat('base', { opacity: 0.3 }) });
    [['code', 0, 1, 'paper'], ['data', 1, 2, 'paper'], ['heap', 2, 4, 'paper']].forEach(([nm, a, b, p]) => part(sg, box(1.8, (b - a) * 0.32 - 0.04, 1.3, 0.02), { pal: p, tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [x, (H(a) + H(b)) / 2, 0] }));
    const og = asm('p_stacks', root, { title: "每个线程一个栈", sub: "每个线程自己的调用和局部变量" });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'red', tone: 'mid', name: "线程 1 的栈", pos: [x, (H(14) + H(16)) / 2, 0] });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'blue', tone: 'mid', name: "线程 2 的栈", pos: [x, (H(10) + H(12)) / 2, 0] });
    const tg = asm('p_twopcs', root, { title: "2 个线程", sub: "各有自己的寄存器和程序计数器" });
    chip(tg, V(ox + 3.6, 0, -1.4), "核 1", { s: 1.0 }); chip(tg, V(ox + 3.6, 0, 1.6), "核 2", { s: 1.0 });
    const p1 = rod(tg, { r: 0.045, pal: 'red', tone: 'hi', name: "线程 1 的 PC" }), p2 = rod(tg, { r: 0.045, pal: 'blue', tone: 'hi', name: "线程 2 的 PC" });
    const s1 = rod(tg, { r: 0.03, pal: 'red', tone: 'mid', name: "线程 1 的 SP" }), s2 = rod(tg, { r: 0.03, pal: 'blue', tone: 'mid', name: "线程 2 的 SP" });
    labels.push(mark('code', V(x + 1.2, H(0.5), 0.8)), mark('data', V(x + 1.2, H(1.5), 0.8)), mark('heap', V(x + 1.2, H(3), 0.8)),
      mark("栈 1", V(x + 1.2, H(15), 0.8), "vec red"), mark("栈 2", V(x + 1.2, H(11), 0.8), "vec blue"),
      mark("线程 1", V(ox + 4.6, 0.6, -1.4), "vec red"), mark("线程 2", V(ox + 4.6, 0.6, 1.6), "vec blue"));
    ups.push(s => {
      const st = M.threadsAt(M.T(s, 'k_threads'));
      setRod(p1, V(ox + 3.0, 0.4, -1.4), V(x + 0.9, H(0.1 + 0.8 * st.pc1), -0.4)); setRod(p2, V(ox + 3.0, 0.4, 1.6), V(x + 0.9, H(0.1 + 0.8 * st.pc2), 0.4));
      setRod(s1, V(ox + 3.2, 0.5, -1.2), V(x + 0.9, H(14.4), -0.2)); setRod(s2, V(ox + 3.2, 0.5, 1.4), V(x + 0.9, H(10.4), 0.2));
    });
  }

  // ---------- 5.1 the race: counter++ interleaved ----------
  {
    const ox = ST.race, yA = 3.0, yB = 0.4;
    const ag = asm('p_t1', root, { title: "线程 1", sub: "counter = counter + 1" });
    const p1 = panel(ag, [ox - 5.2, yA + 0.6, 0], 5.6, 1.9, "线程 1");
    const bg = asm('p_t2', root, { title: "线程 2", sub: "counter = counter + 1" });
    const p2 = panel(bg, [ox - 5.2, yB + 0.6, 0], 5.6, 1.9, "线程 2");
    const cg = asm('p_counter', root, { title: "共享的计数器", sub: `从 ${M.START} 开始;2 次自增应该得到 ${M.WANT}` });
    const cell = part(cg, box(2.0, 1.2, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "counter(在内存中)", pos: [ox + 4.6, 1.8, 0] });
    const tok = block(cg, "正在传递的值", 'red', [0.5, 0.36, 0.36]);
    let st = M.raceAt(0);
    const cur = () => M.STEPS[st.k - 1];
    const now = th => (st.k > 0 && cur().th === th ? cur().ins : -1);
    labels.push(...listing(M.ASM, p1.line(0, 0.5), { lh: 0.5, now: () => now(1) }), ...listing(M.ASM, p2.line(0, 0.5), { lh: 0.5, now: () => now(2) }),
      mark("线程 1", V(ox - 8.6, yA + 1.9, 0), "vec red"), mark("线程 2", V(ox - 8.6, yB + 1.9, 0), "vec blue"),
      live(() => V(ox - 1.7, yA + 0.8, 0.2), () => `eax = ${st.k && cur().eax1 !== null ? cur().eax1 : '—'}`, "val red"),
      live(() => V(ox - 1.7, yB + 0.8, 0.2), () => `eax = ${st.k && cur().eax2 !== null ? cur().eax2 : '—'}`, 'val blue'),
      live(() => V(ox + 4.1, 1.8, 0.8), () => `${st.k ? cur().mem : M.START}`, 'val'), mark('counter', V(ox + 3.9, 0.9, 1.0), 'mark'),
      live(() => st.k === M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `${M.FINAL},而不是 ${M.WANT}:丢失了一次更新`, "vec red"),
      live(() => st.k > 0 && st.k < M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `第 ${st.k} 步:线程 ${cur().th}`, 'mark'));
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
    const kg = asm('p_csec', root, { title: "临界区", sub: "访问共享数据的代码:每次只能有一个线程" });
    part(kg, box(3.2, 0.16, 2.4, 0.03), { pal: 'base', tone: 'lo', name: "临界区", pos: [ox + 1.4, 0.08, 0] });
    const lg = asm('p_lockflag', root, { title: "锁", sub: "一个标志:0 表示空闲,1 表示被持有;用原子的测试并设置来修改" });
    const gate = part(lg, box(0.25, 1.8, 2.4, 0.03), { pal: 'ink', tone: 'mid', name: "锁" }); gate.userData.home = null;
    const cg = asm('p_tascode', root, { title: "测试并设置", sub: "硬件的原子交换" });
    const pc = panel(cg, [ox - 5.6, 4.6, -1.6], 7.2, 4.4, "自旋锁代码");
    const a = block(kg, "线程 A", 'red', [0.8, 0.7, 0.8]), b = block(kg, "线程 B", 'blue', [0.8, 0.7, 0.8]);
    let st = M.lockAt(0);
    labels.push(...listing(M.TAS, pc.line(0, 0.4), { lh: 0.4, now: () => (st.bSpin > 0.5 ? 6 : -1) }),
      live(() => V(ox - 0.6, 2.4, 0), () => `flag = ${M.holder(st) ? 1 : 0}`, 'val'),
      live(() => st.bSpin > 0.5 ? V(ox - 3.2, 1.4, 1.4) : null, () => "B 在自旋:白白消耗 CPU", "vec red"),
      live(() => M.holder(st) ? V(ox + 0.6, 1.4, 1.4) : null, () => `${M.holder(st)} 持有锁`, 'mark'));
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
    const bg = asm('p_buffer', root, { title: "有界缓冲区", sub: `${M.SLOTS} 个槽,由生产者和消费者共享` });
    const sl = strip(bg, { x0: ox - 1.65, y: 0.4, z: 0, n: M.SLOTS, w: 1.0, h: 0.7, d: 1.0, gap: 0.1, names: () => "缓冲区的槽" });
    const pg = asm('p_producer', root, { title: "生产者", sub: "put():缓冲区满时在 notFull 上等待" });
    const pr = part(pg, box(1.4, 1.0, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "生产者", pos: [ox - 5.0, 0.5, 0] });
    const cg = asm('p_consumer', root, { title: "消费者", sub: "get():缓冲区空时在 notEmpty 上等待" });
    const co = part(cg, box(1.4, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "消费者", pos: [ox + 5.0, 0.5, 0] });
    const kg = asm('p_putcode', root, { title: 'put()', sub: "加锁,满则等待,添加,发信号,解锁" });
    const pc = panel(kg, [ox - 1.0, 4.4, -1.6], 6.8, 3.6, 'put()');
    let st = M.cvAt(0);
    labels.push(...listing(M.PC_CODE, pc.line(0, 0.42), { lh: 0.42, now: () => (st.full ? 3 : -1) }),
      mark('producer', V(ox - 5.6, -0.3, 1.4), "vec red"), mark('consumer', V(ox + 4.4, -0.3, 1.4), "vec blue"),
      live(() => st.full ? V(ox - 6.4, 1.6, 0) : null, () => "满:在 notFull 上睡眠", "vec red"),
      live(() => st.empty ? V(ox + 3.6, 1.6, 0) : null, () => "空:在 notEmpty 上睡眠", "vec blue"),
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
    const sg = asm('p_semval', root, { title: "信号量", sub: `初始值为 ${M.SEM0}:3 个连接空闲` });
    const toks = Array.from({ length: M.SEM0 }, (_, i) => part(sg, cyl(0.38, 0.3, 32), { pal: 'blue', tone: 'mid', name: "一个空闲的连接", pos: [ox - 7.4 + i * 1.0, 5.4, 0] }));
    const tg = asm('p_workers', root, { title: `${M.WORKERS} 个线程`, sub: "每个线程调用 sem_wait,使用一个连接,然后调用 sem_post" });
    const rows = Array.from({ length: M.WORKERS }, (_, i) => ({ wait: bar(tg, `线程 ${i + 1} 在等待`, 'red', { h: 0.42, d: 0.4 }), hold: bar(tg, `线程 ${i + 1} 持有一个连接`, 'blue', { h: 0.42, d: 0.4 }) }));
    part(tg, box(W + 1.2, M.WORKERS * 0.7 + 0.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "时间线", pos: [ox, 0.2 + M.WORKERS * 0.35, -0.5] });
    let st = M.semAt(0);
    const Y = i => 0.5 + (M.WORKERS - 1 - i) * 0.7;
    labels.push(...rows.map((_, i) => mark(`thread ${i + 1}`, V(X(0) - 1.6, Y(i), 0), 'tick')),
      ...Array.from({ length: end + 1 }, (_, b) => mark(`${b}`, V(X(b), -0.2, 0), 'tick')),
      live(() => V(ox - 7.6, 6.4, 0), () => `信号量 = ${M.semValue(st.beat)}`, 'val blue'),
      live(() => { const w = M.SEMT.start.findIndex((b, i) => st.beat >= i && st.beat < b); return w >= 0 ? V(X(st.beat) + 0.3, Y(w), 0.3) : null; }, () => "在 sem_wait 中阻塞", "vec red"));
    ups.push(s => {
      st = M.semAt(M.T(s, 'k_sem'));
      rows.forEach((r, i) => { const b0 = i, b1 = M.SEMT.start[i]; r.wait.set(X(b0), X(Math.min(st.beat, b1)), Y(i), 0); r.hold.set(X(b1), X(Math.min(st.beat, b1 + M.HOLD)), Y(i), 0); });
      const v = M.semValue(st.beat); toks.forEach((tk, i) => { tk.visible = i < v; });
    });
  }

  // ---------- 5.5 deadlock: opposite orders make a cycle; one order fixes it ----------
  {
    const ox = ST.dead, L1 = V(ox - 2.4, 0.6, -2.2), L2 = V(ox + 2.4, 0.6, -2.2), T1 = V(ox - 2.4, 0.6, 2.2), T2 = V(ox + 2.4, 0.6, 2.2);
    const lg = asm('p_locks', root, { title: "2 把锁", sub: "L1 和 L2" });
    [L1, L2].forEach((p, i) => part(lg, cyl(0.7, 1.2, 6), { pal: 'paper', tone: 'mid', name: `锁 L${i + 1}`, pos: p.toArray() }));
    const tg = asm('p_dthreads', root, { title: "2 个线程", sub: "每个线程都需要两把锁" });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "线程 1", pos: T1.toArray() });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "线程 2", pos: T2.toArray() });
    const cg = asm('p_cycle', root, { title: "持有并等待", sub: "实线:持有;红色:等待" });
    const h1 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "持有" }), h2 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "持有" });
    const w1 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "等待" }), w2 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "等待" });
    let st = M.deadAt(0);
    labels.push(mark('L1', L1.clone().add(V(-0.3, 1.2, 0)), 'vec'), mark('L2', L2.clone().add(V(-0.3, 1.2, 0)), 'vec'),
      mark("线程 1", T1.clone().add(V(-0.7, -0.9, 1.0)), "vec red"), mark("线程 2", T2.clone().add(V(-0.7, -0.9, 1.0)), "vec blue"),
      live(() => V(ox - 7.6, 3.4, 0), () => (st.half ? "2 个都先锁 L1" : "线程 2 先锁 L2"), 'board'),
      live(() => (st.half === 0 && st.second > 0.9 ? V(ox - 1.4, 3.6, 0) : null), () => "有环:死锁", "vec red"),
      live(() => (st.half === 1 && st.done > 0.5 ? V(ox - 2.6, 3.6, 0) : null), () => "无环:线程 1 先完成,然后是线程 2", "vec blue"));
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
