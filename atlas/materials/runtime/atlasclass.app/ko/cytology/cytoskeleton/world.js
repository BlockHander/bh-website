// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Filaments are built from their subunits (instanced balls). Colour code: plus ends, new (ATP- or GTP-bound) subunits
// and the cargo red; minus ends, the second end's rate and dynein blue; the rest paper and grey.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, glass, strand, swarm, moving, rod, setRod } from '../cyto.js';
import * as M from './model.js';

export const ST = { fil: 0, tread: 24, dyn: 48, kin: 72, cil: 96 };
const sub = r => new THREE.SphereGeometry(r, 12, 9);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // ---------- opener and 5.1: actin, an intermediate filament and a microtubule, side by side, to scale ----------
  // built in a group of its own where 1 unit = 5 nm, shrunk by K into the scene
  {
    const K = 0.45, X = ST.fil, L = 20, x0 = -L / 2, fg = new THREE.Group(); fg.position.set(X, 0, 0); fg.scale.setScalar(K); root.add(fg);
    const W = (x, y, z = 0) => V(X + K * x, K * y, K * z);
    const yA = 5.2, yI = 1.9, yM = -3.6;
    card(root, [X, 0], [11, 7.4], -2);
    // actin: two strands of 5.5 nm beads twisting round each other
    const ga = asm('actin', fg, { title: "액틴 필라멘트", sub: "7 nm: 꼬인 두 가닥의 액틴" });
    const na = Math.floor(L / (M.ACTIN_RISE / 5)), A = swarm(ga, sub(0.5), na, { pal: 'paper', tone: 'mid', name: "액틴 소단위", o: [0, yA, 0], r: 12 });
    const gi = asm('ifil', fg, { title: "중간 필라멘트", sub: "10 nm: 코일드 코일 단백질로 된 밧줄" });
    const ropes = Array.from({ length: 8 }, () => strand(gi, 160, 0.22, 'dark', "코일드 코일 사량체", 'mid'));
    const gm = asm('mt', fg, { title: "미세소관", sub: "25 nm: 13개의 원사로 된 속이 빈 관" });
    const rows = Math.floor(L / (M.MT.dimer / 10)), nm = rows * M.MT.pf;
    const T = swarm(gm, sub(0.38), nm, { pal: 'paper', tone: 'mid', name: "β-튜불린", o: [0, yM, 0], r: 12 });
    const Tb = swarm(gm, sub(0.38), nm, { pal: 'dark', tone: 'mid', name: "α-튜불린", o: [0, yM, 0], r: 12 });
    labels.push(mark("액틴, 7 nm", () => W(x0 + 2, yA + 1.6)), mark("중간 필라멘트, 10 nm", () => W(x0 + 4, yI + 1.7)), mark("미세소관, 25 nm", () => W(x0 + 3, yM + 3.1)),
      mark('+', () => W(-x0 + 1, yA), "vec red"), mark('−', () => W(x0 - 1, yA), "vec blue"), mark('+', () => W(-x0 + 1, yM), "vec red"), mark('−', () => W(x0 - 1, yM), "vec blue"));
    ups.push(st => {
      const t = st.c / M.FIL.run;   // one slow turn of every filament per run
      A.begin(); for (let i = 0; i < na; i++) { const x = x0 + i * M.ACTIN_RISE / 5, a = TAU * i / 13 * 6 + (i % 2) * Math.PI + TAU * t; A.put(x, yA + 0.45 * Math.cos(a), 0.45 * Math.sin(a)); } A.end();
      ropes.forEach((m, k) => m.set((u, out) => { const a = TAU * k / 8 + u * 18 + TAU * t; out.set(x0 + u * L, yI + 0.7 * Math.cos(a), 0.7 * Math.sin(a)); }));
      T.begin(); Tb.begin();
      for (let r = 0; r < rows; r++) for (let p = 0; p < M.MT.pf; p++) {
        const a = TAU * p / M.MT.pf + TAU * t, x = x0 + r * 0.8 + p * 0.06, R = 2.1;
        (r % 2 ? T : Tb).put(x, yM + R * Math.cos(a), R * Math.sin(a));
      }
      T.end(); Tb.end();
    });
  }

  // ---------- 5.2 actin: each end's growth rate against the monomer concentration, and a filament treadmilling ----------
  {
    const X = ST.tread;
    card(root, [X, 0], [11, 7.6], -1);
    const B = graphBoard(root, { at: [X - 1.4, -1.6, 0], x: [0, 1], y: [-1.5, 6], unit: [5.2, 0.42], grid: [0.1, 1], ticks: [0.2, 2] });
    const gp = asm('plusEnd', root, { title: "플러스 (가시) 끝", sub: "붙고 떨어지는 것이 빠름: Cc ≈ 0.12 µM" });
    const gn = asm('minusEnd', root, { title: "마이너스 (뾰족) 끝", sub: "느림: Cc ≈ 0.6 µM" });
    curve(B, gp, c => M.rate('plus', c), 0, 0.64, { pal: 'red', name: "플러스 끝 속도" });
    curve(B, gn, c => M.rate('minus', c), 0, 1, { pal: 'blue', name: "마이너스 끝 속도" });
    const gt = asm('treadmill', root, { title: "트레드밀링", sub: "두 Cc 사이: 플러스 끝에서 붙고 마이너스 끝에서 떨어짐" });
    const n = M.TREAD.n, s = 0.34, beads = Array.from({ length: n + 2 }, (_, k) => ball(gt, 'paper', 0.17, "액틴 소단위 (ADP)", 'mid')), newB = ball(gt, 'red', 0.17, "새 소단위 (ATP-액틴)", 'hi');
    const dTread = dot(gt, { pal: 'ink', r: 0.12, name: "트레드밀링 농도" }); putAt(B, dTread, M.C_TREAD, 0, 0.06);
    labels.push(...B.tickLabels({ xName: "[G-액틴] (µM)", yName: 'subunits/s' }), mark("플러스 끝", () => B.P(0.68, M.rate('plus', 0.6) - 0.2), "vec red"), mark("마이너스 끝", () => B.P(1.02, M.rate('minus', 1) + 0.6), "vec blue"),
      mark('treadmilling', () => B.P(M.C_TREAD + 0.03, -0.9), 'tick'), mark('−', () => V(X - 5, 3.1, 0), "vec blue"), mark('+', () => V(X + 4.2, 3.1, 0), "vec red"));
    ups.push(st => {
      // the filament keeps its length but moves right one subunit per beat: one added at +, one lost at −
      const u = M.phase(st.c, M.TREAD.run), k = (u * 8) % 1;
      beads.forEach((b, i) => { b.position.set(X - 4.6 + (i - k) * s, 3.1 + 0.12 * (i % 2), 0); grow(b, i === 0 ? 1 - M.ease(k * 2) : i === n + 1 ? 0 : 1); });
      newB.position.set(X - 4.6 + (n + 1 - k) * s, 3.1 + 0.12 * ((n + 1) % 2) + 0.6 * (1 - M.ease(k * 2)), 0); grow(newB, M.ease(k * 3));
    });
  }

  // ---------- 5.3 dynamic instability: one microtubule from the centrosome, and its length record ----------
  {
    const X = ST.dyn;
    card(root, [X, 0], [11, 7.6], -1);
    const gc = asm('centrosome', root, { title: "중심체", sub: "γ-튜불린 고리가 미세소관을 만들고, 마이너스 끝은 고정된다" });
    ball(gc, 'dark', 0.45, "중심체 (γ-튜불린 고리 복합체)", 'mid').position.set(X - 4.4, 2.2, 0);
    const gm = asm('dynMT', root, { title: "미세소관 하나", sub: "자랄 때는 GTP 캡(빨강), 줄어들 때는 끝이 해진다" });
    const tube = moving(part(gm, cyl(0.25, 1, 20).rotateZ(-Math.PI / 2), { pal: 'paper', tone: 'mid', name: "미세소관 (GDP-튜불린)" }));
    const cap = moving(part(gm, cyl(0.26, 0.4, 20).rotateZ(-Math.PI / 2), { pal: 'red', tone: 'hi', name: "GTP 캡" }));
    const fray = [0, 1, 2].map(k => strand(gm, 8, 0.05, 'paper', "말리는 원사", 'mid'));
    const B = graphBoard(root, { at: [X - 4.4, -2.8, 0], x: [0, 1], y: [0, 3], unit: [8.6, 1.1], grid: [0.1, 0.5], ticks: [0.25, 1] });
    const gr = asm('lengthRecord', root, { title: "시간에 따른 길이", sub: "천천히 자라고, 빠르게 줄어들며, 무작위로 바뀐다" });
    const rec = liveCurve(B, gr, { pal: 'ink', name: "길이", r: 0.03, n: 240 });
    const pd = dot(gr, { pal: 'red', r: 0.1, name: "현재" }); moving(pd);
    const W = 2.4;   // world units per µm of microtubule
    labels.push(...B.tickLabels({ xName: `시간 (${M.DYN.run} s)`, yName: 'µm' }), mark('catastrophe', () => B.P(0.3, 2.15), 'tick'), mark('rescue', () => B.P(0.38, 0.65), 'tick'), mark('centrosome', () => V(X - 4.4, 3, 0), 'tick'));
    ups.push(st => {
      const u = M.phase(st.c, M.DYN.run), L = M.lengthAt(u), g = M.growing(u), x0 = X - 4.0, x1 = x0 + L * W;
      tube.visible = L > 0.02; tube.scale.set(1, Math.max(L * W - (g ? 0.4 : 0), 1e-3), 1); tube.position.set((x0 + x1 - (g ? 0.4 : 0)) / 2, 2.2, 0);
      cap.visible = g && L > 0.1; cap.position.set(x1 - 0.2, 2.2, 0);
      fray.forEach((m, k) => { m.visible = !g && L > 0.05; m.set((a, out) => { const ang = TAU * k / 3; out.set(x1 + 0.5 * a, 2.2 + 0.22 * Math.cos(ang) + 0.6 * a * a * Math.cos(ang), 0.22 * Math.sin(ang) + 0.6 * a * a * Math.sin(ang)); }); });
      rec.set(x => x <= u ? M.lengthAt(x) : M.lengthAt(u), 0, Math.max(u, 0.002)); putAt(B, pd, u, L, 0.08);
    });
  }

  // ---------- 5.4 kinesin walking hand over hand to the plus end, a vesicle in tow ----------
  {
    const X = ST.kin, y = -0.6, step = 0.8;   // 1 world unit = 10 nm here: an 8 nm step is 0.8
    card(root, [X, 0], [11, 6.6], -1.6);
    const gm = asm('track', root, { title: "트랙", sub: "미세소관, 플러스 끝이 오른쪽" });
    part(gm, cyl(0.5, 10, 26).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "미세소관", pos: [X, y, 0] });
    for (let i = 0; i < 13; i++) part(gm, box(0.05, 1.04, 1.04, 0.02), { pal: 'dark', tone: 'faint', name: "튜불린 이량체 경계 (8 nm)", pos: [X - 4.8 + i * step, y, 0] });
    const gk = asm('kinesin', root, { title: "키네신-1", sub: "두 머리, ATP 하나당 8 nm 한 걸음" });
    const heads = [0, 1].map(k => ball(gk, k ? 'paper' : 'dark', 0.28, "모터 머리", 'hi'));
    const stalk = strand(gk, 20, 0.06, 'ink', "코일드 코일 줄기", 'mid');
    const gv = asm('cargoVes', root, { title: "화물", sub: "축삭을 따라 내려가는 소낭" });
    const ves = ball(gv, 'red', 0.6, "소낭", 'mid', glass('red', 0.45));
    labels.push(mark('−', () => V(X - 5.3, y, 0), "vec blue"), mark('+', () => V(X + 5.3, y, 0), "vec red"), mark("8 nm", () => V(X - 4.4, y - 0.95, 0), 'tick'));
    ups.push(st => {
      const T = M.KIN.run / 8, n = Math.floor(st.c / T) % 8, k = (st.c / T) % 1, base = X - 3.6;
      // the rear head swings past the front one to the next site (16 nm) while the body moves 8 nm; heads swap roles each step
      const sw = M.ease(k / 0.6);
      heads.forEach((h, i) => { const rear = n % 2 === i, x = base + (rear ? n + 2 * sw : n + 1) * step; h.position.set(x, y + 0.75 + (rear ? 0.5 * Math.sin(Math.PI * sw) : 0), 0.15); });
      const mid = V((heads[0].position.x + heads[1].position.x) / 2, y + 1.6, 0.1), V0 = V(mid.x, y + 3.2, 0.1);
      stalk.set((a, out) => out.lerpVectors(mid, V0, a).add(V(0.08 * Math.sin(a * 8), 0, 0)));
      ves.position.set(mid.x, y + 3.75, 0.1);
      // loop: the walk of 8 steps covers 8 × 8 nm; the whole picture slides back at the wrap (hidden by a fade)
      const fade = M.ends(M.phase(st.c, M.KIN.run), 0.04);
      [...heads, ves].forEach(m => m.scale.setScalar((m.userData.r ?? 1) * Math.max(fade, 1e-3))); stalk.visible = fade > 0.05;
    });
  }

  // ---------- 5.5 the 9 + 2 axoneme in cross-section, and a beating cilium ----------
  {
    const X = ST.cil, C = V(X - 2.4, 0, 0);
    card(root, [X, 0], [11, 7], -1.6);
    const ga = asm('axoneme', root, { title: "축사", sub: "중앙의 한 쌍을 둘러싼 아홉 개의 이중 미세소관" });
    part(ga, cyl(2.7, 0.12, 64).rotateX(Math.PI / 2), { pal: 'paper', tone: 'faint', name: "섬모막", pos: [C.x, C.y, -0.3], mat: glass('paper', 0.3) });
    for (let k = 0; k < 9; k++) {
      const a = TAU * k / 9 + 0.3, p = V(C.x + 2 * Math.cos(a), C.y + 2 * Math.sin(a), 0);
      const g = new THREE.Group(); g.position.copy(p); g.rotation.z = a; ga.add(g);
      part(g, cyl(0.3, 0.6, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "A 소관 (원사 13개)", pos: [0, -0.18, 0] });
      part(g, cyl(0.27, 0.6, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "B 소관", pos: [0.05, 0.36, 0] });
    }
    for (const s of [-1, 1]) part(ga, cyl(0.28, 0.6, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "중앙 쌍 미세소관", pos: [C.x + s * 0.35, C.y, 0] });
    const gd = asm('dyneinArms', root, { title: "다이네인 팔", sub: "다음 이중 미세소관 위를 걷는다: 미끄러짐이 휘어짐이 된다" });
    const arms = Array.from({ length: 18 }, (_, i) => ball(gd, 'blue', 0.13, i % 2 ? "안쪽 다이네인 팔" : "바깥쪽 다이네인 팔", 'hi'));
    const gb = asm('beat', root, { title: "박동하는 섬모", sub: `초당 약 ${M.CIL.beat}번 박동: 뻣뻣한 힘 행정과 말려 오르는 회복` });
    const cil = strand(gb, 40, 0.11, 'paper', "섬모", 'mid');
    part(gb, box(2.6, 0.3, 1, 0.08), { pal: 'base', tone: 'lo', name: "세포 표면", pos: [X + 3.2, -2.6, 0] });
    const mucus = ball(gb, 'red', 0.22, "입자가 붙잡힌 점액", 'mid');
    labels.push(mark('9 + 2', () => V(C.x, C.y + 3.2, 0), 'board'));
    ups.push(st => {
      const u = M.phase(st.c, M.CIL.run);
      arms.forEach((b, i) => { const k = i >> 1, a = TAU * k / 9 + 0.3 + (i % 2 ? 0.25 : 0.3), r = 1.62 + (i % 2 ? 0 : 0.12) + 0.06 * Math.sin(TAU * (u * 3 + k / 9)); b.position.set(C.x + r * Math.cos(a), C.y + r * Math.sin(a), 0.3); });
      // power stroke (first 40%): straight, swinging right; recovery: curled, sweeping back low
      const pw = u < 0.4, th = pw ? -0.9 + 1.8 * M.ease(u / 0.4) : 0.9 - 1.8 * M.ease((u - 0.4) / 0.6);
      cil.set((a, out) => { const curl = pw ? 0 : 1.6 * a * a, ang = th * a + curl * (th < 0 ? -1 : 1) * Math.sin(Math.PI * (u - 0.4) / 0.6); out.set(X + 3.2 + 3.6 * a * Math.sin(th - (pw ? 0 : curl * 0.6)), -2.45 + 3.6 * a * Math.cos(th - (pw ? 0 : curl * 0.6)) * (pw ? 1 : 0.85), 0); });
      mucus.position.set(X + 1.2 + 4 * u, 1.5 + 0.1 * Math.sin(TAU * u), 0); grow(mucus, M.ends(u, 0.1));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
