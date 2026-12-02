// The figure for the Indigenous Americas, 1000 BCE–1980 CE: one scene per page along +x, the camera flying between them.
// Colour code. The cover (the Americas): each work's pin rises when the clock reaches its date, red once it has.
// Mesa Verde: red the noon sun and its light, blue the round kivas. Yaxchilán: red the carved lintels (one lifted to show
// its underside), blue the Usumacinta. Machu Picchu: red the terrace's layered fill, blue the rain draining through it.
// The bandolier bag: red the bag, blue the trade-glass beads sewn on. The elk hide: red the Sun Dance at the centre,
// blue the riders of the hunt around it. The headdress: red the quetzal feathers, blue the cotinga band. Cusco: red the
// Inka walls, blue the Spanish convent built on them. The maize cob: red the kernels raised, blue the punch that raises
// them. The tunic: red the squares as they are woven. The black-on-black pot: red the polished body, blue the matte
// design. The Templo Mayor: red Huitzilopochtli's shrine and the Coyolxauhqui Stone, blue Tlaloc's shrine. The mask:
// red the inner face, blue the strings. Chavín: red the Lanzón, blue the pilgrim's way through the galleries. The
// Serpent Mound: red the serpent, blue the summer solstice sunset its head points to. Every loop closes on its run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, liveTube, V, TONE } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import { ground, stepped, walls, gable, panel, guide, outline, mark as pt, patch, mannequin, pose, grow } from '../art.js';
import { work } from '../works.js';
import * as M from './model.js';

export const ST = { map: 0, mesa: 60, yax: 84, machu: 108, bag: 132, hide: 150, head: 170, cusco: 192, maize: 216, tunic: 234, pot: 252, templo: 272, mask: 296, chavin: 314, serpent: 342 };
const TAU = 2 * Math.PI;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const T1 = V(), T2 = V();

// where each map sits (the crop is centred on [x, 0, 0]), so pages.js can aim at it
export const MAPAT = {
  map: { key: 'atlantic', x: ST.map, width: 63, crop: [-128, -58, -22, 56] },
};
function placeOf(name) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, c = o.crop || [...m.lon, ...m.lat];
  return { o, k, at: [o.x - ((c[0] + c[1]) / 2 - lonC) * cosR * k, 0, ((c[2] + c[3]) / 2 - latC) * k], cosR, lonC, latC };
}
const mapOf = (root, name) => { const p = placeOf(name); return hexMap(root, p.o.key, { at: p.at, width: p.o.width, crop: p.o.crop, name: "陸地" }); };
// a scene's turntable: a low drum the object stands on, and the group that turns
function turntable(root, X, { r = 1.6, name = "底座" } = {}) {
  part(root, cyl(r, 0.2, 48), { pal: 'base', tone: 'lo', name, pos: [X, 0.1, 0] });
  const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g); return g;
}
const fade = (m, a) => { if (!m.material.uniforms) return; m.material.uniforms.uOpacity.value = a; m.material.transparent = a < 1; m.visible = a > 0.01; };
const own = m => { m.material = m.material.clone(); return m; };
// a flat outline ([x, y] points) extruded d deep, centred on z: a silhouette, a leaf, a feather, a beak in profile
const flat = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
// a tapered block (a talud tier, a sloping frieze): w × h × d at the bottom, the top scaled by kx and kz. half: it runs
// from x = 0 to x = w with its x = 0 face vertical (the cut face of a building cut in half)
function frustum(w, h, d, kx, kz = kx, half = false) {
  const g = new THREE.BoxGeometry(w, h, d); if (half) g.translate(w / 2, 0, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) * kx, p.getY(i), p.getZ(i) * kz);
  g.computeVertexNormals(); return g;
}
// many copies of one solid (feathers, rooms' doors, woven squares), as biology/cells' swarm: put(...) between begin()
// and end(); count can then be cut back to show only the first copies
const Q0 = new THREE.Quaternion(), E0 = new THREE.Euler(), M0 = new THREE.Matrix4(), P0 = V(), S0 = V();
function inst(parent, geo, n, { pal = 'paper', tone = 'mid', name }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n); let k = 0;
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() }; parent.add(m);
  m.begin = () => { k = 0; };
  m.put = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx, order = 'XYZ') => { if (k < n) { M0.compose(P0.set(x, y, z), Q0.setFromEuler(E0.set(rx, ry, rz, order)), S0.set(sx, sy, sz)); m.setMatrixAt(k++, M0); } return k; };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; if (!m.boundingSphere) m.computeBoundingSphere(); };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover: the unit's fourteen works, each rising at its site when the clock reaches its date ----------
  {
    const map = mapOf(root, 'map');
    const pins = Object.entries(M.SITE).map(([n, [lo, la]]) => {
      const w = work(+n), g = asm(`w${n}`, root, { title: w.title.replace(/,.*| \(.*/, ''), sub: `${w.culture || w.place} · ${w.date}` });
      return { n: +n, w, pin: map.pin(g, lo, la, { pal: 'red', name: w.title, s: 1.8 }) };
    });
    let year = M.MAP.from;
    const SHORT = { 153: "查文德萬塔爾", 154: "梅薩維德", 155: "亞克奇蘭", 156: "大蛇丘", 157: "大神廟", 158: "羽毛頭冠", 159: "庫斯科", 160: "玉米穗軸", 161: "馬丘比丘", 162: "全托卡普束腰外衣", 163: "肩帶袋", 164: "變形面具", 165: "彩繪麋鹿皮", 166: "黑底黑紋陶器" };
    // labels set out in the sea beside their pins: the Andean and Mexican ones to the west, the eastern ones to the east
    const NUDGE = { 153: [-5.4, -1.4], 162: [-5.4, -0.4], 161: [-5.4, 0.5], 159: [-5.4, 1.4], 160: [-5.4, 2.4], 157: [-4.4, -0.5], 158: [-4.4, 0.6], 155: [2.8, 0], 154: [-3.8, -0.2], 166: [-3.8, 0.8], 165: [-3.4, -0.6], 164: [3.4, -0.4], 156: [2.6, 0.4], 163: [2.8, -0.2] };
    labels.push(...pins.map(({ n, w }) => mark(`${n}. ${SHORT[n]}`, () => year >= w.y[0] ? map.P(...M.SITE[n], 0.9).add(V(NUDGE[n][0], 0, NUDGE[n][1])) : null, 'axis')),
      { ...mark('', () => map.P(-118, -12, 0.2), 'board'), text: () => M.fmtYear(year) });
    ups.push(s => {
      year = M.mapYear(M.U(s, 'map'));
      for (const p of pins) grow(p.pin, smooth(p.w.y[0] - 40, p.w.y[0] + 40, year));
      map.flush();
    });
  }

  // ---------- 5.1 Mesa Verde: Cliff Palace in its curved alcove, and the noon sun over a year ----------
  // The alcove is a long shallow cave curving back into the cliff: its back wall at z = backZ(x), the lip of the overhang
  // at lipZ(x). Rooms of one to four storeys stand against the back (the Square Tower the tallest), a lower row in front,
  // the Round Tower among them; the kivas are pits sunk into the floor in front, most open today, one roofed. The model's
  // section (ALCOVE: back, lip, underside, the rooms' fronts) holds at the middle, where the sun is drawn.
  {
    const X = ST.mesa, A = M.ALCOVE, HW = 5, SH = 0.68;   // half the alcove's length; one storey
    const backZ = x => A.back + 0.9 * (x / HW) ** 2, lipZ = x => A.lip - 1.2 * (x / HW) ** 2, edgeZ = x => 2.3 - 0.7 * (x / HW) ** 2;
    const arc = (f, x0, x1, dz = 0, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return new THREE.Vector2(x, -(f(x) + dz)); });
    const E = HW + 0.7;
    // a plan outline (between two curves) extruded up from y0 by h: the floor, the cliff below it, the back, the overhang
    const plan = (f0, f1, y0, h, pal, name, holes = [], d0 = 0, d1 = 0) => {
      const s = new THREE.Shape([...arc(f0, -E, E, d0), ...arc(f1, E, -E, d1)]);
      for (const [x, z, r] of holes) { const p = new THREE.Path(); p.absarc(x, -z, r, 0, TAU, true); s.holes.push(p); }
      return part(root, new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 32 }).rotateX(-Math.PI / 2), { pal, tone: 'lo', name, pos: [X, y0, 0] });
    };
    const KIVA = [[-3.2, 0.9], [-1.1, 1.05], [1.4, 0.95], [3.4, 0.7]], KR = 0.5, KD = 0.5;
    plan(backZ, edgeZ, -0.6, 0.6, 'base', "砂岩岩架(凹壁的地面)", KIVA.map(([x, z]) => [x, z, KR]));
    plan(backZ, edgeZ, -2.2, 1.6, 'dark', "凹壁下方的崖面");
    plan(backZ, backZ, -0.6, A.under + 0.7, 'dark', "凹壁後壁", [], -0.8, 0);
    plan(backZ, lipZ, A.under, 0.9, 'dark', "崖壁的懸岩(凹壁的頂部)", [], -0.8, 0);
    // the rooms: a tall back row against the wall, a lower row in front; T-shaped doorways, small windows, roof beams
    const rg = asm('rooms', root, { title: "房間與塔", sub: `約 ${M.MESA.rooms} 間房,供約 ${M.MESA.people} 人居住` });
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const doors = inst(rg, box(1, 1, 0.04, 0.005), 160, { pal: 'ink', tone: 'lo', name: "門道(T 形)" });
    const beams = inst(rg, cyl(0.025, 0.16, 6).rotateX(Math.PI / 2), 160, { pal: 'ink', tone: 'lo', name: "屋頂梁(viga)" });
    doors.begin(); beams.begin();
    const room = (x, z, w, h, d, name) => {
      part(rg, box(w, h, d, 0.015), { pal: 'paper', tone: 'mid', name, pos: [X + x, h / 2, z], ex: [0, 0.3, 0] });
      const zf = z + d / 2 + 0.02;
      for (let s = 0; s < Math.round(h / SH); s++) {
        const y = s * SH;
        // a T door on some storeys (wide at the top, narrow below), a small square window on others
        if ((s + Math.round(x * 3)) % 2 === 0) { doors.put(X + x, y + 0.36, zf, 0, 0, 0, 0.22, 0.09, 1); doors.put(X + x, y + 0.22, zf, 0, 0, 0, 0.12, 0.2, 1); }
        else doors.put(X + x + w * 0.2, y + 0.35, zf, 0, 0, 0, 0.08, 0.08, 1);
      }
      for (let b = 0; b < 3; b++) beams.put(X + x - w * 0.3 + w * 0.3 * b, h - 0.08, zf);
    };
    for (let x = -HW + 0.5; x < HW - 0.5;) {
      const w = 0.45 + 0.3 * rand(), xc = x + w / 2;
      // the Square Tower (four storeys) near the middle; elsewhere one to three storeys at the back
      const tower = Math.abs(xc - 1.9) < w / 2, n = tower ? 4 : 1 + Math.floor(rand() * 3), zb = backZ(xc) + 0.05;
      room(xc, zb + 0.4, w, n * SH, 0.8, tower ? "方塔(四層)" : "房間群(砂岩與泥灰漿)");
      // the front row stops at the model's rooms' front (z = A.room at the middle); two storeys where the sun is drawn
      const zf = backZ(xc) + 1.45;
      if ((rand() < 0.88 || Math.abs(xc - 0.6) < 0.6) && Math.abs(xc + 1.9) > 0.5) room(xc, (zb + 0.85 + zf) / 2, w, Math.abs(xc - 0.6) < 0.6 ? 1.5 * SH : SH * (1 + (rand() < 0.4)), zf - zb - 0.85, "房間群(砂岩與泥灰漿)");
      x += w + 0.04;
    }
    part(rg, cyl(0.32, 3 * SH, 28), { pal: 'paper', tone: 'mid', name: "圓塔", pos: [X - 1.9, 1.5 * SH, backZ(-1.9) + 1.0], ex: [0, 0.3, 0] });
    doors.end(); beams.end();
    // the kivas: round pits with a bench and six pilasters (which held the roof), a hearth and the sipapu; one still roofed
    const kg = asm('kivas', root, { title: "基瓦", sub: `${M.MESA.kivas} 個下沉的圓形房間,用於儀式` });
    KIVA.forEach(([x, z], i) => {
      const wall = own(part(kg, new THREE.CylinderGeometry(KR, KR, KD, 36, 1, true), { pal: 'blue', tone: 'mid', name: "基瓦(kiva)牆(圓形,位於地下)", pos: [X + x, -KD / 2, z] })); wall.material.side = THREE.DoubleSide;
      part(kg, cyl(KR, 0.04, 36), { pal: 'base', tone: 'lo', name: "基瓦(kiva)地面", pos: [X + x, -KD + 0.02, z] });
      for (let p = 0; p < 6; p++) { const a = TAU * p / 6 + 0.3; part(kg, box(0.12, 0.22, 0.1, 0.01), { pal: 'blue', tone: 'mid', name: "壁柱(撐起屋頂)", pos: [X + x + (KR - 0.07) * Math.cos(a), -0.13, z + (KR - 0.07) * Math.sin(a)], rot: [0, -a, 0] }); }
      part(kg, cyl(0.05, 0.03, 12), { pal: 'ink', tone: 'mid', name: "Sipapu(出現之處)", pos: [X + x - 0.18, -KD + 0.05, z - 0.1] });
      part(kg, cyl(0.1, 0.03, 16), { pal: 'dark', tone: 'mid', name: "發源地", pos: [X + x + 0.05, -KD + 0.05, z + 0.12] });
      if (i === 1) {
        part(kg, cyl(KR + 0.05, 0.1, 36), { pal: 'blue', tone: 'mid', name: "基瓦屋頂(以梯子進入)", pos: [X + x, 0.05, z], ex: [0, 0.8, 0] });
        for (const s of [-1, 1]) { const r = rod(kg, { r: 0.022, pal: 'ink', name: "穿過屋頂的梯子" }); setRod(r, V(X + x + s * 0.09, -0.3, z), V(X + x + s * 0.09 + 0.05, 1.0, z - 0.1)); }
      }
    });
    // the sun at noon, high in summer, low in winter; its light either reaches the rooms or meets the overhang
    const sg = asm('sun', root, { title: "正午的太陽", sub: `北緯 ${M.MESA.lat}°:冬至時約 ${Math.round(M.noonAlt(0))}°,夏至時 ${Math.round(M.noonAlt(0.5))}°` });
    const sun = part(sg, new THREE.SphereGeometry(0.35, 24, 16), { pal: 'red', tone: 'lit', name: "正午的太陽" }); sun.userData.home = null;
    const ray = rod(sg, { r: 0.05, pal: 'red', name: "陽光" }); ray.userData.home = null;
    let u0 = 0;
    labels.push(mark('overhang', () => V(X - 3.4, A.under + 1.7, lipZ(-3.4))), mark('kivas', () => V(X + 3.4, 0.3, 1.5), 'axis'), mark('rooms', () => V(X - 3.3, 2.0, backZ(-3.3) + 0.6), 'axis'),
      mark("方塔", () => V(X + 1.9, 4 * SH + 0.3, backZ(1.9) + 0.6), 'axis'),
      { ...mark('', () => V(X - 4, -1.4, 3.0), 'board'), text: () => `${M.monthOf(u0)} · ${M.sunlit(u0) ? "有日照的房間" : "在陰影中的房間"}` });
    ups.push(s => {
      u0 = M.U(s, 'mesa');
      const a = M.noonAlt(u0) * Math.PI / 180, R = 9, tgt = V(X + 0.6, A.roomY, A.room);
      sun.position.set(tgt.x, tgt.y + R * Math.sin(a), tgt.z + R * Math.cos(a));
      // the light ends on the rooms, or on top of the overhang where the line from the sun crosses it
      if (M.sunlit(u0)) setRod(ray, sun.position, tgt);
      else { const top = A.under + 0.9, t = (sun.position.y - top) / (sun.position.y - tgt.y); setRod(ray, sun.position, sun.position.clone().lerp(tgt, t)); }
    });
  }

  // ---------- 5.1 Yaxchilán: Structure 23 on its terrace above the river, Lintel 25 lifted to show its carved underside ----------
  // Structure 23: a long one-room building of three doorways under a sloping upper facade, on a stepped platform with a
  // stair down toward the river; thick walls, so the lintels are deep. Lintel 25 (British Museum) is carved on its
  // underside, its picture taller than wide; lifted and turned upright, it shows the composition: Lady K’ab’al Xook
  // kneeling at the lower right with a bowl, the vision serpent rearing from it up the left, double-headed, a warrior in
  // its upper jaws, glyphs at the top right.
  {
    const X = ST.yax, L = 6.6, D = 2.2, H = 1.5, base = 0.4, T = 0.9;
    const rv = asm('river', root, { title: "烏蘇馬辛塔河", sub: "城市位於河的一處彎曲裡" });
    part(rv, box(14, 0.06, 2.4, 0.02), { pal: 'blue', tone: 'lo', name: "烏蘇馬辛塔河", pos: [X, -0.6, 4.6] });
    ground(root, { at: [X, -0.5, 0.8], w: 12, d: 6, name: "河階地" });
    stepped(root, [[8.4, 3.6, 0.45], [7.4, 2.8, 0.45]], { at: [X, -0.5, -0.4], pal: 'base', name: "平台" });
    for (let i = 0; i < 6; i++) part(root, box(2.4, 0.15 * (i + 1), 0.22, 0.01), { pal: 'base', tone: 'lo', name: "通往河邊的階梯", pos: [X, -0.5 + 0.075 * (i + 1), 1.4 + 0.22 * (6 - i)] });
    const sg = asm('structure', root, { title: "第 23 號建築", sub: `${M.YAX.dedicated} 落成,為卡巴爾·舒克夫人而建` });
    const zf = -0.4 + D / 2, DOOR = [-1.9, 0, 1.9], dw = 1.0;
    // the front wall as piers between three doorways; back and end walls; the medial moulding, the sloping upper facade
    for (const [x0, x1] of [[-L / 2, -1.9 - dw / 2], [-1.9 + dw / 2, -dw / 2], [dw / 2, 1.9 - dw / 2], [1.9 + dw / 2, L / 2]])
      part(sg, box(x1 - x0, H, T, 0.02), { pal: 'paper', tone: 'mid', name: "門口之間的牆墩", pos: [X + (x0 + x1) / 2, base + H / 2, zf - T / 2] });
    part(sg, box(L, H, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "後壁", pos: [X, base + H / 2, zf - D + 0.25] });
    for (const sx of [-1, 1]) part(sg, box(0.5, H, D, 0.02), { pal: 'paper', tone: 'mid', name: "端牆", pos: [X + sx * (L / 2 - 0.25), base + H / 2, zf - D / 2] });
    part(sg, box(L - 0.4, 0.08, D - 0.6, 0.01), { pal: 'dark', tone: 'lo', name: "室內(昏暗)", pos: [X, base + 0.04, zf - D / 2] });
    const y1 = base + H + 0.2;
    part(sg, box(L + 0.3, 0.14, D + 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "中間線腳", pos: [X, y1 + 0.07, zf - D / 2], ex: [0, 0.5, 0] });
    part(sg, frustum(L + 0.1, 0.9, D + 0.1, 0.96, 0.62), { pal: 'paper', tone: 'mid', name: "上層立面(傾斜,原本抹灰泥並彩繪)", pos: [X, y1 + 0.14 + 0.45, zf - D / 2], ex: [0, 0.8, 0] });
    part(sg, box(L + 0.1, 0.1, D * 0.62 + 0.2, 0.02), { pal: 'paper', tone: 'mid', name: "檐口", pos: [X, y1 + 1.09, zf - D / 2], ex: [0, 0.9, 0] });
    // the lintels: stone beams over the doorways, longer than the doorway, as deep as the wall, carved on the underside
    const lg = asm('lintels', root, { title: `第 ${M.YAX.lintels.join(', ')} 號門楣`, sub: "石灰岩,下側有雕刻" });
    const LL = 1.3;
    const lints = DOOR.map((x, i) => {
      const lift = new THREE.Group(); lift.position.set(X + x, base + H + 0.1, zf - T / 2); lg.add(lift);
      const tilt = new THREE.Group(); lift.add(tilt);
      part(tilt, box(LL, 0.2, T, 0.02), { pal: 'red', tone: 'hi', name: `第 ${M.YAX.lintels[i]} 號門楣` }).userData.home = null;
      return { lift, tilt };
    });
    // the carving on Lintel 25's underside: (u, v) across and up the picture once it is turned upright
    const l25 = lints[1], c = (u, v, lift = 0) => V((v - 0.5) * LL * 0.92, -0.1 - lift, -(u - 0.5) * T * 0.92);
    const cg = new THREE.Group(); l25.tilt.add(cg);
    const relief = (u0, v0, u1, v1, pal, name, d = 0.05) => part(cg, box(Math.abs(v1 - v0) * LL * 0.92, d, Math.abs(u1 - u0) * T * 0.92, 0.008), { pal, tone: 'mid', name, pos: c((u0 + u1) / 2, (v0 + v1) / 2, d / 2).toArray() });
    relief(0.6, 0.04, 0.94, 0.36, 'paper', "卡巴爾·舒克夫人,跪著");
    relief(0.64, 0.36, 0.84, 0.5, 'paper', "她的頭,仰望著異象");
    relief(0.58, 0.48, 0.92, 0.58, 'paper', "她的頭飾");
    relief(0.46, 0.22, 0.64, 0.3, 'paper', "她的雙手,捧著碗");
    relief(0.26, 0.1, 0.5, 0.22, 'paper', "盛著沾血紙條的碗");
    const SERP = [[0.38, 0.22], [0.22, 0.3], [0.12, 0.46], [0.16, 0.62], [0.26, 0.72]];
    for (let i = 0; i < SERP.length - 1; i++) { const r = rod(cg, { r: 0.045, pal: 'ink', name: "昂起的幻象蛇" }); setRod(r, c(...SERP[i], 0.04), c(...SERP[i + 1], 0.04)); }
    relief(0.18, 0.7, 0.42, 0.86, 'ink', "蛇的上頭,張著口", 0.07);
    relief(0.04, 0.04, 0.2, 0.16, 'ink', "蛇的第二個頭", 0.07);
    relief(0.44, 0.66, 0.56, 0.8, 'paper', "從蛇口中現身的戰士");
    relief(0.46, 0.8, 0.56, 0.9, 'paper', "戰士的頭與頭盔");
    { const r = rod(cg, { r: 0.02, pal: 'ink', name: "戰士的長矛" }); setRod(r, c(0.6, 0.94, 0.06), c(0.6, 0.6, 0.06)); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) relief(0.66 + 0.1 * i, 0.68 + 0.1 * j, 0.74 + 0.1 * i, 0.76 + 0.1 * j, 'paper', "象形文字(鏡像雕刻)", 0.04);
    cg.traverse(o => { if (o.isMesh) o.userData.home = null; });
    labels.push(mark("第 25 號門楣,其下側", () => l25.lift.getWorldPosition(T1).add(V(0, 0.4 + LL / 2 * l25.lift.scale.x * Math.sin(l25.lift.rotation.z), 0))), mark("烏蘇馬辛塔河", () => V(X + 4.5, -0.3, 4.6), 'axis'));
    ups.push(s => {
      const k = M.liftU(M.U(s, 'yax'));
      l25.lift.position.set(X, base + H + 0.1 + 2.6 * k, zf - T / 2 + 1.8 * k);
      l25.lift.rotation.z = Math.PI / 2 * k; l25.tilt.rotation.x = -Math.PI / 2 * k;
      l25.lift.scale.setScalar(1 + 0.9 * k);
    });
  }

  // ---------- 5.1 Machu Picchu: terraces down the ridge, cut open to their layers, rain draining through ----------
  // The agricultural sector: granite retaining walls stepping down the slope, each terrace's fill shown at its cut end,
  // a stair of stone steps up their side. Above, on the saddle of the ridge, the town: houses of fitted stone with steep
  // gabled (thatched) roofs round a plaza; behind it the sugarloaf of Huayna Picchu.
  {
    const X = ST.machu, n = M.MACHU.terraces, step = 0.9, run = 1.1, Wd = 6;
    ground(root, { at: [X, -0.05, 0.5], w: 12, d: 10, name: "山谷側" });
    const tg = asm('fill', root, { title: "梯田剖面", sub: "石塊、礫石、沙、表土:能排水" });
    const hT = M.LAYERS.reduce((a, l) => a + l.h, 0);
    const tops = [];
    for (let i = 0; i < n; i++) {
      const z = 2.6 - i * run, y0 = i * step - (hT - step);
      // the retaining wall at the front of each terrace, leaning back a little into the slope
      part(root, frustum(Wd, hT, 0.22, 1, 0.7), { pal: 'paper', tone: 'mid', name: "擋土牆(花崗岩)", pos: [X, y0 + hT / 2, z + run / 2] });
      let y = y0;
      M.LAYERS.forEach(L => {
        part(tg, box(Wd - 0.1, L.h, run - 0.2, 0.01), { pal: L.key === 'soil' ? 'red' : L.key === 'stones' ? 'dark' : L.key === 'gravel' ? 'base' : 'paper', tone: 'mid', name: L.name, pos: [X, y + L.h / 2, z - 0.05], ex: [0, 0, 0] });
        y += L.h;
      });
      tops.push({ z, y });
    }
    // the stair up the terraces' west end: a flight of stone steps for each terrace
    for (let i = 1; i < n; i++) for (let j = 0; j < 4; j++) part(root, box(0.5, step * (j + 1) / 4, run / 4, 0.01), { pal: 'base', tone: 'lo', name: "石階", pos: [X - Wd / 2 - 0.3, tops[i - 1].y + step * (j + 1) / 8, tops[i - 1].z + run / 2 - run / 8 - j * run / 4] });
    // the town on the saddle: a plaza, houses of stone with steep gables, a stepped platform (the Intihuatana's hill)
    const top = tops[n - 1], yT = top.y, zT = top.z - run / 2;
    part(root, box(Wd + 2, yT + 0.4, 4.2, 0.03), { pal: 'base', tone: 'lo', name: "山脊的鞍部", pos: [X, (yT - 0.4) / 2, zT - 2.1] });
    part(root, box(3.2, 0.06, 1.6, 0.01), { pal: 'board', tone: 'faint', name: "主廣場", pos: [X - 0.4, yT + 0.03, zT - 1.6] });
    for (const [x, z, w, d, ry] of [[-2.6, -0.8, 1.0, 0.7, 0], [-2.6, -2.2, 1.0, 0.7, 0], [1.9, -0.8, 1.2, 0.7, 0], [2.4, -2.3, 0.7, 1.0, Math.PI / 2], [-0.9, -3.3, 1.1, 0.7, 0], [0.6, -3.3, 1.1, 0.7, 0]]) {
      const g = new THREE.Group(); g.position.set(X + x, yT, zT + z); g.rotation.y = ry; root.add(g);
      part(g, box(w, 0.5, d, 0.01), { pal: 'paper', tone: 'mid', name: "房屋(精密砌合的石材)", pos: [0, 0.25, 0] });
      // the gable walls rise in stone; the roof was thatch on a wooden frame
      gable(g, { at: [0, 0.5, 0], w: d + 0.1, d: w + 0.12, h: 0.55, pal: 'base', name: "陡峭的山形屋頂(茅草)" }).rotation.y = Math.PI / 2;
      part(g, box(0.14, 0.24, 0.03, 0.005), { pal: 'ink', tone: 'lo', name: "梯形門道", pos: [0, 0.14, d / 2 + 0.01] });
    }
    stepped(root, [[1.6, 1.4, 0.3], [1.1, 1.0, 0.3], [0.6, 0.6, 0.3]], { at: [X + 2.8, yT, zT - 3.6], pal: 'paper', name: "Intihuatana 山丘" });
    // Huayna Picchu: the steep peak at the end of the ridge
    const prof = [[2.4, 0], [2.1, 1.5], [1.6, 3.5], [1.1, 5.2], [0.6, 6.4], [0.01, 6.9]].map(([r, y]) => new THREE.Vector2(1.3 * r, 1.75 * y));
    part(root, new THREE.LatheGeometry(prof, 9), { pal: 'base', tone: 'lo', name: "瓦伊納比丘", pos: [X + 1.0, -0.05, zT - 7.5] });
    // the rain: drops fall on the terraces and sink through their layers to the base and out
    const dg = asm('rain', root, { title: "雨", sub: "雨季:大雨,排入地下" });
    const drops = Array.from({ length: M.DROPS }, (_, k) => { const d = dot(dg, { r: 0.07, pal: 'blue', name: "雨水" }); d.userData.home = null; return { d, k, x: X - Wd / 2 + 0.4 + (Wd - 0.8) * ((k * 7) % M.DROPS) / M.DROPS, t: tops[k % 3 + 1] }; });
    labels.push(...[0, 3].map(i => mark(i ? 'topsoil' : "大石頭", () => V(X + Wd / 2 + 0.5, tops[0].y - hT + M.LAYERS.slice(0, i).reduce((a, l) => a + l.h, 0) + M.LAYERS[i].h / 2, tops[0].z), 'axis')),
      mark("瓦伊納比丘", () => V(X + 1.0, 12.6, zT - 7.5), 'axis'), mark('houses', () => V(X - 2.6, yT + 1.4, zT - 0.8), 'axis'), mark("擋土牆", () => V(X - 1.5, tops[1].y - 0.45, tops[1].z + run / 2 + 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'machu');
      for (const { d, k, x, t } of drops) {
        const p = frac(u * 2 + k / M.DROPS), top = t.y + 2.5;
        // fall (0–0.3), sink through the layers (0.3–0.8), then run out at the base toward the front (0.8–1)
        const y = p < 0.3 ? top - (top - t.y) * p / 0.3 : p < 0.8 ? t.y - (hT - 0.1) * (p - 0.3) / 0.5 : t.y - hT + 0.1;
        const z = p < 0.8 ? t.z - 0.05 : t.z - 0.05 + (p - 0.8) / 0.2 * 0.5;
        d.position.set(x, y, z); d.visible = p < 0.97;
      }
    });
  }

  // ---------- 5.1 the bandolier bag, worn across the body; trade beads sewn onto it ----------
  // The NMAI bag: a broad, flat strap over the left shoulder, a square pouch at the right hip under a flap, a beaded
  // border and floral designs, and a fringe of wool-yarn tassels in metal cones along the bottom.
  {
    const g0 = turntable(root, ST.bag), m = mannequin(g0, { s: 2.6, name: "穿戴者" });
    pose(m, { armL: 0.15, armR: 0.15 });
    const k = m.k, bg = asm('bag', g0, { title: work(163).title, sub: `${work(163).culture.replace(/ \(.*/, '')} · ${work(163).date}` });
    // the strap: an ellipse round the body from the left shoulder to the right hip, a flat band lying on it
    const A0 = V(-0.22 * k, 1.62 * k, 0), B0 = V(0.26 * k, 0.94 * k, 0), C = A0.clone().add(B0).multiplyScalar(0.5), ax = B0.clone().sub(A0), half = ax.length() / 2; ax.normalize();
    const P = t => C.clone().addScaledVector(ax, half * Math.cos(t)).add(V(0, 0, 0.2 * k * Math.sin(t)));
    const N = 36, SW = 0.15 * k, Mx = new THREE.Matrix4(), Xa = V(), Ya = V(), Za = V();
    for (let i = 0; i < N; i++) {
      const a = P(TAU * i / N), b = P(TAU * (i + 1) / N), mid = a.clone().add(b).multiplyScalar(0.5);
      Xa.subVectors(b, a); const len = Xa.length(); Xa.normalize();
      // the band's face looks out from the body's axis; its width runs across the strap
      Za.set(mid.x - C.x, 0, mid.z).normalize(); Ya.crossVectors(Za, Xa).normalize(); Za.crossVectors(Xa, Ya);
      const s = part(bg, box(len + 0.02, SW, 0.035, 0.01), { pal: 'red', tone: 'hi', name: "肩帶(通體綴滿串珠)" });
      s.quaternion.setFromRotationMatrix(Mx.makeBasis(Xa, Ya, Za)); s.position.copy(mid);
    }
    // the pouch at the hip, its flap, the beaded border round the flap
    const PX = 0.3 * k, PY = 0.74 * k, PZ = 0.19 * k, PW = 0.5, PH = 0.42;
    part(bg, box(PW, PH, 0.07, 0.03), { pal: 'red', tone: 'hi', name: "小袋", pos: [PX, PY, PZ], ex: [0.4, 0, 0.4] });
    part(bg, box(PW + 0.02, 0.2, 0.05, 0.02), { pal: 'red', tone: 'hi', name: "翻蓋", pos: [PX, PY + PH / 2 - 0.08, PZ + 0.06], ex: [0.4, 0, 0.5] });
    part(bg, box(PW - 0.06, PH - 0.08, 0.02, 0.01), { pal: 'paper', tone: 'mid', name: "串珠嵌板(圖案的底)", pos: [PX, PY - 0.03, PZ + 0.045], ex: [0.4, 0, 0.45] });
    // the fringe: tabs, then tassels of wool yarn through tin cones
    for (let i = 0; i < 9; i++) {
      const x = PX - PW / 2 + 0.03 + (PW - 0.06) * i / 8;
      part(bg, box(0.035, 0.08, 0.02, 0.005), { pal: 'red', tone: 'mid', name: "卡榫", pos: [x, PY - PH / 2 - 0.04, PZ], ex: [0.4, -0.2, 0.4] });
      part(bg, new THREE.ConeGeometry(0.022, 0.07, 10).rotateX(Math.PI), { pal: 'dark', tone: 'mid', name: "金屬錐", pos: [x, PY - PH / 2 - 0.115, PZ], ex: [0.4, -0.2, 0.4] });
      part(bg, cyl(0.012, 0.14, 6), { pal: 'red', tone: 'lo', name: "羊毛線流蘇", pos: [x, PY - PH / 2 - 0.22, PZ], ex: [0.4, -0.2, 0.4] });
    }
    // the glass beads, sewn on one by one in floral designs: four-petalled flowers along the strap, two on the pouch
    const be = asm('beads', g0, { title: "玻璃小串珠", sub: "向歐洲人交易而來,縫在皮革上" });
    const SPOTS = [];
    for (const t of [0.18, 0.38, 0.62]) { const p = P(Math.PI * t), q = P(Math.PI * t + 0.05).sub(p).normalize(), n = V(p.x - C.x, 0, p.z).normalize(), w = V().crossVectors(n, q), f = p.add(n.multiplyScalar(0.03)); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) SPOTS.push(f.clone().addScaledVector(q, a * 0.05).addScaledVector(w, b * 0.05)); }
    for (const [cx, cy] of [[-0.11, -0.04], [0.11, -0.04]]) for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0, -2], [0.8, -1.4]]) SPOTS.push(V(PX + cx + a * 0.045, PY + cy + b * 0.045, PZ + 0.075));
    const beads = SPOTS.slice(0, M.BAG.beads).map(p => { const d = dot(be, { r: 0.026, pal: 'blue', name: "玻璃珠" }); d.userData.home = null; d.position.copy(p); return d; });
    labels.push(mark("肩帶斜掛在一側肩上", () => P(Math.PI * 0.3).applyMatrix4(g0.matrixWorld).add(V(-0.5, 0.4, 0))), mark("小袋掛在臀側", () => V(PX, PY, PZ).applyMatrix4(g0.matrixWorld).add(V(0.55, -0.1, 0)), 'axis'), mark("金屬錐中的流蘇", () => V(PX, PY - PH / 2 - 0.3, PZ).applyMatrix4(g0.matrixWorld).add(V(0.5, -0.1, 0)), 'axis'));
    ups.push(s => { const u = M.U(s, 'bag'); g0.rotation.y = 0.7 * Math.sin(TAU * u); const b = M.beadU(u); beads.forEach((d, i) => grow(d, smooth(i / beads.length, (i + 1.5) / beads.length, b))); });
  }

  // ---------- 5.1 the painted elk hide: the Sun Dance in the middle, the buffalo hunt riding round it ----------
  // The whole skin, stretched flat: neck at the top, legs at the corners. Painted on it: the Sun Dance lodge's ring, the
  // centre pole with the eagle above and the buffalo head on it, the dancers round it; outside, riders chasing bison.
  // Every figure is a flat silhouette in profile, as Plains painters drew them; each faces the way it moves.
  {
    const X = ST.hide, Wh = 4.8, Hh = 4.0, pan = panel(root, { at: [X, 0.2, 0], w: Wh, h: Hh, frame: 0, pal: 'board', name: "麋鹿皮" });
    pan.face.visible = false;
    const RIGHT = [[0.5, 1.0], [0.57, 0.97], [0.64, 0.91], [0.8, 0.93], [0.97, 1.0], [0.92, 0.86], [0.9, 0.76], [0.95, 0.6], [0.96, 0.4], [0.92, 0.24], [0.98, 0.03], [0.82, 0.08], [0.66, 0.06], [0.55, 0.03], [0.5, 0.0]];
    const SKIN = [...RIGHT, ...RIGHT.slice(1, -1).reverse().map(([u, v]) => [1 - u, v])];
    part(pan.group, flat(SKIN.map(([u, v]) => [(u - 0.5) * Wh, v * Hh]), 0.06), { pal: 'board', tone: 'mid', name: "麋鹿皮(彩繪)", pos: [0, 0, 0] });
    outline(root, pan, SKIN, { pal: 'dark', r: 0.015, name: "皮革邊緣" });
    const sil = (g, pts, pal, name, s = 1) => { const m = part(g, flat(pts.map(([x, y]) => [x * s, y * s]), 0.03), { pal, tone: 'mid', name }); m.userData.home = null; return m; };
    const BISON = [[-0.25, 0.04], [-0.26, 0.18], [-0.12, 0.22], [0.02, 0.31], [0.14, 0.28], [0.21, 0.18], [0.27, 0.06], [0.2, 0.02], [0.16, 0.04], [0.15, -0.1], [0.11, -0.1], [0.1, 0.01], [-0.13, 0.01], [-0.15, -0.1], [-0.19, -0.1], [-0.2, 0.0]];
    const HORSE = [[-0.22, 0.16], [0.12, 0.17], [0.22, 0.3], [0.29, 0.27], [0.21, 0.12], [0.17, 0.02], [0.19, -0.14], [0.15, -0.14], [0.11, 0.0], [-0.13, 0.0], [-0.17, -0.14], [-0.21, -0.14], [-0.22, 0.02], [-0.3, 0.04], [-0.24, 0.12]];
    const RIDER = [[-0.06, 0.16], [0.04, 0.16], [0.05, 0.34], [0.02, 0.36], [0.02, 0.42], [-0.04, 0.42], [-0.04, 0.36], [-0.06, 0.34]];
    const DANCER = [[-0.04, 0], [-0.015, 0.13], [-0.07, 0.2], [-0.06, 0.23], [-0.03, 0.2], [-0.025, 0.25], [-0.04, 0.27], [-0.03, 0.31], [0.03, 0.31], [0.04, 0.27], [0.025, 0.25], [0.03, 0.2], [0.06, 0.23], [0.07, 0.2], [0.015, 0.13], [0.04, 0]];
    const EAGLE = [[0, 0.08], [0.1, 0.02], [0.3, 0.1], [0.24, -0.02], [0.1, -0.06], [0.05, -0.16], [-0.05, -0.16], [-0.1, -0.06], [-0.24, -0.02], [-0.3, 0.1], [-0.1, 0.02]];
    const dg = asm('sundance', root, { title: "太陽舞", sub: "舞者圍繞中心柱,在圍場中" });
    const C = [0.5, 0.48], RX = 0.17, RY = 0.2;
    outline(dg, pan, Array.from({ length: 28 }, (_, i) => [C[0] + RX * 1.3 * Math.cos(TAU * i / 28), C[1] + RY * 1.3 * Math.sin(TAU * i / 28)]), { pal: 'red', r: 0.022, name: "太陽舞小屋的圍場" });
    guide(dg, pan, [C[0], C[1] - 0.12], [C[0], C[1] + 0.16], { pal: 'red', r: 0.035, name: "中心柱" });
    const eg = new THREE.Group(); eg.position.copy(pan.P(C[0], C[1] + 0.2, 0.08)); dg.add(eg); sil(eg, EAGLE, 'red', "桿子上方的老鷹");
    const hb = new THREE.Group(); hb.position.copy(pan.P(C[0], C[1] + 0.06, 0.1)); dg.add(hb); sil(hb, [[-0.1, 0.06], [-0.14, 0.12], [-0.06, 0.08], [0.06, 0.08], [0.14, 0.12], [0.1, 0.06], [0.06, -0.08], [-0.06, -0.08]], 'dark', "桿子上的野牛頭");
    const fig = (g, parts) => { const o = new THREE.Group(); g.add(o); for (const [pts, pal, name] of parts) sil(o, pts, pal, name); return o; };
    const dancers = Array.from({ length: M.HIDE.dancers }, () => fig(dg, [[DANCER, 'red', "舞者"]]));
    const hg = asm('hunt', root, { title: "獵野牛", sub: "騎士與野牛分布在邊緣" });
    const riders = Array.from({ length: M.HIDE.riders }, () => fig(hg, [[HORSE, 'blue', "馬(由西班牙人帶來)"], [RIDER, 'blue', "持步槍的騎士"]]));
    const bison = Array.from({ length: M.HIDE.bison }, () => fig(hg, [[BISON, 'dark', "野牛"]]));
    const ring = (o, t, rx, ry, dir) => { o.position.copy(pan.P(C[0] + rx * Math.cos(t), C[1] + ry * Math.sin(t), 0.08)); o.scale.x = -Math.sign(Math.sin(t) * dir) || 1; };
    labels.push(mark("太陽舞", () => pan.P(0.5, 0.82, 0.2)), mark("狩獵", () => pan.P(0.9, 0.98, 0.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'hide');
      // the dancers circle one way; the hunt runs round the other, each rider just behind a bison
      dancers.forEach((d, i) => ring(d, TAU * (i / M.HIDE.dancers - u), RX, RY * 0.9 - 0.06, -1));
      bison.forEach((d, i) => ring(d, TAU * (i / M.HIDE.bison + 2 * u), 0.33, 0.36, 1));
      riders.forEach((d, i) => ring(d, TAU * (i / M.HIDE.riders + 2 * u) - 0.3, 0.33, 0.36, 1));
    });
  }

  // ---------- 5.2 the feather headdress: a fan of quetzal feathers opening over its bands of small feathers and gold ----------
  // Weltmuseum Wien: 116 cm high, 175 cm across, so the fan opens a little past the horizontal. From the outside in: the
  // long quetzal tail feathers in two overlapping rows; a band of blue cotinga feathers set with rows of gold plaques;
  // bands of pink spoonbill and brown squirrel-cuckoo feathers; a core of cotinga with gold crescents. Every feather is a
  // flat blade on a pivot at the base, so the fan opens as one.
  {
    const X = ST.head, base = V(X, 1.3, 0);
    part(root, box(0.5, 1.2, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "支架", pos: [X, 0.6, -0.3] });
    const qg = asm('quetzal', root, { title: "格查爾鳥尾羽", sub: "數以百計,構成外圈的扇形" });
    const cg = asm('cotinga', root, { title: "傘鳥羽毛與黃金", sub: "藍色的帶子,黃金飾片" });
    const blade = (L, w) => flat([[0, 0], [w * 0.4, L * 0.12], [w * 0.5, L * 0.55], [w * 0.36, L * 0.85], [0, L], [-w * 0.36, L * 0.85], [-w * 0.5, L * 0.55], [-w * 0.4, L * 0.12]], 0.012);
    // a ring of n blades: radius r0 to their roots, spread ±A at full opening, set z in front; off shifts a second row
    const SPREAD = Math.PI * 0.56;
    const ring = (g, geo, n, r0, z, pal, name, off = 0, spread = SPREAD) => ({ m: inst(g, geo, n, { pal, name }), n, r0, z, off, spread });
    const RINGS = [
      ring(qg, blade(2.7, 0.3), 46, 1.25, -0.06, 'red', "格查爾鳥尾羽"),
      ring(qg, blade(2.45, 0.3), 45, 1.25, -0.04, 'red', "格查爾鳥尾羽", 0.5),
      ring(cg, blade(0.62, 0.17), 40, 0.82, -0.01, 'blue', "傘鳥羽毛(藍色)"),
      ring(cg, blade(0.42, 0.15), 30, 0.5, 0.01, 'paper', "粉紅琵鷺羽毛(粉紅色)"),
      ring(cg, blade(0.36, 0.15), 24, 0.24, 0.02, 'dark', "松鼠杜鵑羽毛(褐色)"),
    ];
    // the gold: three rows of small plaques on the cotinga band, crescents in the core
    const disc = cyl(0.045, 0.02, 14).rotateX(Math.PI / 2);
    const GOLD = [[1.0, 30], [1.18, 34], [1.36, 38]].map(([r, n]) => ({ m: inst(cg, disc, n, { pal: 'paper', tone: 'hi', name: "黃金飾片" }), n, r }));
    const core = part(cg, new THREE.CircleGeometry(0.3, 24, 0, Math.PI), { pal: 'blue', tone: 'mid', name: "以傘鳥羽毛為核心,金色新月", pos: [X, base.y, 0.04] }); core.userData.home = null;
    labels.push(mark("格查爾鳥羽毛", () => V(X, base.y + 4.2, 0)), mark("傘鳥羽帶,金片", () => V(X + 2.3, base.y - 0.1, 0.3), 'axis'));
    ups.push(s => {
      const k = 0.3 + 0.7 * M.fanU(M.U(s, 'head'));
      for (const R of RINGS) {
        R.m.begin();
        for (let i = 0; i < R.n; i++) { const a = R.spread * k * (2 * (i + R.off) / (R.n - 1 + R.off) - 1); R.m.put(X + R.r0 * Math.sin(a), base.y + R.r0 * Math.cos(a), R.z, 0, 0, -a); }
        R.m.end();
      }
      for (const G of GOLD) {
        G.m.begin();
        for (let i = 0; i < G.n; i++) { const a = SPREAD * k * (2 * i / (G.n - 1) - 1); G.m.put(X + G.r * Math.sin(a), base.y + G.r * Math.cos(a), 0.03); }
        G.m.end();
      }
    });
  }

  // ---------- 5.2 Cusco: the Qorikancha's curved Inka wall, the convent built on it, and the earthquakes ----------
  {
    const X = ST.cusco;
    ground(root, { at: [X, 0, 0], w: 13, d: 9, name: "庫斯科" });
    const ig = asm('inka', root, { title: "科里坎查的印加牆", sub: `安山岩方石,不用灰漿砌合,約 ${M.CUSCO.built}` });
    // the curved wall: courses of ashlar blocks round an arc, smaller toward the top; a straight wall running off it
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const R = 2.2, CX = X - 0.6, CZ = -0.4;
    let y = 0;
    for (let c = 0; c < 6; c++) {
      const h = 0.36 - 0.03 * c, nb = 9 + c;
      for (let b = 0; b < nb; b++) {
        const a0 = Math.PI * (b + 0.04 + (c % 2) * 0.5) / nb, a1 = Math.PI * (b + 0.96 + (c % 2) * 0.5) / nb;
        if (a1 > Math.PI + 0.01) continue;
        const a = (a0 + a1) / 2, w = R * (a1 - a0);
        part(ig, box(w, h - 0.02, 0.5, 0.05), { pal: 'red', tone: 'mid', name: "彎曲的印加牆(方石)", pos: [CX + R * Math.cos(a), y + h / 2, CZ + R * Math.sin(a)], rot: [0, Math.PI / 2 - a, 0] });
      }
      y += h;
    }
    const wallH = y;
    for (let c = 0; c < 6; c++) for (let b = 0; b < 5; b++) { const w = 0.7 + 0.3 * rand(); part(ig, box(w, 0.3, 0.5, 0.05), { pal: 'red', tone: 'mid', name: "筆直的印加牆", pos: [CX - R - 0.4 - b * 0.95 - (c % 2) * 0.3, 0.15 + c * 0.31, CZ - 1.4], rot: [0, 0, 0] }); }
    // trapezoidal niches in the straight wall, narrower at the top
    for (const x of [-1.5, -3.2]) part(ig, flat([[-0.24, 0], [0.24, 0], [0.17, 0.95], [-0.17, 0.95]], 0.06), { pal: 'ink', tone: 'lo', name: "梯形壁龕", pos: [CX - R + x, 0.4, CZ - 1.4 + 0.25] });
    // the Dominican convent: the church's nave runs back from an apse set on the curved wall; a gabled roof; the bell
    // tower with its open belfry and cupola at the far (entrance) end; the cloister on the Inka enclosures beside it
    const cg = asm('convent', root, { title: "聖多明哥", sub: `西班牙修道院,${M.CUSCO.convent.join('–')}` });
    const cv = new THREE.Group(); cv.position.set(CX, wallH, CZ); cg.add(cv);
    const own0 = o => { o.traverse(m => { if (m.isMesh) m.userData.home = null; }); return o; };
    part(cv, box(2.6, 1.9, 4.4, 0.03), { pal: 'blue', tone: 'mid', name: "聖多明哥修道院的中殿", pos: [0, 0.95, -2.4] });
    part(cv, new THREE.CylinderGeometry(1.3, 1.3, 1.9, 32, 1, false, -Math.PI / 2, Math.PI), { pal: 'blue', tone: 'mid', name: "後殿(位於印加弧形牆上)", pos: [0, 0.95, -0.2] });
    part(cv, new THREE.SphereGeometry(1.3, 32, 12, 0, Math.PI, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'blue', tone: 'mid', name: "後殿屋頂", pos: [0, 1.9, -0.2] });
    gable(cv, { at: [0, 1.9, -2.4], w: 2.8, d: 4.4, h: 0.8, pal: 'blue', name: "中殿的山形屋頂" });
    part(cv, box(3.0, 1.3, 2.4, 0.03), { pal: 'blue', tone: 'mid', name: "迴廊庭院(兩層拱廊)", pos: [-3.2, 0.65, -3.0] });
    for (let i = 0; i < 4; i++) for (const y of [0.3, 0.95]) part(cv, box(0.36, 0.42, 0.04, 0.01), { pal: 'ink', tone: 'lo', name: "迴廊的拱", pos: [-4.3 + 0.72 * i, y, -1.78] });
    const tower = new THREE.Group(); tower.position.set(-1.8, 0, -4.2); cv.add(tower);
    part(tower, box(1.0, 2.6, 1.0, 0.03), { pal: 'blue', tone: 'mid', name: "鐘樓", pos: [0, 1.3, 0] });
    part(tower, box(1.06, 0.7, 1.06, 0.03), { pal: 'blue', tone: 'mid', name: "鐘樓", pos: [0, 2.95, 0] });
    for (const [x, z, ry] of [[0, 0.54, 0], [0.54, 0, Math.PI / 2]]) part(tower, box(0.34, 0.46, 0.04, 0.01), { pal: 'ink', tone: 'lo', name: "鐘樓的開口", pos: [x, 2.92, z], rot: [0, ry, 0] });
    part(tower, new THREE.SphereGeometry(0.42, 20, 10, 0, TAU, 0, Math.PI / 2), { pal: 'blue', tone: 'mid', name: "圓頂塔", pos: [0, 3.3, 0] });
    part(tower, cyl(0.07, 0.4, 10), { pal: 'blue', tone: 'mid', name: "採光亭", pos: [0, 3.9, 0] });
    own0(cv);
    // Saqsa Waman behind, on its hill: three tiers of zigzag walls
    const sg = asm('saqsa', root, { title: "薩克薩瓦曼", sub: "城市上方三層之字形的牆" });
    for (let t = 0; t < 3; t++) walls(sg, Array.from({ length: 13 }, (_, i) => [-4.5 + 0.75 * i, -3.9 - t * 0.55 + (i % 2 ? 0.35 : 0)]), { at: [X + 1, t * 0.35, 0], h: 0.5, t: 0.22, pal: 'paper', name: `之字形牆,第 ${t + 1} 層` });
    let yr = 1440;
    labels.push({ ...mark('', () => V(X + 3.5, 0.3, 3.4), 'board'), text: () => M.fmtYear(yr) + (M.shake(yr) > 0.05 ? ":地震" : '') },
      mark("印加牆", () => V(CX + R + 0.8, 1.0, CZ + 0.6)), mark("聖多明哥", () => yr > M.CUSCO.convent[0] ? V(CX - 1.8, wallH + 4.6, CZ - 4.2) : null, 'axis'), mark("薩克薩瓦曼", () => V(X + 4.6, 1.3, -4.2), 'axis'));
    ups.push(s => {
      yr = M.cuscoYear(M.U(s, 'cusco'));
      const up = smooth(M.CUSCO.convent[0], M.CUSCO.convent[1], yr), q = M.shake(yr), j = q * 0.12 * Math.sin(yr * 9);
      cv.scale.set(1, Math.max(up, 1e-3), 1); cv.visible = up > 0.01;
      // the colonial building sways in each quake and the tower leans after; the Inka courses do not move
      cv.position.x = CX + j; tower.rotation.z = 0.12 * smooth(1950, 1953, yr) + 0.06 * smooth(1650, 1652, yr) * (1 - smooth(1700, 1720, yr));
    });
  }

  // ---------- 5.2 maize cobs: a hollow cob of sheet metal, kernels raised one row at a time from inside ----------
  {
    const X = ST.maize, g0 = turntable(root, X, { r: 1.3 }), H = 2.6, R = 0.48;
    const mg = asm('cob', g0, { title: work(160).title, sub: `${work(160).medium} · ${work(160).date}` });
    // the cob: a sheet of metal shaped round a core, cut away at the back so its hollow shows
    const prof = Array.from({ length: 12 }, (_, i) => { const v = i / 11; return new THREE.Vector2(R * Math.sin(Math.PI * (0.12 + 0.82 * v)) ** 0.5 * (1 - 0.25 * v), 0.5 + H * v); });
    const shell = own(part(mg, new THREE.LatheGeometry(prof, 40, 0, 1.55 * Math.PI), { pal: 'paper', tone: 'mid', name: "金屬片(捶打成薄片)" })); shell.material.side = THREE.DoubleSide;
    // the husk: long leaves of sheet metal, cut with jagged edges, peeling back from the cob's base and curling out
    const LEAF = [[-0.17, 0], [0.17, 0], [0.2, 0.3], [0.14, 0.42], [0.2, 0.62], [0.12, 0.78], [0.17, 1.0], [0.08, 1.16], [0.11, 1.36], [0, 1.9], [-0.06, 1.5], [-0.13, 1.34], [-0.08, 1.12], [-0.16, 0.94], [-0.1, 0.74], [-0.18, 0.56], [-0.13, 0.38], [-0.2, 0.22]];
    const leafGeo = flat(LEAF, 0.025);
    [[0.0, 0.42, 1.0], [1.3, 0.55, 0.85], [2.5, 0.38, 1.1], [3.7, 0.6, 0.8], [4.9, 0.45, 0.95]].forEach(([b, lean, s]) => {
      const l = part(mg, leafGeo, { pal: 'base', tone: 'mid', name: "玉米苞葉(金屬片,鋸齒狀)", pos: [0.42 * Math.sin(b + 2.4), 0.35, 0.42 * Math.cos(b + 2.4)], ex: [0.4 * Math.sin(b + 2.4), 0, 0.4 * Math.cos(b + 2.4)] });
      l.rotation.set(lean, b + 2.4, 0, 'YXZ'); l.scale.set(1.3, s * 1.2, 1);
    });
    const kg = asm('kernels', g0, { title: "錘揲出的玉米粒", sub: "從金屬片背面敲出來" });
    const kernels = [];
    for (let r = 0; r < M.MAIZE.rows; r++) for (let j = 0; j < M.MAIZE.per; j++) {
      const a = 1.55 * Math.PI * (j + 0.5) / M.MAIZE.per, v = 0.04 + 0.9 * (r + 0.5) / M.MAIZE.rows, p = new THREE.Vector2(R * Math.sin(Math.PI * (0.12 + 0.82 * v)) ** 0.5 * (1 - 0.25 * v), 0.5 + H * v);
      const d = part(kg, new THREE.SphereGeometry(0.09, 10, 8).scale(1, 1.2, 0.7), { pal: 'red', tone: 'mid', name: "玉米粒,由內側敲起" });
      d.position.set(p.x * Math.sin(a), p.y, p.x * Math.cos(a)); d.lookAt(V(0, p.y, 0)); d.userData.home = null;
      kernels.push({ d, r, j, a, p });
    }
    const pg = asm('punch', g0, { title: "衝子與鎚", sub: "匠人從金屬片的內側施作" });
    const punch = rod(pg, { r: 0.04, pal: 'blue', name: "衝子(從背面施作)" }); punch.userData.home = null;
    labels.push(mark("從背面敲起的玉米粒", () => V(X, 3.6, 0)));
    ups.push(s => {
      const u = M.U(s, 'maize'), q = M.raiseU(u) * kernels.length;
      g0.rotation.y = 0.9 * Math.sin(TAU * u) + 0.6;
      kernels.forEach((k, i) => { const t = Math.min(Math.max(q - i, 0), 1); grow(k.d, t); });
      const cur = kernels[Math.min(Math.floor(q), kernels.length - 1)], tap = 0.08 * Math.abs(Math.sin(TAU * 16 * u));
      setRod(punch, V(0, cur.p.y - 0.3, 0), V((cur.p.x - 0.06 - tap) * Math.sin(cur.a), cur.p.y, (cur.p.x - 0.06 - tap) * Math.cos(cur.a)));
      punch.visible = q > 0.01 && q < kernels.length - 0.01;
    });
  }

  // ---------- 5.2 the All-T’oqapu tunic: a grid of squares, each its own design, woven row by row ----------
  // The tunic laid flat, taller than wide (90.2 × 77.15 cm), the neck slit at the top, the sides sewn up below the arm
  // openings. Each square carries a design on a 4 × 4 grid: the checkerboard, the stepped diagonal, the key, the
  // quartered square, the diamond, the bars, and the small checkerboard tunic with its stepped yoke (the army tunic,
  // a tunic inside the tunic). The grid is a schematic of the layout, not a count of the real squares.
  {
    const X = ST.tunic, Wd = 3.2, Ht = Wd * M.TUNIC.h / M.TUNIC.w;
    const pan = panel(root, { at: [X, 0.2, 0], w: Wd, h: Ht, frame: 0, pal: 'board', name: "長袍(駱馬科動物纖維與棉)" });
    const tg = asm('toqapu', root, { title: "托卡普", sub: "幾何圖案的小方格,網格中每一格都有" });
    const { cols, rows } = M.TUNIC, cw = Wd / cols, ch = Ht / rows;
    // motifs, top row first: 'x' carries the square's figure colour, 'v' the yoke of the army tunic
    const MOTIF = ['x.x..x.xx.x..x.x', 'x...xx...xx...xx', 'xxxx...xxx.xx..x', 'xx..xx....xx..xx', '.xx.x..xx..x.xx.', 'x.x.x.x.x.x.x.x.', 'v.xvxv.vx.x..x.x', '.x..xxx..x....x.'];
    const PALS = ['paper', 'base', 'dark', 'paper', 'base', 'ink'], FG = { paper: 'ink', base: 'dark', dark: 'paper', ink: 'base' };
    const ground_ = Object.fromEntries([...new Set(PALS)].map(p => [p, inst(tg, box(cw * 0.92, ch * 0.92, 0.03, 0.005), cols * rows, { pal: p, name: "托卡普方格" })]));
    const fig_ = Object.fromEntries([...new Set(PALS)].map(p => [p, inst(tg, box(cw * 0.92 / 4, ch * 0.92 / 4, 0.02, 0.003), cols * rows * 12, { pal: p, name: "T’oqapu 圖案" })]));
    const all = [...Object.values(ground_), ...Object.values(fig_)], last = all.map(() => 0), idx = new Map(all.map((m, i) => [m, i]));
    const put = (m, p) => { last[idx.get(m)] = m.put(p.x, p.y, p.z); };
    const cum = [];   // after each square, how many copies each mesh holds: weaving shows the first squares only
    for (const m of all) m.begin();
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const h = (r * 7 + c * 13 + (r * c) % 5) % 23, bg = PALS[h % 6], mo = MOTIF[(h + r) % MOTIF.length], fg = FG[bg];
      put(ground_[bg], pan.P((c + 0.5) / cols, (r + 0.5) / rows, 0.02));
      for (let j = 0; j < 16; j++) if (mo[j] !== '.') put(fig_[mo[j] === 'v' ? (bg === 'dark' ? 'ink' : 'dark') : fg], pan.P((c + 0.5) / cols + ((j % 4) - 1.5) * 0.23 / cols, (r + 0.5) / rows + (1.5 - Math.floor(j / 4)) * 0.23 / rows, 0.045));
      cum.push(last.slice());
    }
    for (const m of all) m.end();
    // the squares just woven, lit red
    const fresh = inst(tg, box(cw * 0.94, ch * 0.94, 0.03, 0.005), 6, { pal: 'red', name: "托卡普方格,剛織好的" });
    // the neck slit, the side seams below the arm openings
    const ng = asm('neck', root, { title: "領口開口與肩膀", sub: "一塊布,在肩膀處對折,兩側縫合" });
    guide(ng, pan, [0.38, 0.985], [0.62, 0.985], { pal: 'ink', r: 0.045, name: "領口開口", lift: 0.12 });
    for (const u of [0.004, 0.996]) guide(ng, pan, [u, 0], [u, 0.8], { pal: 'ink', r: 0.02, name: "側縫(縫合)", lift: 0.1 });
    labels.push(mark("托卡普方格", () => pan.P(0.5, 1.07, 0.2)), mark("領口開口", () => pan.P(0.84, 1.03, 0.2), 'axis'), mark("袖孔", () => pan.P(1.12, 0.9, 0.2), 'axis'));
    ups.push(s => {
      const q = M.weaveU(M.U(s, 'tunic')) * cum.length, n = Math.floor(q);
      all.forEach((m, i) => { m.count = n > 0 ? cum[Math.min(n, cum.length) - 1][i] : 0; });
      fresh.begin();
      for (let i = Math.max(0, n - 6); i < Math.min(n, cum.length); i++) { const p = pan.P((i % cols + 0.5) / cols, (Math.floor(i / cols) + 0.5) / rows, 0.05); fresh.put(p.x, p.y, p.z); }
      fresh.end();
    });
  }

  // ---------- 5.2 the black-on-black vessel: coiled, polished, painted, fired smothered ----------
  {
    const X = ST.pot, g0 = turntable(root, X, { r: 1.4 }), H = 2.0;
    // the jar's profile (Maria’s classic form): a small foot, a full body swelling to a broad shoulder, a short neck, a
    // flared lip; the matte design runs round the shoulder as a band of feathers between two lines
    const prof = [[0.32, 0], [0.62, 0.07], [0.9, 0.24], [1.06, 0.44], [1.02, 0.58], [0.82, 0.76], [0.56, 0.88], [0.5, 0.94], [0.56, 1.0]].map(([r, v]) => new THREE.Vector2(r, H * v));
    const radAt = v => { for (let i = 1; i < prof.length; i++) if (v * H <= prof[i].y) { const a = prof[i - 1], b = prof[i], t = (v * H - a.y) / (b.y - a.y); return a.x + (b.x - a.x) * t; } return prof[prof.length - 1].x; };
    const cg = asm('coils', g0, { title: "泥條", sub: "手工築成,不用輪盤" });
    const coils = Array.from({ length: M.POT.coils }, (_, i) => { const v = (i + 0.5) / M.POT.coils, t = part(cg, new THREE.TorusGeometry(radAt(v), H / M.POT.coils / 2, 10, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "一條泥條", pos: [0, v * H, 0] }); t.userData.home = null; return t; });
    const pg = asm('polished', g0, { title: "打磨過的器身", sub: "上陶衣並以石頭磨亮:燒成後呈光亮的黑色" });
    const body = own(part(pg, new THREE.LatheGeometry(prof, 48), { pal: 'red', tone: 'mid', name: "打磨過的表面" })); body.userData.home = null; body.material.side = THREE.DoubleSide;
    const stone = dot(pg, { r: 0.12, pal: 'dark', name: "磨石" }); stone.userData.home = null;
    const mg = asm('matte', g0, { title: "消光的圖案", sub: "以陶衣畫在磨亮的表面上:燒成後呈暗啞的黑色" });
    const FEATH = 22, tilt = Math.atan2(radAt(0.6) - radAt(0.76), 0.16 * H);
    const lines_ = [0.6, 0.79].map(v => { const t = part(mg, new THREE.TorusGeometry(radAt(v) + 0.01, 0.022, 6, 64).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "彩繪線條(無光澤)", pos: [0, v * H, 0] }); t.userData.home = null; return t; });
    const feathers = Array.from({ length: FEATH }, (_, i) => {
      const a = TAU * i / FEATH, v = 0.695, g = new THREE.Group(); g.position.set((radAt(v) + 0.012) * Math.sin(a), v * H, (radAt(v) + 0.012) * Math.cos(a)); g.rotation.set(-tilt, a, 0.35, 'YXZ'); mg.add(g);
      const f = part(g, flat([[0, -0.17], [0.07, -0.06], [0.06, 0.1], [0, 0.18], [-0.06, 0.1], [-0.07, -0.06]], 0.02), { pal: 'blue', tone: 'mid', name: "羽毛(無光澤的化妝土)" }); f.userData.home = null;
      return g;
    });
    const fg = asm('fire', root, { title: "悶燒", sub: "堆上乾糞:有煙而無空氣,陶土變成黑色" });
    const mound = part(fg, new THREE.SphereGeometry(1.6, 28, 14, 0, TAU, 0, Math.PI / 2), { pal: 'dark', tone: 'mid', name: "一堆乾糞", pos: [X, 0.2, 0] }); mound.userData.home = null;
    let st = M.STAGES[0];
    labels.push({ ...mark('', () => V(X - 2.6, 0.2, 2.2), 'board'), text: () => st.name }, mark('polished', () => V(X + 1.5, 0.2 + 0.3 * H, 0.4), 'axis'), mark('matte', () => V(X + 1.4, 0.2 + 0.72 * H, 0.4), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'pot'); st = M.stageOf(u);
      g0.rotation.y = M.turn(s, 'pot', 3);
      const nc = smooth(0, 0.18, u) * M.POT.coils;
      coils.forEach((c, i) => { c.visible = nc > i && u < 0.24; });
      const pol = smooth(0.22, 0.4, u);
      body.visible = u >= 0.2; fade(body, Math.min(1, smooth(0.2, 0.25, u) * (1 - smooth(0.96, 1, u)) + 1e-3));
      { const v = 0.3 + 0.4 * frac(pol * 4); stone.visible = u > 0.22 && u < 0.42; stone.position.set(radAt(v) + 0.1, v * H, 0); }
      const pt_ = smooth(0.42, 0.56, u) * FEATH, on = u > 0.42 && u < 0.98;
      feathers.forEach((g, i) => grow(g, on ? Math.min(Math.max(pt_ - i, 0), 1) : 0)); for (const t of lines_) t.visible = on;
      grow(mound, smooth(0.6, 0.66, u) * (1 - smooth(0.76, 0.82, u)));
    });
  }

  // ---------- 5.3 the Templo Mayor: seven enlargements, each built round the last, cut in half; the twin shrines on top ----------
  // Each phase is a pyramid of four sloping (talud) tiers facing west (+z), two stairs up its front between balustrades,
  // a shrine on top of each. The figure keeps the south half (Huitzilopochtli’s, x > X) cut down the middle, so the cut
  // face shows the phases nested one inside the next; the north half of the last phase, with Tlaloc’s shrine, stands as
  // a ghost. Proportions follow the INAH reconstructions of the last phase: broader than deep, the stairs about half its
  // height again in front of it.
  {
    const X = ST.templo, n = M.TEMPLO.phases;
    ground(root, { at: [X, 0, 0.8], w: 16, d: 12, name: "神聖區域" });
    const STEPS = 16;
    // a stair in profile (z forward, y up), extruded across x: treads and risers from the ground (z0) to the top (z1, h)
    const stairGeo = (z0, z1, h, w) => {
      const pts = [[z1 - 0.3, 0], [z0, 0]];
      for (let i = 0; i < STEPS; i++) { const z = z0 + (z1 - z0) * i / STEPS, y = h * (i + 1) / STEPS; pts.push([z, y], [z + (z1 - z0) / STEPS, y]); }
      pts.push([z1 - 0.3, h]);
      return new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), { depth: w, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(w / 2, 0, 0);
    };
    const ramp = (z0, z1, h, w) => new THREE.ExtrudeGeometry(new THREE.Shape([[z0, 0], [z1, h + 0.12], [z1 - 0.3, h + 0.12], [z1 - 0.3, 0]].map(([z, y]) => new THREE.Vector2(z, y))), { depth: w, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(w / 2, 0, 0);
    // one half (side ±1) of a phase at scale s: tiers, the stair with its balustrades, the shrine on top
    const half = (g, s, side, mat, i, name) => {
      const W = 9 * s, Dp = 6.4 * s, h = 0.85 * s, k = 0.9, dx = -side * 0.03 * (n - 1 - i);
      let y = 0, w = W / 2, d = Dp;
      for (let t = 0; t < 4; t++) {
        const m = part(g, frustum(w, h, d, k, k, true), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: `${name},第 ${t + 1} 層`, pos: [X + dx, y + h / 2, -0.6 * s], mat });
        m.scale.x = side; m.userData.home = null;
        y += h; w = w * k - 0.25 * s; d = d * k - 0.35 * s;
      }
      const top = y, zt = -0.6 * s + d / 2 + 0.2 * s, zf = -0.6 * s + Dp / 2 + 2.4 * s, sx = X + dx + side * 1.15 * s, sw = 1.1 * s;
      part(g, stairGeo(zf, zt, top, sw), { pal: 'paper', tone: 'mid', name: `${name},階梯`, pos: [sx, 0, 0], mat }).userData.home = null;
      for (const b of [-1, 1]) part(g, ramp(zf, zt, top, 0.16 * s), { pal: 'base', tone: 'mid', name: `${name},欄杆`, pos: [sx + b * (sw / 2 + 0.08 * s), 0, 0], mat }).userData.home = null;
      return { top, sx, zt, zf };
    };
    const phases = Array.from({ length: n }, (_, i) => {
      const s = 0.42 + 0.58 * (i + 1) / n, g = asm(`phase${i + 1}`, root, { title: `第 ${i + 1} 期`, sub: i === n - 1 ? "西班牙人在 1519 年所見的神廟" : "埋在下一期之內" });
      const h = half(g, s, 1, undefined, i, `第 ${i + 1} 期`);
      // each inner phase's own little shrine on its top
      if (i < n - 1) part(g, box(1.0 * s, 0.7 * s, 0.9 * s, 0.02), { pal: 'paper', tone: 'mid', name: `第 ${i + 1} 期,神殿`, pos: [h.sx, h.top + 0.35 * s, h.zt - 0.75 * s] }).userData.home = null;
      return { g, s, ...h };
    });
    const last = phases[n - 1], top = last.top;
    // the north half of the last phase, pulled away along the cut so both the twin plan and the cut face read
    const SPLIT = 3.4, gh = new THREE.Group(); gh.position.x = -SPLIT; root.add(gh);
    half(gh, last.s, -1, undefined, n - 1, "北半部(特拉洛克的一側)");
    const hg = asm('huitz', root, { title: "維齊洛波奇特利神殿", sub: "南側:太陽與戰爭;科亞特佩克,蛇山" });
    const tl = asm('tlaloc', root, { title: "特拉洛克神殿", sub: "北側:雨與農耕;供養山" });
    const shrine = (g, x, pal, name) => {
      part(g, box(1.4, 1.0, 1.1, 0.03), { pal, tone: 'hi', name, pos: [x, top + 0.5, last.zt - 0.85], ex: [0, 0.8, 0] });
      part(g, box(0.4, 0.62, 0.04, 0.01), { pal: 'ink', tone: 'lo', name: `${name}:門道`, pos: [x, top + 0.31, last.zt - 0.28], ex: [0, 0.8, 0] });
      part(g, box(1.2, 0.5, 0.9, 0.02), { pal, tone: 'mid', name: `${name}:屋頂脊飾`, pos: [x, top + 1.25, last.zt - 0.85], ex: [0, 1.0, 0] });
    };
    shrine(hg, last.sx, 'red', "維齊洛波奇特利神殿");
    shrine(tl, X - (last.sx - X) - SPLIT, 'blue', "特拉洛克神殿");
    // serpent heads at the foot of Huitzilopochtli's balustrades; the Coyolxauhqui Stone on the plaza at the foot of his stair
    for (const b of [-1, 1]) part(hg, box(0.3, 0.26, 0.42, 0.06), { pal: 'red', tone: 'mid', name: "欄杆底部的蛇頭", pos: [last.sx + b * (0.55 * last.s + 0.08 * last.s), 0.13, last.zf + 0.1] });
    const cs = asm('coyol', root, { title: "科約爾夏烏基石盤", sub: `${M.TEMPLO.found} 年發現,位於維齊洛波奇特利階梯腳下` });
    const stone = part(cs, cyl(0.6, 0.12, 36), { pal: 'red', tone: 'hi', name: "科約爾夏烏基石盤(火山岩)", pos: [last.sx, 0.06, last.zf + 0.9], ex: [0, 0.6, 0] }); stone.userData.home = null;
    let ph = 1;
    labels.push({ ...mark('', () => V(X - 6, 0.3, 5.2), 'board'), text: () => `${n} 期中的第 ${ph} 期` },
      mark("維齊洛波奇特利", () => ph === n ? V(last.sx + 1.4, top + 1.9, last.zt - 0.85) : null), mark("特拉洛克", () => ph === n ? V(X - (last.sx - X) - SPLIT - 1.2, top + 1.9, last.zt - 0.85) : null),
      mark("科約爾夏烏基石盤", () => V(last.sx + 1.9, 0.3, last.zf + 1.2), 'axis'), mark("剖面:七個階段層層嵌套", () => ph > 2 ? V(X - 0.3, top + 0.5, -4.2) : null, 'axis'));
    ups.push(s => {
      ph = M.phaseU(M.U(s, 'templo'));
      phases.forEach((p, i) => { p.g.visible = i < ph; });
      for (const o of [...hg.children, ...tl.children, gh]) o.visible = ph === n;
      grow(stone, ph === n ? 1 : 0);
    });
  }

  // ---------- 5.3 the transformation mask: the outer creature splits open on its strings to show the face inside ----------
  // Closed: a bird's head, a long hooked beak with its lower jaw, a formline eye painted on each side. Open: the head
  // splits down its middle, each half swinging out on a hinge at its outer edge, and the carved human face inside
  // shows: heavy brows, ovoid eyes, nose, open lips, painted cheeks.
  {
    const X = ST.mask, Y = 1.8;
    part(root, cyl(0.12, Y - 0.6, 12), { pal: 'dark', tone: 'lo', name: "支架", pos: [X, (Y - 0.6) / 2, -0.4] });
    const fg = asm('face', root, { title: "內層的臉", sub: "人類祖先,被顯露出來" });
    part(fg, new THREE.SphereGeometry(0.62, 28, 18).scale(0.85, 1.1, 0.55), { pal: 'red', tone: 'hi', name: "內層的臉(人類祖先)", pos: [X, Y, 0], ex: [0, 0, 0.6] });
    for (const sx of [-1, 1]) {
      part(fg, flat([[0, 0], [0.12, 0.05], [0.24, 0.02], [0.24, -0.03], [0.12, -0.01], [0, -0.05]].map(([x, y]) => [sx * x, y]), 0.04), { pal: 'ink', tone: 'mid', name: "眉", pos: [X + sx * 0.05, Y + 0.27, 0.3], rot: [-0.25, 0, 0], ex: [0, 0, 0.6] });
      part(fg, new THREE.SphereGeometry(0.1, 16, 10).scale(1, 0.6, 0.3), { pal: 'paper', tone: 'mid', name: "眼睛(卵形)", pos: [X + sx * 0.19, Y + 0.12, 0.31], ex: [0, 0, 0.6] });
      part(fg, new THREE.SphereGeometry(0.045, 10, 8), { pal: 'ink', tone: 'mid', name: "學生", pos: [X + sx * 0.19, Y + 0.12, 0.34], ex: [0, 0, 0.6] });
      part(fg, flat([[0, 0], [0.1, 0.06], [0.12, -0.08], [0.02, -0.12]], 0.02), { pal: 'dark', tone: 'mid', name: "彩繪臉頰", pos: [X + sx * 0.22, Y - 0.06, 0.29], ex: [0, 0, 0.6] }).scale.x = sx;
    }
    part(fg, new THREE.ConeGeometry(0.07, 0.24, 12).rotateX(-0.35), { pal: 'red', tone: 'mid', name: "鼻子", pos: [X, Y + 0.0, 0.36], ex: [0, 0, 0.6] });
    part(fg, new THREE.TorusGeometry(0.09, 0.03, 8, 20).scale(1.3, 0.6, 1), { pal: 'ink', tone: 'mid', name: "張開的嘴唇", pos: [X, Y - 0.3, 0.3], ex: [0, 0, 0.6] });
    const og = asm('outer', root, { title: "外層面具", sub: "一隻動物的頭,罩在臉上" });
    // the beak in side view (z forward, y up): the upper beak hooked at the tip, the lower jaw under it
    const BEAK = [[0, 0.26], [0.55, 0.2], [1.05, 0.05], [1.26, -0.17], [1.13, -0.27], [1.0, -0.12], [0.55, -0.08], [0.6, -0.17], [0.92, -0.28], [0.4, -0.38], [0, -0.36]];
    const beakGeo = new THREE.ExtrudeGeometry(new THREE.Shape(BEAK.map(([z, y]) => new THREE.Vector2(z, y))), { depth: 0.2, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.1, 0, 0);
    const halves = [-1, 1].map(sx => {
      const pv = new THREE.Group(); pv.position.set(X + sx * 0.75, Y, -0.1); og.add(pv);
      const shell = own(part(pv, new THREE.SphereGeometry(0.8, 24, 16, sx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, 0, Math.PI).scale(1, 1.25, 0.95), { pal: 'paper', tone: 'mid', name: "外層面具(彩繪木)", pos: [-sx * 0.75, 0, 0.1] }));
      shell.material.side = THREE.DoubleSide; shell.userData.home = null;
      part(pv, beakGeo, { pal: 'base', tone: 'mid', name: "鳥喙(半邊)", pos: [-sx * 0.75 + sx * 0.1, -0.12, 0.62] }).userData.home = null;
      part(pv, new THREE.SphereGeometry(0.05, 10, 8), { pal: 'ink', tone: 'mid', name: "鼻孔", pos: [-sx * 0.75 + sx * 0.205, 0.06, 1.05] }).userData.home = null;
      // the painted formline eye: a black ovoid, a paper ring, the pupil, laid on the shell's side
      const p = V(-sx * 0.75 + sx * 0.36, 0.3, 0.1 + 0.639), nrm = V(sx * 0.5625, 0.3, 1.106).normalize();
      [[0.2, 0.13, 'ink', "形線眼(黑色卵形)", 0.01], [0.13, 0.08, 'paper', "眼環", 0.025], [0.06, 0.05, 'ink', "學生", 0.04]].forEach(([a, b, pal, name, off]) => {
        const e = part(pv, new THREE.CircleGeometry(1, 28).scale(a, b, 1), { pal, tone: 'mid', name, pos: p.clone().addScaledVector(nrm, off).toArray() });
        e.lookAt(e.position.clone().add(nrm)); e.userData.home = null; e.material = e.material.clone(); e.material.side = THREE.DoubleSide;
      });
      return { pv, sx };
    });
    const sg = asm('strings', root, { title: "繩子", sub: "由舞者拉動以打開面具" });
    const strings = halves.map(() => { const r = rod(sg, { r: 0.02, pal: 'blue', name: "繩子(由舞者拉動)" }); r.userData.home = null; return r; });
    const hand = V(X, 0.25, 1.2);
    labels.push(mark("內層的臉", () => V(X, Y + 1.2, 0.4)), mark('strings', () => V(X + 0.9, 0.5, 1.2), 'axis'), mark('beak', () => V(X, Y - 0.6, 1.9), 'axis'));
    ups.push(s => {
      const k = M.openU(M.U(s, 'mask'));
      for (const { pv, sx } of halves) pv.rotation.y = sx * 1.6 * k;
      halves.forEach(({ pv, sx }, i) => setRod(strings[i], pv.localToWorld(T1.set(-sx * 0.55, -0.5, 0.75)), hand.clone().add(V(sx * 0.1, -0.3 * k, 0))));
    });
  }

  // ---------- 5.4 Chavín de Huántar: the Old Temple's U, its dark galleries, and the walk to the Lanzón ----------
  {
    const X = ST.chavin;
    ground(root, { at: [X, 0, 0.6], w: 15, d: 12, name: "谷底" });
    // the Old Temple: a U of platforms opening toward the camera (east), the sunken circular plaza in the opening
    const tg = asm('temple', root, { title: "舊神廟", sub: "向東敞開的 U 形石造平台" });
    const mat = shadeMat('paper', { opacity: 0.28 });
    part(tg, box(8, 2.4, 3, 0.04), { pal: 'paper', tone: 'lo', name: "舊神廟的中央量體", pos: [X, 1.2, -2.5], mat, ex: [0, 0, 0] });
    for (const sx of [-1, 1]) part(tg, box(2.2, 1.8, 4.6, 0.04), { pal: 'paper', tone: 'lo', name: "U 形的一翼", pos: [X + sx * 2.9, 0.9, 1.3], mat: shadeMat('paper', { opacity: 0.6 }) });
    part(tg, cyl(1.4, 0.12, 40), { pal: 'base', tone: 'mid', name: "下沉式圓形廣場", pos: [X, 0.0, 1.6] });
    // the galleries inside the central block: narrow passages, and the cross-shaped chamber at the centre
    const GAL = [[[0, 0], [0, -1.6]], [[0, -1.6], [-2.4, -1.6]], [[-2.4, -1.6], [-2.4, -2.6]], [[0, -1.6], [1.4, -1.6]], [[0, -2.6], [0, -3.6]], [[-0.7, -2.6], [0.7, -2.6]]];
    for (const [[x0, z0], [x1, z1]] of GAL) part(root, box(Math.abs(x1 - x0) + 0.3, 0.6, Math.abs(z1 - z0) + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "廊道(不見光的石造通道)", pos: [X + (x0 + x1) / 2, 0.75, (z0 + z1) / 2] });
    const lg = asm('lanzon', root, { title: "蘭松石柱", sub: `花崗岩,約 ${M.CHAVIN.lanzon} 公尺高,位於廊道的中心` });
    // the Lanzón: a tall shaft like a blade, broad at the foot, a notch high up, the tip passing into the gallery above;
    // carved in low relief with the being: its face low on the shaft, fangs, one hand up and one down, a headdress above
    const LZ = [[-0.26, 0], [0.26, 0], [0.22, 1.5], [0.16, 1.9], [0.2, 1.98], [0.12, 2.5], [0.03, 2.75], [-0.08, 2.5], [-0.2, 1.98], [-0.16, 1.9], [-0.22, 1.5]];
    part(lg, flat(LZ, 0.36), { pal: 'red', tone: 'hi', name: "蘭松石柱(有獠牙的神,花崗岩)", pos: [X, 0.45, -2.6], ex: [0, 2.4, 0] });
    for (const [x, y, w, h, name] of [[0, 0.95, 0.3, 0.26, "那個存在的臉"], [0, 0.8, 0.22, 0.05, "尖牙(上唇向後捲起)"], [0, 1.3, 0.3, 0.3, "頭飾(蛇髮)"], [0, 0.45, 0.32, 0.36, "身體與腰帶"]])
      part(lg, box(w, h, 0.05, 0.01), { pal: 'paper', tone: 'mid', name, pos: [X + x, 0.45 + y, -2.6 + 0.2], ex: [0, 2.4, 0] });
    for (const [x0, y0, x1, y1] of [[-0.16, 0.7, -0.24, 1.05], [0.16, 0.7, 0.24, 0.35]]) { const r = rod(lg, { r: 0.025, pal: 'paper', name: x1 < 0 ? "右手舉起" : "左手放下" }); setRod(r, V(X + x0, 0.45 + y0, -2.37), V(X + x1, 0.45 + y1, -2.37)); }
    // tenon heads: carved heads set in a row high on the outer walls, a human face turning into a fanged animal's
    const th = inst(tg, box(0.22, 0.26, 0.3, 0.05), 40, { pal: 'paper', tone: 'mid', name: "榫頭(一張正在變形的臉)" }); th.begin();
    for (let i = 0; i < 13; i++) th.put(X - 3.6 + 0.6 * i, 2.1, -1.0 + 0.12);
    for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) th.put(X + sx * 4.02, 1.55, -0.6 + 0.6 * i, 0, Math.PI / 2, 0);
    th.end();
    // the pilgrim's way: from the plaza in, through the turns, to the chamber
    const pg = asm('path', root, { title: "入口", sub: "黑暗、狹窄、曲折:神出現在盡頭" });
    const WAY = [[0, 2.6], [0, 0.4], [0, -1.6], [0, -2.25]].map(([x, z]) => V(X + x, 0.8, z));
    const legs = WAY.slice(1).map(() => { const r = rod(pg, { r: 0.04, pal: 'blue', name: "朝聖者之路" }); r.userData.home = null; return r; });
    const who = dot(pg, { r: 0.13, pal: 'blue', name: "朝聖者" }); who.userData.home = null;
    labels.push(mark("蘭松", () => V(X + 0.9, 3.4, -2.6)), mark('galleries', () => V(X - 3.6, 2.8, -1.6), 'axis'), mark("圓形廣場", () => V(X, 0.4, 3.4), 'axis'));
    ups.push(s => {
      const w = M.walkU(M.U(s, 'chavin')) * (WAY.length - 1);
      legs.forEach((r, i) => { const t = Math.min(Math.max(w - i, 0), 1); r.visible = t > 0.01; if (r.visible) setRod(r, WAY[i], WAY[i].clone().lerp(WAY[i + 1], t)); });
      const i = Math.min(Math.floor(w), WAY.length - 2); who.position.copy(WAY[i]).lerp(WAY[i + 1], w - i); who.position.y = 1.0;
    });
  }

  // ---------- 5.4 the Great Serpent Mound: the serpent drawn along the ridge, its head toward the summer solstice sunset ----------
  {
    const X = ST.serpent;
    ground(root, { at: [X, 0, 0], w: 18, d: 12, name: "俄亥俄布拉許溪上方的台地" });
    // the head points west-northwest (sunsetAz), north is −z; the body winds back east in seven curves to a coiled tail
    const az = M.sunsetAz * Math.PI / 180, dir = V(Math.sin(az), 0, -Math.cos(az)), side = V(-dir.z, 0, dir.x);
    const head = V(X, 0.2, 0).addScaledVector(dir, 5.5);
    const ctrl = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14; ctrl.push(head.clone().addScaledVector(dir, -11 * t).addScaledVector(side, 0.9 * Math.sin(Math.PI * 7 * t) * (0.4 + 0.6 * t))); }
    const tail = ctrl[ctrl.length - 1], back = dir.clone().negate();
    for (let i = 1; i <= 14; i++) { const a = i / 14 * 2.5 * TAU, r = 1.0 * (1 - i / 16); ctrl.push(tail.clone().addScaledVector(back, 0.4 + r * Math.sin(a) * 0.9 + 0.3).addScaledVector(side, r * Math.cos(a) - 1.0 + 0.0)); }
    const path = new THREE.CatmullRomCurve3(ctrl), NT = 220;
    const sg = asm('serpent', root, { title: "大蛇丘", sub: `土方工程,長約 ${M.SERPENT.ft.toLocaleString('en-US')} 英尺(${M.SERPENT.m} 公尺)` });
    const geo = liveTube(NT, 0.22, 8), body = part(sg, geo, { pal: 'red', tone: 'hi', name: "蛇的身體(低矮的土丘)" }); body.userData.home = null;
    const hd = part(sg, new THREE.TorusGeometry(0.75, 0.2, 10, 32).rotateX(Math.PI / 2).scale(1.3, 1, 0.8), { pal: 'red', tone: 'hi', name: "頭部的橢圓形(眼睛、蛋,還是太陽?)", pos: head.clone().addScaledVector(dir, 0.9).toArray() }); hd.rotation.y = -az + Math.PI / 2; hd.userData.home = null;
    // the open jaws: two arcs from the neck flaring round the oval, as the survey plans draw them
    const jaws = [-1, 1].map(sd => { const J = [[0.1, 0.3], [0.5, 1.05], [1.3, 1.0], [1.85, 0.45]].map(([a, b]) => head.clone().addScaledVector(dir, a).addScaledVector(side, sd * b)); return J.slice(1).map((q, i) => { const r = rod(sg, { r: 0.16, pal: 'red', name: "張開的嘴" }); setRod(r, J[i], q); r.userData.home = null; return r; }); }).flat();
    const pts = Array.from({ length: NT + 1 }, () => V());
    // the sunset at the summer solstice, setting along the head's axis
    const ug = asm('sunset', root, { title: "夏至日落", sub: `在這個緯度,偏離正北約 ${Math.round(M.sunsetAz)}°` });
    const sun = part(ug, new THREE.SphereGeometry(0.45, 24, 16), { pal: 'blue', tone: 'lit', name: "落下的太陽" }); sun.userData.home = null;
    const ray = rod(ug, { r: 0.04, pal: 'blue', name: "日落的方向線" }); ray.userData.home = null;
    labels.push(mark('head', () => head.clone().addScaledVector(dir, 1.2).add(V(0, 0.8, 0))), mark("盤捲的尾巴", () => tail.clone().add(V(0.4, 0.8, 1.6)), 'axis'), mark('N', () => V(X, 0.2, -6.2), 'axis'));
    ups.push(s => {
      const u = M.U(s, 'serpent'), d = Math.max(M.drawU(u), 1e-3);
      // drawn from the tail to the head
      for (let i = 0; i <= NT; i++) path.getPointAt(1 - d * (1 - i / NT), pts[i]);
      geo.update(pts);
      grow(hd, d > 0.99 ? 1 : 0); for (const j of jaws) j.visible = d > 0.99;
      const k = M.sunU(u), far = head.clone().addScaledVector(dir, 4);
      sun.position.copy(far).add(V(0, 0.45 + 3.2 * (1 - k), 0)); sun.visible = u > 0.48 && u < 0.97;
      ray.visible = k > 0.98 && u < 0.97; setRod(ray, sun.position, head.clone().add(V(0, 0.3, 0)));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
const frac = x => x - Math.floor(x);
