// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Hardware stands on
// the table as paper solids (the CPU chip, memory as a strip of frames, a disk); programs are blocks; user space and
// the kernel are two floors, user above.
// Color code: red is what the page is about (the program running now, the trap into the kernel, the privileged
// attempt that is stopped, the tick that takes the CPU back); blue the kernel's own path (the gate it allows, its
// handlers, the return to user mode). Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, esc, arc, scaleIn, block, panel, listing, chip, disk, strip, bar, rod, setRod, part, box, shadeMat } from '../os.js';
import * as M from './model.js';

export const ST = { share: 0, modes: 40, syscall: 80, timer: 120, boot: 160, designs: 200 };
const tmp = V();

// a floor: a thin slab at height y, the user or kernel side of the line
const floor = (g, x, y, w, d, name, pal = 'base') => part(g, box(w, 0.16, d, 0.04), { pal, tone: 'lo', name, pos: [x, y, 0] });

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: three programs take turns on one CPU, each in its own part of memory ----------
  {
    const ox = ST.share, n = M.PROGS.length;
    const cg = asm('p_cpu', root, { title: "CPU", sub: "一次运行一个程序" });
    chip(cg, V(ox, 0, 0), 'CPU', { s: 1.6 });
    const pg = asm('p_progs', root, { title: "3 个程序", sub: "每个都以为整台机器归自己" });
    const pb = M.PROGS.map(p => block(pg, `Program: ${p}`, 'dark', [1.1, 0.7, 0.8]));
    const wait = i => V(ox - 3.2 + i * 3.2, 0.35, 3.6);
    const mg = asm('p_memory', root, { title: "内存", sub: "先是内核的页框,然后是每个程序自己的" });
    const mem = strip(mg, { x0: ox - 5.6, y: 0.2, z: -3.6, n: M.MEM.frames, w: 0.9, names: i => i < M.MEM.kernel ? "内核内存" : "内存页框" });
    const dg = asm('p_disk', root, { title: "圆盘", sub: "文件,通过内核共享" });
    disk(dg, V(ox + 6.4, 0, -0.4), "圆盘", { s: 0.9 });
    let st = M.shareAt(0);
    labels.push(...M.PROGS.map((p, i) => live(() => (st.run === i ? null : wait(i).add(V(-0.5, 0.9, 0))), () => p, 'mark')),
      live(() => V(ox - 0.6, 2.4, 0), () => M.PROGS[st.run], "vec red"),
      mark('kernel', () => mem.at(0).add(V(0.2, -0.5, 0.6)), 'tick'),
      ...M.PROGS.map((p, i) => mark(p, () => mem.at(M.regionOf(i)[0] + 1).add(V(0.3, -0.5, 0.6)), 'tick')),
      mark('free', () => mem.at(M.MEM.frames - 1).add(V(0.2, -0.5, 0.6)), 'tick'),
      mark('CPU', V(ox - 0.3, -0.2, 1.8)), mark('memory', V(ox - 6.6, -0.2, -2.6)), mark('disk', V(ox + 5.8, -0.2, 1.4)),
      live(() => V(ox - 1.6, 4.0, 0), () => `running: ${M.PROGS[st.run]}`, 'board'));
    ups.push(s => {
      st = M.shareAt(M.T(s, 'k_share'));
      pb.forEach((b, i) => {
        if (i === st.run) b.position.copy(arc(tmp, wait(i), V(ox, 0.75, 0), st.hop, 1.2)); else b.position.copy(wait(i));
        b.material = shadeMat(i === st.run ? 'red' : 'dark');
      });
      for (let f = 0; f < M.MEM.frames; f++) {
        const owner = M.PROGS.findIndex((_, i) => f >= M.regionOf(i)[0] && f < M.regionOf(i)[1]);
        mem.set(f, f < M.MEM.kernel ? 'blue' : owner < 0 ? null : owner === st.run ? 'red' : 'paper');
      }
    });
  }

  // ---------- user mode and kernel mode: a privileged instruction is stopped; a system call goes through the gate ----------
  {
    const ox = ST.modes, yU = 3.2;
    const ug = asm('p_userspace', root, { title: "用户空间", sub: `环 ${M.URING}:没有特权指令` });
    floor(ug, ox, yU, 12, 5, "用户空间");
    const kg = asm('p_kernelspace', root, { title: "内核空间", sub: `环 ${M.KRING}:整台机器` });
    floor(kg, ox, 0, 12, 5, "内核空间", 'dark');
    chip(kg, V(ox + 3.6, 0.08, 0), 'CPU', { s: 0.9 });
    const gg = asm('p_gate', root, { title: "闸门", sub: "唯一的下行通道:陷入内核选定的入口" });
    const gate = part(gg, box(1.4, yU - 0.2, 0.2, 0.04), { pal: 'blue', tone: 'mid', name: "陷阱门", pos: [ox - 3, yU / 2, 1.6], mat: shadeMat('blue', { opacity: 0.45 }) });
    const wg = asm('p_wall', root, { title: "特权指令", sub: "在用户态被拦下:CPU 改为陷入内核" });
    const wall = part(wg, box(3.4, 0.12, 2.2, 0.03), { pal: 'red', tone: 'mid', name: "特权检查", pos: [ox + 0.8, yU - 0.2, 0] });
    const pg = asm('p_prog', root, { title: "一个程序", sub: "处于用户态" });
    const p = block(pg, "程序", 'paper', [1, 0.7, 0.8]);
    let st = M.modesAt(0);
    const start = V(ox - 4.4, yU + 0.45, 0);
    labels.push(mark("用户态", V(ox - 6.2, yU + 0.9, -2.2), 'board'), mark("内核态", V(ox - 6.2, 0.9, -2.2), 'board'),
      live(() => st.half === 0 && st.go > 0.1 ? V(ox - 1.6, yU + 2.2, 0) : null, () => `试图 ${M.PRIV[1]}`, "vec red"),
      live(() => st.half === 0 && st.hit > 0.5 ? V(ox - 0.4, yU - 0.9, 2.2) : null, () => "✕ 陷入:内核把它停止", "vec red"),
      live(() => st.half === 1 && st.go > 0.1 ? V(ox - 5.8, yU + 2.2, 0) : null, () => "请求:一次系统调用", "vec blue"),
      live(() => st.half === 1 && st.hit > 0.5 ? V(ox - 2.2, 0.9, 1.8) : null, () => "由内核完成,然后返回", "vec blue"),
      live(() => V(ox + 2.6, yU + 2.6, 0), () => (st.half === 1 && st.hit > 0.5 ? "模式位：内核" : "模式位：用户"), 'val'));
    ups.push(s => {
      st = M.modesAt(M.T(s, 'k_modes'));
      if (st.half === 0) { p.position.copy(start).lerp(V(ox + 0.8, yU + 0.45, 0), st.go); p.position.y += 0.25 * Math.sin(Math.PI * st.go) - 0.15 * st.hit; p.position.lerp(start, st.back); }
      else { p.position.copy(start).lerp(V(ox - 3, yU + 0.45, 1.6), st.go).lerp(V(ox - 3, 0.45, 1.6), st.hit).lerp(start, st.back); }
      p.material = shadeMat(st.half === 0 && st.hit > 0.3 ? 'red' : st.half === 1 && st.hit > 0.3 ? 'blue' : 'paper');
      wall.material = shadeMat(st.half === 0 && st.hit > 0.3 ? 'red' : 'base');
      gate.visible = true;
    });
  }

  // ---------- system calls: read() through the trap table to its handler and back ----------
  {
    const ox = ST.syscall, yU = 3.4;
    const cg = asm('p_code', root, { title: "程序的代码", sub: "一次 read() 调用,以及库为它做的事" });
    const pc = panel(cg, [ox - 4.6, yU + 2.2, -1.6], 8.0, 2.9, "程序代码");
    floor(cg, ox - 2, yU, 14, 4.4, "用户空间");
    const kg = asm('p_table', root, { title: "陷阱表", sub: "在启动时建立:调用号 → 处理程序" });
    floor(kg, ox - 2, 0, 14, 4.4, "内核空间", 'dark');
    const tbl = strip(kg, { x0: ox - 7.6, y: 0.45, z: 0.6, n: M.SYSCALLS.length, w: 0.95, h: 0.5, d: 0.8, names: i => `表项 ${M.SYSCALLS[i][0]}:${M.SYSCALLS[i][1]}` });
    const hg = asm('p_handler', root, { title: "read 处理程序", sub: "检查参数,读取,复制到 buf" });
    part(hg, box(2.2, 0.9, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "sys_read", pos: [ox + 1.6, 0.6, 0.6] });
    const dg = asm('p_rdisk', root, { title: "圆盘", sub: "只有内核能碰它" });
    disk(dg, V(ox + 5.6, 0.08, 0.4), "圆盘", { s: 0.75 });
    const tok = block(cg, "这次调用:read,4096 字节", 'red', [0.6, 0.42, 0.42]);
    let st = M.syscallAt(0);
    const P = [V(ox - 4.6, yU + 0.45, 0.6), V(ox - 1.2, yU + 0.45, 1.6), tbl.at(0).clone().add(V(0, 0.5, 0)), V(ox + 1.6, 1.35, 0.6), V(ox + 5.0, 1.1, 0.4), V(ox - 4.6, yU + 0.45, 0.6)];
    labels.push(...listing(M.CODE, pc.line(0), { lh: 0.42, now: () => st.x < 1 ? 4 : st.x >= M.LEGS ? 5 : -1 }),
      ...M.SYSCALLS.map(([n, nm], i) => mark(`${n} ${nm}`, () => tbl.at(i).add(V(-0.4, -0.55, 0.6)), 'tick')),
      mark("陷阱表", () => tbl.at(0).add(V(-0.6, 0.9, -0.4)), 'board'), mark("read 处理程序", V(ox + 0.6, 1.6, 1.4), 'board'),
      mark("用户态", V(ox - 9, yU + 0.8, 1.6), 'mark'), mark("内核态", V(ox - 9, 0.8, 1.6), 'mark'),
      live(() => V(ox - 1.2, -0.6, 2.8), () => M.STEPS[st.step], st.inK ? "vec blue" : "vec red"),
      live(() => st.x >= M.LEGS ? V(ox - 4.2, yU + 1.3, 0.6) : null, () => `n = ${M.WANT}`, 'val blue'));
    ups.push(s => {
      st = M.syscallAt(M.T(s, 'k_syscall'));
      tok.position.copy(arc(tmp, P[st.k], P[st.k + 1], st.w, st.k === 0 ? 0.6 : 0.8)); scaleIn(tok, st.fade);
      tok.material = shadeMat(st.inK ? 'blue' : 'red');
      M.SYSCALLS.forEach((_, i) => tbl.set(i, i === 0 && st.k === 2 ? 'red' : 'paper'));
    });
  }

  // ---------- interrupts and the timer: ticks every 4 ms hand the CPU back to the kernel ----------
  {
    const ox = ST.timer, W = 16, x0 = ox - W / 2, msX = ms => x0 + ms / M.SPAN_MS * W, yA = 2.6, yB = 1.6, yK = 0.6;
    const bg = asm('p_timeline', root, { title: "CPU 的时间", sub: "一毫秒一毫秒地看谁在运行" });
    part(bg, box(W + 1.6, 3.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "时间线", pos: [ox, 1.7, -0.6] });
    const tg = asm('p_ticks', root, { title: "时钟中断", sub: `每秒 ${M.HZ} 次:每 ${M.TICK_MS} ms 一次` });
    const ticks = M.TICKS.map(ms => part(tg, box(0.08, 3.2, 0.1, 0.02), { pal: 'red', tone: 'mid', name: `${ms} ms 处的时钟中断`, pos: [msX(ms), 1.7, -0.5] }));
    const ag = asm('p_runA', root, { title: "程序 A", sub: `一直运行到它的时间片(${M.QUANTUM_MS} ms)用完` });
    const a = bar(ag, "程序 A 正在运行", 'red', { h: 0.55, d: 0.5 });
    const b = bar(ag, "程序 B 正在运行", 'dark', { h: 0.55, d: 0.5 });
    const kg = asm('p_kblips', root, { title: "内核", sub: "每次时钟中断时短暂运行;在时间片结束时切换" });
    const ks = M.TICKS.map(ms => bar(kg, `${ms} ms 处的内核`, 'blue', { h: 0.55, d: 0.5 }));
    const cur = part(bg, box(0.06, 3.4, 0.14, 0.02), { pal: 'ink', tone: 'hi', name: "此刻" }); cur.userData.home = null;
    let st = M.timerAt(0);
    const K = 0.35;   // a kernel blip's width in ms, drawn wide enough to see
    labels.push(mark('A', V(x0 - 0.9, yA, 0), 'vec'), mark('B', V(x0 - 0.9, yB, 0), 'vec'), mark('kernel', V(x0 - 1.8, yK, 0), 'mark'),
      ...[0, ...M.TICKS].map(ms => mark(`${ms}`, V(msX(ms), -0.3, 0), 'tick')), mark('ms', V(msX(M.SPAN_MS) + 0.9, -0.3, 0), 'tick'),
      live(() => V(msX(Math.min(st.ms, M.SPAN_MS - 4)) + 0.2, 4.0, 0), () => st.ms < M.QUANTUM_MS ? "时钟中断:A 继续占有 CPU" : "时间片用完:内核切换到 B", st.ms < M.QUANTUM_MS ? "vec red" : "vec blue"));
    ups.push(s => {
      st = M.timerAt(M.T(s, 'k_timer'));
      const m = st.ms;
      a.set(msX(0), msX(Math.min(m, M.QUANTUM_MS)), yA, 0);
      b.set(msX(M.QUANTUM_MS + K), msX(Math.max(M.QUANTUM_MS + K, m)), yB, 0);
      ks.forEach((k, i) => { const t0 = M.TICKS[i]; k.set(msX(t0), msX(Math.min(m, t0 + K)), yK, 0); });
      ticks.forEach((tk, i) => { tk.visible = m >= M.TICKS[i] - 0.01; });
      cur.position.set(msX(m), 1.7, -0.3); cur.visible = st.fade > 0.05;
    });
  }

  // ---------- booting: firmware, boot loader, kernel, the first process ----------
  {
    const ox = ST.boot, n = M.BOOT.length, sx = i => ox - 8 + i * 3.2;
    const sg = asm('p_stages', root, { title: "启动过程", sub: "每个阶段装入下一个阶段" });
    const pads = M.BOOT.map(([nm], i) => part(sg, box(2.5, 0.4, 1.6, 0.05), { pal: i === 3 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [sx(i), 0.2, 0] }));
    for (let i = 0; i < n - 1; i++) setRod(rod(sg, { r: 0.03, name: "下一阶段" }), V(sx(i) + 1.25, 0.2, 0), V(sx(i + 1) - 1.25, 0.2, 0));
    const kg = asm('p_kinit', root, { title: "内核要准备的东西", sub: "在任何程序运行之前" });
    const pk = panel(kg, [sx(3), 3.6, -1.6], 6.6, 2.6, "内核启动");
    const tok = block(sg, "对 CPU 的控制权", 'red', [0.6, 0.42, 0.42]);
    let st = M.bootAt(0);
    labels.push(...M.BOOT.map(([nm], i) => mark(nm, V(sx(i) - 1.1, -0.25, 1.4), i === 3 ? "vec blue" : 'mark')),
      ...M.KERNEL_DOES.map((l, i) => live(() => st.kern > i ? pk.line(i, 0.44) : null, () => esc(`✓ ${l}`), 'code')),
      live(() => V(sx(0) - 1.2, 2.6, 0), () => M.BOOT[st.k][1], 'board'));
    ups.push(s => {
      st = M.bootAt(M.T(s, 'k_boot'));
      const i = Math.min(n - 2, Math.floor(st.x)), w = st.x - i;
      tok.position.copy(arc(tmp, V(sx(i), 0.65, 0), V(sx(i + 1), 0.65, 0), w, 1.0)); scaleIn(tok, st.fade);
      pads.forEach((p, j) => { p.material = shadeMat(j === st.k ? 'red' : j === 3 ? 'blue' : 'paper'); });
    });
  }

  // ---------- kernel designs: monolithic and microkernel, one file read each ----------
  {
    const ox = ST.designs, yU = 3.2, L = ox - 5.5, R = ox + 5.5;
    const mg = asm('p_mono', root, { title: "宏内核", sub: "所有服务都在内核空间(Linux)" });
    floor(mg, L, yU, 8.4, 3.6, "用户空间"); floor(mg, L, 0, 8.4, 3.6, "内核空间", 'dark');
    M.MONO.forEach((nm, i) => part(mg, box(1.4, 0.6, 1.2, 0.05), { pal: i === 2 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [L - 3.2 + i * 1.6, 0.45, 0.4] }));
    const ug = asm('p_micro', root, { title: "微内核", sub: "一个很小的内核;服务是用户进程(MINIX 3、seL4)" });
    floor(ug, R, yU, 8.4, 3.6, "用户空间"); floor(ug, R, 0, 8.4, 3.6, "内核空间", 'dark');
    M.MICRO_K.forEach((nm, i) => part(ug, box(1.5, 0.6, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: nm, pos: [R - 1.8 + i * 1.8, 0.45, 0.4] }));
    const srv = M.MICRO_U.map((nm, i) => part(ug, box(1.5, 0.6, 1.2, 0.05), { pal: i < 2 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [R - 1.0 + i * 1.9, yU + 0.45, 0.4] }));
    const ag = asm('p_apps', root, { title: "应用", sub: "请求读取一个文件" });
    [L - 3.2, R - 3.2].forEach(x => part(ag, box(1.3, 0.6, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "应用层", pos: [x, yU + 0.45, 0.4] }));
    const tm = block(ag, "请求", 'red', [0.42, 0.3, 0.3]), tu = block(ag, "请求", 'red', [0.42, 0.3, 0.3]);
    let st = M.designsAt(0);
    const appL = V(L - 3.2, yU + 1.0, 0.4), fsL = V(L, 1.0, 0.4), appR = V(R - 3.2, yU + 1.0, 0.4), kR = V(R, 1.0, 0.4), fsR = srv[0].position.clone().setY(yU + 1.0), drR = srv[1].position.clone().setY(yU + 1.0);
    const hops = [[appR, fsR], [fsR, drR], [drR, fsR], [fsR, appR]];
    labels.push(mark('monolithic', V(L - 1.4, yU + 2.4, 0), 'board'), mark('microkernel', V(R - 1.4, yU + 2.4, 0), 'board'),
      ...M.MONO.map((nm, i) => mark(nm, V(L - 3.2 + i * 1.6, -0.25 - 0.45 * (i % 2), 1.6), 'tick')),
      ...M.MICRO_K.map((nm, i) => mark(nm, V(R - 2.4 + i * 1.8, -0.2, 1.4), 'tick')),
      ...M.MICRO_U.map((nm, i) => mark(nm, V(R - 1.7 + i * 1.9, yU + 1.2 + 0.5 * (i % 2), 0.4), 'mark')),
      live(() => V(L - 2.2, -1.2, 1.6), () => `内核穿越次数:${Math.round(st.m * M.CROSS_MONO)}`, 'val'),
      live(() => V(R - 2.2, -1.2, 1.6), () => `内核穿越次数:${Math.floor(st.k) * 2 + (st.k % 1 > 0.5 ? 1 : 0)}`, "val red"));
    ups.push(s => {
      st = M.designsAt(M.T(s, 'k_designs'));
      tm.position.copy(st.m < 0.5 ? arc(tmp, appL, fsL, st.m * 2, 0.6) : arc(tmp, fsL, appL, st.m * 2 - 1, 0.6)); scaleIn(tm, st.fade);
      const i = Math.min(M.MESSAGES - 1, Math.floor(st.k)), w = st.k - i, [A, B] = hops[i];
      // every message dips through the kernel on its way
      tu.position.copy(w < 0.5 ? tmp.lerpVectors(A, kR, w * 2) : tmp.lerpVectors(kR, B, w * 2 - 1)); scaleIn(tu, st.fade);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
