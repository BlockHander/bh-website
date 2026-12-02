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
    const red = map.layer(asm('central', root, { title: "Các cường quốc Trung tâm", sub: "Đức, Áo-Hung, Đế quốc Ottoman, Bulgaria" }), { pal: 'red', name: "Liên minh Trung tâm", where: t => !!pol[t.i] });
    const blue = map.layer(asm('allies', root, { title: "Đồng minh (Hiệp ước Tam cường)", sub: "Pháp, Nga, Anh, Serbia, Bỉ; Ý từ 1915" }), { pal: 'blue', name: "Đồng minh", where: t => !!pol[t.i] });
    const sg = asm('sarajevo', root, { title: "Sarajevo, ngày 28 tháng 6 năm 1914", sub: "Đại công tước Franz Ferdinand bị ám sát" });
    const spin = map.pin(sg, M.SARAJEVO.lon, M.SARAJEVO.lat, { pal: 'ink', name: "Sarajevo: vụ ám sát", s: 1.6 });
    const wg = asm('sweep', root, { title: "Đức quét qua nước Bỉ", sub: "Kế hoạch Schlieffen, tháng 8–tháng 9 năm 1914" });
    const sweep = map.growRoute(wg, M.SWEEP.pts, { pal: 'red', r: 0.09, lift: 0.18, name: "Quân Đức tiến công" });
    const head = part(wg, new THREE.ConeGeometry(0.2, 0.42, 24), { pal: 'red', tone: 'hi', name: "Quân Đức tiến công" }); head.userData.home = null;
    const fg = asm('front', root, { title: "Mặt trận phía Tây", sub: "hình thành cuối năm 1914; dịch chuyển năm 1918" });
    const N = 96, fgeo = liveTube(N, 0.08, 8), fline = part(fg, fgeo, { pal: 'ink', tone: 'hi', name: "Tuyến chiến hào" }); fline.userData.home = null;
    const fq = Array.from({ length: N + 1 }, () => V());
    const pg = asm('battles', root, { title: "Các trận đánh", sub: "mỗi sự kiện nổi lên vào đúng ngày của nó" });
    const pins = M.FRONT_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.3 }) }));
    let t0 = M.FRONTCLOCK.a0;
    const on = (k, lo, la) => mark(M.SIDES[k].name, () => M.SIDES[k].steps[0][0] <= t0 + 1e-6 ? P(lo, la, 0.5) : null);
    const OFF = { tannenberg: [0.9, -0.4], marne: [-1.1, 0.5], gallipoli: [1.2, 0.3], verdun: [1.1, 0.35], dublin: [-1.0, -0.3], somme: [-1.3, -0.3], caporetto: [1.3, 0.2], petrograd: [-1.3, -0.3] };
    labels.push(on('de', 10.3, 51.2), on('ah', 18.6, 47.4), on('ru', 37, 55.5), on('fr', 1.5, 46.4), on('uk', -2.2, 53.4), on('it', 13.2, 42.6), on('ot', 34, 39.2), on('rs', 21.2, 43.5), on('bg', 25.4, 42.7), on('ro', 25.5, 45.4),
      mark("Sarajevo", () => P(M.SARAJEVO.lon - 1.6, M.SARAJEVO.lat + 0.6, 1.0)),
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
    const gg = asm('nomansland', root, { title: "Vùng đất không người", sub: "vùng đất giữa hai chiến tuyến, bị pháo kích xới thành hố" });
    const shape = new THREE.Shape([V(-9, -Tr.depth), V(9, -Tr.depth), ...[...Tr.top].reverse().map(([x, y]) => V(x, y))].map(p => new THREE.Vector2(p.x, p.y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false }); geo.translate(X, 0, -W / 2);
    part(gg, geo, { pal: 'paper', tone: 'mid', name: "Mặt đất, nhìn theo mặt cắt" });
    // the two lines: duckboards, sandbag parapets, soldiers on the firestep
    const side = (key, title, sub, sgn, pal) => {
      const g = asm(key, root, { title, sub });
      part(g, box(0.6, 0.05, W - 0.1, 0.01), { pal: 'dark', tone: 'lo', name: "Ván lát hào", pos: [X + sgn * 6.2, -1.47, 0] });
      for (let z = -1.2; z <= 1.21; z += 0.6) for (let r = 0; r < 2; r++) {
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "Bao cát (mép hào phía trước)", pos: [X + sgn * (5.3 - 0.05 * r), 0.1 + 0.2 * r, z + 0.15 * r], ex: [-sgn * 0.3, 0.3, 0] });
        part(g, box(0.5, 0.2, 0.55, 0.05), { pal: 'base', tone: 'mid', name: "Bao cát (mép hào phía sau)", pos: [X + sgn * 6.8, 0.1 + 0.2 * r, z + 0.15 * r], ex: [sgn * 0.3, 0.3, 0] });
      }
      for (const z of [-0.9, 0, 0.9]) { const p = pawn(g, { pal, s: 2.2, name: sgn < 0 ? "Lính Đồng minh" : "Lính Đức" }); p.position.copy(at(sgn * 5.75, -0.9, z)); }
      return g;
    };
    side('alliedtrench', "Chiến hào của quân Đồng minh", "bậc bắn, ván lát hào, bao cát; các tuyến hỗ trợ ở phía sau", -1, 'blue');
    side('germantrench', "Chiến hào của quân Đức", "thường sâu hơn và xây tốt hơn, với hầm bê tông", 1, 'red');
    // barbed wire: a coil along each line, on stakes
    const wg = asm('wire', root, { title: "Dây thép gai", sub: "từng dải ở phía trước mọi chiến hào" });
    for (const x0 of [-4.4, 4.4]) {
      const pts = []; for (let i = 0; i <= 480; i++) { const a = TAU * 8 * i / 480; pts.push(at(x0 + 0.28 * Math.cos(a), 0.3 + 0.28 * Math.sin(a), -W / 2 + 0.1 + (W - 0.2) * i / 480)); }
      part(wg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 960, 0.014, 5), { pal: 'dark', tone: 'mid', name: "Dây thép gai" });
      for (const z of [-1.2, 0, 1.2]) part(wg, cyl(0.03, 0.75, 8), { pal: 'dark', tone: 'mid', name: "Cọc rào dây", pos: [X + x0, 0.37, z] });
    }
    // the German machine gun on its parapet, and its bursts flying west
    const mg = asm('mg', root, { title: "Súng máy", sub: "khoảng 400–600 viên mỗi phút, từ một tổ vài người" });
    const MGX = 5.05, MGY = 0.55;
    part(mg, box(0.34, 0.16, 0.18, 0.02), { pal: 'ink', tone: 'hi', name: "Súng máy", pos: [X + MGX + 0.12, MGY, 0.3] });
    { const b = part(mg, cyl(0.035, 0.6, 10), { pal: 'ink', tone: 'hi', name: "Nòng súng máy", pos: [X + MGX - 0.28, MGY, 0.3] }); b.rotation.z = Math.PI / 2; }
    const tracer = Array.from({ length: 4 }, () => { const d = dot(mg, { r: 0.05, pal: 'red', name: "Một loạt đạn" }); d.userData.home = null; return d; });
    // an Allied field gun behind the lines, and its shells
    const ag = asm('guns', root, { title: "Pháo binh", sub: "kẻ giết người lớn nhất của chiến tranh: đạn pháo gây ra phần lớn vết thương" });
    part(ag, box(0.7, 0.3, 0.6, 0.04), { pal: 'dark', tone: 'mid', name: "Pháo dã chiến", pos: [X - 8.3, 0.15, -0.6] });
    { const b = part(ag, cyl(0.07, 1.1, 12), { pal: 'dark', tone: 'hi', name: "Nòng pháo dã chiến", pos: [X - 7.95, 0.55, -0.6] }); b.rotation.z = -Math.PI / 2 + 0.75; }
    for (const z of [-0.95, -0.25]) { const w = part(ag, cyl(0.28, 0.06, 20), { pal: 'base', tone: 'mid', name: "Bánh xe pháo", pos: [X - 8.3, 0.28, z] }); w.rotation.x = Math.PI / 2; }
    const shell = dot(ag, { r: 0.1, pal: 'blue', name: "Một vỏ" }); shell.userData.home = null;
    const burstMat = fadeMat('dark'), burst = part(ag, new THREE.SphereGeometry(0.5, 20, 14), { pal: 'dark', tone: 'lo', name: "Đạn pháo nổ", mat: burstMat }); burst.userData.home = null;
    const GUN = [-7.55, 0.95], TGT = [6.1, 3.8, 5.3, 2.2, 6.8, 4.6];   // a shell every 5 s, six targets a run
    // gas, released from cylinders on the German parapet, drifting west into the Allied trench
    const gs = asm('gas', root, { title: "Khí độc", sub: "clo (1915), rồi phosgene và khí mù tạt" });
    for (const z of [-1, -0.3, 0.4, 1.1]) part(gs, cyl(0.07, 0.42, 10), { pal: 'dark', tone: 'mid', name: "Bình khí", pos: [X + 5.0, 0.21, z] });
    const gasMat = fadeMat('dark'), cloud = new THREE.Group(); gs.add(cloud);
    const puffs = [[-0.6, 0, -0.9, 0.7], [0.1, 0.15, -0.2, 0.85], [0.7, -0.05, 0.6, 0.75], [-0.2, 0.3, 0.9, 0.6], [0.5, 0.35, -0.8, 0.6], [-0.8, 0.2, 0.3, 0.65]].map(([x, y, z, r], i) => {
      const m = part(cloud, new THREE.SphereGeometry(r, 18, 12), { pal: 'dark', tone: 'lo', name: "Đám mây khí", mat: gasMat, pos: [x, y, z] }); m.userData.home = null; return { m, x, y, z, i };
    });
    // a British tank (the lozenge-shaped Mark I) crossing the trench and no man's land
    const tk = asm('tank', root, { title: "Bể nước", sub: "được dùng lần đầu ở Somme, tháng 9 năm 1916" });
    const tank = new THREE.Group(); tk.add(tank);
    const hull = new THREE.Shape([[-0.75, 0], [0.65, 0], [1.0, 0.55], [0.85, 0.8], [-0.85, 0.8], [-1.0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)));
    const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.9, bevelEnabled: false }); hg.translate(0, 0, -0.45);
    part(tank, hg, { pal: 'blue', tone: 'mid', name: "Thân và xích xe tăng" });
    part(tank, box(0.5, 0.32, 0.22, 0.03), { pal: 'blue', tone: 'mid', name: "Ổ pháo bên hông", pos: [0.05, 0.42, 0.55] });
    { const b = part(tank, cyl(0.04, 0.45, 8), { pal: 'ink', tone: 'hi', name: "Pháo xe tăng", pos: [0.45, 0.45, 0.55] }); b.rotation.z = Math.PI / 2; }
    tank.traverse(o => { if (o.userData) o.userData.home = null; });
    // an Allied reconnaissance biplane circling over the lines
    const pl = asm('plane', root, { title: "Máy bay", sub: "trinh sát, quan sát điểm rơi cho pháo binh, rồi chiến đấu và ném bom" });
    const plane = new THREE.Group(); pl.add(plane);
    part(plane, box(1.0, 0.14, 0.14, 0.03), { pal: 'base', tone: 'mid', name: "Thân máy bay hai tầng cánh" });
    for (const y of [0.13, -0.08]) part(plane, box(0.32, 0.03, 1.8, 0.01), { pal: 'blue', tone: 'mid', name: "Cánh máy bay hai tầng cánh", pos: [0.12, y, 0] });
    part(plane, box(0.16, 0.03, 0.6, 0.01), { pal: 'blue', tone: 'mid', name: "Đuôi máy bay hai tầng cánh", pos: [-0.48, 0.04, 0] });
    plane.traverse(o => { if (o.userData) o.userData.home = null; });
    let ph = M.trenchPhase(0);
    labels.push(mark("Chiến hào Đồng minh", () => at(-6.0, 1.05, 1.6)), mark("Chiến hào Đức", () => at(5.9, 1.05, 1.6)), mark("vùng đất không người", () => at(0, 0.3, 1.7)),
      mark('firestep', () => at(-5.3, -1.0, 1.7), 'tick'), mark("dây thép gai", () => at(-4.4, 0.9, 1.6)), mark("súng máy", () => at(MGX, 1.0, 0.3)),
      mark('artillery', () => at(-8.3, 1.4, -0.6)), mark('aircraft', () => plane.position.clone().add(V(0, 0.45, 0))),
      mark("khí độc", () => ph.key === 'gas' ? cloud.position.clone().add(V(0, 1.1, 0)) : null), mark('tank', () => tank.visible ? tank.position.clone().add(V(0, 1.2, 0)) : null),
      mark("hầm và các tuyến hỗ trợ phía sau", () => at(7.9, -1.9, 1.6), 'tick'));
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
      red: map.layer(asm('reds', root, { title: "Những người Bolshevik (phe Đỏ)", sub: "từ Petrograd và Moskva, lan ra ngoài" }), { pal: 'red', name: "do Bolshevik kiểm soát", where }),
      blue: map.layer(asm('whites', root, { title: "Phe Bạch vệ và các cuộc can thiệp", sub: "Denikin, Yudenich, Wrangel; quân Anh, Pháp, Mỹ" }), { pal: 'blue', name: "do phe Bạch vệ hoặc Đồng minh kiểm soát", where }),
      dark: map.layer(asm('occupied', root, { title: "Sự chiếm đóng của phe Liên minh Trung tâm", sub: "từ 1915 ở Ba Lan; Brest-Litovsk, tháng 3 năm 1918" }), { pal: 'dark', name: "Bị Đức và Áo-Hung chiếm đóng", where }),
      base: map.layer(asm('newstates', root, { title: "Chính phủ Lâm thời, rồi các quốc gia mới", sub: "Nước Nga năm 1917; Phần Lan, các nước Baltic, Ba Lan" }), { pal: 'base', name: "Chính phủ Lâm thời (1917) hoặc một quốc gia mới", where }),
    };
    const LV = { red: 1, blue: 1, dark: 0.6, base: 0.5 };
    const pg = asm('rupins', root, { title: "Các bước ngoặt", sub: "mỗi sự kiện nổi lên vào đúng ngày của nó" });
    const pins = M.RU_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.RUSSIA.y0;
    const OFF = { petrograd: [1.3, -0.3], brest: [-1.4, 0.4], moscow: [1.1, -0.3], archangel: [0, 0.6], odessa: [-1.1, 0.4], warsaw: [-1.1, -0.3], kronstadt: [-1.4, -0.4] };
    labels.push(mark('Russia', () => P(43, 59.5, 0.6)), mark('Ukraine', () => P(31.5, 49, 0.6)), mark("Phần Lan", () => P(26, 62.4, 0.6)), mark('Poland', () => P(19, 52.6, 0.6).add(V(0, 0, 0.6))),
      mark("Don và Kuban", () => P(41.5, 47, 0.6)),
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
      blue: map.layer(asm('successors', root, { title: "Các quốc gia dân tộc mới", sub: "các quốc gia kế thừa của những đế quốc sụp đổ" }), { pal: 'blue', name: "Quốc gia mới", where }),
      red: map.layer(asm('taken', root, { title: "Đất bị lấy từ kẻ bại trận", sub: "về tay các nước láng giềng, qua trưng cầu dân ý, dưới quyền Hội Quốc Liên, hoặc làm lãnh thổ ủy trị" }), { pal: 'red', name: "Bị lấy từ kẻ bại trận", where }),
      dark: map.layer(asm('defeated', root, { title: "Những kẻ bại trận", sub: "Đức, Bulgaria và, đến năm 1923, nhà nước Ottoman" }), { pal: 'dark', name: "Cường quốc bại trận", where }),
      base: map.layer(asm('rhineland', root, { title: "Vùng Rhineland", sub: "bị quân Đồng minh chiếm đóng; bị phi quân sự hóa vĩnh viễn" }), { pal: 'base', name: "Rhineland, bị phi quân sự hóa", where }),
    };
    const LV = { blue: 1, red: 1, dark: 0.5, base: 0.8 };
    const pg = asm('peacepins', root, { title: "Nền hòa bình và những tranh chấp của nó", sub: "Versailles, Hội Quốc Liên, Fiume, vùng Ruhr" });
    const pins = M.PEACE_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.4 }) }));
    let y0 = M.PEACE.y0;
    const at = y => y0 >= y;
    const OFF = { versailles: [-1.3, -0.3], geneva: [-1.1, 0.4], fiume: [-0.9, 0.5], ruhr: [-1.0, -0.3] };
    labels.push(mark('Poland', () => at(1918.86) ? P(19.5, 52.3, 0.6) : null), mark("Tiệp Khắc", () => at(1918.82) ? P(17, 49.3, 0.6).add(V(0, 0, 0.3)) : null), mark("Áo", () => at(1918.86) ? P(14.3, 47.4, 0.6) : null),
      mark("Hungary", () => at(1918.87) ? P(19.4, 47, 0.6) : null), mark("Nam Tư", () => at(1918.92) ? P(18.6, 44.2, 0.6) : null), mark('Germany', () => P(10.5, 51.6, 0.6)),
      mark('Alsace-Lorraine', () => at(1918.9) ? P(5.3, 48.3, 0.6).add(V(-0.6, 0, 0.3)) : null), mark("Transylvania (về Romania)", () => at(1920.43) ? P(24.5, 46.5, 0.6) : null),
      mark("Syria, Lebanon (Pháp)", () => at(1920.32) ? P(38.5, 35.4, 0.6) : null), mark("Iraq (Anh)", () => at(1920.32) ? P(44, 33.6, 0.6) : null),
      mark('Turkey', () => P(33, 39.3, 0.6)), mark("Phần Lan", () => P(26, 62.5, 0.6)), mark("Nhà nước Tự do Ireland", () => at(1922.93) ? P(-8, 53.2, 0.6).add(V(-0.4, 0, 0)) : null),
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
    const sets = S.map((ser, i) => ({ ser, i, b: bars(Bd, asm(ser.key, root, { title: `${ser.name}: thất nghiệp`, sub: `phần trăm ${ser.of}, 1929–1933` }), 5, { pal: ser.pal, name: `${ser.name}, thất nghiệp (% của ${ser.of})`, opacity: 0.95, depth: 0.2 }) }));
    // a key: a swatch of each colour by its name
    const kg = asm('key', root, { title: "Cách đọc các cột", sub: "mỗi nước tự đo theo cách riêng" });
    S.forEach((ser, i) => part(kg, box(0.3, 0.3, 0.1, 0.02), { pal: ser.pal, tone: 'mid', name: `${ser.name}: ${ser.of}`, pos: Bd.P(0.25, 46 - 5 * i, 0.08).toArray() }));
    let yr = 1929;
    const grown = (y, yy) => smooth(y, y + 0.7, yy);
    labels.push(...Bd.tickLabels({ xName: '', yName: "% thất nghiệp", xTicks: false }),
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
    const blue = map.layer(asm('democracy', root, { title: "Các nền dân chủ nghị viện", sub: "gần như mọi quốc gia năm 1919; mười nước vào năm 1939" }), { pal: 'blue', name: "Chính phủ nghị viện", where: voted });
    const red = map.layer(asm('dictatorship', root, { title: "Các chế độ độc tài", sub: "phát xít, quân sự và quân chủ, 1920–1939" }), { pal: 'red', name: "Chế độ độc tài", where: voted });
    const dark = map.layer(asm('soviet', root, { title: "Liên Xô", sub: "một nhà nước cộng sản độc đảng; do Stalin nắm từ cuối thập niên 1920" }), { pal: 'dark', name: "Liên Xô", where: sov });
    let y0 = M.DICT.y0;
    labels.push(...M.DICTS.map(d => mark(`${d.name} ${Math.floor(d.t)}`, () => y0 >= d.t ? P(d.lon, d.lat, 0.7) : null)),
      { ...mark('', () => P(-3.7, 40.2, 0.7)), text: () => y0 < M.SPAIN.primo ? 'Spain' : y0 < M.SPAIN.republic ? "Tây Ban Nha 1923" : y0 < M.SPAIN.war ? "Tây Ban Nha: nền cộng hòa, 1931" : y0 < M.SPAIN.franco ? "Tây Ban Nha: nội chiến" : "Tây Ban Nha 1939" },
      mark("Liên Xô", () => P(40, 56, 0.6)), mark("Anh", () => P(-2, 53, 0.6)), mark('France', () => P(2.4, 46.8, 0.6)), mark("Thụy Điển", () => P(15.5, 62, 0.6)),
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
    const red = map.layer(asm('axis', root, { title: "Phe Trục và những gì nó nắm giữ", sub: "Đức, Ý, các đồng minh và những vùng họ chinh phục" }), { pal: 'red', name: "Sự cai trị của phe Trục", where: t => ax.reg[t.i] >= 0 });
    const blue = map.layer(asm('alliesx', root, { title: "Đồng minh", sub: "Anh, Pháp đến 1940, Liên Xô từ tháng 6 năm 1941, các nước được giải phóng" }), { pal: 'blue', name: "Thuộc Đồng minh", where: t => base[t.i] >= 0 });
    const dark = map.layer(asm('neutralx', root, { title: "Liên Xô (đến tháng 6 năm 1941) và nước Pháp Vichy", sub: "Đối tác của Đức theo hiệp ước năm 1939; nhà nước Pháp cộng tác" }), { pal: 'dark', name: "Liên Xô (đến 1941) hoặc nước Pháp Vichy", where: t => base[t.i] >= 0 });
    const pg = asm('axispins', root, { title: "Các bước ngoặt", sub: "mỗi sự kiện nổi lên vào đúng ngày của nó" });
    const pins = M.AXIS_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.what}`, s: 1.5 }) }));
    let t0 = M.AXIS.a0, win = [M.AXIS.a0, M.AXIS.b1];
    const rv = new Float32Array(map.tiles.length);
    const pinOn = p => p.t >= win[0] - 0.01 && p.t <= win[1] + 0.01 && t0 >= p.t;
    const OFF = { rhine: [-1.5, -0.3], guernica: [-1.2, 0.5], munich: [1.0, 0.45], pact: [1.2, -0.3], dunkirk: [-1.3, -0.4], london: [-1.2, 0.4], stalingrad: [-0.4, 0.6], kursk: [1.1, 0.3], normandy: [-1.5, 0.3], berlin: [1.0, -0.35] };
    labels.push(mark('Germany', () => P(10.2, 51.3, 0.5).add(V(-0.2, 0, 0.1))), mark('Italy', () => P(12.5, 42.5, 0.5).add(V(-0.5, 0, 0.3))), mark("Liên Xô", () => P(43, 53, 0.5)),
      mark("Anh", () => P(-2, 53.5, 0.5).add(V(-1.0, 0, 0))), mark('Spain', () => P(-4, 40, 0.5)), mark("Thụy Điển", () => P(15.5, 62, 0.5)), mark('Turkey', () => P(34, 39.3, 0.5)),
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
    const dark = map.layer(asm('reich', root, { title: "Nước Đức Quốc xã và các đồng minh", sub: "và mọi vùng đất họ đã nắm giữ tính đến ngày được hiển thị" }), { pal: 'dark', name: "Dưới quyền nước Đức Quốc xã hoặc các đồng minh", where: t => ax.reg[t.i] >= 0 });
    const cg = asm('centers', root, { title: "Các trung tâm giết người", sub: "năm trung tâm, ở Ba Lan bị chiếm đóng, 1941–1945" });
    const centers = M.CENTERS.map(p => ({ p, g: map.pin(cg, p.lon, p.lat, { pal: 'red', name: `${p.name}: từ ${p.when}; ${p.n} người Do Thái bị sát hại (USHMM)`, s: 1.6 }) }));
    const sg = asm('steps', root, { title: "Các bước của cuộc đàn áp", sub: "các đạo luật, cuộc tàn sát, các khu Do Thái, các vụ xả súng hàng loạt, Wannsee" });
    const steps = M.HOLO_PINS.filter(p => p.pal !== 'blue').map(p => ({ p, g: map.pin(sg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.2 }) }));
    const rg = asm('rescue', root, { title: "Cứu giúp", sub: "Đan Mạch, tháng 10 năm 1943" });
    const rescue = M.HOLO_PINS.filter(p => p.pal === 'blue').map(p => ({ p, g: map.pin(rg, p.lon, p.lat, { pal: 'blue', name: `${p.name}: ${p.what}`, s: 1.3 }) }));
    let y0 = M.HOLO.y0;
    const OFF = { chelmno: [-1.1, -0.35], belzec: [0.9, 0.45], sobibor: [1.0, 0.0], treblinka: [0.9, -0.45], auschwitz: [-1.0, 0.55], nuremberg: [-1.1, 0.3], vienna: [0.8, 0.45], lodz: [-0.6, 0.45], warsaw: [-0.9, -0.55], babyn: [0.9, 0.35], wannsee: [-1.0, -0.35], copenhagen: [-1.2, -0.3] };
    labels.push(...[...centers, ...steps, ...rescue].map(({ p }) => mark(p.name, () => y0 >= p.t ? P(p.lon, p.lat, 0.95).add(V(OFF[p.key][0], 0, OFF[p.key][1])) : null)),
      mark('Germany', () => P(9.5, 51.2, 0.7)), mark("Ba Lan bị chiếm đóng", () => y0 >= 1939.7 ? P(21.5, 50.9, 0.7).add(V(0, 0, 0.5)) : null),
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
    const bg = asm('timeline', root, { title: "Dòng thời gian, 1895–1950", sub: "khoa học, tư tưởng và nghệ thuật, phụ nữ và xã hội" });
    part(bg, box(Wd + 1.2, 0.08, 6.6, 0.02), { pal: 'board', tone: 'faint', name: "Dòng thời gian", pos: [X, -0.04, 0] });
    RZ.forEach((z, r) => part(bg, box(Wd, 0.03, 0.06, 0.005), { pal: 'dark', tone: 'faint', name: M.ROWS[r], pos: [X, 0.02, z] }));
    for (let y = M.TL.from; y <= M.TL.to; y += 5) part(bg, box(0.03, 0.04, y % 10 ? 0.3 : 6.3, 0.005), { pal: 'dark', tone: 'faint', name: "Dòng thời gian", pos: [XY(y), 0.02, y % 10 ? 3.05 : 0] });
    [[1914.58, 1918.86], [1939.67, 1945.35]].forEach(([a, b]) => part(bg, box((b - a) * u, 0.02, 6.4, 0.005), { pal: 'red', tone: 'faint', name: a < 1930 ? "Chiến tranh thế giới thứ nhất, 1914–1918" : "Chiến tranh thế giới thứ hai, 1939–1945", pos: [(XY(a) + XY(b)) / 2, 0.005, 0], mat: shadeMat('red', { opacity: 0.12 }) }));
    const rows = M.ROWS.map((nm, r) => asm(['science', 'arts', 'society'][r], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: ["lượng tử, thuyết tương đối, nguyên lý bất định, phân hạch", "vô thức, chủ nghĩa lập thể, Dada, chủ nghĩa siêu thực, chủ nghĩa hiện sinh", "phụ nữ giành quyền bầu cử"][r] }));
    const marks = M.CULTURE.map(e => { const g = new THREE.Group(); rows[e.row].add(g); g.position.set(XY(e.y), 0, RZ[e.row]);
      part(g, cyl(0.03, 0.5, 8), { pal: 'dark', tone: 'mid', name: `${e.y}: ${e.name}`, pos: [0, 0.25, 0] });
      part(g, new THREE.SphereGeometry(0.13, 16, 10), { pal: PAL[e.row], tone: 'hi', name: `${e.y}: ${e.name}`, pos: [0, 0.55, 0] });
      g.traverse(o => { if (o.userData) o.userData.home = null; }); return { e, g }; });
    const cur = part(bg, box(0.05, 0.6, 6.5, 0.01), { pal: 'dark', tone: 'lo', name: "Năm tháng" }); cur.userData.home = null;
    let yr = M.TL.from;
    labels.push(...[1900, 1910, 1920, 1930, 1940, 1950].map(y => mark(`${y}`, () => V(XY(y) + 0.3, 0.05, 3.6), 'tick')),
      ...M.ROWS.map((nm, r) => mark(nm, () => V(XY(M.TL.from) + 2.2, 0.1, RZ[r] + 0.5), 'axis')),
      ...[0, 1, 2].map(r => ({ ...mark('', () => { const e = M.cultureNow(yr, r); return e ? V(XY(e.y) + 0.1, 0.95, RZ[r] - 0.55) : null; }, 'axis'), text: () => { const e = M.cultureNow(yr, r); return e ? `${e.y}: ${e.name}` : ''; } })),
      mark("Chiến tranh thế giới thứ nhất", () => V((XY(1914.6) + XY(1918.9)) / 2 + 0.6, 0.05, -3.6), 'tick'), mark("Chiến tranh thế giới thứ hai", () => V((XY(1939.7) + XY(1945.3)) / 2 + 0.7, 0.05, -3.6), 'tick'),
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
    part(root, box(6 * DX + 0.6, 0.12, 5 * DZ + 0.6, 0.03), { pal: 'board', tone: 'faint', name: "Chuỗi nguyên nhân", pos: [X, -0.06, 0] });
    const PAL = { war: 'red', economic: 'blue', political: 'dark', result: 'paper' };
    const nodes = Object.fromEntries(M.CHAIN.map(n => {
      const g = asm(n.key, root, { title: n.name[0].toUpperCase() + n.name.slice(1), sub: { war: "một cuộc chiến tranh thế giới", economic: "một nguyên nhân kinh tế", political: "một nguyên nhân chính trị", result: "một kết quả" }[n.kind] });
      const o = new THREE.Group(); g.add(o); o.position.copy(at(n)).setY(0);
      part(o, box(2.7, 0.3, 0.95, 0.04), { pal: PAL[n.kind], tone: 'mid', name: n.name, pos: [0, 0.15, 0] });
      return [n.key, { n, o }];
    }));
    const lg = asm('links', root, { title: "Nguyên nhân và hệ quả", sub: "mỗi mũi tên: cái này góp phần gây ra cái kia" });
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
