// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Memory stores, concepts and tests are paper solids; items in the mind (a stimulus, a letter, a word) are tokens and
// blocks; data sit on graph paper. Colour code: red is what the page is about (the item that gets remembered, the
// unnoticed gorilla, the object whose depth is judged, the prototype, the answer, the score); blue the second thing
// (retrieval, the attended ball and the lines of sight, a probe, a comparison condition, the specific abilities).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, bars, region, rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stores: 0, gestalt: 34, attend: 64, depth: 94, proto: 126, search: 156, coins: 186, wm: 216, chunk: 246, serial: 276, decay: 306, context: 336, forget: 366, interfere: 396, loftus: 426, g: 456, normal: 486, target: 516 };

const TAU = 2 * Math.PI, { smooth, lerp } = M;
let seed = 1885;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// many copies of one small solid (tokens, discs, darts): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const TOKEN = new THREE.SphereGeometry(0.2, 16, 12);
// a person as a pawn (a body and a head) in a group the update moves
const BODY = new THREE.CylinderGeometry(0.16, 0.28, 0.9, 16), HEAD = new THREE.SphereGeometry(0.22, 18, 12);
function pawn(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, BODY, { pal, tone: 'mid', name, pos: [0, 0.45, 0] }); part(g, HEAD, { pal, tone: 'mid', name, pos: [0, 1.15, 0] });
  g.scale.setScalar(s); return g;
}
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat }); m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const ring = (R, r = 0.05) => new THREE.TorusGeometry(R, r, 10, 96);
const flat = g => g.rotateX(Math.PI / 2);
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.3: the multi-store model; stimuli flow in, a few are attended, fewer encoded ----------
  {
    const X = ST.stores, SX = X - 8, MX = X - 1, LX = X + 7.5, RY = 4.85;
    const se = asm('sensory', root, { title: "Trí nhớ cảm giác", sub: "một bản sao lớn, ngắn ngủi của những gì giác quan tiếp nhận" });
    slab(se, 3, 3.6, 3, [SX, 1.9, 0], { name: "Trí nhớ cảm giác", opacity: 0.4 });
    const sm = asm('stm', root, { title: "Trí nhớ ngắn hạn", sub: "điều bạn đang nhận biết: khoảng bảy mục, kéo dài vài giây" });
    slab(sm, 3.4, 3.6, 3, [MX, 1.9, 0], { name: "Trí nhớ ngắn hạn", opacity: 0.4 });
    part(sm, ring(1, 0.06), { pal: 'dark', tone: 'hi', name: "Nhắc lại", pos: [MX, RY, 0] });
    const lt = asm('ltm', root, { title: "Trí nhớ dài hạn", sub: "bền vững và, trên thực tế, không giới hạn" });
    slab(lt, 5, 4.4, 3.4, [LX, 2.3, 0], { name: "Trí nhớ dài hạn", opacity: 0.4 });
    for (let i = 0; i < 18; i++) slab(lt, 0.6, 0.6, 0.6, [LX - 1.6 + (i % 6) * 0.64, 0.7 + Math.floor(i / 6) * 0.68, -0.8], { pal: 'base', tone: 'lo', name: "Một ký ức đã lưu", ex: [0, 0, -0.8] });
    slab(root, 26, 0.3, 4.6, [X - 0.5, -0.35, 0], { pal: 'base', tone: 'faint', name: "Tâm trí" });
    const fl = asm('flow', root, { title: "Dòng chảy", sub: "chú ý, mã hóa và truy xuất" });
    const att = arrow(fl, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Chú ý" }), enc = arrow(fl, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Mã hóa" });
    const ret = arrow(fl, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Truy xuất" });
    setArrow(att, V(SX + 1.6, 2.6, 1.7), V(MX - SX - 3.3, 0, 0)); setArrow(enc, V(MX + 1.8, 2.6, 1.7), V(LX - MX - 4.3, 0, 0)); setArrow(ret, V(LX - 2.6, 1.2, 1.7), V(MX - LX + 4.3, 0, 0));
    const it = asm('items', root, { title: "Kích thích", sub: `${M.STORE.n} mỗi vòng: ${M.STORE_ATT} được chú ý, ${M.STORE_LTM} được mã hóa (minh họa)` });
    const red = swarm(it, TOKEN, M.STORE.n, { pal: 'red', tone: 'hi', name: "Một mục được chú ý", o: [X, 2, 0], r: 14 });
    const grey = swarm(it, TOKEN, M.STORE.n, { pal: 'dark', tone: 'lo', name: "Một kích thích không được chú ý", o: [X, 2, 0], r: 14 });
    const jit = M.STORE.fate.map(() => [(rand() - 0.5) * 2.2, (rand() - 0.5) * 1.6]);
    labels.push(mark("trí nhớ cảm giác", () => V(SX, 4.3, 0), 'board'), mark("trí nhớ ngắn hạn", () => V(MX, 6.3, 0), 'board'), mark("trí nhớ dài hạn", () => V(LX, 5.1, 0), 'board'),
      mark('stimuli', () => V(X - 11.4, 3.2, 0), 'tick'), mark('attention', () => V((SX + MX) / 2, 3.1, 1.7), 'tick'), mark('encoding', () => V((MX + LX) / 2 - 0.3, 3.1, 1.7), 'tick'),
      mark('retrieval', () => V((MX + LX) / 2 - 0.3, 0.7, 1.7), 'tick'), mark('rehearsal', () => V(MX + 1.7, RY + 0.3, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'stores');
      red.begin(); grey.begin();
      M.STORE.fate.forEach((f, i) => {
        const p = M.frac(u - i / M.STORE.n), [jy, jz] = jit[i];
        let x, y = 1.9 + jy, z = jz, sc = smooth(0, 0.03, p);
        if (p < 0.12) x = lerp(X - 14, SX, p / 0.12);
        else if (f === 0) { x = SX + 0.4 * Math.sin(TAU * p); sc *= 1 - smooth(0.16, 0.3, p); }
        else if (p < 0.28) x = SX;
        else if (p < 0.4) { const t = smooth(0.28, 0.4, p); x = lerp(SX, MX, t); y = lerp(y, 1.9, t); z = lerp(z, 0, t); }
        else if (p < 0.62) {
          // up to the rehearsal loop, once around it, and back down
          const l = smooth(0.45, 0.57, p), th = -Math.PI / 2 + TAU * l;
          x = MX; z = 0; y = p < 0.45 ? lerp(1.9, RY - 1, smooth(0.4, 0.45, p)) : p < 0.57 ? RY : lerp(RY - 1, 1.9, smooth(0.57, 0.62, p));
          if (p >= 0.45 && p < 0.57) { x = MX + Math.cos(th); y = RY + Math.sin(th); }
        }
        else if (f === 1) { x = MX; y = 1.9; z = 0; sc *= 1 - smooth(0.64, 0.76, p); }
        else { const t = smooth(0.62, 0.8, p); x = lerp(MX, LX + 0.4, t); y = 1.9 + 1.2 * Math.sin(Math.PI * t); z = lerp(0, 0.6, t); sc *= 1 - smooth(0.9, 0.98, p); }
        (f ? red : grey).put(x, y, z, sc);
      });
      red.end(); grey.end();
    });
  }

  // ---------- 2.1 Gestalt grouping: the same 36 discs seen as columns, rows, a circle ----------
  {
    const X = ST.gestalt, n = M.GRID, Y = 3.4, sp = 1.1, N = n * n;
    const gr = asm('ground', root, { title: "Nền", sub: "thứ mà hình nổi lên trên đó" });
    slab(gr, 10.6, 8.6, 0.3, [X, Y, -0.4], { pal: 'board', tone: 'lo', name: "Nền" });
    const ds = asm('discs', root, { title: "Hình", sub: `${N} đĩa giống hệt nhau, được tâm trí gom nhóm` });
    const D = new THREE.CylinderGeometry(0.34, 0.34, 0.16, 32).rotateX(Math.PI / 2);
    const red = swarm(ds, D, N, { pal: 'red', tone: 'mid', name: "Một đĩa", o: [X, Y, 0], r: 6 }), ppr = swarm(ds, D, N, { pal: 'paper', tone: 'mid', name: "Một đĩa", o: [X, Y, 0], r: 6 });
    const grid = i => [(i % n - (n - 1) / 2) * sp, (Math.floor(i / n) - (n - 1) / 2) * sp];
    const lay = [
      grid,
      i => { const c = i % n; return [(Math.floor(c / 2) - 1) * 3.1 + (c % 2 - 0.5) * 0.8, grid(i)[1]]; },
      grid,
      i => { const arc = Math.floor(i / 9), j = i % 9, a = (arc * 90 + 12 + j * 66 / 8) * Math.PI / 180; return [3.3 * Math.cos(a), 3.3 * Math.sin(a)]; },
    ];
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, Y + 5, 0), () => M.GESTALT[at.k].name, 'board'), live(() => V(X, Y - 4.9, 0.3), () => M.GESTALT[at.k].text, 'mark'));
    ups.push(s => {
      at = M.part(s, 'gestalt', 4);
      const t = smooth(0, 0.3, at.u), from = lay[(at.k + 3) % 4], to = lay[at.k];
      const rowsRed = (at.k === 2 && at.u > 0.15) || (at.k === 3 && at.u < 0.15);
      red.begin(); ppr.begin();
      for (let i = 0; i < N; i++) {
        const a = from(i), b = to(i);
        (rowsRed && Math.floor(i / n) % 2 === 0 ? red : ppr).put(X + lerp(a[0], b[0], t), Y + lerp(a[1], b[1], t), 0);
      }
      red.end(); ppr.end();
    });
  }

  // ---------- 2.1 inattentional blindness: count the passes, and miss the gorilla ----------
  {
    const X = ST.attend;
    slab(root, 18, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'faint', name: "Sàn" });
    const pl = asm('players', root, { title: "Đội áo trắng", sub: "những cầu thủ mà bạn đếm lượt chuyền" });
    const ot = asm('others', root, { title: "Đội áo đen", sub: "chuyền quả bóng riêng của họ, mà bạn bỏ qua" });
    const white = [0, 1, 2].map(() => pawn(pl, 'paper', "Một cầu thủ áo trắng"));
    const black = [0, 1, 2].map(() => pawn(ot, 'ink', "Một cầu thủ áo đen"));
    const bl = asm('ball', root, { title: "Quả bóng", sub: "thứ mà sự chú ý đi theo" });
    const ball = dot(bl, { r: 0.22, pal: 'blue', name: "Quả bóng" }); ball.userData.home = null;
    const sp = asm('spot', root, { title: "Chú ý chọn lọc", sub: "đèn rọi vào các lượt chuyền" });
    const spot = part(sp, cyl(1.5, 0.06, 48), { pal: 'blue', name: "Tiêu điểm của sự chú ý", mat: shadeMat('blue', { opacity: 0.25 }) }); spot.userData.home = null;
    const go = asm('gorilla', root, { title: "Con khỉ đột", sub: "ngay trước mắt, bên ngoài đèn rọi" });
    const gor = pawn(go, 'red', "Một người mặc bộ đồ khỉ đột", 1.7);
    const home = (k, team, u) => { const a = TAU * (k / 3 + (team ? 1 / 6 : 0)) + 0.35 * Math.sin(TAU * (2 * u + k / 3)); return V(X + 4.2 * Math.cos(a), 0, 2.2 * Math.sin(a)); };
    let u = 0, gx = 0;
    labels.push(live(() => V(X, 6.2, 0), () => `passes: ${M.passCount(u)}`, 'board'),
      live(() => gor.visible ? V(gx, 3.9, 0.3) : null, () => "khoảng một nửa không nhận ra", "vec red"),
      live(() => ball.position.clone().add(V(0, 0.6, 0)), () => "quả bóng", "vec blue"));
    ups.push(s => {
      u = M.U(s, 'attend');
      white.forEach((p, k) => p.position.copy(home(k, 0, u))); black.forEach((p, k) => p.position.copy(home(k, 1, u)));
      const c = u * M.PASSES, k = Math.floor(c), t = smooth(0.15, 0.85, c - k), A = home(k % 3, 0, u).add(V(0, 1.1, 0)), B = home((k + 1) % 3, 0, u).add(V(0, 1.1, 0));
      arcAt(A, B, 1.6, t, ball.position);
      spot.position.set(ball.position.x, 0.04, ball.position.z);
      const g = smooth(M.GORILLA[0], 0.47, u) * 0.5 + smooth(0.57, M.GORILLA[1], u) * 0.5;
      gx = X - 8.5 + 17 * g; gor.position.set(gx, 0, 0.4 + 0.15 * Math.sin(TAU * 6 * u));
      gor.visible = u > M.GORILLA[0] - 0.01 && u < M.GORILLA[1] + 0.01;
    });
  }

  // ---------- 2.1 depth: two eyes converge on an object; a picture shows the monocular cues ----------
  {
    const X = ST.depth, EX = X - 8;
    slab(root, 18, 0.2, 6, [X - 0.5, -0.1, 0], { pal: 'base', tone: 'faint', name: "Sàn" });
    const ey = asm('eyes', root, { title: "Hai mắt", sub: "cách nhau vài xentimét, mỗi mắt có góc nhìn riêng" });
    [-1, 1].forEach(sg => { part(ey, new THREE.SphereGeometry(0.42, 24, 16), { name: "Một mắt", pos: [EX, 0.6, sg * M.EYE] }); part(ey, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'ink', name: "Đồng tử", pos: [EX + 0.33, 0.6, sg * M.EYE], ex: [0.3, 0, 0] }); });
    const ob = asm('object', root, { title: "Đối tượng", sub: "đến gần và đi xa" });
    const obj = dot(ob, { r: 0.45, pal: 'red', name: "Đối tượng" }); obj.userData.home = null;
    const si = asm('sight', root, { title: "Các đường nhìn", sub: "hai mắt xoay vào trong nhiều hơn với vật ở gần" });
    const los = [-1, 1].map(() => rod(si, { r: 0.04, pal: 'blue', name: "Một đường nhìn" }));
    const pi = asm('picture', root, { title: "Một bức tranh", sub: "dấu hiệu một mắt: chiều sâu với một mắt, hoặc trên giấy" });
    const PX = X + 2, PZ = -3.4, VP = V(PX, 5.6, PZ);
    slab(pi, 9, 6.4, 0.2, [PX, 3.2, PZ - 0.15], { pal: 'board', tone: 'lo', name: "Bức tranh" });
    const L0 = V(PX - 3.6, 0.3, PZ), R0 = V(PX + 3.6, 0.3, PZ);
    [L0, R0].forEach(a => setRod(rod(pi, { r: 0.05, pal: 'ink', name: "Một thanh ray: phối cảnh tuyến tính" }), a, VP));
    for (let k = 0; k < 9; k++) { const f = 1 - 0.74 ** k * 0.97, a = V().lerpVectors(L0, VP, f), b = V().lerpVectors(R0, VP, f); setRod(rod(pi, { r: 0.035, pal: 'dark', name: "Một thanh tà vẹt: gradient kết cấu" }), a, b); }
    // the same post, near and far: relative size
    const post = (f, h) => { const a = V().lerpVectors(L0, VP, f).add(V(-0.25, 0, 0.05)); setRod(rod(pi, { r: 0.09 * (1 - f) + 0.02, pal: 'red', name: "Một cột: kích thước tương đối" }), a, a.clone().add(V(0, h * (1 - f), 0))); };
    post(0.02, 2.4); post(0.62, 2.4);
    let d = 0;
    labels.push(mark("phối cảnh tuyến tính", () => V(PX + 2.6, 4.6, PZ + 0.1), 'tick'), mark("gradient kết cấu", () => V(PX + 2.7, 1.2, PZ + 0.1), 'tick'), mark("kích thước tương đối", () => V(PX - 4.8, 2.9, PZ + 0.1), 'tick'),
      mark('eyes', () => V(EX - 0.8, 1.6, 0), 'tick'), live(() => obj.position.clone().add(V(0, 0.8, 0)), () => `${M.convergence(d).toFixed(0)}°`, "vec red"));
    ups.push(s => {
      d = M.depthD(M.U(s, 'depth'));
      obj.position.set(EX + d, 0.6, 0);
      los.forEach((r, i) => setRod(r, V(EX, 0.6, (i ? 1 : -1) * M.EYE), obj.position));
    });
  }

  // ---------- 2.2 a concept: members placed by how typical they are; probes judged fast near the prototype ----------
  {
    const X = ST.proto;
    const cn = asm('concept', root, { title: "Khái niệm “chim”", sub: "một nhóm tinh thần gồm những thứ giống nhau" });
    part(cn, cyl(M.RIM + 0.3, 0.2, 96), { pal: 'base', tone: 'lo', name: "Khái niệm", pos: [X, -0.1, 0] });
    [1.6, 3.2, M.RIM].forEach(R => part(cn, flat(ring(R, R === M.RIM ? 0.07 : 0.035)), { pal: R === M.RIM ? 'ink' : 'dark', tone: 'hi', name: R === M.RIM ? "Rìa của khái niệm" : "Càng lúc càng kém điển hình", pos: [X, 0.02, 0] }));
    const pr = asm('proto', root, { title: "Nguyên mẫu", sub: "ví dụ tốt nhất: với hầu hết người Mỹ, là chim robin" });
    const mb = asm('members', root, { title: "Các thành viên", sub: "được đặt theo mức điển hình (minh họa)" });
    const at = (r, a) => V(X + r * Math.cos(a), 0, r * Math.sin(a));
    M.BIRDS.forEach(b => part(b.r ? mb : pr, cyl(b.r ? 0.32 : 0.45, b.r ? 0.5 : 0.8, 28), { pal: b.r ? 'paper' : 'red', name: b.r ? `Một thành viên: ${b.name}` : "Nguyên mẫu: chim robin", pos: at(b.r, b.a).add(V(0, b.r ? 0.25 : 0.4, 0)).toArray() }));
    const pb = asm('probe', root, { title: "Một trường hợp mới", sub: "được đánh giá theo mức giống nguyên mẫu" });
    const probe = dot(pb, { r: 0.36, pal: 'blue', name: "Một trường hợp mới" }); probe.userData.home = null;
    let k = 0, land = 0;
    labels.push(...M.BIRDS.map(b => mark(b.name, () => at(b.r, b.a).add(V(0, b.r ? 1.0 : 1.5, 0)), b.r ? 'tick' : "vec red")),
      live(() => probe.visible ? probe.position.clone().add(V(0, 0.75, 0)) : null, () => `${M.PROBES[k].name}?${land > 0.9 ? ` ${M.PROBES[k].yes ? 'yes, ' : ''}${M.PROBES[k].speed}` : ''}`, "vec blue"));
    ups.push(s => {
      const p = M.part(s, 'proto', 3), b = M.PROBES[p.k]; k = p.k;
      land = smooth(0.1, 0.5, p.u);
      const A = V(X + 7.5, 4, 2), B = at(b.r, b.a).add(V(0, 0.9, 0.0));
      arcAt(A, B, 1.2, land, probe.position);
      probe.visible = p.u > 0.03 && p.u < 0.95;
    });
  }

  // ---------- 2.2 algorithm against heuristic: open every box in order, or the likely ones first ----------
  {
    const X = ST.search, S = M.SEARCH, sp = 1.8, pos = i => [X + (i % 4 - 1.5) * sp, (Math.floor(i / 4) - 1.5) * sp];
    const gd = asm('grid', root, { title: "Các khả năng", sub: `${S.n} chỗ mà đáp án có thể nằm` });
    slab(gd, 8, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Không gian vấn đề" });
    for (let i = 0; i < S.n; i++) { const [x, z] = pos(i); slab(gd, 1.3, 0.9, 1.3, [x, 0.45, z], { name: "Một đáp án khả dĩ" }); }
    const ld = asm('lids', root, { title: "Lần kiểm tra", sub: "mỗi nắp được nhấc lên là một khả năng đã thử" });
    const lids = Array.from({ length: S.n }, () => block(ld, 'paper', "Một cái nắp"));
    const an = asm('answer', root, { title: "Đáp án", sub: "tìm thấy sau khi kiểm tra lần lượt tất cả, hoặc sau vài lần may mắn" });
    const ans = dot(an, { r: 0.36, pal: 'red', name: "Đáp án" }); ans.userData.home = null;
    const hn = asm('hunch', root, { title: "Những chỗ có khả năng cao", sub: "nơi kinh nghiệm bảo hãy tìm trước" });
    const pads = S.likely.map(i => { const m = block(hn, 'blue', "Một chỗ có khả năng cao"); const [x, z] = pos(i); place(m, x - 0.85, x + 0.85, 0.0, 0.08, z - 0.85, z + 0.85); return m; });
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 5.2, -3), () => at.k ? "quy tắc kinh nghiệm: thử những chỗ có khả năng cao trước" : "thuật toán: thử mọi chỗ lần lượt", 'board'),
      live(() => V(X, 4.4, -3), () => `checks: ${M.searchOpen(at.k, at.u)}${M.searchOpen(at.k, at.u) === (at.k ? M.HEU_CHECKS : M.ALG_CHECKS) ? ": tìm thấy" : ''}`, 'mark'));
    ups.push(s => {
      at = M.part(s, 'search', 2);
      const order = M.searchOrder(at.k), c = smooth(0.06, 0.72, at.u) * order.length, shut = 1 - smooth(0.86, 0.97, at.u);
      lids.forEach((m, i) => {
        const [x, z] = pos(i), j = order.indexOf(i), up = j < 0 ? 0 : smooth(j, j + 0.6, c) * shut; place(m, x - 0.7, x + 0.7, 0.92 + 1.3 * up, 1.08 + 1.3 * up, z - 0.7, z + 0.7);
        // the answer rises out of its box as its lid comes off
        if (i === S.target) { ans.position.set(x, 0.5 + 0.9 * up, z); ans.visible = up > 0.1; }
      });
      pads.forEach(m => { m.visible = at.k === 1 && shut > 0.05; });
    });
  }

  // ---------- 2.2 the gambler's fallacy: a run of heads, and the next flip still 50% ----------
  {
    const X = ST.coins, F = M.FLIPS, cx = i => X - 9 + i * 1.4;
    slab(root, 12.4, 0.3, 3, [X - 4.1, -0.15, 0], { pal: 'base', tone: 'faint', name: "Bảng số liệu" });
    const cs = asm('coins', root, { title: "Các lần tung đồng xu công bằng", sub: "đỏ là ngửa, xanh lam là sấp" });
    const coins = [...F].map(c => { const m = part(cs, cyl(0.5, 0.12, 36), { pal: c === 'H' ? 'red' : 'blue', name: c === 'H' ? "Mặt ngửa" : "Mặt sấp" }); m.userData.home = null; return m; });
    const B = graphBoard(root, { at: [X + 4.2, 0, 0], x: [0, 2], y: [0, 1], unit: [1.6, 5], grid: [0, 0.25], ticks: [1, 0.5] });
    const ch = asm('chance', root, { title: "Xác suất ở lần tung tiếp theo", sub: "đồng xu không có trí nhớ" });
    const bh = block(ch, 'red', "Lần tung tiếp theo: ngửa"), bt = block(ch, 'blue', "Lần tung tiếp theo: sấp");
    { const a = B.P(0.2, 0), b = B.P(0.9, M.P_HEADS); place(bh, a.x, b.x, a.y, b.y, 0, 0.3); const c = B.P(1.1, 0), d = B.P(1.8, 1 - M.P_HEADS); place(bt, c.x, d.x, c.y, d.y, 0, 0.3); }
    let n = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'chance' }), mark('heads', () => B.P(0.55, 0).add(V(0, -0.35, 0.3)), 'tick'), mark('tails', () => B.P(1.45, 0).add(V(0, -0.35, 0.3)), 'tick'),
      mark("lần tung tiếp theo", () => B.P(1, 1).add(V(0, 0.5, 0)), 'board'),
      ...[...F].map((c, i) => live(() => n > i ? V(cx(i), 0.7, 0.4) : null, () => c, 'tick')),
      live(() => n ? V(X - 4.1, 3.6, 0) : null, () => `chuỗi: ${M.runOf(n)} ${F[n - 1] === 'H' ? 'heads' : 'tails'} liên tiếp`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'coins'), out = 1 - smooth(0.92, 0.99, u), c = smooth(0.04, 0.86, u) * F.length;
      n = M.flipsLanded(u);
      coins.forEach((m, i) => { const g = Math.min(Math.max(c - i, 0), 1); m.visible = g > 0.01 && out > 0.02; m.position.set(cx(i), 0.06 + 3.4 * (1 - g) ** 2 * (g < 1 ? 1 : 0), 0); m.rotation.x = 3 * TAU * (1 - g); m.scale.setScalar(Math.max(out, 0.01)); });
    });
  }

  // ---------- 2.3 working memory: a central executive directing its helpers ----------
  {
    const X = ST.wm, LX = X - 5, PX = X + 5, Y = 2.2;
    const lt = asm('ltm2', root, { title: "Trí nhớ dài hạn", sub: "thứ mà trí nhớ làm việc lấy từ đó và bổ sung vào đó" });
    slab(lt, 15, 0.5, 3.6, [X, -0.25, 0], { pal: 'base', tone: 'lo', name: "Trí nhớ dài hạn" });
    const ex = asm('exec', root, { title: "Bộ điều hành trung tâm", sub: "điều hướng sự chú ý và phối hợp các bộ phận còn lại" });
    slab(ex, 4, 1.3, 2, [X, 5.6, 0], { pal: 'red', name: "Bộ điều hành trung tâm" });
    const lp = asm('loop', root, { title: "Vòng lặp âm vị", sub: "giữ âm thanh lời nói bằng cách đọc đi đọc lại" });
    part(lp, ring(1.2, 0.07), { pal: 'dark', tone: 'hi', name: "Vòng lặp âm vị", pos: [LX, Y, 0] });
    const sounds = swarm(lp, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "Một từ đang được nhắc lại", o: [LX, Y, 0], r: 2 });
    const pd = asm('pad', root, { title: "Bảng phác thị giác không gian", sub: "giữ hình ảnh và vị trí của sự vật" });
    part(pd, box(3.4, 2.4, 0.2, 0.04), { pal: 'board', tone: 'lo', name: "Bảng phác thị giác không gian", pos: [PX, Y, 0] });
    const pen = dot(pd, { r: 0.18, pal: 'blue', name: "Một hình ảnh đang được giữ" }); pen.userData.home = null;
    const bf = asm('buffer', root, { title: "Bộ đệm giai đoạn", sub: "gắn âm thanh, hình ảnh và ký ức thành một giai đoạn thống nhất" });
    slab(bf, 2.2, 1.6, 1.6, [X, Y, 0], { name: "Bộ đệm giai đoạn" });
    [LX, X, PX].forEach(x => setRod(rod(ex, { r: 0.04, pal: 'dark', name: "Một liên kết" }), V(X + (x - X) * 0.25, 4.95, 0), V(x, Y + 1.3, 0)));
    const ar = arrow(ex, 'red', { r: 0.07, head: 0.45, headR: 0.22, name: "Chú ý" });
    let at = { k: 0, u: 0 };
    labels.push(mark("bộ điều hành trung tâm", () => V(X, 7.0, 0), 'board'), mark("vòng lặp âm vị", () => V(LX, Y - 1.9, 1), 'tick'), mark("bảng phác thị giác không gian", () => V(PX, Y - 1.9, 1), 'tick'),
      mark("bộ đệm giai đoạn", () => V(X, Y - 1.5, 1), 'tick'), mark("trí nhớ dài hạn", () => V(X + 5.8, -0.9, 1.9), 'tick'),
      live(() => V(lerp(X, at.k ? PX : LX, 0.8), 4.3, 0.8), () => `chú ý → ${M.WM[at.k].name.toLowerCase()}`, "vec red"));
    ups.push(s => {
      at = M.part(s, 'wm', 2);
      const u = M.U(s, 'wm'), A = V(X + (at.k ? 1.4 : -1.4), 5.0, 0.4), B = V(at.k ? PX - 0.4 : LX + 0.4, Y + 1.5, 0.4);
      setArrow(ar, A, B.sub(A), ends(at.u, 0.12));
      sounds.begin(); for (let i = 0; i < 5; i++) { const a = TAU * (2 * u + i / 5); sounds.put(LX + 1.2 * Math.cos(a), Y + 1.2 * Math.sin(a), 0); } sounds.end();
      pen.position.set(PX + 1.2 * Math.sin(TAU * 2 * u), Y + 0.8 * Math.sin(TAU * 4 * u), 0.2);
    });
  }

  // ---------- 2.4 chunking: twelve letters regroup into four chunks that fit the span ----------
  {
    const X = ST.chunk, L = M.LETTERS, Y = 1.8;
    const lt = asm('letters', root, { title: "Mười hai chữ cái", sub: "nhiều hơn mức trí nhớ ngắn hạn giữ được khi xét từng chữ" });
    const blocks = [...L].map(c => block(lt, 'paper', `Chữ cái ${c}`));
    const ck = asm('chunks', root, { title: "Khối", sub: "các đơn vị có nghĩa: FBI, CIA, USA, NBA" });
    const bases = M.CHUNKS.map(() => block(ck, 'red', "Một khối"));
    const spn = asm('span', root, { title: "Phạm vi", sub: `${M.MILLER.span} ± ${M.MILLER.pm} mục (Miller, ${M.MILLER.year})` });
    const slots = Array.from({ length: M.MILLER.span }, (_, i) => { slab(spn, 1.1, 0.12, 1.1, [X + (i - 3) * 1.4, -0.06, -2.6], { pal: 'base', tone: 'lo', name: "Một ô trong trí nhớ ngắn hạn" }); return block(spn, 'blue', "Một ô đã đầy"); });
    const xs = (i, w) => lerp(X + (i - 5.5) * 1.15, X + (Math.floor(i / 3) - 1.5) * 3.7 + (i % 3 - 1) * 0.95, w);
    let w = 0;
    labels.push(...[...L].map((c, i) => live(() => V(xs(i, w), Y, 0.5), () => `<b>${c}</b>`, 'mark')),
      live(() => V(X, 4.4, 0), () => w < 0.5 ? `${L.length} chữ cái: nhiều hơn ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} khối: nằm trong phạm vi`, 'board'),
      mark("trí nhớ ngắn hạn", () => V(X - 6.4, 0.2, -2.6), 'tick'));
    ups.push(s => {
      w = M.chunkW(M.U(s, 'chunk'));
      blocks.forEach((m, i) => { const x = xs(i, w); place(m, x - 0.4, x + 0.4, Y - 0.4, Y + 0.4, -0.4, 0.4); });
      bases.forEach((m, c) => { const x = X + (c - 1.5) * 3.7; m.visible = w > 0.02; place(m, x - 1.5 * w, x + 1.5 * w, Y - 0.62, Y - 0.45, -0.6, 0.6); });
      const full = w < 0.5 ? M.MILLER.span : M.CHUNKS.length;
      slots.forEach((m, i) => { const x = X + (i - 3) * 1.4; m.visible = i < full; place(m, x - 0.45, x + 0.45, 0.02, 0.32, -3.05, -2.15); });
    });
  }

  // ---------- 2.4 the serial position curve (hypothetical data), then the recency effect lost to a delay ----------
  {
    const X = ST.serial, S = M.SERIAL, n = S.now.length;
    const B = graphBoard(root, { at: [X - 6.4, 0, 0], x: [0, 16], y: [0, 100], unit: [0.8, 0.06], grid: [1, 10], ticks: [5, 20] });
    const nw = asm('now', root, { title: "Nhớ lại ngay", sub: "hiệu ứng đầu và hiệu ứng gần nhất (dữ liệu giả định)" });
    const br = bars(B, nw, n, { pal: 'red', name: "Nhớ lại ngay", depth: 0.2, opacity: 1 });
    const lt = asm('late', root, { title: "Nhớ lại sau một khoảng trễ", sub: "30 giây đếm lùi" });
    const lc = liveCurve(B, lt, { pal: 'blue', name: "Nhớ lại sau một khoảng trễ", r: 0.06, lift: 0.3 });
    const lateAt = x => { const i = Math.min(Math.max(Math.floor(x - 1), 0), n - 2), f = x - 1 - i; return lerp(S.late[i], S.late[i + 1], Math.min(Math.max(f, 0), 1)); };
    let p = M.serialU(0);
    labels.push(...B.tickLabels({ xName: "vị trí trong danh sách", yName: "% nhớ lại" }),
      live(() => p.grow > 0.15 ? B.P(2.2, 90) : null, () => 'primacy', "vec red"), live(() => p.grow > 0.95 ? B.P(14, 98) : null, () => 'recency', "vec red"),
      live(() => p.late > 0.6 ? B.P(13.6, 48).add(V(0, 0, 0.3)) : null, () => "sau một khoảng trễ", "vec blue"));
    ups.push(s => {
      p = M.serialU(M.U(s, 'serial'));
      const c = p.grow * n, out = 1 - smooth(0.93, 0.99, M.U(s, 'serial'));
      br.set(S.now.map((v, i) => [i + 0.6, i + 1.4, v * smooth(i, i + 1, c) * out]));
      lc.visible = p.late > 0.02; if (lc.visible) lc.set(lateAt, 1, 1 + (n - 1) * p.late);
    });
  }

  // ---------- 2.5 short-term memory with rehearsal blocked: recall falls within seconds (an illustration) ----------
  {
    const X = ST.decay;
    const B = graphBoard(root, { at: [X - 5.9, 0, 0], x: [0, M.DECAY.max], y: [0, 100], unit: [0.65, 0.06], grid: [3, 10], ticks: [3, 20] });
    const sc = asm('stmcurve', root, { title: "Nhớ lại khi không nhắc lại", sub: "dạng đường cong do Peterson và Peterson (1959) tìm ra; giá trị minh họa" });
    curve(B, sc, M.recallAt, 0, M.DECAY.max, { pal: 'red', name: "Nhớ lại khi không nhắc lại", r: 0.06 });
    const nw = asm('delay', root, { title: "Khoảng trễ", sub: "số giây dùng để đếm lùi từng ba" });
    const pt = dot(nw, { r: 0.18, pal: 'red', name: "Khả năng nhớ ở khoảng trễ này" }); pt.userData.home = null;
    const cur = rod(nw, { r: 0.025, pal: 'dark', name: "Khoảng trễ" });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "số giây trễ", yName: "% nhớ lại" }), live(() => pt.position.clone().add(V(0.5, 0.5, 0)), () => `${Math.round(M.recallAt(t))}%`, "vec red"));
    ups.push(s => { t = M.decayT(M.U(s, 'decay')); pt.position.copy(B.P(t, M.recallAt(t), 0.12)); setRod(cur, B.P(t, 0, 0.05), B.P(t, 100, 0.05)); });
  }

  // ---------- 2.6 context-dependent memory: recall is best where you learned (hypothetical counts) ----------
  {
    const X = ST.context, C = M.CTX;
    const B = graphBoard(root, { at: [X - 5.5, 0, 0], x: [0, 5], y: [0, 15], unit: [2.2, 0.4], grid: [0, 1], ticks: [5, 5] });
    const wt = asm('water', root, { title: "Dưới nước", sub: "thợ lặn học hoặc nhớ lại bên dưới mặt nước" });
    part(wt, box(4.2, 6.4, 1.2, 0.04), { name: "Dưới nước", mat: shadeMat('blue', { opacity: 0.12 }), pos: [B.P(3.7, 0).x, 3.2, -0.7] });
    const sm = asm('same', root, { title: "Cùng nơi", sub: "kiểm tra ở nơi các từ được học" });
    const df = asm('diff', root, { title: "Khác nơi", sub: "kiểm tra ở bối cảnh còn lại" });
    const xs = [[0.5, 1.4], [1.6, 2.5], [2.9, 3.8], [4.0, 4.9]], same = C.map(c => c.learn === c.test);
    const rb = bars(B, sm, 2, { pal: 'red', name: "Nhớ lại ở cùng nơi", depth: 0.3, opacity: 1 }), bb = bars(B, df, 2, { pal: 'blue', name: "Nhớ lại ở nơi khác", depth: 0.3, opacity: 1 });
    let g = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "số từ nhớ lại" }),
      mark("học trên cạn", () => B.P(1.5, 0).add(V(0, -0.5, 0.3)), 'tick'), mark("học dưới nước", () => B.P(3.9, 0).add(V(0, -0.5, 0.3)), 'tick'),
      ...C.map((c, i) => live(() => g > 0.9 ? B.P((xs[i][0] + xs[i][1]) / 2, c.words).add(V(0, 0.4, 0.3)) : null, () => `${c.words}`, same[i] ? "vec red" : "vec blue")),
      ...C.map((c, i) => mark(`test: ${c.test === 'land' ? 'land' : 'water'}`, () => B.P((xs[i][0] + xs[i][1]) / 2, 0).add(V(0, 0.4, 0.4)), 'tick')));
    ups.push(s => {
      g = M.ctxGrow(M.U(s, 'context'));
      const r = (want) => C.map((c, i) => same[i] === want ? [xs[i][0], xs[i][1], c.words * g] : null).filter(Boolean);
      rb.set(r(true)); bb.set(r(false));
    });
  }

  // ---------- 2.7 the Ebbinghaus forgetting curve: savings on relearning, on a log scale of time ----------
  {
    const X = ST.forget, lx = h => Math.log10(h) + 0.6;
    const B = graphBoard(root, { at: [X - 5.8, 0, 0], x: [0, 3.6], y: [0, 100], unit: [3.2, 0.06], grid: [0, 10], ticks: [1, 20] });
    const eb = asm('ebb', root, { title: "Mức tiết kiệm khi học lại", sub: "Ebbinghaus, 1885: các danh sách âm tiết vô nghĩa của chính ông" });
    const pts = M.EBB.map(([h, v]) => { const m = dot(eb, { r: 0.15, pal: 'red', name: "Mức tiết kiệm ở khoảng thời gian này" }); m.position.copy(B.P(lx(h), v, 0.1)); return m; });
    const lc = liveCurve(B, eb, { pal: 'red', name: "Đường cong lãng quên", r: 0.05 });
    const at = x => { const P = M.EBB.map(([h, v]) => [lx(h), v]); for (let i = 0; i < P.length - 1; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / (P[i + 1][0] - P[i][0])); return P[P.length - 1][1]; };
    let k = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "% tiết kiệm" }),
      ...M.EBB.map(([h], i) => mark(M.EBB_T[i], () => B.P(lx(h), 0).add(V(0, i % 2 ? -0.75 : -0.35, 0.2)), 'tick')),
      mark("thời gian kể từ lúc học (thang logarit)", () => B.P(1.8, 0).add(V(0, -1.3, 0)), 'axis'),
      live(() => k ? B.P(lx(M.EBB[k - 1][0]), M.EBB[k - 1][1]).add(V(0.4, 0.55, 0.2)) : null, () => `${M.EBB[k - 1][1]}%`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'forget'), c = smooth(0.05, 0.75, u) * M.EBB.length, out = 1 - smooth(0.92, 0.99, u);
      k = out > 0.5 ? M.ebbShown(u) : 0;
      pts.forEach((m, i) => { m.visible = c > i && out > 0.02; m.scale.setScalar(Math.max(smooth(i, i + 0.3, c) * out, 0.01)); });
      const x0 = lx(M.EBB[0][0]), xe = lerp(x0, lx(M.EBB[M.EBB.length - 1][0]), Math.min(Math.max((c - 1) / (M.EBB.length - 1), 0), 1));
      lc.visible = xe > x0 + 0.01 && out > 0.02; if (lc.visible) lc.set(at, x0, xe);
    });
  }

  // ---------- 2.7 interference: old learning pushes forward, new learning reaches back ----------
  {
    const X = ST.interfere, AX = X - 4, BX = X + 4, n = M.LIST;
    slab(root, 18, 0.3, 4.4, [X, -0.15, 0], { pal: 'base', tone: 'faint', name: "Thời gian" });
    const card = (lst, x, i, pal) => { const m = part(lst, box(1.1, 1.5, 0.12, 0.03), { name: `Một từ trong danh sách ${pal === 'blue' ? 'A' : 'B'}`, mat: fader(pal) }); m.userData.home = null; m.position.set(x + (i % 3 - 1) * 1.3, 1.1 + Math.floor(i / 3) * 1.8, 0); return m; };
    const la = asm('listA', root, { title: "Danh sách A", sub: "được học trước" }), lb = asm('listB', root, { title: "Danh sách B", sub: "được học sau" });
    const A = Array.from({ length: n }, (_, i) => card(la, AX, i, 'blue')), Bc = Array.from({ length: n }, (_, i) => card(lb, BX, i, 'red'));
    const pl = asm('pull', root, { title: "Nhiễu", sub: "một danh sách làm rối việc nhớ danh sách kia" });
    const fw = arrow(pl, 'blue', { r: 0.08, head: 0.5, headR: 0.25, name: "Nhiễu xuôi" }), bw = arrow(pl, 'red', { r: 0.08, head: 0.5, headR: 0.25, name: "Nhiễu ngược" });
    const hit = [1, 3];   // the two words lost on the tested list
    let at = { k: 0, u: 0 };
    labels.push(mark("học danh sách A", () => V(AX, -0.7, 2.4), 'tick'), mark("học danh sách B", () => V(BX, -0.7, 2.4), 'tick'),
      live(() => V(at.k ? AX : BX, 5.4, 0), () => 'tested', 'board'),
      live(() => V(X, 6.4, 0), () => `${M.INTERFERE[at.k].name}: ${M.INTERFERE[at.k].text}`, 'board'));
    ups.push(s => {
      at = M.part(s, 'interfere', 2);
      const e = ends(at.u, 0.1), push = smooth(0.15, 0.5, at.u), lose = smooth(0.45, 0.7, at.u) * (1 - smooth(0.88, 0.98, at.u));
      setArrow(fw, V(AX + 2.1, 3.9, 0.4), V(3.6 * push + 0.01, 0, 0), at.k === 0 ? e : 0);
      setArrow(bw, V(BX - 2.1, 3.9, 0.4), V(-3.6 * push - 0.01, 0, 0), at.k === 1 ? e : 0);
      const victim = at.k ? A : Bc;
      [A, Bc].forEach(L => L.forEach((m, i) => setFade(m, L === victim && hit.includes(i) ? 1 - 0.85 * lose : 1)));
    });
  }

  // ---------- 2.7 the misinformation effect: one verb, and a week later broken glass that was never there ----------
  {
    const X = ST.loftus, G = M.GLASS;
    slab(root, 7, 0.3, 3, [X - 6.4, -0.15, 0], { pal: 'base', tone: 'faint', name: "Con đường" });
    const cr = asm('cars', root, { title: "Đoạn phim", sub: "một vụ va chạm xe, không có kính vỡ trong đó" });
    const car = pal => { const g = new THREE.Group(); cr.add(g); part(g, box(1.8, 0.6, 0.9, 0.08), { pal, name: "Một chiếc xe", pos: [0, 0.45, 0] }); part(g, box(1.0, 0.45, 0.8, 0.08), { pal, name: "Một chiếc xe", pos: [-0.1, 0.95, 0] }); return g; };
    const c1 = car('paper'), c2 = car('dark');
    const B = graphBoard(root, { at: [X - 1.2, 0, 0], x: [0, 3.6], y: [0, 40], unit: [2.0, 0.14], grid: [0, 5], ticks: [1, 10] });
    const gl = asm('glass', root, { title: "‘Bạn có thấy kính vỡ nào không?’", sub: "một tuần sau; không hề có (Loftus và Palmer, 1974)" });
    const br = bars(B, gl, 1, { pal: 'red', name: "Được hỏi ‘đâm sầm’: trả lời có", depth: 0.3, opacity: 1 }), bb = bars(B, gl, 2, { pal: 'blue', name: "Được hỏi ‘va’, hoặc không hỏi về tốc độ: trả lời có", depth: 0.3, opacity: 1 });
    const pc = g => 100 * g.yes / g.n;
    let gr = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "% trả lời có" }),
      ...G.map((g, i) => mark(g.verb === 'no speed question' ? "không hỏi<br>về tốc độ" : `‘${g.verb}’`, () => B.P(0.6 + i * 1.2, 0).add(V(0, -0.45, 0.3)), 'tick')),
      ...G.map((g, i) => live(() => gr > 0.9 ? B.P(0.6 + i * 1.2, pc(g)).add(V(0, 0.4, 0.3)) : null, () => `${g.yes} of ${g.n}`, i ? "vec blue" : "vec red")));
    ups.push(s => {
      const u = M.U(s, 'loftus'), hitT = smooth(0.05, 0.3, u), bump = smooth(0.3, 0.4, u);
      c1.position.set(X - 9.4 + 2.2 * hitT - 0.4 * bump, 0, 0); c2.position.set(X - 3.4 - 2.2 * hitT + 0.4 * bump, 0, 0);
      c1.rotation.y = 0.25 * bump; c2.rotation.y = -0.2 * bump;
      gr = smooth(0.35, 0.7, u) * (1 - smooth(0.92, 0.99, u));
      br.set([[0.2, 1.0, pc(G[0]) * gr]]); bb.set([[1.4, 2.2, pc(G[1]) * gr], [2.6, 3.4, pc(G[2]) * gr]]);
    });
  }

  // ---------- 2.8 Spearman's g: every test score stands on one shared ability, plus its own ----------
  {
    const X = ST.g, A = M.ABIL, cx = i => X - 4.5 + i * 3;
    const ts = asm('tests', root, { title: "Bốn bài kiểm tra", sub: "những điểm số đều tương quan với nhau" });
    slab(ts, 13, 0.3, 3, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Một bộ bài kiểm tra" });
    const gp = asm('gpart', root, { title: "g, trí thông minh chung", sub: "năng lực mà mọi bài kiểm tra đều dựa vào (Spearman, 1904)" });
    const gs = A.map(() => block(gp, 'red', "g: trí thông minh chung"));
    const band = rod(gp, { r: 0.05, pal: 'red', name: "g, chung cho cả bốn" });
    const sp = asm('spart', root, { title: "s, các năng lực riêng", sub: "phần mà mỗi bài kiểm tra đo ngoài g (minh họa)" });
    const ss = A.map(a => block(sp, 'blue', `s: riêng cho ${a.name}`));
    let p = M.gU(0);
    labels.push(...A.map((a, i) => mark(a.name, () => V(cx(i), -0.5, 1.8), 'tick')),
      live(() => p.g > 0.5 ? V(X - 7.2, M.G_H * p.g * (1 - p.out) * 0.5, 0) : null, () => "<i>g</i>", "vec red"),
      live(() => p.s > 0.5 ? V(cx(2), M.G_H + A[2].s + 0.5, 0) : null, () => "<i>s</i>", "vec blue"));
    ups.push(s => {
      p = M.gU(M.U(s, 'g'));
      const o = 1 - p.out, h = M.G_H * p.g * o;
      gs.forEach((m, i) => { m.visible = h > 0.01; place(m, cx(i) - 0.8, cx(i) + 0.8, 0, h, -0.8, 0.8); });
      ss.forEach((m, i) => { const t = A[i].s * p.s * o; m.visible = t > 0.01; place(m, cx(i) - 0.8, cx(i) + 0.8, h + 0.02, h + 0.02 + t, -0.8, 0.8); });
      setRod(band, V(cx(0) - 1.3, h, 0.85), V(cx(3) + 1.3, h, 0.85)); band.visible = h > 0.05;
    });
  }

  // ---------- 2.8 the normal curve of IQ scores: 68, 95 and 99.7 percent within one, two and three SDs ----------
  {
    const X = ST.normal, I = M.IQ;
    const B = graphBoard(root, { at: [X - 10, 0, 0], x: [40, 160], y: [0, 0.028], unit: [0.1, 220], grid: [15, 0], ticks: [15, 1] });
    const cv = asm('curve', root, { title: "Đường cong chuẩn", sub: `Điểm IQ: trung bình ${I.mean}, độ lệch chuẩn ${I.sd}` });
    curve(B, cv, M.pdf, 40, 160, { pal: 'ink', name: "Phân bố điểm số", r: 0.05 });
    const bd = asm('band', root, { title: "Trong phạm vi k độ lệch chuẩn", sub: "68%, 95% và 99.7% số điểm" });
    const rg = region(B, bd, { pal: 'red', opacity: 0.35, name: "Điểm số trong khoảng" });
    let at = { k: 0, u: 0 };
    labels.push(...[55, 70, 85, 100, 115, 130, 145].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.35, 0)), 'tick')), mark("Điểm IQ", () => B.P(160, 0).add(V(0.4, 0.3, 0)), 'axis'),
      live(() => V(X - 4, 7.0, 0.2), () => `${I.mean} ± ${M.BANDS[at.k].k * I.sd}: ${M.BANDS[at.k].pct}% số điểm`, "vec red"));
    ups.push(s => {
      at = M.part(s, 'normal', 3);
      const w = M.BANDS[at.k].k * I.sd * smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u)) + 0.01;
      rg.set(() => 0, M.pdf, I.mean - w, I.mean + w);
    });
  }

  // ---------- 2.8 reliability and validity: three sets of darts ----------
  {
    const X = ST.target, T = M.TARGETS, cx = i => X - 6.5 + i * 6.5, Y = 3.2, n = M.DARTS;
    const tg = asm('targets', root, { title: "Ba bài kiểm tra", sub: "hồng tâm là điều mỗi bài kiểm tra nhằm đo" });
    T.forEach((t, i) => {
      [[2.3, 'paper'], [1.55, 'base'], [0.8, 'paper'], [0.32, 'ink']].forEach(([r, pal], j) => part(tg, cyl(r, 0.12, 64).rotateX(Math.PI / 2), { pal, tone: j ? 'lo' : 'mid', name: j === 3 ? "Giá trị thật" : "Một bài kiểm tra", pos: [cx(i), Y, j * 0.03] }));
      setRod(rod(tg, { r: 0.06, pal: 'dark', name: "Một giá đỡ" }), V(cx(i), 0, -0.2), V(cx(i), Y - 2.3, -0.2));
    });
    const dt = asm('darts', root, { title: "Điểm số", sub: "các phép đo lặp lại của cùng một thứ" });
    const gauss = () => { let a = 0; for (let k = 0; k < 4; k++) a += rand(); return (a - 2) / 0.58; };
    const hits = T.map(t => Array.from({ length: n }, () => [t.c[0] + t.sp * gauss() * 0.5, t.c[1] + t.sp * gauss() * 0.5]));
    const darts = T.map(() => Array.from({ length: n }, () => { const m = dot(dt, { r: 0.16, pal: 'red', name: "Một điểm số" }); m.userData.home = null; return m; }));
    labels.push(...T.map((t, i) => mark(t.name, () => V(cx(i), Y - 3.0, 0.4), 'board')));
    ups.push(s => {
      const u = M.U(s, 'target'), out = 1 - smooth(0.93, 0.99, u);
      T.forEach((t, i) => darts[i].forEach((m, j) => {
        const g = smooth(0.03 + i * 0.29 + j * 0.04, 0.06 + i * 0.29 + j * 0.04, u), [hx, hy] = hits[i][j];
        m.visible = g > 0.01 && out > 0.02; m.position.set(cx(i) + hx, Y + hy, 0.25 + 3 * (1 - g)); m.scale.setScalar(Math.max(out, 0.01));
      }));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
