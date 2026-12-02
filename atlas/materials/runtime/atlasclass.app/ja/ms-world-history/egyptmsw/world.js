// The figure for Ancient Egypt and Kush: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 3.2, 3.6): blue the Nile; red Egypt's farmland along it (the "black land"); on 3.2 red
// Upper Egypt and blue Lower Egypt until they are united; on 3.6 red Kush and its army going north, blue Egypt.
// The year of the Nile (3.1): red the flood water, blue the river at its usual level. The pyramid (3.4): red the
// course being laid; the weighing of the heart (3.3): red the heart, blue the feather of Ma'at. The timeline (3.5):
// red the kingdom the years have reached, and the Rosetta Stone's band of hieroglyphs. Every loop closes on its run.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, army, placed, camAt as cam, mark, mover, sc, smooth, fadeMat, pyramid, strip, homeless, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, nile: 44, pyr: 82, time: 124 };
const MAP = { key: 'islam', w: 17, crop: [24, 42, 13, 33] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, lk = {};

  // ---------- cover, 3.2, 3.6: the Nile, Upper and Lower Egypt, and Kush ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "北東アフリカ", sub: "ナイル川の両側にあるサハラ砂漠" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "砂漠" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const ug = asm('upper', root, { title: "上エジプト", sub: "南（上流）の細い谷" });
    const lg = asm('lower', root, { title: "下エジプト", sub: "北の広い三角州。ナイル川が海と出会う場所" });
    const upper = map.layer(ug, { pal: 'red', name: "上エジプト", where: t => M.isUpper(t.lon, t.lat), grow: 0 });
    const lowerR = map.layer(lg, { pal: 'red', name: "下エジプト", where: t => M.isLower(t.lon, t.lat), grow: 0 });
    const lowerB = map.layer(lg, { pal: 'blue', name: "下エジプト", where: t => M.isLower(t.lon, t.lat), grow: 0 });
    const eg = asm('egypt', root, { title: "エジプト", sub: "紀元前700年代にクシュに征服された" });
    const egyptB = map.layer(eg, { pal: 'blue', name: "エジプト", where: t => M.isUpper(t.lon, t.lat) || M.isLower(t.lon, t.lat), grow: 0 });
    const kg = asm('kush', root, { title: "クシュ", sub: "ナイル川をさかのぼったヌビアの王国：金、鉄、独自のピラミッド" });
    const kush = map.layer(kg, { pal: 'red', name: "クシュ", where: t => M.isKush(t.lon, t.lat), grow: 0 });
    const march = map.growRoute(kg, [[31.82, 18.53], [30.5, 19.7], [30.7, 20.7], [31.4, 21.9], [32.4, 23.1], [32.85, 24.3], [32.6, 25.7], [31.2, 27.2], [31.1, 29.6]], { pal: 'red', r: 0.06, lift: 0.3, name: "クシュの軍が北へ向かう" });
    const host = homeless(army(kg, { pal: 'red', name: "クシュの軍", s: 1.4 }));
    const ng = asm('nile', root, { title: "ナイル川", sub: `長さ約${M.k(M.NILE_KM)}km、北の地中海へ流れる` });
    map.route(ng, M.NILE, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "ナイル川" });
    const pg = asm('places', root, { title: "位", sub: "川ぞいの都、墓、神殿" });
    for (const p of M.PLACES) map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.2 });
    const OFF = { giza: [-1.2, -0.2], memphis: [-1.4, 0.5], thebes: [1.3, 0], abusimbel: [-1.6, 0], kerma: [-1.2, 0], napata: [1.3, 0], meroe: [1.3, 0] };
    labels.push(...M.PLACES.map(p => mark(p.name, () => P(p.lon, p.lat, 0.7).add(V(OFF[p.key][0], 0, OFF[p.key][1])))),
      mark("地中海", () => P(28, 33.2, 0)), mark("紅海", () => P(37.2, 21.5, 0)), mark("サハラ", () => P(27, 23, 0)),
      mark("上エジプト", () => (lk.unite || 0) > 0.5 ? P(34.4, 26.2) : null, 'tick'), mark("下エジプト", () => (lk.unite || 0) > 0.5 ? P(33.6, 31.2) : null, 'tick'),
      mark("クシュ", () => (lk.kush || 0) > 0.5 ? P(35.3, 19) : null, 'tick'));
    ups.push((s, look) => {
      lk = look; const un = look.unite || 0, ku = look.kush || 0, m = M.united(s.c);
      const blueLow = un * (1 - m);
      upper.all(1 - ku); lowerR.all((1 - blueLow) * (1 - ku)); lowerB.all(blueLow * (1 - ku)); egyptB.all(ku); kush.all(ku);
      const u = M.marchU(s.c); march.set(ku > 0.5 ? u : 0); march.visible = march.visible && ku > 0.5;
      sc(host, ku > 0.5 && u > 0.02 && u < 0.98 ? 1 : 0); if (host.visible) { host.position.copy(march.at(u)); host.rotation.y = Math.PI / 2; }
      map.flush();
    });
  }

  // ---------- 3.1 the year of the Nile: a cross-section of the valley ----------
  {
    const X = ST.nile;
    const dg = asm('desert', root, { title: "赤い土地", sub: "両側が砂漠：ほとんど雨が降らない" });
    for (const sx of [-1, 1]) part(dg, box(3.4, 1.1, 7, 0.04), { pal: 'base', tone: 'mid', name: "砂漠の崖", pos: [X + sx * 6.3, 0.35, 0] });
    const bg = asm('blackland', root, { title: "黒い土地", sub: "洪水が残す黒い土。エジプトの人々は自分たちの国をケメト、「黒い土地」と呼んだ" });
    for (const sx of [-1, 1]) part(bg, box(3.6, 0.2, 7, 0.03), { pal: 'dark', tone: 'mid', name: "黒い土地（畑）", pos: [X + sx * 2.8, -0.1, 0] });
    const sg = asm('silt', root, { title: "シルト（沈泥）", sub: "毎年、洪水が積もらせる新しい泥" });
    const silts = [-1, 1].map(sx => mover(sg, box(3.5, 0.06, 6.9, 0.02), { pal: 'dark', tone: 'lo', name: "シルト（沈泥）", pos: [X + sx * 2.8, 0.03, 0] }));
    const rg = asm('river', root, { title: "ナイル川", sub: "一年のほとんどは岸の中にある" });
    part(rg, box(2.0, 0.24, 7, 0.03), { pal: 'blue', tone: 'mid', name: "ナイル川", pos: [X, -0.1, 0] });
    const fg = asm('inundation', root, { title: "洪水", sub: "エチオピア高地の雨が、毎年夏にナイル川の水を増やす" });
    const fm = fadeMat('red', 0), sheet = mover(fg, box(9.6, 0.4, 6.95, 0.03), { pal: 'red', tone: 'lo', name: "冠水用の水", mat: fm });
    const cg = asm('crops', root, { title: "作物", sub: "小麦、大麦、亜麻。水が引くときに植える" });
    const stalk = new THREE.CylinderGeometry(0.03, 0.05, 1, 6); stalk.translate(0, 0.5, 0);
    const stalks = [];
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) stalks.push(mover(cg, stalk, { pal: 'paper', tone: 'lo', name: "小麦", pos: [X + sx * (1.4 + i * 0.5), 0.05, -3 + j * 0.75] }));
    // a shaduf: a post, a pivoting pole with a weight at one end and a bucket at the other
    const hg = asm('shaduf', root, { title: "シャドゥーフ", sub: "川から畑へ水をくみ上げるための、棒とバケツ" });
    part(hg, cyl(0.07, 1.6, 10), { pal: 'paper', tone: 'mid', name: "支柱", pos: [X - 1.3, 0.8, 2.6] });
    const pole = new THREE.Group(); pole.position.set(X - 1.3, 1.6, 2.6); hg.add(pole);
    part(pole, box(2.6, 0.06, 0.06, 0.01), { pal: 'paper', tone: 'mid', name: "柱", pos: [0.4, 0, 0] });
    part(pole, box(0.3, 0.3, 0.3, 0.05), { pal: 'dark', tone: 'mid', name: "つり合いおもり（泥）", pos: [-0.85, -0.1, 0] });
    const bucket = mover(hg, cyl(0.16, 0.24, 14, 0.2), { pal: 'paper', tone: 'mid', name: "バケツ" });
    homeless(pole);
    const who = pawn(hg, { pal: 'paper', name: "農民", s: 2 }); who.position.set(X - 2.1, 0, 2.6);
    labels.push(mark('desert', () => V(X - 6.3, 1.4, -3.2)), mark('desert', () => V(X + 6.3, 1.4, -3.2)), mark("ナイル川", () => V(X, 0.4, -3.9), 'tick'), mark("黒い土地", () => V(X + 2.8, 0.5, -3.8), 'tick'),
      mark('shaduf', () => V(X - 1.3, 2.4, 2.6), 'tick'), { ...mark('', () => V(X, 3.2, 0), 'board'), text: () => M.season(now) });
    ups.push(s => {
      const f = M.flood(s.c), g = M.crops(s.c), si = M.silt(s.c), d = M.dip(s.c);
      fm.uniforms.uOpacity.value = 0.38 * f; sheet.visible = f > 0.02; sheet.position.set(X, -0.1 + 0.3 * f, 0); sheet.scale.y = Math.max(f, 1e-3);
      silts.forEach(m => { m.scale.y = Math.max(si, 1e-3); m.visible = si > 0.02; });
      stalks.forEach(m => { m.scale.set(1, Math.max(0.8 * g, 1e-3), 1); m.visible = g > 0.02; });
      pole.rotation.z = -0.35 + 0.7 * d;
      const a = pole.rotation.z, tip = V(X - 1.3 + 1.7 * Math.cos(a), 1.6 + 1.7 * Math.sin(a), 2.6);
      bucket.position.set(tip.x, tip.y - 0.35, tip.z);
    });
  }

  // ---------- 3.3 the weighing of the heart; 3.4 the pyramid, course by course ----------
  {
    const X = ST.pyr, N = M.BUILD.courses, H = 0.42, B = 6.4;
    part(root, box(22, 0.2, 11, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X + 3, -0.1, 0] });
    const pg = asm('pyramid', root, { title: "クフ王の大ピラミッド", sub: `完成時の高さ約${M.KHUFU.h}m、約${M.bce(M.KHUFU.y)}` });
    const side = i => B * (1 - i / N);
    const courses = Array.from({ length: N }, (_, i) => mover(pg, box(side(i), H, side(i), 0.01), { pal: 'paper', tone: 'mid', name: `石灰岩ブロックの第${i + 1}段`, pos: [X, H * i + H / 2, 0] }));
    const cm = fadeMat('paper', 0), shell = pyramid(pg, { w: B + 0.1, h: H * N + 0.6, name: "なめらかな白い化粧石", pos: [X, 0, 0] }); shell.material = cm; shell.userData.home = null;
    const ng = asm('course', root, { title: "積まれている段", sub: "ブロックの各層が、次の層の前に据えられる" });
    const fresh = mover(ng, box(1, H * 1.02, 1, 0.01), { pal: 'red', tone: 'mid', name: "積まれている段" });
    // a ramp up the side, and teams hauling a block on a sledge
    const rg = asm('ramp', root, { title: "傾斜路とそり", sub: "ブロックは、木のそりにのせて傾斜路を引き上げられた" });
    const ramp = mover(rg, box(1.2, 0.2, 1, 0.02), { pal: 'base', tone: 'mid', name: "泥レンガとがれきの傾斜路" });
    const block = mover(rg, box(0.5, 0.36, 0.5, 0.02), { pal: 'paper', tone: 'mid', name: "石灰岩のブロック" });
    const team = [0, 1, 2].map(() => homeless(pawn(rg, { pal: 'paper', name: "労働者", s: 1.4 })));
    // the weighing of the heart: a balance, the heart on one pan, the feather of Ma'at on the other
    const S = X + 9.5, hg = asm('scales', root, { title: "心臓の計量", sub: "来世で、アヌビスが心臓を真理の羽根とはかりにかける" });
    part(hg, cyl(0.08, 2.6, 12), { pal: 'paper', tone: 'mid', name: "天秤", pos: [S, 1.3, 0] });
    part(hg, box(1.2, 0.12, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "天秤", pos: [S, 0.06, 0] });
    const beam = new THREE.Group(); beam.position.set(S, 2.6, 0); hg.add(beam);
    part(beam, box(3, 0.08, 0.08, 0.01), { pal: 'paper', tone: 'mid', name: "はり" });
    homeless(beam);
    const pans = [-1, 1].map(() => mover(hg, cyl(0.45, 0.06, 24), { pal: 'paper', tone: 'mid', name: "皿" }));
    const cords = [-1, 1].map(() => mover(hg, cyl(0.015, 0.9, 6), { pal: 'dark', tone: 'mid', name: "紐" }));
    const heartG = asm('heart', root, { title: "心臓", sub: "エジプトの人々は、その人の行いが宿ると信じた" });
    const heart = mover(heartG, new THREE.SphereGeometry(0.22, 18, 12), { pal: 'red', tone: 'hi', name: "心臓" });
    const featherG = asm('feather', root, { title: "マアトの羽根", sub: "真理、正義、秩序" });
    const feather = mover(featherG, box(0.08, 0.6, 0.18, 0.03), { pal: 'blue', tone: 'hi', name: "羽根" });
    const anubis = pawn(hg, { pal: 'dark', name: "心臓をはかるアヌビス", s: 2.6 }); anubis.position.set(S - 0.9, 0, 1.0);
    labels.push(mark("大ピラミッド", () => V(X, H * N + 1.4, 0)), mark('ramp', () => V(X + 4.8, 0.8, 2.2), 'tick'),
      mark('heart', () => heart.position.clone().add(V(0, 0.55, 0)), 'tick'), mark('feather', () => feather.position.clone().add(V(0, 0.65, 0)), 'tick'), mark("アヌビス", () => V(S - 0.9, 1.4, 1.0), 'tick'));
    ups.push(s => {
      const L = M.laid(s.c), show = M.shown(s.c), cs = M.casing(s.c);
      courses.forEach((m, i) => { const u = Math.min(Math.max(L - i, 0), 1) * show; m.visible = u > 0.01; m.scale.set(1, Math.max(u, 1e-3), 1); m.position.y = H * i + H * u / 2; });
      cm.uniforms.uOpacity.value = cs; shell.visible = cs > 0.01;
      const cur = Math.min(N - 1, Math.floor(L)), building = L < N - 0.01 && show > 0.5;
      fresh.visible = building; if (building) { const sd = side(cur); fresh.scale.set(sd, 1, sd); fresh.position.set(X, H * cur + H / 2, 0); }
      // the ramp reaches the course being laid; the block rides up it every HAUL seconds
      const top = building ? H * cur : 0, len = 2 + top * 2.2;
      ramp.visible = building; ramp.scale.set(1, 1, len); ramp.position.set(X + side(cur) / 2 + 0.7, top / 2, B / 2 + len / 2 - 0.4); ramp.rotation.set(Math.atan2(top, len), 0, 0);
      const u = M.frac(s.c / M.HAUL), bz = B / 2 + len - 0.4 - u * len, by = top * u + 0.28;
      block.visible = building; block.position.set(X + side(cur) / 2 + 0.7, by, bz);
      team.forEach((p, i) => { sc(p, building ? 1 : 0); p.position.set(X + side(cur) / 2 + 0.7 + (i - 1) * 0.35, top * Math.min(u + 0.12, 1), bz - 0.7); });
      // the balance
      const a = M.tilt(s.c); beam.rotation.z = a;
      [-1, 1].forEach((sx, i) => { const ex = S + sx * 1.4 * Math.cos(a), ey = 2.6 + sx * 1.4 * Math.sin(a); pans[i].position.set(ex, ey - 0.9, 0); cords[i].position.set(ex, ey - 0.45, 0); });
      heart.position.copy(pans[0].position).add(V(0, 0.25, 0)); feather.position.copy(pans[1].position).add(V(0, 0.33, 0));
    });
  }

  // ---------- 3.5 the kingdoms on a timeline, and the Rosetta Stone ----------
  {
    const X = ST.time, T = M.TL;
    const tg = asm('timeline', root, { title: "エジプトの歴史", sub: "3つの長い王国と、そのあいだの乱れた時代" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 18, step: 100, label: 500 });
    const kg = asm('kingdoms', root, { title: "3つの王国", sub: "強く統一された統治の時代" });
    const bars = M.KINGDOMS.map(K => ({ K, lo: tl.span(K.from, K.to, { pal: 'paper', name: K.name, h: 0.24, parent: kg }), hi: tl.span(K.from, K.to, { pal: 'red', name: K.name, h: 0.26, parent: kg }) }));
    bars.forEach(b => { b.hi.userData.home = null; });
    const eg = asm('events', root, { title: "出来事", sub: "最初のファラオからロゼッタ・ストーンまで" });
    for (const e of M.EVENTS) part(eg, cyl(0.04, 0.9, 8), { pal: 'dark', tone: 'mid', name: e.text, pos: [tl.X(e.y).x, 0.5, -0.4] });
    const cg = asm('cursor', root, { title: "年", sub: "紀元前3200年から西暦へ向かって進む" });
    const cur = mover(cg, new THREE.ConeGeometry(0.16, 0.4, 16).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "年" });
    // the Rosetta Stone: one decree in three scripts
    const R = X + 11.2, rg = asm('rosetta', root, { title: "ロゼッタ・ストーン", sub: `${M.bce(M.ROSETTA.decree)}の1つの勅令が3つの文字で書かれている。ヒエログリフを読み解くかぎ` });
    part(rg, box(2.4, 3.4, 0.6, 0.08), { pal: 'dark', tone: 'mid', name: "ロゼッタ・ストーン（花こう閃緑岩）", pos: [R, 1.7, 0] });
    const bands = [[3.0, 'red', "ヒエログリフ"], [1.9, 'paper', "デモティック（民衆文字）"], [0.8, 'paper', "ギリシャ語"]];
    for (const [y, pal, nm] of bands) for (let i = 0; i < 4; i++) part(rg, box(2.0, 0.07, 0.04, 0.01), { pal, tone: 'mid', name: nm, pos: [R, y - i * 0.2, 0.32] });
    labels.push(...tl.tickLabels(), ...M.KINGDOMS.map(K => mark(K.name, () => tl.X((K.from + K.to) / 2, 0.9).add(V(0, 0, -0.6)), 'tick')),
      mark("ロゼッタ・ストーン", () => V(R, 3.9, 0)), ...bands.map(([y, , nm]) => mark(nm, () => V(R + 2.0, y - 0.3, 0.3), 'tick')),
      { ...mark('', () => V(X, 3, 0), 'board'), text: () => { const y = M.tlYear(now), e = M.eventAt(y), K = M.kingdomAt(y); return `${yr(Math.round(y / 10) * 10)}${K ? `：${K.name}` : ''}<br><small>${e ? `${e.c ? 'c. ' : ''}${M.bce(e.y)}: ${e.text}` : ''}</small>`; } });
    ups.push(s => {
      const y = M.tlYear(s.c);
      bars.forEach(({ K, hi }) => { hi.visible = y >= K.from && y < K.to; });
      cur.position.copy(tl.X(y, 0.9));
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
