// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is spin up (and the quantum prediction), blue is spin down (and what a classical picture predicts,
// or the magnetic field); dark and ink are the apparatus.
import * as THREE from 'three';
import { graphBoard, curve, rod, setRod, V } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { mark, live, bead, dashes, swarm } from '../waves.js';
import * as M from './model.js';

export const ST = { sg: 0, seq: 30, bloch: 60, pair: 90, bell: 120 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const dotGeo = new THREE.SphereGeometry(1, 10, 8);
  const ring = (g, c, r, o, rot = [0, 0, 0]) => part(g, new THREE.TorusGeometry(r, o.r || 0.018, 8, 96), { ...o, pos: c, rot });
  // a point along a polyline, s units from its start (null past its end)
  const along = (pts, s) => {
    for (let i = 0; i < pts.length - 1; i++) { const d = pts[i].distanceTo(pts[i + 1]); if (s <= d) return pts[i].clone().lerp(pts[i + 1], s / d); s -= d; }
    return null;
  };

  // ---------- 7.1 Stern–Gerlach: a beam of silver atoms splits in two ----------
  {
    const X = ST.sg, xo = X - 7.2, xm0 = X - 3.6, xm1 = X + 0.4, xs = X + 5.0, Dm = 0.35, speed = (xs - xo) / M.SG.period;
    const og = asm('oven', root, { title: "오븐", sub: "은 원자가 증발해 슬릿을 지나 가는 빔이 된다" });
    part(og, box(1.3, 1.3, 1.3, 0.08), { pal: 'dark', tone: 'mid', name: "오븐", pos: [xo - 0.6, 0, 0] });
    part(og, box(0.08, 1.4, 1.4, 0.02), { pal: 'dark', tone: 'lo', name: "슬릿", pos: [X - 5.4, 0.85, 0] });
    part(og, box(0.08, 1.4, 1.4, 0.02), { pal: 'dark', tone: 'lo', name: "슬릿", pos: [X - 5.4, -0.85, 0] });
    const mg = asm('magnet', root, { title: "자석", sub: "홈이 있는 극 위의 뾰족한 극: 자기장이 위로 갈수록 세진다" });
    const len = xm1 - xm0, mx = (xm0 + xm1) / 2;
    part(mg, box(len, 1.1, 1.8, 0.06), { pal: 'paper', tone: 'mid', name: "N극", pos: [mx, 1.35, 0] });
    part(mg, box(len, 0.45, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: "날카로운 모서리", pos: [mx, 0.62, 0] });
    for (const z of [-0.6, 0.6]) part(mg, box(len, 1.2, 0.6, 0.05), { pal: 'paper', tone: 'mid', name: "S극", pos: [mx, -1.1, z] });
    const sg = asm('screen', root, { title: "접시", sub: "각 원자가 도달하는 곳" });
    part(sg, box(0.12, 4.0, 3.0, 0.03), { pal: 'board', tone: 'mid', name: "유리판", pos: [xs + 0.08, 0, 0] });
    const cg = asm('classical', root, { title: "고전 물리학의 예측", sub: "모든 기울기의 자석: 위에서 아래까지 번진다" });
    setRod(rod(cg, { r: 0.05, pal: 'blue', tone: 'lo', name: "고전적인 번짐" }), V(xs - 0.02, -1.25, 0), V(xs - 0.02, 1.25, 0));
    const ag = asm('atoms', root, { title: "원자", sub: "각각 위나 아래로 휘며, 그 사이는 없다" });
    const fly = swarm(ag, dotGeo, 24, { pal: 'ink', tone: 'mid', name: "은 원자", r: 9 });
    const hg = asm('spots', root, { title: "두 지점", sub: "위 스핀과 아래 스핀: Sz = ±ħ/2" });
    const hitU = swarm(hg, dotGeo, M.SG.n, { pal: 'red', tone: 'hi', name: "위 스핀으로 도달", r: 3 });
    const hitD = swarm(hg, dotGeo, M.SG.n, { pal: 'blue', tone: 'hi', name: "아래 스핀으로 도달", r: 3 });
    // the height of an atom with spin s at x: a parabola inside the magnet, then straight
    const yAt = (x, s) => x < xm0 ? 0 : x < xm1 ? s * Dm * ((x - xm0) / len) ** 2 : s * (Dm + 2 * Dm * (x - xm1) / len);
    const yHit = yAt(xs, 1);
    labels.push(mark('oven', () => V(xo - 0.6, -1.15, 0), 'tick'), mark('N', () => V(xm0 + 0.3, 1.35, 1.0)), mark('S', () => V(xm0 + 0.3, -1.1, 1.0)),
      mark("위 스핀", () => V(xs + 0.4, yHit + 0.55, 1.5), 'tick'), mark("아래 스핀", () => V(xs + 0.4, -yHit - 0.55, 1.5), 'tick'),
      mark('classical', () => V(xs - 0.3, 2.3, 0), 'tick'),
      live(() => V(X - 1.6, 2.7, 0), () => `${M.sgCount(cur)} atoms`, 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.SG.run);
      fly.begin(); hitU.begin(); hitD.begin();
      for (let i = 0; i < M.SG.n; i++) {
        const a = M.sgAtom(i);
        for (const dt of [t - a.t0, t - a.t0 + M.SG.run]) {
          if (dt < 0 || dt > M.SG.period) continue;
          const x = xo + speed * dt; fly.put(x, yAt(x, a.s), a.k * 0.25, 0.07);
        }
        if (t - a.t0 > M.SG.period) (a.s > 0 ? hitU : hitD).put(xs - 0.05, a.s * yHit + a.j * 0.32, a.k * 1.9, 0.055);
      }
      fly.end(); hitU.end(); hitD.end();
    });
  }

  // ---------- 7.2 three magnets in a row: z, then x, then z again ----------
  {
    const X = ST.seq, bx = [X - 5.5, X - 0.5, X + 4.5], hw = 0.8, so = 0.5;
    const bg = asm('boxes', root, { title: "세 슈테른–게를라흐 자석", sub: "z, 그다음 x, 그다음 다시 z를 따라" });
    bx.forEach((x, i) => part(bg, box(2 * hw, 1.5, 1.5, 0.08), { pal: 'paper', tone: 'mid', name: `${'zxz'[i]}를 따른 자석`, pos: [x, 0, 0] }));
    const kg = asm('blocks', root, { title: "차단", sub: "처음 둘의 아래쪽 빔은 막힌다" });
    const stops = [V(bx[0] + 2.1, -1.0, 0), V(bx[1] + 2.1, -1.0, 0)];
    stops.forEach(p => part(kg, box(0.2, 0.6, 0.8, 0.03), { pal: 'dark', tone: 'mid', name: "빔 차단기", pos: p.toArray() }));
    const dg = asm('detectors', root, { title: "계수기", sub: "z를 따라 위와 아래, 각각 8분의 1" });
    const det = [V(X + 7.9, 1.4, 0), V(X + 7.9, -1.4, 0)];
    det.forEach((p, i) => part(dg, box(0.3, 0.9, 0.9, 0.04), { pal: i ? 'blue' : 'red', tone: 'mid', name: i ? "계수기: 아래" : "계수기: 위", pos: p.toArray() }));
    const ein = x => V(x - hw, 0, 0), eout = (x, up) => V(x + hw, up ? so : -so, 0);
    // every path an atom can take, as a polyline
    const start = V(X - 8.2, 0, 0);
    const P1 = [start, ein(bx[0])], P2 = [eout(bx[0], 1), ein(bx[1])], P3 = [eout(bx[1], 1), ein(bx[2])];
    const beam = (pts, fr, g, nm) => { for (let i = 0; i < pts.length - 1; i++) setRod(rod(g, { r: 0.02 + 0.07 * Math.sqrt(fr), pal: 'dark', tone: 'lo', name: nm }), pts[i], pts[i + 1]); };
    const pg = asm('beams', root, { title: "빔", sub: "앞의 것보다 갈수록 가늘다: 1, ½, ¼, 그다음 ⅛과 ⅛" });
    beam(P1, 1, pg, "들어오는 빔"); beam(P2, 1 / 2, pg, "z 뒤: 위만"); beam(P3, 1 / 4, pg, "x 뒤: +x만");
    beam([eout(bx[0], 0), stops[0]], 1 / 2, pg, "차단: z 아래"); beam([eout(bx[1], 0), stops[1]], 1 / 4, pg, "차단: −x");
    beam([eout(bx[2], 1), det[0]], 1 / 8, pg, "다시 위: ⅛"); beam([eout(bx[2], 0), det[1]], 1 / 8, pg, "아래: ⅛");
    const atg = asm('seqatoms', root, { title: "원자", sub: "z 위, 그다음 +x, 그리고 z는 다시 동전 던지기이다" });
    const sw = swarm(atg, dotGeo, M.SEQ.n, { pal: 'red', tone: 'hi', name: "은 원자", r: 9 });
    const speed = 4.4, life = 18 / speed;
    const path = a => {
      const p = [start, ein(bx[0]), eout(bx[0], a.a)];
      if (!a.a) return [...p, stops[0]];
      p.push(ein(bx[1]), eout(bx[1], a.b));
      if (!a.b) return [...p, stops[1]];
      p.push(ein(bx[2]), eout(bx[2], a.c), det[a.c ? 0 : 1]);
      return p;
    };
    const paths = Array.from({ length: M.SEQ.n }, (_, i) => path(M.seqAtom(i)));
    labels.push(...bx.map((x, i) => mark(`<i>${'zxz'[i]}</i>`, () => V(x, 1.25, 0))),
      ...[['1', X - 7.2, 0.35], ['½', X - 3.0, 0.55], ['¼', X + 2.0, 0.55], ['⅛', X + 6.6, 1.35], ['⅛', X + 6.6, -1.35]].map(([t, x, y]) => mark(t, () => V(x, y, 0), 'tick')),
      mark('up', () => V(X + 8.6, 1.4, 0), 'tick'), mark('down', () => V(X + 8.6, -1.4, 0), 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.SEQ.run);
      sw.begin();
      for (let i = 0; i < M.SEQ.n; i++) {
        const a = M.seqAtom(i);
        for (const dt of [t - a.t0, t - a.t0 + M.SEQ.run]) {
          if (dt < 0 || dt > life) continue;
          const p = along(paths[i], speed * dt); if (p) sw.put(p.x, p.y, p.z, 0.075);
        }
      }
      sw.end();
    });
  }

  // ---------- 7.3 the Bloch sphere: a spin tilted 60° from z, precessing about B ----------
  {
    const X = ST.bloch, O = V(X, -0.3, 0), R = 3.0, th = M.BLOCH.th * Math.PI / 180;
    const sg = asm('sphere', root, { title: "블로흐 구", sub: "스핀 ½ 상태는 모두 그 위의 한 점이다" });
    const shell = part(sg, new THREE.SphereGeometry(R, 48, 32), { pal: 'paper', tone: 'lo', name: "블로흐 구", pos: O.toArray(), mat: shadeMat('paper', { opacity: 0.22 }) });
    shell.userData.noEdge = true;
    ring(sg, O.toArray(), R, { pal: 'dark', tone: 'lo', name: "적도: |+x⟩, |+y⟩, …", r: 0.014 }, [Math.PI / 2, 0, 0]);
    ring(sg, O.toArray(), R, { pal: 'dark', tone: 'lo', name: "자오선", r: 0.012 });
    setArrow(arrow(sg, 'ink', { r: 0.025, head: 0.2, headR: 0.08, name: "z축" }), O.clone().add(V(0, -R - 0.4, 0)), V(0, 2 * R + 0.9, 0));
    const bg = asm('bfield', root, { title: "자기장 B", sub: "z를 따라: 스핀이 그것을 중심으로 돈다" });
    setArrow(arrow(bg, 'blue', { r: 0.06, head: 0.32, headR: 0.15, name: 'B' }), V(X - 4.6, -2.4, 0), V(0, 4.4, 0));
    const tg = asm('trace', root, { title: "로봇의 경로", sub: "기울기가 고정된 원: 위와 아래의 확률은 변하지 않는다" });
    ring(tg, [O.x, O.y + R * Math.cos(th), 0], R * Math.sin(th), { pal: 'red', tone: 'lo', name: "세차 운동 원", r: 0.016 }, [Math.PI / 2, 0, 0]);
    const spg = asm('spin', root, { title: "회전", sub: "z에서 60° 기울어짐: P(위) = cos²30° = ¾" });
    const sv = arrow(spg, 'red', { r: 0.06, head: 0.34, headR: 0.15, name: "스핀 방향" });
    const drop = rod(spg, { r: 0.01, pal: 'dark', tone: 'lo', name: "z 성분" });
    labels.push(mark('|↑⟩', () => O.clone().add(V(0.45, R + 0.55, 0))), mark('|↓⟩', () => O.clone().add(V(0.45, -R - 0.55, 0))),
      mark("|+<i>x</i>⟩", () => O.clone().add(V(R + 0.6, 0, 0)), 'tick'), mark("|−<i>x</i>⟩", () => O.clone().add(V(-R - 0.7, 0, 0)), 'tick'),
      { cls: 'vec blue', html: "<b><i>B</i></b>", at: () => V(X - 4.2, 2.3, 0) },
      live(() => V(X + 3.6, 3.4, 0), () => `<i>P</i>(↑) = cos<sup>2</sup>(θ/2) = ${M.P_UP.toFixed(2)}`, 'tick'));
    ups.push(s => {
      const ph = M.blochPhi(s.c), d = tmp.set(Math.sin(th) * Math.cos(ph), Math.cos(th), -Math.sin(th) * Math.sin(ph));
      setArrow(sv, O, d.clone().multiplyScalar(R));
      const tip = O.clone().addScaledVector(d, R); setRod(drop, tip, V(O.x, tip.y, 0));
    });
  }

  // ---------- 7.4 two identical particles in a box: bosons bunch, fermions avoid each other ----------
  {
    const X = ST.pair, W = 4.6, H = 0.45, y0 = -1.8;
    const surf = (cx, sign, pal, key, title, sub) => {
      const g = asm(key, root, { title, sub });
      const geo = new THREE.PlaneGeometry(W, W, 56, 56).rotateX(-Math.PI / 2), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, H * M.pairD((p.getX(i) + W / 2) / W, (W / 2 - p.getZ(i)) / W, sign));
      geo.translate(cx, y0, 0); geo.computeVertexNormals();
      const m = part(g, geo, { pal, tone: 'mid', name: `|ψ(x₁, x₂)|², ${sign > 0 ? 'symmetric' : 'antisymmetric'}`, mat: shadeMat(pal, { opacity: 0.88 }) });
      m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.userData.noEdge = true;
      part(g, box(W + 0.2, 0.06, W + 0.2, 0.02), { pal: 'board', tone: 'lo', name: "x₁–x₂ 평면", pos: [cx, y0 - 0.05, 0] });
      return g;
    };
    const P = (cx, a, b, h = 0) => V(cx - W / 2 + a * W, y0 + h, W / 2 - b * W);
    const cxB = X - 3.2, cxF = X + 3.2;
    surf(cxB, 1, 'blue', 'bose', "대칭: 보손", "x₁ = x₂를 따라 쌓인다");
    surf(cxF, -1, 'red', 'fermi', "반대칭: 페르미온", "x₁ = x₂를 따라 0: 같은 장소를 공유하지 않는다");
    const dg = asm('diag', root, { title: "직선 x₁ = x₂", sub: "두 입자가 같은 장소에 있다" });
    for (const cx of [cxB, cxF]) dashes(dg, P(cx, 0, 0, 0.03), P(cx, 1, 1, 0.03), 30, undefined);
    const bb = bead(dg, 0.13, 'ink', "둘 다 x에", 'hi'), bf = bead(dg, 0.13, 'ink', "둘 다 x에", 'hi');
    labels.push(...[cxB, cxF].flatMap(cx => [mark("<i>x</i><sub>1</sub>", () => P(cx, 1.08, -0.04), 'tick'), mark("<i>x</i><sub>2</sub>", () => P(cx, -0.06, 1.06), 'tick')]),
      { cls: 'vec blue', html: 'bosons', at: () => P(cxB, 0.5, 1.15, 2.4) }, { cls: 'vec red', html: 'fermions', at: () => P(cxF, 0.5, 1.15, 2.4) },
      live(() => V(X, 2.9, 0), () => { const x = M.pairS(cur); return `둘 다 <i>x</i> = ${x.toFixed(2)}<i>L</i>에서:  ${M.pairD(x, x, 1).toFixed(2)}  대  ${M.pairD(x, x, -1).toFixed(2)}`; }, 'tick'));
    ups.push(s => {
      const x = M.pairS(s.c);
      bb.position.copy(P(cxB, x, x, H * M.pairD(x, x, 1) + 0.12));
      bf.position.copy(P(cxF, x, x, H * M.pairD(x, x, -1) + 0.12));
    });
  }

  // ---------- 7.5 entanglement: singlet pairs, Alice at 0°, Bob's analyzer swinging; the correlation against a local model ----------
  {
    const X = ST.bell, yF = 2.9, xA = X - 4.6, xB = X + 4.6, Rd = 0.75, flight = 1.0;
    const sg = asm('source', root, { title: "음원", sub: "단일항 상태의 스핀 쌍, 전체 스핀 0" });
    part(sg, box(0.8, 0.8, 0.8, 0.06), { pal: 'dark', tone: 'mid', name: "공급원", pos: [X, yF, 0] });
    const dA = asm('alice', root, { title: "앨리스의 분석기", sub: "z(0°)를 따라 고정" });
    const dB = asm('bob', root, { title: "밥의 분석기", sub: "0°에서 180°까지 오감" });
    ring(dA, [xA, yF, 0], Rd, { pal: 'dark', tone: 'mid', name: "앨리스의 검출기", r: 0.05 });
    ring(dB, [xB, yF, 0], Rd, { pal: 'dark', tone: 'mid', name: "밥의 검출기", r: 0.05 });
    const axA = rod(dA, { r: 0.025, pal: 'ink', name: "앨리스의 축" }), axB = rod(dB, { r: 0.025, pal: 'ink', name: "밥의 축" });
    setRod(axA, V(xA, yF - Rd, 0.05), V(xA, yF + Rd, 0.05));
    const pg = asm('pairs', root, { title: "쌍들", sub: "각 결과는 무작위, 함께 보면 상관이 있다" });
    const fA = bead(pg, 0.13, 'ink', "앨리스에게 가는 입자", 'hi'), fB = bead(pg, 0.13, 'ink', "밥에게 가는 입자", 'hi');
    const res = ['red', 'blue'].map(pal => [arrow(pg, pal, { r: 0.05, head: 0.22, headR: 0.1, name: pal === 'red' ? "결과 +" : "결과 −" }), arrow(pg, pal, { r: 0.05, head: 0.22, headR: 0.1, name: pal === 'red' ? "결과 +" : "결과 −" })]);
    const B = graphBoard(root, { at: [X - 4.5, -1.3, 0], x: [0, 180], y: [-1, 1], unit: [0.05, 1.9], grid: [45, 0.5], ticks: [45, 0.5], axes: true });
    const qg = asm('equantum', root, { title: "양자역학", sub: "E(θ) = −cos θ" });
    curve(B, qg, M.E_Q, 0, 180, { r: 0.04, pal: 'red', name: "E = −cos θ" });
    const mk = bead(qg, 0.12, 'red', "현재", 'hi'), mr = rod(qg, { r: 0.012, pal: 'dark', tone: 'lo', name: "현재 θ" });
    const lg = asm('elocal', root, { title: "국소 모형", sub: "각 입자 속의 숨은 지침: 여기서는 기껏해야 직선" });
    curve(B, lg, M.E_LHV, 0, 180, { r: 0.03, pal: 'blue', tone: 'mid', name: "국소 숨은 변수" });
    const dir = deg => V(Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180), 0);
    labels.push(mark("Alice", () => V(xA, yF + 1.25, 0), 'tick'), mark("추", () => V(xB, yF + 1.25, 0), 'tick'),
      ...[0, 45, 90, 135, 180].map(d => ({ cls: 'tick', html: `${d}°`, at: () => B.P(d, -1.13) })),
      ...[-1, 0, 1].map(v => ({ cls: 'tick', html: `${v < 0 ? '−' : ''}${Math.abs(v)}`, at: () => B.P(-9, v) })),
      mark("<i>E</i>(θ)", () => B.P(10, 1.2), 'tick'), mark("θ = <i>b</i> − <i>a</i>", () => B.P(170, -1.13 - 0.25), 'tick'),
      { cls: 'vec red', html: "−cos θ", at: () => B.P(150, -0.55) }, { cls: 'vec blue', html: 'local', at: () => B.P(118, 0.62) },
      live(() => V(X, yF + 1.25, 0), () => { const d = M.bobDeg(cur); return `θ = ${d.toFixed(0)}°   <i>E</i> = ${M.E_Q(d).toFixed(2)}`; }, 'tick'));
    ups.push(s => {
      const t = M.phase(s.c, M.BELL.run), np = Math.round(M.BELL.run / M.BELL.period), k = Math.floor(t / M.BELL.period), w = t - k * M.BELL.period;
      const deg = M.bobDeg(s.c), db = dir(deg);
      setRod(axB, V(xB, yF, 0.05).addScaledVector(db, -Rd), V(xB, yF, 0.05).addScaledVector(db, Rd));
      fA.visible = fB.visible = w < flight;
      if (w < flight) { fA.position.set(X - (X - xA) * w / flight, yF, 0.1); fB.position.set(X + (xB - X) * w / flight, yF, 0.1); }
      const kk = w < flight ? (k + np - 1) % np : k, at = kk * M.BELL.period + flight;
      const r = M.bellPair(kk, M.bobDeg(at)), dbk = dir(M.bobDeg(at));
      [[r.A, xA, dir(0)], [r.B, xB, dbk]].forEach(([v, x, d], side) => {
        const show = v > 0 ? 0 : 1;
        res.forEach((pair, j) => { pair[side].visible = j === show; });
        setArrow(res[show][side], V(x, yF, 0.12).addScaledVector(d, -v * Rd * 0.55), d.clone().multiplyScalar(v * Rd * 1.1));
      });
      mk.position.copy(B.P(deg, M.E_Q(deg), 0.12));
      setRod(mr, B.P(deg, -1, 0.05), B.P(deg, M.E_Q(deg), 0.05));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
