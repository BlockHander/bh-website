// The figure for 20th-Century Global Conflicts: one scene per idea along +x, the camera flying between them page by page.
// Maps are hex relief (../maps.js) over european/geo.js; who holds a tile is set per frame from a date clock, each
// tile's dates worked out at build from a few dated regions (model.js). Colour code. 8.1 (Europe, 1914–1918): red the
// Central Powers, blue the Allies, low while only allied, raised at war; ink the Western Front, pins at the battles.
// 8.2 (the trench in section): blue the Allied side and its weapons (the gun, the shell, the tank, the aircraft), red
// the German side (its soldiers, the machine gun's bursts), dark the wire and the gas. 8.3 (Russia, 1917–1921): red
// the Bolsheviks, blue the Whites and the Allied landings, dark the Central Powers' occupation, raised paper the
// Provisional Government and the new states. 8.4 (the peace, 1918–1923): blue the new states, red land taken from the
// defeated (by neighbours, plebiscites, the League, or as mandates), dark the defeated. 8.5: unemployment bars, red
// Germany, blue Britain, dark the United States. 8.6 (1919–1939): blue parliamentary governments, red dictatorships,
// dark the Soviet Union. Cover, 8.7, 8.8 (1936–1945): red the Axis and what it held, blue the Allies and the liberated,
// dark the Soviet Union while it was Germany's partner and Vichy France. 8.9 (1933–1945): dark Nazi Germany, its allies
// and what they held; red the five killing centers; ink the steps of persecution; blue the rescue of Denmark's Jews.
// 8.10: a timeline, red the new physics, blue thought and the arts, dark women's votes. 8.11: the chain of causes, red
// the wars, blue the economic causes, dark the political ones, paper the results. Every loop closes on its 30 s run.
import * as THREE from 'three';
import { part, box, cyl, liveTube, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, bars, dot } from '../kit.js';
import { hexMap, pawn } from '../maps-europe.js';
import { MAPS } from '../geo-europe.js';
import * as M from './model.js';

const { frac, smooth } = M;
const TAU = 2 * Math.PI;
export const ST = { front: 0, trench: 40, russia: 72, peace: 115, slump: 155, dict: 190, axis: 230, holo: 270, time: 310, cause: 350 };
// where each map sits (hexMap options), so pages.js can aim the camera at a place without building the map
export const MAPAT = {
  front: { key: 'europe', at: [ST.front, 0, 0], width: 24 },
  russia: { key: 'europe', at: [ST.russia, 0, 0], width: 24, crop: [13.5, 48, 40, 64] },
  peace: { key: 'europe', at: [ST.peace, 0, 0], width: 24 },
  dict: { key: 'europe', at: [ST.dict, 0, 0], width: 24 },
  axis: { key: 'europe', at: [ST.axis, 0, 0], width: 24 },
  holo: { key: 'europe', at: [ST.holo, 0, 0], width: 24, crop: [-6, 40, 41, 60] },
};
// the world point of (lon, lat) on a named map, as hexMap's P (the land's top, y = 0.3)
export function geoAt(name, lon, lat) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [o.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0.3, o.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a see-through material shared by a group's parts, so a cloud or a burst can fade rather than switch
const fadeMat = pal => { const m = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.uniforms.uOpacity.value = a; }; return m; };
// each tile's region (the first that holds it) and, per anchor point, its place in the region's spread: 0 at the
// point, 1 at the region's farthest tile, so a change can run across a region from where it began
function claim(map, regions) {
  const reg = new Int16Array(map.tiles.length).fill(-1);
  regions.forEach((r, j) => { for (const t of map.tiles) if (reg[t.i] < 0 && r.where(t)) reg[t.i] = j; });
  const spread = pt => {
    const f = new Float32Array(map.tiles.length), far = regions.map(() => 1e-6);
    for (const t of map.tiles) { const j = reg[t.i], p = j >= 0 && pt(regions[j], j); if (p) far[j] = Math.max(far[j], map.deg(t, ...p)); }
    for (const t of map.tiles) { const j = reg[t.i], p = j >= 0 && pt(regions[j], j); f[t.i] = p ? map.deg(t, ...p) / far[j] : 0; }
    return f;
  };
  // each region's middle, for a ripple from its centre
  const mid = regions.map((r, j) => { const ts = map.tiles.filter(t => reg[t.i] === j); return ts.length ? [ts.reduce((a, t) => a + t.lon, 0) / ts.length, ts.reduce((a, t) => a + t.lat, 0) / ts.length] : null; });
  return { reg, spread, mid };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 8.1 Europe goes to war: the blocs, the July crisis, the front, 1914–1918 ----------
  {
    const map = hexMap(root, 'europe', MAPAT.front), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const pol = map.tiles.map(t => { const k = M.polity1914(t); return M.SIDES[k] ? k : null; });
    const far = {}; map.tiles.forEach((t, i) => { const k = pol[i]; if (k) far[k] = Math.max(far[k] || 1e-6, map.deg(t, ...M.SIDES[k].cap)); });
    const lag = map.tiles.map((t, i) => pol[i] ? 0.012 * map.deg(t, ...M.SIDES[pol[i]].cap) / far[pol[i]] : 0);   // the news reaches the far provinces over about four days
    const red = map.layer(asm('central', root, { title: "中央同盟國", sub: "德國、奧匈帝國、鄂圖曼帝國、保加利亞" }), { pal: 'red', name: "同盟國", where: t => !!pol[t.i] });
    const blue = map.layer(asm('allies', root, { title: "協約國", sub: "法國、俄國、英國、塞爾維亞、比利時；1915 年起有義大利" }), { pal: 'blue', name: "協約國", where: t => !!pol[t.i] });
    const sg = asm('sarajevo', root, { title: "塞拉耶佛，1914 年 6 月 28 日", sub: "斐迪南大公遇刺" });
    const spin = map.pin(sg, M.SARAJEVO.lon, M.SARAJEVO.lat, { pal: 'ink', name: "塞拉耶佛：暗殺事件", s: 1.6 });
    const wg = asm('sweep', root, { title: "德國橫掃比利時", sub: "施里芬計畫，1914 年 8–9 月" });
    const sweep = map.growRoute(wg, M.SWEEP.pts, { pal: 'red', r: 0.09, lift: 0.18, name: "德軍推進" });
    const head = part(wg, new THREE.ConeGeometry(0.2, 0.42, 24), { pal: 'red', tone: 'hi', name: "德軍推進" }); head.userData.home = null;
    const fg = asm('front', root, { title: "西線", sub: "1914 年底定型；1918 年移動" });
    const N = 96, fgeo = liveTube(N, 0.08, 8), fline = part(fg, fgeo, { pal: 'ink', tone: 'hi', name: "壕溝戰線" }); fline.userData.home = null;
    const fq = Array.from({ length: N + 1 }, () => V());
    const pg = asm('battles', root, { title: "戰役", sub: "各在其日期升起" });
    const pins = M.FRONT_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.3 }) }));
    let t0 = M.FRONTCLOCK.a0;
    const on = (k, lo, la) => mark(M.SIDES[k].name, () => M.SIDES[k].steps[0][0] <= t0 + 1e-6 ? P(lo, la, 0.5) : null);
    const OFF = { tannenberg: [0.9, -0.4], marne: [-1.1, 0.5], gallipoli: [1.2, 0.3], verdun: [1.1, 0.35], dublin: [-1.0, -0.3], somme: [-1.3, -0.3], caporetto: [1.3, 0.2], petrograd: [-1.3, -0.3] };
    labels.push(on('de', 10.3, 51.2), on('ah', 18.6, 47.4), on('ru', 37, 55.5), on('fr', 1.5, 46.4), on('uk', -2.2, 53.4), on('it', 13.2, 42.6), on('ot', 34, 39.2), on('rs', 21.2, 43.5), on('bg', 25.4, 42.7), on('ro', 25.5, 45.4),
      mark("塞拉耶佛", () => P(M.SARAJEVO.lon - 1.6, M.SARAJEVO.lat + 0.6, 1.0)),
      ...pins.map(({ p }) => mark(p.name, () => t0 >= p.t && !(p.end && t0 > p.end + 0.1) ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      { ...mark('', () => P(-9.5, 62, 0.2), 'board'), text: () => M.dayText(t0) });
    ups.push(s => {
      const t = M.frontDate(s.c); t0 = t;
      red.set(x => { const k = pol[x.i]; return k ? M.sideLevel(M.SIDES[k].steps, 'red', t - lag[x.i]) : 0; });
      blue.set(x => { const k = pol[x.i]; return k ? M.sideLevel(M.SIDES[k].steps, 'blue', t - lag[x.i]) : 0; });
      sc(spin, 1 + 0.12 * Math.sin(TAU * s.c / 2.5) * (1 - smooth(M.SARAJEVO.t + 0.1, M.SARAJEVO.t + 0.12, t)));   // it pulses through the crisis
      const u = smooth(M.SWEEP.t0, M.SWEEP.t1, t), fade = 1 - smooth(M.FRONT.set[1], M.FRONT.set[1] + 0.1, t);
      sweep.set(u * fade > 0.004 ? u : 0);
      sc(head, u > 0.01 ? fade : 0);
      if (head.visible) { const a = sweep.at(Math.max(u - 0.02, 0)), b = sweep.at(u); head.position.copy(b); head.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); }
      const f = M.frontAt(t);
      fline.visible = !!f && f.grown > 0.004;
      if (fline.visible) {
        const c = new THREE.CatmullRomCurve3(f.pts.map(([lo, la]) => P(lo, la, 0.16)), false, 'centripetal');
        for (let i = 0; i <= N; i++) fq[i].copy(c.getPointAt(Math.min(f.grown * i / N, 1)));
        fgeo.update(fq);
      }
      for (const { p, g } of pins) sc(g, smooth(p.t, p.t + 0.03, t) * (p.end ? 1 - smooth(p.end, p.end + 0.05, t) : 1));
      map.flush();
    });
  }

  // ---------- 8.2 the trench in cross-section: wire, the machine gun, artillery, gas, the tank, the aircraft ----------
  {
    const X = ST.trench, Tr = M.TRENCH, W = Tr.width;
    const at = (x, y, z = 0) => V(X + x, y, z);
    const gg = asm('nomansland', root, { title: "無人地帶", sub: "兩條戰線之間的土地，被砲火炸得滿是彈坑" });
    const shape = new THREE.Shape([V(-9, -Tr.depth), V(9, -Tr.depth), ...[...Tr.top].reverse().map(([x, y]) => V(x, y))].map(p => new THREE.Vector2(p.x, p.y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false }); geo.translate(X, 0, -W / 2);
    part(gg, geo, { pal: 'paper', tone: 'mid', name: "地面剖面" });
    // the two lines: duckboards, sandbag parapets, soldiers on the firestep
    const side = (key, title, sub, sgn, pal) => {
      const g = asm(key, root, { title, sub });
      part(g, box(0.6, 0.05, W - 0.1, 0.01), { pal: 'dark', tone: 'lo', name: "木板路", pos: [X + sgn * 6.2, -1.47, 0] });
      for (let z = -1.2; z <= 1.21; z += 0.6) for (let r = 0; r < 2; r++) {
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "沙袋（胸牆）", pos: [X + sgn * (5.3 - 0.05 * r), 0.1 + 0.2 * r, z + 0.15 * r], ex: [-sgn * 0.3, 0.3, 0] });
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "沙袋（背牆）", pos: [X + sgn * 6.8, 0.1 + 0.2 * r, z + 0.15 * r], ex: [sgn * 0.3, 0.3, 0] });
      }
      for (const z of [-0.9, 0, 0.9]) { const p = pawn(g, { pal, s: 2.2, name: sgn < 0 ? "協約國士兵" : "德國士兵" }); p.position.copy(at(sgn * 5.75, -0.9, z)); }
      return g;
    };
    side('alliedtrench', "協約國戰壕", "射擊踏台、木板路、沙袋；後方有支援壕", -1, 'blue');
    side('germantrench', "德軍戰壕", "往往更深、構築更好，設有混凝土掩體", 1, 'red');
    // barbed wire: a coil along each line, on stakes
    const wg = asm('wire', root, { title: "鐵絲網", sub: "每條戰壕前都有成片的鐵絲網" });
    for (const x0 of [-4.4, 4.4]) {
      const pts = []; for (let i = 0; i <= 480; i++) { const a = TAU * 8 * i / 480; pts.push(at(x0 + 0.28 * Math.cos(a), 0.3 + 0.28 * Math.sin(a), -W / 2 + 0.1 + (W - 0.2) * i / 480)); }
      part(wg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 960, 0.014, 5), { pal: 'dark', tone: 'mid', name: "鐵絲網" });
      for (const z of [-1.2, 0, 1.2]) part(wg, cyl(0.03, 0.75, 8), { pal: 'dark', tone: 'mid', name: "鐵絲網樁", pos: [X + x0, 0.37, z] });
    }
    // the German machine gun on its parapet, and its bursts flying west
    const mg = asm('mg', root, { title: "機槍", sub: "每分鐘約 400–600 發，由幾個人的機槍組操作" });
    const MGX = 5.05, MGY = 0.55;
    part(mg, box(0.34, 0.16, 0.18, 0.02), { pal: 'ink', tone: 'hi', name: "機槍", pos: [X + MGX + 0.12, MGY, 0.3] });
    { const b = part(mg, cyl(0.035, 0.6, 10), { pal: 'ink', tone: 'hi', name: "機槍槍管", pos: [X + MGX - 0.28, MGY, 0.3] }); b.rotation.z = Math.PI / 2; }
    const tracer = Array.from({ length: 4 }, () => { const d = dot(mg, { r: 0.05, pal: 'red', name: "一陣連發射擊" }); d.userData.home = null; return d; });
    // an Allied field gun behind the lines, and its shells
    const ag = asm('guns', root, { title: "砲兵", sub: "這場戰爭的頭號殺手：多數傷亡來自砲彈" });
    part(ag, box(0.7, 0.3, 0.6, 0.04), { pal: 'dark', tone: 'mid', name: "野砲", pos: [X - 8.3, 0.15, -0.6] });
    { const b = part(ag, cyl(0.07, 1.1, 12), { pal: 'dark', tone: 'hi', name: "野砲砲管", pos: [X - 7.95, 0.55, -0.6] }); b.rotation.z = -Math.PI / 2 + 0.75; }
    for (const z of [-0.95, -0.25]) { const w = part(ag, cyl(0.28, 0.06, 20), { pal: 'base', tone: 'mid', name: "砲輪", pos: [X - 8.3, 0.28, z] }); w.rotation.x = Math.PI / 2; }
    const shell = dot(ag, { r: 0.1, pal: 'blue', name: "一個貝殼" }); shell.userData.home = null;
    const burstMat = fadeMat('dark'), burst = part(ag, new THREE.SphereGeometry(0.5, 20, 14), { pal: 'dark', tone: 'lo', name: "砲彈爆炸", mat: burstMat }); burst.userData.home = null;
    const GUN = [-7.55, 0.95], TGT = [6.1, 3.8, 5.3, 2.2, 6.8, 4.6];   // a shell every 5 s, six targets a run
    // gas, released from cylinders on the German parapet, drifting west into the Allied trench
    const gs = asm('gas', root, { title: "毒氣", sub: "氯氣（1915），後來有光氣與芥子氣" });
    for (const z of [-1, -0.3, 0.4, 1.1]) part(gs, cyl(0.07, 0.42, 10), { pal: 'dark', tone: 'mid', name: "毒氣鋼瓶", pos: [X + 5.0, 0.21, z] });
    const gasMat = fadeMat('dark'), cloud = new THREE.Group(); gs.add(cloud);
    const puffs = [[-0.6, 0, -0.9, 0.7], [0.1, 0.15, -0.2, 0.85], [0.7, -0.05, 0.6, 0.75], [-0.2, 0.3, 0.9, 0.6], [0.5, 0.35, -0.8, 0.6], [-0.8, 0.2, 0.3, 0.65]].map(([x, y, z, r], i) => {
      const m = part(cloud, new THREE.SphereGeometry(r, 18, 12), { pal: 'dark', tone: 'lo', name: "毒氣雲", mat: gasMat, pos: [x, y, z] }); m.userData.home = null; return { m, x, y, z, i };
    });
    // a British tank (the lozenge-shaped Mark I) crossing the trench and no man's land
    const tk = asm('tank', root, { title: "水槽", sub: "1916 年 9 月於索姆河首次使用" });
    const tank = new THREE.Group(); tk.add(tank);
    const hull = new THREE.Shape([[-0.75, 0], [0.65, 0], [1.0, 0.55], [0.85, 0.8], [-0.85, 0.8], [-1.0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)));
    const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.9, bevelEnabled: false }); hg.translate(0, 0, -0.45);
    part(tank, hg, { pal: 'blue', tone: 'mid', name: "坦克車身與履帶" });
    part(tank, box(0.5, 0.32, 0.22, 0.03), { pal: 'blue', tone: 'mid', name: "側砲塔", pos: [0.05, 0.42, 0.55] });
    { const b = part(tank, cyl(0.04, 0.45, 8), { pal: 'ink', tone: 'hi', name: "坦克砲", pos: [0.45, 0.45, 0.55] }); b.rotation.z = Math.PI / 2; }
    tank.traverse(o => { if (o.userData) o.userData.home = null; });
    // an Allied reconnaissance biplane circling over the lines
    const pl = asm('plane', root, { title: "飛機", sub: "偵察、為砲兵觀測，然後空戰與轟炸" });
    const plane = new THREE.Group(); pl.add(plane);
    part(plane, box(1.0, 0.14, 0.14, 0.03), { pal: 'base', tone: 'mid', name: "雙翼機機身" });
    for (const y of [0.13, -0.08]) part(plane, box(0.32, 0.03, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: "雙翼機機翼", pos: [0.12, y, 0] });
    part(plane, box(0.16, 0.03, 0.6, 0.01), { pal: 'blue', tone: 'mid', name: "雙翼機尾翼", pos: [-0.48, 0.04, 0] });
    plane.traverse(o => { if (o.userData) o.userData.home = null; });
    let ph = M.trenchPhase(0);
    labels.push(mark("協約國戰壕", () => at(-6.0, 1.05, 1.6)), mark("德軍戰壕", () => at(5.9, 1.05, 1.6)), mark("無人地帶", () => at(0, 0.3, 1.7)),
      mark('firestep', () => at(-5.3, -1.0, 1.7), 'tick'), mark("鐵絲網", () => at(-4.4, 0.9, 1.6)), mark("機關槍", () => at(MGX, 1.0, 0.3)),
      mark('artillery', () => at(-8.3, 1.4, -0.6)), mark('aircraft', () => plane.position.clone().add(V(0, 0.45, 0))),
      mark("毒氣", () => ph.key === 'gas' ? cloud.position.clone().add(V(0, 1.1, 0)) : null), mark('tank', () => tank.visible ? tank.position.clone().add(V(0, 1.2, 0)) : null),
      mark("掩體，後方有支援壕", () => at(7.9, -1.9, 1.6), 'tick'));
    ups.push(s => {
      const u = frac(s.c / M.RUN); ph = M.trenchPhase(s.c);
      tracer.forEach((d, k) => { const v = frac((s.c - k * 0.1) / Tr.mg), x = MGX - 0.6 - 8.6 * v / 0.4; d.visible = v < 0.4; if (d.visible) d.position.copy(at(x, MGY - 0.25 * v, 0.3 - 0.4 * v)); });
      const v = frac(s.c / Tr.shell), k = Math.floor(s.c / Tr.shell) % TGT.length, tx = TGT[(k + TGT.length) % TGT.length], f = Math.min(v / 0.5, 1);
      shell.visible = v < 0.5; if (shell.visible) shell.position.copy(at(GUN[0] + (tx - GUN[0]) * f, GUN[1] + (M.groundY(tx) - GUN[1]) * f + 5 * f * (1 - f), -0.6 + 0.6 * f));
      const b = smooth(0.5, 0.56, v) * (1 - smooth(0.62, 0.8, v)); burst.visible = b > 0.01; burstMat.fade(0.55 * b);
      if (burst.visible) { burst.position.copy(at(tx, M.groundY(tx) + 0.3, 0)); burst.scale.setScalar(0.4 + 1.2 * smooth(0.5, 0.8, v)); }
      const g = (u - Tr.gas[0]) / (Tr.gas[1] - Tr.gas[0]), ga = g > 0 && g < 1 ? ends(g, 0.15) : 0;
      cloud.visible = ga > 0.01; gasMat.fade(0.3 * ga);
      if (cloud.visible) { const x = 4.6 - 10.6 * smooth(0, 1, g); cloud.position.copy(at(x, 0.7 - (x < -5 ? 0.9 * smooth(-5, -6, x) : 0), 0)); cloud.scale.setScalar(0.45 + 0.35 * g); }
      for (const p of puffs) p.m.position.set(p.x + 0.12 * Math.sin(TAU * s.c / 7.5 + p.i), p.y + 0.08 * Math.sin(TAU * s.c / 5 + 2 * p.i), p.z);
      const tu = (u - Tr.tank[0]) / (Tr.tank[1] - Tr.tank[0]), ta = tu > 0 && tu < 1 ? ends(tu, 0.1) : 0;
      sc(tank, ta);
      if (tank.visible) {
        const x = Tr.tankX[0] + (Tr.tankX[1] - Tr.tankX[0]) * tu, gy = d => Math.max(M.groundY(x + d - 0.4), M.groundY(x + d), M.groundY(x + d + 0.4));
        const yb = gy(-0.5), yf = gy(0.5);
        tank.position.copy(at(x, (yb + yf) / 2, 0.4)); tank.rotation.z = Math.atan2(yf - yb, 1);
      }
      const a = TAU * s.c / Tr.plane, px = 5.2 * Math.cos(a), pz = 1.3 * Math.sin(a);
      plane.position.copy(at(px, 3.1 + 0.15 * Math.sin(2 * a), pz)); plane.rotation.y = Math.atan2(-(1.3 * Math.cos(a)), -5.2 * Math.sin(a)); plane.rotation.x = -0.25;
    });
  }

  // ---------- 8.3 the Russian Revolution and civil war, 1917–1921 ----------
  {
    const map = hexMap(root, 'europe', MAPAT.russia), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const cl = claim(map, M.RU_REGIONS), f = cl.spread((r, j) => cl.mid[j]);
    const where = t => cl.reg[t.i] >= 0;
    const L = {
      red: map.layer(asm('reds', root, { title: "布爾什維克（紅軍）", sub: "從彼得格勒與莫斯科向外擴展" }), { pal: 'red', name: "布爾什維克控制區", where }),
      blue: map.layer(asm('whites', root, { title: "白軍與外國干涉軍", sub: "鄧尼金、尤登尼奇、弗蘭格爾；英、法、美軍隊" }), { pal: 'blue', name: "白軍或協約國控制區", where }),
      dark: map.layer(asm('occupied', root, { title: "同盟國的佔領", sub: "自 1915 年起在波蘭；布列斯特－立陶夫斯克，1918 年 3 月" }), { pal: 'dark', name: "由德國與奧匈帝國佔領", where }),
      base: map.layer(asm('newstates', root, { title: "臨時政府，然後是新國家", sub: "1917 年的俄國；芬蘭、波羅的海國家、波蘭" }), { pal: 'base', name: "臨時政府（1917）或新國家", where }),
    };
    const LV = { red: 1, blue: 1, dark: 0.6, base: 0.5 };
    const pg = asm('rupins', root, { title: "轉折點", sub: "各在其日期升起" });
    const pins = M.RU_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.RUSSIA.y0;
    const OFF = { petrograd: [1.3, -0.3], brest: [-1.4, 0.4], moscow: [1.1, -0.3], archangel: [0, 0.6], odessa: [-1.1, 0.4], warsaw: [-1.1, -0.3], kronstadt: [-1.4, -0.4] };
    labels.push(mark('Russia', () => P(43, 59.5, 0.6)), mark('Ukraine', () => P(31.5, 49, 0.6)), mark("芬蘭", () => P(26, 62.4, 0.6)), mark('Poland', () => P(19, 52.6, 0.6).add(V(0, 0, 0.6))),
      mark("頓河與庫班", () => P(41.5, 47, 0.6)),
      ...pins.map(({ p }) => mark(p.name, () => y0 >= p.t ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      { ...mark('', () => P(15, 44, 0.2), 'board'), text: () => M.monthText(y0) });
    ups.push(s => {
      const y = M.russiaYear(s.c); y0 = y;
      for (const k in L) L[k].set(t => LV[k] * M.status(M.RU_REGIONS[cl.reg[t.i]].steps, k, y - 0.06 * f[t.i], 0.04));
      for (const { p, g } of pins) sc(g, smooth(p.t, p.t + 0.05, y));
      map.flush();
    });
  }

  // ---------- 8.4 the peace of Paris, 1918–1923: new states, lands taken, mandates ----------
  {
    const map = hexMap(root, 'europe', MAPAT.peace), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const cl = claim(map, M.PEACE_REGIONS), f = cl.spread((r, j) => cl.mid[j]);
    const where = t => cl.reg[t.i] >= 0;
    const L = {
      blue: map.layer(asm('successors', root, { title: "新的民族國家", sub: "垮台帝國的繼承國" }), { pal: 'blue', name: "新國家", where }),
      red: map.layer(asm('taken', root, { title: "從戰敗國奪取的土地", sub: "歸鄰國、經公民投票、由國際聯盟管轄或成為託管地" }), { pal: 'red', name: "自戰敗國奪取", where }),
      dark: map.layer(asm('defeated', root, { title: "戰敗國", sub: "德國、保加利亞，以及至 1923 年為止的鄂圖曼國家" }), { pal: 'dark', name: "戰敗國", where }),
      base: map.layer(asm('rhineland', root, { title: "萊茵蘭", sub: "由協約國佔領；永久非軍事化" }), { pal: 'base', name: "萊茵蘭，非軍事化", where }),
    };
    const LV = { blue: 1, red: 1, dark: 0.5, base: 0.8 };
    const pg = asm('peacepins', root, { title: "和平及其爭端", sub: "凡爾賽、國際聯盟、阜姆、魯爾" });
    const pins = M.PEACE_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.PEACE.y0;
    const at = y => y0 >= y;
    const OFF = { versailles: [-1.3, -0.3], geneva: [-1.1, 0.4], fiume: [-0.9, 0.5], ruhr: [-1.0, -0.3] };
    labels.push(mark('Poland', () => at(1918.86) ? P(19.5, 52.3, 0.6) : null), mark("捷克斯洛伐克", () => at(1918.82) ? P(17, 49.3, 0.6).add(V(0, 0, 0.3)) : null), mark("奧地利", () => at(1918.86) ? P(14.3, 47.4, 0.6) : null),
      mark("匈牙利", () => at(1918.87) ? P(19.4, 47, 0.6) : null), mark("南斯拉夫", () => at(1918.92) ? P(18.6, 44.2, 0.6) : null), mark('Germany', () => P(10.5, 51.6, 0.6)),
      mark('Alsace-Lorraine', () => at(1918.9) ? P(5.3, 48.3, 0.6).add(V(-0.6, 0, 0.3)) : null), mark("特蘭西瓦尼亞（歸羅馬尼亞）", () => at(1920.43) ? P(24.5, 46.5, 0.6) : null),
      mark("敘利亞、黎巴嫩（法國）", () => at(1920.32) ? P(38.5, 35.4, 0.6) : null), mark("伊拉克（英國）", () => at(1920.32) ? P(44, 33.6, 0.6) : null),
      mark('Turkey', () => P(33, 39.3, 0.6)), mark("芬蘭", () => P(26, 62.5, 0.6)), mark("愛爾蘭自由邦", () => at(1922.93) ? P(-8, 53.2, 0.6).add(V(-0.4, 0, 0)) : null),
      ...pins.map(({ p }) => mark(p.name, () => at(p.t) ? P(p.lon, p.lat, 0.9).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      { ...mark('', () => P(-9.5, 62, 0.2), 'board'), text: () => M.monthText(y0) });
    ups.push(s => {
      const y = M.peaceYear(s.c); y0 = y;
      for (const k in L) L[k].set(t => LV[k] * M.status(M.PEACE_REGIONS[cl.reg[t.i]].steps, k, y - 0.08 * f[t.i], 0.05));
      for (const { p, g } of pins) sc(g, smooth(p.t, p.t + 0.06, y));
      map.flush();
    });
  }

  // ---------- 8.5 the slump: unemployment, 1929–1933, year by year ----------
  {
    const X = ST.slump, ux = 2, uy = 0.13;
    const Bd = graphBoard(root, { at: [X - 2.5 * ux, 0.6, 0], x: [0, 5], y: [0, 50], unit: [ux, uy], grid: [1, 10], ticks: [1, 10] });
    const S = M.UNEMP.series, dx = 0.27, w = 0.25;
    const sets = S.map((ser, i) => ({ ser, i, b: bars(Bd, asm(ser.key, root, { title: `${ser.name}：失業`, sub: `${ser.of}的百分比，1929–1933 年` }), 5, { pal: ser.pal, name: `${ser.name}，失業（占${ser.of}的 %）`, opacity: 0.95, depth: 0.2 }) }));
    // a key: a swatch of each colour by its name
    const kg = asm('key', root, { title: "如何讀這些長條", sub: "各國用自己的方式統計" });
    S.forEach((ser, i) => part(kg, box(0.3, 0.3, 0.1, 0.02), { pal: ser.pal, tone: 'mid', name: `${ser.name}: ${ser.of}`, pos: Bd.P(0.25, 46 - 5 * i, 0.08).toArray() }));
    let yr = 1929;
    const grown = (y, yy) => smooth(y, y + 0.7, yy);
    labels.push(...Bd.tickLabels({ xName: '', yName: "失業 %", xTicks: false }),
      ...M.UNEMP.years.map((y, j) => mark(`${y}`, () => Bd.P(j + 0.5, 0, 0.1).add(V(0.3, -0.35, 0)), 'tick')),
      ...S.map((ser, i) => mark(`${ser.name} (${ser.of})`, () => Bd.P(0.36, 46 - 5 * i, 0.1), 'board')),
      ...S.flatMap((ser, i) => M.UNEMP.years.map((y, j) => mark(`${ser.v[j]}`, () => grown(y, yr) > 0.95 ? Bd.P(j + 0.5 + (i - 1) * dx, ser.v[j], 0.25).add(V(0.24, 0.28, 0)) : null, 'tick'))),
      { ...mark('', () => Bd.P(4.05, 49, 0.1), 'board'), text: () => `${Math.min(Math.floor(yr), 1933)}` });
    ups.push(s => {
      yr = M.slumpYear(s.c);
      for (const { ser, i, b } of sets) b.set(M.UNEMP.years.map((y, j) => { const c = j + 0.5 + (i - 1) * dx, h = ser.v[j] * grown(y, yr); return h > 0.05 ? [c - w / 2, c + w / 2, h] : null; }));
    });
  }

  // ---------- 8.6 the retreat of democracy, 1919–1939 ----------
  {
    const map = hexMap(root, 'europe', MAPAT.dict), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const byCountry = {}; for (const d of M.DICTS) for (const c of M.DICT_STATES[d.key]) byCountry[c] = d;
    const spain = t => t.country === 'Spain', sov = t => M.SOVIET.includes(t.country);
    const voted = t => !!byCountry[t.country] || spain(t) || M.STAYED.includes(t.country);
    const td = map.tiles.map(t => byCountry[t.country] ? byCountry[t.country].t : Infinity);
    const fs = map.tiles.map(t => spain(t) ? map.deg(t, ...M.SPAIN.seed) : 0), fmax = Math.max(...fs);
    const blue = map.layer(asm('democracy', root, { title: "議會民主國家", sub: "1919 年幾乎每個國家都是；1939 年剩十個" }), { pal: 'blue', name: "議會政府", where: voted });
    const red = map.layer(asm('dictatorship', root, { title: "獨裁政權", sub: "法西斯、軍事與王室獨裁，1920–1939 年" }), { pal: 'red', name: "獨裁政權", where: voted });
    const dark = map.layer(asm('soviet', root, { title: "蘇聯", sub: "一黨專政的共產國家；1920 年代後期起由史達林掌權" }), { pal: 'dark', name: "蘇聯", where: sov });
    let y0 = M.DICT.y0;
    labels.push(...M.DICTS.map(d => mark(`${d.name} ${Math.floor(d.t)}`, () => y0 >= d.t ? P(d.lon, d.lat, 0.7) : null)),
      { ...mark('', () => P(-3.7, 40.2, 0.7)), text: () => y0 < M.SPAIN.primo ? 'Spain' : y0 < M.SPAIN.republic ? "西班牙 1923 年" : y0 < M.SPAIN.war ? "西班牙：共和國，1931 年" : y0 < M.SPAIN.franco ? "西班牙：內戰" : "西班牙 1939 年" },
      mark("蘇聯", () => P(40, 56, 0.6)), mark("英國", () => P(-2, 53, 0.6)), mark('France', () => P(2.4, 46.8, 0.6)), mark("瑞典", () => P(15.5, 62, 0.6)),
      { ...mark('', () => P(-9.5, 62, 0.2), 'board'), text: () => `${Math.floor(y0)}` });
    ups.push(s => {
      const y = M.dictYear(s.c); y0 = y;
      const rv = t => {
        if (spain(t)) { const S = M.SPAIN, d = S.war + (S.franco - S.war) * fs[t.i] / fmax; return Math.max(smooth(S.primo, S.primo + 0.2, y) * (1 - smooth(S.republic, S.republic + 0.2, y)), smooth(d, d + 0.2, y)); }
        return smooth(td[t.i], td[t.i] + 0.25, y);
      };
      red.set(rv); blue.set(t => 0.55 * (1 - smooth(0.2, 0.5, rv(t)))); dark.all(0.55);
      map.flush();
    });
  }

  // ---------- cover, 8.7, 8.8: the Axis rise and fall in Europe, 1936–1945 ----------
  // the Axis-held tiles at a date, shared with 8.9's map: (map) → { red(t, x), on, off }
  const axisRule = map => {
    const ax = claim(map, M.AXIS_RULE), fOn = ax.spread(r => r.seed), fBack = ax.spread(r => r.back), fIn = ax.spread(r => r.inward ? r.seed : null);
    const on = new Float32Array(map.tiles.length).fill(Infinity), off = new Float32Array(map.tiles.length).fill(Infinity);
    for (const t of map.tiles) { const r = M.AXIS_RULE[ax.reg[t.i]]; if (!r) continue; on[t.i] = r.on[0] + (r.on[1] - r.on[0]) * fOn[t.i]; off[t.i] = r.off[0] + (r.off[1] - r.off[0]) * (r.inward ? 1 - fIn[t.i] : fBack[t.i]); }
    return { reg: ax.reg, held: (x, t, W = 0.02) => smooth(on[x.i], on[x.i] + W, t) * (1 - smooth(off[x.i], off[x.i] + W, t)), reached: (x, t, W = 0.02) => smooth(on[x.i], on[x.i] + W, t) };
  };
  {
    const map = hexMap(root, 'europe', MAPAT.axis), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const ax = axisRule(map), base = claim(map, M.AXIS_BASE).reg;
    const red = map.layer(asm('axis', root, { title: "軸心國及其控制的地區", sub: "德國、義大利、它們的盟友與征服地" }), { pal: 'red', name: "軸心國統治", where: t => ax.reg[t.i] >= 0 });
    const blue = map.layer(asm('alliesx', root, { title: "盟國", sub: "英國、至 1940 年為止的法國、1941 年 6 月起的蘇聯、被解放的國家" }), { pal: 'blue', name: "盟國的", where: t => base[t.i] >= 0 });
    const dark = map.layer(asm('neutralx', root, { title: "蘇聯（至 1941 年 6 月）與維琪法國", sub: "因 1939 年條約而成為德國的夥伴；與德國合作的法國政權" }), { pal: 'dark', name: "蘇聯（至 1941 年）或維琪法國", where: t => base[t.i] >= 0 });
    const pg = asm('axispins', root, { title: "轉折點", sub: "各在其日期升起" });
    const pins = M.AXIS_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.5 }) }));
    let t0 = M.AXIS.a0, win = [M.AXIS.a0, M.AXIS.b1];
    const rv = new Float32Array(map.tiles.length);
    const pinOn = p => p.t >= win[0] - 0.01 && p.t <= win[1] + 0.01 && t0 >= p.t;
    const OFF = { rhine: [-1.5, -0.3], guernica: [-1.2, 0.5], munich: [1.0, 0.45], pact: [1.2, -0.3], dunkirk: [-1.3, -0.4], london: [-1.2, 0.4], stalingrad: [-0.4, 0.6], kursk: [1.1, 0.3], normandy: [-1.5, 0.3], berlin: [1.0, -0.35] };
    labels.push(mark('Germany', () => P(10.2, 51.3, 0.5).add(V(-0.2, 0, 0.1))), mark('Italy', () => P(12.5, 42.5, 0.5).add(V(-0.5, 0, 0.3))), mark("蘇聯", () => P(43, 53, 0.5)),
      mark("英國", () => P(-2, 53.5, 0.5).add(V(-1.0, 0, 0))), mark('Spain', () => P(-4, 40, 0.5)), mark("瑞典", () => P(15.5, 62, 0.5)), mark('Turkey', () => P(34, 39.3, 0.5)),
      ...pins.map(({ p }) => mark(p.name, () => pinOn(p) ? P(p.lon, p.lat, 1.0).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      { ...mark('', () => P(-9.5, 62, 0.2), 'board'), text: () => M.monthText(t0) });
    ups.push((s, look) => {
      win = M.axisWindow(look); const t = M.axisDate(s.c, look); t0 = M.NOW.axis = t;
      red.set(x => (rv[x.i] = ax.held(x, t)));
      // the base shows only where the Axis does not: it sinks as a red tile grows over it
      const under = x => 1 - smooth(0.2, 0.35, rv[x.i]);
      blue.set(x => 0.5 * M.status(M.AXIS_BASE[base[x.i]].steps, 'blue', t) * under(x));
      dark.set(x => 0.5 * M.status(M.AXIS_BASE[base[x.i]].steps, 'dark', t) * under(x));
      for (const { p, g } of pins) sc(g, pinOn(p) ? smooth(p.t, p.t + 0.06, t) : 0);
      map.flush();
    });
  }

  // ---------- 8.9 the Holocaust, 1933–1945: persecution, ghettos, shootings, the killing centers ----------
  {
    const map = hexMap(root, 'europe', MAPAT.holo), P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const ax = axisRule(map);
    const dark = map.layer(asm('reich', root, { title: "納粹德國及其盟友", sub: "以及到所示日期為止它們佔領的每一片土地" }), { pal: 'dark', name: "在納粹德國或其盟友統治之下", where: t => ax.reg[t.i] >= 0 });
    const cg = asm('centers', root, { title: "滅絕營", sub: "五座，位於被佔領的波蘭，1941–1945 年" });
    const centers = M.CENTERS.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { pal: 'red', name: `${p.name}：自${p.when}起；${p.n}名猶太人被殺害（美國大屠殺紀念博物館）`, s: 1.6 }) }));
    const sg = asm('steps', root, { title: "迫害的步驟", sub: "法律、迫害暴行、隔離區、集體槍殺、萬湖會議" });
    const steps = M.HOLO_PINS.filter(p => p.pal !== 'blue').map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.2 }) }));
    const rg = asm('rescue', root, { title: "救援", sub: "丹麥，1943 年 10 月" });
    const rescue = M.HOLO_PINS.filter(p => p.pal === 'blue').map(p => ({ p, g: map.pin(rg, p.lon, p.lat, { pal: 'blue', name: `${p.name}: ${p.what}`, s: 1.3 }) }));
    let y0 = M.HOLO.y0;
    const OFF = { chelmno: [-1.1, -0.35], belzec: [0.9, 0.45], sobibor: [1.0, 0.0], treblinka: [0.9, -0.45], auschwitz: [-1.0, 0.55], nuremberg: [-1.1, 0.3], vienna: [0.8, 0.45], lodz: [-0.6, 0.45], warsaw: [-0.9, -0.55], babyn: [0.9, 0.35], wannsee: [-1.0, -0.35], copenhagen: [-1.2, -0.3] };
    labels.push(...[...centers, ...steps, ...rescue].map(({ p }) => mark(p.name, () => y0 >= p.t ? P(p.lon, p.lat, 0.95).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      mark('Germany', () => P(9.5, 51.2, 0.7)), mark("被佔領的波蘭", () => y0 >= 1939.7 ? P(21.5, 50.9, 0.7).add(V(0, 0, 0.5)) : null),
      { ...mark('', () => P(-4, 58.5, 0.2), 'board'), text: () => M.monthText(y0) });
    ups.push(s => {
      const y = M.holoYear(s.c); y0 = y;
      dark.set(x => 0.55 * ax.reached(x, y));   // all it has reached by now, so the end of the run shows the whole of it
      for (const { p, g } of [...centers, ...steps, ...rescue]) sc(g, smooth(p.t, p.t + 0.06, y));
      map.flush();
    });
  }

  // ---------- 8.10 the new physics, the arts, and women's votes, 1895–1950: a timeline ----------
  {
    const X = ST.time, Wd = 22, u = Wd / (M.TL.to - M.TL.from), RZ = [-2.2, 0, 2.2], PAL = ['red', 'blue', 'dark'];
    const XY = y => X + (y - (M.TL.from + M.TL.to) / 2) * u;
    const bg = asm('timeline', root, { title: "時間軸，1895–1950 年", sub: "科學、思想與藝術、女性與社會" });
    part(bg, box(Wd + 1.2, 0.08, 6.6, 0.02), { pal: 'board', tone: 'faint', name: "時間軸", pos: [X, -0.04, 0] });
    RZ.forEach((z, r) => part(bg, box(Wd, 0.03, 0.06, 0.005), { pal: 'dark', tone: 'faint', name: M.ROWS[r], pos: [X, 0.02, z] }));
    for (let y = M.TL.from; y <= M.TL.to; y += 5) part(bg, box(0.03, 0.04, y % 10 ? 0.3 : 6.3, 0.005), { pal: 'dark', tone: 'faint', name: "時間軸", pos: [XY(y), 0.02, y % 10 ? 3.05 : 0] });
    [[1914.58, 1918.86], [1939.67, 1945.35]].forEach(([a, b]) => part(bg, box((b - a) * u, 0.02, 6.4, 0.005), { pal: 'red', tone: 'faint', name: a < 1930 ? "第一次世界大戰，1914–1918 年" : "第二次世界大戰，1939–1945 年", pos: [(XY(a) + XY(b)) / 2, 0.005, 0], mat: shadeMat('red', { opacity: 0.12 }) }));
    const rows = M.ROWS.map((nm, r) => asm(['science', 'arts', 'society'][r], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: ["量子、相對論、測不準、核分裂", "潛意識、立體主義、達達主義、超現實主義、存在主義", "女性贏得投票權"][r] }));
    const marks = M.CULTURE.map(e => { const g = new THREE.Group(); rows[e.row].add(g); g.position.set(XY(e.y), 0, RZ[e.row]);
      part(g, cyl(0.03, 0.5, 8), { pal: 'dark', tone: 'mid', name: `${e.y}: ${e.name}`, pos: [0, 0.25, 0] });
      part(g, new THREE.SphereGeometry(0.13, 16, 10), { pal: PAL[e.row], tone: 'hi', name: `${e.y}: ${e.name}`, pos: [0, 0.55, 0] });
      g.traverse(o => { if (o.userData) o.userData.home = null; }); return { e, g }; });
    const cur = part(bg, box(0.05, 0.6, 6.5, 0.01), { pal: 'dark', tone: 'lo', name: "年份" }); cur.userData.home = null;
    let yr = M.TL.from;
    labels.push(...[1900, 1910, 1920, 1930, 1940, 1950].map(y => mark(`${y}`, () => V(XY(y) + 0.3, 0.05, 3.6), 'tick')),
      ...M.ROWS.map((nm, r) => mark(nm, () => V(XY(M.TL.from) + 2.2, 0.1, RZ[r] + 0.5), 'axis')),
      ...[0, 1, 2].map(r => ({ ...mark('', () => { const e = M.cultureNow(yr, r); return e ? V(XY(e.y) + 0.1, 0.95, RZ[r] - 0.55) : null; }, 'axis'), text: () => { const e = M.cultureNow(yr, r); return e ? `${e.y}: ${e.name}` : ''; } })),
      mark("第一次世界大戰", () => V((XY(1914.6) + XY(1918.9)) / 2 + 0.6, 0.05, -3.6), 'tick'), mark("第二次世界大戰", () => V((XY(1939.7) + XY(1945.3)) / 2 + 0.7, 0.05, -3.6), 'tick'),
      { ...mark('', () => V(XY(1896), 0.1, -3.7), 'board'), text: () => `${Math.floor(yr)}` });
    ups.push(s => {
      yr = M.tlYear(s.c);
      for (const { e, g } of marks) sc(g, smooth(e.y, e.y + 0.8, yr));
      cur.position.set(XY(yr), 0.3, 0);
    });
  }

  // ---------- 8.11 one conflict causing the next: the chain, a link at a time ----------
  {
    const X = ST.cause, DX = 3.6, DZ = 1.35, x0 = X - 2.5 * DX;
    const at = n => V(x0 + n.col * DX, 0.3, (n.row - 1.5) * DZ);
    part(root, box(6 * DX + 0.6, 0.12, 5 * DZ + 0.6, 0.03), { pal: 'board', tone: 'faint', name: "因果鏈", pos: [X, -0.06, 0] });
    const PAL = { war: 'red', economic: 'blue', political: 'dark', result: 'paper' };
    const nodes = Object.fromEntries(M.CHAIN.map(n => {
      const g = asm(n.key, root, { title: n.name[0].toUpperCase() + n.name.slice(1), sub: { war: "一場世界大戰", economic: "一項經濟原因", political: "一項政治原因", result: "一項結果" }[n.kind] });
      const o = new THREE.Group(); g.add(o); o.position.copy(at(n)).setY(0);
      part(o, box(2.7, 0.3, 0.95, 0.04), { pal: PAL[n.kind], tone: 'mid', name: n.name, pos: [0, 0.15, 0] });
      return [n.key, { n, o }];
    }));
    const lg = asm('links', root, { title: "原因與結果", sub: "每個箭頭：這促成了那" });
    const links = M.LINKS.map(([a, b]) => {
      const A = at(nodes[a].n), B = at(nodes[b].n), d = B.clone().sub(A);
      const from = A.clone().add(V(1.38, 0.08, d.z / d.x * 1.38)), to = B.clone().sub(V(1.38, -0.08, d.z / d.x * 1.38));
      return { ar: arrow(lg, 'ink', { r: 0.04, head: 0.26, headR: 0.12, name: `${nodes[a].n.name} → ${nodes[b].n.name}` }), from, vec: to.sub(from) };
    });
    let cc = 0;
    labels.push(...M.CHAIN.map(n => mark(n.name, () => M.nodeU(cc, n.key) > 0.6 ? at(n).add(V(0, 0.35, 0)) : null)));
    ups.push(s => {
      cc = s.c;
      for (const { n, o } of Object.values(nodes)) { const u = M.nodeU(s.c, n.key); sc(o, u); o.position.y = -0.3 * (1 - u); }
      links.forEach((l, i) => { const u = M.linkU(s.c, i); setArrow(l.ar, l.from, l.vec.clone().multiplyScalar(Math.max(u, 1e-3)), u); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
