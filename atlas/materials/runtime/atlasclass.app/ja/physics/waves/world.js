// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Strings and waves
// are live tubes, graphs are graph paper from the kit, slits and screens are paper solids seen from above.
// Colour code: red is the subject of each idea (the bit of string that moves, the wave being drawn, the electric
// field, the bright fringes, the first reflection); blue is the second quantity (the wave's velocity, the magnetic
// field, the second slit's waves, the second reflection).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { pulse: 0, per: 26, bnd: 52, pol: 78, em: 104, dop: 130, sup: 156, stand: 182, slit: 208, dbl: 234, film: 260 };

const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (opacity = 0.22) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
const ball = new THREE.SphereGeometry(1, 18, 12);
// a small sphere placed by hand each frame (never by the explode springs)
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a tube through n + 1 points that update rewrites each frame: set(i => [x, y, z])
function wire(parent, n, { r = 0.035, pal = 'ink', tone = 'hi', name = "糸", opacity = 1 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  const pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = fn => { for (let i = 0; i <= n; i++) pts[i].set(...fn(i / n)); geo.update(pts); };
  return m;
}
// dashed line between two world points
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- 14.1 a transverse pulse on a string, and a longitudinal wave along a row of coils ----------
  {
    const X = ST.pulse, P = M.PULSE, H = P.half, yT = 1.5, yL = -1.9;
    const sg = asm('string', root, { title: "弦を伝わるパルス", sub: "横波：弦は上下に動き、パルスは弦に沿って進む" });
    const str = wire(sg, 200, { r: 0.035, name: "糸" });
    const beads = Array.from({ length: 21 }, (_, i) => ({ x: -H + i * H / 10, m: bead(sg, 0.08, 'base', "弦の各部分") }));
    const bg = asm('bit', root, { title: "弦の一部分", sub: "まっすぐ上がって下がる：物質はパルスと一緒に進まない" });
    const XB = 1.0, red = bead(bg, 0.15, 'red', "弦の一部分", 'hi');
    dashes(root, V(X + XB, yT - 0.2, -0.05), V(X + XB, yT + P.A + 0.2, -0.05), 10);
    const vg = asm('speed', root, { title: "波の速度", sub: "エネルギーは速さ v で弦に沿って進む" });
    const va = arrow(vg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: "パルスの速度" });
    const cg = asm('coils', root, { title: "縦波", sub: "各コイルは、波の進む向きに沿って前後に動く" });
    const NC = 31, coils = Array.from({ length: NC }, (_, i) => {
      const x0 = -H + i * 2 * H / (NC - 1), isRed = i === 18;
      const m = part(isRed ? asm('coil', root, { title: "1つのコイル", sub: "自分の位置のまわりで振動し、波と一緒に進むことはない" }) : cg,
        box(0.07, 1.1, 0.7, 0.02), { pal: isRed ? 'red' : 'base', tone: isRed ? 'hi' : 'mid', name: isRed ? "1つのコイル" : "コイル" });
      m.userData.home = null;
      return { x0, m };
    });
    part(cg, cyl(0.03, 2 * H + 0.4, 12).rotateZ(Math.PI / 2), { pal: 'base', tone: 'faint', name: "コイル", pos: [X, yL, 0] });
    const wa = arrow(cg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: "進む向き" });
    setArrow(wa, V(X - 1, yL - 1.45, 0), V(2, 0, 0));
    labels.push(mark('transverse', () => V(X - H, yT + 1.6, 0), 'board'), mark('longitudinal', () => V(X - H, yL + 1.1, 0), 'board'),
      mark("<i>v</i>", () => V(X + 1.35, yL - 1.45, 0), 'vec blue'),
      { cls: 'vec blue', html: "<i>v</i>", at: () => Math.abs(M.pulseX(cur)) < H - 1 ? V(X + M.pulseX(cur) + 0.95, yT + P.A + 0.55, 0) : null });
    // the crowded and the spread-out places of the coils, wherever they have moved to
    for (let k = 0; k < 4; k++) for (const [html, off] of [['compression', 0], ['rarefaction', 0.5]])
      labels.push({ cls: 'mark', html, at: () => { const x = ((M.longComp(cur) + (off + k - 2) * P.lam) % (4 * P.lam) + 4 * P.lam) % (4 * P.lam) - 2 * P.lam; return Math.abs(x) < H - 0.6 ? V(X + x, yL - 0.85, 0) : null; } });
    ups.push(s => {
      const px = M.pulseX(s.c);
      str.set(u => { const x = -H + 2 * H * u; return [X + x, yT + M.pulseY(x, s.c), 0]; });
      beads.forEach(({ x, m }) => m.position.set(X + x, yT + M.pulseY(x, s.c), 0));
      red.position.set(X + XB, yT + M.pulseY(XB, s.c), 0);
      setArrow(va, tmp.set(X + px - 0.6, yT + P.A + 0.55, 0), tmp2.set(1.2, 0, 0), Math.abs(px) < H - 1 ? 1 : 0);
      coils.forEach(({ x0, m }) => m.position.set(X + x0 + M.longXi(x0, s.c), yL, 0));
    });
  }

  // ---------- 14.2 a periodic wave: the whole string at one instant, and one point of it through time ----------
  {
    const X = ST.per, A = M.PER.A, lam = M.PER_LAM;
    const B = graphBoard(root, { at: [X - 4.5, 1.9, 0], x: [0, 6], y: [-4, 4], unit: [1.5, 0.3], grid: [0.5, 1], ticks: [1, 2] });
    const wg = asm('snapshot', root, { title: "ある瞬間の波", sub: "変位と位置のグラフ：波長 λ" });
    const wc = liveCurve(B, wg, { pal: 'ink', r: 0.04, n: 240, name: "弦" });
    const pg = asm('point', root, { title: "弦の1点", sub: "x = 1.5 m で：1周期ごとに上下に1回動く" });
    const pd = dot(pg, { r: 0.13, pal: 'red', name: "弦の1点" });
    const lg = asm('lambda', root, { title: "波長 λ", sub: "1回分の振動の長さ、山から山まで" });
    const lr = rod(lg, { r: 0.03, pal: 'blue', name: 'λ' }); setRod(lr, B.P(1.0, 5.6, 0.05), B.P(1.0 + lam, 5.6, 0.05));
    dashes(root, B.P(1.0, 3, 0.01), B.P(1.0, 5.6, 0.01), 5); dashes(root, B.P(1.0 + lam, 3, 0.01), B.P(1.0 + lam, 5.6, 0.01), 5);
    const vg = asm('perV', root, { title: "波の速度", sub: "1周期に1波長：v = λf" });
    setArrow(arrow(vg, 'blue', { r: 0.04, head: 0.24, headR: 0.12, name: 'v' }), B.P(4.3, 5.6, 0.05), V(1.4, 0, 0));
    const Tms = 1000 * M.PER_T, T4 = 4 * Tms, G = graphBoard(root, { at: [X - 4.5, -2.6, 0], x: [0, T4], y: [-4, 4], unit: [9 / T4, 0.3], grid: [Tms / 4, 1], ticks: [Tms, 2] });
    const tg = asm('history', root, { title: "その点の時間変化", sub: "変位と時間のグラフ：周期 T" });
    const tc = liveCurve(G, tg, { pal: 'red', r: 0.035, n: 240, name: "その点の変位" }), td = dot(tg, { r: 0.1, pal: 'red', name: "現在" });
    const Tg = asm('period', root, { title: "周期 T", sub: "1回の振動にかかる時間：T = 1/f" });
    setRod(rod(Tg, { r: 0.03, pal: 'blue', name: 'T' }), G.P(0, 5.6, 0.05), G.P(Tms, 5.6, 0.05));
    const ag = asm('amp', root, { title: "振幅 A", sub: "静止位置からの最大の変位" });
    setRod(rod(ag, { r: 0.03, pal: 'blue', name: 'A' }), B.P(6.45, -A, 0.05), B.P(6.45, 0, 0.05));
    labels.push(...B.tickLabels({ xName: "<i>x</i> (m)", yName: "<i>y</i> (cm)", skipY: [4] }),
      ...G.tickLabels({ xName: "<i>t</i> (ms)", yName: "<i>y</i> (cm)", skipY: [4] }),
      mark('λ', () => B.P(1.0 + lam / 2, 6.6), 'vec blue'), mark("<i>v</i>", () => B.P(5.95, 5.6), 'vec blue'),
      mark("<i>T</i>", () => G.P(Tms / 2, 6.6), 'vec blue'), mark("<i>A</i>", () => B.P(6.75, -A / 2), 'vec blue'));
    ups.push(s => {
      const t = 1000 * M.perTime(s.c), y = M.perY(M.PER_X0, s.c);
      wc.set(x => M.perY(x, s.c), 0, 6); putAt(B, pd, M.PER_X0, y, 0.08);
      tc.set(tt => M.perY(M.PER_X0, tt / Tms * M.PER.Td), 0, Math.max(t, T4 / 400)); putAt(G, td, t, y, 0.08);
    });
  }

  // ---------- 14.3 a pulse at a boundary: light string into heavy, and heavy into light ----------
  {
    const X = ST.bnd, L = M.BND.L;
    [[1.9, 'lightHeavy', "軽い弦から重い弦へ", "反射は反転して戻り、パルスは遅くなる", 0.025, 0.07],
     [-2.4, 'heavyLight', "重い弦から軽い弦へ", "反射は正立のまま戻り、パルスは速くなる", 0.07, 0.025]].forEach(([y0, key, title, sub, r1, r2], row) => {
      const g = asm(key, root, { title, sub });
      const left = wire(g, 160, { r: r1, pal: r1 > 0.05 ? 'dark' : 'ink', name: r1 > 0.05 ? "重い弦" : "軽い弦" });
      const right = wire(g, 240, { r: r2, pal: r2 > 0.05 ? 'dark' : 'ink', name: r2 > 0.05 ? "重い弦" : "軽い弦" });
      const knot = bead(g, 0.12, 'red', "境界", 'hi');
      dashes(root, V(X, y0 - 1.0, -0.05), V(X, y0 + 1.5, -0.05), 10);
      labels.push(mark(row ? "重い → 軽い" : "軽い → 重い", () => V(X - L, y0 + 1.7, 0), 'board'),
        mark(r1 > 0.05 ? "重い、遅い" : "軽い、速い", () => V(X - L / 2, y0 - 0.75, 0)), mark(r2 > 0.05 ? "重い、遅い" : "軽い、速い", () => V(X + L / 2, y0 - 0.75, 0)));
      ups.push(s => {
        left.set(u => { const x = -L * (1 - u); return [X + x, y0 + M.bndY(row, x, s.c), 0]; });
        right.set(u => { const x = L * u; return [X + x, y0 + M.bndY(row, x, s.c), 0]; });
        knot.position.set(X, y0 + M.bndY(row, 0, s.c), 0);
      });
    });
  }

  // ---------- 14.3 polarization: unpolarized light through a polarizer, then a turning analyzer ----------
  {
    const X = ST.pol, x1 = -2.2, x2 = 2.4, R = 1.5;
    part(root, cyl(0.02, 13, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "光線の軸", pos: [X, 0, 0] });
    const disk = (g, x, name) => {
      const d = new THREE.Group(); d.position.set(X + x, 0, 0); g.add(d);
      part(d, cyl(R, 0.06, 48).rotateZ(Math.PI / 2), { tone: 'mid', name, mat: glassMat(0.3) });
      part(d, box(0.1, 2 * R - 0.1, 0.12, 0.02), { pal: 'ink', tone: 'hi', name: `${name}：透過軸` });
      const sl = []; for (let k = -4; k <= 4; k++) { const z = k * 0.28, h = Math.sqrt(R * R - z * z) - 0.05; sl.push(0.05, -h, z, 0.05, h, z); }
      lines(d, sl, COLOR.mid);
      return d;
    };
    disk(asm('polarizer', root, { title: "偏光子", sub: "軸に沿った電場（鉛直）だけを通す" }), x1, "偏光子");
    const d2 = disk(asm('analyzer', root, { title: "検光子", sub: "θ だけ回した2枚目の偏光子" }), x2, "検光子");
    const eg = asm('field', root, { title: "光の電場", sub: "横波：つねに光線を横切り、沿うことはない" });
    const NS = 52, xs = Array.from({ length: NS }, (_, i) => -6 + 12 * i / (NS - 1));
    const seed = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
    const fs = xs.map((x, i) => ({ x, a: arrow(eg, 'red', { r: 0.025, head: 0.14, headR: 0.07, name: "電場" }), phi0: TAU * seed(i), turns: 1 + Math.floor(seed(i + 99) * 3) }));
    labels.push(mark('unpolarized', () => V(X - 4.3, 1.9, 0), 'board'), mark('vertical', () => V(X + 0.1, 1.9, 0), 'board'),
      live(() => V(X + x2, -R - 0.45, 0), () => `θ = ${M.polAngle(cur).toFixed(0)}°`),
      mark('polarizer', () => V(X + x1, R + 0.35, 0)), mark('analyzer', () => V(X + x2, R + 0.35, 0)));
    const AMP = 1.1, e = V();
    ups.push(s => {
      const th = M.polAngle(s.c) * Math.PI / 180, ca = Math.cos(th);
      d2.rotation.x = th;
      fs.forEach(({ x, a, phi0, turns }) => {
        const w = AMP * Math.cos(TAU * (x / M.POL.lam - s.c / M.POL.per));
        if (x < x1) { const p = phi0 + TAU * turns * s.c / M.POL.run; e.set(0, Math.cos(p), Math.sin(p)).multiplyScalar(w); }
        else if (x < x2) e.set(0, w, 0);
        else e.set(0, Math.cos(th), Math.sin(th)).multiplyScalar(w * ca);
        setArrow(a, tmp.set(X + x, 0, 0), e);
      });
    });
  }

  // ---------- 14.4 an electromagnetic wave, and the spectrum in order ----------
  {
    const X = ST.em, lam = M.EM.lam, Y = 1.3, H = 4.5, A = 1.3;
    const eg = asm('efield', root, { title: "電場 E", sub: "上下方向、進行方向を横切る" });
    const bg = asm('bfield', root, { title: "磁場 B", sub: "E にも進行方向にも垂直で、E と歩調をそろえる" });
    part(root, cyl(0.02, 2 * H + 1, 8).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "進む向き", pos: [X, Y, 0] });
    const ew = wire(eg, 200, { r: 0.035, pal: 'red', name: "電場" }), bw = wire(bg, 200, { r: 0.035, pal: 'blue', name: "磁場" });
    const NS = 41, stems = Array.from({ length: NS }, (_, i) => ({ x: -H + 2 * H * i / (NS - 1), e: rod(eg, { r: 0.012, pal: 'red', tone: 'mid', name: "電場" }), b: rod(bg, { r: 0.012, pal: 'blue', tone: 'mid', name: "磁場" }) }));
    const cg = asm('cdir', root, { title: "波の速度", sub: "真空中で c = 3.00 × 10⁸ m/s、媒質は不要" });
    setArrow(arrow(cg, 'ink', { r: 0.04, head: 0.26, headR: 0.13, name: 'c' }), V(X + H + 0.3, Y, 0), V(1.0, 0, 0));
    const sp = asm('spectrum', root, { title: "電磁波のスペクトル", sub: "波長が最長（電波）から最短（ガンマ線）まで" });
    const ws = M.SPECTRUM.map(b => b === 'visible' ? 0.9 : 1.5), tot = ws.reduce((a, b) => a + b, 0), y0 = -2.7;
    let x = X - tot / 2;
    M.SPECTRUM.forEach((b, i) => {
      part(sp, box(ws[i] - 0.06, 0.55, 0.2, 0.03), { pal: b === 'visible' ? 'red' : i % 2 ? 'base' : 'paper', tone: 'mid', name: b === 'visible' ? "可視光" : b[0].toUpperCase() + b.slice(1), pos: [x + ws[i] / 2, y0, 0] });
      const cx = x + ws[i] / 2;
      labels.push(mark(b, () => V(cx, y0 - (i % 2 ? 0.95 : 0.6), 0), 'tick'));
      x += ws[i];
    });
    // a wave squeezed shorter and shorter along the strip: k grows by e³ from radio to gamma (only the order is real)
    const k0 = 2.4, x0 = X - tot / 2, ph = u => k0 * tot * (Math.exp(3 * u) - 1) / 3;
    curve({ inside: () => true, P: (u, y, l) => V(x0 + tot * u, y0 + 0.75 + y, l) }, sp, u => 0.28 * Math.sin(ph(u)), 0, 1, { n: 900, r: 0.018, pal: 'ink', tone: 'mid', name: "波長、右ほど短い" });
    setArrow(arrow(sp, 'dark', { r: 0.03, head: 0.2, headR: 0.1, name: "波長が短いほど、振動数が高い" }), V(X + 0.2, y0 - 1.5, 0), V(2.6, 0, 0));
    labels.push(mark("<i>E</i>", () => V(X - H - 0.35, Y + A, 0), "vec red"), mark("<i>B</i>", () => V(X - H - 0.3, Y, A + 0.2), 'vec blue'), mark("<i>c</i>", () => V(X + H + 1.6, Y + 0.25, 0), 'vec'),
      mark("λ が短いほど <i>f</i> が高い", () => V(X - 1.5, y0 - 1.5, 0)));
    ups.push(s => {
      const w = x => A * Math.cos(TAU * (x / lam - s.c / M.EM.per));
      ew.set(u => { const x = -H + 2 * H * u; return [X + x, Y + w(x), 0]; });
      bw.set(u => { const x = -H + 2 * H * u; return [X + x, Y, w(x)]; });
      stems.forEach(({ x, e, b }) => { setRod(e, tmp.set(X + x, Y, 0), tmp2.set(X + x, Y + w(x), 0)); setRod(b, tmp.set(X + x, Y, 0), tmp2.set(X + x, Y, w(x))); });
    });
  }

  // ---------- 14.5 the Doppler effect: a moving source's crests bunch up ahead and spread out behind ----------
  {
    const X = ST.dop, D = M.DOP, NR = Math.round(D.life / D.Te), XO = 5.4;
    const sg = asm('source', root, { title: "波源", sub: "前後に振れ、1周期に山を1つ送り出す" });
    const src = bead(sg, 0.28, 'red', "音源", 'hi');
    const sv = arrow(sg, 'blue', { r: 0.04, head: 0.22, headR: 0.12, name: "波源の速度" });
    const cg = asm('crests', root, { title: "山", sub: "それぞれが、波源のいた位置から波の速さで広がる" });
    const rings = Array.from({ length: NR + 1 }, () => wire(cg, 96, { r: 0.03, pal: 'dark', tone: 'mid', name: "山", opacity: 0.9 }));
    for (const [side, key, title] of [[1, 'earR', "右にいる聞き手"], [-1, 'earL', "左にいる聞き手"]]) {
      const g = asm(key, root, { title, sub: "波源が近づく間は高い音、遠ざかる間は低い音が聞こえる" });
      part(g, box(0.5, 0.9, 0.5, 0.08), { pal: 'base', tone: 'mid', name: title, pos: [X + side * XO, 0, 0] });
    }
    labels.push(mark('listener', () => V(X + XO, -0.85, 0)), mark('listener', () => V(X - XO, -0.85, 0)),
      { cls: 'vec blue', html: "<i>v</i><sub>source</sub>", at: () => Math.abs(M.dopV(cur)) > 0.3 ? V(X + M.dopX(cur) + Math.sign(M.dopV(cur)) * 1.2, 0.55, 0) : null });
    ups.push(s => {
      const xs = M.dopX(s.c), last = Math.floor(s.c / D.Te) * D.Te;
      src.position.set(X + xs, 0, 0);
      setArrow(sv, tmp.set(X + xs, 0, 0.3), tmp2.set(M.dopV(s.c) * 0.7, 0, 0));
      rings.forEach((m, j) => {
        const te = last - j * D.Te, age = s.c - te, r = D.v * age, cx = M.dopX(te);
        m.visible = age > 0.02 && age < D.life;
        if (!m.visible) return;
        m.material.uniforms.uOpacity.value = 0.9 * (1 - age / D.life);
        m.set(u => [X + cx + r * Math.cos(TAU * u), r * Math.sin(TAU * u), 0]);
      });
    });
  }

  // ---------- 14.6 superposition of pulses, and beats ----------
  {
    const X = ST.sup, S = M.SUP, L = S.L;
    const rows = [[3.6, 'constructive', "2つの正立のパルス", "重なるところで変位が足し合わされる：強め合う", 1], [1.4, 'destructive', "正立のパルスと反転したパルス", "重なるところで打ち消し合う：弱め合う", -1]];
    rows.forEach(([y0, key, title, sub, sgn]) => {
      const g = asm(key, root, { title, sub });
      const a = wire(g, 160, { r: 0.018, pal: 'red', tone: 'mid', name: "右へ進むパルス" }), b = wire(g, 160, { r: 0.018, pal: 'blue', tone: 'mid', name: "左へ進むパルス" });
      const sum = wire(g, 200, { r: 0.04, pal: 'ink', name: "弦：その和" });
      labels.push(mark(key, () => V(X - L, y0 + 1.05, 0), 'board'));
      ups.push(s => {
        const p = M.supX(s.c), ga = x => S.A * M.gauss((x + p) / S.w), gb = x => sgn * S.A * M.gauss((x - p) / S.w);
        a.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + ga(x), -0.05]; });
        b.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + gb(x), -0.05]; });
        sum.set(u => { const x = -L + 2 * L * u; return [X + x, y0 + ga(x) + gb(x), 0]; });
      });
    });
    const Bw = graphBoard(root, { at: [X - 4.5, -1.3, 0], x: [0, 1], y: [-1.5, 1.5], unit: [9, 0.35], grid: [0.1, 0.5], ticks: [0.5, 1] });
    const Bs = graphBoard(root, { at: [X - 4.5, -3.6, 0], x: [0, 1], y: [-2.2, 2.2], unit: [9, 0.35], grid: [0.1, 0.5], ticks: [0.5, 1] });
    const tw = asm('twoWaves', root, { title: "2つの波、10 Hz と 12 Hz", sub: "そろい、ずれ、またそろう" });
    curve(Bw, tw, t => Math.cos(TAU * M.BEAT.f1 * t), 0, 1, { n: 600, r: 0.02, pal: 'red', name: "10 Hz" });
    curve(Bw, tw, t => Math.cos(TAU * M.BEAT.f2 * t), 0, 1, { n: 600, r: 0.02, pal: 'blue', name: "12 Hz" });
    const bg = asm('beats', root, { title: "その和：うなり", sub: "毎秒2回、大きくなり小さくなる：f_beat = |f₁ − f₂|" });
    const sc = liveCurve(Bs, bg, { pal: 'ink', r: 0.03, n: 500, name: "和" });
    const env = []; for (const k of [1, -1]) for (let i = 0; i < 200; i++) for (const t of [i / 200, (i + 1) / 200]) env.push(...Bs.P(t, k * 2 * Math.abs(Math.cos(Math.PI * M.BEAT_F * t)), 0.01).toArray());
    lines(bg, env, COLOR.lo);   // the loudness envelope, a ghost line
    const cur1 = rod(root, { r: 0.015, pal: 'dark', tone: 'lo', name: "現在" });
    labels.push(...Bw.tickLabels({ xName: "<i>t</i> (s)", yName: 'each', skipY: [1.5, -1.5] }), ...Bs.tickLabels({ xName: "<i>t</i> (s)", yName: 'sum', skipY: [2.2, -2.2] }));
    ups.push(s => {
      const t = M.beatT(s.c);
      sc.set(M.beatY, 0, Math.max(t, 0.002));
      setRod(cur1, Bs.P(t, -2.2, 0.06), Bw.P(t, 1.5, 0.06));
    });
  }

  // ---------- 14.6 standing waves: a string's third harmonic, an open pipe and a closed pipe ----------
  {
    const X = ST.stand, HS = 4.5, yS = 2.6, A = 1.0, n = M.STAND.n, HP = 4, RP = 0.55;
    const sg = asm('standing', root, { title: "第3倍振動の弦", sub: "両端固定：端が節で、腹は3つ" });
    for (const k of [-1, 1]) part(sg, box(0.3, 2.8, 0.5, 0.04), { pal: 'base', tone: 'mid', name: "支柱", pos: [X + k * (HS + 0.15), yS, 0] });
    const str = wire(sg, 200, { r: 0.04, pal: 'red', name: "弦" });
    const shape = x => Math.sin(n * Math.PI * (x + HS) / (2 * HS));
    for (const k of [1, -1]) curve({ inside: () => true, P: (x, y, l) => V(X + x, yS + y, l - 0.05) }, sg, x => k * A * shape(x), -HS, HS, { n: 200, r: 0.01, pal: 'base', tone: 'faint', name: "包絡線" });
    const ng = asm('nodes', root, { title: "節と腹", sub: "節は決して動かず、腹はもっとも大きく振れる" });
    for (let k = 0; k <= n; k++) part(ng, ball, { pal: 'ink', tone: 'hi', name: "分岐点", pos: [X - HS + k * 2 * HS / n, yS, 0.05] }).scale.setScalar(0.1);
    for (let k = 0; k <= n; k++) labels.push(mark('N', () => V(X - HS + k * 2 * HS / n, yS - 0.4, 0)));
    for (let k = 0; k < n; k++) labels.push(mark('A', () => V(X - HS + (k + 0.5) * 2 * HS / n, yS + A + 0.35, 0)));
    // the pipes: air moving along the pipe, displacement s(x) drawn as a pair of curves inside it
    const pipes = [[-0.6, 'openPipe', "開管の基本振動", "両端が開いている：端が腹、中央が節", x => Math.cos(Math.PI * (x + HP) / (2 * HP)), false],
      [-3.4, 'closedPipe', "閉管の基本振動", "左が閉じている：そこが節で、開いた端が腹", x => Math.sin(Math.PI * (x + HP) / (4 * HP)), true]];
    pipes.forEach(([y0, key, title, sub, sh, closed]) => {
      const g = asm(key, root, { title, sub });
      part(g, new THREE.CylinderGeometry(RP, RP, 2 * HP, 40, 1, true).rotateZ(Math.PI / 2), { tone: 'mid', name: "管", mat: glassMat(0.2), pos: [X, y0, 0] });
      if (closed) part(g, cyl(RP + 0.04, 0.12, 40).rotateZ(Math.PI / 2), { pal: 'base', tone: 'hi', name: "閉じた端", pos: [X - HP - 0.06, y0, 0] });
      const c1 = wire(g, 120, { r: 0.03, pal: 'red', name: "空気の変位" }), c2 = wire(g, 120, { r: 0.03, pal: 'red', name: "空気の変位" });
      const air = Array.from({ length: 13 }, (_, i) => ({ x: -HP + 0.3 + i * (2 * HP - 0.6) / 12, m: bead(g, 0.07, 'blue', "大気") }));
      labels.push(mark(closed ? 'N' : 'A', () => V(X - HP + 0.25, y0 - RP - 0.35, 0)), mark('A', () => V(X + HP - 0.25, y0 - RP - 0.35, 0)));
      if (!closed) labels.push(mark('N', () => V(X, y0 - RP - 0.35, 0)));
      ups.push(s => {
        const k = M.standCos(s.c) * (RP - 0.1);
        c1.set(u => { const x = -HP + 2 * HP * u; return [X + x, y0 + k * sh(x), 0]; });
        c2.set(u => { const x = -HP + 2 * HP * u; return [X + x, y0 - k * sh(x), 0]; });
        air.forEach(({ x, m }) => m.position.set(X + x + 0.25 * M.standCos(s.c) * sh(x), y0, 0));
      });
    });
    labels.push(mark('string', () => V(X - HS, yS + 1.85, 0), 'board'), mark("開管", () => V(X - HP, -0.6 + 0.95, 0), 'board'), mark("閉管", () => V(X - HP, -3.4 + 0.95, 0), 'board'));
    ups.push(s => str.set(u => { const x = -HS + 2 * HS * u; return [X + x, yS + A * shape(x) * M.standCos(s.c), 0]; }));
  }

  // ---------- 14.7 and 14.8: waves through slits to a screen, seen from above ----------
  // the screen at x = S, painted with strips of red as bright as the light there, and the intensity graphed behind it
  const screen = (g, X, S, H, name) => {
    part(g, box(0.6, 2 * H, 0.2, 0.02), { pal: 'base', tone: 'mid', name, pos: [X + S + 0.3, 0, 0] });
    const NSt = 120, h = 2 * H / NSt;
    const strips = Array.from({ length: NSt }, (_, i) => { const m = part(g, new THREE.PlaneGeometry(0.56, h * 1.02), { tone: 'faint', name: `${name}：縞`, mat: shadeMat('red', { opacity: 0.5 }), pos: [X + S + 0.3, -H + (i + 0.5) * h, 0.11] }); m.userData.noEdge = true; return m; });
    const ic = wire(g, 300, { r: 0.025, pal: 'red', name: "スクリーン上の強度" });
    return I => {
      strips.forEach((m, i) => { m.material.uniforms.uOpacity.value = 0.95 * Math.sqrt(I(-H + (i + 0.5) * h)); });   // ponytail: brightness on a square-root scale so the faint side fringes show; the graph is true
      ic.set(u => { const y = -H + 2 * H * u; return [X + S + 0.85 + 1.5 * I(y), y, 0]; });
    };
  };
  const barrier = g => part(g, box(1, 1, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "障壁" });
  const placeBar = (m, X, y0, y1) => { m.scale.set(0.25, Math.max(y1 - y0, 0.01), 1); m.position.set(X, (y0 + y1) / 2, 0); };
  // straight wavefronts arriving from the left, spaced λ, between y = ±h
  const fronts = (g, X, lamD, h, name) => {
    const fr = Array.from({ length: 7 }, () => rod(g, { r: 0.02, pal: 'dark', tone: 'mid', name }));
    return c => fr.forEach((m, k) => { const x = -3.5 + lamD * (k + M.frac(c)); setRod(m, tmp.set(X + x, -h, 0), tmp2.set(X + x, h, 0)); m.visible = x < -0.15; });
  };
  // circular crests spreading from (X, yc) out to radius rMax, over the angles ±span
  const arcs = (g, X, yc, lamD, rMax, pal, name) => {
    const n = Math.ceil(rMax / lamD), list = Array.from({ length: n }, () => wire(g, 48, { r: 0.02, pal, tone: 'mid', name }));
    return (c, span, H = 4) => list.forEach((m, k) => {
      const r = lamD * (k + M.frac(c));
      m.visible = r > 0.1 && r < rMax;
      // kept within the barrier's height, |y| ≤ H
      const hi = Math.min(span, Math.asin(Math.min(1, (H - yc) / r))), lo = Math.max(-span, Math.asin(Math.max(-1, (-H - yc) / r)));
      if (m.visible) m.set(u => { const a = lo + (hi - lo) * u; return [X + r * Math.cos(a), yc + r * Math.sin(a), 0.01]; });
    });
  };
  {
    const X = ST.slit, S = M.SLIT.screen, H = 4, lamD = M.SLIT.lamD;
    const bg = asm('slit', root, { title: "スリット", sub: "幅 a のすき間。狭いほど、波は広く広がる" });
    const top = barrier(bg), bot = barrier(bg); top.userData.home = bot.userData.home = null;
    const ar = rod(bg, { r: 0.03, pal: 'blue', name: "スリット幅 a" });
    const wg = asm('slitWaves', root, { title: "波", sub: "まっすぐな山が届き、スリットを過ぎると広がる" });
    const fr = fronts(wg, X, lamD, 3.2, "入射する山"), ac = arcs(wg, X, 0, lamD, S - 0.2, 'dark', "広がっていく山");
    const sc = asm('slitScreen', root, { title: "スクリーン", sub: "広くて明るい中央と、a sin θ = mλ のところの暗線" });
    const paint = screen(sc, X, S, H, "画面");
    labels.push(mark("<i>a</i>", () => V(X - 0.55, 0, 0), 'vec blue'), mark('screen', () => V(X + S, H + 0.4, 0)), mark('intensity', () => V(X + S + 1.9, H + 0.4, 0), 'axis'),
      live(() => V(X - 1.8, -3.8, 0), () => `<i>a</i> = ${(M.slitA(cur) / lamD).toFixed(1)}λ`));
    for (const k of [1, -1]) labels.push({ cls: 'mark', html: 'dark', at: () => { const sn = lamD / M.slitA(cur), y = S * Math.tan(Math.asin(sn)); return y < H ? V(X + S + 1.25, k * y, 0) : null; } });
    ups.push(s => {
      const a = M.slitA(s.c), th1 = Math.asin(Math.min(1, lamD / a));
      placeBar(top, X, a / 2, H); placeBar(bot, X, -H, -a / 2); setRod(ar, tmp.set(X - 0.25, -a / 2, 0.2), tmp2.set(X - 0.25, a / 2, 0.2));
      fr(s.c / M.SLIT.per); ac(s.c / M.SLIT.per, Math.min(th1 * 1.15, 1.4));
      paint(y => M.singleI(y / Math.hypot(S, y), a, lamD));
    });
  }
  {
    const X = ST.dbl, D = M.DBL, S = D.screen, H = 4, h = D.d / 2;
    const bg = asm('slits', root, { title: "2つのスリット", sub: "距離 d だけ離れた：そろった2つの波源" });
    for (const [y0, y1] of [[h + D.a / 2, H], [-h + D.a / 2, h - D.a / 2], [-H, -h - D.a / 2]]) placeBar(barrier(bg), X, y0, y1);
    const wg = asm('dblWaves', root, { title: "各スリットからの波", sub: "一方のスリットからは赤、もう一方からは青" });
    const fr = fronts(wg, X, D.lamD, 3.2, "入射する山");
    const a1 = arcs(wg, X, h, D.lamD, S - 0.3, 'red', "上のスリットからの山"), a2 = arcs(wg, X, -h, D.lamD, S - 0.3, 'blue', "下のスリットからの山");
    const sc = asm('dblScreen', root, { title: "スクリーン", sub: "d sin θ = mλ のところに、等間隔の明るい縞" });
    screen(sc, X, S, H, "画面")(y => M.doubleI(y / Math.hypot(S, y)));
    const pg = asm('paths', root, { title: "2つの経路", sub: "ΔD = 2つの長さの差" });
    const p1 = rod(pg, { r: 0.025, pal: 'red', name: "上のスリットからの経路" }), p2 = rod(pg, { r: 0.025, pal: 'blue', name: "下のスリットからの経路" });
    const pd = dot(pg, { r: 0.12, pal: 'ink', name: "スクリーン上の1点" }); pd.userData.home = null;
    labels.push(mark("<i>d</i>", () => V(X - 0.6, 0, 0), 'vec blue'), mark('screen', () => V(X + S, H + 0.4, 0)),
      ...[0, 1, 2].flatMap(m => (m ? [1, -1] : [1]).map(k => mark(`<i>m</i> = ${m}`, () => V(X + S + 2.75, k * M.DBL_YM(m), 0), 'tick'))),
      live(() => V(X + 2.2, -4.4, 0), () => `Δ<i>D</i> = ${(M.dblPath(M.dblProbe(cur)) / D.lamD).toFixed(2)}λ`));
    const dl = rod(bg, { r: 0.03, pal: 'blue', name: "スリットの間隔 d" }); setRod(dl, V(X - 0.25, -h, 0.2), V(X - 0.25, h, 0.2));
    ups.push(s => {
      const y = M.dblProbe(s.c);
      fr(s.c / D.per); a1(s.c / D.per, 1.2); a2(s.c / D.per, 1.2);
      setRod(p1, tmp.set(X, h, 0.05), tmp2.set(X + S, y, 0.05)); setRod(p2, tmp.set(X, -h, 0.05), tmp2.set(X + S, y, 0.05));
      pd.position.set(X + S, y, 0.15);
    });
  }

  // ---------- 14.9 a thin film: two reflections, and how they add ----------
  {
    const X = ST.film, F = M.FILM, k = 0.008, xc = X - 3.4, xi = X - 4.0, ti = Math.atan(1.2 / 3.2), tt = Math.asin(Math.sin(ti) / F.n);
    const fg = asm('film', root, { title: "シャボン膜", sub: "n = 1.33、数波長より薄く、両側が空気" });
    const slab = part(fg, box(4.6, 1, 1.4, 0.02), { tone: 'lo', name: "シャボン膜", mat: shadeMat('blue', { opacity: 0.18 }) }); slab.userData.home = null;
    const rg = asm('rays', root, { title: "光線", sub: "見分けられるよう斜めに描いてある。計算は垂直入射を仮定している" });
    const inc = rod(rg, { r: 0.03, pal: 'ink', name: "入射する光" });
    const r1 = rod(rg, { r: 0.035, pal: 'red', name: "上の面での反射（反転する）" });
    const r2 = [0, 1, 2].map(() => rod(rg, { r: 0.035, pal: 'blue', name: "下の面での反射" }));
    const B = graphBoard(root, { at: [X + 0.2, 0.4, 0], x: [0, 3], y: [-2.2, 2.2], unit: [1.5, 0.5], grid: [0.25, 0.5], ticks: [1, 1] });
    const sg = asm('sum', root, { title: "足し合わせた2つの反射", sub: "そろっていれば明るく、半周期ずれれば暗い" });
    const w1 = liveCurve(B, sg, { pal: 'red', r: 0.022, n: 200, name: "1つ目の反射" }), w2 = liveCurve(B, sg, { pal: 'blue', r: 0.022, n: 200, name: "2つ目の反射" });
    const ws = liveCurve(B, sg, { pal: 'ink', r: 0.035, n: 200, name: "その和" });
    labels.push(...B.tickLabels({ xName: 'cycles', yName: 'field', xTicks: false, skipY: [2.2, -2.2] }),
      mark('air', () => V(xc + 1.8, 0.4, 0)), mark('film', () => V(xc + 1.8, -M.filmT(cur) * k / 2, 0.8)),
      { cls: 'mark', html: 'air', at: () => V(xc + 1.8, -M.filmT(cur) * k - 0.4, 0) },
      live(() => V(xc, -3.0, 0), () => `<i>t</i> = ${M.filmT(cur).toFixed(0)} nm`),
      live(() => B.P(2.2, 2.2).add(V(0, 0.55, 0)), () => { const a = M.filmAmp(M.filmT(cur)); return a > 0.8 ? 'bright' : a < 0.25 ? 'dark' : 'dim'; }));
    ups.push(s => {
      const tn = M.filmT(s.c), hh = tn * k, dx = hh * Math.tan(tt), lag = M.filmLag(tn), ph = s.c / F.per, L = 3.2 / Math.cos(ti), ux = Math.sin(ti) * L, uy = Math.cos(ti) * L;
      slab.scale.set(1, hh, 1); slab.position.set(xc, -hh / 2, 0);
      setRod(inc, tmp.set(xi - ux, uy, 0.05), tmp2.set(xi, 0, 0.05));
      setRod(r1, tmp.set(xi, 0, 0.05), tmp2.set(xi + ux, uy, 0.05));
      setRod(r2[0], tmp.set(xi, 0, 0.1), tmp2.set(xi + dx, -hh, 0.1));
      setRod(r2[1], tmp.set(xi + dx, -hh, 0.1), tmp2.set(xi + 2 * dx, 0, 0.1));
      setRod(r2[2], tmp.set(xi + 2 * dx, 0, 0.1), tmp2.set(xi + 2 * dx + ux, uy, 0.1));
      const f1 = x => Math.cos(TAU * (x - ph)), f2 = x => Math.cos(TAU * (x - ph - lag));
      w1.set(f1, 0, 3); w2.set(f2, 0, 3); ws.set(x => f1(x) + f2(x), 0, 3);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
