// The figure: one studio bench per process, spread along +x, the camera flying between them page by page. Every form
// is an invented, generic paper solid on a plinth or a slab. Colour code: red is what the page is about (the clay
// added, the stone removed, the cast, what does the joining, the armature, the coils, the glazed pot, the weft, the
// wire binding an assemblage, the printed layers, the found beam, the idea); blue the second thing (the mold, the
// kiln, the warp, the print nozzle, the process).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, liveTube, TONE, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x; the four process families sit close, so the opener sees them side by side
export const ST = { add: 0, carve: 10, cast: 24, joints: 41, armature: 70, coil: 98, fire: 126, fiber: 154, found: 182, print: 212, attr: 240, synth: 270 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1903;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = x => Math.min(Math.max(x, 0), 1);

// many copies of one small solid (lumps, cubes, slices): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6, mat } = {}) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a part that update() moves itself
const mover = (parent, geo, pal, name, opts = {}) => { const m = part(parent, geo, { pal, name, ...opts }); m.userData.home = null; return m; };
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a closed solid of revolution from an outline [[r, y], …] (bottom on the axis to top on the axis, or out and back)
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.001), y)), seg);
// a pot's wall: up the outside, over the rim, down the inside, so it reads as a vessel from above
const vessel = (outer, t, seg = 48) => lathe([[0, 0], ...outer, ...outer.slice().reverse().map(([r, y]) => [r - t, Math.max(y, t)]), [0, t]], seg);
const plinth = (parent, X, w, h, d, name = "底座") => slab(parent, w, h, d, [X, -h / 2, 0], { pal: 'base', tone: 'lo', name });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const fam = k => M.FAMILIES.find(f => f.key === k);
  const famLabel = (k, at) => labels.push(mark(`${fam(k).name}: ${fam(k).verb}`, at, 'board'));

  // ---------- additive: lumps of clay pressed on one at a time ----------
  {
    const X = ST.add;
    plinth(asm('addbase', root, { title: "塑形台", sub: "可以在上面塑造的轉台" }), X, 3.6, 0.6, 3.0, "塑形台");
    const lm = asm('lumps', root, { title: "塑造", sub: `加法：${M.ADD.n} 塊黏土，一次壓上一塊` });
    const S = swarm(lm, new THREE.SphereGeometry(1, 20, 14), M.ADD.n, { pal: 'red', tone: 'mid', name: "一塊黏土", o: [X, 1.2, 0] });
    // four rings, wide at the foot, narrowing to the top: the mound a modeler builds up
    const RING = [[9, 1.25, 0.5], [8, 0.95, 0.47], [6, 0.62, 0.44], [3, 0.28, 0.42]], spots = [];
    RING.forEach(([n, R, s], l) => { for (let i = 0; i < n; i++) { const a = TAU * i / n + l * 0.45; spots.push([X + R * Math.cos(a), 0.36 + 0.58 * l, R * Math.sin(a) * 0.9, s]); } });
    famLabel('add', () => V(X, 4.3, 0));
    ups.push(s => {
      const u = M.U(s, 'add');
      // the foot ring is always down, so any moment shows a form being built up
      const p = M.ADD.base + smooth(0.04, 0.8, u) * (M.ADD.n - M.ADD.base + 0.999), out = M.addOut(u);
      S.begin();
      spots.forEach(([x, y, z, sc], k) => {
        const g = k < M.ADD.base ? 1 : u > 0.95 ? 0 : clamp01(p - k), o = k < M.ADD.base ? 1 : out;
        // it falls into place, then is pressed a little flatter
        if (g > 0) S.put(x, y + 1.4 * (1 - smooth(0, 0.7, g)), z, sc * o, Q0, sc * o * (1 - 0.25 * smooth(0.7, 1, g)));
      });
      S.end();
    });
  }

  // ---------- subtractive: a block of 288 cubes; the carver takes away everything that is not the form ----------
  {
    const X = ST.carve, cs = 0.4;
    plinth(asm('carvebase', root, { title: "雕刻工作檯", sub: "塊體放置的地方" }), X, 3.6, 0.6, 3.0, "雕刻工作檯");
    const geo = new THREE.BoxGeometry(cs * 0.94, cs * 0.94, cs * 0.94);
    const fm = asm('form', root, { title: "表單", sub: `雕刻者保留的 ${M.KEPT} 個方塊` });
    const kept = swarm(fm, geo, M.KEPT, { pal: 'paper', tone: 'mid', name: "雕出的形體", o: [X, 1.6, 0] });
    const bl = asm('block', root, { title: "方塊", sub: `雕刻前的 ${M.BLOCK_N} 個石塊方塊` });
    const rest = swarm(bl, geo, M.REMOVED, { pal: 'base', tone: 'lo', name: "仍待去除的石材", o: [X, 1.6, 0] });
    const ch = asm('chips', root, { title: "被去除的材料", sub: `減法：${M.BLOCK_N} 個方塊中的 ${M.REMOVED} 個，${M.pc(M.REMOVED_SHARE)}` });
    const chips = swarm(ch, geo, M.REMOVED, { pal: 'red', tone: 'mid', name: "被去除的一片碎屑", o: [X, 1.6, 0] });
    const at = c => [X + c.x * cs, c.y * cs, c.z * cs];
    kept.begin(); M.CELLS.filter(c => c.keep).forEach(c => kept.put(...at(c))); kept.end();
    famLabel('carve', () => V(X, 4.3, 0));
    ups.push(s => {
      const u = M.U(s, 'carve');
      const p = M.carveP(u) * M.REMOVED, back = M.carveBack(u);
      rest.begin(); chips.begin();
      M.CELLS.forEach(c => {
        if (c.keep) return;
        const [x, y, z] = at(c);
        if (u >= 0.88) { rest.put(x, y, z, back); return; }
        const g = clamp01((p - c.rank) / 8);
        if (g <= 0) rest.put(x, y, z);
        else if (g < 1) { const r = Math.hypot(c.x, c.z) || 1; chips.put(x + c.x / r * 1.1 * g, lerp(y, 0.12, g * g), z + c.z / r * 1.1 * g, 1 - g); }
      });
      rest.end(); chips.end();
    });
  }

  // ---------- casting: a positive, a two-part mold around it, a pour, a cast ----------
  {
    const X = ST.cast;
    slab(asm('castbase', root, { title: "翻模桌", sub: "模具站立的地方" }), 9.8, 0.5, 4.4, [X - 1.6, -0.25, 0.4], { pal: 'base', tone: 'lo', name: "翻模桌" });
    const FORM = [[0, 0], [0.9, 0], [0.95, 0.15], [0.7, 0.8], [0.52, 1.5], [0.8, 2.2], [0.62, 2.8], [0.3, 3.1], [0, 3.2]];
    const geo = lathe(FORM);
    const ps = asm('positive', root, { title: "陽模", sub: "原始的形體，用黏土塑造" });
    const orig = mover(ps, geo, 'paper', "陽模（原件）");
    const md = asm('mold', root, { title: "模具", sub: "兩片：陰模，形體形狀的空腔" });
    const halves = [-1, 1].map(sd => mover(md, box(1.6, 3.6, 2.4, 0.04), 'blue', sd < 0 ? "模具，左半" : "模具，右半", { mat: shadeMat('blue', { opacity: 0.28 }) }));
    const ca = asm('cast', root, { title: "鑄件", sub: "再一次的陽模，用新的材料" });
    const cast = mover(ca, geo, 'red', "鑄件");
    const pour = rod(ca, { r: 0.06, pal: 'red', name: "澆注" });
    famLabel('cast', () => V(X - 1.6, 5.8, 0));
    let u = 0;
    labels.push(live(() => cast.visible && u > 0.7 ? cast.position.clone().add(V(-1.3, 1.6, 0)) : null, () => 'cast', "vec red"),
      mark('mold', () => V(X + 2.9, 0.7, 1.7), "vec blue"));
    ups.push(s => {
      u = M.U(s, 'cast');
      const p = M.castU(u), gap = 1.7 * (1 - p.close);
      halves.forEach((h, i) => h.position.set(X + (i ? 1 : -1) * (0.8 + gap), 1.8, 0));
      // the positive lifts out and stands aside, so it can be compared with the cast
      orig.visible = p.orig > 0.01; orig.scale.setScalar(Math.max(p.orig, 0.01)); orig.position.set(X - 5 * p.lift, 4 * Math.sin(Math.PI * p.lift), 0.4 * p.lift);
      cast.visible = p.pour > 0.01 && p.out < 0.99;
      cast.scale.set(1 - p.out, Math.max(p.pour, 0.01) * (1 - p.out), 1 - p.out); cast.position.set(X, 0, 2.2 * p.slide);
      pour.visible = u > 0.5 && u < 0.62; if (pour.visible) setRod(pour, V(X, 4.4, 0), V(X, 3.2 * p.pour + 0.05, 0));
    });
  }

  // ---------- construction: six joints, each closing and opening ----------
  {
    const X = ST.joints;
    slab(asm('jointbase', root, { title: "工作檯", sub: "六種接合，並排" }), 10.6, 0.3, 6.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "工作台" });
    const C = M.JOINTS.map((j, i) => ({ j, x: X + ((i % 3) - 1) * 3.4, z: i < 3 ? -1.6 : 1.6, g: asm(j.key, root, { title: `${j.name}接合`, sub: j.holds }) }));
    const B = Object.fromEntries(C.map(c => [c.j.key, c]));
    famLabel('joints', () => V(X, 3.4, -1.6));
    labels.push(...C.map(c => mark(c.j.name.toLowerCase(), () => V(c.x, -0.55, c.z + 1.25), 'tick')));
    const sl = B.slot, tb = B.tab, lp = B.lap, pn = B.pin, gl = B.glue, wd = B.weld;
    // slot: two slit plates; the red one drops into the other and they interlock
    slab(sl.g, 1.8, 1.0, 0.1, [sl.x, 0.5, sl.z], { name: "有切縫的板" });
    const slotB = mover(sl.g, box(0.1, 1.0, 1.8, 0.03), 'red', "有切縫的板（互鎖）");
    // tab: a tongue goes through a slit in the upright plate, then folds flat
    slab(tb.g, 0.1, 1.0, 1.4, [tb.x + 0.5, 0.5, tb.z], { name: "有切縫的板" });
    const tabB = mover(tb.g, box(1.3, 1.0, 0.1, 0.03), 'paper', "有舌片的板");
    const tabRoot = mover(tb.g, box(0.15, 0.3, 0.1, 0.02), 'red', "舌片");
    const pivot = new THREE.Group(); tb.g.add(pivot);
    part(pivot, box(0.3, 0.3, 0.1, 0.02), { pal: 'red', name: "摺起的舌片", pos: [0.15, 0, 0] }).userData.home = null;
    // lap: one board slides over the other; two pins fix the overlap
    slab(lp.g, 1.6, 0.18, 0.7, [lp.x - 0.4, 0.09, lp.z], { name: "下層板" });
    const lapB = mover(lp.g, box(1.6, 0.18, 0.7, 0.03), 'paper', "上層板");
    const lapPins = [-0.2, 0.2].map(() => mover(lp.g, cyl(0.06, 0.5, 12), 'red', "穿過重疊處的銷釘"));
    // pin: a dowel drops through two crossed bars, and the upper bar can swing on it
    slab(pn.g, 1.5, 0.18, 0.5, [pn.x - 0.6, 0.09, pn.z], { name: "下方桿件" });
    const arm = new THREE.Group(); pn.g.add(arm); arm.position.set(pn.x, 0.27, pn.z);
    part(arm, box(1.5, 0.18, 0.5, 0.03), { name: "上方桿件", pos: [0.6, 0, 0] }).userData.home = null;
    const dowel = mover(pn.g, cyl(0.1, 0.7, 16), 'red', "木釘");
    // glue: two blocks press together over a red layer of adhesive
    const glueA = mover(gl.g, box(0.8, 0.8, 0.8, 0.04), 'paper', "木塊");
    const glueL = mover(gl.g, box(0.06, 0.74, 0.74, 0.01), 'red', "黏著劑");
    const glueB = mover(gl.g, box(0.8, 0.8, 0.8, 0.04), 'paper', "木塊");
    // weld: two steel rods meet; a bead of melted metal fuses the seam
    const rodGeo = cyl(0.18, 1.4, 20).rotateZ(Math.PI / 2);
    const weldA = mover(wd.g, rodGeo, 'dark', "鋼棍"), weldB = mover(wd.g, rodGeo, 'dark', "鋼棍");
    const bead = mover(wd.g, new THREE.SphereGeometry(0.25, 20, 14), 'red', "焊道");
    ups.push(s => {
      const u = M.U(s, 'joints'), w = M.jointW(u), a = 1 - w;
      slotB.position.set(sl.x, 0.5 + 1.5 * a, sl.z);
      const bx = tb.x + 0.45 - 1.0 * a, fold = smooth(0.42, 0.54, u) * (1 - smooth(0.76, 0.84, u));
      tabB.position.set(bx - 0.65, 0.5, tb.z); tabRoot.position.set(bx + 0.075, 0.5, tb.z);
      pivot.position.set(bx + 0.15, 0.5, tb.z); pivot.rotation.y = -Math.PI / 2 * fold;
      lapB.position.set(lp.x + 0.4 + 1.3 * a, 0.27, lp.z);
      const pins = smooth(0.44, 0.52, u) * (1 - smooth(0.78, 0.84, u));
      lapPins.forEach((m, i) => { m.visible = pins > 0.01; m.position.set(lp.x + (i ? 0.2 : -0.2), 0.25 + 0.9 * (1 - pins), lp.z); });
      dowel.position.set(pn.x, 0.2 + 1.5 * a, pn.z);
      arm.rotation.y = 0.7 * smooth(0.5, 0.62, u) * (1 - smooth(0.7, 0.82, u)) - 0.6;
      glueA.position.set(gl.x - 0.44 - 0.6 * a, 0.4, gl.z); glueL.position.set(gl.x - 0.01 - 0.6 * a, 0.4, gl.z); glueB.position.set(gl.x + 0.44 + 0.6 * a, 0.4, gl.z);
      weldA.position.set(wd.x - 0.72 - 0.5 * a, 0.2, wd.z); weldB.position.set(wd.x + 0.72 + 0.5 * a, 0.2, wd.z);
      const b = smooth(0.42, 0.56, u) * (1 - smooth(0.8, 0.84, u)); bead.visible = b > 0.01; bead.scale.set(b * 0.6, b, b); bead.position.set(wd.x, 0.2, wd.z);
    });
  }

  // ---------- armature: a wire skeleton drawn up from a post, then clay pressed over it ----------
  {
    const X = ST.armature;
    plinth(asm('armbase', root, { title: "底面", sub: "骨架用螺絲固定其上的板" }), X, 3.6, 0.5, 3.0, "底板");
    const ar = asm('armature', root, { title: "骨架", sub: "撐住黏土的鐵絲支撐" });
    const pt = (x, y, z) => V(X + x, y, z);
    const P = { a: pt(0, 0, 0), b: pt(0, 1.2, 0), c: pt(0.15, 2.4, 0.1), d: pt(-0.1, 3.5, 0), e: pt(1.0, 3.0, 0.3), f: pt(1.6, 3.8, 0.2), g: pt(0.05, 1.8, 0), h: pt(-0.9, 2.5, -0.2), i: pt(-1.5, 2.2, -0.4) };
    const SEG = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['c', 'e'], ['e', 'f'], ['g', 'h'], ['h', 'i']].map(([p, q]) => ({ A: P[p], B: P[q], m: rod(ar, { r: 0.05, pal: 'red', name: "骨架線" }) }));
    const cl = asm('clay', root, { title: "黏土", sub: "堆在骨架上的量體（畫成透明）" });
    const lumps = swarm(cl, new THREE.SphereGeometry(1, 16, 12), M.ARM.lumps, { tone: 'lo', name: "克雷", o: [X, 2, 0], mat: shadeMat('paper', { opacity: 0.5 }) });
    const spots = Array.from({ length: M.ARM.lumps }, () => {
      const sg = SEG[Math.floor(rand() * SEG.length)], t = rand(), a = rand() * TAU, r = 0.12 + 0.2 * rand();
      const p = V().lerpVectors(sg.A, sg.B, t);
      return [p.x + r * Math.cos(a), Math.max(p.y + 0.15 * (rand() - 0.5), 0.2), p.z + r * Math.sin(a), 0.24 + 0.12 * rand()];
    }).sort((a, b) => a[1] - b[1]);
    let u = 0;
    labels.push(live(() => V(X, 4.8, 0), () => M.armStep(u), 'board'), mark('armature', () => P.f.clone().add(V(0.5, 0.3, 0)), "vec red"));
    ups.push(s => {
      u = M.U(s, 'armature');
      const p = M.armU(u), t = p.wire * (1 - p.out) * SEG.length;
      SEG.forEach((sg, i) => { const g = clamp01(t - i); sg.m.visible = g > 0.01; if (g > 0.01) setRod(sg.m, sg.A, T1.lerpVectors(sg.A, sg.B, g)); });
      const n = p.clay * M.ARM.lumps, o = 1 - p.out;
      lumps.begin(); spots.forEach(([x, y, z, sc], k) => { const g = clamp01(n - k); if (g > 0) lumps.put(x, y, z, sc * smooth(0, 1, g) * o); }); lumps.end();
    });
  }

  // ---------- ceramics: a coil pot, built up and smoothed into one wall ----------
  {
    const X = ST.coil, { n, r, t } = M.COIL, yk = k => t + k * 2 * t * 0.95;
    part(asm('bat', root, { title: "手轉台", sub: "在盤條加上去時用手轉動" }), cyl(2.7, 0.3, 64), { pal: 'base', tone: 'lo', name: "手轉台", pos: [X, -0.15, 0] });
    const cg = asm('coils', root, { title: "盤條", sub: `${n} 條黏土繩，疊起並接合` });
    const coilMat = fader('red');
    const coils = r.map((R, k) => { const m = part(cg, new THREE.TorusGeometry(R, t, 12, 64).rotateX(Math.PI / 2), { pal: 'red', name: `第 ${k + 1} 條盤條`, mat: coilMat }); m.userData.home = null; return m; });
    const wl = asm('wall', root, { title: "抹平的壁面", sub: "盤條內外混合在一起" });
    const wall = mover(wl, vessel(r.map((R, k) => [R + t, yk(k)]), 2 * t), 'red', "抹平的壁面", { mat: fader('red', 0) });
    let u = 0;
    labels.push(live(() => V(X, 6.2, 0), () => M.coilSmooth(u) > 0.5 ? "抹平成一道壁面" : `第 ${M.coilCount(u)} 條盤條，共 ${n} 條`, 'board'));
    ups.push(s => {
      u = M.U(s, 'coil');
      const p = smooth(0.04, 0.6, u) * (n + 0.999), sm = M.coilSmooth(u), out = M.coilOut(u);
      coilMat.uniforms.uOpacity.value = 1 - sm;
      coils.forEach((m, k) => { const g = u > 0.95 ? 0 : clamp01(p - k); m.visible = g > 0.01 && sm < 0.99; m.position.set(X, yk(k) + 1.2 * (1 - smooth(0, 0.8, g)), 0); });
      setFade(wall, sm * (1 - out)); wall.position.set(X, 0, 0);
    });
  }

  // ---------- ceramics: one pot from wet clay to the glaze firing, shrinking ----------
  {
    const X = ST.fire;
    slab(asm('shelf', root, { title: "窯內棚板", sub: "壺被燒製的地方" }), 4.2, 0.25, 3.2, [X, -0.125, 0], { pal: 'base', tone: 'lo', name: "窯內棚板" });
    const geo = vessel([[1.1, 0], [1.3, 0.35], [1.55, 1.2], [1.45, 2.1], [1.0, 2.7], [1.1, 3.0]], 0.14);
    const pt = asm('pot', root, { title: "壺", sub: `做的時候高 ${M.POT.h} in；燒成後縮小 ${M.pc(M.SHRINK)}（典型數值）` });
    const PAL = ['dark', 'base', 'paper', 'red'];
    const stages = M.FIRE_STAGES.map((st, i) => mover(pt, geo, PAL[i], st.name, { mat: fader(PAL[i], i ? 0 : 1) }));
    const gh = asm('ghost', root, { title: "剛做好時的尺寸", sub: "濕壺的輪廓，供比較" });
    mover(gh, geo, 'paper', "剛做好時的尺寸", { mat: shadeMat('paper', { opacity: 0.14 }) }).position.set(X, 0, 0);
    const kl = asm('kiln', root, { title: "窯", sub: "素燒，然後釉燒" });
    const kiln = mover(kl, box(4.0, 4.0, 3.0, 0.06), 'blue', "窯", { mat: fader('blue', 0) }); kiln.position.set(X, 2.0, 0);
    let u = 0;
    const st = () => M.FIRE_STAGES[M.fireStage(u)];
    labels.push(live(() => V(X, 4.9, 0), () => st().name, 'board'),
      live(() => V(X, -0.7, 2.0), () => M.fireStage(u) === 0 ? `剛做好時高 ${M.POT.h} in` : M.fireStage(u) === 3 && u > 0.8 ? `燒成後高 ${M.POT_FIRED.toFixed(1)} in` : '', 'tick'));
    ups.push(s => {
      u = M.U(s, 'fire');
      const S = smooth(0.04, 0.84, u) * 4, back = smooth(0.9, 1, u), sc = M.fireScale(u);
      const op = [1 - smooth(0.85, 1.15, S), smooth(0.85, 1.15, S) * (1 - smooth(1.85, 2.15, S)), smooth(1.85, 2.15, S) * (1 - smooth(2.85, 3.15, S)), smooth(2.85, 3.15, S)];
      op[3] *= 1 - back; op[0] = Math.max(op[0], back);
      stages.forEach((m, i) => { setFade(m, op[i]); m.position.set(X, 0, 0); m.scale.setScalar(sc); });
      setFade(kiln, 0.16 * smooth(1.85, 2.1, S) * (1 - smooth(3.6, 3.95, S)));
    });
  }

  // ---------- fiber: weaving, the weft going over and under the warp row by row ----------
  {
    const X = ST.fiber, { warp, rows } = M.WEAVE, sp = 0.5, x0 = X - (warp - 1) * sp / 2, W = (warp - 1) * sp + 0.6, N = 64;
    const lm = asm('loom', root, { title: "框式織機", sub: "把經線拉緊" });
    [0.3, 5.3].forEach(y => slab(lm, W + 0.8, 0.2, 0.3, [X, y, 0], { pal: 'dark', name: "織機橫桿" }));
    [-1, 1].forEach(sd => slab(lm, 0.2, 5.2, 0.3, [X + sd * (W / 2 + 0.3), 2.8, 0], { pal: 'dark', name: "織機側邊" }));
    const wp = asm('warp', root, { title: "經線", sub: `織機上拉緊的 ${warp} 條線` });
    for (let i = 0; i < warp; i++) part(wp, cyl(0.04, 4.8, 10), { pal: 'blue', tone: 'hi', name: "經線", pos: [x0 + i * sp, 2.8, 0] });
    const wf = asm('weft', root, { title: "緯線", sub: "壓過一條經線，挑過下一條" });
    const wMat = fader('red');
    const R = Array.from({ length: rows }, (_, r) => { const g = liveTube(N, 0.07, 8), m = part(wf, g, { pal: 'red', tone: 'hi', name: `緯線，第 ${r + 1} 列`, mat: wMat }); m.userData.home = null; return { g, m, pts: Array.from({ length: N + 1 }, () => V()) }; });
    let u = 0;
    labels.push(mark('warp', () => V(x0 - 0.6, 5.0, 0.3), "vec blue"), mark('weft', () => V(X + W / 2 + 0.9, 0.8, 0), "vec red"),
      live(() => V(X, 6.0, 0), () => `第 ${Math.min(M.rowsNow(u) + 1, rows)} 列，共 ${rows} 列：壓、挑、壓……`, 'board'));
    ups.push(s => {
      u = M.U(s, 'fiber');
      const done = M.rowsNow(u), part_ = M.rowP(u), o = 1 - M.weaveOut(u);
      wMat.uniforms.uOpacity.value = o;
      R.forEach(({ g, m, pts }, r) => {
        const f = r < done ? 1 : r === done ? part_ : 0;
        m.visible = f > 0.01 && o > 0.01 && u <= 0.95; if (!m.visible) return;
        for (let i = 0; i <= N; i++) {
          const t = f * i / N, x = r % 2 ? x0 - 0.3 + W * (1 - t) : x0 - 0.3 + W * t;
          pts[i].set(x, 0.7 + r * 0.42, 0.12 * Math.cos(Math.PI * ((x - x0) / sp + r)));
        }
        g.update(pts);
      });
    });
  }

  // ---------- found objects: scattered on the floor, then assembled on a plinth ----------
  {
    const X = ST.found, TOP = 1.2;
    const fl = asm('foundfloor', root, { title: "工作室的地板", sub: "物品被找到的地方" });
    slab(fl, 11, 0.2, 6, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "地板" });
    slab(asm('foundplinth', root, { title: "底座", sub: "集合藝術被建造的地方" }), 2.6, TOP, 2.0, [X, TOP / 2, 0], { pal: 'base', name: "底座" });
    const ob = asm('objects', root, { title: "現成物", sub: `${M.FOUND.length} 件日常用品，不是作為藝術製作的` });
    const G = {
      crate: box(2.2, 0.18, 0.5, 0.03), can: cyl(0.35, 0.8, 28), ring: new THREE.TorusGeometry(0.4, 0.12, 12, 36), funnel: cyl(0.5, 0.7, 28, 0.08),
      ball: new THREE.SphereGeometry(0.42, 24, 16), plate: cyl(0.6, 0.08, 32), pipe: cyl(0.16, 1.4, 20),
    };
    // [start on the floor], [end in the assemblage], rotation z at the end
    const PATH = {
      crate: [[-4.2, 0.09, 1.6], [0, TOP + 0.09, 0], 0], can: [[-3.0, 0.4, -1.8], [-0.6, TOP + 0.58, 0], 0], plate: [[4.0, 0.04, 1.8], [-0.6, TOP + 1.02, 0], 0],
      ball: [[3.4, 0.42, -1.4], [-0.6, TOP + 1.48, 0], 0], pipe: [[-4.4, 0.16, -0.4], [0.55, TOP + 0.8, 0], 0.9], funnel: [[2.2, 0.35, 2.2], [0.95, TOP + 1.62, 0], Math.PI],
      ring: [[4.6, 0.12, 0.2], [0.15, TOP + 2.05, 0], 0],
    };
    const objs = M.FOUND.map((f, i) => ({ i, p: PATH[f.key], m: mover(ob, G[f.key], 'paper', f.name) }));
    objs.forEach(({ m, p }) => { if (m.geometry === G.ring) m.rotation.x = Math.PI / 2; });
    const bd = asm('binding', root, { title: "綑綁", sub: "纏繞在接合處的鐵絲" });
    const ties = [['can', 'crate'], ['pipe', 'crate'], ['funnel', 'pipe'], ['ring', 'ball']].map(([a, b]) => ({ A: V(...PATH[a][1]).add(V(X, 0, 0.3)), B: V(...PATH[b][1]).add(V(X, 0, 0.3)), m: rod(bd, { r: 0.035, pal: 'red', name: "綁線" }) }));
    let w = 0;
    labels.push(live(() => V(X, 4.4, 0), () => w > 0.9 ? "一件集合藝術" : "現成物", 'board'));
    ups.push(s => {
      w = M.foundW(M.U(s, 'found'));
      objs.forEach(({ i, p, m }) => {
        const g = smooth(i * 0.06, i * 0.06 + 0.55, w), [a, b, rz] = p;
        m.position.set(X + lerp(a[0], b[0], g), lerp(a[1], b[1], g) + 1.8 * Math.sin(Math.PI * g), lerp(a[2], b[2], g));
        m.rotation.z = rz * g;
      });
      const t = smooth(0.92, 1, w);
      ties.forEach(({ A, B, m }) => { m.visible = t > 0.01; if (m.visible) setRod(m, A, T2.lerpVectors(A, B, t)); });
    });
  }

  // ---------- digital fabrication: a print rising layer by layer under the nozzle ----------
  {
    const X = ST.print, n = M.PRINT.drawn, th = 0.1, N = 48;
    slab(asm('bed', root, { title: "列印平台", sub: "第一層黏在它上面" }), 4.2, 0.2, 3.4, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "列印平台" });
    const rad = k => 0.9 + 0.35 * Math.sin(Math.PI * k / n * 1.6) + 0.2 * k / n;
    const ly = asm('layers', root, { title: "層", sub: `${M.LAYERS} 層，每層 ${M.PRINT.layer} mm，共 ${M.PRINT.h} mm；每片畫出的切片代表 ${M.PER_DRAWN}` });
    const sl = swarm(ly, new THREE.CylinderGeometry(1, 1, th * 0.9, 48), n, { pal: 'red', tone: 'lo', name: "一層列印層", o: [X, 1.5, 0] });
    const tg = liveTube(N, 0.05, 6), track = part(ly, tg, { pal: 'red', tone: 'hi', name: "正在列印的層" }); track.userData.home = null;
    const tp = Array.from({ length: N + 1 }, () => V());
    const nz = asm('nozzle', root, { title: "噴嘴", sub: "沿著每一層的路徑鋪上熔化的塑膠" });
    const nozzle = mover(nz, new THREE.ConeGeometry(0.22, 0.5, 24).rotateX(Math.PI), 'blue', "列印噴嘴");
    let u = 0;
    labels.push(live(() => V(X, 4.6, 0), () => `第 ${M.printLayer(u)} 層，共 ${M.LAYERS} 層`, 'board'));
    ups.push(s => {
      u = M.U(s, 'print');
      const P = M.printP(u) * n, k = Math.min(Math.floor(P), n - 1), f = P >= n ? 1 : P - k, out = M.printOut(u), o = 1 - out;
      // the first slices stay on the bed all loop; the rest shrink away at the end, ready to print again
      sl.begin(); for (let i = 0; i < Math.min(Math.floor(P), n); i++) { const b = i < M.PRINT.base; sl.put(X, (i + 0.5) * th, 0, rad(i) * (b ? 1 : o), Q0, b ? 1 : o); } sl.end();
      const y = (k + 0.5) * th, r = rad(k), live_ = P < n && f > 0.01 && out < 0.01;
      track.visible = live_;
      if (live_) { for (let i = 0; i <= N; i++) { const a = TAU * f * i / N; tp[i].set(X + r * Math.cos(a), y, r * Math.sin(a)); } tg.update(tp); }
      const a = TAU * f; nozzle.visible = out < 0.5;
      nozzle.position.set(X + (P < n ? r * Math.cos(a) : 0), (P < n ? y : n * th) + 0.3 + 0.8 * out, P < n ? r * Math.sin(a) : 0);
    });
  }

  // ---------- 1.F.1 inherent and interpreted: one beam, a stack of timber, then a plinth ----------
  {
    const X = ST.attr;
    const fl = asm('attrfloor', root, { title: "地面", sub: "先是木材場，再是畫廊" });
    slab(fl, 11, 0.2, 5, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "地板" });
    const pl = asm('pile', root, { title: "一堆木材", sub: "同樣的梁，被讀成建築材料" });
    for (let l = 0; l < 3; l++) for (let i = 0; i < 3; i++) slab(pl, l % 2 ? 0.5 : 2.2, 0.4, l % 2 ? 2.2 : 0.5, [X - 3.2 + (l % 2 ? (i - 1) * 0.75 : 0), 0.2 + 0.4 * l, l % 2 ? 0 : (i - 1) * 0.75], { name: "木材" });
    const ap = asm('attrplinth', root, { title: "底座", sub: "一個說「看看這個」的脈絡" });
    slab(ap, 1.6, 2.4, 1.6, [X + 3, 1.2, 0], { pal: 'base', name: "底座" });
    slab(ap, 0.5, 0.3, 0.03, [X + 3, 1.7, 0.82], { name: "標籤卡" });
    const bm = asm('beam', root, { title: "橫樑", sub: "它的本質屬性不論去到哪裡都跟著它" });
    const beam = mover(bm, box(2.0, 0.45, 0.55, 0.04), 'red', "橫樑");
    const A = V(X - 3.2, 1.425, 0), B = V(X + 3, 2.625, 0);
    let w = 0;
    labels.push(live(() => beam.position.clone().add(V(0, 0.65, 0)), () => M.INHERENT.join(' · '), "vec red"),
      live(() => V(w > 0.5 ? X + 3 : X - 3.2, 4.1, 0), () => `被讀成${w > 0.5 ? "一件雕塑" : 'lumber'}`, "vec blue"),
      live(() => V(X, -0.7, 2.0), () => M.attrPlace(u), 'tick'));
    let u = 0;
    ups.push(s => {
      u = M.U(s, 'attr'); w = M.attrW(u);
      beam.position.lerpVectors(A, B, w); beam.position.y += 2.2 * Math.sin(Math.PI * w);
      beam.rotation.y = 0.5 * w;
    });
  }

  // ---------- 2.C.1 unrelated, related, synthesized ----------
  {
    const X = ST.synth;
    slab(asm('synthbase', root, { title: "底面", sub: "一件作品" }), 7.4, 0.4, 3.0, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "鹼基" });
    const mt = asm('material', root, { title: "材料", sub: "用什麼做成" });
    const cube = mover(mt, box(1.1, 1.1, 1.1, 0.05), 'paper', "材料");
    const pr = asm('process', root, { title: "過程", sub: "如何製作" });
    const post = mover(pr, cyl(0.38, 1.9, 32), 'blue', "過程");
    const id = asm('idea', root, { title: "想法", sub: "關於什麼" });
    const ball = mover(id, new THREE.SphereGeometry(0.55, 32, 20), 'red', "想法");
    const lk = asm('links', root, { title: "關係", sub: "三者之間看得見的連結" });
    const links = [0, 1, 2].map(() => rod(lk, { r: 0.04, pal: 'ink', name: "一個連結" }));
    const C0 = [V(X - 2.6, 0.55, 0), V(X, 0.95, 0), V(X + 2.6, 0.55, 0)], C1 = [V(X, 0.55, 0), V(X, 0.95, 0), V(X, 2.35, 0)];
    let u = 0;
    labels.push(live(() => V(X, 4.0, 0), () => M.SYN[M.synStage(u)].name, 'board'),
      live(() => M.synU(u).merge < 0.3 ? V(X - 2.6, -0.6, 1.6) : null, () => 'material', 'tick'),
      live(() => M.synU(u).merge < 0.3 ? V(X, -0.6, 1.6) : null, () => 'process', 'tick'),
      live(() => M.synU(u).merge < 0.3 ? V(X + 2.6, -0.6, 1.6) : null, () => 'idea', 'tick'));
    ups.push(s => {
      u = M.U(s, 'synth');
      const p = M.synU(u), g = p.merge, at = i => T1.lerpVectors(C0[i], C1[i], g).clone();
      cube.position.copy(at(0)); post.position.copy(at(1)); ball.position.copy(at(2)); ball.scale.setScalar(1 - 0.2 * g);
      const L = p.link * (1 - g);
      [[0, 1], [1, 2], [0, 2]].forEach(([a, b], i) => { const A = at(a), B = at(b); links[i].visible = L > 0.02; if (links[i].visible) setRod(links[i], A, T2.lerpVectors(A, B, L)); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
