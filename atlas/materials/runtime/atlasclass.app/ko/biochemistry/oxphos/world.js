// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from ../kit.js. Colour code: blue is electrons and the energy they carry (NADH, ATP made); red is
// protons (H⁺) and what they drive. The inner membrane is drawn flat across the scene: the intermembrane space
// above it, the matrix below.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

export const ST = { ladder: 0, chain: 28, pmf: 56, synthase: 84, tally: 112 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };
const ball = (parent, r, pal, name, tone = 'mid') => free(part(parent, new THREE.SphereGeometry(r, 18, 12), { pal, tone, name }));
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
// the inner membrane: two leaflets, length L, centred at (x, y)
function membrane(parent, x, y, L, name = "미토콘드리아 내막") {
  for (const s of [-1, 1]) part(parent, box(L, 0.32, 1.6, 0.06), { pal: 'board', tone: 'lo', pos: [x, y + s * 0.2, 0], name });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 6.1 the redox ladder: an electron pair falls from NADH to oxygen ----------
  {
    const X = ST.ladder, yOf = e => (0.25 - e) * 5.2;          // NADH at the top, oxygen at the bottom
    const rungs = asm('rungs', root, { title: "표준 환원 전위", sub: "E°′, 볼트: 높을수록 전자를 더 단단히 붙든다" });
    part(rungs, cyl(0.04, yOf(-0.4) - yOf(0.9), 8), { pal: 'dark', pos: [X - 2.4, (yOf(0.9) + yOf(-0.4)) / 2, 0], name: "E°′ 축" });
    M.LADDER.forEach(([cp, e]) => {
      part(rungs, box(3.6, 0.12, 0.6, 0.04), { pal: 'dark', tone: 'lo', pos: [X, yOf(e), 0], name: cp });
      labels.push(mark(cp, () => V(X + 3.2, yOf(e), 0), 'board'), mark(`${sgn(e)} V`, () => V(X - 3.3, yOf(e), 0), 'tick'));
    });
    labels.push(mark("<i>E</i>°′ (V)", () => V(X - 2.4, yOf(-0.4) + 0.5, 0), 'axis'));
    const pr = asm('pair', root, { title: "전자 쌍", sub: "NADH에서 산소까지 내려간다" });
    const es = [0, 1].map(j => ball(pr, 0.2, 'blue', "전자", 'hi'));
    let t = 0;
    labels.push(live(() => V(X, yOf(0.9) - 0.9, 0), () => {
      const k = Math.floor(t + 1e-6), e = t >= 3 ? M.LADDER[3][1] : M.LADDER[k][1] + (M.LADDER[Math.min(k + 1, 3)][1] - M.LADDER[k][1]) * M.smooth(0.3, 0.9, t - k);
      return `지금까지의 Δ<i>G</i> ${M.dG(2, M.LADDER[0][1], e) > -0.05 ? '0' : '−' + Math.abs(M.dG(2, M.LADDER[0][1], e)).toFixed(0)} kJ/mol`;
    }, "vec blue"));
    ups.push(({ c }) => {
      t = M.ladderAt(c);
      const k = Math.floor(t), u = M.smooth(0.3, 0.9, t - k);
      const e = t >= 3 ? M.LADDER[3][1] : M.LADDER[k][1] + (M.LADDER[Math.min(k + 1, 3)][1] - M.LADDER[k][1]) * u;
      es.forEach((b, j) => b.position.set(X - 0.3 + j * 0.6, yOf(e) + 0.3, 0.2));
    });
  }

  // ---------- 6.2 and 6.6 the chain in the membrane ----------
  {
    const X = ST.chain, Y = 0;
    const mem = asm('membrane', root, { title: "미토콘드리아 내막", sub: "위쪽은 막 사이 공간, 아래쪽은 기질" });
    membrane(mem, X, Y, 14);
    const cx = [-4.5, -1.8, 1.0, 4.2].map(d => X + d);
    const cpx = asm('complexes', root, { title: "네 개의 복합체", sub: "I, III, IV는 양성자를 펌프하고, II는 펌프하지 않는다" });
    const dims = [[1.6, 3.4], [1.0, 1.8], [1.5, 3.0], [1.4, 2.8]];
    M.COMPLEX.forEach(([n], k) => {
      const [w, h] = dims[k];
      part(cpx, box(w, h, 1.4, 0.3), { pal: 'paper', tone: 'mid', pos: [cx[k], Y - (k === 1 ? 0.5 : 0.1), 0.1], name: n });
      labels.push(mark(['I', 'II', 'III', 'IV'][k], () => V(cx[k], Y - (k === 1 ? 0.9 : 1.0), 0.9), 'board'));
    });
    const carriers = asm('carriers', root, { title: "이동성 운반체", sub: "막 안의 유비퀴논, 막 바깥의 사이토크롬 c" });
    const Q = ball(carriers, 0.3, 'dark', "유비퀴논(Q)", 'mid'), cc = ball(carriers, 0.32, 'dark', "사이토크롬 c", 'mid');
    const el = asm('electrons', root, { title: "전자 쌍", sub: "NADH → I → Q → III → cyt c → IV → O₂" });
    const e2 = [0, 1].map(() => ball(el, 0.15, 'blue', "전자", 'hi'));
    const pro = asm('protons', root, { title: "펌프된 양성자", sub: `NADH당 ${M.H_NADH}개: I에서 4개, III에서 4개, IV에서 2개` });
    const slots = [];                                        // [complex index, rank]
    M.COMPLEX.forEach(([, h], k) => { for (let r = 0; r < h; r++) slots.push([k, r]); });
    const Hs = slots.map(() => ball(pro, 0.14, 'red', 'H⁺', 'hi'));
    const stop = asm('poison', root, { title: "복합체 IV의 시안화물", sub: "전자가 멈추고, 펌핑도 멈춘다" });
    part(stop, new THREE.TorusGeometry(1.25, 0.08, 8, 48), { pal: 'red', tone: 'hi', pos: [cx[3], Y - 0.1, 0.9], name: "차단됨" });
    stop.visible = false;
    // the path, as waypoints: NADH below I; I; Q in the membrane; III; cyt c above; IV; O₂ below IV
    const W = [V(cx[0] - 0.4, Y - 2.6, 0.9), V(cx[0], Y, 0.9), V(cx[1] + 0.9, Y, 0.9), V(cx[2], Y, 0.9), V(cx[2] + 1.6, Y + 1.6, 0.9), V(cx[3], Y, 0.9), V(cx[3] + 0.2, Y - 2.6, 0.9)];
    const along = p => { const k = Math.min(Math.floor(p), W.length - 2); return W[k].clone().lerp(W[k + 1], M.smooth(0, 1, p - k)); };
    let blocked = false;
    labels.push(mark('NADH', () => V(cx[0] - 1.6, Y - 2.6, 0.9), "vec blue"), mark('Q', () => Q.position.clone().add(V(0, 0.5, 0)), 'board'),
      mark("cyt <i>c</i>", () => cc.position.clone().add(V(0, 0.55, 0)), 'board'),
      live(() => V(cx[3] + 1.5, Y - 2.6, 0.9), () => blocked ? '' : "O<sub>2</sub> → H<sub>2</sub>O", 'board'),
      mark("막 사이 공간", () => V(X - 4.6, Y + 3.2, 0), 'axis'), mark('matrix', () => V(X - 5.6, Y - 3.4, 0), 'axis'),
      live(() => V(cx[3], Y + 2.3, 0.9), () => blocked ? "CN<sup>−</sup>" : '', "vec red"));
    Q.position.set(cx[1] + 0.9, Y, 0.6); cc.position.set(cx[2] + 1.6, Y + 1.6, 0.6);
    const pass = [1, null, 3, 5];                            // the waypoint where the pair is inside each pumping complex
    ups.push(({ c }, look) => {
      blocked = (look?.block ?? 0) > 0.5; stop.visible = blocked;
      // blocked: the pair waits on cytochrome c, which cannot hand it to Complex IV; nothing is pumped
      const p = blocked ? 4.2 : Math.min(M.chainAt(c) / 4, 1) * (W.length - 1);
      const at = along(p);
      e2.forEach((b, j) => b.position.copy(at).add(V(j * 0.32 - 0.16, 0.18 * (j ? 1 : -1), 0)));
      Hs.forEach((b, i) => {
        const [k, r] = slots[i], f = blocked ? 0 : M.smooth(pass[k] - 0.3, pass[k] + 0.4, p);
        b.position.set(cx[k] - 0.45 + (r % 2) * 0.9, Y - 1.9 - 0.35 * (r >> 1) + (3.8 + 0.7 * (r >> 1)) * f, 1.0);
      });
    });
  }

  // ---------- 6.3 the proton-motive force ----------
  {
    const X = ST.pmf, Y = 0.4;
    const mem = asm('gradient', root, { title: "양성자 기울기", sub: "바깥쪽에 H⁺와 양전하가 더 많다" });
    membrane(mem, X - 1.5, Y, 8);
    const rnd = i => frac(Math.sin(i * 12.9898) * 43758.5453);
    const outer = Array.from({ length: 22 }, (_, i) => ({ b: ball(mem, 0.13, 'red', 'H⁺', 'hi'), x: X - 5.2 + rnd(i) * 7.4, y: Y + 0.9 + rnd(i + 50) * 1.8, p: rnd(i + 99) * TAU }));
    const inner = Array.from({ length: 5 }, (_, i) => ({ b: ball(mem, 0.13, 'red', 'H⁺', 'hi'), x: X - 5.2 + rnd(i + 200) * 7.4, y: Y - 0.9 - rnd(i + 250) * 1.8, p: rnd(i + 299) * TAU }));
    const back = ball(mem, 0.13, 'red', 'H⁺', 'hi');
    const parts = asm('pmfparts', root, { title: "두 부분, 하나의 힘", sub: "농도와 전압, H⁺당 kJ/mol" });
    const unit = 0.18, bx = X + 4.2, y0 = Y - 2.2;
    const chem = part(parts, box(0.9, M.dGchem * unit, 0.4, 0.04), { pal: 'red', tone: 'lo', pos: [bx, y0 + M.dGchem * unit / 2, 0], name: "ΔpH 부분" });
    const elec = part(parts, box(0.9, M.dGelec * unit, 0.4, 0.04), { pal: 'red', tone: 'hi', pos: [bx, y0 + M.dGchem * unit + M.dGelec * unit / 2, 0], name: "Δψ 부분" });
    labels.push(mark(`ΔpH: ${M.dGchem.toFixed(1)}`, () => V(bx + 1.5, y0 + M.dGchem * unit / 2, 0), 'tick'),
      mark(`Δψ: ${M.dGelec.toFixed(1)}`, () => V(bx + 1.5, y0 + M.dGchem * unit + M.dGelec * unit / 2, 0), 'tick'),
      mark(`${M.dGH.toFixed(1)} kJ/mol`, () => V(bx, y0 + M.dGH * unit + 0.45, 0), "vec red"),
      mark("+ + + &nbsp;pH 낮음", () => V(X - 1.5, Y + 3.1, 0), 'board'), mark("− − − &nbsp;pH 높음", () => V(X - 1.5, Y - 3.1, 0), 'board'));
    ups.push(({ c }) => {
      for (const o of [...outer, ...inner]) o.b.position.set(o.x + 0.12 * Math.sin(TAU * c / M.PMF_RUN + o.p), o.y + 0.1 * Math.cos(TAU * c / M.PMF_RUN + o.p), 0.9);
      const u = M.smooth(0.2, 0.8, frac(c / M.PMF_RUN));
      back.position.set(X + 1.6, Y + 1.6 - 3.2 * u, 0.9);
    });
    void chem; void elec;
  }

  // ---------- 6.4 ATP synthase: the rotor turns, the three β sites cycle ----------
  {
    const X = ST.synthase, Y = 2.0;
    const mem = asm('synmembrane', root, { title: "미토콘드리아 내막", sub: '' });
    membrane(mem, X, Y, 9);
    const rot = asm('rotor', root, { title: "회전자: c 고리와 γ", sub: `c 소단위체 ${M.SYN.c}개, H⁺ 하나가 ${(360 / M.SYN.c).toFixed(0)}°씩 돌린다` });
    const spin = free(new THREE.Group()); rot.add(spin); spin.position.set(X, 0, 0);
    for (let i = 0; i < M.SYN.c; i++) { const a = TAU * i / M.SYN.c; part(spin, cyl(0.24, 0.9, 16), { pal: 'dark', tone: 'mid', pos: [1.0 * Math.cos(a), Y, 1.0 * Math.sin(a)], name: "c 소단위체" }); }
    part(spin, cyl(0.18, 3.6, 16), { pal: 'red', tone: 'mid', pos: [0, Y - 1.8, 0], name: "γ 축" });
    part(spin, box(0.5, 0.5, 0.3, 0.08), { pal: 'red', tone: 'hi', pos: [0.28, Y - 3.2, 0], name: "γ 캠(굽은 부분)" });
    const f1 = asm('f1', root, { title: "F₁: α₃β₃", sub: "β 자리 3개, 각각 열림, 느슨함 또는 단단함" });
    const R1 = 0.95, Yh = Y - 3.4;
    const betas = [];
    for (let i = 0; i < 6; i++) {
      const a = TAU * i / 6 + Math.PI / 6, p = [X + R1 * Math.cos(a), Yh, R1 * Math.sin(a)];
      if (i % 2) part(f1, new THREE.SphereGeometry(0.62, 20, 14), { pal: 'paper', tone: 'mid', pos: p, name: "α 소단위체" });
      else betas.push({ a, p: V(...p), O: part(f1, new THREE.SphereGeometry(0.62, 20, 14), { pal: 'paper', tone: 'lo', pos: p, name: "β 소단위체: 열림" }), L: part(f1, new THREE.SphereGeometry(0.62, 20, 14), { pal: 'blue', tone: 'lo', pos: p, name: "β 소단위체: 느슨함 (ADP + Pᵢ)" }), T: part(f1, new THREE.SphereGeometry(0.62, 20, 14), { pal: 'blue', tone: 'hi', pos: p, name: "β 소단위체: 단단함 (ATP)" }) });
    }
    part(f1, cyl(0.1, 4.0, 8), { pal: 'dark', tone: 'lo', pos: [X + 2.1, Y - 1.9, -0.4], name: "주변 줄기 (고정자)" });
    const pr = asm('hplus', root, { title: "양성자 유입", sub: "농도 기울기를 따라 c 고리를 통과한다" });
    const Hs = Array.from({ length: 3 }, () => ball(pr, 0.14, 'red', 'H⁺', 'hi'));
    const at = asm('atp', root, { title: "ATP 방출", sub: `한 바퀴당 ${M.SYN.perTurn}` });
    const atp = ball(at, 0.22, 'blue', 'ATP', 'hi');
    let turns = 0;
    labels.push(mark("F<sub>o</sub>", () => V(X - 2.0, Y, 0.9), 'board'), mark("F<sub>1</sub>", () => V(X - 2.2, Yh, 0.9), 'board'),
      live(() => V(X, Yh - 1.4, 0.9), () => `이번 회전의 ATP: ${turns} / ${M.SYN.perTurn}`, "vec blue"), mark("H<sup>+</sup>", () => V(X + 1.3, Y + 1.6, 0.9), "vec red"));
    ups.push(({ c }) => {
      const th = M.synAngle(c); spin.rotation.y = -th;
      const third = Math.floor(th / (TAU / 3)), u = (th / (TAU / 3)) - third;
      turns = third + (u > 0.3 ? 1 : 0);
      // the site facing the cam is open; the rest step L → T → O as the cam goes past
      betas.forEach((b, i) => { const st = (i + third) % 3; b.O.visible = st === 0; b.L.visible = st === 1; b.T.visible = st === 2; });
      const rel = betas.find((b, i) => (i + third) % 3 === 0);
      atp.position.copy(rel.p).add(V(Math.cos(rel.a), 0, Math.sin(rel.a)).multiplyScalar(0.7 + 1.4 * M.smooth(0, 0.7, u))).add(V(0, -0.3 * u, 0));
      atp.visible = u < 0.75;
      Hs.forEach((h, j) => { const v = frac(u + j / 3); h.position.set(X + 1.0, Y + 1.4 - 1.6 * M.smooth(0, 0.6, v), 0.9); h.visible = v < 0.6; });
    });
  }

  // ---------- 6.5 the tally per glucose ----------
  {
    const X = ST.tally, n = M.TALLY.length;
    const B = graphBoard(root, { at: [X - 5.1, -2.4, 0], x: [0, n], y: [0, 16], unit: [1.7, 0.3], grid: [1, 2], ticks: [100, 4] });
    const src = asm('sources', root, { title: "ATP는 어디서 오는가", sub: "포도당 1분자당, 말산-아스파르트산 셔틀 기준" });
    const B1 = bars(B, src, n, { pal: 'blue', name: "이 공급원에서 나온 ATP" });
    let shown = 0;
    labels.push(...B.tickLabels({ xName: '', yName: 'ATP', xTicks: false }),
      ...M.TALLY.map((r, k) => mark(r[0].replace(': ', '<br>').replace('FADH₂', 'FADH<sub>2</sub>'), () => B.P(k + 0.5, -2.2), 'tick')),
      ...M.TALLY.map((r, k) => live(() => B.P(k + 0.5, r[1] + 1.2), () => k < shown ? `${r[1]}` : '', 'board')),
      live(() => B.P(n / 2, 17.8), () => `합계 ATP ${M.TALLY.slice(0, Math.min(Math.ceil(shown), n)).reduce((a, r) => a + r[1], 0)}`, "vec blue"));
    ups.push(({ c }) => {
      const t = M.talShown(c); shown = t;
      B1.set(M.TALLY.map((r, k) => { const g = M.clamp01(t - k); return g > 0 ? [k + 0.15, k + 0.85, r[1] * M.smooth(0, 1, g)] : null; }));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const frac = x => x - Math.floor(x);
