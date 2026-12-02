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
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "陸地" });
  let now = 0, look = {};

  // ---------- cover, 11.1, 11.5: Europe — Charlemagne's empire and its split; then Magna Carta and the Black Death ----------
  {
    const map = mapOf('eu', asm('euland', root, { title: "歐洲", sub: "從愛爾蘭到俄羅斯平原" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const eg = asm('empire', root, { title: "查理曼的帝國", sub: `從 ${M.CHARLES.king} 起為法蘭克國王,從 ${M.CHARLES.crowned} 起為皇帝` });
    const thirds = M.VERDUN.map(([n, who, pal], i) => map.layer(eg, { pal, name: i === 0 ? "法蘭克帝國" : n, where: t => M.inEmpire(t) && (i === 0 || M.third(t) === i) }));
    const vg = asm('verdun', root, { title: `凡爾登條約,${M.CHARLES.verdun}`, sub: "帝國被分給查理曼的三個孫子" });
    const aachen = map.pin(vg, ...M.PL.aachen, { pal: 'ink', name: "亞琛,查理曼的首都", s: 1.3 });
    map.pin(vg, ...M.PL.rome, { pal: 'ink', name: "羅馬,查理曼加冕的地方", s: 1.3 });
    const pg = asm('plague', root, { title: "黑死病", sub: `1347–1351:它奪走了大約三分之一到一半歐洲人的性命` });
    const plague = map.layer(pg, { pal: 'red', name: "瘟疫所到之處", where: t => t.lon < 42 });
    const arr = map.tiles.map(t => M.arrival(t));
    const mg = asm('magna', root, { title: `大憲章,${M.MAGNA}`, sub: "英格蘭的貴族迫使約翰王接受對他權力的限制" });
    const eng = map.layer(mg, { pal: 'blue', name: "英國", where: t => t.country === 'United Kingdom' && t.lat < 55.8 && t.lon > -5.3, grow: 0, lift: 0.25 });
    map.pin(mg, ...M.PL.runnymede, { pal: 'ink', name: "蘭尼米德", s: 1.2 });
    labels.push(mark("亞琛", () => P(...M.PL.aachen).add(V(0.9, 0, -0.2))), mark("羅馬", () => P(...M.PL.rome).add(V(0.6, 0, 0.3))),
      ...M.VERDUN.map(([n], i) => mark(n, () => (look.plague || 0) < 0.5 && M.split(now) > 0.5 ? P(...[[0.5, 45.5], [8.2, 46.6], [12, 51.5]][i], 0.9) : null, 'tick')),
      mark("墨西拿", () => (look.plague || 0) > 0.5 ? P(...M.PL.messina).add(V(0.9, 0, 0.3)) : null, 'tick'), mark("英國", () => (look.plague || 0) > 0.5 ? P(-1.5, 53.2, 0.8) : null, 'tick'));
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
    const fg = asm('fiefs', root, { title: "封地", sub: "授予封臣的土地,以換取忠誠和服務" });
    const sg = asm('service', root, { title: "服務", sub: "士兵、忠誠、勞役和農作物,向上回報" });
    const fiefs = [0, 1, 2].map(() => [0, 1].map(() => mover(fg, box(0.5, 0.12, 0.36, 0.02), { pal: 'red', tone: 'mid', name: "一塊封地" })));
    const tokens = [0, 1, 2].map(() => [0, 1].map(() => mover(sg, new THREE.SphereGeometry(0.15, 16, 12), { pal: 'blue', tone: 'hi', name: "應盡的服務" })));
    labels.push(...M.RANKS.map((R, r) => ({ ...mark('', () => V(X - side(lvl(r)) / 2 - 1.8, lvl(r) * H + H / 2, 0), 'tick'), text: () => (look.jp || 0) > 0.5 ? R.jp : R.eu })),
      { ...mark('', () => V(X, n * H + 2.4, 0), 'board'), text: () => `${(look.jp || 0) > 0.5 ? "封建日本" : "封建歐洲"}<br><small>${M.feudStep(now)}</small>` });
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
    part(root, box(18, 0.2, 10, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, -0.1, 0] });
    const cg = asm('crops', root, { title: "三塊田", sub: "一塊秋天播種,一塊春天播種,一塊休耕;每年輪流" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const fields = [0, 1, 2].map(f => { const out = [];
      for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) out.push(mover(cg, stalk, { pal: 'blue', tone: 'lo', name: "作物", pos: [X - 7.6 + f * 2.6 + i * 0.36, 0, -3.8 + j * 0.42] }));
      part(cg, box(2.3, 0.04, 3.5, 0.01), { pal: 'base', tone: 'faint', name: "電場", pos: [X - 6.7 + f * 2.6, 0.02, -2.3] });
      return out; });
    const lg = asm('lordhouse', root, { title: "莊園宅邸", sub: "領主的家,通常設有防禦工事" });
    block(lg, { w: 2.0, d: 1.4, h: 1.0, pal: 'paper', name: "莊園宅邸", pos: [X + 4.8, 0, -2.4] });
    wall(lg, [X + 3.4, -3.6], [X + 6.2, -3.6]); wall(lg, [X + 3.4, -1.2], [X + 6.2, -1.2]); wall(lg, [X + 3.4, -3.6], [X + 3.4, -1.2]); wall(lg, [X + 6.2, -3.6], [X + 6.2, -1.2]);
    const vg = asm('village', root, { title: "村莊", sub: "農奴的小屋" });
    for (let i = 0; i < 7; i++) block(vg, { w: 0.6, d: 0.5, h: 0.4, pal: 'paper', name: "小屋", pos: [X - 6.4 + i * 1.05, 0, 2.0 + (i % 2) * 0.8] });
    const chg = asm('church', root, { title: "教區教堂", sub: "村莊生活的中心;要繳收成的十分之一,也就是什一稅" });
    block(chg, { w: 1.6, d: 0.9, h: 0.8, pal: 'red', name: "教堂", pos: [X + 1.4, 0, 2.4] });
    part(chg, box(0.5, 1.8, 0.5, 0.02), { pal: 'red', tone: 'mid', name: "教堂塔樓", pos: [X + 0.4, 0.9, 2.4] });
    part(chg, new THREE.ConeGeometry(0.4, 0.7, 4), { pal: 'red', tone: 'mid', name: "尖塔", pos: [X + 0.4, 2.15, 2.4], rot: [0, Math.PI / 4, 0] });
    const sheaf = mover(chg, cyl(0.18, 0.4, 12), { pal: 'blue', tone: 'mid', name: "什一稅:收成的十分之一" });
    const mg = asm('mill', root, { title: "工廠", sub: "領主的;農奴要付費才能磨自己的穀物" });
    part(mg, cyl(0.45, 1.4, 20, 0.35), { pal: 'paper', tone: 'mid', name: "工廠", pos: [X + 5.2, 0.7, 2.6] });
    const sails = new THREE.Group(); sails.position.set(X + 5.2, 1.3, 3.1); mg.add(sails);
    for (let k = 0; k < 4; k++) { const b = part(sails, box(0.14, 1.1, 0.02, 0.005), { pal: 'base', tone: 'mid', name: "磨坊的風車葉片", pos: [0, 0.55, 0] }); const piv = new THREE.Group(); piv.rotation.z = k * Math.PI / 2; sails.add(piv); piv.add(b); }
    const sg = asm('serfs', root, { title: "農奴", sub: "被綁在莊園上:他們為領主耕田,也耕自己的田" });
    const serfs = Array.from({ length: 5 }, () => homeless(pawn(sg, { pal: 'paper', name: "農奴", s: 2.2 })));
    labels.push(mark('fields', () => V(X - 4.1, 0.6, -4.6)), mark("莊園宅邸", () => V(X + 4.8, 1.6, -3.0)), mark('church', () => V(X + 1.4, 2.9, 2.4)), mark('mill', () => V(X + 5.2, 2.6, 2.6)), mark('village', () => V(X - 3.4, 1.0, 3.4)),
      ...[0, 1, 2].map(f => ({ ...mark('', () => V(X - 6.7 + f * 2.6, 0.2, -0.1), 'tick'), text: () => ["秋季作物", "春季作物", 'fallow'][M.fieldRole(f, M.manorYear(now))] })),
      { ...mark('', () => V(X, 4.4, 0), 'board'), text: () => `三圃輪作的第${M.manorYear(now) + 1}年` });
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
    const map = mapOf('cru', asm('cruland', root, { title: "歐洲和西南亞", sub: "從法國到聖地" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const rg = asm('crusade', root, { title: "第一次十字軍東征", sub: `${M.CRUSADE.called} 由教宗烏爾班二世號召;${M.CRUSADE.jerusalem} 攻下耶路撒冷` });
    const road = map.growRoute(rg, M.CRUSADE.route, { pal: 'red', r: 0.08, lift: 0.2, name: "十字軍的路線", n: 160 });
    const host = [0, 1, 2].map(() => homeless(pawn(rg, { pal: 'red', name: "十字軍", s: 2.4 })));
    const sg = asm('states', root, { title: "十字軍國家", sub: "十字軍在海岸沿線建立的王國;耶路撒冷在 1187 年再度失守" });
    const states = map.layer(sg, { pal: 'red', name: "十字軍國家", where: t => t.lon > 33.8 && t.lon < 38.5 && t.lat > 31 && t.lat < 37.6 && t.country !== 'Iraq', lift: 0.16 });
    const bg = asm('byzantium', root, { title: "拜占庭帝國", sub: "它的皇帝曾向教宗求援,對抗塞爾柱突厥人" });
    const byz = map.layer(bg, { pal: 'blue', name: "拜占庭帝國", where: t => ["希臘", "保加利亞", "馬其頓"].includes(t.country) || (t.country === 'Turkey' && (t.lon < 31 || t.lat > 40.5)), grow: 0 });
    const cg = asm('crucities', root, { title: "各個位", sub: "克萊蒙、君士坦丁堡、安提阿、耶路撒冷" });
    for (const k of ['clermont', 'constantinople', 'antioch', 'jerusalem']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: cap(k), s: 1.3 });
    labels.push(mark("克萊蒙", () => P(...M.PL.clermont).add(V(-1.1, 0, 0))), mark("君士坦丁堡", () => P(...M.PL.constantinople).add(V(0, 0, -0.6))),
      mark("安條克", () => P(...M.PL.antioch).add(V(1.0, 0, 0))), mark("耶路撒冷", () => P(...M.PL.jerusalem).add(V(1.2, 0, 0.2))), mark("塞爾柱突厥人", () => P(36, 39), 'tick'));
    ups.push(s => {
      const u = M.crusAlong(s.c); road.set(u); byz.all(1);
      host.forEach((h, k) => { const v = Math.max(u - k * 0.015, 0); sc(h, v > 0.01 && u < 0.995 ? 1 : 0); if (h.visible) h.position.copy(road.at(v)); });
      states.all(smooth(0.82, 0.86, M.crusU(s.c)) * (1 - smooth(0.93, 0.99, M.crusU(s.c))));
      map.flush();
    });
  }

  // ---------- 11.6 Japan: islands beside Korea and China; Buddhism crosses; the capitals move ----------
  {
    const map = mapOf('japan', asm('jpland', root, { title: "日本與它的鄰近地區", sub: "四座主要島嶼,大多是山地,位於朝鮮沿海外" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('japan', root, { title: 'Japan', sub: "約四分之三是山地;人們在狹窄的平原和海岸耕種" });
    map.layer(jg, { pal: 'red', name: 'Japan', where: t => t.country === 'Japan', grow: 0, lift: 0.08 }).all(1);
    const kg = asm('korea', root, { title: "韓戰", sub: "漢字、佛教和治國思想傳入日本所經的橋樑" });
    map.layer(kg, { pal: 'blue', name: "韓戰", where: t => ["南韓", "北韓"].includes(t.country), grow: 0 }).all(1);
    const bg = asm('buddhism', root, { title: "佛教傳入", sub: "500 年代中期,從朝鮮的百濟王國傳入" });
    const cross = map.growRoute(bg, [M.PL.paekche, [129, 34.6], [131.5, 34], [134, 34.5], M.PL.nara], { pal: 'red', r: 0.07, lift: 0.4, arc: 0.06, name: "佛教傳入日本的路線", n: 80 });
    const cg = asm('capitals', root, { title: "各首都", sub: "奈良(從 710 年起)、平安京,今天的京都(從 794 年起),以及將軍的鎌倉(從 1185 年起)" });
    const pins = { nara: map.pin(cg, ...M.PL.nara, { pal: 'ink', name: "奈良", s: 1.2 }), kyoto: map.pin(cg, ...M.PL.kyoto, { pal: 'ink', name: "平安京(京都)", s: 1.2 }), kamakura: map.pin(cg, ...M.PL.kamakura, { pal: 'ink', name: "鎌倉", s: 1.2 }) };
    const ring = mover(cg, new THREE.TorusGeometry(0.42, 0.06, 10, 36), { pal: 'red', tone: 'hi', name: "現在的首都", rot: [Math.PI / 2, 0, 0] });
    labels.push(mark("韓戰", () => P(127.5, 38.6)), mark('China', () => P(124.5, 41.5)), mark("奈良", () => P(...M.PL.nara).add(V(0.2, 0, 0.6)), 'tick'), mark("京都", () => P(...M.PL.kyoto).add(V(-0.8, 0, -0.4)), 'tick'),
      mark("鎌倉", () => P(...M.PL.kamakura).add(V(0.9, 0, 0.3)), 'tick'), mark("日本海", () => P(134, 40), 'tick'), mark("太平洋", () => P(142, 32), 'tick'));
    ups.push(s => {
      cross.set(M.crossing(s.c));
      ring.position.copy(P(...M.PL[M.capital(s.c)], 0.05));
      for (const k in pins) pins[k].scale.setScalar(k === M.capital(s.c) ? 1.25 : 1);
      map.flush();
    });
  }

  return { labels, update: (s, lk) => { now = s.c; look = lk; for (const f of ups) f(s, lk); } };
}
