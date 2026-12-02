// The figure: one scene per idea along +x, the camera flying between them page by page. Shapes are cut from card and
// stand on the page. Colour code: red is the idea of the page (the newest piece of a pattern, the piece that comes next,
// the half that folds out to match, the small block that balances the big one, the focal point, the step of looking
// being taken); blue the second thing (the repeating unit, the half it matches, the parts round a centre, the hills in
// the picture). Every list and moment comes from model.js.
import * as THREE from 'three';
import { sheet, slab, ngon, disc, rect, pen, pop, V } from '../k5a.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, pattern: 40, sym: 80, balance: 120, emph: 160, look: 200 };

const out = c => 1 - M.smooth(0.93, 0.995, M.U(c));    // what was added is taken away at the end of a run
const OUTLINE = { A: disc(0.38), B: rect(0.7, 0.7), C: ngon(3, 0.46).map(([x, y]) => [x, y - 0.1]) };
// a butterfly's left wing: two lobes, closed along the body's line (x = 0)
const WING = Array.from({ length: 97 }, (_, i) => { const a = Math.PI / 2 + Math.PI * i / 96, r = 1.9 * (0.5 + 0.5 * Math.abs(Math.sin(2 * a))); return [r * Math.cos(a), r * Math.sin(a)]; });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const piece = (g, k, pal, name) => slab(g, OUTLINE[k], { pal, depth: 0.12, name: name ?? M.SHAPE_OF[k][0].toUpperCase() + M.SHAPE_OF[k].slice(1) });

  // ---------- opener: a pattern built piece by piece ----------
  {
    const ox = ST.open;
    const g = asm('row0', root, { title: "패턴", sub: "원, 정사각형, 원, 정사각형: 같은 두 가지가 계속 되풀이됨" });
    const ps = [...M.OPEN].map((k, i) => { const m = piece(g, k, 'paper'); m.position.set(ox + (i - 4.5) * 1.05, 0, 0); m.userData.home = null; return m; });
    ups.push(c => { const n = M.openShown(c), o = out(c); ps.forEach((m, i) => { pop(m, n > i ? o : 0); m.material = shadeMat(i === n - 1 ? 'red' : 'paper'); }); });
  }

  // ---------- VA:Cr2 three patterns: the unit, shown twice, then what comes next ----------
  {
    const ox = ST.pattern, x0 = ox - 3.6, sp = 1.05;
    const ug = asm('units', root, { title: "되풀이되는 단위", sub: "패턴에서 되풀이되는 부분" });
    const ng = asm('next', root, { title: "다음에 오는 것", sub: "단위가 다시 시작함" });
    M.PATTERNS.forEach((unit, j) => {
      const y = 2.3 - j * 2.3, row = M.rowOf(unit), g = asm(unit.toLowerCase(), root, { title: `${unit} 패턴`, sub: `단위는 조각 ${unit.length}개: ${[...unit].map(k => M.SHAPE_OF[k]).join(', ')}` });
      [...row].forEach((k, i) => piece(g, k, 'paper').position.set(x0 + i * sp, y, 0));
      const nx = piece(ng, M.nextOf(unit), 'red', "다음 조각"); nx.position.set(x0 + row.length * sp, y, 0); nx.userData.home = null;
      const L = x0 - 0.45, R = x0 + (unit.length - 1) * sp + 0.45, t = y + 0.65;
      pen(ug, { pal: 'blue', r: 0.04, n: 6, name: "단위 위의 괄호", pts: [V(L, t - 0.15, 0.1), V(L, t, 0.1), V(R, t, 0.1), V(R, t - 0.15, 0.1)] });
      mark(unit.split('').join(' '), V(x0 - 1.4, y, 0.1), "num sm");
      mark('?', () => M.guess(now) < 0.5 ? V(x0 + row.length * sp, y, 0.2) : null, "num red");
      ups.push(c => pop(nx, M.guess(c)));
    });
  }

  // ---------- VA:Re7 symmetry: one half folds out over the mirror line and matches the other ----------
  {
    const ox = ST.sym;
    const lg = asm('left', root, { title: "2분의 1", sub: "왼쪽 날개" });
    slab(lg, WING, { pal: 'blue', depth: 0.08, name: "왼쪽 날개", pos: [ox, 0, 0] });
    const spots = [[-1.1, 0.9, 0.3], [-0.9, -0.85, 0.22]];
    for (const [x, y, r] of spots) slab(lg, disc(r), { pal: 'paper', depth: 0.05, name: "점", pos: [ox + x, y, 0.08] });
    const rg = asm('mirror', root, { title: "짝이 되는 반쪽", sub: "같은 모양, 선을 따라 뒤집음" });
    const hinge = new THREE.Group(); hinge.position.set(ox, 0, 0.02); rg.add(hinge);
    slab(hinge, WING.map(([x, y]) => [-x, y]).reverse(), { pal: 'red', tone: 'hi', depth: 0.08, name: "오른쪽 날개" });
    for (const [x, y, r] of spots) slab(hinge, disc(r), { pal: 'paper', depth: 0.05, name: "점", pos: [-x, y, 0.08] });
    hinge.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const bg = asm('line', root, { title: "대칭축", sub: "여기서 접으면 두 반쪽이 꼭 맞습니다" });
    part(bg, cyl(0.16, 2.6, 20), { pal: 'ink', tone: 'mid', name: "차체", pos: [ox, 0, 0.12] });
    for (let k = -6; k <= 6; k += 2) part(bg, cyl(0.025, 0.4, 8), { pal: 'dark', tone: 'lo', name: "대칭축", pos: [ox, k * 0.33, 0.3] });
    ups.push(c => { hinge.rotation.y = Math.PI * (1 - M.unfold(c)); });
  }

  // ---------- VA:Re7 a big block near the middle balances a small one far out; parts round a centre ----------
  {
    const ox = ST.balance, px = ox - 3.2, step = 1.5;
    const fg = asm('seesaw', root, { title: "시소", sub: "양쪽이 균형을 이루면 수평이 됩니다" });
    part(fg, new THREE.ConeGeometry(0.55, 1.1, 3), { pal: 'dark', tone: 'mid', name: "회전축", pos: [px, -2.25, 0] });
    const beam = new THREE.Group(); beam.position.set(px, -1.65, 0); fg.add(beam);
    part(beam, box(7, 0.16, 0.8, 0.03), { pal: 'paper', name: "보" });
    for (const d of [-2, -1, 1, 2]) part(beam, box(0.04, 0.2, 0.82, 0.01), { pal: 'ink', tone: 'lo', name: `${Math.abs(d)}칸${Math.abs(d) > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} 바깥에 표시`, pos: [d * step, 0.02, 0] });
    const big = part(asm('big', root, { title: "큰 블록", sub: `무게 ${M.BIG.w}, 가운데에서 ${M.BIG.d}칸` }), box(1.25, 1.25, 0.8, 0.04), { pal: 'paper', name: "큰 블록" });
    const small = part(asm('small', root, { title: "작은 블록", sub: `무게 ${M.SMALL.w}: ${M.BALANCE_D}칸 바깥에서 균형이 맞음` }), box(0.8, 0.8, 0.6, 0.04), { pal: 'red', tone: 'hi', name: "작은 블록" });
    big.userData.home = small.userData.home = null;
    const onBeam = (m, d, h) => m.position.copy(beam.localToWorld(V(d * step, 0.08 + h / 2, 0)));
    const rg = asm('radial', root, { title: "방사형 균형", sub: `똑같은 부분 ${M.PETALS}개가 중심 둘레에 놓임` });
    const wheel = new THREE.Group(); wheel.position.set(ox + 3.6, 0, 0); rg.add(wheel);
    const petal = Array.from({ length: 40 }, (_, i) => { const a = 2 * Math.PI * i / 40; return [0.42 * Math.cos(a), 1.2 + 0.75 * Math.sin(a)]; });
    for (let k = 0; k < M.PETALS; k++) { const m = slab(wheel, petal, { pal: 'blue', depth: 0.08, name: "꽃잎" }); m.rotation.z = k * 2 * Math.PI / M.PETALS; m.userData.home = null; }
    slab(wheel, disc(0.5), { pal: 'paper', depth: 0.14, name: "중심" });
    mark('asymmetrical', V(px, -3.4, 0.2)); mark('radial', V(ox + 3.6, -2.6, 0.2));
    ups.push(c => {
      beam.rotation.z = M.tilt(c); beam.updateMatrixWorld();
      onBeam(big, -M.BIG.d, 1.25); onBeam(small, M.smallD(c), 0.8);
      big.rotation.z = small.rotation.z = beam.rotation.z;
      wheel.rotation.z = -M.turn(c) / 4;   // a quarter turn a run: with 8 parts, the picture looks the same every eighth
    });
  }

  // ---------- VA:Re7 emphasis: one disc different from all the rest ----------
  {
    const ox = ST.emph, [C, R] = M.GRID, sp = 1.15;
    const cg = asm('crowd', root, { title: "군중", sub: "똑같은 것이 많음: 눈이 그냥 지나감" });
    const fg = asm('focal', root, { title: "초점", sub: "다른 하나: 눈이 가장 먼저 그곳으로 감" });
    for (let i = 0; i < C * R; i++) {
      const x = ox + (i % C - (C - 1) / 2) * sp, y = (R - 1) / 2 * sp - Math.floor(i / C) * sp;
      const m = slab(i === M.FOCAL ? fg : cg, disc(0.42), { pal: 'paper', depth: 0.12, name: i === M.FOCAL ? "초점" : "원판", pos: [x, y, 0] });
      if (i === M.FOCAL) { m.userData.home = null; ups.push(c => { const k = M.focus(c); m.material = shadeMat(k > 0.5 ? 'red' : 'paper'); m.scale.set(1 + 0.45 * k, 1 + 0.45 * k, 1); m.position.z = 0.3 * k; }); }
    }
  }

  // ---------- VA:Re7, Re8, Re9 looking at a picture, one step at a time ----------
  {
    const ox = ST.look, cy = 1.3;
    const ag = asm('artwork', root, { title: "미술 작품", sub: "풍경화: 언덕, 집, 해" });
    sheet(ag, 5.4, 3.6, [ox, cy, -0.05], { name: "캔버스" });
    for (const [x, y, w, h] of [[0, 1.9, 5.8, 0.18], [0, -1.9, 5.8, 0.18], [-2.8, 0, 0.18, 3.98], [2.8, 0, 0.18, 3.98]]) part(ag, box(w, h, 0.2, 0.02), { pal: 'ink', tone: 'mid', name: "문틀", pos: [ox + x, cy + y, 0] });
    slab(ag, Array.from({ length: 33 }, (_, i) => { const a = Math.PI * i / 32; return [1.6 * Math.cos(a), 1.1 * Math.sin(a)]; }), { pal: 'blue', depth: 0.06, name: "언덕", pos: [ox - 1.1, cy - 1.75, 0] });
    slab(ag, Array.from({ length: 33 }, (_, i) => { const a = Math.PI * i / 32; return [1.3 * Math.cos(a), 0.8 * Math.sin(a)]; }), { pal: 'blue', depth: 0.06, name: "언덕", pos: [ox + 1.4, cy - 1.75, 0.02] });
    slab(ag, disc(0.42), { pal: 'red', depth: 0.06, name: "태양", pos: [ox + 1.6, cy + 0.9, 0] });
    slab(ag, [[-0.35, 0], [0.35, 0], [0.35, 0.5], [0, 0.85], [-0.35, 0.5]], { pal: 'dark', depth: 0.08, name: "하원", pos: [ox - 0.6, cy - 0.75, 0.06] });
    const sg = asm('steps', root, { title: "감상의 4단계", sub: "설명하기, 분석하기, 해석하기, 판단하기" });
    const xs = [-4.5, -1.5, 1.5, 4.5];
    const cards = M.STEPS.map(([k, q], i) => {
      const m = part(sg, box(2.7, 1.3, 0.1, 0.03), { pal: 'board', tone: 'lo', name: `${i + 1}단계: ${k}` }); m.userData.home = null;
      mark(`${i + 1}. ${k}`, () => m.position.clone().add(V(0, 0.25, 0.1)), 'mark');
      mark(q, () => m.position.clone().add(V(0, -0.25, 0.1)), 'mark');
      return m;
    });
    const bar = part(sg, box(2.7, 0.16, 0.16, 0.03), { pal: 'red', tone: 'hi', name: "지금 하는 단계" }); bar.userData.home = null;
    ups.push(c => { const k = M.stepNow(c); cards.forEach((m, i) => m.position.set(ox + xs[i], -2.3 + (i === k ? 0.2 : 0), i === k ? 0.25 : 0)); bar.position.set(ox + xs[k], -3.15, 0.2); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
