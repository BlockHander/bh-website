// The figure: the Earth as a globe, a little town that flattens into its own map, a map with a key, a walk by the
// compass, and a board of landforms, one scene per idea along +x. Colour code: red is the place the page is about
// (you are here, the school, the walker, the landform named now); blue is water, always. Every place and step comes
// from model.js.
import * as THREE from 'three';
import { globe, house, building, tree, road, ground, child, V } from '../town.js';
import { part, box, cyl, liveTube } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, above: 40, key: 80, compass: 120, land: 160, world: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const W = V();
  // a globe that leans and turns; names on it show only while their side faces the reader
  function spinning(key, x, title, sub, names = []) {
    const g = asm(key, root, { title, sub });
    const tilt = new THREE.Group(); tilt.position.set(x, 0, 0); tilt.rotation.z = -M.TILT * Math.PI / 180; g.add(tilt);
    const G = globe(tilt, { R: 3 }); G.land.userData.home = null;
    for (const [nm, lon, lat, cls] of names) { const p = G.P(lon, lat, 3.15); mark(nm, () => { W.copy(p); G.localToWorld(W); return W.z > 1.2 ? W.clone() : null; }, cls); }
    ups.push(c => { G.rotation.y = M.spin(c); });
    return G;
  }

  // ---------- opener: the Earth, and you are here ----------
  {
    const G = spinning('earth0', ST.open, "地球", "地球儀是地球的模型", [["你在這裡", M.HERE[0], M.HERE[1] - 9, "num sm red"]]);
    const hg = asm('here0', G, { title: "你在這裡", sub: "在美國，在北美洲" });   // on the globe, so it turns with it
    const p = G.P(...M.HERE, 3.06), pin = new THREE.Group(); pin.position.copy(p); pin.quaternion.setFromUnitVectors(V(0, 1, 0), p.clone().normalize()); hg.add(pin);
    part(pin, cyl(0.04, 0.45, 10), { pal: 'dark', tone: 'mid', name: "銷釘", pos: [0, 0.22, 0] });
    part(pin, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'red', tone: 'hi', name: "你在這裡", pos: [0, 0.5, 0] });
  }

  // ---------- D2.Geo.1.K-2 a map is a picture from above: the town flattens ----------
  {
    const ox = ST.above;
    const tg = asm('town1', root, { title: "一個小鎮", sub: "房子、一所學校、樹和一條馬路" });
    ground(tg, 9, 7, [ox, 0], { name: "地面" });
    road(tg, [ox - 4.2, 0.6], [ox + 4.2, 0.6], { w: 0.8 });
    const things = [];
    [[-3, -1.2], [-1.5, -1.2], [-3, 2.2], [-1.5, 2.2]].forEach(([x, z]) => { const h = house(tg, { name: "一棟房屋" }); h.position.set(ox + x, 0, z); things.push(h); });
    const sg = asm('school1', root, { title: "The school", sub: "同一棟建築，先從側面看，再從上面看" });
    const sc = building(sg, { w: 2.4, d: 1.4, h: 1.3, name: "The school", pal: 'red' }); sc.position.set(ox + 2, 0, -1.3); things.push(sc);
    [[1, 2.2], [2.2, 2.4], [3.3, 2.0]].forEach(([x, z]) => { const t = tree(tg, { name: "一棵樹" }); t.position.set(ox + x, 0, z); things.push(t); });
    things.forEach(t => t.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    ups.push(c => { const f = M.flat1(c); things.forEach(t => { t.scale.y = 1 - f * 0.94; }); });
  }

  // ---------- D2.Geo.2.K-2 a map key ----------
  {
    const ox = ST.key - 1.4, sq = (g, x, z, s, pal, name) => part(g, box(s, 0.08, s, 0.01), { pal, tone: 'mid', name, pos: [x, 0.04, z] });
    const mg = asm('map2', root, { title: "小鎮的地圖", sub: "每樣東西都畫成符號，從上面看" });
    ground(mg, 8, 7, [ox, 0], { name: "地圖" });
    part(mg, box(8, 0.05, 0.5, 0.01), { pal: 'dark', tone: 'lo', name: "道路", pos: [ox, 0.05, 0.6] });
    [[-3, -1.2], [-1.5, -1.2], [-3, 2.2], [-1.5, 2.2]].forEach(([x, z]) => sq(mg, ox + x, z, 0.8, 'base', "眾議院"));
    [[1, 2.2], [2.2, 2.4], [3.3, 2.0]].forEach(([x, z]) => part(mg, cyl(0.32, 0.08, 24), { pal: 'paper', tone: 'mid', name: "樹", pos: [ox + x, 0.04, z] }));
    const sg = asm('school2', root, { title: "The school", sub: "地圖上的一個紅色方塊" });
    sq(sg, ox + 2, -1.3, 1.3, 'red', "學校");
    const kg = asm('key2', root, { title: "地圖圖例", sub: "說明每個符號的意思" });
    const kx = ST.key + 4.6;
    part(kg, box(2.6, 0.08, 4.2, 0.02), { pal: 'paper', tone: 'mid', name: "地圖圖例", pos: [kx, 0.04, 0] });
    const kz = i => -1.4 + i * 0.95;
    sq(kg, kx - 0.8, kz(0), 0.4, 'base', "眾議院"); sq(kg, kx - 0.8, kz(1), 0.4, 'red', "學校");
    part(kg, cyl(0.2, 0.1, 20), { pal: 'paper', tone: 'mid', name: "樹", pos: [kx - 0.8, 0.06, kz(2)] });
    part(kg, box(0.5, 0.1, 0.18, 0.01), { pal: 'dark', tone: 'lo', name: "道路", pos: [kx - 0.8, 0.06, kz(3)] });
    M.KEY2.forEach(([k], i) => mark(k, V(kx - 0.3, 0.1, kz(i)), 'mark'));
    mark('KEY', V(kx - 0.2, 0.1, -2.4), "num sm");
    const ring = part(kg, new THREE.TorusGeometry(0.34, 0.04, 8, 36).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "指標" }); ring.userData.home = null;
    const spots = [[ox - 3, -1.2], [ox + 2, -1.3], [ox + 1, 2.2], [ox - 3.6, 0.6]];
    ups.push(c => { const i = M.key2(c), p = M.frac(M.U(c) * M.KEY2.length), onMap = p > 0.5, [x, z] = onMap ? spots[i] : [kx - 0.8, kz(i)]; ring.position.set(x, 0.14, z); ring.scale.setScalar(onMap ? (i === 1 ? 2.4 : 1.7) : 1); });
  }

  // ---------- D2.Geo.2.K-2 directions: north, south, east, west ----------
  {
    const ox = ST.compass - 1.2, B = 1.5, x0 = ox - 2.2, z0 = 2.4, P = ([e, n]) => V(x0 + e * B, 0, z0 - n * B);   // north is −z: up on the map
    const gg = asm('grid3', root, { title: "街道", sub: "每一格是一個街區" });
    ground(gg, 7.6, 7.4, [ox, 0], { name: "地圖" });
    for (let k = 0; k <= 4; k++) { road(gg, [x0 - 0.7, z0 - k * B], [x0 + 3 * B + 0.7, z0 - k * B], { w: 0.25, name: "街道" }); }
    for (let k = 0; k <= 3; k++) road(gg, [x0 + k * B, z0 + 0.6], [x0 + k * B, z0 - 4 * B - 0.6], { w: 0.25, name: "街道" });
    const hg = asm('home3', root, { title: "住家", sub: "散步開始的地方" });
    house(hg, { w: 0.6, d: 0.5, h: 0.4, name: "住家" }).position.copy(P([0, 0])).add(V(-0.6, 0, 0.5));
    const pg = asm('park3', root, { title: "公園", sub: `從家出發,往北 ${M.NORTH3} 個街區、往東 ${M.EAST3} 個街區` });
    tree(pg, { s: 0.7, name: "公園" }).position.copy(P([M.EAST3, M.NORTH3])).add(V(0.5, 0, -0.5));
    const cg = asm('compass3', root, { title: "指南針", sub: "北、東、南、西" });
    const cx = ST.compass + 4.4, cz = -1.6;
    for (const [d, a] of [['N', 0], ['E', 1], ['S', 2], ['W', 3]]) {
      const ang = a * Math.PI / 2, dir = V(Math.sin(ang), 0, -Math.cos(ang));
      part(cg, new THREE.ConeGeometry(0.2, 0.9, 4).rotateX(-Math.PI / 2).rotateY(-ang), { pal: d === 'N' ? 'red' : 'paper', tone: 'mid', name: d === 'N' ? "北方" : "方向", pos: [cx + dir.x * 0.55, 0.1, cz + dir.z * 0.55] });
      mark(d, V(cx + dir.x * 1.35, 0.1, cz + dir.z * 1.35), d === 'N' ? "num red" : 'num');
    }
    const wg = asm('walker3', root, { title: "行人", sub: "先往北走,再往東走" });
    const w = child(wg, { pal: 'red', name: "行人" }); w.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const path = liveTube(64, 0.06, 8), pm = part(wg, path, { pal: 'red', tone: 'hi', name: "路徑" }); pm.userData.home = null;
    const pts = Array.from({ length: 65 }, () => V());
    ups.push(c => { const b = M.walk3(c); w.position.copy(P(M.pos3(b))); pm.visible = b > 0.02; if (pm.visible) { pts.forEach((q, i) => q.copy(P(M.pos3(b * i / 64))).add(V(0, 0.08, 0))); path.update(pts); } });
  }

  // ---------- D2.Geo.3.K-2 land and water ----------
  {
    const ox = ST.land;
    const lg = asm('land4', root, { title: "陸地", sub: "山、丘陵和平原" });
    const wg = asm('water4', root, { title: "水", sub: "一條河、一座湖和海洋" });
    part(lg, box(7, 0.3, 7, 0.04), { pal: 'paper', tone: 'mid', name: "平原", pos: [ox - 1.5, -0.15, 0] });
    part(wg, box(3.4, 0.2, 7, 0.04), { pal: 'blue', tone: 'mid', name: "海洋", pos: [ox + 3.7, -0.2, 0] });
    part(lg, new THREE.ConeGeometry(1.5, 2.6, 7), { pal: 'base', tone: 'mid', name: "山", pos: [ox - 3.4, 1.3, -2] });
    part(lg, new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.55, 1), { pal: 'base', tone: 'mid', name: "山丘", pos: [ox - 0.6, 0, -2.3] });
    part(wg, cyl(0.9, 0.06, 40), { pal: 'blue', tone: 'mid', name: "湖", pos: [ox - 3, 0.02, 1.8] });
    part(lg, new THREE.SphereGeometry(0.75, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.45, 1), { pal: 'paper', tone: 'mid', name: "島嶼", pos: [ox + 3.8, -0.1, 1.4] });
    const rv = new THREE.CatmullRomCurve3([V(ox - 2.8, 0.03, -1.1), V(ox - 1.6, 0.03, -0.2), V(ox - 0.3, 0.03, 0.4), V(ox + 1, 0.03, 0.1), V(ox + 2.2, 0.03, 0.4)]);
    part(wg, new THREE.TubeGeometry(rv, 60, 0.14, 8), { pal: 'blue', tone: 'mid', name: "河流" });
    const spots = { mountain: [-3.4, 2.7, -2], hill: [-0.6, 0.75, -2.3], plain: [0.8, 0.1, 2.0], river: [-0.3, 0.2, 0.4], lake: [-3, 0.2, 1.8], island: [3.8, 0.35, 1.4], ocean: [3.7, 0.05, -1.6] };
    M.FORMS4.forEach(([k]) => { const [x, y, z] = spots[k]; mark(k, V(ox + x, y - 0.1, z + 0.75)); });
    const fg = asm('pin4', root, { title: "這一個", sub: "現在說到的地形或水域" });
    const pin = new THREE.Group(); fg.add(pin);
    part(pin, cyl(0.035, 0.5, 10), { pal: 'dark', tone: 'mid', name: "銷釘", pos: [0, 0.25, 0] });
    part(pin, new THREE.SphereGeometry(0.15, 16, 12), { pal: 'red', tone: 'hi', name: "銷釘", pos: [0, 0.55, 0] });
    pin.traverse(o => { if (o.isMesh) o.userData.home = null; });
    ups.push(c => { const i = M.form4(c), j = (i + 1) % M.FORMS4.length, m = M.smooth(0.8, 1, M.hop4(c)), A = spots[M.FORMS4[i][0]], Bq = spots[M.FORMS4[j][0]];
      pin.position.set(ox + A[0] + (Bq[0] - A[0]) * m, A[1] + (Bq[1] - A[1]) * m + Math.sin(Math.PI * m) * 1.2, A[2] + (Bq[2] - A[2]) * m); });
  }

  // ---------- D2.Geo.3.K-2 continents and oceans ----------
  spinning('world5', ST.world, "地球儀", `${M.CONTINENTS.length} 個大洲和 ${M.OCEANS.length} 個大洋`,
    [...M.CONTINENTS.map(([n, lo, la]) => [n, lo, la, 'mark']), ...M.OCEANS.map(([n, lo, la]) => [n, lo, la, "num sm blue"])]);
  live(() => V(ST.world, -3.9, 0), () => M.facing(now), "num red");

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
