// The figure for Absolutism and Constitutionalism, c. 1648–1815: one scene per idea along +x, the camera flying between
// them page by page.
// Colour code. The cover (Europe's governments, 1610–1720): red the absolute monarchies, blue the states run by an
// assembly (England under Parliament, the Dutch Republic), dark Poland-Lithuania, where the nobles' Sejm ruled the king.
// 3.1 (the same map): red pins nobles and estates against a crown, blue pins regional and minority identities, dark the
// Peace of Westphalia. 3.2: red Parliament, blue the crown, on a balance. 3.3: red the turnips and blue the clover of the
// new rotation, red the putting-out merchant, blue the cloth the cottages make. 3.4: red the Middle Passage and the
// plantation colonies, blue the colonial goods shipped to Europe, dark the European goods sent to Africa and the
// mercantilist powers. 3.5: red the Dutch Republic and the VOC's routes and posts, blue the Baltic grain trade.
// 3.6: red France and Louis XIV's gains, blue the coalitions against him, dark Bourbon Spain. 3.7 (Versailles): red the
// king, his army and the taxes coming in, blue his intendants. 3.8 (the east, 1640–1795): red Prussia, blue Russia,
// dark Austria; Poland-Lithuania raised in paper until it is partitioned away.
// Every loop closes on its scene's run (model.js: all 30 s).
// ponytail: the small solids (the balance, the palace, the fields) are built here; move them to history/maps.js if
// other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, army, timeline } from '../maps-europe.js';
import { MAPS } from '../geo-europe.js';
import * as M from './model.js';

export const ST = { gov: 0, crown: 46, econ: 80, atl: 124, dutch: 176, louis: 226, court: 272, east: 312 };
export const MAPAT = {
  gov: { key: 'europe', at: [ST.gov, 0, 0], width: 24 },
  atl: { key: 'atlantic', at: [ST.atl, 0, 0], width: 30 },
  dutch: { key: 'afroeurasia', at: [ST.dutch, 0, 0], width: 30, crop: [-20, 150, -36, 62] },
  louis: { key: 'europe', at: [ST.louis, 0, 0], width: 40, crop: [-11, 24, 36, 59] },
  east: { key: 'europe', at: [ST.east, 0, 0], width: 30, crop: [4, 48, 40, 64] },
};
// the world point of a place on a scene's map, for the pages' cameras
export function geoAt(name, lon, lat) {
  const o = MAPAT[name], m = MAPS[o.key], cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [o.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0.3, o.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V(), T2 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const home0 = o => { o.traverse(m => { if (m.isMesh) m.userData.home = null; }); o.userData.home = null; return o; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const yrs = y => `${Math.round(y)}`;
// walk a polyline of points by u ∈ [0, 1], resting `rest` of each leg at its end (a stop)
const walk = (pts, u, rest = 0.3, out = V()) => {
  const n = pts.length - 1, k = Math.min(Math.floor(u * n), n - 1), w = smooth(0, 1 - rest, u * n - k);
  return out.copy(pts[k]).lerp(pts[k + 1], w);
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover and 3.1: Europe's governments, 1610 → 1720; then the challenges to the crowns as pins ----------
  {
    const map = hexMap(root, 'europe', MAPAT.gov), P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const reg = map.tiles.map(t => M.REGIMES.find(r => r.where(t)) || null);
    const L = (key, kind, pal, title, sub, name) => map.layer(asm(key, root, { title, sub }), { pal, name, where: t => reg[t.i]?.kind === kind, lift: 0.35 });
    const absL = L('absolute', 'abs', 'red', "专制君主国", "国王不经议会同意而统治", "专制君主国");
    const conL = L('constitutional', 'con', 'blue', "与议会共同统治", "英格兰的议会；荷兰的联省议会", "立宪国家");
    const nobL = L('noblerep', 'noble', 'dark', 'Poland-Lithuania', "由选举产生的国王，受贵族的议会（Sejm）统治", 'Poland-Lithuania');
    const PAL = { elite: 'red', region: 'blue', treaty: 'dark' };
    const groups = {
      elite: asm('elites', root, { title: "贵族和等级会议对抗王权", sub: "黎塞留、投石党运动、加泰罗尼亚、匈牙利" }),
      region: asm('regions', root, { title: "地区和少数派对抗王权", sub: "波希米亚、苏格兰、爱尔兰、葡萄牙、布列塔尼" }),
      treaty: asm('westphalia', root, { title: "《威斯特伐利亚和约》", sub: `${M.WESTPHALIA.y}年：明斯特和奥斯纳布吕克` }),
    };
    const pins = M.CHALLENGES.map(c => ({ c, g: map.pin(groups[c.kind], c.lon, c.lat, { pal: PAL[c.kind], name: `${c.name}, ${c.y}: ${c.text}`, s: 1.4 }) }));
    let year = M.GOV.y0, look = 0;
    // where each regime's and pin's name sits, off the coasts (degrees)
    const AT = { spain: [-4, 40], habsburg: [15.5, 47.4], dutch: [3.6, 53.6], poland: [25, 53], prussia: [13.2, 54.4], denmark: [10, 61.5], france: [2.2, 46.6], sweden: [16, 63], russia: [38, 56], england: [-2.5, 53.8] };
    const OFF = { prague: [1.0, -0.3], rochelle: [-1.2, 0.2], edinburgh: [-1.2, -0.2], barcelona: [1.3, 0.2], lisbon: [-0.8, 0.4], dublin: [-1.0, 0.3], paris: [-0.9, -0.35], munster: [-0.9, -0.4], warsaw: [1.0, -0.2], rennes: [-1.0, -0.3], hungary: [1.0, 0.3] };
    const pinU = (c, y) => smooth(c.y - 0.5, c.y + 2, y);
    const regU = (r, y) => smooth(r.y, r.y + 2, y) * (r.to ? 1 - smooth(r.to, r.to + 1.5, y) : 1);
    labels.push({ ...mark('', () => P(-9, 62, 0.2), 'board'), text: () => yrs(year) },
      ...M.REGIMES.map(r => mark(r.name.split(' (')[0], () => look < 0.5 && regU(r, year) > 0.5 ? P(...AT[r.key], 0.6) : null)),
      ...pins.map(({ c }) => { const [dx, dz] = OFF[c.key] || [0, -0.35]; return mark(`${c.name} ${c.y}`, () => look > 0.5 && pinU(c, year) > 0.6 ? P(c.lon, c.lat, 0.65).add(V(dx, 0, dz)) : null); }),
      mark("神圣罗马帝国", () => look < 0.5 ? P(9.6, 50.2, 0.2) : null), mark("奥斯曼帝国", () => P(30, 39.5, 0.2)));
    ups.push((s, lk) => {
      look = lk.rev || 0; year = M.govYear(s.c);
      const f = t => reg[t.i] ? regU(reg[t.i], year) * (1 - look) : 0;
      absL.set(f); conL.set(f); nobL.set(f);
      for (const { c, g } of pins) sc(g, look * pinU(c, year));
      map.flush();
    });
  }

  // ---------- 3.2 crown and Parliament on a balance, 1603 → 1721, over a strip of the years ----------
  {
    const X = ST.crown, PIV = V(X, 3.0, -0.4), ARM = 2.2, DROP = 1.25;
    part(root, box(9.6, 0.12, 6.2, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.06, 0.6] });
    const bg = asm('balance', root, { title: "英格兰的均势", sub: "谁占上风：示意，非测量值" });
    part(bg, cyl(0.12, 3.0, 20), { pal: 'paper', tone: 'mid', name: "天平的支柱", pos: [X, 1.5, -0.4] });
    part(bg, cyl(0.6, 0.12, 32), { pal: 'base', tone: 'mid', name: "天平的底座", pos: [X, 0.06, -0.4] });
    const beam = new THREE.Group(); beam.position.copy(PIV); bg.add(beam); home0(beam);
    part(beam, box(2 * ARM + 0.3, 0.14, 0.18, 0.03), { pal: 'dark', tone: 'mid', name: "横梁" });
    part(beam, cyl(0.09, 0.4, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "支点" });
    const strings = [0, 1, 2, 3].map(() => rod(bg, { r: 0.015, pal: 'ink', name: "肽链" }));
    const pan = (g, nm) => { const o = new THREE.Group(); g.add(o); home0(o); part(o, cyl(0.85, 0.08, 32), { pal: 'paper', tone: 'mid', name: nm }); return o; };
    const cg = asm('crownpan', root, { title: "王权", sub: "斯图亚特王朝的国王：詹姆斯一世、查理一世、查理二世、詹姆斯二世" });
    const pc = pan(cg, "王权的秤盘");
    const crown = new THREE.Group(); pc.add(crown); home0(crown);
    part(crown, new THREE.TorusGeometry(0.32, 0.07, 10, 32).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "树冠", pos: [0, 0.12, 0] });
    part(crown, cyl(0.32, 0.22, 32, 0.3), { pal: 'blue', tone: 'mid', name: "树冠", pos: [0, 0.22, 0], mat: shadeMat('blue', { opacity: 0.6 }) });
    for (let k = 0; k < 5; k++) part(crown, new THREE.ConeGeometry(0.06, 0.24, 10), { pal: 'blue', tone: 'hi', name: "树冠", pos: [0.31 * Math.cos(TAU * k / 5), 0.42, 0.31 * Math.sin(TAU * k / 5)] });
    const og = asm('cromwell', root, { title: "奥利弗·克伦威尔", sub: `护国公，${M.CROWN.cromwell[0]}–${M.CROWN.cromwell[1]}：军队统治` });
    const crom = pawn(og, { pal: 'dark', name: "奥利弗·克伦威尔，护国公", s: 2.4 }); home0(crom);
    const pg = asm('parliament', root, { title: "议会", sub: "上议院和下议院：地主乡绅和贵族" });
    const pp = pan(pg, "议会的秤盘");
    const hall = house(pp, { pal: 'red', roof: 'paper', name: "议会（威斯敏斯特）", w: 0.9, d: 0.6, h: 0.45 }); hall.position.y = 0.04; home0(hall);
    for (const x of [-0.25, 0.25]) part(pp, cyl(0.06, 0.4, 12), { pal: 'red', tone: 'mid', name: "议会（威斯敏斯特）", pos: [x, 0.95, 0.12] });
    // the years on a strip: a pin per event, red if it moved power toward Parliament, blue toward the crown
    const tl = timeline(root, { at: [X, 0, 2.4], from: 1600, to: 1725, width: 7.0, step: 5, label: 25 });
    const lg = asm('englandline', root, { title: "英格兰，1603–1721年", sub: "从君权神授到议会中的王权" });
    for (const [a, b] of [M.CROWN.personal, M.CROWN.war]) tl.span(a, b, { pal: a === M.CROWN.war[0] ? 'red' : 'blue', name: a === M.CROWN.war[0] ? "内战" : "个人统治", row: 1, h: 0.06 });
    M.ENG.forEach((e, i) => { const up = i === 0 || e.tilt >= M.ENG[i - 1].tilt; part(lg, new THREE.SphereGeometry(0.075, 14, 10), { pal: up ? 'red' : 'blue', tone: 'hi', name: `${e.y}: ${e.text}`, pos: [tl.X(e.y).x, 0.16, 2.3] }); });
    const cur = part(lg, box(0.04, 0.5, 0.04, 0.01), { pal: 'ink', tone: 'hi', name: "年份" }); cur.userData.home = null;
    let year = M.CROWN.y0;
    const ends2 = [V(), V()];
    labels.push(...tl.tickLabels(), { ...mark('', () => V(X - 4.2, 3.9, -1.0), 'board'), text: () => yrs(year) },
      { ...mark('', () => tl.X(year).add(V(0, 0.75, -0.1)), 'axis'), text: () => M.engAt(year).short },
      mark("王权", () => ends2[0].clone().add(V(-0.3, -DROP + 1.0, 0.7))), mark("议会", () => ends2[1].clone().add(V(0.4, -DROP + 1.6, 0.7))),
      mark("克伦威尔", () => year >= M.CROWN.cromwell[0] + 0.5 && year < M.CROWN.cromwell[1] ? ends2[0].clone().add(V(0.9, 0.8, 0)) : null));
    ups.push(s => {
      year = M.crownYear(s.c);
      const th = -0.28 * M.tiltAt(year);   // Parliament heavier: the right side goes down
      beam.rotation.z = th;
      [-1, 1].forEach((d, j) => {
        const e = ends2[j].set(PIV.x + d * ARM * Math.cos(th), PIV.y + d * ARM * Math.sin(th), PIV.z), p = j ? pp : pc;
        p.position.set(e.x, e.y - DROP, e.z);
        setRod(strings[2 * j], e, T1.set(e.x - 0.7, e.y - DROP + 0.04, e.z)); setRod(strings[2 * j + 1], e, T2.set(e.x + 0.7, e.y - DROP + 0.04, e.z));
      });
      // the crown leaves its pan from the king's execution to the Restoration; Cromwell stands there as Protector
      const k = 1 - smooth(M.CROWN.gone[0], M.CROWN.gone[0] + 0.6, year) * (1 - smooth(M.CROWN.gone[1], M.CROWN.gone[1] + 0.6, year));
      sc(crown, k);
      sc(crom, smooth(M.CROWN.cromwell[0], M.CROWN.cromwell[0] + 0.6, year) * (1 - smooth(M.CROWN.cromwell[1], M.CROWN.cromwell[1] + 0.6, year)));
      crom.position.set(pc.position.x, pc.position.y + 0.04, pc.position.z);
      cur.position.copy(tl.X(year)).add(V(0, 0.25, -0.1));
    });
  }

  // ---------- 3.3 the four-course rotation on enclosed fields; the putting-out merchant's round ----------
  {
    const X = ST.econ, FX = X - 3.0;
    part(root, box(12.4, 0.12, 6.6, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.06, 0.4] });
    const CROP = {
      wheat: { geo: new THREE.ConeGeometry(0.05, 0.5, 8).translate(0, 0.25, 0), pal: 'base' },
      turnips: { geo: new THREE.SphereGeometry(0.11, 12, 8).translate(0, 0.1, 0), pal: 'red' },
      barley: { geo: new THREE.ConeGeometry(0.06, 0.36, 8).translate(0, 0.18, 0), pal: 'paper' },
      clover: { geo: cyl(0.13, 0.05, 14).translate(0, 0.03, 0), pal: 'blue' },
    };
    const SPOT = [[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]];   // the fields go round: the rotation reads as a turn
    const fields = SPOT.map(([dx, dz], i) => {
      const g = asm(`field${i}`, root, { title: `第 ${i + 1} 块田`, sub: "小麦 → 芜菁 → 大麦 → 三叶草，每年一种作物" });
      const c = V(FX + dx, 0, dz + 0.4);
      part(g, box(2.2, 0.06, 2.2, 0.02), { pal: 'base', tone: 'lo', name: `第 ${i + 1} 块田`, pos: [c.x, 0.03, c.z] });
      const crops = Object.fromEntries(M.ROTATION.map(r => [r.key, Array.from({ length: 16 }, (_, k) => home0(part(g, CROP[r.key].geo, { pal: CROP[r.key].pal, tone: 'mid', name: `${r.name}（第 ${i + 1} 块田）`, pos: [c.x - 0.75 + 0.5 * (k % 4), 0.06, c.z - 0.75 + 0.5 * Math.floor(k / 4)] })))]));
      return { c, crops };
    });
    // enclosure: hedges round each field
    const hg = asm('hedges', root, { title: "圈地", sub: "开阔的条田和公地被围成紧凑的私人田地" });
    for (const [dx, dz] of SPOT) for (const [w, d, ox, oz] of [[2.4, 0.12, 0, -1.2], [2.4, 0.12, 0, 1.2], [0.12, 2.4, -1.2, 0], [0.12, 2.4, 1.2, 0]])
      part(hg, box(w, 0.22, d, 0.03), { pal: 'dark', tone: 'mid', name: "树篱", pos: [FX + dx + ox, 0.11, dz + 0.4 + oz] });
    const sg = asm('livestock', root, { title: "芜菁地里的羊", sub: "冬季饲料：更多牲畜，更多粪肥，更肥沃的土壤" });
    const sheep = Array.from({ length: 4 }, () => { const o = new THREE.Group(); sg.add(o); part(o, box(0.3, 0.18, 0.18, 0.06), { pal: 'paper', tone: 'mid', name: "羊", pos: [0, 0.2, 0] }); part(o, box(0.1, 0.1, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: "羊", pos: [0.19, 0.25, 0] }); return home0(o); });
    // putting out: the merchant takes wool to the cottages and brings back their cloth, past the guilds of the town
    const MK = V(X + 4.4, 0, -1.4), CT = [V(X + 1.6, 0, 1.0), V(X + 3.2, 0, 2.6), V(X + 5.0, 0, 1.2)];
    const tg = asm('market', root, { title: "市镇", sub: "商人出售布匹；行会在城里自己生产" });
    for (const [dx, dz, w] of [[-0.6, -0.2, 0.7], [0.4, -0.5, 0.9], [0.2, 0.5, 0.6]]) house(tg, { pal: 'paper', roof: 'base', name: "集镇", w, d: 0.6, h: 0.5 }).position.set(MK.x + dx, 0, MK.z + dz);
    const kg = asm('cottages', root, { title: "茅舍", sub: "农村家庭在家纺织，按件计酬" });
    const bolts = CT.map((p, i) => { house(kg, { pal: 'paper', roof: 'base', name: "织工的茅舍", w: 0.6, d: 0.5, h: 0.4 }).position.copy(p); return home0(part(kg, box(0.3, 0.14, 0.14, 0.03), { pal: 'blue', tone: 'hi', name: "在家织成的布", pos: [p.x + 0.45, 0.07, p.z + 0.3] })); });
    const mg = asm('merchant', root, { title: "商人", sub: "他拥有羊毛并出售布匹：外包制" });
    const mer = new THREE.Group(); mg.add(mer); home0(mer);
    pawn(mer, { pal: 'red', name: "商人", s: 1.6 });
    part(mer, box(0.5, 0.2, 0.32, 0.03), { pal: 'paper', tone: 'mid', name: "商人的大车", pos: [-0.45, 0.22, 0] });
    for (const z of [-0.18, 0.18]) part(mer, cyl(0.12, 0.04, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "商人的大车", pos: [-0.45, 0.12, z] });
    const wool = [0, 1, 2].map(k => home0(part(mer, new THREE.SphereGeometry(0.09, 12, 8), { pal: 'paper', tone: 'hi', name: "原毛，归商人所有", pos: [-0.6 + 0.15 * k, 0.4, 0] })));
    const cloth = [0, 1, 2].map(k => home0(part(mer, box(0.12, 0.08, 0.26, 0.02), { pal: 'blue', tone: 'hi', name: "布匹，已收回", pos: [-0.6 + 0.15 * k, 0.37, 0] })));
    const PATH = [MK, ...CT, MK].map(p => p.clone().add(V(0, 0, 0.55)));
    let crop0 = 0;
    labels.push(...fields.map((f, i) => ({ ...mark('', () => f.c.clone().add(V(0, 0.75, 0)), 'axis'), text: () => M.cropOf(i, crop0).name })),
      { ...mark('', () => V(FX - 2.6, 1.6, -1.6), 'board'), text: () => `第 ${M.farmYear(crop0) + 1} 年，共 4 年` },
      mark("圈围的田地", () => V(FX, 0.3, 3.3)), mark("集镇", () => MK.clone().add(V(0, 1.3, -0.3))), mark('cottages', () => V(X + 5.0, 1.1, 1.2)), mark('merchant', () => mer.position.clone().add(V(0, 0.9, 0))));
    ups.push(s => {
      crop0 = s.c;
      const gr = M.growth(s.c);
      fields.forEach((f, i) => { const now = M.cropOf(i, s.c).key; for (const [k, list] of Object.entries(f.crops)) list.forEach((m, j) => sc(m, k === now ? gr * (0.85 + 0.15 * ((j * 7) % 3) / 2) : 0)); });
      // the sheep graze whichever field has the turnips
      const tf = fields[[0, 1, 2, 3].find(i => M.cropOf(i, s.c).key === 'turnips')];
      sheep.forEach((o, k) => { const a = TAU * (k / 4 + s.c / (M.FARMYEAR * 2)); o.position.set(tf.c.x + 0.55 * Math.cos(a), 0.06, tf.c.z + 0.55 * Math.sin(a)); o.rotation.y = -a - Math.PI / 2; sc(o, smooth(0.15, 0.3, frac(s.c / M.FARMYEAR)) * (1 - smooth(0.85, 0.95, frac(s.c / M.FARMYEAR)))); });
      // the merchant's round: market → three cottages → market; at each he leaves wool and takes cloth
      // he reaches cottage k at seg = k + 0.65 (each leg: walk 0.65, rest 0.35) and the market again at 3.65, where he
      // sells the cloth and loads new wool while the cottages weave the next lot
      const u = M.putU(s.c), seg = u * 4, AR = 0.65;
      walk(PATH, u, 1 - AR, mer.position);
      const b = walk(PATH, Math.min(u + 0.01, 0.999), 1 - AR, T1); if (b.distanceTo(mer.position) > 1e-4) face(mer, mer.position, b);
      wool.forEach((m, k) => sc(m, seg < k + AR ? 1 : smooth(3 + AR + 0.05, 4, seg)));
      cloth.forEach((m, k) => sc(m, seg >= k + AR ? 1 - smooth(3 + AR, 3 + AR + 0.15, seg) : 0));
      bolts.forEach((m, k) => sc(m, seg < k + AR ? 1 : smooth(3 + AR, 4, seg)));
    });
  }

  // ---------- 3.4 the Atlantic economy: the triangle trade and the plantation colonies ----------
  {
    const map = hexMap(root, 'atlantic', MAPAT.atl), P = (lo, la, y = 0.4) => map.P(lo, la, y);
    map.layer(asm('plantations', root, { title: "种植园殖民地", sub: "糖、烟草、咖啡、棉花：由被奴役的非洲人耕作" }), { pal: 'red', name: "种植园殖民地", where: M.PLANTATIONS, lift: 0.3 }).all(1);
    map.layer(asm('powers', root, { title: "重商主义强国", sub: "英国、法国、西班牙、葡萄牙、荷兰" }), { pal: 'dark', name: "重商主义强国", where: t => M.POWERS.includes(t.country), lift: 0.3 }).all(1);
    const legs = M.LEGS.map(l => { const g = asm(`leg_${l.key}`, root, { title: l.name.replace(/^the /, 'The '), sub: l.cargo }); return { l, m: map.route(g, l.pts, { pal: l.pal, r: 0.07, lift: 0.1, name: `${l.name}: ${l.cargo}` }), g }; });
    const bg = asm('leg_south', root, { title: "从安哥拉到巴西", sub: "最大的单一贩运流向：葡萄牙和巴西的船只" });
    const south = map.route(bg, M.BRAZIL_LEG.pts, { pal: 'red', r: 0.06, lift: 0.1, name: `${M.BRAZIL_LEG.name}：被奴役的非洲人` });
    // two ships round the triangle, half a run apart; a cargo on deck in the leg's colour
    const mkShip = (g, nm) => { const o = ship(g, { s: 0.9, name: nm, masts: 2 }); const cargo = { dark: null, red: null, blue: null }; for (const pal of Object.keys(cargo)) cargo[pal] = part(o, box(0.4, 0.14, 0.2, 0.02), { pal, tone: 'hi', name: nm, pos: [0.05, 0.25, 0] }); home0(o); return { o, cargo }; };
    const shg = asm('slaveships', root, { title: "运奴船", sub: "出航、横渡、返航：一次航行，三种货物" });
    const ships = [0, 0.5].map(d => ({ d, ...mkShip(shg, "一艘运奴船（利物浦）") }));
    const bs = mkShip(bg, "一艘运奴船（罗安达至巴伊亚）");
    labels.push(mark("欧洲", () => P(8, 50)), mark("西非", () => P(-5, 12)), mark("中西非", () => P(18, -12)), mark("加勒比", () => P(-70, 24)),
      mark('Brazil', () => P(-50, -6)), mark("英属北美", () => P(-84, 37)),
      mark("货物运出", () => P(-26, 33), 'axis'), mark("中间航道", () => P(-28, 2), 'axis'), mark("糖、烟草运回", () => P(-50, 47.5), 'axis'));
    const put = (sh, u, m) => { sh.o.position.copy(m.at(u)); face(sh.o, m.at(Math.max(u - 0.01, 0)), m.at(Math.min(u + 0.01, 1))); };
    ups.push(s => {
      for (const sh of ships) {
        const u = frac(s.c / M.RUN + sh.d), k = Math.min(Math.floor(u * 3), 2), w = smooth(0.06, 0.94, u * 3 - k);
        put(sh, w, legs[k].m);
        for (const [pal, m] of Object.entries(sh.cargo)) m.visible = pal === legs[k].l.pal;
      }
      const v = frac(s.c / (M.RUN / 2)); put(bs, smooth(0.05, 0.9, v), south); sc(bs.o, ends(v, 0.06));
      for (const [pal, m] of Object.entries(bs.cargo)) m.visible = pal === 'red';
    });
  }

  // ---------- 3.5 the Dutch Golden Age: the republic, its Baltic trade and the VOC's routes and posts, 1595 → 1700 ----------
  {
    const map = hexMap(root, 'afroeurasia', MAPAT.dutch), P = (lo, la, y = 0.4) => map.P(lo, la, y);
    map.layer(asm('republic', root, { title: "荷兰共和国", sub: `七个省，自${M.DUTCH.munster}年起独立（1568年起反叛）` }), { pal: 'red', name: "荷兰共和国", where: t => t.country === 'Netherlands', lift: 0.6 }).all(1);
    const routes = M.NL_ROUTES.map(r => {
      const g = asm(`rt_${r.key}`, root, { title: r.name, sub: `自${r.y}年起：${r.short}` });
      const m = map.growRoute(g, r.pts, { pal: r.pal, r: 0.06, lift: 0.08, name: r.name });
      const sh = home0(ship(g, { s: 0.55, name: r.key === 'baltic' ? "一艘福禄特船（货船）" : "一艘东印度商船", masts: r.key === 'baltic' ? 1 : 2 }));
      return { r, m, sh };
    });
    const pg = asm('posts', root, { title: "荷兰东印度公司的据点", sub: "从好望角到日本的堡垒和商馆" });
    const pins = M.POSTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'red', name: `${p.name}, ${p.y}: ${p.text}`, s: 1.3 }) }));
    let year = M.NL.y0;
    const OFF = { batavia: [-0.2, 0.55], ambon: [0.9, 0.3], zeelandia: [1.3, 0], dejima: [1.1, -0.3], malacca: [-1.2, -0.1], cape: [1.3, 0.3], colombo: [-1.2, 0.2] };
    labels.push({ ...mark('', () => P(-14, 58, 0.2), 'board'), text: () => yrs(year) }, mark("阿姆斯特丹", () => P(-3, 50.5, 0.8)),
      ...pins.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.4]; return mark(`${p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.6).add(V(dx, 0, dz)) : null); }),
      mark("波罗的海贸易", () => P(24, 60, 0.3), 'axis'), mark("荷兰东印度公司通往亚洲", () => P(62, -32, 0.3), 'axis'));
    ups.push(s => {
      year = M.nlYear(s.c);
      routes.forEach(({ r, m, sh }, j) => {
        const g = M.routeU(r, year); m.set(g);
        const v = frac(s.c / (M.RUN / 3) + 0.21 * j), u = smooth(0.05, 0.95, v);
        sc(sh, g > 0.99 ? ends(v, 0.06) : 0); if (!sh.visible) return;
        sh.position.copy(m.at(u)); face(sh, m.at(Math.max(u - 0.01, 0)), m.at(Math.min(u + 0.01, 1)));
      });
      for (const { p, g } of pins) sc(g, smooth(p.y - 0.5, p.y + 2, year));
      map.flush();
    });
  }

  // ---------- 3.6 Louis XIV's wars, 1648 → 1715: France's gains and the coalitions against it ----------
  {
    const map = hexMap(root, 'europe', MAPAT.louis), P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const fr = map.layer(asm('france', root, { title: 'France', sub: `路易十四，${M.LOUIS.king}–${M.LOUIS.died}年在位` }), { pal: 'red', name: 'France', where: t => t.country === 'France' && !M.gainOf(t) && !M.laterOf(t), lift: 0.35 });
    const gl = map.layer(asm('gains', root, { title: "路易十四的所得", sub: "鲁西永、阿图瓦、里尔、弗朗什-孔泰、斯特拉斯堡" }), { pal: 'red', name: "法国的所得", where: t => !!M.gainOf(t), lift: 0.6 });
    const foes = new Set(M.WARS.flatMap(w => w.foes));
    const co = map.layer(asm('coalition', root, { title: "反法同盟", sub: "荷兰、英格兰、哈布斯堡：均势" }), { pal: 'blue', name: "反法同盟", where: t => foes.has(t.country), lift: 0.35 });
    const sp = map.layer(asm('bourbonspain', root, { title: "波旁王朝的西班牙", sub: `腓力五世，路易十四的孙子，1700年起为王` }), { pal: 'dark', name: "波旁王朝的西班牙", where: t => t.country === 'Spain', lift: 0.35 });
    fr.all(1);
    const sg = asm('strasbourg', root, { title: "斯特拉斯堡", sub: `和平时期被夺取，${M.STRASBOURG.y}年` });
    const spin = map.pin(sg, M.STRASBOURG.lon, M.STRASBOURG.lat, { pal: 'red', name: `斯特拉斯堡，${M.STRASBOURG.y}`, s: 1.5 });
    const vg = asm('vienna', root, { title: "维也纳之围", sub: `${M.VIENNA.day} ${M.VIENNA.y}：奥斯曼人的推进被阻止` });
    const vpin = map.pin(vg, M.VIENNA.lon, M.VIENNA.lat, { pal: 'ink', name: `维也纳，${M.VIENNA.y}`, s: 1.5 });
    let year = M.BAL.y0;
    const gainU = (g, y) => smooth(g.y - 0.3, g.y + 1, y);
    labels.push({ ...mark('', () => P(-6.5, 57.6, 0.2), 'board'), text: () => yrs(year) }, { ...mark('', () => P(-6.5, 56.4, 0.2), 'axis'), text: () => { const w = M.warAt(year); return w ? w.name : "和平"; } },
      mark('France', () => P(2.0, 46.4, 0.7)), mark("荷兰共和国", () => P(5.5, 53.8, 0.6)), mark("英国", () => P(-1.6, 52.2, 0.6)), mark('Spain', () => P(-4, 40, 0.6)),
      mark("哈布斯堡领地", () => P(15.5, 49.5, 0.6)), mark("西属尼德兰", () => P(4.5, 50.2, 0.6).add(V(1.6, 0, 0.5))),
      ...M.GAINS.map(g => mark(`${g.name.split(' and ')[0]} ${g.y}`, () => gainU(g, year) > 0.8 ? P(...(g.key === 'roussillon' ? [2.4, 42.6] : g.key === 'comte' ? [6.2, 47.1] : [g.box[0] + 0.5, g.box[3]]), 0.9).add(V(g.key === 'artois' ? -1.6 : g.key === 'flanders' ? 1.4 : g.key === 'hainaut' ? 1.8 : g.key === 'comte' ? 1.7 : 0, 0, g.key === 'roussillon' ? 0.6 : g.key === 'hainaut' ? 0.3 : -0.3)) : null)),
      mark(`斯特拉斯堡 ${M.STRASBOURG.y}`, () => year >= M.STRASBOURG.y + 0.5 ? P(M.STRASBOURG.lon, M.STRASBOURG.lat, 0.7).add(V(1.6, 0, -0.2)) : null),
      mark(`维也纳 ${M.VIENNA.y}`, () => year >= M.VIENNA.y + 0.5 ? P(M.VIENNA.lon, M.VIENNA.lat, 0.7).add(V(1.3, 0, 0.3)) : null));
    ups.push(s => {
      year = M.balYear(s.c);
      gl.set(t => gainU(M.gainOf(t), year));
      co.set(t => Math.max(0, ...M.WARS.filter(w => w.foes.includes(t.country) && !(t.country === 'Spain' && year > 1699)).map(w => M.warOn(w, year))));
      sp.all(smooth(1700.5, 1701.5, year));
      sc(spin, smooth(M.STRASBOURG.y - 0.3, M.STRASBOURG.y + 1, year)); sc(vpin, smooth(M.VIENNA.y - 0.3, M.VIENNA.y + 1, year));
      map.flush();
    });
  }

  // ---------- 3.7 Versailles: nobles drawn to court, intendants sent out, taxes in, the standing army ----------
  {
    const X = ST.court, PZ = -1.0;
    part(root, box(12, 0.12, 7.4, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.06, 0.6] });
    const vg = asm('palace', root, { title: "凡尔赛宫", sub: `自${M.VERSAILLES.court}年起为宫廷和政府所在地` });
    part(vg, box(3.2, 0.9, 0.8, 0.02), { pal: 'paper', tone: 'mid', name: "凡尔赛宫（中央主楼）", pos: [X, 0.45, PZ], ex: [0, 0, -0.6] });
    for (const d of [-1, 1]) part(vg, box(0.7, 0.8, 2.0, 0.02), { pal: 'paper', tone: 'mid', name: "凡尔赛宫（一翼）", pos: [X + d * 1.95, 0.4, PZ + 0.6], ex: [d * 0.6, 0, 0] });
    part(vg, box(3.3, 0.12, 0.9, 0.02), { pal: 'base', tone: 'mid', name: "宫殿屋顶", pos: [X, 0.96, PZ], ex: [0, 0.5, -0.6] });
    part(vg, box(2.4, 0.04, 1.6, 0.01), { pal: 'base', tone: 'lo', name: "王室庭院", pos: [X, 0.02, PZ + 1.1] });
    const kg = asm('king', root, { title: "国王", sub: `路易十四：${M.LOUIS.personal}–${M.LOUIS.died}年亲政` });
    const king = pawn(kg, { pal: 'red', name: "路易十四", s: 2.6 }); king.position.set(X, 0.04, PZ + 0.85);
    part(kg, new THREE.TorusGeometry(0.1, 0.03, 8, 20).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "路易十四", pos: [X, 1.08, PZ + 0.85] });
    // the nobles' châteaux at the edges; ten nobles walk in to the court and stay, and leave only as the loop ends
    const hg = asm('chateaux', root, { title: "贵族的庄园", sub: "保住了土地和特权，却失去了在本地的权力" });
    const CH = [[-5.2, -1.6], [-5.4, 1.4], [5.2, -1.5], [5.4, 1.6], [0, 3.6]].map(([dx, dz]) => { house(hg, { pal: 'paper', roof: 'dark', name: "一位贵族的城堡", w: 0.7, d: 0.5, h: 0.45 }).position.set(X + dx, 0, dz); return V(X + dx, 0, dz + 0.45); });
    const ng = asm('courtiers', root, { title: "宫廷中的贵族", sub: "在凡尔赛宫争取官阶、年金和国王的宠信" });
    const folk = crowd(ng, M.COURT.nobles, { pal: 'paper', tone: 'mid', name: "宫廷中的贵族", o: [X, 0, 0], r: 7 });
    const seats = Array.from({ length: M.COURT.nobles }, (_, k) => V(X - 1.0 + 0.5 * (k % 5), 0.04, PZ + 1.4 + 0.45 * Math.floor(k / 5)));
    // the provinces: the intendants ride out to them; their taxes come back to the king
    const PV = [[-4.0, 2.6], [-2.2, 3.4], [2.4, 3.4], [4.2, 2.6]].map(([dx, dz]) => V(X + dx, 0, dz));
    const pv = asm('provinces', root, { title: "各省", sub: "通过监察官征税和维持治安" });
    for (const p of PV) part(pv, box(0.9, 0.05, 0.7, 0.01), { pal: 'base', tone: 'lo', name: "一个省（généralité）", pos: [p.x, 0.025, p.z] });
    for (const p of PV) house(pv, { pal: 'paper', roof: 'base', name: "一座省城", w: 0.4, d: 0.32, h: 0.3 }).position.set(p.x - 0.15, 0, p.z - 0.05);
    const ig = asm('intendants', root, { title: "监察官", sub: "王室官员，并非出身贵族，被派去管理各省" });
    const ints = PV.map(() => home0(pawn(ig, { pal: 'blue', name: "一名监察官", s: 1.7 })));
    const tg = asm('taxes', root, { title: "税收", sub: `柯尔贝尔的财政，${M.LOUIS.colbert[0]}–${M.LOUIS.colbert[1]}年` });
    const coins = PV.flatMap(() => [0, 1]).map(() => home0(part(tg, cyl(0.12, 0.05, 18), { pal: 'red', tone: 'hi', name: "税收（人头税 taille）" })));
    const ag = asm('army', root, { title: "常备军", sub: "由王室出资并指挥，而不是由贵族" });
    const troops = [0, 1, 2].map(k => home0(army(ag, { pal: 'red', name: "王家军队", s: 1.5 })));
    const GATE = V(X, 0, PZ + 1.9);
    labels.push(mark("凡尔赛宫", () => V(X, 1.7, PZ - 0.2)), mark("国王", () => V(X + 0.1, 1.5, PZ + 0.95)), mark("宫廷中的贵族", () => V(X + 1.7, 0.9, PZ + 2.2)),
      mark("贵族的庄园", () => V(X - 5.3, 1.1, -1.6)), mark('provinces', () => V(X + 4.4, 0.8, 3.4)), mark('intendants', () => ints[1].position.clone().add(V(0, 0.8, 0))),
      mark("税收流入", () => V(X - 2.9, 0.8, 1.6), 'axis'), mark("军队", () => V(X + 3.6, 1.2, -2.6)));
    ups.push(s => {
      const u = frac(s.c / M.RUN);
      folk.begin();
      seats.forEach((p, k) => {
        const from = CH[k % CH.length], w = smooth(0.04 + 0.025 * k, 0.24 + 0.025 * k, u) * (1 - smooth(0.88, 0.97, u));
        if (w < 0.5) T1.copy(from).lerp(GATE, w * 2); else T1.copy(GATE).lerp(p, (w - 0.5) * 2);
        folk.put(T1.x, 0.04 + 0.03 * Math.abs(Math.sin(TAU * 6 * w)) * (w < 1 ? 1 : 0), T1.z, 1.5);
      });
      folk.end();
      // each intendant rides out and back twice a run; taxes travel in behind him
      ints.forEach((m, k) => { const v = frac(2 * u + k * 0.13), w = Math.sin(Math.PI * smooth(0.05, 0.95, v)); m.position.copy(GATE).lerp(PV[k], w); });
      coins.forEach((m, j) => { const k = j >> 1, v = frac(2 * u + k * 0.13 + 0.5 + 0.12 * (j & 1)), w = smooth(0.05, 0.9, v); m.position.copy(PV[k]).lerp(GATE, w); m.position.y = 0.15 + 0.4 * Math.sin(Math.PI * w); m.rotation.x = TAU * v; sc(m, ends(v, 0.08)); });
      // the army drills on the parade ground behind the palace
      troops.forEach((o, k) => { o.position.set(X + 2.8 + 0.9 * k + 0.4 * Math.sin(TAU * 3 * u), 0, -2.6); o.rotation.y = Math.cos(TAU * 3 * u) > 0 ? 0 : Math.PI; });
    });
  }

  // ---------- 3.8 the east, 1640 → 1795: Prussia, Russia and Austria grow; Poland-Lithuania is partitioned away ----------
  {
    const map = hexMap(root, 'europe', MAPAT.east), P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const hist = map.tiles.map(M.history);
    const owns = k => t => hist[t.i].some(h => h[1] === k);
    const lay = Object.fromEntries(Object.entries(M.POWERS3).map(([k, v]) => [k, map.layer(asm(k, root, { title: v.name, sub: k === 'poland' ? "由选举产生的国王和自由否决权；1772、1793、1795年被瓜分" : k === 'prussia' ? "霍亨索伦家族：勃兰登堡成长为大国" : k === 'russia' ? "彼得一世和叶卡捷琳娜二世：向西到波罗的海，向南到黑海" : "哈布斯堡：从奥斯曼人手中得到匈牙利，从波兰得到加利西亚" }),
      { pal: v.pal, name: v.name, where: owns(k), lift: k === 'poland' ? 0.5 : 0.35 })]));
    const on = (a, y) => a === -Infinity ? 1 : smooth(a, a + 1.5, y);
    const pg = asm('eastpins', root, { title: "彼得的俄国和普鲁士王冠", sub: "圣彼得堡、波尔塔瓦、柯尼斯堡" });
    const pins = M.EAST_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}, ${p.y}`, s: 1.4 }) }));
    let year = M.EAST.y0;
    const shown = (k, y) => M.POWERS3[k] && (k !== 'poland' || y < 1795.5);
    labels.push({ ...mark('', () => P(6, 63, 0.2), 'board'), text: () => yrs(year) },
      mark("普鲁士", () => P(13, 54.6, 0.7)), mark('Russia', () => P(38, 57, 0.7)), mark("奥地利", () => P(15.5, 47.2, 0.7)), mark('Poland-Lithuania', () => shown('poland', year) ? P(24.5, 53.4, 0.9) : null),
      mark("瑞典", () => P(15, 61.5, 0.3)), mark("奥斯曼帝国", () => P(28, 42.4, 0.3)),
      ...pins.map(({ p }) => mark(`${p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.7).add(V(p.key === 'konigsberg' ? -1.4 : 1.4, 0, p.key === 'stpete' ? -0.3 : 0.2)) : null)));
    ups.push(s => {
      year = M.eastYear(s.c);
      for (const [k, L] of Object.entries(lay)) L.set(t => { const h = hist[t.i]; let v = 0; for (let j = 0; j < h.length; j++) if (h[j][1] === k) v += on(h[j][0], year) * (j + 1 < h.length ? 1 - on(h[j + 1][0], year) : 1); return v; });
      for (const { p, g } of pins) sc(g, smooth(p.y - 0.5, p.y + 2, year));
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
