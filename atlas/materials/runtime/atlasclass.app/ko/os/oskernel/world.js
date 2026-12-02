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
    const cg = asm('p_cpu', root, { title: "CPU", sub: "한 번에 프로그램 하나를 실행" });
    chip(cg, V(ox, 0, 0), 'CPU', { s: 1.6 });
    const pg = asm('p_progs', root, { title: "프로그램 세 개", sub: "저마다 기계를 혼자 쓴다고 믿음" });
    const pb = M.PROGS.map(p => block(pg, `Program: ${p}`, 'dark', [1.1, 0.7, 0.8]));
    const wait = i => V(ox - 3.2 + i * 3.2, 0.35, 3.6);
    const mg = asm('p_memory', root, { title: "메모리", sub: "커널의 프레임, 그다음 각 프로그램의 프레임" });
    const mem = strip(mg, { x0: ox - 5.6, y: 0.2, z: -3.6, n: M.MEM.frames, w: 0.9, names: i => i < M.MEM.kernel ? "커널 메모리" : "메모리 프레임" });
    const dg = asm('p_disk', root, { title: "원판", sub: "파일, 커널을 통해 공유됨" });
    disk(dg, V(ox + 6.4, 0, -0.4), "원판", { s: 0.9 });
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
    const ug = asm('p_userspace', root, { title: "사용자 공간", sub: `링 ${M.URING}: 특권 명령어 없음` });
    floor(ug, ox, yU, 12, 5, "사용자 공간");
    const kg = asm('p_kernelspace', root, { title: "커널 공간", sub: `링 ${M.KRING}: 기계 전체` });
    floor(kg, ox, 0, 12, 5, "커널 공간", 'dark');
    chip(kg, V(ox + 3.6, 0.08, 0), 'CPU', { s: 0.9 });
    const gg = asm('p_gate', root, { title: "관문", sub: "내려가는 유일한 길: 커널이 정한 진입점으로의 트랩" });
    const gate = part(gg, box(1.4, yU - 0.2, 0.2, 0.04), { pal: 'blue', tone: 'mid', name: "트랩 게이트", pos: [ox - 3, yU / 2, 1.6], mat: shadeMat('blue', { opacity: 0.45 }) });
    const wg = asm('p_wall', root, { title: "특권 명령어", sub: "사용자 모드에서 멈춤: 대신 CPU가 트랩함" });
    const wall = part(wg, box(3.4, 0.12, 2.2, 0.03), { pal: 'red', tone: 'mid', name: "권한 검사", pos: [ox + 0.8, yU - 0.2, 0] });
    const pg = asm('p_prog', root, { title: "프로그램", sub: "사용자 모드에서" });
    const p = block(pg, "프로그램", 'paper', [1, 0.7, 0.8]);
    let st = M.modesAt(0);
    const start = V(ox - 4.4, yU + 0.45, 0);
    labels.push(mark("사용자 모드", V(ox - 6.2, yU + 0.9, -2.2), 'board'), mark("커널 모드", V(ox - 6.2, 0.9, -2.2), 'board'),
      live(() => st.half === 0 && st.go > 0.1 ? V(ox - 1.6, yU + 2.2, 0) : null, () => `${M.PRIV[1]} 시도`, "vec red"),
      live(() => st.half === 0 && st.hit > 0.5 ? V(ox - 0.4, yU - 0.9, 2.2) : null, () => "✕ 트랩: 커널이 중단시킴", "vec red"),
      live(() => st.half === 1 && st.go > 0.1 ? V(ox - 5.8, yU + 2.2, 0) : null, () => "요청: 시스템 호출", "vec blue"),
      live(() => st.half === 1 && st.hit > 0.5 ? V(ox - 2.2, 0.9, 1.8) : null, () => "커널이 처리한 뒤 복귀함", "vec blue"),
      live(() => V(ox + 2.6, yU + 2.6, 0), () => (st.half === 1 && st.hit > 0.5 ? "모드 비트: 커널" : "모드 비트: 사용자"), 'val'));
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
    const cg = asm('p_code', root, { title: "프로그램의 코드", sub: "read() 호출, 그리고 라이브러리가 해 주는 일" });
    const pc = panel(cg, [ox - 4.6, yU + 2.2, -1.6], 8.0, 2.9, "프로그램 코드");
    floor(cg, ox - 2, yU, 14, 4.4, "사용자 공간");
    const kg = asm('p_table', root, { title: "트랩 테이블", sub: "부팅 때 설정: 호출 번호 → 핸들러" });
    floor(kg, ox - 2, 0, 14, 4.4, "커널 공간", 'dark');
    const tbl = strip(kg, { x0: ox - 7.6, y: 0.45, z: 0.6, n: M.SYSCALLS.length, w: 0.95, h: 0.5, d: 0.8, names: i => `항목 ${M.SYSCALLS[i][0]}: ${M.SYSCALLS[i][1]}` });
    const hg = asm('p_handler', root, { title: "read 핸들러", sub: "인수를 검사하고, 읽고, buf로 복사" });
    part(hg, box(2.2, 0.9, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "sys_read", pos: [ox + 1.6, 0.6, 0.6] });
    const dg = asm('p_rdisk', root, { title: "원판", sub: "커널만 건드림" });
    disk(dg, V(ox + 5.6, 0.08, 0.4), "원판", { s: 0.75 });
    const tok = block(cg, "호출: read, 4096바이트", 'red', [0.6, 0.42, 0.42]);
    let st = M.syscallAt(0);
    const P = [V(ox - 4.6, yU + 0.45, 0.6), V(ox - 1.2, yU + 0.45, 1.6), tbl.at(0).clone().add(V(0, 0.5, 0)), V(ox + 1.6, 1.35, 0.6), V(ox + 5.0, 1.1, 0.4), V(ox - 4.6, yU + 0.45, 0.6)];
    labels.push(...listing(M.CODE, pc.line(0), { lh: 0.42, now: () => st.x < 1 ? 4 : st.x >= M.LEGS ? 5 : -1 }),
      ...M.SYSCALLS.map(([n, nm], i) => mark(`${n} ${nm}`, () => tbl.at(i).add(V(-0.4, -0.55, 0.6)), 'tick')),
      mark("트랩 테이블", () => tbl.at(0).add(V(-0.6, 0.9, -0.4)), 'board'), mark("read 핸들러", V(ox + 0.6, 1.6, 1.4), 'board'),
      mark("사용자 모드", V(ox - 9, yU + 0.8, 1.6), 'mark'), mark("커널 모드", V(ox - 9, 0.8, 1.6), 'mark'),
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
    const bg = asm('p_timeline', root, { title: "CPU의 시간", sub: "밀리초 단위로 누가 실행되는가" });
    part(bg, box(W + 1.6, 3.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "연표", pos: [ox, 1.7, -0.6] });
    const tg = asm('p_ticks', root, { title: "타이머 인터럽트", sub: `초당 ${M.HZ}번: ${M.TICK_MS} ms마다 한 번` });
    const ticks = M.TICKS.map(ms => part(tg, box(0.08, 3.2, 0.1, 0.02), { pal: 'red', tone: 'mid', name: `${ms} ms의 틱`, pos: [msX(ms), 1.7, -0.5] }));
    const ag = asm('p_runA', root, { title: "프로그램 A", sub: `슬라이스(${M.QUANTUM_MS} ms)가 끝날 때까지 실행` });
    const a = bar(ag, "프로그램 A 실행 중", 'red', { h: 0.55, d: 0.5 });
    const b = bar(ag, "프로그램 B 실행 중", 'dark', { h: 0.55, d: 0.5 });
    const kg = asm('p_kblips', root, { title: "커널", sub: "틱마다 잠깐 실행되고, 슬라이스가 끝나면 전환" });
    const ks = M.TICKS.map(ms => bar(kg, `${ms} ms의 커널`, 'blue', { h: 0.55, d: 0.5 }));
    const cur = part(bg, box(0.06, 3.4, 0.14, 0.02), { pal: 'ink', tone: 'hi', name: "현재" }); cur.userData.home = null;
    let st = M.timerAt(0);
    const K = 0.35;   // a kernel blip's width in ms, drawn wide enough to see
    labels.push(mark('A', V(x0 - 0.9, yA, 0), 'vec'), mark('B', V(x0 - 0.9, yB, 0), 'vec'), mark('kernel', V(x0 - 1.8, yK, 0), 'mark'),
      ...[0, ...M.TICKS].map(ms => mark(`${ms}`, V(msX(ms), -0.3, 0), 'tick')), mark('ms', V(msX(M.SPAN_MS) + 0.9, -0.3, 0), 'tick'),
      live(() => V(msX(Math.min(st.ms, M.SPAN_MS - 4)) + 0.2, 4.0, 0), () => st.ms < M.QUANTUM_MS ? "틱: A가 CPU를 유지" : "슬라이스 종료: 커널이 B로 전환", st.ms < M.QUANTUM_MS ? "vec red" : "vec blue"));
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
    const sg = asm('p_stages', root, { title: "부팅 순서", sub: "각 단계가 다음 단계를 불러온다" });
    const pads = M.BOOT.map(([nm], i) => part(sg, box(2.5, 0.4, 1.6, 0.05), { pal: i === 3 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [sx(i), 0.2, 0] }));
    for (let i = 0; i < n - 1; i++) setRod(rod(sg, { r: 0.03, name: "다음 단계" }), V(sx(i) + 1.25, 0.2, 0), V(sx(i + 1) - 1.25, 0.2, 0));
    const kg = asm('p_kinit', root, { title: "커널이 설정하는 것", sub: "어떤 프로그램이 실행되기 전에" });
    const pk = panel(kg, [sx(3), 3.6, -1.6], 6.6, 2.6, "커널 시작");
    const tok = block(sg, "CPU 제어권", 'red', [0.6, 0.42, 0.42]);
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
    const mg = asm('p_mono', root, { title: "모놀리식 커널", sub: "모든 서비스가 커널 공간에 있음(리눅스)" });
    floor(mg, L, yU, 8.4, 3.6, "사용자 공간"); floor(mg, L, 0, 8.4, 3.6, "커널 공간", 'dark');
    M.MONO.forEach((nm, i) => part(mg, box(1.4, 0.6, 1.2, 0.05), { pal: i === 2 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [L - 3.2 + i * 1.6, 0.45, 0.4] }));
    const ug = asm('p_micro', root, { title: "마이크로커널", sub: "작은 커널, 서비스는 사용자 프로세스(MINIX 3, seL4)" });
    floor(ug, R, yU, 8.4, 3.6, "사용자 공간"); floor(ug, R, 0, 8.4, 3.6, "커널 공간", 'dark');
    M.MICRO_K.forEach((nm, i) => part(ug, box(1.5, 0.6, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: nm, pos: [R - 1.8 + i * 1.8, 0.45, 0.4] }));
    const srv = M.MICRO_U.map((nm, i) => part(ug, box(1.5, 0.6, 1.2, 0.05), { pal: i < 2 ? 'blue' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [R - 1.0 + i * 1.9, yU + 0.45, 0.4] }));
    const ag = asm('p_apps', root, { title: "애플리케이션", sub: "파일 읽기를 요청함" });
    [L - 3.2, R - 3.2].forEach(x => part(ag, box(1.3, 0.6, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "응용", pos: [x, yU + 0.45, 0.4] }));
    const tm = block(ag, "요청", 'red', [0.42, 0.3, 0.3]), tu = block(ag, "요청", 'red', [0.42, 0.3, 0.3]);
    let st = M.designsAt(0);
    const appL = V(L - 3.2, yU + 1.0, 0.4), fsL = V(L, 1.0, 0.4), appR = V(R - 3.2, yU + 1.0, 0.4), kR = V(R, 1.0, 0.4), fsR = srv[0].position.clone().setY(yU + 1.0), drR = srv[1].position.clone().setY(yU + 1.0);
    const hops = [[appR, fsR], [fsR, drR], [drR, fsR], [fsR, appR]];
    labels.push(mark('monolithic', V(L - 1.4, yU + 2.4, 0), 'board'), mark('microkernel', V(R - 1.4, yU + 2.4, 0), 'board'),
      ...M.MONO.map((nm, i) => mark(nm, V(L - 3.2 + i * 1.6, -0.25 - 0.45 * (i % 2), 1.6), 'tick')),
      ...M.MICRO_K.map((nm, i) => mark(nm, V(R - 2.4 + i * 1.8, -0.2, 1.4), 'tick')),
      ...M.MICRO_U.map((nm, i) => mark(nm, V(R - 1.7 + i * 1.9, yU + 1.2 + 0.5 * (i % 2), 0.4), 'mark')),
      live(() => V(L - 2.2, -1.2, 1.6), () => `커널 경계 넘기: ${Math.round(st.m * M.CROSS_MONO)}회`, 'val'),
      live(() => V(R - 2.2, -1.2, 1.6), () => `커널 경계 넘기: ${Math.floor(st.k) * 2 + (st.k % 1 > 0.5 ? 1 : 0)}회`, "val 빨간색"));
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
