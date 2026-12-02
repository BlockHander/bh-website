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
    const red = map.layer(asm('central', root, { title: "同盟国", sub: "ドイツ、オーストリア=ハンガリー、オスマン帝国、ブルガリア" }), { pal: 'red', name: "同盟国", where: t => !!pol[t.i] });
    const blue = map.layer(asm('allies', root, { title: "連合国(協商国)", sub: "フランス、ロシア、イギリス、セルビア、ベルギー、1915年からイタリア" }), { pal: 'blue', name: "連合国", where: t => !!pol[t.i] });
    const sg = asm('sarajevo', root, { title: "サライェヴォ、1914年6月28日", sub: "フランツ・フェルディナント大公が暗殺される" });
    const spin = map.pin(sg, M.SARAJEVO.lon, M.SARAJEVO.lat, { pal: 'ink', name: "サライェヴォ、暗殺", s: 1.6 });
    const wg = asm('sweep', root, { title: "ベルギーを抜けるドイツの進撃", sub: "シュリーフェン計画、1914年8〜9月" });
    const sweep = map.growRoute(wg, M.SWEEP.pts, { pal: 'red', r: 0.09, lift: 0.18, name: "ドイツ軍の前進" });
    const head = part(wg, new THREE.ConeGeometry(0.2, 0.42, 24), { pal: 'red', tone: 'hi', name: "ドイツ軍の前進" }); head.userData.home = null;
    const fg = asm('front', root, { title: "西部戦線", sub: "1914年末に固定、1918年に移動" });
    const N = 96, fgeo = liveTube(N, 0.08, 8), fline = part(fg, fgeo, { pal: 'ink', tone: 'hi', name: "塹壕線" }); fline.userData.home = null;
    const fq = Array.from({ length: N + 1 }, () => V());
    const pg = asm('battles', root, { title: "戦闘", sub: "それぞれ起きた日に立ち上がる" });
    const pins = M.FRONT_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.3 }) }));
    let t0 = M.FRONTCLOCK.a0;
    const on = (k, lo, la) => mark(M.SIDES[k].name, () => M.SIDES[k].steps[0][0] <= t0 + 1e-6 ? P(lo, la, 0.5) : null);
    const OFF = { tannenberg: [0.9, -0.4], marne: [-1.1, 0.5], gallipoli: [1.2, 0.3], verdun: [1.1, 0.35], dublin: [-1.0, -0.3], somme: [-1.3, -0.3], caporetto: [1.3, 0.2], petrograd: [-1.3, -0.3] };
    labels.push(on('de', 10.3, 51.2), on('ah', 18.6, 47.4), on('ru', 37, 55.5), on('fr', 1.5, 46.4), on('uk', -2.2, 53.4), on('it', 13.2, 42.6), on('ot', 34, 39.2), on('rs', 21.2, 43.5), on('bg', 25.4, 42.7), on('ro', 25.5, 45.4),
      mark("サライェヴォ", () => P(M.SARAJEVO.lon - 1.6, M.SARAJEVO.lat + 0.6, 1.0)),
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
    const gg = asm('nomansland', root, { title: "無人地帯", sub: "両軍の戦線の間の土地。砲撃で穴だらけ" });
    const shape = new THREE.Shape([V(-9, -Tr.depth), V(9, -Tr.depth), ...[...Tr.top].reverse().map(([x, y]) => V(x, y))].map(p => new THREE.Vector2(p.x, p.y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false }); geo.translate(X, 0, -W / 2);
    part(gg, geo, { pal: 'paper', tone: 'mid', name: "地面の断面" });
    // the two lines: duckboards, sandbag parapets, soldiers on the firestep
    const side = (key, title, sub, sgn, pal) => {
      const g = asm(key, root, { title, sub });
      part(g, box(0.6, 0.05, W - 0.1, 0.01), { pal: 'dark', tone: 'lo', name: "足場板", pos: [X + sgn * 6.2, -1.47, 0] });
      for (let z = -1.2; z <= 1.21; z += 0.6) for (let r = 0; r < 2; r++) {
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "土嚢(胸墻)", pos: [X + sgn * (5.3 - 0.05 * r), 0.1 + 0.2 * r, z + 0.15 * r], ex: [-sgn * 0.3, 0.3, 0] });
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "土嚢(背墻)", pos: [X + sgn * 6.8, 0.1 + 0.2 * r, z + 0.15 * r], ex: [sgn * 0.3, 0.3, 0] });
      }
      for (const z of [-0.9, 0, 0.9]) { const p = pawn(g, { pal, s: 2.2, name: sgn < 0 ? "連合国の兵士" : "ドイツの兵士" }); p.position.copy(at(sgn * 5.75, -0.9, z)); }
      return g;
    };
    side('alliedtrench', "連合国側の塹壕", "射撃台、足場板、土嚢。後方に支援線", -1, 'blue');
    side('germantrench', "ドイツ側の塹壕", "しばしばより深く、より頑丈。コンクリートの退避壕つき", 1, 'red');
    // barbed wire: a coil along each line, on stakes
    const wg = asm('wire', root, { title: "有刺鉄線", sub: "どの塹壕の前にも張りめぐらされた" });
    for (const x0 of [-4.4, 4.4]) {
      const pts = []; for (let i = 0; i <= 480; i++) { const a = TAU * 8 * i / 480; pts.push(at(x0 + 0.28 * Math.cos(a), 0.3 + 0.28 * Math.sin(a), -W / 2 + 0.1 + (W - 0.2) * i / 480)); }
      part(wg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 960, 0.014, 5), { pal: 'dark', tone: 'mid', name: "有刺鉄線" });
      for (const z of [-1.2, 0, 1.2]) part(wg, cyl(0.03, 0.75, 8), { pal: 'dark', tone: 'mid', name: "鉄条網の杭", pos: [X + x0, 0.37, z] });
    }
    // the German machine gun on its parapet, and its bursts flying west
    const mg = asm('mg', root, { title: "機関銃", sub: "毎分およそ400〜600発。数人の班で操作" });
    const MGX = 5.05, MGY = 0.55;
    part(mg, box(0.34, 0.16, 0.18, 0.02), { pal: 'ink', tone: 'hi', name: "機関銃", pos: [X + MGX + 0.12, MGY, 0.3] });
    { const b = part(mg, cyl(0.035, 0.6, 10), { pal: 'ink', tone: 'hi', name: "機関銃の銃身", pos: [X + MGX - 0.28, MGY, 0.3] }); b.rotation.z = Math.PI / 2; }
    const tracer = Array.from({ length: 4 }, () => { const d = dot(mg, { r: 0.05, pal: 'red', name: "連射" }); d.userData.home = null; return d; });
    // an Allied field gun behind the lines, and its shells
    const ag = asm('guns', root, { title: "砲兵", sub: "この戦争で最も多くの命を奪った兵器。負傷の大半は砲弾による" });
    part(ag, box(0.7, 0.3, 0.6, 0.04), { pal: 'dark', tone: 'mid', name: "野砲", pos: [X - 8.3, 0.15, -0.6] });
    { const b = part(ag, cyl(0.07, 1.1, 12), { pal: 'dark', tone: 'hi', name: "野砲の砲身", pos: [X - 7.95, 0.55, -0.6] }); b.rotation.z = -Math.PI / 2 + 0.75; }
    for (const z of [-0.95, -0.25]) { const w = part(ag, cyl(0.28, 0.06, 20), { pal: 'base', tone: 'mid', name: "砲車輪", pos: [X - 8.3, 0.28, z] }); w.rotation.x = Math.PI / 2; }
    const shell = dot(ag, { r: 0.1, pal: 'blue', name: "貝殻" }); shell.userData.home = null;
    const burstMat = fadeMat('dark'), burst = part(ag, new THREE.SphereGeometry(0.5, 20, 14), { pal: 'dark', tone: 'lo', name: "砲弾の炸裂", mat: burstMat }); burst.userData.home = null;
    const GUN = [-7.55, 0.95], TGT = [6.1, 3.8, 5.3, 2.2, 6.8, 4.6];   // a shell every 5 s, six targets a run
    // gas, released from cylinders on the German parapet, drifting west into the Allied trench
    const gs = asm('gas', root, { title: "毒ガス", sub: "塩素(1915年)、のちにホスゲンとマスタードガス" });
    for (const z of [-1, -0.3, 0.4, 1.1]) part(gs, cyl(0.07, 0.42, 10), { pal: 'dark', tone: 'mid', name: "ガスボンベ", pos: [X + 5.0, 0.21, z] });
    const gasMat = fadeMat('dark'), cloud = new THREE.Group(); gs.add(cloud);
    const puffs = [[-0.6, 0, -0.9, 0.7], [0.1, 0.15, -0.2, 0.85], [0.7, -0.05, 0.6, 0.75], [-0.2, 0.3, 0.9, 0.6], [0.5, 0.35, -0.8, 0.6], [-0.8, 0.2, 0.3, 0.65]].map(([x, y, z, r], i) => {
      const m = part(cloud, new THREE.SphereGeometry(r, 18, 12), { pal: 'dark', tone: 'lo', name: "ガスの雲", mat: gasMat, pos: [x, y, z] }); m.userData.home = null; return { m, x, y, z, i };
    });
    // a British tank (the lozenge-shaped Mark I) crossing the trench and no man's land
    const tk = asm('tank', root, { title: "タンク", sub: "1916年9月、ソンムで初めて使用" });
    const tank = new THREE.Group(); tk.add(tank);
    const hull = new THREE.Shape([[-0.75, 0], [0.65, 0], [1.0, 0.55], [0.85, 0.8], [-0.85, 0.8], [-1.0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)));
    const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.9, bevelEnabled: false }); hg.translate(0, 0, -0.45);
    part(tank, hg, { pal: 'blue', tone: 'mid', name: "戦車の車体と履帯" });
    part(tank, box(0.5, 0.32, 0.22, 0.03), { pal: 'blue', tone: 'mid', name: "スポンソン(側面砲座)", pos: [0.05, 0.42, 0.55] });
    { const b = part(tank, cyl(0.04, 0.45, 8), { pal: 'ink', tone: 'hi', name: "戦車砲", pos: [0.45, 0.45, 0.55] }); b.rotation.z = Math.PI / 2; }
    tank.traverse(o => { if (o.userData) o.userData.home = null; });
    // an Allied reconnaissance biplane circling over the lines
    const pl = asm('plane', root, { title: "航空機", sub: "偵察、砲の着弾観測、のちに空中戦と爆撃" });
    const plane = new THREE.Group(); pl.add(plane);
    part(plane, box(1.0, 0.14, 0.14, 0.03), { pal: 'base', tone: 'mid', name: "複葉機の胴体" });
    for (const y of [0.13, -0.08]) part(plane, box(0.32, 0.03, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: "複葉機の翼", pos: [0.12, y, 0] });
    part(plane, box(0.16, 0.03, 0.6, 0.01), { pal: 'blue', tone: 'mid', name: "複葉機の尾翼", pos: [-0.48, 0.04, 0] });
    plane.traverse(o => { if (o.userData) o.userData.home = null; });
    let ph = M.trenchPhase(0);
    labels.push(mark("連合国側の塹壕", () => at(-6.0, 1.05, 1.6)), mark("ドイツ側の塹壕", () => at(5.9, 1.05, 1.6)), mark("無人地帯", () => at(0, 0.3, 1.7)),
      mark('firestep', () => at(-5.3, -1.0, 1.7), 'tick'), mark("有刺鉄線", () => at(-4.4, 0.9, 1.6)), mark("機関銃", () => at(MGX, 1.0, 0.3)),
      mark('artillery', () => at(-8.3, 1.4, -0.6)), mark('aircraft', () => plane.position.clone().add(V(0, 0.45, 0))),
      mark("毒ガス", () => ph.key === 'gas' ? cloud.position.clone().add(V(0, 1.1, 0)) : null), mark('tank', () => tank.visible ? tank.position.clone().add(V(0, 1.2, 0)) : null),
      mark("退避壕と後方の支援線", () => at(7.9, -1.9, 1.6), 'tick'));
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
      red: map.layer(asm('reds', root, { title: "ボリシェヴィキ(赤軍)", sub: "ペトログラードとモスクワから外へ" }), { pal: 'red', name: "ボリシェヴィキの支配地", where }),
      blue: map.layer(asm('whites', root, { title: "白軍と干渉軍", sub: "デニーキン、ユデーニチ、ヴランゲリ。イギリス・フランス・アメリカの部隊" }), { pal: 'blue', name: "白軍または連合国の支配地", where }),
      dark: map.layer(asm('occupied', root, { title: "同盟国側の占領", sub: "1915年からポーランドで。ブレスト=リトフスク、1918年3月" }), { pal: 'dark', name: "ドイツとオーストリア=ハンガリーが占領", where }),
      base: map.layer(asm('newstates', root, { title: "臨時政府、そして新しい国々", sub: "1917年のロシア。フィンランド、バルト諸国、ポーランド" }), { pal: 'base', name: "臨時政府(1917年)または新しい国", where }),
    };
    const LV = { red: 1, blue: 1, dark: 0.6, base: 0.5 };
    const pg = asm('rupins', root, { title: "転換点", sub: "それぞれ起きた日に立ち上がる" });
    const pins = M.RU_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.RUSSIA.y0;
    const OFF = { petrograd: [1.3, -0.3], brest: [-1.4, 0.4], moscow: [1.1, -0.3], archangel: [0, 0.6], odessa: [-1.1, 0.4], warsaw: [-1.1, -0.3], kronstadt: [-1.4, -0.4] };
    labels.push(mark('Russia', () => P(43, 59.5, 0.6)), mark('Ukraine', () => P(31.5, 49, 0.6)), mark("フィンランド", () => P(26, 62.4, 0.6)), mark('Poland', () => P(19, 52.6, 0.6).add(V(0, 0, 0.6))),
      mark("ドン地方とクバン地方", () => P(41.5, 47, 0.6)),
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
      blue: map.layer(asm('successors', root, { title: "新しい国民国家", sub: "崩壊した帝国の継承諸国家" }), { pal: 'blue', name: "新しい国", where }),
      red: map.layer(asm('taken', root, { title: "敗戦国から取り上げられた土地", sub: "隣国へ、住民投票によって、国際連盟の管理下に、または委任統治領として" }), { pal: 'red', name: "敗戦国から取り上げられた", where }),
      dark: map.layer(asm('defeated', root, { title: "敗戦国", sub: "ドイツ、ブルガリア、そして1923年までのオスマン国家" }), { pal: 'dark', name: "敗戦国", where }),
      base: map.layer(asm('rhineland', root, { title: "ラインラント", sub: "連合国が占領。恒久的に非武装化" }), { pal: 'base', name: "ラインラント、非武装化", where }),
    };
    const LV = { blue: 1, red: 1, dark: 0.5, base: 0.8 };
    const pg = asm('peacepins', root, { title: "平和とそのいさかい", sub: "ヴェルサイユ、国際連盟、フィウメ、ルール" });
    const pins = M.PEACE_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.PEACE.y0;
    const at = y => y0 >= y;
    const OFF = { versailles: [-1.3, -0.3], geneva: [-1.1, 0.4], fiume: [-0.9, 0.5], ruhr: [-1.0, -0.3] };
    labels.push(mark('Poland', () => at(1918.86) ? P(19.5, 52.3, 0.6) : null), mark("チェコスロバキア", () => at(1918.82) ? P(17, 49.3, 0.6).add(V(0, 0, 0.3)) : null), mark("オーストリア", () => at(1918.86) ? P(14.3, 47.4, 0.6) : null),
      mark("ハンガリー", () => at(1918.87) ? P(19.4, 47, 0.6) : null), mark("ユーゴスラビア", () => at(1918.92) ? P(18.6, 44.2, 0.6) : null), mark('Germany', () => P(10.5, 51.6, 0.6)),
      mark('Alsace-Lorraine', () => at(1918.9) ? P(5.3, 48.3, 0.6).add(V(-0.6, 0, 0.3)) : null), mark("トランシルヴァニア(ルーマニアへ)", () => at(1920.43) ? P(24.5, 46.5, 0.6) : null),
      mark("シリア、レバノン(フランス)", () => at(1920.32) ? P(38.5, 35.4, 0.6) : null), mark("イラク(イギリス)", () => at(1920.32) ? P(44, 33.6, 0.6) : null),
      mark('Turkey', () => P(33, 39.3, 0.6)), mark("フィンランド", () => P(26, 62.5, 0.6)), mark("アイルランド自由国", () => at(1922.93) ? P(-8, 53.2, 0.6).add(V(-0.4, 0, 0)) : null),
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
    const sets = S.map((ser, i) => ({ ser, i, b: bars(Bd, asm(ser.key, root, { title: `${ser.name}:失業`, sub: `${ser.of}の割合(%)、1929〜1933年` }), 5, { pal: ser.pal, name: `${ser.name}、失業者(${ser.of}の%)`, opacity: 0.95, depth: 0.2 }) }));
    // a key: a swatch of each colour by its name
    const kg = asm('key', root, { title: "棒グラフの読み方", sub: "各国がそれぞれの方法で測った" });
    S.forEach((ser, i) => part(kg, box(0.3, 0.3, 0.1, 0.02), { pal: ser.pal, tone: 'mid', name: `${ser.name}: ${ser.of}`, pos: Bd.P(0.25, 46 - 5 * i, 0.08).toArray() }));
    let yr = 1929;
    const grown = (y, yy) => smooth(y, y + 0.7, yy);
    labels.push(...Bd.tickLabels({ xName: '', yName: "失業者の%", xTicks: false }),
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
    const blue = map.layer(asm('democracy', root, { title: "議会制民主主義の国", sub: "1919年にはほぼすべての国。1939年までに10か国" }), { pal: 'blue', name: "議会制の政府", where: voted });
    const red = map.layer(asm('dictatorship', root, { title: "独裁", sub: "ファシスト、軍部、王制、1920〜1939年" }), { pal: 'red', name: "独裁", where: voted });
    const dark = map.layer(asm('soviet', root, { title: "ソ連", sub: "一党制の共産主義国家。1920年代後半からはスターリンの支配" }), { pal: 'dark', name: "ソ連", where: sov });
    let y0 = M.DICT.y0;
    labels.push(...M.DICTS.map(d => mark(`${d.name} ${Math.floor(d.t)}`, () => y0 >= d.t ? P(d.lon, d.lat, 0.7) : null)),
      { ...mark('', () => P(-3.7, 40.2, 0.7)), text: () => y0 < M.SPAIN.primo ? 'Spain' : y0 < M.SPAIN.republic ? "スペイン、1923年" : y0 < M.SPAIN.war ? "スペイン:共和国、1931年" : y0 < M.SPAIN.franco ? "スペイン:内戦" : "スペイン、1939年" },
      mark("ソ連", () => P(40, 56, 0.6)), mark("イギリス", () => P(-2, 53, 0.6)), mark('France', () => P(2.4, 46.8, 0.6)), mark("スウェーデン", () => P(15.5, 62, 0.6)),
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
    const red = map.layer(asm('axis', root, { title: "枢軸国とその支配地", sub: "ドイツ、イタリア、その同盟国と征服地" }), { pal: 'red', name: "枢軸国の支配", where: t => ax.reg[t.i] >= 0 });
    const blue = map.layer(asm('alliesx', root, { title: "連合国", sub: "イギリス、1940年までのフランス、1941年6月からのソ連、解放された国々" }), { pal: 'blue', name: "連合国側", where: t => base[t.i] >= 0 });
    const dark = map.layer(asm('neutralx', root, { title: "ソ連(1941年6月まで)とヴィシー・フランス", sub: "1939年の条約によるドイツの相手国と、協力したフランス国家" }), { pal: 'dark', name: "ソ連(1941年まで)またはヴィシー・フランス", where: t => base[t.i] >= 0 });
    const pg = asm('axispins', root, { title: "転換点", sub: "それぞれ起きた日に立ち上がる" });
    const pins = M.AXIS_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.5 }) }));
    let t0 = M.AXIS.a0, win = [M.AXIS.a0, M.AXIS.b1];
    const rv = new Float32Array(map.tiles.length);
    const pinOn = p => p.t >= win[0] - 0.01 && p.t <= win[1] + 0.01 && t0 >= p.t;
    const OFF = { rhine: [-1.5, -0.3], guernica: [-1.2, 0.5], munich: [1.0, 0.45], pact: [1.2, -0.3], dunkirk: [-1.3, -0.4], london: [-1.2, 0.4], stalingrad: [-0.4, 0.6], kursk: [1.1, 0.3], normandy: [-1.5, 0.3], berlin: [1.0, -0.35] };
    labels.push(mark('Germany', () => P(10.2, 51.3, 0.5).add(V(-0.2, 0, 0.1))), mark('Italy', () => P(12.5, 42.5, 0.5).add(V(-0.5, 0, 0.3))), mark("ソ連", () => P(43, 53, 0.5)),
      mark("イギリス", () => P(-2, 53.5, 0.5).add(V(-1.0, 0, 0))), mark('Spain', () => P(-4, 40, 0.5)), mark("スウェーデン", () => P(15.5, 62, 0.5)), mark('Turkey', () => P(34, 39.3, 0.5)),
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
    const dark = map.layer(asm('reich', root, { title: "ナチ・ドイツとその同盟国", sub: "示された年までに支配していたすべての土地" }), { pal: 'dark', name: "ナチ・ドイツまたはその同盟国の支配下", where: t => ax.reg[t.i] >= 0 });
    const cg = asm('centers', root, { title: "絶滅収容所", sub: "占領下ポーランドの5か所、1941〜1945年" });
    const centers = M.CENTERS.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { pal: 'red', name: `${p.name}:${p.when}から。殺害されたユダヤ人は${p.n}人(USHMM)`, s: 1.6 }) }));
    const sg = asm('steps', root, { title: "迫害の段階", sub: "法律、ポグロム、ゲットー、大量銃殺、ヴァンゼー" });
    const steps = M.HOLO_PINS.filter(p => p.pal !== 'blue').map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.2 }) }));
    const rg = asm('rescue', root, { title: "救出", sub: "デンマーク、1943年10月" });
    const rescue = M.HOLO_PINS.filter(p => p.pal === 'blue').map(p => ({ p, g: map.pin(rg, p.lon, p.lat, { pal: 'blue', name: `${p.name}: ${p.what}`, s: 1.3 }) }));
    let y0 = M.HOLO.y0;
    const OFF = { chelmno: [-1.1, -0.35], belzec: [0.9, 0.45], sobibor: [1.0, 0.0], treblinka: [0.9, -0.45], auschwitz: [-1.0, 0.55], nuremberg: [-1.1, 0.3], vienna: [0.8, 0.45], lodz: [-0.6, 0.45], warsaw: [-0.9, -0.55], babyn: [0.9, 0.35], wannsee: [-1.0, -0.35], copenhagen: [-1.2, -0.3] };
    labels.push(...[...centers, ...steps, ...rescue].map(({ p }) => mark(p.name, () => y0 >= p.t ? P(p.lon, p.lat, 0.95).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      mark('Germany', () => P(9.5, 51.2, 0.7)), mark("占領下ポーランド", () => y0 >= 1939.7 ? P(21.5, 50.9, 0.7).add(V(0, 0, 0.5)) : null),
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
    const bg = asm('timeline', root, { title: "年表、1895〜1950年", sub: "科学、思想と芸術、女性と社会" });
    part(bg, box(Wd + 1.2, 0.08, 6.6, 0.02), { pal: 'board', tone: 'faint', name: "年表", pos: [X, -0.04, 0] });
    RZ.forEach((z, r) => part(bg, box(Wd, 0.03, 0.06, 0.005), { pal: 'dark', tone: 'faint', name: M.ROWS[r], pos: [X, 0.02, z] }));
    for (let y = M.TL.from; y <= M.TL.to; y += 5) part(bg, box(0.03, 0.04, y % 10 ? 0.3 : 6.3, 0.005), { pal: 'dark', tone: 'faint', name: "年表", pos: [XY(y), 0.02, y % 10 ? 3.05 : 0] });
    [[1914.58, 1918.86], [1939.67, 1945.35]].forEach(([a, b]) => part(bg, box((b - a) * u, 0.02, 6.4, 0.005), { pal: 'red', tone: 'faint', name: a < 1930 ? "第一次世界大戦、1914〜1918年" : "第二次世界大戦、1939〜1945年", pos: [(XY(a) + XY(b)) / 2, 0.005, 0], mat: shadeMat('red', { opacity: 0.12 }) }));
    const rows = M.ROWS.map((nm, r) => asm(['science', 'arts', 'society'][r], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: ["量子、相対性、不確定性、核分裂", "無意識、キュビスム、ダダ、シュルレアリスム、実存主義", "女性が参政権を得る"][r] }));
    const marks = M.CULTURE.map(e => { const g = new THREE.Group(); rows[e.row].add(g); g.position.set(XY(e.y), 0, RZ[e.row]);
      part(g, cyl(0.03, 0.5, 8), { pal: 'dark', tone: 'mid', name: `${e.y}: ${e.name}`, pos: [0, 0.25, 0] });
      part(g, new THREE.SphereGeometry(0.13, 16, 10), { pal: PAL[e.row], tone: 'hi', name: `${e.y}: ${e.name}`, pos: [0, 0.55, 0] });
      g.traverse(o => { if (o.userData) o.userData.home = null; }); return { e, g }; });
    const cur = part(bg, box(0.05, 0.6, 6.5, 0.01), { pal: 'dark', tone: 'lo', name: "年" }); cur.userData.home = null;
    let yr = M.TL.from;
    labels.push(...[1900, 1910, 1920, 1930, 1940, 1950].map(y => mark(`${y}`, () => V(XY(y) + 0.3, 0.05, 3.6), 'tick')),
      ...M.ROWS.map((nm, r) => mark(nm, () => V(XY(M.TL.from) + 2.2, 0.1, RZ[r] + 0.5), 'axis')),
      ...[0, 1, 2].map(r => ({ ...mark('', () => { const e = M.cultureNow(yr, r); return e ? V(XY(e.y) + 0.1, 0.95, RZ[r] - 0.55) : null; }, 'axis'), text: () => { const e = M.cultureNow(yr, r); return e ? `${e.y}: ${e.name}` : ''; } })),
      mark("第一次世界大戦", () => V((XY(1914.6) + XY(1918.9)) / 2 + 0.6, 0.05, -3.6), 'tick'), mark("第二次世界大戦", () => V((XY(1939.7) + XY(1945.3)) / 2 + 0.7, 0.05, -3.6), 'tick'),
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
    part(root, box(6 * DX + 0.6, 0.12, 5 * DZ + 0.6, 0.03), { pal: 'board', tone: 'faint', name: "原因の連鎖", pos: [X, -0.06, 0] });
    const PAL = { war: 'red', economic: 'blue', political: 'dark', result: 'paper' };
    const nodes = Object.fromEntries(M.CHAIN.map(n => {
      const g = asm(n.key, root, { title: n.name[0].toUpperCase() + n.name.slice(1), sub: { war: "世界大戦", economic: "経済的原因", political: "政治的原因", result: "結果" }[n.kind] });
      const o = new THREE.Group(); g.add(o); o.position.copy(at(n)).setY(0);
      part(o, box(2.7, 0.3, 0.95, 0.04), { pal: PAL[n.kind], tone: 'mid', name: n.name, pos: [0, 0.15, 0] });
      return [n.key, { n, o }];
    }));
    const lg = asm('links', root, { title: "原因と結果", sub: "矢印は、これがあれを引き起こす助けとなったことを示す" });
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
