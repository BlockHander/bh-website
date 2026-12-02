// The figure: one scene per idea, spread along +x. The road from Carthage to Latium on the map; Carthage's towers
// standing unfinished; Fama, a winged body covered in eyes and tongues; Dido's and Aeneas's speeches as two leaves;
// Dido's shade turning away into the grove; the parade of future Romans; Camilla running over the grain; the infant
// Camilla bound to a spear and thrown across the Amasenus; the names kept and the names lost in Juno's bargain; and
// the spear through Turnus's seven-layered shield.
// Colour code: red is what the page is about (the route, the idle crane, Fama, Dido's questions, Dido, Augustus,
// Camilla, the spear, what is lost, Pallas's belt); blue the second thing (Aeneas, his appeals to fate, Diana's
// favour, the river, what is kept). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { leaf, pawn, pawns, swarm, mark, live, slab, block, place } from '../text.js';
import { tileRow } from '../latin.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { map: 0, city: 50, fama: 85, speech: 120, shade: 160, parade: 195, latium: 240, camilla: 275, bargain: 310, duel: 345 };
export const MAP = { key: 'europe', at: [ST.map, 0, 0], width: 60, crop: [8, 18, 36, 44] };
export function geoAt(lon, lat, y = 0.3) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAP.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, y, MAP.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const { smooth } = M, TAU = 2 * Math.PI, T1 = V(), T2 = V();
const UP = V(0, 1, 0);
// a thrown thing along a parabola from A to B, peaking h above: point at t
const arc = (A, B, h, t, out) => out.set(A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t + 4 * h * t * (1 - t), A.z + (B.z - A.z) * t);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: Carthage to Latium ----------
  {
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 2, name: "陸地" });
    const rt = asm('road', root, { title: "從迦太基到拉提姆", sub: "第 4 至 7 卷：迦太基、西西里、庫邁與台伯河" });
    const route = map.growRoute(rt, M.ROUTE, { pal: 'red', r: 0.1, lift: 0.2, name: "特洛伊人的路線" });
    const pl = asm('places', root, { title: "地點", sub: "第 4 至 12 卷發生的地方" });
    M.PLACES.forEach(p => map.pin(pl, ...p.at, { pal: p.trojans ? 'red' : p.book >= 7 ? 'blue' : 'ink', name: p.name, s: 1.8 }));
    labels.push(...M.PLACES.map((p, i) => mark(p.name, () => V(...geoAt(p.at[0] + (i >= 4 ? 0.6 : 0), p.at[1] - (i - 3) * 0.25 * (i >= 3), 1.2)), p.book >= 7 ? 'tick' : 'mark')),
      mark("義大利", () => V(...geoAt(15.8, 41.2, 0.8)), 'board'), mark("西西里", () => V(...geoAt(14.2, 37.5, 0.8)), 'board'), mark("非洲", () => V(...geoAt(9.4, 35.4, 0.8)), 'board'));
    ups.push(s => { const p = M.mapU(M.U(s, 'map')); route.set(Math.max(p.go, 0.005)); route.visible = p.out > 0.3 && p.go > 0.01; });
  }

  // ---------- 5.1: the city stops (4.86-89) ----------
  {
    const X = ST.city;
    const tw = asm('towers', root, { title: "“non coeptae adsurgunt turres”", sub: "開了頭的塔樓不再升高（4.86）" });
    const towers = Array.from({ length: M.TOWERS }, (_, i) => block(tw, 'paper', `一座未完成的塔樓`));
    slab(tw, 16, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "迦太基" });
    const cr = asm('crane', root, { title: "“aequataque machina caelo”", sub: "起重機，高與天齊，閒置懸著（4.89）" });
    const mast = part(cr, box(0.3, 7, 0.3, 0.05), { pal: 'red', name: "起重機", pos: [X + 5.5, 3.5, -1] });
    const boom = new THREE.Group(); boom.position.set(X + 5.5, 7, -1); cr.add(boom);
    part(boom, box(6, 0.25, 0.25, 0.05), { pal: 'red', name: "起重機的吊臂", pos: [-2.5, 0, 0] });
    const load = block(cr, 'base', "一塊懸著的石頭");
    const yo = asm('youth', root, { title: "“non arma iuventus exercet”", sub: "年輕人不再為戰爭操練（4.86-87）" });
    const men = pawns(yo, 8, { pal: 'paper', name: "年輕的迦太基人" });
    ups.push(s => {
      const c = M.clk(s, 'city'), p = M.cityU(M.U(s, 'city'));
      // the towers rise while the work goes on, then stand half-built (4.86-88)
      const u = M.U(s, 'city'), grow = smooth(0, 0.15, u) * (1 - smooth(0.9, 0.98, u));
      towers.forEach((t, i) => { const full = [5, 3.6, 4.4, 3, 4.8][i]; place(t, X - 6 + 2.6 * i, X - 4.6 + 2.6 * i, 0, full * (0.3 + 0.4 * grow), -1.2, 0.2); });
      boom.rotation.y = 0.5 * Math.sin(TAU * c / M.RUN.city) * (1 - p.fall);
      T1.set(-5, 0, 0).applyEuler(boom.rotation).add(boom.position);
      const ly = 6.6 - 3.5 * (1 - p.fall) * (0.5 + 0.5 * Math.sin(TAU * c / M.RUN.city * 2));
      place(load, T1.x - 0.4, T1.x + 0.4, ly - 0.6, ly, T1.z - 0.4, T1.z + 0.4);
      men.begin(); for (let i = 0; i < 8; i++) { const a = TAU * i / 8, r = 1.6; men.put(X - 1 + r * Math.cos(a) * (1 + p.fall), 0, 2.4 + r * Math.sin(a) * 0.6, 1); } men.end();
    });
  }

  // ---------- 5.1: Fama (4.173-197) ----------
  {
    const X = ST.fama;
    const fm = asm('fama', root, { title: "法瑪", sub: "“monstrum horrendum, ingens”：一隻可怕而巨大的怪物（4.181）" });
    const body = new THREE.Group(); body.position.set(X, 0, 0); fm.add(body);
    const torso = part(body, new THREE.SphereGeometry(1, 28, 20), { pal: 'red', name: "法瑪" }); torso.userData.home = null;
    const head = part(body, new THREE.SphereGeometry(0.55, 24, 16), { pal: 'red', name: "法瑪的頭" }); head.userData.home = null;
    const wings = [-1, 1].map(sd => { const w = part(body, box(3.4, 0.12, 1.6, 0.05), { pal: 'paper', name: "“pernicibus alis”：迅捷的翅膀" }); w.userData.home = null; w.sd = sd; return w; });
    const ey = asm('eyes', root, { title: "“tot vigiles oculi”", sub: "眼睛、舌頭、嘴巴、耳朵，和羽毛一樣多的警醒之眼（4.181-183）" });
    const eyes = swarm(ey, new THREE.SphereGeometry(0.09, 10, 8), M.EYES, { pal: 'ink', tone: 'mid', name: "警醒的眼睛", o: [X, 3, 0], r: 8 });
    const tongues = swarm(ey, new THREE.BoxGeometry(0.06, 0.06, 0.4), M.TONGUES, { pal: 'blue', tone: 'mid', name: "舌頭", o: [X, 3, 0], r: 8 });
    // fixed points on the body for eyes and tongues (golden spiral)
    const sp = n => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return V(r * Math.cos(a), y, r * Math.sin(a)); });
    const EP = sp(M.EYES), TP = sp(M.TONGUES);
    const ci = asm('cities', root, { title: "“magnas territat urbes”", sub: "她坐在屋頂和高塔上，讓大城市驚恐（4.186-187）" });
    for (let i = 0; i < 3; i++) slab(ci, 1.4, 1.5 + i, 1.4, [X - 6 + 6 * i, 0.75 + i / 2, -5], { pal: 'base', name: "一座城市的塔樓" });
    let p = M.famaU(0);
    labels.push(live(() => p.grow > 0.4 ? V(X + 3, 6.5, 0) : null, () => "“parva metu primo, mox sese attollit in auras”", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'fama'); p = M.famaU(M.U(s, 'fama'));
      const sc = (0.25 + 2.2 * p.grow) * p.out + 1e-3, y = 1 + 2 * p.grow + 1.2 * p.fly;
      torso.scale.setScalar(sc); torso.position.set(0, y, 0);
      head.scale.setScalar(sc); head.position.set(0.9 * sc, y + 1.1 * sc, 0);
      const flap = 0.5 * Math.sin(TAU * c / M.RUN.fama * 6);
      wings.forEach(w => { w.scale.setScalar(sc); w.position.set(0, y + 0.3 * sc, w.sd * 1.8 * sc); w.rotation.x = w.sd * (0.3 + flap); });
      body.position.x = X - 4 + 8 * p.fly;
      eyes.begin(); EP.forEach(e => eyes.put(body.position.x + e.x * sc * 1.02, y + e.y * sc * 1.02, e.z * sc * 1.02, sc * 0.9)); eyes.end();
      tongues.begin(); TP.forEach(t => tongues.put(body.position.x + t.x * sc * 1.15, y + t.y * sc * 1.15, t.z * sc * 1.15, sc)); tongues.end();
    });
  }

  // ---------- 5.2: the two speeches (4.305-330, 333-361) ----------
  {
    const X = ST.speech;
    const dd = asm('didoSpeech', root, { title: "狄多的演說", sub: "4.305-330：紅色的行以問句結尾" });
    const D = leaf(dd, M.DIDO_SP.map(l => l.text.length), { pos: [X - 5, 0, 0], width: 7, gap: 0.36, name: "狄多的演說", lineName: i => `${M.DIDO_SP[i].n}: ${M.DIDO_SP[i].text}` });
    const ae = asm('aeneasSpeech', root, { title: "埃涅阿斯的回答", sub: "4.333-361：藍色的行訴諸命運、神明、義大利" });
    const A = leaf(ae, M.AEN_SP.map(l => l.text.length), { pos: [X + 5, 0, 0], width: 7, gap: 0.36, name: "埃涅阿斯的回答", lineName: i => `${M.AEN_SP[i].n}: ${M.AEN_SP[i].text}` });
    const dm = M.QUESTIONS.map(() => false), am = M.ITALY.map(() => false);
    labels.push(mark("狄多，4.305-330", () => V(X - 5, D.height + 0.6, 0), 'board'), mark("埃涅阿斯，4.333-361", () => V(X + 5, A.height + 0.6, 0), 'board'),
      mark("“Italiam non sponte sequor”", () => A.at(M.AEN_SP.length - 1).add(V(1.6, 0, 0)), "vec blue"));
    ups.push(s => {
      const p = M.speechU(M.U(s, 'speech'));
      M.QUESTIONS.forEach((i, k) => { const on = p.dido * p.out > k / M.QUESTIONS.length; if (on !== dm[k]) { dm[k] = on; D.mark(i, on ? 'red' : 'paper'); } });
      M.ITALY.forEach((i, k) => { const on = p.aen * p.out > k / M.ITALY.length; if (on !== am[k]) { am[k] = on; A.mark(i, on ? 'blue' : 'paper'); } });
    });
  }

  // ---------- 5.3: Dido's shade (6.450-476) ----------
  {
    const X = ST.shade;
    const gr = asm('grove', root, { title: "“in nemus umbriferum”", sub: "陰暗的樹林，西凱烏斯在那裡回應她的憂慮（6.473-474）" });
    for (let i = 0; i < 7; i++) part(gr, cyl(0.12, 3 + (i % 3) * 0.6, 10), { pal: 'dark', tone: 'lo', name: "樹林裡的一棵樹", pos: [X + 4 + (i % 4) * 1.3, 1.6, -2 + Math.floor(i / 4) * 2.2] });
    const sy = asm('sychaeus', root, { title: "西凱烏斯", sub: "她的第一任丈夫：“coniunx … pristinus”" });
    pawn(sy, { pal: 'paper', name: "西凱烏斯", pos: [X + 7, 0, -0.5], s: 1.8 });
    const di = asm('didoShade', root, { title: "狄多", sub: "“quam si dura silex aut stet Marpesia cautes”：彷彿她是堅硬的燧石或馬爾佩西亞的岩石（6.471）" });
    const dp = pawn(di, { pal: 'red', name: "狄多的亡魂", s: 1.8 }); dp.traverse(o => { if (o.userData) o.userData.home = null; });
    const ae = asm('aeneasShade', root, { title: "埃涅阿斯", sub: "“demisit lacrimas”：他落下淚來（6.455）" });
    const ap = pawn(ae, { pal: 'blue', name: "埃涅阿斯", s: 1.8 }); ap.traverse(o => { if (o.userData) o.userData.home = null; });
    const mo = asm('moon', root, { title: "月亮的明喻", sub: "就像人看見，或以為看見，隔著雲的新月（6.453-454）" });
    part(mo, new THREE.TorusGeometry(0.7, 0.12, 10, 30, Math.PI), { pal: 'paper', name: "新月", pos: [X, 7, -3], rot: [0, 0, -Math.PI / 2] });
    let p = M.shadeU(0);
    labels.push(live(() => p.turn > 0.5 ? V(X + 1, 3.6, 0) : null, () => "“illa solo fixos oculos aversa tenebat”", "vec red"));
    ups.push(s => {
      p = M.shadeU(M.U(s, 'shade'));
      ap.position.set(X - 6 + 3 * p.near, 0, 1); ap.visible = p.out > 0.2;
      dp.position.set(X + 1 + 5 * p.go, 0, 0.6 - 1.4 * p.go); dp.rotation.y = Math.PI * p.turn; dp.visible = p.out > 0.2;
    });
  }

  // ---------- 5.3: the parade of future Romans (6.756-886; required 788-800, 847-853) ----------
  {
    const X = ST.parade, n = M.PARADE.length;
    const pr = asm('parade', root, { title: "英雄的行列", sub: "安喀塞斯向埃涅阿斯展示未來的羅馬人" });
    const ro = pawns(pr, n - 1, { pal: 'paper', name: "未來的羅馬人" });
    const au = asm('augustus', root, { title: "奧古斯都．凱撒", sub: "“hic vir, hic est … aurea condet saecula”：他將再次建立黃金時代（6.791-793）" });
    const ap = pawn(au, { pal: 'red', name: "奧古斯都", s: 1.6 }); ap.traverse(o => { if (o.userData) o.userData.home = null; });
    const an = asm('anchises', root, { title: "安喀塞斯與埃涅阿斯", sub: "父子倆從冥界的一座土丘上觀看" });
    pawn(an, { pal: 'blue', name: "安喀塞斯", pos: [X + 9, 0.6, 3], s: 1.6 }); pawn(an, { pal: 'blue', name: "埃涅阿斯", pos: [X + 10, 0.6, 3], s: 1.6 });
    slab(an, 3.4, 0.6, 2.4, [X + 9.5, 0.3, 3], { pal: 'base', name: "土丘" });
    const ar = asm('artes', root, { title: "“hae tibi erunt artes”", sub: "這些將是你的技藝，羅馬人（6.851-853）" });
    const plaques = M.ARTES.map((t, i) => block(ar, i >= 2 ? 'red' : 'paper', t));
    let p = M.paradeU(0);
    labels.push(...M.ARTES.map((t, i) => live(() => p.arts > 0.5 ? V(X - 6 + 4 * i, 5.6, -2.5) : null, () => t, i >= 2 ? "vec red" : 'mark')),
      live(() => p.march > 0.2 ? ap.position.clone().add(V(0, 1.6, 0)) : null, () => "奧古斯都", "vec red"));
    ups.push(s => {
      p = M.paradeU(M.U(s, 'parade'));
      const head = -10 + 22 * p.march;
      ro.begin(); for (let i = 0; i < n - 1; i++) { const x = head - 1.6 * (n - 1 - i); ro.put(X + x, 0, 0, x > -12 && x < 12 ? p.out : 0); } ro.end();
      ap.position.set(X + head, 0, 0); ap.visible = p.out > 0.2;
      plaques.forEach((m, i) => { const g = p.arts * p.out; place(m, X - 7.5 + 4 * i, X - 4.5 + 4 * i, 4.4, 4.4 + 0.7 * g, -2.8, -2.2); m.visible = g > 0.02; });
    });
  }

  // ---------- 5.4: Turnus and Camilla (7.783-817) ----------
  {
    const X = ST.latium;
    const tu = asm('turnus', root, { title: "圖爾努斯", sub: "“toto vertice supra est”：整個頭頂高出一截（7.784）" });
    pawn(tu, { pal: 'blue', name: "圖爾努斯", pos: [X - 6, 0, 0], s: 2.6 });
    part(tu, new THREE.ConeGeometry(0.35, 0.9, 16), { pal: 'blue', name: "飾有奇美拉的頭盔", pos: [X - 6, 2.2, 0] });
    const sh = part(tu, cyl(0.9, 0.12, 32), { pal: 'paper', name: "畫著伊俄的盾牌", pos: [X - 5.2, 0.9, 0.6], rot: [Math.PI / 2, 0, 0] });
    const fd = asm('field', root, { title: "“intactae segetis per summa … gramina”", sub: "越過未割穀物的頂端，不傷到嫩穗（7.808-809）" });
    Array.from({ length: M.STALKS }, (_, i) => part(fd, cyl(0.03, 1.2, 6), { pal: 'dark', tone: 'lo', name: "一根穀莖", pos: [X - 2 + (i % 12) * 0.8, 0.6, (i >= 12 ? 0.6 : -0.6)] }));
    const ca = asm('camilla', root, { title: "卡米拉", sub: "“bellatrix”：一位戰士，沃爾斯奇少女（7.803-805）" });
    const cp = pawn(ca, { pal: 'red', name: "卡米拉", s: 1.4 }); cp.traverse(o => { if (o.userData) o.userData.home = null; });
    ups.push(s => {
      const u = M.U(s, 'latium'), t = frac2(u * M.RUN_LAPS);
      const x = X - 2.4 + 10 * t;
      cp.position.set(x, 1.2 + 0.15 * Math.abs(Math.sin(TAU * u * 8)), 0); cp.visible = t > 0.02 && t < 0.98;
    });
  }

  // ---------- 5.5: the spear across the Amasenus (11.547-566) ----------
  {
    const X = ST.camilla;
    const rv = asm('amasenus', root, { title: "阿馬塞努斯河", sub: "“summis Amasenus abundans spumabat ripis”：氾濫，水沫漫過兩岸（11.547-548）" });
    slab(rv, 4, 0.2, 10, [X, -0.1, 0], { pal: 'blue', tone: 'lo', name: "阿馬塞努斯河" });
    for (const sd of [-1, 1]) slab(rv, 6, 0.6, 10, [X + sd * 5, 0.3, 0], { pal: 'base', name: sd < 0 ? "近岸" : "對岸" });
    const mb = asm('metabus', root, { title: "梅塔布斯", sub: "她的父親，一位被流放的國王，敵人在身後緊追（11.539-546）" });
    const mp = pawn(mb, { pal: 'paper', name: "梅塔布斯", s: 1.6 }); mp.traverse(o => { if (o.userData) o.userData.home = null; });
    const ja = asm('javelin', root, { title: "長矛", sub: "“huic natam libro et silvestri subere clausam implicat”：他把女兒裹進樹皮，綁在矛上（11.554-555）" });
    const spear = part(ja, cyl(0.06, 3.6, 10), { pal: 'red', tone: 'hi', name: "長矛" }); spear.userData.home = null;
    const babe = part(ja, box(0.5, 0.3, 0.3, 0.1), { pal: 'red', name: "嬰兒卡米拉" }); babe.userData.home = null;
    const di = asm('vow', root, { title: "向黛安娜許的願", sub: "“tibi hanc … ipse pater famulam voveo”：我許願把她獻給你做侍女（11.557-558）" });
    part(di, new THREE.TorusGeometry(0.6, 0.08, 10, 30), { pal: 'blue', name: "黛安娜的恩惠", pos: [X, 6.5, 0], rot: [Math.PI / 2, 0, 0] });
    let p = M.camillaU(0);
    const A = V(X - 5, 1.8, 0), B = V(X + 4.6, 0.9, 0);
    labels.push(live(() => p.throw > 0.1 && p.throw < 0.95 ? V(X, 5.4, 0) : null, () => "“infelix fugit in iaculo stridente Camilla”", "vec red"));
    ups.push(s => {
      p = M.camillaU(M.U(s, 'camilla'));
      arc(A, B, 3.4, p.throw, T1); arc(A, B, 3.4, Math.min(p.throw + 0.02, 1), T2);
      spear.position.copy(T1); T2.sub(T1); if (T2.lengthSq() < 1e-8) T2.set(1, -0.2, 0); spear.quaternion.setFromUnitVectors(UP, T2.normalize());
      babe.position.copy(T1); spear.visible = babe.visible = p.out > 0.2;
      const sw = p.swim, mx = sw < 0.3 ? X - 5.6 : X - 5.6 + 10.6 * smooth(0.3, 1, sw);
      mp.position.set(mx, sw > 0.3 && sw < 0.95 ? -0.4 : 0.6, 0.8); mp.visible = p.out > 0.2;
    });
  }

  // ---------- 5.6: Juno's bargain (12.818-828) ----------
  {
    const X = ST.bargain;
    const ke = asm('keep', root, { title: "朱諾保留的", sub: "“sit Latium, sint Albani per saecula reges, sit Romana potens Itala virtute propago” (12.826-827)" });
    const K = tileRow(ke, M.KEEP, { at: [X - 8, 0, -1.2], cw: 0.26, gap: 0.4, pal: () => 'blue', name: w => w });
    const lo = asm('lose', root, { title: "她讓它墜落的", sub: "“occidit, occideritque sinas cum nomine Troia”：特洛伊已經陷落；讓它連同名字一起繼續陷落（12.828）" });
    const Lr = tileRow(lo, M.LOSE, { at: [X - 8, 0, 1.6], cw: 0.26, gap: 0.4, pal: () => 'red', name: w => w });
    Lr.tiles.forEach(t => { t.userData.home = null; });
    labels.push(...M.KEEP.map((w, i) => mark(w, () => K.at(i, 0.4), "vec blue")), ...M.LOSE.map((w, i) => live(() => Lr.tiles[i].visible ? Lr.at(i, 0.4) : null, () => w, "vec red")));
    ups.push(s => {
      const p = M.bargainU(M.U(s, 'bargain'));
      Lr.tiles.forEach((t, i) => { const d = smooth(i * 0.12, i * 0.12 + 0.5, p.sink); t.position.y = 0.15 - 2.4 * d; t.visible = d < 0.95 && p.out > 0.1; });
    });
  }

  // ---------- 5.7: the duel (12.919-952) ----------
  {
    const X = ST.duel;
    const ae = asm('aeneasDuel', root, { title: "埃涅阿斯", sub: "“telum Aeneas fatale coruscat”：埃涅阿斯揮舞致命的長矛（12.919）" });
    pawn(ae, { pal: 'blue', name: "埃涅阿斯", pos: [X - 7, 0, 0], s: 2.4 });
    const tu = asm('turnusDuel', root, { title: "圖爾努斯", sub: "“humilis supplex”：卑微的乞求者（12.930）" });
    const tp = pawn(tu, { pal: 'paper', name: "圖爾努斯", s: 2.4 }); tp.traverse(o => { if (o.userData) o.userData.home = null; });
    const sh = asm('shield', root, { title: "“clipei extremos septemplicis orbis”", sub: "七層盾牌的邊緣（12.925）" });
    const layers = Array.from({ length: M.LAYERS }, (_, i) => part(sh, cyl(1.1 - 0.04 * i, 0.06, 32), { pal: i % 2 ? 'paper' : 'base', name: `第 ${i + 1} 層，共 ${M.LAYERS} 層`, pos: [X + 1.2 - 0.07 * i, 1.6, 0], rot: [0, 0, Math.PI / 2], ex: [-0.3 * i, 0, 0] }));
    const sp = asm('spearDuel', root, { title: "長矛", sub: "“volat atri turbinis instar”：它像一陣黑色旋風般飛去（12.923）" });
    const spear = part(sp, cyl(0.06, 3, 10), { pal: 'ink', tone: 'hi', name: "長矛" }); spear.userData.home = null;
    const bt = asm('belt', root, { title: "帕拉斯的腰帶", sub: "“infelix umero cum apparuit alto balteus”：不祥的腰帶出現在他高高的肩上（12.941-942）" });
    const belt = part(bt, new THREE.TorusGeometry(0.5, 0.08, 10, 30), { pal: 'red', tone: 'hi', name: "帕拉斯的腰帶" }); belt.userData.home = null;
    let p = M.duelU(0);
    labels.push(live(() => p.pause > 0.2 && p.belt < 0.5 ? V(X - 3, 5, 0) : null, () => "“cunctantem flectere sermo coeperat”", "vec blue"),
      live(() => p.belt > 0.5 ? V(X + 2, 5, 0) : null, () => "“furiis accensus et ira terribilis”", "vec red"));
    ups.push(s => {
      p = M.duelU(M.U(s, 'duel'));
      tp.position.set(X + 2, -0.6 * p.kneel, 0); tp.rotation.z = 0.3 * p.kneel; tp.visible = p.out > 0.2;
      T1.set(X - 6 + 8 * p.fly, 2.2 - 0.6 * p.fly, 0); spear.position.copy(T1); spear.quaternion.setFromUnitVectors(UP, V(1, -0.08, 0).normalize());
      spear.visible = p.fly > 0.01 && p.out > 0.2 && p.fly < 1;
      layers.forEach(l => { l.visible = p.out > 0.2; });
      belt.position.set(X + 2.3, 2.6 - 0.6 * p.kneel, 0.2); belt.scale.setScalar(0.6 + 0.6 * p.belt); belt.visible = p.out > 0.2;
    });
  }

  return { labels, update(s) { for (const f of ups) f(s); } };
}
const frac2 = x => x - Math.floor(x);
