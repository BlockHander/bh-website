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
    const absL = L('absolute', 'abs', 'red', "Các nền quân chủ chuyên chế", "nhà vua cai trị mà không cần sự đồng ý của nghị viện", "Các nền quân chủ chuyên chế");
    const conL = L('constitutional', 'con', 'blue', "Cai trị cùng một nghị viện", "Nghị viện Anh; Đại hội các Tỉnh Hà Lan", "Các nhà nước lập hiến");
    const nobL = L('noblerep', 'noble', 'dark', 'Poland-Lithuania', "một vị vua được bầu, bị Sejm của quý tộc chi phối", 'Poland-Lithuania');
    const PAL = { elite: 'red', region: 'blue', treaty: 'dark' };
    const groups = {
      elite: asm('elites', root, { title: "Quý tộc và các đẳng cấp chống vương quyền", sub: "Richelieu, cuộc Fronde, Catalunya, Hungary" }),
      region: asm('regions', root, { title: "Các vùng và nhóm thiểu số chống vương quyền", sub: "Bohemia, Scotland, Ireland, Bồ Đào Nha, Bretagne" }),
      treaty: asm('westphalia', root, { title: "Hòa ước Westphalia", sub: `${M.WESTPHALIA.y}: Münster và Osnabrück` }),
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
      mark("Đế quốc La Mã Thần thánh", () => look < 0.5 ? P(9.6, 50.2, 0.2) : null), mark("Đế quốc Ottoman", () => P(30, 39.5, 0.2)));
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
    part(root, box(9.6, 0.12, 6.2, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.06, 0.6] });
    const bg = asm('balance', root, { title: "Cán cân quyền lực ở Anh", sub: "ai chiếm thế thượng phong: một sơ đồ, không phải phép đo" });
    part(bg, cyl(0.12, 3.0, 20), { pal: 'paper', tone: 'mid', name: "Trụ của cán cân", pos: [X, 1.5, -0.4] });
    part(bg, cyl(0.6, 0.12, 32), { pal: 'base', tone: 'mid', name: "Chân của cán cân", pos: [X, 0.06, -0.4] });
    const beam = new THREE.Group(); beam.position.copy(PIV); bg.add(beam); home0(beam);
    part(beam, box(2 * ARM + 0.3, 0.14, 0.18, 0.03), { pal: 'dark', tone: 'mid', name: "Thanh đòn" });
    part(beam, cyl(0.09, 0.4, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Trục quay" });
    const strings = [0, 1, 2, 3].map(() => rod(bg, { r: 0.015, pal: 'ink', name: "Chuỗi" }));
    const pan = (g, nm) => { const o = new THREE.Group(); g.add(o); home0(o); part(o, cyl(0.85, 0.08, 32), { pal: 'paper', tone: 'mid', name: nm }); return o; };
    const cg = asm('crownpan', root, { title: "Vương quyền", sub: "các vua nhà Stuart: James I, Charles I, Charles II, James II" });
    const pc = pan(cg, "Đĩa cân của vương quyền");
    const crown = new THREE.Group(); pc.add(crown); home0(crown);
    part(crown, new THREE.TorusGeometry(0.32, 0.07, 10, 32).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Tán cây", pos: [0, 0.12, 0] });
    part(crown, cyl(0.32, 0.22, 32, 0.3), { pal: 'blue', tone: 'mid', name: "Tán cây", pos: [0, 0.22, 0], mat: shadeMat('blue', { opacity: 0.6 }) });
    for (let k = 0; k < 5; k++) part(crown, new THREE.ConeGeometry(0.06, 0.24, 10), { pal: 'blue', tone: 'hi', name: "Tán cây", pos: [0.31 * Math.cos(TAU * k / 5), 0.42, 0.31 * Math.sin(TAU * k / 5)] });
    const og = asm('cromwell', root, { title: "Oliver Cromwell", sub: `Hộ quốc công, ${M.CROWN.cromwell[0]}–${M.CROWN.cromwell[1]}: quân đội cai trị` });
    const crom = pawn(og, { pal: 'dark', name: "Oliver Cromwell, Hộ quốc công", s: 2.4 }); home0(crom);
    const pg = asm('parliament', root, { title: "Quốc hội Anh", sub: "Thượng viện và Hạ viện: giới địa chủ nhỏ và quý tộc" });
    const pp = pan(pg, "Đĩa cân của Nghị viện");
    const hall = house(pp, { pal: 'red', roof: 'paper', name: "Nghị viện (Westminster)", w: 0.9, d: 0.6, h: 0.45 }); hall.position.y = 0.04; home0(hall);
    for (const x of [-0.25, 0.25]) part(pp, cyl(0.06, 0.4, 12), { pal: 'red', tone: 'mid', name: "Nghị viện (Westminster)", pos: [x, 0.95, 0.12] });
    // the years on a strip: a pin per event, red if it moved power toward Parliament, blue toward the crown
    const tl = timeline(root, { at: [X, 0, 2.4], from: 1600, to: 1725, width: 7.0, step: 5, label: 25 });
    const lg = asm('englandline', root, { title: "Anh, 1603–1721", sub: "từ quyền thần thụ đến vương quyền trong Nghị viện" });
    for (const [a, b] of [M.CROWN.personal, M.CROWN.war]) tl.span(a, b, { pal: a === M.CROWN.war[0] ? 'red' : 'blue', name: a === M.CROWN.war[0] ? "Các cuộc nội chiến" : "Thời kì Tự cai trị", row: 1, h: 0.06 });
    M.ENG.forEach((e, i) => { const up = i === 0 || e.tilt >= M.ENG[i - 1].tilt; part(lg, new THREE.SphereGeometry(0.075, 14, 10), { pal: up ? 'red' : 'blue', tone: 'hi', name: `${e.y}: ${e.text}`, pos: [tl.X(e.y).x, 0.16, 2.3] }); });
    const cur = part(lg, box(0.04, 0.5, 0.04, 0.01), { pal: 'ink', tone: 'hi', name: "Năm tháng" }); cur.userData.home = null;
    let year = M.CROWN.y0;
    const ends2 = [V(), V()];
    labels.push(...tl.tickLabels(), { ...mark('', () => V(X - 4.2, 3.9, -1.0), 'board'), text: () => yrs(year) },
      { ...mark('', () => tl.X(year).add(V(0, 0.75, -0.1)), 'axis'), text: () => M.engAt(year).short },
      mark("vương quyền", () => ends2[0].clone().add(V(-0.3, -DROP + 1.0, 0.7))), mark("Quốc hội Anh", () => ends2[1].clone().add(V(0.4, -DROP + 1.6, 0.7))),
      mark("Cromwell", () => year >= M.CROWN.cromwell[0] + 0.5 && year < M.CROWN.cromwell[1] ? ends2[0].clone().add(V(0.9, 0.8, 0)) : null));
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
    part(root, box(12.4, 0.12, 6.6, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.06, 0.4] });
    const CROP = {
      wheat: { geo: new THREE.ConeGeometry(0.05, 0.5, 8).translate(0, 0.25, 0), pal: 'base' },
      turnips: { geo: new THREE.SphereGeometry(0.11, 12, 8).translate(0, 0.1, 0), pal: 'red' },
      barley: { geo: new THREE.ConeGeometry(0.06, 0.36, 8).translate(0, 0.18, 0), pal: 'paper' },
      clover: { geo: cyl(0.13, 0.05, 14).translate(0, 0.03, 0), pal: 'blue' },
    };
    const SPOT = [[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]];   // the fields go round: the rotation reads as a turn
    const fields = SPOT.map(([dx, dz], i) => {
      const g = asm(`field${i}`, root, { title: `Cánh đồng ${i + 1}`, sub: "lúa mì → củ cải → lúa mạch → cỏ ba lá, mỗi năm một loại cây" });
      const c = V(FX + dx, 0, dz + 0.4);
      part(g, box(2.2, 0.06, 2.2, 0.02), { pal: 'base', tone: 'lo', name: `Cánh đồng ${i + 1}`, pos: [c.x, 0.03, c.z] });
      const crops = Object.fromEntries(M.ROTATION.map(r => [r.key, Array.from({ length: 16 }, (_, k) => home0(part(g, CROP[r.key].geo, { pal: CROP[r.key].pal, tone: 'mid', name: `${r.name} (cánh đồng ${i + 1})`, pos: [c.x - 0.75 + 0.5 * (k % 4), 0.06, c.z - 0.75 + 0.5 * Math.floor(k / 4)] })))]));
      return { c, crops };
    });
    // enclosure: hedges round each field
    const hg = asm('hedges', root, { title: "Rào đất", sub: "các dải ruộng mở và đồng cỏ chung được rào thành những cánh đồng tư nhân gọn gàng" });
    for (const [dx, dz] of SPOT) for (const [w, d, ox, oz] of [[2.4, 0.12, 0, -1.2], [2.4, 0.12, 0, 1.2], [0.12, 2.4, -1.2, 0], [0.12, 2.4, 1.2, 0]])
      part(hg, box(w, 0.22, d, 0.03), { pal: 'dark', tone: 'mid', name: "Hàng rào", pos: [FX + dx + ox, 0.11, dz + 0.4 + oz] });
    const sg = asm('livestock', root, { title: "Cừu trên ruộng củ cải", sub: "thức ăn mùa đông: nhiều gia súc hơn, nhiều phân hơn, đất màu mỡ hơn" });
    const sheep = Array.from({ length: 4 }, () => { const o = new THREE.Group(); sg.add(o); part(o, box(0.3, 0.18, 0.18, 0.06), { pal: 'paper', tone: 'mid', name: "Cừu", pos: [0, 0.2, 0] }); part(o, box(0.1, 0.1, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: "Cừu", pos: [0.19, 0.25, 0] }); return home0(o); });
    // putting out: the merchant takes wool to the cottages and brings back their cloth, past the guilds of the town
    const MK = V(X + 4.4, 0, -1.4), CT = [V(X + 1.6, 0, 1.0), V(X + 3.2, 0, 2.6), V(X + 5.0, 0, 1.2)];
    const tg = asm('market', root, { title: "Thị trấn chợ", sub: "thương nhân bán vải; các phường hội tự làm vải trong thành" });
    for (const [dx, dz, w] of [[-0.6, -0.2, 0.7], [0.4, -0.5, 0.9], [0.2, 0.5, 0.6]]) house(tg, { pal: 'paper', roof: 'base', name: "Thị trấn chợ", w, d: 0.6, h: 0.5 }).position.set(MK.x + dx, 0, MK.z + dz);
    const kg = asm('cottages', root, { title: "Những túp lều", sub: "các gia đình nông thôn kéo sợi và dệt tại nhà, lấy tiền công theo sản phẩm" });
    const bolts = CT.map((p, i) => { house(kg, { pal: 'paper', roof: 'base', name: "Lều của người thợ dệt", w: 0.6, d: 0.5, h: 0.4 }).position.copy(p); return home0(part(kg, box(0.3, 0.14, 0.14, 0.03), { pal: 'blue', tone: 'hi', name: "Vải dệt tại nhà", pos: [p.x + 0.45, 0.07, p.z + 0.3] })); });
    const mg = asm('merchant', root, { title: "Thương nhân", sub: "ông sở hữu len và bán vải: hệ thống làm khoán tại nhà" });
    const mer = new THREE.Group(); mg.add(mer); home0(mer);
    pawn(mer, { pal: 'red', name: "Thương nhân", s: 1.6 });
    part(mer, box(0.5, 0.2, 0.32, 0.03), { pal: 'paper', tone: 'mid', name: "Xe của thương nhân", pos: [-0.45, 0.22, 0] });
    for (const z of [-0.18, 0.18]) part(mer, cyl(0.12, 0.04, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Xe của thương nhân", pos: [-0.45, 0.12, z] });
    const wool = [0, 1, 2].map(k => home0(part(mer, new THREE.SphereGeometry(0.09, 12, 8), { pal: 'paper', tone: 'hi', name: "Len thô, của thương nhân", pos: [-0.6 + 0.15 * k, 0.4, 0] })));
    const cloth = [0, 1, 2].map(k => home0(part(mer, box(0.12, 0.08, 0.26, 0.02), { pal: 'blue', tone: 'hi', name: "Vải, được thu về", pos: [-0.6 + 0.15 * k, 0.37, 0] })));
    const PATH = [MK, ...CT, MK].map(p => p.clone().add(V(0, 0, 0.55)));
    let crop0 = 0;
    labels.push(...fields.map((f, i) => ({ ...mark('', () => f.c.clone().add(V(0, 0.75, 0)), 'axis'), text: () => M.cropOf(i, crop0).name })),
      { ...mark('', () => V(FX - 2.6, 1.6, -1.6), 'board'), text: () => `năm thứ ${M.farmYear(crop0) + 1} trong 4` },
      mark("các cánh đồng có rào", () => V(FX, 0.3, 3.3)), mark("thị trấn chợ", () => MK.clone().add(V(0, 1.3, -0.3))), mark('cottages', () => V(X + 5.0, 1.1, 1.2)), mark('merchant', () => mer.position.clone().add(V(0, 0.9, 0))));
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
    map.layer(asm('plantations', root, { title: "Các thuộc địa đồn điền", sub: "đường, thuốc lá, cà phê, bông: do người châu Phi bị bắt làm nô lệ lao động" }), { pal: 'red', name: "Các thuộc địa đồn điền", where: M.PLANTATIONS, lift: 0.3 }).all(1);
    map.layer(asm('powers', root, { title: "Các cường quốc trọng thương", sub: "Anh, Pháp, Tây Ban Nha, Bồ Đào Nha, Hà Lan" }), { pal: 'dark', name: "Các cường quốc trọng thương", where: t => M.POWERS.includes(t.country), lift: 0.3 }).all(1);
    const legs = M.LEGS.map(l => { const g = asm(`leg_${l.key}`, root, { title: l.name.replace(/^the /, 'The '), sub: l.cargo }); return { l, m: map.route(g, l.pts, { pal: l.pal, r: 0.07, lift: 0.1, name: `${l.name}: ${l.cargo}` }), g }; });
    const bg = asm('leg_south', root, { title: "Angola đến Brazil", sub: "dòng chảy đơn lẻ lớn nhất: các tàu Bồ Đào Nha và Brazil" });
    const south = map.route(bg, M.BRAZIL_LEG.pts, { pal: 'red', r: 0.06, lift: 0.1, name: `${M.BRAZIL_LEG.name}: người châu Phi bị bắt làm nô lệ` });
    // two ships round the triangle, half a run apart; a cargo on deck in the leg's colour
    const mkShip = (g, nm) => { const o = ship(g, { s: 0.9, name: nm, masts: 2 }); const cargo = { dark: null, red: null, blue: null }; for (const pal of Object.keys(cargo)) cargo[pal] = part(o, box(0.4, 0.14, 0.2, 0.02), { pal, tone: 'hi', name: nm, pos: [0.05, 0.25, 0] }); home0(o); return { o, cargo }; };
    const shg = asm('slaveships', root, { title: "Tàu nô lệ", sub: "đi ra, đi qua, đi về: một chuyến, ba loại hàng" });
    const ships = [0, 0.5].map(d => ({ d, ...mkShip(shg, "Một tàu nô lệ (Liverpool)") }));
    const bs = mkShip(bg, "Một tàu nô lệ (Luanda đến Bahia)");
    labels.push(mark("Châu Âu", () => P(8, 50)), mark("Tây Phi", () => P(-5, 12)), mark("Tây Trung Phi", () => P(18, -12)), mark("vùng Caribe", () => P(-70, 24)),
      mark('Brazil', () => P(-50, -6)), mark("Bắc Mỹ thuộc Anh", () => P(-84, 37)),
      mark("hàng hóa chở đi", () => P(-26, 33), 'axis'), mark("Chuyến vượt biển kinh hoàng (Middle Passage)", () => P(-28, 2), 'axis'), mark("đường, thuốc lá chở về", () => P(-50, 47.5), 'axis'));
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
    map.layer(asm('republic', root, { title: "Cộng hòa Hà Lan", sub: `bảy tỉnh, độc lập từ ${M.DUTCH.munster} (nổi dậy từ 1568)` }), { pal: 'red', name: "Cộng hòa Hà Lan", where: t => t.country === 'Netherlands', lift: 0.6 }).all(1);
    const routes = M.NL_ROUTES.map(r => {
      const g = asm(`rt_${r.key}`, root, { title: r.name, sub: `từ ${r.y}: ${r.short}` });
      const m = map.growRoute(g, r.pts, { pal: r.pal, r: 0.06, lift: 0.08, name: r.name });
      const sh = home0(ship(g, { s: 0.55, name: r.key === 'baltic' ? "Một tàu fluyt (tàu chở hàng)" : "Một tàu Đông Ấn (East Indiaman)", masts: r.key === 'baltic' ? 1 : 2 }));
      return { r, m, sh };
    });
    const pg = asm('posts', root, { title: "Các thương điếm của VOC", sub: "pháo đài và thương điếm từ mũi Hảo Vọng đến Nhật Bản" });
    const pins = M.POSTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'red', name: `${p.name}, ${p.y}: ${p.text}`, s: 1.3 }) }));
    let year = M.NL.y0;
    const OFF = { batavia: [-0.2, 0.55], ambon: [0.9, 0.3], zeelandia: [1.3, 0], dejima: [1.1, -0.3], malacca: [-1.2, -0.1], cape: [1.3, 0.3], colombo: [-1.2, 0.2] };
    labels.push({ ...mark('', () => P(-14, 58, 0.2), 'board'), text: () => yrs(year) }, mark("Amsterdam", () => P(-3, 50.5, 0.8)),
      ...pins.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.4]; return mark(`${p.name} ${p.y}`, () => year >= p.y + 1 ? P(p.lon, p.lat, 0.6).add(V(dx, 0, dz)) : null); }),
      mark("thương mại Baltic", () => P(24, 60, 0.3), 'axis'), mark("VOC đến châu Á", () => P(62, -32, 0.3), 'axis'));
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
    const fr = map.layer(asm('france', root, { title: 'France', sub: `Louis XIV, trị vì ${M.LOUIS.king}–${M.LOUIS.died}` }), { pal: 'red', name: 'France', where: t => t.country === 'France' && !M.gainOf(t) && !M.laterOf(t), lift: 0.35 });
    const gl = map.layer(asm('gains', root, { title: "Những phần Louis XIV giành được", sub: "Roussillon, Artois, Lille, Franche-Comté, Strasbourg" }), { pal: 'red', name: "Những phần Pháp giành được", where: t => !!M.gainOf(t), lift: 0.6 });
    const foes = new Set(M.WARS.flatMap(w => w.foes));
    const co = map.layer(asm('coalition', root, { title: "Các liên minh chống Pháp", sub: "Hà Lan, Anh, nhà Habsburg: cán cân quyền lực" }), { pal: 'blue', name: "Liên minh chống Pháp", where: t => foes.has(t.country), lift: 0.35 });
    const sp = map.layer(asm('bourbonspain', root, { title: "Tây Ban Nha nhà Bourbon", sub: `Philip V, cháu nội của Louis XIV, lên ngôi vua từ 1700` }), { pal: 'dark', name: "Tây Ban Nha nhà Bourbon", where: t => t.country === 'Spain', lift: 0.35 });
    fr.all(1);
    const sg = asm('strasbourg', root, { title: "Strasbourg", sub: `bị chiếm thời bình, ${M.STRASBOURG.y}` });
    const spin = map.pin(sg, M.STRASBOURG.lon, M.STRASBOURG.lat, { pal: 'red', name: `Strasbourg, ${M.STRASBOURG.y}`, s: 1.5 });
    const vg = asm('vienna', root, { title: "Cuộc bao vây Wien", sub: `${M.VIENNA.day} ${M.VIENNA.y}: bước tiến của người Ottoman bị chặn lại` });
    const vpin = map.pin(vg, M.VIENNA.lon, M.VIENNA.lat, { pal: 'ink', name: `Wien, ${M.VIENNA.y}`, s: 1.5 });
    let year = M.BAL.y0;
    const gainU = (g, y) => smooth(g.y - 0.3, g.y + 1, y);
    labels.push({ ...mark('', () => P(-6.5, 57.6, 0.2), 'board'), text: () => yrs(year) }, { ...mark('', () => P(-6.5, 56.4, 0.2), 'axis'), text: () => { const w = M.warAt(year); return w ? w.name : "hòa bình"; } },
      mark('France', () => P(2.0, 46.4, 0.7)), mark("Cộng hòa Hà Lan", () => P(5.5, 53.8, 0.6)), mark("Anh", () => P(-1.6, 52.2, 0.6)), mark('Spain', () => P(-4, 40, 0.6)),
      mark("Các đất đai Habsburg", () => P(15.5, 49.5, 0.6)), mark("Hạ Lục địa thuộc Tây Ban Nha", () => P(4.5, 50.2, 0.6).add(V(1.6, 0, 0.5))),
      ...M.GAINS.map(g => mark(`${g.name.split(' and ')[0]} ${g.y}`, () => gainU(g, year) > 0.8 ? P(...(g.key === 'roussillon' ? [2.4, 42.6] : g.key === 'comte' ? [6.2, 47.1] : [g.box[0] + 0.5, g.box[3]]), 0.9).add(V(g.key === 'artois' ? -1.6 : g.key === 'flanders' ? 1.4 : g.key === 'hainaut' ? 1.8 : g.key === 'comte' ? 1.7 : 0, 0, g.key === 'roussillon' ? 0.6 : g.key === 'hainaut' ? 0.3 : -0.3)) : null)),
      mark(`Strasbourg ${M.STRASBOURG.y}`, () => year >= M.STRASBOURG.y + 0.5 ? P(M.STRASBOURG.lon, M.STRASBOURG.lat, 0.7).add(V(1.6, 0, -0.2)) : null),
      mark(`Wien ${M.VIENNA.y}`, () => year >= M.VIENNA.y + 0.5 ? P(M.VIENNA.lon, M.VIENNA.lat, 0.7).add(V(1.3, 0, 0.3)) : null));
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
    part(root, box(12, 0.12, 7.4, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.06, 0.6] });
    const vg = asm('palace', root, { title: "Versailles", sub: `triều đình và chính phủ từ ${M.VERSAILLES.court}` });
    part(vg, box(3.2, 0.9, 0.8, 0.02), { pal: 'paper', tone: 'mid', name: "Cung điện Versailles (khối giữa)", pos: [X, 0.45, PZ], ex: [0, 0, -0.6] });
    for (const d of [-1, 1]) part(vg, box(0.7, 0.8, 2.0, 0.02), { pal: 'paper', tone: 'mid', name: "Cung điện Versailles (một cánh)", pos: [X + d * 1.95, 0.4, PZ + 0.6], ex: [d * 0.6, 0, 0] });
    part(vg, box(3.3, 0.12, 0.9, 0.02), { pal: 'base', tone: 'mid', name: "Mái cung điện", pos: [X, 0.96, PZ], ex: [0, 0.5, -0.6] });
    part(vg, box(2.4, 0.04, 1.6, 0.01), { pal: 'base', tone: 'lo', name: "Sân của nhà vua", pos: [X, 0.02, PZ + 1.1] });
    const kg = asm('king', root, { title: "Nhà vua", sub: `Louis XIV: tự mình cầm quyền ${M.LOUIS.personal}–${M.LOUIS.died}` });
    const king = pawn(kg, { pal: 'red', name: "Louis XIV", s: 2.6 }); king.position.set(X, 0.04, PZ + 0.85);
    part(kg, new THREE.TorusGeometry(0.1, 0.03, 8, 20).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Louis XIV", pos: [X, 1.08, PZ + 0.85] });
    // the nobles' châteaux at the edges; ten nobles walk in to the court and stay, and leave only as the loop ends
    const hg = asm('chateaux', root, { title: "Các điền trang của quý tộc", sub: "vẫn giữ đất đai và đặc quyền, nhưng mất quyền lực tại địa phương" });
    const CH = [[-5.2, -1.6], [-5.4, 1.4], [5.2, -1.5], [5.4, 1.6], [0, 3.6]].map(([dx, dz]) => { house(hg, { pal: 'paper', roof: 'dark', name: "Lâu đài của một quý tộc", w: 0.7, d: 0.5, h: 0.45 }).position.set(X + dx, 0, dz); return V(X + dx, 0, dz + 0.45); });
    const ng = asm('courtiers', root, { title: "Quý tộc ở triều đình", sub: "phẩm trật, tiền trợ cấp và sự sủng ái của nhà vua, tại Versailles" });
    const folk = crowd(ng, M.COURT.nobles, { pal: 'paper', tone: 'mid', name: "Quý tộc ở triều đình", o: [X, 0, 0], r: 7 });
    const seats = Array.from({ length: M.COURT.nobles }, (_, k) => V(X - 1.0 + 0.5 * (k % 5), 0.04, PZ + 1.4 + 0.45 * Math.floor(k / 5)));
    // the provinces: the intendants ride out to them; their taxes come back to the king
    const PV = [[-4.0, 2.6], [-2.2, 3.4], [2.4, 3.4], [4.2, 2.6]].map(([dx, dz]) => V(X + dx, 0, dz));
    const pv = asm('provinces', root, { title: "Các tỉnh", sub: "bị đánh thuế và kiểm soát qua các intendant" });
    for (const p of PV) part(pv, box(0.9, 0.05, 0.7, 0.01), { pal: 'base', tone: 'lo', name: "Một tỉnh (généralité)", pos: [p.x, 0.025, p.z] });
    for (const p of PV) house(pv, { pal: 'paper', roof: 'base', name: "Một thị trấn của tỉnh", w: 0.4, d: 0.32, h: 0.3 }).position.set(p.x - 0.15, 0, p.z - 0.05);
    const ig = asm('intendants', root, { title: "Các intendant", sub: "quan chức hoàng gia, không phải quý tộc bẩm sinh, được cử đi cai quản các tỉnh" });
    const ints = PV.map(() => home0(pawn(ig, { pal: 'blue', name: "Một intendant", s: 1.7 })));
    const tg = asm('taxes', root, { title: "Thuế", sub: `Tài chính của Colbert, ${M.LOUIS.colbert[0]}–${M.LOUIS.colbert[1]}` });
    const coins = PV.flatMap(() => [0, 1]).map(() => home0(part(tg, cyl(0.12, 0.05, 18), { pal: 'red', tone: 'hi', name: "Thuế (taille)" })));
    const ag = asm('army', root, { title: "Quân đội thường trực", sub: "do nhà vua trả lương và chỉ huy, không phải quý tộc" });
    const troops = [0, 1, 2].map(k => home0(army(ag, { pal: 'red', name: "Quân đội hoàng gia", s: 1.5 })));
    const GATE = V(X, 0, PZ + 1.9);
    labels.push(mark("Versailles", () => V(X, 1.7, PZ - 0.2)), mark("nhà vua", () => V(X + 0.1, 1.5, PZ + 0.95)), mark("quý tộc ở triều đình", () => V(X + 1.7, 0.9, PZ + 2.2)),
      mark("điền trang của quý tộc", () => V(X - 5.3, 1.1, -1.6)), mark('provinces', () => V(X + 4.4, 0.8, 3.4)), mark('intendants', () => ints[1].position.clone().add(V(0, 0.8, 0))),
      mark("thuế đổ về", () => V(X - 2.9, 0.8, 1.6), 'axis'), mark("quân đội", () => V(X + 3.6, 1.2, -2.6)));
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
    const lay = Object.fromEntries(Object.entries(M.POWERS3).map(([k, v]) => [k, map.layer(asm(k, root, { title: v.name, sub: k === 'poland' ? "một vị vua được bầu và liberum veto; bị chia cắt 1772, 1793, 1795" : k === 'prussia' ? "nhà Hohenzollern: Brandenburg thành một cường quốc" : k === 'russia' ? "Pyotr I và Yekaterina II: về phía tây đến Baltic và Biển Đen" : "nhà Habsburg: Hungary từ tay người Ottoman, Galicia từ Ba Lan" }),
      { pal: v.pal, name: v.name, where: owns(k), lift: k === 'poland' ? 0.5 : 0.35 })]));
    const on = (a, y) => a === -Infinity ? 1 : smooth(a, a + 1.5, y);
    const pg = asm('eastpins', root, { title: "Nước Nga của Pyotr và vương miện Phổ", sub: "Sankt-Peterburg, Poltava, Königsberg" });
    const pins = M.EAST_PINS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}, ${p.y}`, s: 1.4 }) }));
    let year = M.EAST.y0;
    const shown = (k, y) => M.POWERS3[k] && (k !== 'poland' || y < 1795.5);
    labels.push({ ...mark('', () => P(6, 63, 0.2), 'board'), text: () => yrs(year) },
      mark("Phổ", () => P(13, 54.6, 0.7)), mark('Russia', () => P(38, 57, 0.7)), mark("Áo", () => P(15.5, 47.2, 0.7)), mark('Poland-Lithuania', () => shown('poland', year) ? P(24.5, 53.4, 0.9) : null),
      mark("Thụy Điển", () => P(15, 61.5, 0.3)), mark("Đế quốc Ottoman", () => P(28, 42.4, 0.3)),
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
