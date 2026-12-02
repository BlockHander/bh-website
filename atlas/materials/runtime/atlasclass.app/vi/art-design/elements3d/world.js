// The figure: a sculpture studio, one scene per element, spread along +x, the camera flying between them page by page.
// Every work is a generic, invented paper form on a plinth or a floor slab; nothing reproduces a real artwork.
// Colour code: red is the element the page is about (the form in the round, the wire, the fold, the volume, the solid
// mass, the void, the layer being placed, the actual texture and its stylus, the red cube, the inner form, the vane,
// the element now shown); blue the second thing (the viewer, the implied line, the slotted plane, the frame, the light,
// the ice). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { round: 0, line: 30, plane: 60, form: 90, mass: 120, space: 150, layer: 180, texture: 210, value: 240, opacity: 270, time: 300, sampler: 330 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: mat || (opacity < 1 ? shadeMat(pal, { opacity }) : undefined) });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => {
  m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3 && z1 - z0 > 1e-3;
  m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
// a person as a pawn (body and head), in a group moved as one
function pawn(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.2 * s, 1.1 * s, 18, 0.34 * s), { pal, tone: 'mid', name, pos: [0, 0.55 * s, 0] });
  part(g, new THREE.SphereGeometry(0.28 * s, 18, 12), { pal, tone: 'mid', name, pos: [0, 1.4 * s, 0] });
  return g;
}
// the twelve edges of a box [x0,x1]×[y0,y1]×[z0,z1] as rods
function frameRods(parent, [x0, x1], [y0, y1], [z0, z1], { r = 0.04, pal = 'ink', name }) {
  const c = [];
  for (const y of [y0, y1]) for (const z of [z0, z1]) c.push([V(x0, y, z), V(x1, y, z)]);
  for (const x of [x0, x1]) for (const z of [z0, z1]) c.push([V(x, y0, z), V(x, y1, z)]);
  for (const x of [x0, x1]) for (const y of [y0, y1]) c.push([V(x, y, z0), V(x, y, z1)]);
  return c.map(([a, b]) => { const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, a, b); return m; });
}
// a sample along a polyline of precomputed points, t in 0..1
const along = (P, t, out) => { const f = Math.min(Math.max(t, 0), 1) * (P.length - 1), i = Math.min(Math.floor(f), P.length - 2); return out.lerpVectors(P[i], P[i + 1], f - i); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a relief seen from the front; a form in the round, walked all the way round ----------
  {
    const X = ST.round, FX = X + 4.5;
    const gal = asm('gallery', root, { title: "Sàn", sub: "nơi người xem đứng và đi" });
    slab(gal, 20, 0.3, 11, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Sàn" });
    const rl = asm('relief', root, { title: "Một phù điêu", sub: "các khối nổi lên từ một mặt phẳng nền" });
    slab(rl, 7, 5, 0.4, [X - 5, 2.5, -3.4], { name: "Mặt phẳng nền", ex: [0, 0, -0.8] });
    part(rl, new THREE.CylinderGeometry(0.8, 0.8, 3.2, 40, 1, false, -Math.PI / 2, Math.PI), { name: "Phù điêu cao: một khối nhô nửa ra khỏi mặt phẳng", pos: [X - 6.8, 2.4, -3.2], ex: [0, 0, 1] });
    part(rl, new THREE.SphereGeometry(0.75, 32, 16, -Math.PI / 2, Math.PI), { name: "Phù điêu cao: một nửa quả cầu", pos: [X - 4.6, 3.6, -3.2], ex: [0, 0, 1] });
    slab(rl, 1.8, 0.9, 0.16, [X - 3.6, 1.4, -3.12], { name: "Phù điêu thấp: một hình chỉ nổi lên rất ít", ex: [0, 0, 0.7] });
    slab(rl, 0.9, 1.6, 0.16, [X - 4.7, 1.6, -3.12], { name: "Phù điêu thấp: một hình chỉ nổi lên rất ít", ex: [0, 0, 0.7] });
    const ir = asm('inround', root, { title: "Một khối tượng tròn", sub: "đứng tự do: có mặt sau, hai bên và mặt trên" });
    slab(ir, 2.4, 2.6, 2.4, [FX, 1.3, 0], { pal: 'base', name: "Bệ" });
    slab(ir, 1.3, 0.5, 1.3, [FX, 2.85, 0], { name: "Phần đế của khối", ex: [0, 0.3, 0] });
    part(ir, new THREE.TorusGeometry(0.85, 0.3, 20, 56), { pal: 'red', name: "Một khối tượng tròn: một chiếc vòng", pos: [FX, 4.25, 0], rot: [0, Math.PI / 2, 0], ex: [0, 1, 0] });
    part(ir, new THREE.SphereGeometry(0.34, 24, 16), { pal: 'red', name: "Một khối tượng tròn: một quả cầu", pos: [FX + 0.7, 3.44, 0.2], ex: [0.6, 0.6, 0] });
    const vw = asm('viewer', root, { title: "Người xem", sub: "người phải di chuyển để xem một tác phẩm 3-D" });
    const walker = pawn(vw, 'blue', "Một người xem đi vòng quanh", 1.3), pacer = pawn(vw, 'dark', "Một người xem đứng trước phù điêu", 1.3);
    const gaze = arrow(vw, 'blue', { r: 0.05, head: 0.4, headR: 0.16, name: "Nơi người xem nhìn" });
    let az = 0;
    labels.push(mark('relief', () => V(X - 8.3, 5.6, -3.4), 'board'), mark("tượng tròn", () => V(FX - 1.4, 6.0, 0), 'board'),
      live(() => walker.position.clone().add(V(0, 2.5, 0)), () => `${Math.round(az)}°`, "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'round'); az = M.viewAz(M.U(s, 'round'));
      const a = az * Math.PI / 180;
      walker.position.set(FX + 3.6 * Math.sin(a), 0, 3.6 * Math.cos(a)); walker.rotation.y = a;
      pacer.position.set(M.sweep(c, X - 6.6, X - 3.4, M.RUN.round / 2), 0, 1.6);
      T1.copy(walker.position).add(V(0, 1.8, 0)); T2.set(FX, 3.9, 0).sub(T1);
      setArrow(gaze, T1, T2.multiplyScalar(0.6));
    });
  }

  // ---------- point and line: a wire drawing itself through space; beads the eye joins into a line ----------
  {
    const X = ST.line, TOP = 0.6;
    const wr = asm('wire', root, { title: "Một nét thật", sub: "một sợi dây: nét mà bạn có thể nhấc lên" });
    slab(wr, 7, TOP, 3.6, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const path = new THREE.CatmullRomCurve3([[-2.6, 0, 0.4], [-2.0, 1.6, -0.6], [-0.8, 2.8, 0.6], [0.2, 1.4, 0.9], [0.4, 3.2, -0.5], [1.6, 3.8, 0.2], [2.4, 2.2, 0.8], [2.6, 0.8, -0.2], [2.0, 0, -0.6]].map(([x, y, z]) => V(X + x, TOP + y, z)), false, 'centripetal');
    const P = path.getSpacedPoints(400), N = 160, geo = liveTube(N, 0.06, 8), pts = Array.from({ length: N + 1 }, () => V());
    const wire = part(wr, geo, { pal: 'red', tone: 'hi', name: "Sợi dây" }); wire.userData.home = null;
    const pt = asm('points', root, { title: "Các điểm", sub: "nơi một nét bắt đầu, dừng lại hoặc đổi hướng" });
    const tail = dot(pt, { r: 0.14, pal: 'red', name: "Một điểm: nơi nét bắt đầu" }), head = dot(pt, { r: 0.14, pal: 'red', name: "Một điểm: đầu mút của nét" });
    tail.userData.home = head.userData.home = null;
    const bd = asm('beads', root, { title: "Một nét ngầm", sub: "những hạt riêng rẽ mà mắt nối thành một nét" });
    const B = Array.from({ length: M.LINE.beads }, (_, i) => { const t = i / (M.LINE.beads - 1); return V(X - 2.8 + 5.6 * t, TOP + 0.4 + 1.6 * t, 1.25 + 0.25 * Math.sin(Math.PI * t)); });
    B.forEach(b => { const r = rod(bd, { r: 0.025, pal: 'dark', name: "Một chốt" }); setRod(r, V(b.x, TOP, b.z), b); part(bd, new THREE.SphereGeometry(0.15, 20, 14), { pal: 'blue', name: "Một hạt", pos: b.toArray(), ex: [0, 0.4, 0.4] }); });
    const seg = []; for (let i = 0; i < B.length - 1; i++) { T1.lerpVectors(B[i], B[i + 1], 0.25); T2.lerpVectors(B[i], B[i + 1], 0.75); seg.push(...T1.toArray(), ...T2.toArray()); }
    const dash = lines(bd, seg, COLOR.lo);
    let lu = M.lineU(0);
    labels.push(mark("nét thực", () => V(X - 1.2, TOP + 4.4, 0), "vec red"), mark("nét ngụ ý", () => B[M.LINE.beads - 1].clone().add(V(0.4, 0.5, 0)), "vec blue"),
      live(() => lu.head - lu.tail > 0.01 ? tail.position.clone().add(V(-0.3, 0.4, 0)) : null, () => 'point', 'tick'));
    ups.push(s => {
      lu = M.lineU(M.U(s, 'line'));
      const on = lu.head - lu.tail > 0.004;
      wire.visible = tail.visible = head.visible = on;
      if (on) { for (let i = 0; i <= N; i++) along(P, lerp(lu.tail, lu.head, i / N), pts[i]); geo.update(pts); tail.position.copy(pts[0]); head.position.copy(pts[N]); }
      const u = M.U(s, 'line'); dash.visible = u > 0.3 && u < 0.96;
    });
  }

  // ---------- plane and shape: a plane bent, a plane folded, two planes slotted together ----------
  {
    const X = ST.plane, TOP = 0.6, TH = 0.06;
    const bt = asm('bent', root, { title: "Một mặt phẳng uốn cong", sub: "một tấm phẳng được uốn cong: giờ nó đã tự đứng được" });
    slab(bt, 10, TOP, 3.8, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const arc = new THREE.Shape(); arc.absarc(0, 0, 1.4, -0.4 * Math.PI, 0.4 * Math.PI, false); arc.absarc(0, 0, 1.4 - TH, 0.4 * Math.PI, -0.4 * Math.PI, true);
    const ag = new THREE.ExtrudeGeometry(arc, { depth: 2.2, bevelEnabled: false, curveSegments: 40 }); ag.rotateX(-Math.PI / 2);
    part(bt, ag, { name: "Một mặt phẳng uốn cong", pos: [X - 4.6, TOP, 0], ex: [0, 0.6, 0] });
    const fd = asm('fold', root, { title: "Một mặt phẳng gấp", sub: "một nếp gấp biến tấm phẳng thành một góc" });
    slab(fd, 2, TH, 2.2, [X - 1.0, TOP + TH / 2, 0], { pal: 'red', name: "Nửa cố định" });
    const hinge = new THREE.Group(); hinge.position.set(X, TOP + TH / 2, 0); fd.add(hinge);
    slab(hinge, 2, TH, 2.2, [1.0, 0, 0], { pal: 'red', name: "Nửa được gấp" });
    const crease = rod(fd, { r: 0.03, pal: 'ink', name: "Nếp gấp" }); setRod(crease, V(X, TOP + TH, -1.1), V(X, TOP + TH, 1.1));
    const sl = asm('slot', root, { title: "Các mặt phẳng khoét rãnh", sub: "mỗi tấm cắt một nửa, nên chúng trượt vào nhau" });
    const SX = X + 3.8, W = 2.2, G = 0.1, q = (W - G) / 2;
    slab(sl, TH, W / 2, W, [SX, TOP + W / 4, 0], { name: "Mặt phẳng A, bên dưới rãnh của nó" });
    for (const d of [-1, 1]) slab(sl, TH, W / 2, q, [SX, TOP + 3 * W / 4, d * (G + q) / 2], { name: "Mặt phẳng A, bên cạnh rãnh của nó" });
    const drop = new THREE.Group(); sl.add(drop);
    slab(drop, W, W / 2, TH, [SX, TOP + 3 * W / 4, 0], { pal: 'blue', name: "Mặt phẳng B, bên trên rãnh của nó" });
    for (const d of [-1, 1]) slab(drop, q, W / 2, TH, [SX + d * (G + q) / 2, TOP + W / 4, 0], { pal: 'blue', name: "Mặt phẳng B, bên cạnh rãnh của nó" });
    let deg = 0;
    labels.push(mark('bent', () => V(X - 4.6, TOP + 3.0, 0), 'board'), mark('folded', () => V(X - 0.6, TOP + 3.0, 0), 'board'), mark('slotted', () => V(SX - 0.4, TOP + 5.6, 0), 'board'),
      live(() => V(X + 0.4, TOP + 0.5, 1.4), () => `${Math.round(deg)}°`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'plane'); deg = M.foldDeg(u);
      hinge.rotation.z = deg * Math.PI / 180;
      drop.position.y = 2.8 * (1 - M.slotU(u));
    });
  }

  // ---------- form and volume: closed geometric, closed organic and open, each turning; the volume fills the open one ----------
  {
    const X = ST.form, TOP = 1.6, K = 1.6 / M.FORM.side;
    const cl = asm('closed', root, { title: "Các khối kín", sub: "bề mặt ngoài đặc: hình học và hữu cơ" });
    const op = asm('frame', root, { title: "Một khối hở", sub: "chỉ có các cạnh: không gian đi xuyên qua nó" });
    const vo = asm('volume', root, { title: "Thể tích", sub: "không gian mà một khối bao lấy" });
    const tt = [-4, 0, 4].map((d, i) => {
      slab(i < 2 ? cl : op, 2.2, TOP, 2.2, [X + d, TOP / 2, 0], { pal: 'base', name: "Một cái bệ" });
      const g = new THREE.Group(); g.position.set(X + d, TOP, 0); (i < 2 ? cl : op).add(g); return g;
    });
    slab(tt[0], 1.6, 1.6, 1.6, [0, 0.8, 0], { name: "Một khối kín hình học: khối lập phương", ex: [0, 0.6, 0] });
    const pg = new THREE.SphereGeometry(1, 48, 32), pa = pg.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), f = 1 + 0.13 * Math.sin(3 * x + 1) * Math.cos(2 * y) + 0.07 * Math.sin(4 * z + 2 * x); pa.setXYZ(i, x * f * 0.95, y * f * 0.72, z * f * 0.8); }
    pg.computeVertexNormals();
    part(tt[1], pg, { name: "Một khối kín hữu cơ", pos: [0, 0.78, 0], ex: [0, 0.6, 0] });
    frameRods(tt[2], [-0.8, 0.8], [0, 1.6], [-0.8, 0.8], { name: "Một khối hở: mười hai cạnh" });
    const vg = new THREE.Group(); vg.position.set(X + 4, TOP, 0); vo.add(vg); tt.push(vg);
    const ghost = block(vg, 'red', "Thể tích được bao", { opacity: 0.4 });
    let fill = 0;
    labels.push(mark("kín · hình học", () => V(X - 5.2, -0.5, 1.6), 'mark'), mark("kín · hữu cơ", () => V(X - 1.1, -0.5, 1.6), 'mark'), mark('open', () => V(X + 3.6, -0.5, 1.6), 'mark'),
      live(() => V(X + 4, TOP + 2.4, 0), () => `${Math.round(M.FORM_VOL * fill).toLocaleString('en-US')} cm³`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'form'); fill = M.formFill(u);
      tt.forEach(g => { g.rotation.y = TAU * u; });
      const h = M.FORM.side * K * fill; place(ghost, -0.76, 0.76, 0.02, 0.02 + h * 0.975, -0.76, 0.76);
    });
  }

  // ---------- mass: the same block solid and as a frame, cut through from the front ----------
  {
    const X = ST.mass, TOP = 0.6, S = M.FRAME.s, T = M.FRAME.t, K = 2.8 / S;
    const pl = asm('section', root, { title: "Lát cắt", sub: "bên trong mỗi khối ở độ sâu này" });
    slab(pl, 9, TOP, 4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const so = asm('solid', root, { title: "Một khối đặc", sub: "toàn là khối lượng: vật liệu suốt từ ngoài vào trong" });
    const fr = asm('lattice', root, { title: "Một cái khung", sub: "cùng kích thước bên ngoài, gần như không có khối lượng" });
    // each piece is a box in cm, [x0,x1, y0,y1, z0,z1] with z measured from the front face, drawn from the cut back
    const solid = { m: block(so, 'red', "Khối đặc"), b: [0, S, 0, S, 0, S], ox: X - 3.6 };
    const bars = [];
    const add = b => bars.push({ m: block(fr, 'blue', "Một thanh 2 cm"), b, ox: X + 0.8 });
    for (const [y0, y1] of [[0, T], [S - T, S]]) for (const [z0, z1] of [[0, T], [S - T, S]]) add([0, S, y0, y1, z0, z1]);
    for (const [x0, x1] of [[0, T], [S - T, S]]) for (const [z0, z1] of [[0, T], [S - T, S]]) add([x0, x1, T, S - T, z0, z1]);
    for (const [x0, x1] of [[0, T], [S - T, S]]) for (const [y0, y1] of [[0, T], [S - T, S]]) add([x0, x1, y0, y1, T, S - T]);
    for (const ox of [X - 3.6, X + 0.8]) frameRods(pl, [ox, ox + S * K], [TOP, TOP + S * K], [-1.4, -1.4 + S * K], { r: 0.012, pal: 'dark', name: "Đường viền của khối" });
    let z = 0;
    labels.push(mark('solid', () => V(X - 2.2, TOP + 3.5, -1.4), 'board'), mark('frame', () => V(X + 2.2, TOP + 3.5, -1.4), 'board'),
      live(() => V(X - 0.8, TOP + 0.3, 2.2), () => `cắt ở ${Math.round(z)} cm`, 'tick'));
    ups.push(s => {
      z = M.cutZ(M.clk(s, 'mass'));
      for (const p of [solid, ...bars]) {
        const [x0, x1, y0, y1, z0, z1] = p.b, a = Math.max(z0, z);
        // depth runs back from the front face at world z = −1.4 + S·K
        place(p.m, p.ox + x0 * K, p.ox + x1 * K, TOP + y0 * K, TOP + y1 * K, -1.4 + (S - z1) * K, -1.4 + (S - a) * K);
      }
    });
  }

  // ---------- occupied and unoccupied space: a square void opens through a block, and closes ----------
  {
    const X = ST.space, TOP = 0.6, K = 4 / M.SPACE.side, D = M.SPACE.depth * K, Wb = M.SPACE.side * K;
    const oc = asm('occupied', root, { title: "Không gian chiếm chỗ", sub: "nơi có vật liệu" });
    slab(oc, 7, TOP, 3.4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const [top, bot, lf, rt] = ["phía trên", "phía dưới", "bên trái", "bên phải"].map(n => block(oc, 'paper', `Khối: ${n} của lỗ hở`));
    const un = asm('unoccupied', root, { title: "Không gian không chiếm chỗ", sub: "khoảng rỗng: không gian mà khối bao lấy" });
    const vd = block(un, 'red', "Khoảng rỗng", { opacity: 0.35 });
    let w = 0;
    labels.push(mark('occupied', () => V(X - Wb / 2 - 0.3, TOP + Wb + 0.4, 0), 'board'),
      live(() => w > 1 ? V(X + 0.2, TOP + Wb / 2, D / 2 + 0.6) : null, () => 'unoccupied', "vec red"));
    ups.push(s => {
      w = M.voidW(M.U(s, 'space'));
      const h = w * K, x0 = X - Wb / 2, x1 = X + Wb / 2, y0 = TOP, y1 = TOP + Wb, m = (Wb - h) / 2, z0 = -D / 2, z1 = D / 2;
      place(bot, x0, x1, y0, y0 + m, z0, z1); place(top, x0, x1, y1 - m, y1, z0, z1);
      place(lf, x0, x0 + m, y0 + m, y1 - m, z0, z1); place(rt, x1 - m, x1, y0 + m, y1 - m, z0, z1);
      place(vd, X - h / 2 + 0.01, X + h / 2 - 0.01, y0 + m + 0.01, y1 - m - 0.01, z0 + 0.01, z1 - 0.01);
    });
  }

  // ---------- layer: twelve boards drop one at a time into a dome ----------
  {
    const X = ST.layer, TOP = 0.6, KR = 1.6 / M.LAYER.r0, TH = 0.3;
    const ly = asm('layers', root, { title: "Các lớp", sub: `${M.LAYER.n} tấm ván, mỗi tấm ${M.LAYER.th} mm, xếp chồng` });
    slab(ly, 6, TOP, 4.4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const disc = cyl(1, TH * 0.94, 48), red = shadeMat('red'), paper = shadeMat('paper');
    const L = M.LAYER_R.map((r, i) => { const m = part(ly, disc, { name: `Lớp ${i + 1}: bán kính ${r} cm` }); m.userData.home = null; return { m, r: r * KR, i }; });
    let u = 0;
    labels.push(live(() => V(X + 2.4, TOP + M.layersDown(u) * TH + 0.2, 0), () => `${M.layersDown(u)} of ${M.LAYER.n}`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'layer');
      const o = 1 - M.layerOut(u);
      L.forEach(({ m, r, i }) => {
        const g = M.layerG(u, i);
        m.visible = g > 0.001 && o > 0.01;
        m.position.set(X + 0.25 * Math.sin(i * 0.5), TOP + (TH * (i + 0.5) + 3.5 * (1 - g) ** 2) * o, 0);
        m.scale.set(r * o, o, r * 0.78 * o);
        m.material = g < 1 ? red : paper;
      });
    });
  }

  // ---------- texture: a stylus rides real ridges, then glides over the same ridges painted on ----------
  {
    const X = ST.texture, TOP = 0.6, H = 0.4, KT = 3.6 / M.TEX_W, SY = TOP + H;
    const pl = asm('stylus', root, { title: "Kim dò", sub: "một đầu ngón tay: chỉ cảm được chất cảm thật" });
    slab(pl, 9, TOP, 3.4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    const ac = asm('actual', root, { title: "Chất cảm thật", sub: "bề mặt thật sự nhô lên và lõm xuống" });
    slab(ac, 3.6, H, 2.4, [X - 1.8, TOP + H / 2, 0], { name: "Tấm có chất cảm" });
    const rg = () => { const g = cyl(M.TEX.r * KT, 2.36, 24); g.rotateX(Math.PI / 2); return g; };
    for (let i = 0; i < M.TEX.ridges; i++) part(ac, rg(), { pal: 'red', name: `Một gờ ${M.TEX.r} mm`, pos: [X - 3.6 + (2 * i + 1) * M.TEX.r * KT, SY, 0], ex: [0, 0.4, 0] });
    const im = asm('implied', root, { title: "Chất cảm ngầm", sub: "cũng những gờ ấy nhưng chỉ vẽ lên: sờ vào thì nhẵn" });
    slab(im, 3.6, H, 2.4, [X + 1.8, TOP + H / 2, 0], { name: "Tấm nhẵn" });
    const seg = [];
    for (let i = 0; i < M.TEX.ridges; i++) for (const f of [0.15, 0.5, 0.85]) { const x = X + (2 * i + 2 * f) * M.TEX.r * KT; seg.push(x, SY + 0.004, -1.15, x, SY + 0.004, 1.15); }
    lines(im, seg, COLOR.mid);
    const tip = dot(pl, { r: 0.12, pal: 'red', name: "Đầu kim dò" }); tip.userData.home = null;
    const N = 200, geo = liveTube(N, 0.025, 6), pts = Array.from({ length: N + 1 }, () => V());
    const trace = part(pl, geo, { pal: 'ink', tone: 'hi', name: `Độ cao cảm được, vẽ cao gấp ${M.TEX.trace}×` }); trace.userData.home = null;
    const wx = p => X - 3.6 + p * KT, TY = TOP + 2.6;
    let p = 0;
    labels.push(mark('actual', () => V(X - 2.4, TOP - 0.4, 1.8), "vec red"), mark('implied', () => V(X + 1.4, TOP - 0.4, 1.8), 'mark'),
      mark(`độ cao cảm được (×${M.TEX.trace})`, () => V(X - 3.6, TY + 1.7, -1.2), 'board'));
    ups.push(s => {
      p = M.stylusX(M.clk(s, 'texture'));
      tip.position.set(wx(p), SY + M.texH(p) * KT + 0.12, 0);
      trace.visible = p > 0.5;
      if (trace.visible) { for (let i = 0; i <= N; i++) { const q = p * i / N; pts[i].set(wx(q), TY + M.texH(q) * KT * M.TEX.trace, -1.2); } geo.update(pts); }
    });
  }

  // ---------- color and value: a white and a red cube turn under a fixed light ----------
  {
    const X = ST.value, TOP = 0.6;
    const pl = asm('scale', root, { title: "Thang sắc độ", sub: "từ sáng đến tối, trong bốn bậc" });
    slab(pl, 9, TOP, 4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    ['paper', 'base', 'dark', 'ink'].forEach((pal, i) => slab(pl, 0.7, 0.5, 0.7, [X - 1.2 + 0.8 * i, TOP + 0.25, -1.5], { pal, name: `Bậc độ đậm nhạt ${i + 1}`, ex: [0, 0.4, 0] }));
    const cubes = [['white', 'paper', -2.4], ['red', 'red', 2.4]].map(([key, pal, d]) => {
      const a = asm(key === 'red' ? 'redCube' : 'whiteCube', root,   // literal keys: a `${key}Cube` template is translated as text
        key === 'red' ? { title: "Một khối lập phương đỏ", sub: "một màu cục bộ; nhiều sắc độ" } : { title: "Một khối lập phương trắng", sub: "chỉ riêng sắc độ: từ sáng đến tối" });
      const g = new THREE.Group(); g.position.set(X + d, TOP + 0.9, 0.4); a.add(g);
      slab(g, 1.8, 1.8, 1.8, [0, 0, 0], { pal, name: `Một khối lập phương ${key}` });
      return g;
    });
    const lt = asm('light', root, { title: "Ánh sáng", sub: "cố định, từ phía trước bên trái" });
    const L = V(M.LIGHT[0], 0, M.LIGHT[1]).normalize(), ar = arrow(lt, 'blue', { r: 0.07, head: 0.5, headR: 0.2, name: "Hướng của ánh sáng" });
    setArrow(ar, V(X, TOP + 1.6, 0.4).addScaledVector(L, 6.5), L.clone().multiplyScalar(-3.4));
    let a = 0;
    const faceAt = g => { const r = a * Math.PI / 180; return g.position.clone().add(V(0.98 * Math.sin(r), 0, 0.98 * Math.cos(r))); };
    labels.push(...cubes.map((g, i) => live(() => Math.cos(a * Math.PI / 180) > 0.15 ? faceAt(g) : null, () => 'A', i ? "vec red" : "vec grey")),
      mark('light', () => V(X, TOP + 1.6, 0.4).addScaledVector(L, 6.9), "vec blue"));
    ups.push(s => { a = M.faceAz(M.clk(s, 'value')); cubes.forEach(g => { g.rotation.y = a * Math.PI / 180; }); });
  }

  // ---------- opacity and transparency: a box's walls fade from opaque to nearly clear ----------
  {
    const X = ST.opacity, TOP = 0.6, W = 3, Hh = 2.6, TH = 0.06;
    const inn = asm('inner', root, { title: "Khối bên trong", sub: "bị che khuất, thoáng thấy, rồi hiện rõ" });
    slab(inn, 6, TOP, 4.4, [X, TOP / 2, 0], { pal: 'base', name: "Bệ" });
    part(inn, cyl(0.45, 0.6, 32), { pal: 'red', name: "Khối bên trong: một cái trống", pos: [X, TOP + 0.3, 0] });
    part(inn, new THREE.SphereGeometry(0.62, 32, 20), { pal: 'red', name: "Khối bên trong: một quả cầu", pos: [X, TOP + 1.2, 0] });
    const wl = asm('walls', root, { title: "Các thành", sub: "một vật liệu, độ đục của nó thay đổi" });
    const mat = fader('paper');
    [[W, Hh, TH, 0, Hh / 2, W / 2], [W, Hh, TH, 0, Hh / 2, -W / 2], [TH, Hh, W, W / 2, Hh / 2, 0], [TH, Hh, W, -W / 2, Hh / 2, 0], [W + TH, TH, W + TH, 0, Hh, 0]].forEach(([w, h, d, x, y, z], i) =>
      part(wl, box(w, h, d, 0.02), { name: i === 4 ? "Nắp" : "Một thành", pos: [X + x, TOP + y, z], ex: i === 4 ? [0, 1.4, 0] : [x * 0.5, 0, z * 0.5], mat }));
    let o = 1;
    labels.push(live(() => V(X + W / 2 + 0.4, TOP + Hh + 0.3, 0), () => `đục ${Math.round(100 * o)}%`, 'board'));
    ups.push(s => { o = M.wallOpacity(M.clk(s, 'opacity')); mat.uniforms.uOpacity.value = o; });
  }

  // ---------- time: a vane that turns (kinetic), a block of ice that melts (ephemeral) ----------
  {
    const X = ST.time;
    const fl = asm('ice', root, { title: "Một tác phẩm phù du", sub: "một khối băng: làm ra để chỉ tồn tại trong chốc lát" });
    slab(fl, 11, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Sàn" });
    const kn = asm('vane', root, { title: "Một tác phẩm chuyển động", sub: `một cánh quạt: ${M.TIME.vane} s một vòng` });
    slab(kn, 2, 2.4, 2, [X - 2.8, 1.2, 0], { pal: 'base', name: "Bệ" });
    const pv = rod(kn, { r: 0.04, pal: 'ink', name: "Trục xoay" }); setRod(pv, V(X - 2.8, 2.4, 0), V(X - 2.8, 4.5, 0));
    const vane = new THREE.Group(); vane.position.set(X - 2.8, 4.3, 0); kn.add(vane);
    for (let k = 0; k < 3; k++) {
      const arm = new THREE.Group(); arm.rotation.y = TAU * k / 3; vane.add(arm);
      slab(arm, 1.7, 0.08, 0.12, [0.85, 0, 0], { pal: 'dark', name: "Một cánh tay" });
      slab(arm, 0.06, 0.7, 0.8, [1.7, -0.1, 0], { pal: 'red', name: "Một cánh" });
    }
    slab(fl, 2.4, 1.2, 2.4, [X + 2.8, 0.6, 0], { pal: 'base', name: "Bệ" });
    slab(fl, 2.6, 0.08, 2.6, [X + 2.8, 1.24, 0], { name: "Cái khay" });
    const ice = block(fl, 'blue', "Khối băng", { opacity: 0.8 });
    const pud = part(fl, cyl(1, 0.02, 48), { pal: 'blue', name: "Nước băng tan", mat: shadeMat('blue', { opacity: 0.45 }) }); pud.userData.home = null;
    let left = 1;
    labels.push(mark('kinetic', () => V(X - 4.3, 5.4, 0), 'board'), mark('ephemeral', () => V(X + 1.6, 3.6, 0), 'board'),
      live(() => V(X + 4.3, 1.9, 1.2), () => `còn lại ${Math.round(100 * left)}%`, "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'time'); left = M.iceLeft(M.U(s, 'time'));
      vane.rotation.y = TAU * c / M.TIME.vane;
      const sx = left ** 0.25, sy = left / (sx * sx), e = 1.6;
      place(ice, X + 2.8 - e * sx / 2, X + 2.8 + e * sx / 2, 1.28, 1.28 + e * sy, -e * sx / 2, e * sx / 2);
      const r = 1.25 * Math.sqrt(1 - left) + 0.001; pud.scale.set(r, 1, r); pud.position.set(X + 2.8, 1.29, 0); pud.visible = r > 0.02;
    });
  }

  // ---------- summary: the fifteen elements as small works; each in turn steps up on a red plinth ----------
  {
    const X = ST.sampler, PH = 0.5;
    const el = asm('elements', root, { title: "Mười lăm yếu tố", sub: "EK 2.D.2, theo thứ tự của CED" });
    const red = shadeMat('red'), base = shadeMat('base');
    const g0 = i => { const g = new THREE.Group(); el.add(g); g.userData.at = V(X + ((i % 5) - 2) * 3.3, PH, (Math.floor(i / 5) - 1) * 3.4); g.position.copy(g.userData.at); return g; };
    const P = M.ELEMENTS.map((e, i) => {
      const at = V(X + ((i % 5) - 2) * 3.3, 0, (Math.floor(i / 5) - 1) * 3.4);
      const pl = part(el, box(1.8, PH, 1.8, 0.04), { pal: 'base', name: `Bệ: ${e}`, pos: [at.x, PH / 2, at.z] });
      return { pl, g: g0(i) };
    });
    const n = name => `Một yếu tố: ${name}`;
    const [pt, ln, sh, plane, layer, form, vol, mass, space, tex, col, val, opa, tra, tim] = P.map(p => p.g);
    dot(pt, { r: 0.18, pal: 'paper', name: n('point') }).position.set(0, 0.5, 0);
    part(ln, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.6, 0.05, 0.3), V(-0.2, 1.0, -0.2), V(0.3, 0.4, 0.2), V(0.6, 1.2, -0.3)]), 48, 0.05, 8), { name: n('line') });
    slab(sh, 1.1, 0.05, 1.1, [0, 0.03, 0], { name: n('shape') });
    slab(plane, 1.1, 1.1, 0.05, [0, 0.55, 0], { name: n('plane') });
    [1.1, 0.9, 0.7, 0.5].forEach((w, k) => slab(layer, w, 0.14, w, [0, 0.07 + 0.15 * k, 0], { name: n('layer') }));
    slab(form, 0.9, 0.9, 0.9, [0, 0.45, 0], { name: n('form') });
    frameRods(vol, [-0.45, 0.45], [0, 0.9], [-0.45, 0.45], { r: 0.025, pal: 'dark', name: n('volume') });
    slab(vol, 0.86, 0.86, 0.86, [0, 0.45, 0], { name: n('volume'), opacity: 0.35 });
    slab(mass, 1.2, 1.0, 1.2, [0, 0.5, 0], { pal: 'dark', name: n('mass') });
    part(space, new THREE.TorusGeometry(0.45, 0.17, 16, 40), { name: n("không gian chiếm chỗ/không chiếm chỗ"), pos: [0, 0.62, 0] });
    slab(tex, 1.1, 0.3, 1.0, [0, 0.15, 0], { name: n('texture') });
    for (let k = 0; k < 4; k++) { const gg = cyl(0.13, 1.0, 16); gg.rotateX(Math.PI / 2); part(tex, gg, { name: n('texture'), pos: [-0.39 + 0.26 * k, 0.3, 0] }); }
    slab(col, 0.9, 0.9, 0.9, [0, 0.45, 0], { pal: 'blue', name: n('color') });
    ['paper', 'base', 'dark', 'ink'].forEach((pal, k) => slab(val, 0.26, 0.3 + 0.2 * k, 0.6, [-0.42 + 0.28 * k, (0.3 + 0.2 * k) / 2, 0], { pal, name: n('value') }));
    dot(opa, { r: 0.18, pal: 'dark', name: n('opacity') }).position.set(0, 0.5, -0.35);
    slab(opa, 1.0, 1.0, 0.08, [0, 0.5, 0.15], { name: n('opacity') });
    dot(tra, { r: 0.18, pal: 'dark', name: n('transparency') }).position.set(0, 0.5, -0.35);
    slab(tra, 1.0, 1.0, 0.08, [0, 0.5, 0.15], { pal: 'blue', name: n('transparency'), opacity: 0.3 });
    const spin = new THREE.Group(); tim.add(spin);
    const pr = rod(tim, { r: 0.03, pal: 'ink', name: n('time') }); setRod(pr, V(0, 0, 0), V(0, 1.0, 0));
    for (let k = 0; k < 3; k++) { const a = new THREE.Group(); a.rotation.y = TAU * k / 3; spin.add(a); slab(a, 0.7, 0.04, 0.06, [0.35, 0.9, 0], { pal: 'dark', name: n('time') }); slab(a, 0.04, 0.3, 0.3, [0.7, 0.85, 0], { name: n('time') }); }
    let k = 0;
    labels.push(...M.ELEMENTS.map((e, i) => mark(e.replace('/', '/<br>'), () => V(X + ((i % 5) - 2) * 3.3 + 0.9, 0, (Math.floor(i / 5) - 1) * 3.4 + 1.1), 'tick')),
      live(() => V(X - 2.4, 2.6, -4.4), () => `${k + 1} trên ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'sampler'); k = M.sampleAt(s);
      const w = M.frac(c / M.SAMPLE_T), lift = smooth(0, 0.2, w) * (1 - smooth(0.8, 1, w));
      P.forEach(({ pl, g }, i) => { pl.material = i === k ? red : base; g.position.y = g.userData.at.y + (i === k ? 0.4 * lift : 0); });
      spin.rotation.y = TAU * c / 6;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
