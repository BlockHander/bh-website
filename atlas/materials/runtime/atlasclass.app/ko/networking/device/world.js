// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Devices stand on the
// table as paper solids (laptops, phones, a console, access points with their signal rings); readings stand behind
// them as meters and mono text panels, the way a task manager or a settings screen shows them.
// Color code: red is what the page is about (the reading out of range, the case being worked, the attacker's reach,
// the password being measured, readable captured data); blue the second quantity (the wireless signal, the user's own
// data, the fix that holds, controls that stop an attack). Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { device: 0, process: 40, ai: 80, taskmgr: 120, meters: 160, join: 200, share: 240, attack: 280, controls: 320, pw: 360, lock: 400, reuse: 440, wpa: 480 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const LIFT = 0.14;
const r0 = Math.round;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };

// a computing device standing on the table at pos (its foot): laptop, tablet, phone, console, server, router (an
// access point: a puck with two antennas)
function device(parent, kind, pos, name, { pal = 'paper', s = 1 } = {}) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'tablet') P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] });
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'console') { P(box(1.0, 0.24, 0.8, 0.04), { pos: [0, 0.12, 0] }); P(box(0.3, 0.03, 0.02, 0.01), { pal: 'dark', pos: [-0.25, 0.14, 0.41] }); }
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = ({ laptop: 0.9, tablet: 1.15, phone: 0.9, console: 0.4, server: 1.5, router: 0.75 }[kind] || 0.8) * s;
  return g;
}
// a small block that update() moves: a packet, a guess, a copy of some data
function block(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// an upright panel facing the camera (+z), centred at c; text lines go on it through line(i)
function panel(parent, c, w, h, name, pal = 'board') {
  part(parent, box(w, h, 0.08, 0.03), { pal, tone: 'lo', name, pos: c });
  return { line: (i, lh = 0.4, dx = 0) => V(c[0] - w / 2 + 0.3 + dx, c[1] + h / 2 - 0.4 - i * lh, c[2] + 0.08), c: V(...c), w, h };
}
// a vertical meter standing on the table: a ghost of its full height and a fill set from 0..100
function meter(parent, x, z, { h = 3, w = 0.7, name, y0 = 0 }) {
  part(parent, box(w, h, w * 0.7, 0.02), { pal: 'base', tone: 'faint', name, pos: [x, y0 + h / 2, z], mat: shadeMat('base', { opacity: 0.45 }) });
  const fill = part(parent, unitBox, { pal: 'dark', tone: 'mid', name }); fill.userData.home = null;
  return {
    set(v, pal) { const hh = Math.max(0.002, h * Math.min(v, 100) / 100); fill.scale.set(w * 0.8, hh, w * 0.56); fill.position.set(x, y0 + hh / 2, z); fill.material = shadeMat(pal); },
    at: v => V(x, y0 + h * v / 100, z), x, z, h, w, y0,
  };
}
// a line across a meter at value v (a threshold)
function level(parent, m, v, pal = 'red', name = "역치") {
  const r = rod(parent, { r: 0.025, pal, tone: 'mid', name }); setRod(r, m.at(v).add(V(-m.w / 2 - 0.25, 0, 0.3)), m.at(v).add(V(m.w / 2 + 0.25, 0, 0.3))); return r;
}
// the Wi-Fi icon: four bars of rising height, the first n filled
function barsIcon(parent, c, name, s = 1) {
  const bs = [0, 1, 2, 3].map(i => { const h = (0.18 + 0.16 * i) * s, m = part(parent, box(0.16 * s, h, 0.12 * s, 0.02), { pal: 'base', tone: 'mid', name }); m.userData.home = null; m.userData.h = h; m.userData.dx = (i - 1.5) * 0.24 * s; return m; });
  return (n, pal = 'blue', at = c) => bs.forEach((m, i) => { m.position.set(at.x + m.userData.dx, at.y + m.userData.h / 2, at.z); m.material = shadeMat(i < n ? pal : 'base'); });
}
// signal rings spreading from an access point, flat on the table; period seconds per ring (divides the scene's run)
function rings(parent, pos, { n = 3, R = 4, period = 2, name = "무선 신호" } = {}) {
  const mat = shadeMat('blue', { opacity: 0.4 });
  const rs = Array.from({ length: n }, () => { const m = part(parent, new THREE.TorusGeometry(1, 0.03, 6, 72), { pal: 'blue', tone: 'lo', name, mat }); m.rotation.x = Math.PI / 2; m.userData.home = null; return m; });
  return (t, on = 1) => rs.forEach((m, i) => { const f = M.frac(t / period + i / n), r = 0.5 + f * R; m.position.set(pos.x, pos.y + 0.55, pos.z); m.scale.set(r, r, 1); m.visible = on > 0.5 && f < 0.97; });
}
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a sluggish laptop, its four readings checked one by one ----------
  {
    const ox = ST.device, G = M.G0;
    const lg = asm('laptop0', root, { title: "느린 노트북", sub: "앱이 느리고 영상이 버퍼링됨" });
    const lap = device(lg, 'laptop', V(ox - 4.0, 0, 1.0), "노트북", { s: 2.0 });
    const spin = part(lap, new THREE.TorusGeometry(0.12, 0.022, 8, 40, Math.PI * 1.5), { pal: 'red', tone: 'hi', name: "버퍼링", pos: [0, 0.42, -0.22], rot: [-0.2, 0, 0] });
    spin.userData.home = null;
    const ag = asm('ap0', root, { title: "무선 액세스 포인트", sub: "노트북과 네트워크의 연결" });
    const apPos = V(ox - 6.4, 0, -3.2);
    device(ag, 'router', apPos, "무선 액세스 포인트", { s: 1.4 });
    const rg = rings(ag, apPos, { period: M.RUN.device / 8 });
    const gg = asm('gauges0', root, { title: "진단 수치", sub: "CPU, RAM, 여유 저장 공간, Wi-Fi 신호" });
    part(gg, box(8.4, 0.06, 3.2, 0.02), { pal: 'board', tone: 'faint', name: "진단 수치", pos: [ox + 3.4, 0.03, -0.2] });
    const ms = [0, 1, 2].map(i => meter(gg, ox + 0.6 + i * 1.9, -0.2, { h: 3.2, name: M.GAUGES0[i] }));
    const wifi = barsIcon(gg, V(ox + 6.3, 0, -0.2), "Wi-Fi 신호", 2.2);
    level(gg, ms[0], M.HIGH[0], 'red', "80% 선"); level(gg, ms[1], M.HIGH[0], 'red', "80% 선"); level(gg, ms[2], M.LOW_STORE, 'red', "10% 선");
    const ptr = part(gg, new THREE.ConeGeometry(0.22, 0.45, 20), { pal: 'ink', tone: 'hi', name: "점검 중", rot: [Math.PI, 0, 0] }); ptr.userData.home = null;
    let st = M.deviceAt(0), ram = G.ram;
    const gx = i => i < 3 ? ms[i].x : ox + 6.3;
    labels.push(...M.GAUGES0.map((g, i) => mark(g, () => V(gx(i) - 0.5, -0.1, 1.6))),
      live(() => ms[0].at(G.cpu).add(V(0.5, 0.25, 0)), () => `${G.cpu}%`, 'val'),
      live(() => ms[1].at(ram).add(V(0.5, 0.25, 0)), () => `${r0(ram)}%`, ram > M.HIGH[0] ? "val 빨간색" : 'val'),
      live(() => ms[2].at(G.free).add(V(0.5, 0.25, 0)), () => `${G.free}%`, 'val'),
      mark(`4칸 중 ${G.bars}칸`, () => V(ox + 6.3 - 0.4, 2.2, -0.2), 'val'),
      live(() => lap.position.clone().add(V(-1.4, 3.0, 0)), () => st.spin ? "앱이 느리고 영상이 버퍼링됨" : "다시 매끄럽게 작동 중", 'board'),
      live(() => st.fix > 0.5 ? ms[1].at(100).add(V(-0.8, 0.9, 0)) : null, () => "불필요한 앱을 닫음", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'device'); st = M.deviceAt(t); ram = G.ram + (G.ramFixed - G.ram) * st.fix;
      ms[0].set(G.cpu, 'dark'); ms[1].set(ram, ram > M.HIGH[0] ? 'red' : 'blue'); ms[2].set(G.free, 'dark'); wifi(G.bars, 'dark');
      ptr.visible = st.checking; ptr.position.set(gx(st.look), 4.0 + 0.12 * Math.sin(t * Math.PI * 2 / (M.RUN.device / 8)), -0.2);
      spin.visible = st.spin; spin.rotation.z = -t * Math.PI * 2 / (M.RUN.device / 16);
      rg(t);
    });
  }

  // ---------- 1.1 the troubleshooting process, worked on one case ----------
  {
    const ox = ST.process, n = M.STEPS.length, sx = i => ox - 7.5 + i * 3;
    const sg = asm('steps', root, { title: "문제 해결 과정", sub: "간단한 해결책을 먼저, 그다음 순서대로 단계 진행" });
    M.STEPS.forEach((nm, i) => part(sg, box(2.3, 0.4, 1.5, 0.05), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [sx(i), 0.2, 0] }));
    for (let i = 0; i < n - 1; i++) setRod(rod(sg, { r: 0.03, pal: 'ink', tone: 'mid', name: "다음 단계" }), V(sx(i) + 1.15, 0.2, 0), V(sx(i + 1) - 1.15, 0.2, 0));
    const bg = asm('loopback', root, { title: "해결 안 됨: 실행 단계로 돌아감", sub: "다음 해결책을 시도하고, 기록하고, 다시 확인" });
    const a = V(sx(5), 0.5, 0.5), b = V(sx(4), 0.5, 0.5);
    const back = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V(0, 0, 2.4)), b);
    part(bg, new THREE.TubeGeometry(back, 40, 0.05, 8), { pal: 'blue', tone: 'mid', name: "실행 단계로 돌아가기" });
    const cg = asm('case', root, { title: "사건", sub: "계속 버퍼링되는 영상" });
    const tok = block(cg, "사례: 영상 버퍼링", 'red', [0.6, 0.45, 0.45]);
    const ng = asm('notes', root, { title: "문서화", sub: "취한 모든 단계와 그 결과" });
    const pn = panel(ng, [ox - 0.2, 3.6, -2.2], 9.6, 3.7, "문제 해결 메모");
    const tmp = V();
    let st = M.processAt(0);
    const stop = i => V(sx(i), 0.65, 0);
    labels.push(...M.STEPS.map((nm, i) => mark(i ? `${i}. ${nm}` : nm, () => V(sx(i) - 1.1, -0.2, 1.4))),
      ...M.NOTES.map((nt, i) => live(() => st.notes > i ? pn.line(i, 0.42) : null, () => esc(`${i + 1}  ${nt}`), 'code')),
      mark('notes', () => pn.c.clone().add(V(-4.6, 2.2, 0)), 'board'),
      live(() => st.k === 5 && st.move > 0.99 ? stop(5).add(V(-0.4, 1.0, 0)) : null, () => "✕ 해결 안 됨", "vec red"),
      live(() => st.k === 7 && st.move > 0.99 ? stop(5).add(V(-0.4, 1.0, 0)) : null, () => "✓ 해결됨", "vec blue"),
      mark("문제가 둘 이상?", () => a.clone().lerp(b, 0.5).add(V(-1.2, -0.3, 2.3)), "vec blue"));
    ups.push(s => {
      st = M.processAt(M.T(s, 'process'));
      const back2 = st.at === 4 && st.from === 5;
      if (back2) tok.position.copy(back.getPoint(st.move)).setY(0.65 + Math.sin(Math.PI * st.move) * 0.5);
      else tok.position.copy(arc(tmp, stop(st.from), stop(st.at), st.move, 1.0));
      scaleIn(tok, st.fade);
    });
  }

  // ---------- 1.1 AI in troubleshooting: diagnostics in, a suggestion out, checked by a person ----------
  {
    const ox = ST.ai, y = 2.2, w = 5.2, h = 2.6;
    const lg = asm('log', root, { title: "진단 데이터", sub: "오류 메시지와 상태 수치" });
    const pl = panel(lg, [ox - 6, y, 0], w, h, "오류 메시지와 상태 수치");
    const ag = asm('aitool', root, { title: "AI 도구", sub: "가능성 높은 원인과 해결책을 제안함" });
    part(ag, box(w + 0.3, h + 0.3, 0.04, 0.03), { pal: 'blue', tone: 'lo', name: "AI 도구", pos: [ox, y, -0.08], mat: shadeMat('blue', { opacity: 0.35 }) });
    const pa = panel(ag, [ox, y, 0], w, h, "AI 제안");
    const hg = asm('human', root, { title: "사람의 판단", sub: "해결책을 적용하고 직접 확인함" });
    const ph = panel(hg, [ox + 6, y, 0], w, h, "수동 확인");
    const lap = device(hg, 'laptop', V(ox + 6, 0, 2.2), "노트북", { s: 1.6 });
    const tok = block(ag, "진단 데이터", 'red', [0.5, 0.36, 0.3]);
    const tmp = V();
    let st = M.aiAt(0);
    const P = (p, i) => p.line(i, 0.5);
    labels.push(...M.LOG.map((l, i) => live(() => st.log > 0.5 ? P(pl, i) : null, () => esc(l), 'code')),
      ...M.AI_SAYS.map((l, i) => live(() => st.ai > 0.5 ? P(pa, i) : null, () => esc(l), 'code')),
      ...M.HUMAN.map((l, i) => live(() => st.human > 0.5 && (i < 2 || st.ok > 0.5) ? P(ph, i) : null, () => esc(l), 'code')),
      mark("진단 데이터", () => V(ox - 8.4, y + h / 2 + 0.5, 0), 'board'), mark("AI 도구", () => V(ox - 2.4, y + h / 2 + 0.5, 0), 'board'), mark("사람이 확인함", () => V(ox + 3.6, y + h / 2 + 0.5, 0), 'board'),
      live(() => st.ok > 0.5 ? lap.position.clone().add(V(0.9, 1.6, 0)) : null, () => "기능 복구됨", "vec blue"));
    ups.push(s => {
      st = M.aiAt(M.T(s, 'ai'));
      const A = V(ox - 6, y - h / 2 - 0.4, 0.6), B = V(ox, y - h / 2 - 0.4, 0.6), C = V(ox + 6, y - h / 2 - 0.4, 0.6);
      if (st.go2 > 0) arc(tmp, B, C, st.go2, 1.4); else arc(tmp, A, B, st.go1, 1.4);
      tok.position.copy(tmp); tok.visible = st.go1 > 0 && st.go2 < 1;
    });
  }

  // ---------- 1.1 a task manager: the frozen editor pushes CPU and RAM past 80–90%; ending it brings them down ----------
  {
    const ox = ST.taskmgr, w = 7.6, h = 3.4;
    const pg = asm('procs', root, { title: "작업 관리자", sub: "실행 중인 각 프로세스와 그것이 쓰는 CPU와 RAM" });
    const pp = panel(pg, [ox - 2.6, 2.3, 0], w, h, "프로세스 목록");
    const sel = part(pg, box(w - 0.3, 0.42, 0.04, 0.02), { pal: 'red', tone: 'lo', name: "선택됨: 작업 끝내기", mat: shadeMat('red', { opacity: 0.25 }) }); sel.userData.home = null;
    const cg = asm('cpu', root, { title: "CPU 사용률", sub: `${M.HIGH[0]}–${M.HIGH[1]}%를 넘는 상태가 계속됨: 과부하` });
    const mc = meter(cg, ox + 3.2, 0, { h: 4.2, name: "CPU 사용률" });
    const rg = asm('ram', root, { title: "RAM 사용률", sub: `${M.HIGH[0]}–${M.HIGH[1]}%를 넘는 상태가 계속됨: 단기 기억 장치가 거의 남지 않음` });
    const mr = meter(rg, ox + 5.2, 0, { h: 4.2, name: "RAM 사용률" });
    [[cg, mc], [rg, mr]].forEach(([g, m]) => { const b = part(g, box(m.w + 0.5, m.h * (M.HIGH[1] - M.HIGH[0]) / 100, 0.05, 0.01), { pal: 'red', tone: 'faint', name: `${M.HIGH[0]}–${M.HIGH[1]}% 구간`, mat: shadeMat('red', { opacity: 0.22 }), pos: [m.x, m.h * (M.HIGH[0] + M.HIGH[1]) / 200, m.z + 0.45] }); });
    let st = M.taskAt(0);
    const row = (i, lh = 0.44) => pp.line(i + 1.2, lh);
    const fmtRow = (nm, c, r) => `${nm.padEnd(27)}${String(c).padStart(4)}%  ${r.toFixed(1).padStart(4)} GB`;
    labels.push(mark(esc(`${'process'.padEnd(27)}${'CPU'.padStart(5)}  ${'RAM'.padStart(7)}`), pp.line(0, 0.44), 'code'),
      live(() => row(0), () => st.on > 0.02 ? esc(fmtRow(M.PROCS[0][0], r0(M.PROCS[0][1] * st.on), M.PROCS[0][2] * st.on)) : esc(`${M.PROCS[0][0].split(' ')[0]}: 작업 종료됨`), 'code'),
      ...M.ENDED.map((p, i) => mark(esc(fmtRow(...p)), row(i + 1), 'code')),
      live(() => st.select > 0.5 ? row(0).add(V(w - 1.4, 0.55, 0)) : null, () => "작업 끝내기", "vec red"),
      mark('CPU', () => V(mc.x - 0.3, -0.25, 1.2)), mark('RAM', () => V(mr.x - 0.3, -0.25, 1.2)),
      live(() => mc.at(st.cpu).add(V(0.55, 0.2, 0)), () => `${r0(st.cpu)}%`, M.high(st.cpu) ? "val 빨간색" : 'val'),
      live(() => mr.at(st.ram).add(V(0.55, 0.2, 0)), () => `${r0(st.ram)}%`, M.high(st.ram) ? "val 빨간색" : 'val'),
      mark(`${M.HIGH[0]}–${M.HIGH[1]}%`, () => mr.at(M.HIGH[1]).add(V(0.7, 0.1, 0.4)), 'tick'),
      mark(`RAM: ${M.RAM_GB} GB`, () => V(mr.x - 0.6, mr.h + 0.6, 0), 'mark'));
    ups.push(s => {
      st = M.taskAt(M.T(s, 'taskmgr'));
      mc.set(st.cpu, M.high(st.cpu) ? 'red' : 'blue'); mr.set(st.ram, M.high(st.ram) ? 'red' : 'blue');
      sel.visible = st.select > 0.01; sel.position.copy(row(0)).add(V(w / 2 - 0.3, 0, -0.04));
    });
  }

  // ---------- 1.1 storage, signal and heat ----------
  {
    const ox = ST.meters;
    // storage: a drive and its free-space meter, with the 10% line
    const sg = asm('storage', root, { title: "여유 저장 공간", sub: `${M.LOW_STORE}% 미만: 안정적으로 작동하지 않을 수 있음` });
    part(sg, box(1.8, 0.35, 1.3, 0.04), { pal: 'dark', tone: 'mid', name: `드라이브: ${M.STORE.size} GB`, pos: [ox - 7.6, 0.18, 0.6] });
    const ms = meter(sg, ox - 5.6, 0.6, { h: 4, name: "여유 저장 공간" });
    level(sg, ms, M.LOW_STORE, 'red', `${M.LOW_STORE}% 선`);
    // signal: a laptop walks away from the access point and back; its Wi-Fi bars follow
    const wg = asm('signal', root, { title: "무선 신호", sub: "거리와 벽 때문에 약해짐" });
    const apPos = V(ox - 3.2, 0, 0.6);
    device(wg, 'router', apPos, "무선 액세스 포인트", { s: 1.3 });
    const rg = rings(wg, apPos, { R: 5.6, period: M.RUN.meters / 9 });
    const lap = device(wg, 'laptop', V(), "노트북", { s: 1.5 }); lap.userData.home = null;
    const wifi = barsIcon(wg, V(), "Wi-Fi 신호 막대", 1.4);
    // heat: a laptop whose vent is blocked, and its temperature
    const hg = asm('heat', root, { title: "온도", sub: "통풍 불량, 장시간 과부하, 덥거나 햇볕이 드는 장소" });
    device(hg, 'laptop', V(ox + 6.0, 0, 0.6), "노트북", { s: 1.5 });
    const vent = part(hg, box(1.6, 0.9, 0.3, 0.05), { pal: 'dark', tone: 'mid', name: "막힌 통풍구 (쿠션)" }); vent.userData.home = null;
    part(hg, cyl(0.22, 3.4, 24), { pal: 'base', tone: 'mid', name: "온도", pos: [ox + 8.2, 1.7, 0.6], mat: shadeMat('base', { opacity: 0.5 }) });
    const merc = part(hg, cyl(0.15, 1, 20), { pal: 'red', tone: 'hi', name: "온도" }); merc.userData.home = null;
    part(hg, new THREE.SphereGeometry(0.34, 20, 14), { pal: 'red', tone: 'hi', name: "온도", pos: [ox + 8.2, 0.2, 0.6] });
    let st = M.metersAt(0);
    const lx = d => apPos.x + d * 0.7;
    labels.push(live(() => ms.at(st.free).add(V(0.6, 0.2, 0)), () => `${r0(st.free)}% 여유`, st.free < M.LOW_STORE ? "val 빨간색" : 'val'),
      mark(`${M.LOW_STORE}%`, () => ms.at(M.LOW_STORE).add(V(-0.75, 0, 0.4)), 'tick'),
      live(() => st.free > M.LOW_STORE + 5 ? ms.at(100).add(V(-1.6, 0.6, 0)) : null, () => "임시 파일 삭제, 사진은 클라우드로", "vec blue"),
      mark("여유 저장 공간", () => V(ox - 8.2, -0.2, 2.0)), mark('signal', () => V(ox - 3.6, -0.2, 2.6)), mark('heat', () => V(ox + 5.6, -0.2, 2.6)),
      live(() => V(lx(st.d) - 0.8, 3.5, 0.6), () => `4칸 중 ${M.bars(st.d)}칸 · ${st.d.toFixed(1)} m`, st.bars <= 1 ? "val 빨간색" : 'val'),
      live(() => st.hot > 0.7 ? V(ox + 4.6, 2.9, 0.6) : null, () => "과열: 식히려고 느려지는 중", "vec red"),
      live(() => st.vent > 0.5 ? V(ox + 4.8, -0.2, 3.2) : null, () => "통풍구 열림", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'meters'); st = M.metersAt(t);
      ms.set(st.free, st.free < M.LOW_STORE ? 'red' : 'blue');
      lap.position.set(lx(st.d), 0, 0.6);
      wifi(st.bars, st.bars <= 1 ? 'red' : 'blue', V(lx(st.d), 1.75, 0.6));
      rg(t);
      vent.position.set(ox + 6.0 + 2.2 * st.vent, 0.45, 1.9 + 1.2 * st.vent);
      const th = 0.6 + 2.6 * st.hot; merc.scale.set(1, th, 1); merc.position.set(ox + 8.2, 0.2 + th / 2, 0.6);
    });
  }

  // ---------- 1.2 joining a wireless network: Wi-Fi on, pick the SSID, the password (case-sensitive), verify ----------
  {
    const ox = ST.join;
    const ag = asm('ap', root, { title: "액세스 포인트", sub: "네트워크 이름인 SSID를 알리는 중" });
    const apPos = V(ox + 4.6, 0, -0.6);
    device(ag, 'router', apPos, "무선 액세스 포인트: HomeNet", { s: 1.5 });
    const rg = rings(ag, apPos, { R: 4.6, period: M.RUN.join / 9 });
    const sg = asm('ssids', root, { title: "사용 가능한 네트워크", sub: "기기의 네트워크 설정에서" });
    const pn = panel(sg, [ox - 3.4, 3.2, -1.4], 6.2, 3.2, "네트워크 설정");
    const sel = part(sg, box(5.8, 0.4, 0.04, 0.02), { pal: 'red', tone: 'lo', name: "선택한 네트워크", mat: shadeMat('red', { opacity: 0.25 }) }); sel.userData.home = null;
    const jg = asm('joiner', root, { title: "내 노트북", sub: "무선 어댑터가 켜지고, 그다음 연결됨" });
    const lap = device(jg, 'laptop', V(ox - 2.2, 0, 1.6), "노트북", { s: 1.8 });
    const link = rod(jg, { r: 0.05, pal: 'blue', tone: 'hi', name: "무선 연결" });
    const pks = [0, 1, 2].map(() => block(jg, "데이터", 'blue', [0.28, 0.2, 0.2]));
    let st = M.joinAt(0);
    const typed = () => st.typed2 > 0 ? M.PASS.slice(0, Math.round(M.PASS.length * st.typed2)) : M.WRONG.slice(0, Math.round(M.WRONG.length * st.typed1));
    const L = i => pn.line(i, 0.44);
    labels.push(live(() => L(0), () => st.on > 0.5 ? "Wi-Fi: 켜짐" : "Wi-Fi: 꺼짐", 'code'),
      ...M.SSIDS.map(([nm, sec, b], i) => live(() => st.list > 0.5 ? L(i + 1) : null, () => esc(`${nm.padEnd(16)}${(sec ? 'secured' : 'open').padEnd(9)}${b} bars`), 'code')),
      live(() => st.pick > 0.5 ? L(4.4) : null, () => esc(`password: ${typed()}`), 'code'),
      live(() => st.wrong > 0.5 ? L(5.4) : null, () => "비밀번호 오류: 비밀번호는 대소문자를 구분합니다", "vec red"),
      live(() => st.verify > 0.5 ? L(5.4) : null, () => "연결됨 · 오류 없음 · 인터넷 정상", "vec blue"),
      live(() => st.list > 0.5 ? L(3).add(V(6.3, 0, 0)) : null, () => "모르는 네트워크와 개방형 네트워크: 피할 것", "vec grey"),
      mark("SSID: HomeNet", () => apPos.clone().add(V(-0.6, 1.8, 0)), "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'join'); st = M.joinAt(t);
      rg(t);
      sel.visible = st.pick > 0.01; sel.position.copy(L(1)).add(V(2.6, 0, -0.04));
      const A = lap.position.clone().add(V(0, 1.4, 0)), B = apPos.clone().add(V(0, 0.8, 0));
      link.visible = st.link > 0.01; if (link.visible) setRod(link, A, A.clone().lerp(B, st.link));
      pks.forEach((m, i) => { const f = M.frac(t / (M.RUN.join / 18) + i / 3); m.visible = st.verify > 0.5; m.position.lerpVectors(i % 2 ? A : B, i % 2 ? B : A, f); });
    });
  }

  // ---------- 1.2 sharing bandwidth: four devices on one connection; pause the update, drop the phone ----------
  {
    const ox = ST.share, B = M.LINK, n = M.SHARE_DEV.length, zs = [-3.3, -1.1, 1.1, 3.3];
    const rg = asm('router1', root, { title: "가정용 라우터", sub: `${B} Mbps 연결 하나 (가상의 값)` });
    const rp = V(ox - 3.6, 0, 0);
    device(rg, 'router', rp, "라우터", { s: 1.6 });
    setRod(rod(rg, { r: 0.22, pal: 'dark', tone: 'mid', name: `인터넷 연결: ${B} Mbps` }), V(ox - 9.4, LIFT + 0.1, 0), rp.clone().setY(LIFT + 0.1));
    const lg = asm('lanes', root, { title: "대역폭 나눠 쓰기", sub: "활성 기기마다 일부를 차지함" });
    const hg = asm('hogs', root, { title: "그 밖의 요구", sub: "대용량 업데이트와 필요 없는 기기" });
    const devs = M.SHARE_DEV.map(([k, nm], j) => device(M.DROP.includes(j) ? hg : lg, k, V(ox + 4.4, 0, zs[j]), nm[0].toUpperCase() + nm.slice(1), { s: 1.3 }));
    const lanes = zs.map((z, j) => rod(lg, { r: 0.1, pal: j ? 'dark' : 'red', tone: 'mid', name: `대역폭의 몫: ${M.SHARE_DEV[j][1]}` }));
    const pk = zs.map((_, j) => Array.from({ length: 4 }, () => block(lg, "데이터", j ? 'dark' : 'red', [0.3, 0.2, 0.2])));
    let st = M.shareAt(0);
    const sh = j => M.DROP.includes(j) ? M.SHARE_ALL * (1 - st.off) : B / st.n;
    labels.push(...M.SHARE_DEV.map(([, nm], j) => live(() => V(ox + 5.6, 0.4, zs[j]), () => `${nm}: ${r0(sh(j))} Mbps`, j ? 'mark' : "vec red")),
      mark(`${B} Mbps 수신`, () => V(ox - 9.0, 1.0, 0), 'val'),
      live(() => st.off > 0.5 ? V(ox + 0.4, 2.4, -4.2) : null, () => "업데이트 일시 중지됨 · 휴대폰 연결 끊김", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'share'); st = M.shareAt(t);
      zs.forEach((z, j) => {
        const v = sh(j), A = rp.clone().setY(LIFT + 0.1), D = V(ox + 3.6, LIFT + 0.1, z);
        lanes[j].visible = v > 0.5; if (v > 0.5) { setRod(lanes[j], A, D); lanes[j].scale.x = lanes[j].scale.z = 0.25 + v / B * 3; }
        // more bandwidth, more data at once: packets spaced by share
        const k = Math.round(v / (B / 8));
        pk[j].forEach((m, i) => { m.visible = i < k; m.position.lerpVectors(A, D, M.frac(t / (M.RUN.share / 8) + i / Math.max(k, 1))).setY(0.45); });
      });
    });
  }

  // ---------- 1.3 what an attack costs: data copied out and sold; malware in, spreading ----------
  {
    const ox = ST.attack;
    const vg = asm('victim', root, { title: "내 노트북", sub: "계정, 파일, 개인 정보" });
    const vp = V(ox + 1.6, 0, 0);
    const vic = device(vg, 'laptop', vp, "내 노트북", { s: 2.0 });
    const tint = part(vic, box(1.0, 0.64, 0.02, 0.01), { pal: 'red', tone: 'hi', name: "악성코드 실행 중", pos: [0, 0.4, -0.22], rot: [-0.2, 0, 0], mat: shadeMat('red', { opacity: 0.6 }) }); tint.userData.home = null;
    const data = M.DATA.map((d, i) => part(vg, box(0.9, 0.4, 0.7, 0.04), { pal: 'blue', tone: 'mid', name: d[0].toUpperCase() + d.slice(1), pos: [ox + 0.6 + i * 1.1, 0.2, 2.4] }));
    const ag = asm('attacker', root, { title: "공격자", sub: "디지털 또는 물리적 방식의 무단 접근" });
    const ap = V(ox - 6.6, 0, 0);
    device(ag, 'laptop', ap, "공격자", { pal: 'dark', s: 1.8 });
    const reach = rod(ag, { r: 0.07, pal: 'red', tone: 'hi', name: "무단 접근" });
    const pile = V(ox - 6.6, 0.2, 3.4);
    part(ag, box(2.4, 0.08, 1.4, 0.03), { pal: 'base', tone: 'lo', name: "유출되거나 팔림", pos: [pile.x, 0.04, pile.z] });
    const sg = asm('stolen', root, { title: "노출된 데이터", sub: "유출되거나 팔려서 사기에 쓰임" });
    const copies = M.DATA.map((d, i) => block(sg, `${d}의 사본`, 'red', [0.9, 0.4, 0.7]));
    const mg = asm('malware', root, { title: "악성코드", sub: "느려지고, 멈추고, 염탐하고, 퍼짐" });
    const mal = block(mg, "악성코드", 'red', [0.5, 0.5, 0.5]);
    const nbrs = [['tablet', V(ox + 6.6, 0, -2.6)], ['server', V(ox + 6.6, 0, 2.4)]].map(([k, p]) => { const d = device(vg, k, p, k === 'tablet' ? "다른 기기" : "공유 서버", { s: 1.3 }); setRod(rod(vg, { r: 0.04, pal: 'dark', tone: 'mid', name: "네트워크 링크" }), vp.clone().setY(LIFT), p.clone().setY(LIFT)); return p; });
    const sp = nbrs.map(() => block(mg, "악성코드 전파 중", 'red', [0.36, 0.36, 0.36]));
    const ring = nbrs.map(p => { const m = part(mg, new THREE.TorusGeometry(0.9, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "감염됨", pos: [p.x, 0.05, p.z], rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return m; });
    const tmp = V();
    let st = M.attackAt(0);
    labels.push(...M.DATA.map((d, i) => mark(d, () => V(ox + 0.6 + i * 1.1 - 0.4, -0.2, 3.3 + 0.45 * i))),
      mark('adversary', () => ap.clone().add(V(-0.8, -0.3, 1.8))), mark("유출되거나 팔림", () => pile.clone().add(V(-1.1, -0.4, 1.0))),
      live(() => st.sell > 0.9 ? pile.clone().add(V(-1.4, 1.6, 0)) : null, () => "내 이름으로 사기, 구매, 대출", "vec red"),
      live(() => st.mal > 0.9 ? vp.clone().add(V(-0.6, 2.6, 0)) : null, () => "느려지고, 멈추고, 감시당함", "vec red"),
      live(() => st.spread > 0.9 ? nbrs[0].clone().add(V(-0.4, 2.0, 0)) : null, () => "다른 시스템으로 퍼짐", "vec red"));
    ups.push(s => {
      st = M.attackAt(M.T(s, 'attack'));
      const A = ap.clone().setY(1.0), B = vp.clone().setY(1.0);
      reach.visible = st.link > 0.01; if (reach.visible) setRod(reach, A, A.clone().lerp(B, st.link));
      copies.forEach((m, i) => {
        const home = data[i].position, w = M.smooth(st.take * 1.6 - i * 0.3);
        if (st.sell > 0) m.position.copy(arc(tmp, A.clone().add(V(0, 0.4, 0)), pile.clone().add(V((i - 1) * 0.6, 0.3 + i * 0.1, 0)), st.sell, 1.0));
        else m.position.copy(arc(tmp, home, A.clone().add(V(0, 0.4 + i * 0.45, 0)), w, 2.0));
        m.visible = w > 0.01 && st.fade > 0.01;
      });
      mal.position.copy(arc(tmp, A, B.clone().add(V(0, 0.4, 0)), st.mal, 1.6)); mal.visible = st.mal > 0.01 && st.mal < 0.99 && st.fade > 0.01;
      tint.visible = st.mal > 0.99 && st.fade > 0.01;
      vic.position.x = vp.x + (st.mal > 0.99 && st.fade > 0.5 ? 0.04 * Math.sin(s.c * 40) * (s.reduced ? 0 : 1) : 0);
      sp.forEach((m, i) => { m.position.copy(arc(tmp, B, nbrs[i].clone().setY(0.8), st.spread, 1.0)); m.visible = st.spread > 0.01 && st.spread < 0.99; });
      ring.forEach(m => { m.visible = st.spread > 0.99 && st.fade > 0.01; });
    });
  }

  // ---------- 1.3 security controls: four threats come at a device; with the controls in place they stop ----------
  {
    const ox = ST.controls, zs = [-3.3, -1.1, 1.1, 3.3], x0 = ox - 7.4, xw = ox + 0.6, xd = ox + 5.2;
    const tg = asm('threats', root, { title: "위협", sub: "취약한 인증, 피싱, 어깨너머 엿보기, 악성코드" });
    const th = zs.map((z, j) => Array.from({ length: 2 }, () => block(tg, M.THREATS[j][0][0].toUpperCase() + M.THREATS[j][0].slice(1), 'red', [0.5, 0.36, 0.36])));
    zs.forEach(z => setRod(rod(tg, { r: 0.02, pal: 'dark', tone: 'faint', name: "침입 경로" }), V(x0, LIFT, z), V(xd - 1.2, LIFT, z * 0.3)));
    const wg = asm('walls', root, { title: "보안 통제", sub: "취약점마다 하나씩 선택함" });
    const walls = zs.map((z, j) => { const m = part(wg, box(0.3, 1.6, 1.7, 0.05), { pal: 'blue', tone: 'mid', name: M.THREATS[j][1][0].toUpperCase() + M.THREATS[j][1].slice(1) }); m.userData.home = null; return m; });
    const pg = asm('protected', root, { title: "기기", sub: "그 기기의 계정과 데이터" });
    const dev = device(pg, 'laptop', V(xd, 0, 0), "노트북", { s: 2.0 });
    const hit = part(pg, new THREE.TorusGeometry(1.5, 0.06, 8, 56), { pal: 'red', tone: 'hi', name: "침해됨", pos: [xd, 0.06, 0], rot: [Math.PI / 2, 0, 0] }); hit.userData.home = null;
    let st = M.controlsAt(0), reached = false;
    labels.push(...M.THREATS.map(([a], j) => mark(a, () => V(x0 - 0.4, 0.5, zs[j] + 0.6))),
      ...M.THREATS.map(([, c], j) => live(() => st.walls > 0.5 ? V(xw - 0.8, 2.0, zs[j]) : null, () => c, "vec blue")),
      live(() => V(xd - 3.2, 3.0, 0), () => st.walls > 0.5 ? "통제 적용: 공격 차단됨" : reached ? "통제 없음: 공격이 통과함" : "통제 없음", 'board'));
    ups.push(s => {
      st = M.controlsAt(M.T(s, 'controls'));
      reached = false;
      walls.forEach((m, j) => { m.visible = st.walls > 0.01; m.scale.set(1, Math.max(st.walls, 0.01), 1); m.position.set(xw, 0.8 * st.walls, zs[j]); });
      th.forEach((bs, j) => bs.forEach((m, i) => {
        const f = M.frac(st.wave + i / 2), A = V(x0, 0.45, zs[j]), D = V(xd - 1.2, 0.45, zs[j] * 0.3);
        const stopAt = (xw - 0.3 - x0) / (D.x - x0), blocked = st.walls > 0.5 && f > stopAt;
        m.position.lerpVectors(A, D, blocked ? stopAt : f);
        if (blocked) m.position.y = 0.45 - Math.min(0.3, (f - stopAt) * 2);
        m.visible = f < 0.96 && !(blocked && f > stopAt + 0.15);
        if (!st.walls && f > 0.8) reached = true;
      }));
      hit.visible = st.walls < 0.5 && reached;
    });
  }

  // ---------- 1.4 password strength: the number of combinations for each password, on a power-of-ten scale ----------
  {
    const ox = ST.pw, P = M.PWS, uy = 0.62, ux = 0.2, x0 = ox - 4.2, top = 4.4;
    const cg = asm('charsets', root, { title: "네 가지 문자 집합", sub: "대문자, 소문자, 숫자, 특수 문자" });
    const keys = Object.keys(M.SETS);
    const sb = keys.map((k, i) => part(cg, box(1.2, 0.5, 0.3, 0.04), { pal: 'base', tone: 'mid', name: `${M.SET_NAMES[k]}: ${M.SETS[k].length}`, pos: [ox - 7.4, top - 0.2 - i * 0.8, 0] }));
    const B = graphBoard(root, { at: [x0, top - P.length * uy - 0.2, 0], x: [0, 40], y: [0, P.length * uy / uy], unit: [ux, uy], grid: [10, 0], ticks: [10, 1], axes: false });
    const bg = asm('pwbars', root, { title: "조합 회로", sub: "집합의 크기를 길이만큼 거듭제곱" });
    const bars = P.map((pw, i) => { const m = part(bg, unitBox, { pal: 'red', tone: 'mid', name: `“${pw}”: 조합 ${sci(M.combos(pw))}가지` }); m.userData.home = null; return m; });
    let st = M.pwAt(0);
    const y = i => top - 0.5 - i * uy, len = (pw, g) => Math.log10(M.combos(pw)) * ux * g;
    labels.push(...keys.map((k, i) => live(() => V(ox - 7.4 - 0.5, top - 0.2 - i * 0.8, 0.3), () => `${esc(M.SETS[k].length === 32 ? '!@#…' : M.SETS[k][0] + '–' + M.SETS[k].slice(-1))} ${M.SETS[k].length}`, 'val')),
      ...[0, 10, 20, 30, 40].map(e => mark(`10${sup(e)}`, () => V(x0 + e * ux + 0.2, top - P.length * uy - 0.5, 0), 'tick')),
      mark('combinations', () => V(x0 + 40 * ux + 1.6, top - P.length * uy - 0.5, 0), 'axis'),
      ...P.map((pw, i) => live(() => i <= st.k ? V(x0 - 0.2, y(i), 0.1) : null, () => esc(pw), 'code')),
      ...P.map((pw, i) => live(() => i <= st.k ? V(x0 + len(pw, i < st.k ? 1 : st.grow) + 1.7, y(i) - 0.3, 0.1) : null, () => `${M.poolOf(pw)}${sup(pw.length)} ≈ ${sci(M.combos(pw))}`, i === st.k ? "val 빨간색" : 'val')));
    ups.push(s => {
      st = M.pwAt(M.T(s, 'pw'));
      bars.forEach((m, i) => { const l = i < st.k ? len(P[i], 1) : i === st.k ? len(P[i], st.grow) : 0; m.visible = l > 0.01 && st.fade > 0.01; m.scale.set(Math.max(l, 0.001), uy * 0.55, 0.3); m.position.set(x0 + l / 2, y(i) - 0.3, 0.1); m.material = shadeMat(i === st.k ? 'red' : 'dark'); });
      const used = M.setsIn(P[st.k]);
      sb.forEach((m, i) => { m.material = shadeMat(used.includes(keys[i]) ? 'blue' : 'base'); });
    });
  }

  // ---------- 1.4 lockout: automated guesses at a login; after five misses the account locks ----------
  {
    const ox = ST.lock, L = M.LOCK, GUESSES = ['123456', 'password', 'jordan', 'qwerty', 'jordan2009', 'letmein', 'Jordan!', 'iloveyou', 'abc123', 'jordan1', 'sunshine', 'football'];
    const ag = asm('guesses', root, { title: "자동화된 추측", sub: "흔한 단어와 개인 정보부터" });
    const src = V(ox - 6.4, 0, 0.4);
    device(ag, 'laptop', src, "추측 도구", { pal: 'dark', s: 1.8 });
    const gs = GUESSES.map(g => block(ag, `Guess: ${g}`, 'red', [0.46, 0.32, 0.32]));
    const lg = asm('login', root, { title: "로그인", sub: `잘못된 시도 ${L.after}번에서 잠김` });
    const pn = panel(lg, [ox + 2.6, 2.4, 0], 5.6, 3.2, "로그인");
    const tal = Array.from({ length: L.after }, (_, i) => { const m = part(lg, box(0.5, 0.5, 0.12, 0.04), { pal: 'base', tone: 'mid', name: `시도 ${i + 1}`, pos: [ox + 0.6 + i * 0.75, 1.3, 0.12] }); m.userData.home = null; return m; });
    const kg = asm('padlock', root, { title: "잠금", sub: `여기서는 ${L.minutes}분 (가상의 값)` });
    const body = part(kg, box(1.1, 0.9, 0.5, 0.08), { pal: 'dark', tone: 'mid', name: "잠금", pos: [ox + 6.6, 1.6, 0] });
    const shackle = part(kg, new THREE.TorusGeometry(0.34, 0.08, 10, 32, Math.PI), { pal: 'dark', tone: 'mid', name: "잠금" }); shackle.userData.home = null;
    const tgt = V(ox - 0.5, 2.4, 0.5);
    let st = M.lockAt(0), t = 0;
    labels.push(mark("user: jordan", pn.line(0, 0.5), 'code'),
      live(() => pn.line(1, 0.5), () => `잘못된 시도: ${L.after}번 중 ${st.tried}번`, 'code'),
      live(() => st.locked ? pn.line(2.4, 0.5, 1.4) : null, () => `계정이 ${L.minutes}분 동안 잠김`, "vec red"),
      ...GUESSES.map((g, i) => live(() => gs[i].visible ? gs[i].position.clone().add(V(-0.3, 0.45, 0)) : null, () => esc(g), 'val')),
      mark("추측 도구", () => src.clone().add(V(-1.0, -0.3, 1.8))));
    ups.push(s => {
      t = M.T(s, 'lock'); st = M.lockAt(t);
      gs.forEach((m, i) => {
        const f = (t - M.G0T - i * M.GUESS) / M.GUESS, A = src.clone().setY(1.2);
        m.visible = f > 0 && f < 1.2 && st.fade > 0.01;
        if (f <= M.HIT) m.position.lerpVectors(A, tgt, f / M.HIT);
        else { const g = (f - M.HIT) / (1.2 - M.HIT); m.position.copy(tgt).add(V(-g * 1.2, -g * g * 2.4, 0.4)); }
        m.material = shadeMat(f > M.HIT && i >= L.after ? 'dark' : 'red');
      });
      tal.forEach((m, i) => { m.material = shadeMat(i < st.tried ? 'red' : 'base'); });
      const lift = st.locked ? 0 : 0.3;
      shackle.position.set(ox + 6.6, 2.05 + lift, 0); body.material = shackle.material = shadeMat(st.locked ? 'red' : 'dark');
    });
  }

  // ---------- 1.4 credential reuse: one site is breached; the same password opens the others, a unique one does not ----------
  {
    const ox = ST.reuse, ax = i => ox - 2.6 + i * 3.8;
    const cg = asm('accounts', root, { title: "계정 세 개", sub: "각각 같은 비밀번호이거나 고유한 비밀번호" });
    const locks = M.ACCOUNTS.map((a, i) => {
      panel(cg, [ax(i), 2.0, 0], 3.0, 2.4, `${a[0].toUpperCase() + a.slice(1)} account`);
      const b = part(cg, box(0.8, 0.66, 0.4, 0.06), { pal: 'dark', tone: 'mid', name: "잠금", pos: [ax(i), 1.6, 0.3] });
      const sh = part(cg, new THREE.TorusGeometry(0.25, 0.06, 10, 32, Math.PI), { pal: 'dark', tone: 'mid', name: "잠금" }); sh.userData.home = null;
      return { b, sh };
    });
    const kg = asm('leak', root, { title: "유출된 비밀번호", sub: "침해당한 사이트에서 나와 모든 곳에 시도됨" });
    const adv = V(ox - 7.2, 0, 2.4);
    device(kg, 'laptop', adv, "공격자", { pal: 'dark', s: 1.6 });
    const key = block(kg, "유출된 비밀번호", 'red', [0.7, 0.24, 0.24]);
    const tmp = V();
    let st = M.reuseAt(0);
    const opened = i => i === M.BREACHED || !st.unique;
    const kpos = () => { const k = st.key * M.ACCOUNTS.length; return Math.min(M.ACCOUNTS.length - 1, Math.floor(k)); };
    labels.push(...M.ACCOUNTS.map((a, i) => mark(a, () => V(ax(i) - 1.2, 2.8, 0.1), 'board')),
      ...M.ACCOUNTS.map((a, i) => live(() => st.key * M.ACCOUNTS.length > i + 0.5 ? V(ax(i) - 1.2, 0.95, 0.4) : null, () => opened(i) ? 'opened' : "비밀번호 오류", opened(i) ? "vec red" : "vec blue")),
      live(() => V(ox - 2.6 - 1.4, 4.3, 0), () => st.unique ? "계정마다 고유한 비밀번호" : "세 개 모두 같은 비밀번호", 'board'),
      live(() => st.leak > 0.5 ? V(ax(0) - 1.4, 3.6, 0.2) : null, () => "침해됨: 비밀번호 유출", "vec red"));
    ups.push(s => {
      st = M.reuseAt(M.T(s, 'reuse'));
      const k = st.key * M.ACCOUNTS.length, i = kpos(), w = k - i;
      if (st.key <= 0) key.position.copy(arc(tmp, V(ax(0), 2.0, 0.6), adv.clone().setY(1.6), st.leak, 1.6));
      else key.position.copy(arc(tmp, i ? V(ax(i - 1), 1.6, 0.8) : adv.clone().setY(1.6), V(ax(i), 1.6, 0.8), Math.min(1, w * 1.6), 1.0));
      key.visible = st.leak > 0.01 && st.fade > 0.01 && st.key < 0.99;
      locks.forEach(({ b, sh }, j) => { const open = k > j + 0.5 && opened(j); sh.position.set(ax(j), 1.93 + (open ? 0.35 : 0), 0.3); b.material = sh.material = shadeMat(open ? 'red' : k > j + 0.5 ? 'blue' : 'dark'); });
    });
  }

  // ---------- 1.4 wireless encryption: the same traffic captured under each security mode ----------
  {
    const ox = ST.wpa, apPos = V(ox - 5.4, 0, -0.6), lp = V(ox + 4.6, 0, -0.6), sp = V(ox - 0.4, 0, 3.6);
    const ag = asm('air', root, { title: "무선 트래픽", sub: "공기 중으로 전송되어 근처의 누구나 가로챌 수 있음" });
    device(ag, 'router', apPos, "무선 액세스 포인트", { s: 1.5 });
    const rg = rings(ag, apPos, { R: 5, period: M.RUN.wpa / 10 });
    device(ag, 'laptop', lp, "내 노트북", { s: 1.7 });
    const pks = [0, 1, 2].map(() => block(ag, "공기 중의 데이터", 'blue', [0.4, 0.28, 0.28]));
    const ng = asm('snoop', root, { title: "도청자", sub: "패킷마다 사본을 가로챔" });
    device(ng, 'laptop', sp, "도청자", { pal: 'dark', s: 1.6 });
    const cp = block(ng, "가로챈 사본", 'red', [0.4, 0.28, 0.28]);
    const wg = asm('wpaset', root, { title: "무선 보안 설정", sub: "라우터나 액세스 포인트 안에서" });
    const pn = panel(wg, [ox - 1.0, 4.4, -3.2], 6.4, 2.6, "라우터 설정");
    // what a captured packet shows when it is encrypted: noise, fixed at build
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const NOISE = Array.from({ length: 10 }, () => Math.floor(rand() * 256).toString(16).padStart(2, '0')).join(' ');
    const tmp = V();
    let st = M.wpaAt(0);
    const mode = () => M.MODES[st.k];
    labels.push(live(() => pn.line(0, 0.5), () => esc(`보안 모드: ${mode()[0]}`), 'code'), mark("WPS: 비활성화", pn.line(1, 0.5), 'code'),
      mark("SSID: 고유함 · 비밀번호: 길고 복잡함", pn.line(2, 0.5), 'code'),
      live(() => pn.line(3.5, 0.5), () => M.MODE_NOTE[st.k], mode()[1] ? "vec blue" : "vec red"),
      live(() => st.w > 0.35 ? sp.clone().add(V(-1.6, 2.0, 0)) : null, () => mode()[1] ? `captured: ${NOISE}` : esc(`${st.k ? 'cracked' : 'captured'}: ${M.PLAIN}`), mode()[1] ? 'val' : "val 빨간색"),
      mark('eavesdropper', () => sp.clone().add(V(-0.9, -0.3, 1.6))));
    ups.push(s => {
      const t = M.T(s, 'wpa'); st = M.wpaAt(t);
      rg(t);
      const A = apPos.clone().setY(1.0), B = lp.clone().setY(1.0);
      pks.forEach((m, i) => { const f = M.frac(t / (M.RUN.wpa / 20) + i / 3); m.position.copy(arc(tmp, A, B, f, 1.2)); m.visible = st.fade > 0.01; });
      const g = Math.min(1, st.w / 0.35);
      cp.position.copy(arc(tmp, A.clone().lerp(B, 0.5).setY(2.2), sp.clone().setY(1.4), g, 0.4)); cp.visible = st.fade > 0.01;
      cp.material = shadeMat(mode()[1] ? 'dark' : 'red');
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
