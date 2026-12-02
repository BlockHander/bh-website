// The figure for Escritores contemporáneos de Estados Unidos y España: one scene per page along +x, the camera flying
// between them. Colour code: red is what the page is about (New Mexico and Texas and the migrant stream, the boy's trail
// and the blood on the wire, the field worker's curse and the ground he fears, doña María, the driver's car and the red
// light, the Chicano movement, the required text); blue the second thing (Spain and Madrid, the boy who rides, the sun,
// the store, the green light, the Transición, the other text and the thesis). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, ends, mark, live } from '../text.js';
import { hexMap, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { map: 0, caballo: 44, tierra: 88, nochebuena: 128, montero: 168, contexts: 208, skill: 248 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18);
const tree = (parent, x, z, h, { pal = 'paper', name = "1本の木", tone = 'lo' } = {}) => {
  part(parent, cyl(0.06 * h, 0.35 * h, 10), { pal: 'dark', tone, name, pos: [x, 0.175 * h, z] });
  const c = part(parent, CONE, { pal, tone, name, pos: [x, 0.62 * h, z] }); c.scale.set(0.42 * h, 0.7 * h, 0.42 * h); return c;
};
// a map cropped to [lon0, lon1, lat0, lat1], scaled to fit W × H world units and centred on (X, Z) (as the sibling chapters)
function fitMap(parent, key, crop, W, H, X, Z, opts = {}) {
  const m = MAPS[key], cs = Math.cos(m.ref * Math.PI / 180), k = Math.min(W / ((crop[1] - crop[0]) * cs), H / (crop[3] - crop[2]));
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, lo = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  return hexMap(parent, key, { at: [X - (lo - lonC) * cs * k, 0, Z + (la - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cs, crop, ...opts });
}
const grow = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a horse of paper solids standing on y = 0, facing +x, in its own group
function horse(parent, { pal = 'paper', name = "馬", tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(1.5, 0.6, 0.55, 0.12), { pal, tone, name, pos: [0, 1.05, 0] });
  part(g, box(0.36, 0.75, 0.32, 0.08), { pal, tone, name, pos: [0.78, 1.5, 0], rot: [0, 0, -0.55] });
  part(g, box(0.55, 0.26, 0.26, 0.06), { pal, tone, name, pos: [1.12, 1.82, 0], rot: [0, 0, -0.35] });
  for (const [x, z] of [[0.55, 0.18], [0.55, -0.18], [-0.55, 0.18], [-0.55, -0.18]]) part(g, cyl(0.06, 0.8, 8), { pal, tone, name, pos: [x, 0.4, z] });
  part(g, cyl(0.04, 0.6, 8), { pal, tone, name: "高エネルギー側の裾", pos: [-0.85, 0.95, 0], rot: [0, 0, 0.6] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the Southwest, the migrant stream north, and Madrid ----------
  {
    const X = ST.map;
    const map = fitMap(root, 'atlantic', [-110, 2, 25, 49], 30, 20, X, 0, { name: "陸", graticule: 10 });
    const sw = map.layer(asm('southwest', root, { title: "ニューメキシコとテキサス", sub: "ウリバリのティエラ・アマリーリャ。リベラのサウステキサス" }), { pal: 'red', name: "ニューメキシコとテキサス", where: t => t.state === 'NM' || t.state === 'TX' });
    const es = map.layer(asm('spain', root, { title: 'Spain', sub: "モンテーロのマドリード、フランコのあと" }), { pal: 'blue', name: 'Spain', where: t => t.country === 'Spain' });
    sw.all(1); es.all(1);
    const wr = asm('writers', root, { title: "この単元の作家たち", sub: M.PLACES.map(p => `${p.name}: ${p.who}`).join('; ') });
    const pins = M.PLACES.map(p => ({ p, g: map.pin(wr, ...p.at, { pal: p.side === 'es' ? 'blue' : 'red', name: `${p.name}: ${p.who}`, s: 2.2 }) }));
    const sg = asm('stream', root, { title: "移動労働者の流れ", sub: "サウステキサスから北へ中西部の畑へ、そして毎冬、戻る" });
    const route = map.growRoute(sg, M.STREAM, { pal: 'red', r: 0.09, lift: 0.4, name: "移動労働者の流れ、テキサスから中西部へ" });
    let p = M.mapU(0);
    labels.push(mark("Estados Unidos", () => map.P(-100, 47, 0.5), 'board'), mark("España", () => map.P(-4, 44.5, 0.5), 'board'),
      ...pins.map(({ p: pl, g }) => live(() => g.visible && g.scale.x > 0.8 ? g.top().add(V(0.3, 0.4, 0)) : null, () => pl.name, 'mark')),
      live(() => p.stream > 0.6 ? route.at(0.75).add(V(0.4, 0.5, 0)) : null, () => "el camino del norte: Iowa, Minnesota, Michigan", "vec red"));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map'));
      pins.forEach(({ g }, i) => grow(g, smooth(i / pins.length, (i + 1) / pins.length, p.pins)));
      route.set(p.stream); map.flush();
    });
  }

  // ---------- “Mi caballo mago”: the vision in summer, the chase in the snow, the capture, the fence ----------
  {
    const X = ST.caballo;
    const gd = asm('sierra', root, { title: "山脈と平原", sub: "夏は緑、冬は白く静か" });
    slab(gd, 28, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "平原" });
    const snow = part(gd, box(28, 0.08, 12, 0.02), { pal: 'paper', tone: 'faint', name: "雪", pos: [X, 0.05, 0], mat: fader('paper', 0) }); snow.userData.home = null;
    slab(gd, 4, 1.2, 3, [X - 9, 0.6, -3.2], { pal: 'paper', tone: 'lo', name: "夏の森の丘" });
    for (let i = 0; i < 7; i++) tree(gd, X - 12 + i * 1.2, -5 + (i % 2) * 0.6, 2.2 + (i % 3) * 0.4, { name: "夏の森" });
    const hs = asm('mago', root, { title: "El caballo mago", sub: "“Era blanco. Blanco como el olvido.”" });
    const H = horse(hs, { pal: 'paper', name: "白い馬、el Mago", tone: 'hi' }); H.userData.home = null;
    const by = asm('boy', root, { title: "15歳の語り手", sub: "自分の馬に乗り、手には投げ縄" });
    const rider = new THREE.Group(); by.add(rider); rider.userData.home = null;
    const mount = horse(rider, { pal: 'dark', name: "少年の馬", tone: 'lo' });
    pawn(rider, { pal: 'blue', name: "少年、15歳", pos: [0, 1.3, 0], s: 0.9 });
    const tr = asm('trail', root, { title: "雪の溝", sub: "二頭の馬が平原に刻む長い白い跡" });
    const trail = rod(tr, { r: 0.12, pal: 'red', name: "雪の溝" });
    const lasso = rod(by, { r: 0.03, pal: 'ink', name: "投げ縄" });
    const co = asm('fence', root, { title: "柵", sub: "有刺鉄線。夜明け、とげには白い毛と血" });
    const FX = X + 9;
    for (let i = 0; i < 6; i++) part(co, cyl(0.07, 1.4, 8), { pal: 'dark', name: "柵の杭", pos: [FX, 0.7, -2.5 + i], ex: [0.4, 0, 0] });
    for (const y of [0.5, 0.95, 1.3]) { const w = rod(co, { r: 0.02, pal: 'ink', name: "有刺鉄線" }); setRod(w, V(FX, y, -2.5), V(FX, y, 2.5)); }
    const blood = swarm(co, TOKEN, 9, { pal: 'red', tone: 'hi', name: "雪の上の血", o: [FX + 1, 0.1, 0], r: 4 });
    const fa = asm('father', root, { title: "父", sub: "彼は来て、息子の肩に腕を回す" });
    const dad = pawn(fa, { pal: 'paper', name: "父", s: 1.2 }); dad.userData.home = null;
    const walker = pawn(by, { pal: 'blue', name: "柵のそばの少年、徒歩で", s: 1.1 }); walker.userData.home = null;
    let p = M.caballoU(0), u = 0;
    const path = t => T1.set(X - 10 + 18 * t, 0, 1.5 - 1.2 * Math.sin(Math.PI * t));
    labels.push(live(() => p.summer > 0.5 ? V(X - 10, 3.6, -3.2) : null, () => "夏:幻影", "vec red"),
      live(() => p.snow > 0.5 && p.chase < 0.98 ? H.position.clone().add(V(0, 2.6, 0)) : null, () => "el Mago abre el camino", 'mark'),
      live(() => p.caught ? H.position.clone().add(V(0, 2.6, 0)) : null, () => 'caught', "vec blue"),
      live(() => p.escape > 0.5 && p.father < 0.5 ? V(FX + 1, 2.2, 0) : null, () => "有刺鉄線を抜けて", "vec red"),
      live(() => p.father > 0.5 ? V(FX - 1.4, 2.6, 0) : null, () => "喜びの涙:馬は自由だ", "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'caballo'); u = M.U(s, 'caballo'); p = M.caballoU(u);
      setFade(snow, 0.9 * p.snow);
      if (u < 0.24) {   // summer: the horse on the promontory, the boy far off among the cattle
        H.position.set(X - 9, 1.2, -3.2); H.rotation.y = 0.4; H.visible = p.summer > 0.02;
        rider.position.set(X + 2, 0, 3); rider.rotation.y = Math.PI * 0.85; rider.visible = true;
        trail.visible = false; lasso.visible = false;
      } else if (u < 0.72) {   // winter: the chase across the plain, then the lasso and the walk home
        H.visible = rider.visible = true;
        const t = Math.min(p.chase, 1) * 0.85 + 0.15 * p.home;
        path(Math.min(t + 0.06, 1)); H.position.copy(T1); H.rotation.y = 0.1;
        H.position.y = p.caught ? 0 : 0.12 * Math.abs(Math.sin(TAU * c * 1.5));
        path(Math.max(t - 0.04, 0)); rider.position.copy(T1); rider.rotation.y = 0.1;
        path(0); T2.copy(T1); path(Math.max(t - 0.04, 0.001)); setRod(trail, T2.setY(0.08), T1.clone().setY(0.08)); trail.visible = true;
        lasso.visible = p.caught; if (p.caught) setRod(lasso, rider.position.clone().add(V(0.1, 2.1, 0)), H.position.clone().add(V(1.1, 1.8, 0)));
      } else {   // the corral at dawn: the horse breaks through the wire and is gone; the boy at the fence, then his father
        lasso.visible = false;
        H.visible = p.escape < 0.98; H.position.set(FX - 1.5 + 6 * p.escape, 0.6 * Math.sin(Math.PI * smooth(0.3, 0.6, p.escape)), 0); H.rotation.y = 0;
        rider.visible = false;
        trail.visible = true;
      }
      dad.visible = p.father > 0.02; dad.position.set(FX - 1.8, 0, 0.9);
      blood.begin(); if (p.escape > 0.4) for (let i = 0; i < 9; i++) blood.put(FX + 0.4 + i * 0.5, 0.1, 0.2 * Math.sin(i * 1.7), 0.8 * smooth(0.4 + i * 0.04, 0.5 + i * 0.04, p.escape)); blood.end();
      walker.visible = u >= 0.74; walker.position.set(FX - 1.1 - 2 * (1 - smooth(0.74, 0.86, u)), 0, 0.2);
    });
  }

  // ---------- Rivera, “…y no se lo tragó la tierra”: the field, the heat, the curse, and the ground that holds ----------
  {
    const X = ST.tierra;
    const fd = asm('field', root, { title: "畑", sub: "太陽の下の出来高払いの仕事、家族みんなで" });
    slab(fd, 22, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "畑" });
    for (let i = 0; i < 7; i++) slab(fd, 16, 0.18, 0.4, [X + 2, 0.09, -5 + i * 1.2], { pal: 'paper', tone: 'lo', name: "作物の畝" });
    tree(fd, X - 7, -2, 3.6, { name: "父が日陰に寝かされる木" });
    const sn = asm('sun', root, { title: "太陽", sub: "父を、次に弟を打ち倒す暑さ" });
    const sun = dot(sn, { r: 0.7, pal: 'blue', name: "太陽" }); sun.userData.home = null;
    const fm = asm('family', root, { title: "父と弟", sub: "暑さで倒れた" });
    const dad = pawn(fm, { pal: 'paper', name: "父", s: 1.2 }); dad.userData.home = null;
    const bro = pawn(fm, { pal: 'paper', name: "弟", s: 0.85 }); bro.userData.home = null;
    const by = asm('boy', root, { title: "少年", sub: "こんなことが自分たちに起こるのを許す世界への怒り" });
    const boy = pawn(by, { pal: 'red', name: "少年", s: 1 }); boy.userData.home = null;
    const cu = arrow(root, 'red', { r: 0.06, head: 0.45, headR: 0.18, name: "空に向けた呪い" });
    const er = asm('earth', root, { title: "大地", sub: "古い言い伝え:神を呪う者を、大地が飲み込む" });
    const ring = part(er, new THREE.TorusGeometry(1, 0.06, 8, 48), { pal: 'red', tone: 'hi', name: "大地が裂けるのではと彼が恐れる場所", rot: [Math.PI / 2, 0, 0] }); ring.userData.home = null;
    const pit = part(er, cyl(1, 0.04, 40), { pal: 'dark', tone: 'lo', name: "彼が恐れる裂け目", mat: fader('dark', 0) }); pit.userData.home = null;
    let p = M.tierraU(0);
    labels.push(live(() => p.curse > 0.5 ? boy.position.clone().add(V(0.4, 3.4, 0)) : null, () => "彼は呪う", "vec red"),
      live(() => p.fear > 0.4 ? V(X + 2, 0.4, 3.6) : null, () => "¿se lo tragará la tierra?", "vec red"),
      live(() => p.kick ? boy.position.clone().add(V(0.4, 1.5, 0)) : null, () => "地面はもちこたえる", 'mark'),
      live(() => p.morning > 0.5 ? V(X - 4, 3.6, 0) : null, () => "翌朝:仕事に戻る", 'tick'));
    ups.push(s => {
      p = M.tierraU(M.U(s, 'tierra'));
      const a = Math.PI * p.sun; sun.position.set(X + 9 - 18 * p.sun, 2 + 6 * Math.sin(a), -6); sun.visible = p.morning < 0.5;
      // the father falls in the row and is laid under the tree; then the brother
      dad.position.set(X - 6.2, 0, -1.2); dad.rotation.set(0, 0, p.fall * Math.PI / 2); if (p.fall > 0.5) dad.position.y = 0.15;
      bro.position.set(X - 5.4, 0, -0.2); bro.rotation.set(0, 0, p.brother * Math.PI / 2); if (p.brother > 0.5) bro.position.y = 0.1;
      if (p.morning > 0.5) { dad.rotation.set(0, 0, 0); bro.rotation.set(0, 0, 0); dad.position.set(X - 1, 0, -2.6); bro.position.set(X, 0, -2.6); dad.position.y = bro.position.y = 0; }
      boy.position.set(X + 2, p.kick ? 0.25 : 0, 2.4);
      setArrow(cu, V(X + 2, 1.4, 2.4), V(0, 2.4, -1), p.curse);
      ring.position.set(X + 2, 0.06, 2.4); ring.scale.setScalar(0.5 + 0.9 * p.fear); ring.visible = p.fear > 0.02;
      pit.position.set(X + 2, 0.03, 2.4); pit.scale.set(0.5 + 0.9 * p.fear, 1, 0.5 + 0.9 * p.fear); setFade(pit, 0.25 * p.fear);
    });
  }

  // ---------- Rivera, “La noche buena”: home, the crowded street, the store, home again ----------
  {
    const X = ST.nochebuena, HX = X - 9, SX = X + 7;
    const st = asm('street', root, { title: "町の中心", sub: "クリスマス・イブ:人、騒音、明かりでいっぱいの通り" });
    slab(st, 26, 0.3, 10, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "通り" });
    for (let i = 0; i < 5; i++) slab(st, 2, 2.4 + (i % 2), 2, [X - 4 + i * 2.6, 1.2 + (i % 2) / 2, -3.6], { pal: 'paper', tone: 'lo', name: "町の中心の建物" });
    const ho = asm('home', root, { title: "家", sub: "彼女がめったに出ない場所。待っている子どもたち" });
    slab(ho, 3, 2, 2.6, [HX, 1, -2], { pal: 'paper', name: "家族の家" });
    const kids = pawns(ho, 3, { pal: 'paper', name: "子どもたち", o: [HX, 0, 0] });
    kids.begin(); for (let i = 0; i < 3; i++) kids.put(HX - 0.8 + i * 0.8, 0, 0.2, 0.6); kids.end();
    const sh = asm('store', root, { title: "記憶領域", sub: "おもちゃでいっぱいの、混み合った安売りの店" });
    slab(sh, 4, 3, 3.4, [SX, 1.5, -1.6], { pal: 'blue', name: "記憶領域" });
    const cr = asm('crowd', root, { title: "群衆", sub: "彼女を圧倒する騒音と人のひしめき" });
    const crowd = pawns(cr, M.NB.crowd, { pal: 'dark', name: "クリスマスの人ごみ", o: [X + 2, 0, 0], r: 10 });
    let seed = 1971; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const spots = Array.from({ length: M.NB.crowd }, () => ({ x: X - 4 + 13 * rand(), z: -1.4 + 3.6 * rand(), ph: rand() }));
    const ma = asm('maria', root, { title: "Doña María", sub: "子どもたちの贈り物を買いに、ひとりで町の中心へ行く母" });
    const maria = pawn(ma, { pal: 'red', name: "Doña María", s: 1.15 }); maria.userData.home = null;
    const toys = swarm(ma, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "おもちゃ", o: [SX, 1, 0], r: 6 });
    const gu = asm('guard', root, { title: "店の男", sub: "彼は戸口で彼女を止める:彼女は払わずに出てきた" });
    const guard = pawn(gu, { pal: 'blue', name: "店員", s: 1.2 }); guard.userData.home = null;
    let p = M.nbU(0);
    labels.push(mark('home', () => V(HX - 1.4, 2.6, -2), 'board'), mark("保管場所", () => V(SX - 1.6, 3.4, -1.6), 'board'),
      live(() => p.crowd > 0.6 ? V(X + 1, 2.4, 0) : null, () => "人ごみ、騒音", 'tick'),
      live(() => p.stop > 0.5 ? maria.position.clone().add(V(0.3, 1.6, 0)) : null, () => "ドアで止められた", "vec red"),
      live(() => p.back > 0.9 ? V(HX + 0.4, 1.8, 1.2) : null, () => "贈り物なしで家へ", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'nochebuena'); p = M.nbU(M.U(s, 'nochebuena'));
      const t = p.walk * (1 - p.back);
      maria.position.set(HX + 1.6 + (SX - HX - 1.6) * t, 0, 1.2); maria.rotation.y = 0;
      crowd.begin(); spots.forEach(o => { const w = 0.4 * Math.sin(TAU * (c / 5 + o.ph)); crowd.put(o.x + w, 0, o.z * (1.4 - 0.6 * p.crowd), 0.9 * Math.max(p.crowd, 0.001)); }); crowd.end();
      toys.begin(); if (p.toys > 0.02) for (let i = 0; i < 3; i++) toys.put(maria.position.x + 0.4, 0.9 + 0.25 * i, 1.6, 1.2 * p.toys); toys.end();
      guard.visible = p.stop > 0.02; guard.position.set(SX - 1.4, 0, 1.6);
    });
  }

  // ---------- Montero, “Como la vida misma”: the jam by the minute, and the red light ----------
  {
    const X = ST.montero;
    const rd = asm('road', root, { title: "大通り", sub: "マドリード、平日の朝:3車線、止まっている" });
    slab(rd, 24, 0.2, 7, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "大通り" });
    const cars = asm('cars', root, { title: "ほかの車", sub: "みんなが遅れ、みんながひとり、数センチ先に" });
    const others = Array.from({ length: 2 * M.CARS }, (_, i) => block(cars, 'paper', "別の運転手", { tone: 'lo' }));
    const me = asm('driver', root, { title: "“tú”:運転手", sub: "二人称が読者をハンドルの前に座らせる" });
    const mine = block(me, 'red', "あなたの車");
    const lane = Array.from({ length: M.CARS - 1 }, () => block(me, 'paper', "あなたの車線の車", { tone: 'lo' }));
    const lt = asm('light', root, { title: "信号", sub: "“¡Rojjjjo! ¡Rojo de nuevo!”" });
    part(lt, cyl(0.08, 3.4, 8), { pal: 'dark', name: "支柱", pos: [X + 10, 1.7, -3] });
    part(lt, box(0.6, 1.4, 0.5, 0.06), { pal: 'dark', name: "光", pos: [X + 10, 3.6, -3] });
    const red = part(lt, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'red', tone: 'hi', name: "赤", pos: [X + 10, 4, -2.72] });
    const go = part(lt, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'blue', tone: 'hi', name: "緑の党", pos: [X + 10, 3.25, -2.72] });
    const offMat = shadeMat('base'), redMat = red.material, goMat = go.material;
    const ck = asm('clock', root, { title: "時計", sub: "コラムは時刻を分刻みで告げる" });
    slab(ck, 2.4, 2.4, 0.2, [X - 8, 4, -3.4], { pal: 'paper', name: "時計" });
    const hand = rod(ck, { r: 0.06, pal: 'red', name: "分針" });
    let p = M.monteroU(0);
    const L = 1.9;   // a car length with its gap
    labels.push(live(() => V(X - 9, 5.6, -3.4), () => M.hm(p.min), 'mark'),
      live(() => !p.green ? V(X + 10.4, 4.6, -2.7) : null, () => '¡Rojo!', "vec red"),
      live(() => mine.position.clone().add(V(-0.4, 1.2, 0)), () => 'tú', "vec red"));
    ups.push(s => {
      const u = M.U(s, 'montero'); p = M.monteroU(u);
      // the whole lane moves only during the short greens: METERS car lengths in a whole run (closing the loop)
      const d = (p.k + p.crawl) / M.TIMES.length * M.METERS * L * 0.5;
      lane.forEach((b, i) => { const x = X + 8 - i * L + d; b.visible = true; place(b, x - 0.75, x + 0.75, 0.2, 0.95, -0.55, 0.55); });
      const mx = X + 8 - (M.CARS - 1) * L + d; place(mine, mx - 0.75, mx + 0.75, 0.2, 0.95, -0.55, 0.55);
      others.forEach((b, i) => { const row = i < M.CARS ? -2.2 : 2.2, x = X + 8 - (i % M.CARS) * L + d * (i < M.CARS ? 0.6 : 1.3); place(b, x - 0.75, x + 0.75, 0.2, 0.95, row - 0.55, row + 0.55); });
      red.material = p.green ? offMat : redMat; go.material = p.green ? goMat : offMat;
      const a = TAU * (p.min % 60) / 60, C = V(X - 8, 4, -3.2); setRod(hand, C, C.clone().add(V(0.9 * Math.sin(a), 0.9 * Math.cos(a), 0)));
    });
  }

  // ---------- contexts: the Chicano movement and the Spanish Transición on one timeline ----------
  {
    const X = ST.contexts, W = 24;
    const tg = asm('timeline', root, { title: `${M.TL.from}–${M.TL.to}`, sub: "この単元の作品の年代" });
    const tl = timeline(tg, { at: [X, 0, 0], from: M.TL.from, to: M.TL.to, width: W, step: 1, label: 5, name: "年表" });
    labels.push(...tl.tickLabels());
    M.SPANS.forEach((sp, i) => {
      const g = asm(sp.key, root, { title: sp.name, sub: sp.note }), z = i ? 1.4 : -1.4;
      const x0 = tl.X(sp.a).x, x1 = tl.X(sp.b).x;
      slab(g, x1 - x0, 0.3, 0.9, [(x0 + x1) / 2, 0.15, z], { pal: sp.pal, name: `${sp.name}, ${sp.a}–${sp.b}` });
      labels.push(mark(sp.name, () => V(x0, 0.2, z + (i ? 1.2 : -0.9)), `vec ${sp.pal}`));
    });
    const wk = asm('works', root, { title: "必読作品", sub: M.WORKS.map(w => `${w.what} (${w.y})`).join('; ') });
    const books = M.WORKS.map((w, i) => { const b = block(wk, w.key === 'montero' ? 'blue' : 'red', `${w.who}, ${w.what} (${w.y})`); return { w, b, x: tl.X(w.y).x + (w.key === 'nochebuena' ? 0.8 : 0), z: w.key === 'montero' ? 1.4 : -1.4 }; });
    const ev = asm('events', root, { title: "出来事", sub: M.EVENTS.map(e => `${e.y}: ${e.what}`).join('; ') });
    M.EVENTS.forEach(e => part(ev, cyl(0.05, 1.2, 8), { pal: 'dark', name: `${e.y}: ${e.what}`, pos: [tl.X(e.y).x, 0.6, 3.2] }));
    labels.push(...M.EVENTS.map((e, i) => mark(`${e.y} ${e.what}`, () => V(tl.X(e.y).x - 0.3, 1.4 + 0.9 * i, 3.6 + 0.6 * i), 'tick')));
    const now = rod(root, { r: 0.05, pal: 'ink', name: "年" });
    let yr = M.TL.from;
    labels.push(...books.map(({ w, x, z }, i) => live(() => yr >= w.y ? V(x - 0.3, 2.4 + (i % 2) * 0.7, z) : null, () => `${w.what}, ${w.y}`, 'tick')),
      live(() => V(tl.X(yr).x, 3.6, 0), () => `${Math.floor(yr)}`, 'mark'));
    ups.push(s => {
      yr = M.tlYear(M.U(s, 'contexts'));
      books.forEach(({ w, b, x, z }) => { const g = smooth(w.y, w.y + 1.5, yr); b.visible = g > 0.01; place(b, x - 0.35, x + 0.35, 0.3, 0.3 + 1.6 * g, z - 0.45, z + 0.45); });
      setRod(now, V(tl.X(yr).x, 0, 0), V(tl.X(yr).x, 3.2, 0));
    });
  }

  // ---------- the exam skill: the four free-response questions by weight, then a comparison built from two texts ----------
  {
    const X = ST.skill;
    const fq = asm('frqs', root, { title: "4つの自由記述問題", sub: M.FRQS.map(f => `${f.name}:${f.pct}%、${f.pts}点`).join('; ') });
    const bars = M.FRQS.map((f, i) => block(fq, i < 2 ? 'paper' : 'blue', `${f.name}:${f.min}分、得点の${f.pct}%、${f.pts}点`));
    const ta = asm('textA', root, { title: "テキスト1", sub: "必読リストから" });
    const A = block(ta, 'red', "テキスト1、必読リストにあるもの");
    const tb = asm('textB', root, { title: "テキスト2", sub: "必読リストにはない" });
    const B = block(tb, 'blue', "テキスト2、リストにはないもの");
    const th = asm('thesis', root, { title: "比較", sub: "一つの主題、それぞれのテキストに一つの技法、明確に比較する" });
    const T = block(th, 'paper', "主張:2つのテキストがその主題をどう展開するか");
    const a1 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "技法と効果" }), a2 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "技法と効果" });
    const bx = i => X - 9 + i * 1.6;
    let p = M.skillU(0);
    labels.push(...M.FRQS.map((f, i) => live(() => p.bars > i + 0.6 && p.out < 0.5 ? V(bx(i) - 0.3, 0.45 * f.pct * 0.5 + 0.6, 0.8) : null, () => `${i + 1}: ${f.pct}%`, 'tick')),
      live(() => p.a > 0.5 && p.out < 0.5 ? V(X + 1, 3.2, -1.6) : null, () => "Texto 1", "vec red"),
      live(() => p.b > 0.5 && p.out < 0.5 ? V(X + 3.4, 2.8, 1.6) : null, () => "Texto 2", "vec blue"),
      live(() => p.thesis > 0.6 && p.out < 0.5 ? V(X + 6, 3.4, 0) : null, () => "tesis: compara", 'mark'));
    ups.push(s => {
      p = M.skillU(M.U(s, 'skill'));
      const o = 1 - p.out;
      bars.forEach((b, i) => { const g = Math.min(Math.max(p.bars - i, 0), 1) * o, h = 0.25 * M.FRQS[i].pct; b.visible = g > 0.01; place(b, bx(i) - 0.6, bx(i) + 0.6, 0, h * g + 0.001, -0.6, 0.6); });
      const ga = p.a * o, gb = p.b * o, gt = p.thesis * o;
      A.visible = ga > 0.01; place(A, X + 1, X + 3, 0, 2.2 * ga + 0.001, -2.2, -1);
      B.visible = gb > 0.01; place(B, X + 2.4, X + 4.4, 0, 2.2 * gb + 0.001, 1, 2.2);
      T.visible = gt > 0.01; place(T, X + 6, X + 8.4, 0, 2.8 * gt + 0.001, -0.9, 0.9);
      setArrow(a1, V(X + 3.1, 1.2, -1.6), V(2.7, 0, 1.2), gt); setArrow(a2, V(X + 4.5, 1.2, 1.6), V(1.3, 0, -1.2), gt);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
