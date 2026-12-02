// The figure for Medieval Europe and Japan: one scene per idea along +x, the camera flying between them.
// Colour code. Europe (cover, 11.1): red Charlemagne's empire spreading from Aachen; after Verdun, red West Francia,
// gray Middle Francia, blue East Francia. Europe (11.5): red the Black Death spreading; blue England, where Magna Carta was
// sealed. The feudal pyramid (11.2, 11.7): red the fiefs granted down, blue the service owed back up. The manor (11.3): red
// the Church and the tithe it was owed, blue the crops. The Crusade (11.4): red the crusaders' road and the states they
// founded. Japan (11.6): red Japan, blue Korea, and red Buddhism's crossing. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, homeless, smooth, block, wall, TAU } from '../ancient.js';
import * as M from './model.js';

export const ST = { eu: 0, feudal: 46, manor: 84, cru: 126, japan: 172 };
const MAP = { eu: { key: 'europe', w: 26, crop: [-11, 42, 35, 62] }, cru: { key: 'islam', w: 28, crop: [-10, 48, 25, 52] }, japan: { key: 'asia', w: 18, crop: [123, 147, 29, 46] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);
const cap = s => s[0].toUpperCase() + s.slice(1);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "Đất liền" });
  let now = 0, look = {};

  // ---------- cover, 11.1, 11.5: Europe — Charlemagne's empire and its split; then Magna Carta and the Black Death ----------
  {
    const map = mapOf('eu', asm('euland', root, { title: "Châu Âu", sub: "từ Ireland đến các đồng bằng nước Nga" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const eg = asm('empire', root, { title: "Đế quốc của Charlemagne", sub: `vua của người Frank từ năm ${M.CHARLES.king}, hoàng đế từ năm ${M.CHARLES.crowned}` });
    const thirds = M.VERDUN.map(([n, who, pal], i) => map.layer(eg, { pal, name: i === 0 ? "Đế quốc Frank" : n, where: t => M.inEmpire(t) && (i === 0 || M.third(t) === i) }));
    const vg = asm('verdun', root, { title: `Hiệp ước Verdun, ${M.CHARLES.verdun}`, sub: "đế quốc bị chia cho ba người cháu nội của Charlemagne" });
    const aachen = map.pin(vg, ...M.PL.aachen, { pal: 'ink', name: "Aachen, kinh đô của Charlemagne", s: 1.3 });
    map.pin(vg, ...M.PL.rome, { pal: 'ink', name: "Roma, nơi Charlemagne được trao vương miện", s: 1.3 });
    const pg = asm('plague', root, { title: "Cái Chết Đen", sub: `1347–1351: nó giết chết có lẽ từ một phần ba đến một nửa dân số châu Âu` });
    const plague = map.layer(pg, { pal: 'red', name: "Nơi dịch bệnh lan đến", where: t => t.lon < 42 });
    const arr = map.tiles.map(t => M.arrival(t));
    const mg = asm('magna', root, { title: `Magna Carta, ${M.MAGNA}`, sub: "Các nam tước Anh buộc Vua John chấp nhận những giới hạn đối với quyền lực của ông" });
    const eng = map.layer(mg, { pal: 'blue', name: "Anh", where: t => t.country === 'United Kingdom' && t.lat < 55.8 && t.lon > -5.3, grow: 0, lift: 0.25 });
    map.pin(mg, ...M.PL.runnymede, { pal: 'ink', name: "Runnymede", s: 1.2 });
    labels.push(mark("Aachen", () => P(...M.PL.aachen).add(V(0.9, 0, -0.2))), mark("Roma", () => P(...M.PL.rome).add(V(0.6, 0, 0.3))),
      ...M.VERDUN.map(([n], i) => mark(n, () => (look.plague || 0) < 0.5 && M.split(now) > 0.5 ? P(...[[0.5, 45.5], [8.2, 46.6], [12, 51.5]][i], 0.9) : null, 'tick')),
      mark("Messina", () => (look.plague || 0) > 0.5 ? P(...M.PL.messina).add(V(0.9, 0, 0.3)) : null, 'tick'), mark("Anh", () => (look.plague || 0) > 0.5 ? P(-1.5, 53.2, 0.8) : null, 'tick'));
    ups.push((s, lk) => {
      const pl = lk.plague || 0, a = 1 - pl, sp = M.split(s.c);
      thirds[0].set(t => a * M.empOn(t, s.c) * (M.third(t) === 0 ? 1 : 1 - sp));
      for (let i = 1; i < 3; i++) thirds[i].set(t => a * M.empOn(t, s.c) * sp);
      plague.set(t => pl * M.plagueOn(arr[t.i], s.c));
      eng.all(pl);
      sc(aachen, a);
      map.flush();
    });
  }

  // ---------- 11.2, 11.7 the feudal pyramid: fiefs down, service up (Europe, then Japan) ----------
  {
    const X = ST.feudal, H = 1.0, n = M.RANKS.length;
    const side = i => 7.6 - 1.8 * i;                  // the bottom tier (peasants) widest
    const lvl = i => n - 1 - i;                        // RANKS[0] (the top) sits on the highest tier
    M.RANKS.forEach((R, r) => {
      const i = lvl(r), g = asm(R.key, root, { title: cap(R.eu), sub: R.euWhat });
      part(g, box(side(i), H, side(i) * 0.45, 0.04), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: cap(R.eu), pos: [X, i * H + H / 2, 0] });
      const k = [10, 6, 3, 1][i];
      for (let j = 0; j < k; j++) pawn(g, { pal: 'paper', name: cap(R.eu), s: 2.2 }).position.set(X - side(i) / 2 + side(i) * (j + 0.5) / k, (i + 1) * H, side(i) * 0.225 - 0.2);   // along the tier's front edge, clear of the tier above
    });
    const fg = asm('fiefs', root, { title: "Thái ấp", sub: "đất ban cho một chư hầu để đổi lấy lòng trung thành và sự phục vụ" });
    const sg = asm('service', root, { title: "Nghĩa vụ phục vụ", sub: "binh lính, lòng trung thành, công việc và hoa màu phải trả ngược lên" });
    const fiefs = [0, 1, 2].map(() => [0, 1].map(() => mover(fg, box(0.5, 0.12, 0.36, 0.02), { pal: 'red', tone: 'mid', name: "Một thái ấp" })));
    const tokens = [0, 1, 2].map(() => [0, 1].map(() => mover(sg, new THREE.SphereGeometry(0.15, 16, 12), { pal: 'blue', tone: 'hi', name: "Nghĩa vụ phải trả" })));
    labels.push(...M.RANKS.map((R, r) => ({ ...mark('', () => V(X - side(lvl(r)) / 2 - 1.8, lvl(r) * H + H / 2, 0), 'tick'), text: () => (look.jp || 0) > 0.5 ? R.jp : R.eu })),
      { ...mark('', () => V(X, n * H + 2.4, 0), 'board'), text: () => `${(look.jp || 0) > 0.5 ? "Nhật Bản phong kiến" : "châu Âu phong kiến"}<br><small>${M.feudStep(now)}</small>` });
    ups.push((s, lk) => {
      const d = M.landDown(s.c), u = M.serviceUp(s.c);
      for (let i = 0; i < 3; i++) {   // from tier n-1-i (giver) down to the tier below
        const top = n - 1 - i, y0 = top * H + 0.1, y1 = (top - 1) * H + H + 0.1;
        fiefs[i].forEach((f, j) => { const x = X + (j ? 1 : -1) * (side(top) / 4 + 0.3 * (1 - d)) + (j ? 1 : -1) * d * (side(top - 1) - side(top)) / 4;
          f.position.set(x, y0 + (y1 - y0) * d, side(top - 1) * 0.12); sc(f, d > 0.02 && u < 0.98 ? 1 : 0); });
        tokens[i].forEach((t, j) => { t.position.set(X + (j ? 1 : -1) * side(top - 1) / 3.2, y1 + 0.35 + (y0 - y1 + 0.3) * u, -0.4); sc(t, u > 0.02 && u < 0.99 ? 1 : 0); });
      }
    });
  }

  // ---------- 11.3 the manor: three fields turning, the lord's house, the village, the church and the mill ----------
  {
    const X = ST.manor;
    part(root, box(18, 0.2, 10, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.1, 0] });
    const cg = asm('crops', root, { title: "Ba cánh đồng", sub: "một ruộng gieo vào mùa thu, một ruộng vào mùa xuân, một ruộng nghỉ; chúng luân phiên mỗi năm" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const fields = [0, 1, 2].map(f => { const out = [];
      for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) out.push(mover(cg, stalk, { pal: 'blue', tone: 'lo', name: "Cây trồng", pos: [X - 7.6 + f * 2.6 + i * 0.36, 0, -3.8 + j * 0.42] }));
      part(cg, box(2.3, 0.04, 3.5, 0.01), { pal: 'base', tone: 'faint', name: "Điện trường", pos: [X - 6.7 + f * 2.6, 0.02, -2.3] });
      return out; });
    const lg = asm('lordhouse', root, { title: "Dinh thự của lãnh địa", sub: "nhà của lãnh chúa, thường có công sự kiên cố" });
    block(lg, { w: 2.0, d: 1.4, h: 1.0, pal: 'paper', name: "Dinh thự", pos: [X + 4.8, 0, -2.4] });
    wall(lg, [X + 3.4, -3.6], [X + 6.2, -3.6]); wall(lg, [X + 3.4, -1.2], [X + 6.2, -1.2]); wall(lg, [X + 3.4, -3.6], [X + 3.4, -1.2]); wall(lg, [X + 6.2, -3.6], [X + 6.2, -1.2]);
    const vg = asm('village', root, { title: "Ngôi làng", sub: "những túp lều của nông nô" });
    for (let i = 0; i < 7; i++) block(vg, { w: 0.6, d: 0.5, h: 0.4, pal: 'paper', name: "Túp lều", pos: [X - 6.4 + i * 1.05, 0, 2.0 + (i % 2) * 0.8] });
    const chg = asm('church', root, { title: "Nhà thờ giáo xứ", sub: "trung tâm của đời sống làng xã; được nhận một phần mười vụ thu hoạch, tức thuế thập phân" });
    block(chg, { w: 1.6, d: 0.9, h: 0.8, pal: 'red', name: "Nhà thờ", pos: [X + 1.4, 0, 2.4] });
    part(chg, box(0.5, 1.8, 0.5, 0.02), { pal: 'red', tone: 'mid', name: "Tháp nhà thờ", pos: [X + 0.4, 0.9, 2.4] });
    part(chg, new THREE.ConeGeometry(0.4, 0.7, 4), { pal: 'red', tone: 'mid', name: "Chóp tháp", pos: [X + 0.4, 2.15, 2.4], rot: [0, Math.PI / 4, 0] });
    const sheaf = mover(chg, cyl(0.18, 0.4, 12), { pal: 'blue', tone: 'mid', name: "Thuế thập phân: một phần mười vụ thu hoạch" });
    const mg = asm('mill', root, { title: "Nhà máy", sub: "của lãnh chúa; nông nô phải trả tiền để xay ngũ cốc của mình" });
    part(mg, cyl(0.45, 1.4, 20, 0.35), { pal: 'paper', tone: 'mid', name: "Nhà máy", pos: [X + 5.2, 0.7, 2.6] });
    const sails = new THREE.Group(); sails.position.set(X + 5.2, 1.3, 3.1); mg.add(sails);
    for (let k = 0; k < 4; k++) { const b = part(sails, box(0.14, 1.1, 0.02, 0.005), { pal: 'base', tone: 'mid', name: "Cánh quạt cối xay", pos: [0, 0.55, 0] }); const piv = new THREE.Group(); piv.rotation.z = k * Math.PI / 2; sails.add(piv); piv.add(b); }
    const sg = asm('serfs', root, { title: "Nông nô", sub: "bị ràng buộc vào lãnh địa: họ làm việc trên đất của lãnh chúa cũng như đất của mình" });
    const serfs = Array.from({ length: 5 }, () => homeless(pawn(sg, { pal: 'paper', name: "Nông nô", s: 2.2 })));
    labels.push(mark('fields', () => V(X - 4.1, 0.6, -4.6)), mark("dinh thự", () => V(X + 4.8, 1.6, -3.0)), mark('church', () => V(X + 1.4, 2.9, 2.4)), mark('mill', () => V(X + 5.2, 2.6, 2.6)), mark('village', () => V(X - 3.4, 1.0, 3.4)),
      ...[0, 1, 2].map(f => ({ ...mark('', () => V(X - 6.7 + f * 2.6, 0.2, -0.1), 'tick'), text: () => ["vụ thu", "vụ xuân", 'fallow'][M.fieldRole(f, M.manorYear(now))] })),
      { ...mark('', () => V(X, 4.4, 0), 'board'), text: () => `năm ${M.manorYear(now) + 1} của chế độ luân canh ba khu` });
    ups.push(s => {
      const y = M.manorYear(s.c), g = M.growth(s.c), su = M.seasonU(s.c);
      fields.forEach((st, f) => { const role = M.fieldRole(f, y), h = role === 2 ? 0 : g * (role === 0 ? 0.8 : 0.55); for (const m of st) { m.scale.set(1, Math.max(h, 1e-3), 1); m.visible = h > 0.02; } });
      const tu = smooth(0.8, 0.95, su); sheaf.position.set(X - 4 + (X + 1.4 - (X - 4)) * tu, 0.2 + Math.sin(Math.PI * tu) * 1.2, -1 + 3.4 * tu); sc(sheaf, tu > 0.01 && tu < 0.99 ? 1 : 0);
      sails.rotation.z = -TAU * 6 * M.manorU(s.c);
      const work = Math.sin(Math.PI * smooth(0.0, 0.9, su));
      serfs.forEach((p, i) => p.position.set(X - 4.6 + i * 0.5 - work * 1.6, 0, 1.2 - work * (2.4 + (i % 3) * 0.7)));
    });
  }

  // ---------- 11.4 the First Crusade: Clermont to Jerusalem ----------
  {
    const map = mapOf('cru', asm('cruland', root, { title: "Châu Âu và Tây Nam Á", sub: "từ nước Pháp đến Đất Thánh" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const rg = asm('crusade', root, { title: "Cuộc Thập tự chinh thứ nhất", sub: `do Giáo hoàng Urban II kêu gọi năm ${M.CRUSADE.called}; chiếm Jerusalem năm ${M.CRUSADE.jerusalem}` });
    const road = map.growRoute(rg, M.CRUSADE.route, { pal: 'red', r: 0.08, lift: 0.2, name: "Con đường của các thập tự quân", n: 160 });
    const host = [0, 1, 2].map(() => homeless(pawn(rg, { pal: 'red', name: "Các thập tự quân", s: 2.4 })));
    const sg = asm('states', root, { title: "Các quốc gia thập tự quân", sub: "những vương quốc mà các thập tự quân lập nên dọc bờ biển; Jerusalem lại bị mất vào năm 1187" });
    const states = map.layer(sg, { pal: 'red', name: "Các quốc gia thập tự quân", where: t => t.lon > 33.8 && t.lon < 38.5 && t.lat > 31 && t.lat < 37.6 && t.country !== 'Iraq', lift: 0.16 });
    const bg = asm('byzantium', root, { title: "Đế quốc Byzantine", sub: "hoàng đế của đế quốc này đã xin giáo hoàng giúp đỡ chống lại người Thổ Seljuk" });
    const byz = map.layer(bg, { pal: 'blue', name: "Đế quốc Byzantine", where: t => ["Hy Lạp", "Bulgaria", "Macedonia"].includes(t.country) || (t.country === 'Turkey' && (t.lon < 31 || t.lat > 40.5)), grow: 0 });
    const cg = asm('crucities', root, { title: "Các hàng", sub: "Clermont, Constantinople, Antioch, Jerusalem" });
    for (const k of ['clermont', 'constantinople', 'antioch', 'jerusalem']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: cap(k), s: 1.3 });
    labels.push(mark("Clermont", () => P(...M.PL.clermont).add(V(-1.1, 0, 0))), mark("Constantinople", () => P(...M.PL.constantinople).add(V(0, 0, -0.6))),
      mark("Antioch", () => P(...M.PL.antioch).add(V(1.0, 0, 0))), mark("Jerusalem", () => P(...M.PL.jerusalem).add(V(1.2, 0, 0.2))), mark("Người Thổ Seljuk", () => P(36, 39), 'tick'));
    ups.push(s => {
      const u = M.crusAlong(s.c); road.set(u); byz.all(1);
      host.forEach((h, k) => { const v = Math.max(u - k * 0.015, 0); sc(h, v > 0.01 && u < 0.995 ? 1 : 0); if (h.visible) h.position.copy(road.at(v)); });
      states.all(smooth(0.82, 0.86, M.crusU(s.c)) * (1 - smooth(0.93, 0.99, M.crusU(s.c))));
      map.flush();
    });
  }

  // ---------- 11.6 Japan: islands beside Korea and China; Buddhism crosses; the capitals move ----------
  {
    const map = mapOf('japan', asm('jpland', root, { title: "Nhật Bản và các nước láng giềng", sub: "bốn hòn đảo chính, phần lớn là núi, ngoài khơi Triều Tiên" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('japan', root, { title: 'Japan', sub: "khoảng ba phần tư là núi; người dân canh tác trên những đồng bằng hẹp và vùng ven biển" });
    map.layer(jg, { pal: 'red', name: 'Japan', where: t => t.country === 'Japan', grow: 0, lift: 0.08 }).all(1);
    const kg = asm('korea', root, { title: "Triều Tiên", sub: "chiếc cầu qua đó chữ viết của Trung Quốc, Phật giáo và các tư tưởng về chính quyền đến với Nhật Bản" });
    map.layer(kg, { pal: 'blue', name: "Triều Tiên", where: t => ["Hàn Quốc", "Triều Tiên"].includes(t.country), grow: 0 }).all(1);
    const bg = asm('buddhism', root, { title: "Phật giáo đến", sub: "từ vương quốc Paekche của Triều Tiên vào giữa những năm 500" });
    const cross = map.growRoute(bg, [M.PL.paekche, [129, 34.6], [131.5, 34], [134, 34.5], M.PL.nara], { pal: 'red', r: 0.07, lift: 0.4, arc: 0.06, name: "Con đường của Phật giáo sang Nhật Bản", n: 80 });
    const cg = asm('capitals', root, { title: "Các kinh đô", sub: "Nara (từ 710), Heian-kyo, nay là Kyoto (từ 794), và Kamakura của các shogun (từ 1185)" });
    const pins = { nara: map.pin(cg, ...M.PL.nara, { pal: 'ink', name: "Nara", s: 1.2 }), kyoto: map.pin(cg, ...M.PL.kyoto, { pal: 'ink', name: "Heian-kyo (Kyoto)", s: 1.2 }), kamakura: map.pin(cg, ...M.PL.kamakura, { pal: 'ink', name: "Kamakura", s: 1.2 }) };
    const ring = mover(cg, new THREE.TorusGeometry(0.42, 0.06, 10, 36), { pal: 'red', tone: 'hi', name: "Kinh đô ngày nay", rot: [Math.PI / 2, 0, 0] });
    labels.push(mark("Triều Tiên", () => P(127.5, 38.6)), mark('China', () => P(124.5, 41.5)), mark("Nara", () => P(...M.PL.nara).add(V(0.2, 0, 0.6)), 'tick'), mark("Kyoto", () => P(...M.PL.kyoto).add(V(-0.8, 0, -0.4)), 'tick'),
      mark("Kamakura", () => P(...M.PL.kamakura).add(V(0.9, 0, 0.3)), 'tick'), mark("Biển Nhật Bản", () => P(134, 40), 'tick'), mark("Thái Bình Dương", () => P(142, 32), 'tick'));
    ups.push(s => {
      cross.set(M.crossing(s.c));
      ring.position.copy(P(...M.PL[M.capital(s.c)], 0.05));
      for (const k in pins) pins[k].scale.setScalar(k === M.capital(s.c) ? 1.25 : 1);
      map.flush();
    });
  }

  return { labels, update: (s, lk) => { now = s.c; look = lk; for (const f of ups) f(s, lk); } };
}
