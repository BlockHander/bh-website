// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Circuits are drawn as
// a board of real parts joined by wires: a block diagram with its signal, potential dividers with a meter, an LDR
// under a lamp, a transistor switching an LED, three logic gates, a microcontroller's PWM, an LED with its resistor
// and a servo, cells stacking up in series, and a greenhouse fan held between two temperatures. Colour code: red is
// what the page is about (the signal, the sensor, a lit LED, a logic 1, the PWM output, the switch-on temperature);
// blue the second thing (feedback, the output voltage, current, the average, the switch-off temperature).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, bars } from '../kit.js';
import { V, smooth, mark, live, slab, stick, setStick, fader, fade, cut } from '../dt.js';
import * as M from './model.js';

export const ST = { ipo: 0, divider: 40, sensors: 80, transistor: 120, logic: 160, micro: 200, actuators: 240, power: 280, choose: 320 };
const TAU = 2 * Math.PI;
// wires through a list of points; a resistor between two points (a body with colour bands); an LED (a dome that glows
// red when lit); a cell standing upright
const wire = (g, pts, name = "針金") => pts.slice(1).map((p, i) => stick(g, pts[i], p, 0.05, { pal: 'ink', tone: 'mid', name }));
function resistor(g, A, B, name = "抵抗", pal = 'base') {
  const m = A.clone().lerp(B, 0.5), d = B.clone().sub(A), L = d.length(), body = new THREE.Group(); body.position.copy(m); g.add(body);
  body.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  wire(g, [A, A.clone().lerp(B, 0.25)], `${name}: リード線`); wire(g, [A.clone().lerp(B, 0.75), B], `${name}: リード線`);
  part(body, box(0.55, L * 0.5, 0.55, 0.12), { pal, tone: 'mid', name });
  for (const y of [-0.12, 0, 0.12]) part(body, box(0.57, 0.06 * L / 2, 0.57, 0.01), { pal: 'ink', tone: 'mid', name: `${name}：帯`, pos: [0, y * L * 0.5 * 1.6, 0] });
  return body;
}
function led(g, at, name = 'LED') {
  part(g, cyl(0.42, 0.5, 24), { pal: 'paper', tone: 'mid', name, pos: [at.x, at.y, at.z] });
  part(g, new THREE.SphereGeometry(0.42, 24, 12, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name, pos: [at.x, at.y + 0.25, at.z] });
  const glow = part(g, new THREE.SphereGeometry(0.6, 24, 16), { pal: 'red', tone: 'hi', name: `${name}（点灯）`, pos: [at.x, at.y + 0.2, at.z], mat: fader('red', 0) });
  return glow;
}
const cellAt = (g, at, name = "細胞") => { part(g, cyl(0.5, 2, 32), { pal: 'dark', tone: 'mid', name, pos: at.toArray() }); part(g, cyl(0.18, 0.2, 16), { pal: 'paper', tone: 'mid', name: `${name}: + 端子`, pos: [at.x, at.y + 1.1, at.z] }); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };

  // ---------- A3.4 input, process, output; open loop and then closed ----------
  {
    const x0 = ST.ipo, xs = [x0 - 7, x0, x0 + 7], y = 3.4, names = [['input', "センサーが、世界の変化を信号に変える"], ['process', "信号をどうするかを決めます。回路かマイクロコントローラ"], ['output', "アクチュエータが世界に働きかけます。モーター、ランプ、ヒーター"]];
    const gs = names.map(([n, sub]) => asm(`b_${n}`, root, { title: n[0].toUpperCase() + n.slice(1), sub }));
    gs.forEach((g, i) => slab(g, 4, 2.4, 1.2, [xs[i], y, 0], { pal: i === 1 ? 'base' : 'paper', tone: 'mid', name: `${names[i][0]} ブロック` }));
    const sg = asm('signal', root, { title: "電波", sub: "ブロックからブロックへ伝わる情報" });
    for (let i = 0; i < 2; i++) setArrow(arrow(sg, 'ink', { r: 0.06, head: 0.35, headR: 0.17, name: "信号の経路" }), V(xs[i] + 2.05, y, 0), V(2.8, 0, 0));
    const fg = asm('feedback', root, { title: "フィードバック", sub: "出力が測られて戻されます。ループが閉じている" });
    const fm = fader('blue', 0), fb = [V(xs[2], y - 1.25, 0), V(xs[2], y - 3, 0), V(xs[0], y - 3, 0), V(xs[0], y - 1.3, 0)].map((p, i, a) => i ? stick(fg, a[i - 1], p, 0.08, { pal: 'blue', tone: 'hi', name: "フィードバックの経路", mat: fm }) : null).filter(Boolean);
    const fa = arrow(fg, 'blue', { r: 0.08, head: 0.4, headR: 0.2, name: "フィードバック" });
    const pulses = Array.from({ length: 4 }, () => home(part(sg, new THREE.SphereGeometry(0.28, 20, 12), { pal: 'red', tone: 'hi', name: "シグナル", mat: fader('red', 1) })));
    // the pulses' path: through the three blocks, then (closed loop only) back along the feedback path
    const path = [V(xs[0] - 1.8, y, 0.8), V(xs[2] + 1.6, y, 0.8), V(xs[2], y - 3, 0.8), V(xs[0], y - 3, 0.8), V(xs[0], y - 0.6, 0.8)];
    const seg = path.slice(1).map((p, i) => p.distanceTo(path[i])), tot = seg.reduce((a, b) => a + b), at = d => { for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) return path[i].clone().lerp(path[i + 1], d / seg[i]); d -= seg[i]; } return path.at(-1).clone(); };
    labels.push(...names.map(([n], i) => mark(n, () => V(xs[i], y + 1.9, 0), 'board')), mark('sensor', () => V(xs[0], y - 1.8, 0.6), 'tick'), mark('actuator', () => V(xs[2], y - 1.8, 0.6), 'tick'),
      live(() => V(x0, y - 3.8, 0.6), () => (M.U(now, 'ipo') < 0.5 ? "開ループ：フィードバックなし" : "閉ループ：フィードバックあり"), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'ipo'), closed = M.U(s, 'ipo') >= 0.5, o = smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)), p = (u * 2) % 1;
      fm.uniforms.uOpacity.value = 0.12 + 0.88 * o; setArrow(fa, V(xs[0], y - 2.6, 0), V(0, 0.95, 0), 0.12 + 0.88 * o);
      const L = closed ? tot : seg[0];
      pulses.forEach((m, i) => { const d = (p + i / 4) % 1 * L; m.position.copy(at(d)); fade(m, Math.min(1, d / 0.6, (L - d) / 0.6)); });
    });
  }

  // ---------- A3.4 a potential divider: a variable resistor below a fixed one; a meter reads the middle ----------
  {
    const x0 = ST.divider, D = M.DIV, xl = x0 - 6, xr = x0 - 1, yt = 7, yb = 0.6, ym = (yt + yb) / 2;
    const bg = asm('battery', root, { title: "電源", sub: `${D.vin} V` });
    cellAt(bg, V(xl, ym - 1.2, 0), "電池"); cellAt(bg, V(xl, ym + 1.0, 0), "電池");
    const wg = asm('dwires', root, { title: "配線", sub: "直列回路。同じ電流が両方の抵抗を流れる" });
    wire(wg, [V(xl, ym + 2.2, 0), V(xl, yt, 0), V(xr, yt, 0)]); wire(wg, [V(xl, ym - 2.2, 0), V(xl, yb, 0), V(xr, yb, 0)]);
    const r1 = asm('r1', root, { title: "R1、固定", sub: `${D.r1} kΩ` }); resistor(r1, V(xr, yt, 0), V(xr, ym, 0), 'R1');
    const r2 = asm('r2', root, { title: "R2、可変", sub: `${M.DIV_R2[0]} から ${M.DIV_R2[1]} kΩ。${D.r2} kΩ のとき、V_out = ${M.f(D.vout, 2)} V` });
    resistor(r2, V(xr, ym, 0), V(xr, yb, 0), 'R2', 'paper'); setArrow(arrow(r2, 'ink', { r: 0.04, head: 0.25, headR: 0.12, name: "可変" }), V(xr - 1, ym - 2.4, 0.5), V(2, 1.6, 0));
    const B = graphBoard(root, { at: [x0 + 3, yb, 0], x: [0.5, 1.5], y: [0, 9], unit: [2.2, 0.7], grid: [0, 1], ticks: [1, 1] });
    const mg = asm('meter', root, { title: "V_out", sub: "R2 の両端の電圧：V_in × R2 ÷ (R1 + R2)" });
    const mb = bars(B, mg, 1, { pal: 'blue', opacity: 0.95, depth: 0.1, name: "V_out" });
    wire(mg, [V(xr, ym, 0), V(x0 + 2, ym, 0)], "出力線"); part(mg, new THREE.SphereGeometry(0.18, 16, 10), { pal: 'ink', tone: 'mid', name: "出力端子", pos: [xr, ym, 0] });
    const vo = u => M.vdiv(D.vin, D.r1, M.r2At(u));
    labels.push(...B.tickLabels({ xName: '', yName: "V（ボルト）", xTicks: false }), mark(`${D.vin} V`, () => V(xl - 1.5, ym, 0), 'mark'), mark(`R1 ${D.r1} kΩ`, () => V(xr + 1.5, (yt + ym) / 2, 0), 'mark'),
      live(() => V(xr + 1.6, (ym + yb) / 2, 0), () => `R2 ${M.f(M.r2At(M.U(now, 'divider')), 1)} kΩ`, 'mark'), mark("V<sub>out</sub>", () => V(x0 + 1.4, ym + 0.5, 0), "vec blue"),
      live(() => B.P(1, vo(M.U(now, 'divider'))).add(V(0, 0.4, 0.2)), () => `${M.f(vo(M.U(now, 'divider')), 2)} V`, "vec blue"));
    ups.push(s => { mb.set([[0.7, 1.3, vo(M.U(s, 'divider'))]]); });
  }

  // ---------- A3.4 an LDR in a divider under a lamp that brightens and dims ----------
  {
    const x0 = ST.sensors, L = M.LDR, xl = x0 - 6, xr = x0 - 1, yt = 7, yb = 0.6, ym = (yt + yb) / 2;
    const bg = asm('supply5', root, { title: "電源", sub: `${L.vin} V` });
    cellAt(bg, V(xl, ym, 0), "電池");
    wire(bg, [V(xl, ym + 1.2, 0), V(xl, yt, 0), V(xr, yt, 0)]); wire(bg, [V(xl, ym - 1.0, 0), V(xl, yb, 0), V(xr, yb, 0)]);
    const rg = asm('rfixed', root, { title: "固定抵抗", sub: `${L.rf} kΩ` }); resistor(rg, V(xr, yt, 0), V(xr, ym, 0), "固定抵抗");
    const lg = asm('ldr', root, { title: "LDR", sub: `光依存抵抗。明るい光の中でおよそ ${L.bright} kΩ、暗いところで ${L.dark} kΩ` });
    wire(lg, [V(xr, ym, 0), V(xr, ym - 0.9, 0)]); wire(lg, [V(xr, ym - 2.3, 0), V(xr, yb, 0)]);
    const ldr = new THREE.Group(); ldr.position.set(xr, ym - 1.6, 0); lg.add(ldr);
    part(ldr, cyl(0.75, 0.3, 32).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', name: "LDR" });
    for (let i = -2; i <= 2; i++) part(ldr, box(0.9 - Math.abs(i) * 0.12, 0.06, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "LDRの抵抗体", pos: [0, i * 0.22, 0.17] });
    const sg = asm('lamp', root, { title: "光", sub: "明るくなったり暗くなったりする：昼から夜へ" });
    const sun = part(sg, new THREE.SphereGeometry(0.9, 28, 16), { pal: 'paper', tone: 'mid', name: "ランプ", pos: [xr + 3.6, ym + 1.5, 1.5] });
    const rays = Array.from({ length: 5 }, (_, i) => stick(sg, V(xr + 2.8, ym + 1.0 - i * 0.25, 1.4), V(xr + 0.9, ym - 1.3 - i * 0.12, 0.3), 0.04, { pal: 'paper', tone: 'hi', name: "光", mat: fader('dark', 1) }));
    const B = graphBoard(root, { at: [x0 + 4.4, yb, 0], x: [0.5, 1.5], y: [0, 5], unit: [2.2, 1.2], grid: [0, 1], ticks: [1, 1] });
    const mg = asm('vldr', root, { title: "V_out", sub: "LDR の両端の電圧。暗いと高い" });
    const mb = bars(B, mg, 1, { pal: 'blue', opacity: 0.95, depth: 0.1, name: "V_out" });
    wire(mg, [V(xr, ym, 0), V(x0 + 3.4, ym, 0)], "出力線");
    const light = u => M.lightAt(u), vo = u => M.vdiv(L.vin, L.rf, M.ldrR(light(u)));
    labels.push(...B.tickLabels({ xName: '', yName: "V<sub>out</sub> (V)", xTicks: false }), mark(`${L.rf} kΩ`, () => V(xr - 1.3, (yt + ym) / 2, 0), 'mark'),
      live(() => V(xr - 1.6, ym - 1.6, 0), () => `${M.f(M.ldrR(light(M.U(now, 'sensors'))), 1)} kΩ`, "vec red"),
      live(() => B.P(1, vo(M.U(now, 'sensors'))).add(V(0, 0.4, 0.2)), () => `${M.f(vo(M.U(now, 'sensors')), 2)} V`, "vec blue"));
    ups.push(s => { const u = M.U(s, 'sensors'), l = light(u); sun.scale.setScalar(0.6 + 0.4 * l); rays.forEach(r => fade(r, l)); mb.set([[0.7, 1.3, vo(u)]]); });
  }

  // ---------- A3.4 a transistor as a switch: its base voltage rises; the LED in its collector lights ----------
  {
    const x0 = ST.transistor, Tr = M.TR, xt = x0, yt = 7.4, yb = 0.4, yq = 3;
    const qg = asm('npn', root, { title: "NPNトランジスタ", sub: `ベースがおよそ ${Tr.vbe} V より低いとオフ。小さなベース電流が、最大で ${Tr.hfe} 倍のコレクタ電流を入り切りする` });
    part(qg, cyl(0.75, 0.9, 32, 0.75).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "トランジスタ", pos: [xt, yq, 0] });
    for (const [dx, nm] of [[-0.35, "ベースの足"], [0, "コレクタの足"], [0.35, "エミッタの足"]]) part(qg, cyl(0.05, 0.6, 8), { pal: 'dark', tone: 'mid', name: `トランジスタ：${nm}`, pos: [xt + dx, yq - 0.6, 0] });
    const wg = asm('twires', root, { title: "見学コース", sub: `${Tr.vs} V の電源。コレクタ側に LED とその ${Tr.rl} Ω の抵抗` });
    cellAt(wg, V(x0 + 6, 4.6, 0), "電池"); cellAt(wg, V(x0 + 6, 2.4, 0), "電池");
    wire(wg, [V(x0 + 6, 5.7, 0), V(x0 + 6, yt, 0), V(xt, yt, 0)]); wire(wg, [V(x0 + 6, 1.4, 0), V(x0 + 6, yb, 0), V(xt + 0.35, yb, 0), V(xt + 0.35, yq - 0.9, 0)]);
    resistor(wg, V(xt, yt, 0), V(xt, 5.2, 0), "LEDの抵抗"); wire(wg, [V(xt, 4.6, 0), V(xt, yq + 0.75, 0)]);
    const lg = asm('tled', root, { title: "LED", sub: `トランジスタが完全にオンのとき ${M.f(Tr.isat, 1)} mA` });
    const glow = led(lg, V(xt, 4.7, 0.2), 'LED'); glow.userData.home = null;
    const ig = asm('tin', root, { title: "入力", sub: `センサーの分圧器からの電圧を、${Tr.rb} kΩ のベース抵抗を通して` });
    resistor(ig, V(x0 - 5, yq, 0), V(xt - 0.75, yq, 0), "ベース抵抗");
    const B = graphBoard(root, { at: [x0 - 10.4, 0.6, 0], x: [0.5, 1.5], y: [0, 5], unit: [2, 1.2], grid: [0, 1], ticks: [1, 1] });
    const vb = bars(B, ig, 1, { pal: 'red', opacity: 0.95, depth: 0.1, name: "入力電圧" });
    const th = rod(ig, { r: 0.03, pal: 'ink', name: `${Tr.vbe} V` }); setRod(th, B.P(0.5, Tr.vbe, 0.12), B.P(1.5, Tr.vbe, 0.12));
    const ca = arrow(lg, 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: "コレクタ電流" });
    labels.push(...B.tickLabels({ xName: '', yName: "V<sub>in</sub> (V)", xTicks: false }), mark(`${Tr.vbe} V`, () => B.P(1.5, Tr.vbe).add(V(0.6, 0, 0)), 'tick'), mark('B', () => V(xt - 1.1, yq + 0.45, 0), 'tick'), mark('C', () => V(xt + 0.45, yq + 1.2, 0), 'tick'), mark('E', () => V(xt + 0.8, yq - 1.1, 0), 'tick'),
      live(() => B.P(1, M.vinAt(M.U(now, 'transistor'))).add(V(0, 0.4, 0.2)), () => `${M.f(M.vinAt(M.U(now, 'transistor')), 2)} V`, "vec red"),
      live(() => V(xt + 2.3, 5.8, 0), () => `${M.f(M.trAt(M.vinAt(M.U(now, 'transistor'))).ic, 1)} mA`, "vec blue"));
    ups.push(s => { const v = M.vinAt(M.U(s, 'transistor')), { ic } = M.trAt(v), k = ic / Tr.isat; vb.set([[0.7, 1.3, v]]); fade(glow, 0.85 * k); setArrow(ca, V(xt + 1.2, 6.6, 0), V(0, -0.3 - 1.4 * k, 0), k > 0.02 ? 1 : 0); });
  }

  // ---------- A3.4 logic gates: AND, OR and NOT, their inputs stepping through the truth table ----------
  {
    const x0 = ST.logic, ys = [6, 2.2, -1.4], xg = x0 - 0.5;
    const andP = [[-1.2, -1.1], [0, -1.1], ...Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [1.1 * Math.cos(a), 1.1 * Math.sin(a)]; }), [-1.2, 1.1]];
    // OR: a concave back, and two curved sides meeting at a point (quadratic curves from the back corners to the tip)
    const qb = (s, t) => { const a = [-1.2, 1.1 * s], c = [0.5, 1.1 * s], b = [1.4, 0]; return [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]; };
    const orP = [...Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [-1.2 + 0.4 * Math.sin(Math.PI * t), -1.1 + 2.2 * t]; }).slice(0, -1), ...Array.from({ length: 13 }, (_, i) => qb(1, i / 12)), ...Array.from({ length: 12 }, (_, i) => qb(-1, 1 - (i + 1) / 12)).slice(0, -1)];
    const notP = [[-1.1, -1], [0.9, 0], [-1.1, 1]];
    const spec = [['AND', andP, 2], ['OR', orP, 2], ['NOT', notP, 1]];
    const sw = (g, at, nm) => { slab(g, 0.9, 0.9, 0.4, at.toArray(), { pal: 'paper', tone: 'mid', name: nm }); return home(part(g, box(0.95, 0.95, 0.45, 0.06), { pal: 'red', tone: 'hi', name: `${nm} = 1`, pos: at.toArray(), mat: fader('red', 0) })); };
    const gates = spec.map(([n, P, k], i) => {
      const g = asm(`g_${n}`, root, { title: `${n}ゲート`, sub: { AND: "AとBがどちらも1のときだけ出力は1", OR: "AまたはB（または両方）が1なら出力は1", NOT: "入力の反対を出力する" }[n] });
      part(g, cut(P, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: `${n}ゲート`, pos: [xg, ys[i], 0] });
      if (n === 'NOT') part(g, new THREE.TorusGeometry(0.18, 0.06, 8, 24), { pal: 'ink', tone: 'mid', name: "NOTの丸印", pos: [xg + 1.12, ys[i], 0] });
      const ins = (k === 2 ? [0.55, -0.55] : [0]).map((dy, j) => { const p = V(xg - 4, ys[i] + dy, 0); wire(g, [p, V(xg - 1.1, ys[i] + dy, 0)], "入力線"); return sw(g, p, `入力${'AB'[j]}`); });
      wire(g, [V(xg + 1.1, ys[i], 0), V(xg + 3.6, ys[i], 0)], "出力線");
      const out = led(g, V(xg + 4.2, ys[i] - 0.25, 0), `${n} output`); out.userData.home = null;
      return { n, k, ins, out, y: ys[i] };
    });
    labels.push(...gates.map(G => mark(G.n, () => V(xg - 0.2, G.y + 1.6, 0), 'board')),
      ...gates.flatMap(G => G.ins.map((m, j) => live(() => V(xg - 5.1, G.y + (G.k === 2 ? (j ? -0.55 : 0.55) : 0), 0), () => `${'AB'[j]} = ${M.logicAt(M.U(now, 'logic'))[j]}`, 'tick'))),
      ...gates.map(G => live(() => V(xg + 5.6, G.y, 0), () => { const [a, b] = M.logicAt(M.U(now, 'logic')); return `Q = ${G.n === 'NOT' ? M.GATES.NOT(a) : M.GATES[G.n](a, b)}`; }, "vec red")));
    ups.push(s => {
      const [a, b] = M.logicAt(M.U(s, 'logic'));
      for (const G of gates) { G.ins.forEach((m, j) => fade(m, [a, b][j] ? 0.9 : 0)); const q = G.n === 'NOT' ? M.GATES.NOT(a) : M.GATES[G.n](a, b); fade(G.out, q ? 0.85 : 0); }
    });
  }

  // ---------- B3.4 a microcontroller's PWM output: duty cycle sweeping, the LED's brightness following ----------
  {
    const x0 = ST.micro, P = M.PWM;
    const cg = asm('mcu', root, { title: "マイクロコントローラ", sub: "1 つのチップにのった小さなコンピュータ。入力を読み、プログラムを実行し、出力を駆動する" });
    slab(cg, 3, 1.2, 0.5, [x0 - 7.5, 4, 0], { pal: 'ink', tone: 'mid', name: "マイクロコントローラ" });
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) part(cg, box(0.12, 0.4, 0.1, 0.01), { pal: 'dark', tone: 'mid', name: "ピン", pos: [x0 - 8.75 + i * 0.5, 4 + s * 0.75, 0] });
    const lg = asm('pled', root, { title: "LED", sub: "1 秒間に何百回も完全にオンオフします。目は平均を見る" });
    wire(lg, [V(x0 - 6, 4, 0), V(x0 - 4.6, 4, 0), V(x0 - 4.6, 2.2, 0)]);
    const glow = led(lg, V(x0 - 4.6, 1.6, 0.2), 'LED'); glow.userData.home = null;
    const B = graphBoard(root, { at: [x0 - 2.4, 0.6, 0], x: [0, 8], y: [0, 6], unit: [1.4, 0.9], grid: [1, 1], ticks: [2, 1] });
    const wg = asm('pwm', root, { title: "PWM信号", sub: `${P.f} Hz（${P.period} ms ごとに 1 回）の ${P.v} V のパルス。デューティ比は、各周期のうちオンである割合` });
    const wave = liveCurve(B, wg, { n: 320, r: 0.05, pal: 'red', name: "PWM出力" });
    const ag = asm('avg', root, { title: "平均電圧", sub: "デューティ比 × 5 V" });
    const av = rod(ag, { r: 0.06, pal: 'blue', name: "平均" });
    labels.push(...B.tickLabels({ xName: "t (ms)", yName: 'V' }), live(() => B.P(8, P.v * M.dutyAt(M.U(now, 'micro'))).add(V(1.1, 0, 0)), () => `平均 ${M.f(P.v * M.dutyAt(M.U(now, 'micro')), 2)} V`, "vec blue"),
      live(() => B.P(4, 6).add(V(0, 0.35, 0)), () => `デューティ比 ${M.r0(100 * M.dutyAt(M.U(now, 'micro')))}%`, "vec red"));
    ups.push(s => {
      const d = M.dutyAt(M.U(s, 'micro'));
      wave.set(t => ((t / P.period) % 1 < d ? P.v : 0), 0, 8); setRod(av, B.P(0, P.v * d, 0.1), B.P(8, P.v * d, 0.1)); fade(glow, 0.9 * d);
    });
  }

  // ---------- B3.4 actuators: an LED with its series resistor, and a servo turning to its pulse width ----------
  {
    const x0 = ST.actuators, Le = M.LED, xb = x0 - 8, yt = 6.4, yb = 0.6;
    const cg = asm('ledckt', root, { title: "LED回路", sub: `${Le.vs} V、${Le.e12} Ω の抵抗、赤色 LED（${Le.vf} V）` });
    cellAt(cg, V(xb, 4.5, 0), "電池"); cellAt(cg, V(xb, 2.3, 0), "電池");
    wire(cg, [V(xb, 5.6, 0), V(xb, yt, 0), V(xb + 4, yt, 0)]); wire(cg, [V(xb, 1.3, 0), V(xb, yb, 0), V(xb + 4, yb, 0), V(xb + 4, 2.4, 0)]);
    const rg = asm('rseries', root, { title: "直列抵抗", sub: `${Le.vs - Le.vf} V を落とすので、LED にはおよそ ${M.f(Le.i2, 1)} mA が流れる` });
    resistor(rg, V(xb + 4, yt, 0), V(xb + 4, 3.6, 0), "直列抵抗");
    const lg = asm('red_led', root, { title: "LED", sub: `両端にはおよそ ${Le.vf} V、流れる電流は ${M.f(Le.i2, 1)} mA` });
    const glow = led(lg, V(xb + 4, 2.7, 0.2), 'LED'); glow.userData.home = null;
    const sg = asm('servo', root, { title: "サーボ", sub: `パルス幅で決まる角度まで回ります。0° なら ${M.SERVO.min} ms、${M.SERVO.deg}° なら ${M.SERVO.max} ms` });
    const xs = x0 + 4, ysv = 2.2;
    slab(sg, 3.4, 2.2, 1.8, [xs, ysv, 0], { pal: 'dark', tone: 'mid', name: "サーボ本体" });
    part(sg, cyl(0.4, 0.4, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "出力軸", pos: [xs + 0.8, ysv + 0.6, 1.05] });
    const arm = new THREE.Group(); arm.position.set(xs + 0.8, ysv + 0.6, 1.3); sg.add(arm);
    part(arm, box(2.6, 0.4, 0.15, 0.08), { pal: 'red', tone: 'hi', name: "サーボアーム", pos: [1.1, 0, 0] });
    arm.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const dial = asm('dial', root, { title: "角", sub: "0° から 180°" });
    part(dial, new THREE.TorusGeometry(3, 0.04, 6, 64, Math.PI), { pal: 'dark', tone: 'lo', name: "はかり", pos: [xs + 0.8, ysv + 0.6, 1.2] });
    labels.push(mark(`${Le.vs} V`, () => V(xb - 1.4, 3.4, 0), 'mark'), mark(`${Le.e12} Ω`, () => V(xb + 5.3, 5, 0), 'mark'), live(() => V(xb + 5.8, 2.6, 0), () => `${M.f(Le.i2, 1)} mA`, "vec blue"),
      live(() => V(xs, -0.2, 1.2), () => { const ms = M.pulseAt(M.U(now, 'actuators')); return `${M.f(ms, 2)} ms → ${M.r0(M.servoDeg(ms))}°`; }, "vec red"), mark('0°', () => V(xs + 4.2, ysv + 0.6, 1.2), 'tick'), mark('180°', () => V(xs - 2.7, ysv + 0.6, 1.2), 'tick'));
    ups.push(s => { const ms = M.pulseAt(M.U(s, 'actuators')); arm.rotation.z = M.servoDeg(ms) * Math.PI / 180; fade(glow, 0.85); });
  }

  // ---------- B3.4 power: cells added in series, the pack's voltage stacking up ----------
  {
    const x0 = ST.power, Pk = M.PACK;
    const cg = asm('cells', root, { title: "直列につないだ電池", sub: `${Pk.v} V のアルカリ単三電池 ${Pk.n} 個。電圧が足し合わされる` });
    const cells = Array.from({ length: Pk.n }, (_, i) => { const g = new THREE.Group(); g.position.set(x0 - 6, 1.1 + i * 2.25, 0); cg.add(g); cellAt(g, V(0, 0, 0), `セル ${i + 1}`); g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; });
    const B = graphBoard(root, { at: [x0 - 1.5, 0.2, 0], x: [0.5, 1.5], y: [0, 7], unit: [2.4, 1.15], grid: [0, 1], ticks: [1, 1] });
    const vg = asm('packv', root, { title: "電池パックの電圧", sub: `${Pk.n} × ${Pk.v} = ${Pk.V} V。容量は ${Pk.mah} mAh のまま` });
    const vb = bars(B, vg, 1, { pal: 'blue', opacity: 0.95, depth: 0.1, name: "電圧" });
    const B2 = graphBoard(root, { at: [x0 + 4.2, 0.2, 0], x: [0, 24], y: [0, 2500], unit: [0.3, 0.0028], grid: [4, 500], ticks: [8, 500] });
    const dg = asm('drain', root, { title: "残りの電荷", sub: `${Pk.mah} mAh は ${Pk.i} mA で ${Pk.hours} 時間もつ` });
    const dc = liveCurve(B2, dg, { r: 0.05, pal: 'red', name: "残りの電荷" });
    labels.push(...B.tickLabels({ xName: '', yName: 'V', xTicks: false }), ...B2.tickLabels({ xName: 'hours', yName: "残り mAh" }),
      live(() => B.P(1, Pk.v * M.cellsAt(M.U(now, 'power'))).add(V(0, 0.4, 0.2)), () => `${M.f(Pk.v * M.cellsAt(M.U(now, 'power')), 1)} V`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'power'), n = M.cellsAt(u);
      cells.forEach((g, i) => { g.visible = i < n; });
      vb.set([[0.7, 1.3, Pk.v * n]]);
      const h = Pk.hours * smooth(0.05, 0.9, u); dc.set(t => Pk.mah - Pk.i * Math.min(t, h), 0, Math.max(h, 0.05));
    });
  }

  // ---------- B3.4 choosing: a greenhouse fan switched by a thermistor, between two temperatures ----------
  {
    const x0 = ST.choose, F = M.FAN;
    const B = graphBoard(root, { at: [x0 - 3, 1 - 25 * 1.1, 0], x: [0, 16], y: [25, 32], unit: [0.75, 1.1], grid: [2, 1], ticks: [4, 1] });
    const tg = asm('temp', root, { title: "温室の温度", sub: "分圧器の中のサーミスタで測り、マイクロコントローラの ADC で読み取る" });
    const tc = liveCurve(B, tg, { n: 240, r: 0.05, pal: 'ink', name: "温度" }), td = home(dot(tg, { r: 0.16, pal: 'ink', name: "現在" }));
    const og = asm('ontemp', root, { title: `ファンは ${F.on} °C でオン`, sub: `サーミスタ ${M.f(F.r, 2)} kΩ、V = ${M.f(F.v, 2)} V、ADC の読み ${F.adc}` });
    setRod(rod(og, { r: 0.04, pal: 'red', name: `${F.on} °C` }), B.P(0, F.on, 0.08), B.P(16, F.on, 0.08));
    const fg = asm('offtemp', root, { title: `ファンは ${F.off} °C でオフ`, sub: `ADC の読み ${F.adcOff}。この差が、ファンのパタパタした入り切りを防ぐ` });
    setRod(rod(fg, { r: 0.04, pal: 'blue', name: `${F.off} °C` }), B.P(0, F.off, 0.08), B.P(16, F.off, 0.08));
    const ng = asm('fan', root, { title: "扇風機", sub: "出力。MOSFET またはリレーで入り切りされる" });
    slab(ng, 3.6, 3.6, 0.6, [x0 - 7.5, 5, -0.3], { pal: 'dark', tone: 'mid', name: "ファンのハウジング" });
    const rotor = new THREE.Group(); rotor.position.set(x0 - 7.5, 5, 0.2); ng.add(rotor);
    for (let i = 0; i < 4; i++) part(rotor, box(1.5, 0.5, 0.08, 0.1), { pal: 'paper', tone: 'mid', name: "ファンの羽根", pos: [0.8 * Math.cos(i * TAU / 4), 0.8 * Math.sin(i * TAU / 4), 0], rot: [0.3, 0, i * TAU / 4] });
    rotor.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const sg = asm('bead', root, { title: "サーミスタ", sub: `NTC: 25 °C で ${M.NTC.r25} kΩ、温まると下がる` });
    part(sg, new THREE.SphereGeometry(0.3, 20, 12), { pal: 'red', tone: 'hi', name: "サーミスタ", pos: [x0 - 7.5, 1.6, 0] });
    wire(sg, [V(x0 - 7.7, 1.6, 0), V(x0 - 7.7, 0.4, 0)], "サーミスタのリード線"); wire(sg, [V(x0 - 7.3, 1.6, 0), V(x0 - 7.3, 0.4, 0)], "サーミスタのリード線");
    labels.push(...B.tickLabels({ xName: "t (min)", yName: '°C' }), mark(`オン ${F.on} °C`, () => B.P(16, F.on).add(V(1.2, 0, 0)), "vec red"), mark(`オフ ${F.off} °C`, () => B.P(16, F.off).add(V(1.2, 0, 0)), "vec blue"),
      live(() => V(x0 - 7.5, 7.4, 0), () => (M.fanOn(M.U(now, 'choose')) ? "ファン作動中" : "ファン停止中"), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'choose'), t = 16 * u;
      tc.set(x => M.tempAt(x / 16), 0, Math.max(t, 0.05)); td.position.copy(B.P(t, M.tempAt(u), 0.1));
      // the rotor turns a whole number of times while the fan is on, so it closes on the loop
      const p = (u * 2) % 1; rotor.rotation.z = -TAU * 3 * smooth(0.6, 1, p);
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
