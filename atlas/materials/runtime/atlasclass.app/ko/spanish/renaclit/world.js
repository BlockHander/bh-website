// The figure for El siglo XVI: one scene per idea along +x, the camera flying between them page by page. The century on
// the Atlantic map; Lazarillo as a road of masters, three blows, a locked chest and an empty house, and two curves that
// cross; Tenochtitlan as an island in a lake; the eight omens round a temple; Garcilaso's sonnet as fourteen bars with
// its rhymes tied; Botticelli's Venus beside it. Colour code: red is what the page is about (Lázaro, the conquest route,
// Spain, the city Cortés describes, the omens, the sonnet's A rhyme and its rose); blue the second thing (the masters and
// Vuestra Merced, Mexico, the lake, the honour the reader sees, the B rhyme, the painting's matches). Every loop closes
// on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { verso, estrofas, lazo } from '../verso.js';
import { hexMap, ship, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, frame: 50, bull: 86, hunger: 122, summit: 158, lake: 194, omens: 230, sonnet: 266, venus: 302 };
// the Atlantic map, cropped to Spain and Mexico and centred on the scene (history/maps.js's projection, solved for `at`)
const A = MAPS.atlantic, MW = 60, CROP = [-110, 5, 8, 48];
const MK = MW / ((A.lon[1] - A.lon[0]) * Math.cos(A.ref * Math.PI / 180)), lonC = (A.lon[0] + A.lon[1]) / 2, latC = (A.lat[0] + A.lat[1]) / 2;
export const MAP_AT = [ST.map - ((CROP[0] + CROP[1]) / 2 - lonC) * MW / (A.lon[1] - A.lon[0]), 0, ((CROP[2] + CROP[3]) / 2 - latC) * MK];

const TAU = 2 * Math.PI, { smooth, frac } = M;
// label offsets for the Spanish pins, which stand close together
const PIN_AT = { 'Salamanca': [-3.6, 0.5, 0], Toledo: [0.3, 0.6, 0], Sevilla: [-1.6, -0.6, 0.6] };
let seed = 1554;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18), SPH = new THREE.SphereGeometry(0.5, 20, 14), DOME = new THREE.SphereGeometry(0.5, 24, 12, 0, TAU, 0, Math.PI / 2);

// the poem and prose the leaves stand for (lengths only; the words are in pages.js)
const SONNET = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,",
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;",
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.",
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const PROLOGUE = ["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo", "hiciera más rico si su poder y deseo se conformaran. Y pues V.M.", "escribe se le escriba y relate el caso por muy extenso, parecióme no", "tomalle por el medio, sino por el principio, porque se tenga entera", "noticia de mi persona"];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Spain, the crossing, Mexico; the century's timeline in front ----------
  {
    const X = ST.map;
    const map = hexMap(root, 'atlantic', { at: MAP_AT, width: MW, crop: CROP, graticule: 10, name: "육지" });
    const sp = map.layer(asm('spain', root, { title: 'Spain', sub: "카스티야와 아라곤, 1479년부터 하나의 왕관. 1492년 그라나다 점령" }), { pal: 'red', name: 'Spain', where: t => t.country === 'Spain' });
    const mx = map.layer(asm('mexico', root, { title: 'Mexico', sub: "메히카(아즈텍) 제국, 1519–1521년에 정복" }), { pal: 'blue', name: 'Mexico', where: t => t.country === 'Mexico' });
    sp.all(1); mx.all(1); map.flush();
    const rg = asm('route', root, { title: "교차로", sub: "세비야에서 카리브해로. 1519년 쿠바에서 베라크루스로. 내륙의 테노치티틀란으로" });
    const route = map.growRoute(rg, M.ROUTE, { pal: 'red', r: 0.09, lift: 0.18, name: "정복의 항로" });
    const boat = ship(rg, { s: 1.2, sail: 'red', name: "배" }); boat.userData.home = null;
    const pg = asm('places', root, { title: "이 장의 장소", sub: M.PLACES.map(p => p.name).join(' · ') });
    const pins = M.PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.6 }) }));
    const TZ = 11, tl = timeline(asm('century', root, { title: "이 세기", sub: `${M.TIME.from}–${M.TIME.to}` }), { at: [X, 0, TZ], from: M.TIME.from, to: M.TIME.to, width: 36, step: M.TIME.step });
    M.EVENTS.forEach((e, i) => tl.span(e.y, e.to ?? e.y + 0.6, { pal: e.pal, row: i % 3, name: `${e.y}${e.to ? `–${e.to}` : ''}: ${e.what}`, h: 0.16 }));
    const now = dot(root, { r: 0.22, pal: 'red', name: "해" }); now.userData.home = null;
    let p = M.mapU(0);
    labels.push(...tl.tickLabels(), ...pins.map(({ p: q, g }) => mark(q.name, () => g.top().add(V(...(PIN_AT[q.name] ?? [0.2, 0.3, 0]))), 'mark')),
      // one event at a time, the latest the year has passed, over the year's dot
      ...M.EVENTS.map((e, i) => live(() => p.year >= e.y && (M.EVENTS[i + 1]?.y ?? 1e9) > p.year && p.out < 0.5 ? tl.X(e.y).add(V(0, 0.9, -0.6)) : null, () => `${e.y}${e.to ? `–${e.to}` : ''}: ${e.what}`, e.pal === 'red' ? "vec red" : e.pal === 'blue' ? "vec blue" : 'mark')),
      mark("España", () => map.P(-3, 35.2, 0.4), 'board'), mark("la Nueva España", () => map.P(-103, 25, 1.2), 'board'));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map'));
      const o = 1 - p.out; route.set(p.sail * o);
      boat.visible = p.sail > 0.01 && p.sail < 0.99 && o > 0.5; if (boat.visible) { route.at(p.sail).toArray().forEach((v, i) => boat.position.setComponent(i, v)); T1.copy(route.at(Math.min(p.sail + 0.01, 1))); boat.lookAt(T1); boat.rotateY(-Math.PI / 2); }
      now.position.copy(tl.X(p.year, 0.35));
    });
  }

  // ---------- Lazarillo: the road of masters, and the letter to Vuestra Merced ----------
  {
    const X = ST.frame, x0 = X - 13, dx = 2.6, sx = i => x0 + i * dx;
    const rd = asm('road', root, { title: "일곱 tratado, 일곱 주인", sub: M.MASTERS.map(m => `${m.t}: ${m.who}`).join(' · ') });
    slab(rd, 7 * dx + 1.4, 0.2, 2.2, [x0 + 3 * dx, -0.1, 0], { pal: 'base', tone: 'lo', name: "도로" });
    const ms = asm('masters', root, { title: "주인들", sub: "CED가 요구하는 네 사람이 앞으로 나옵니다" });
    M.MASTERS.forEach((m, i) => { const req = M.REQUIRED.includes(m.t); slab(ms, 1.6, 0.18, 1.2, [sx(i), 0.09, -1.6], { pal: req ? 'paper' : 'base', tone: 'lo', name: `Tratado ${m.t}: ${m.who}` }); pawn(ms, { pal: req ? 'blue' : 'dark', name: `Tratado ${m.t}: ${m.who} (${m.where})`, pos: [sx(i), 0.18, -1.6], s: req ? 1.2 : 0.95, tone: req ? 'mid' : 'lo' }); });
    const lz = asm('lazaro', root, { title: "Lázaro", sub: `토르메스 강에서 톨레도의 관보 낭독인까지` });
    const boy = pawn(lz, { pal: 'red', name: "Lázaro", s: 0.9 }); boy.userData.home = null;
    const lt = asm('letter', root, { title: "편지", sub: "프롤로그: Vuestra Merced가 “el caso”를 물었기 때문에 그는 씁니다" });
    const L = leaf(lt, PROLOGUE.map(l => l.length), { pos: [X + 9.4, 0, -1.6], width: 5.4, gap: 0.42, name: "프롤로그의 마지막 단락", lineName: i => `“${PROLOGUE[i]}”` });
    L.mark(2, 'red');
    const vm = asm('vm', root, { title: "Vuestra Merced", sub: "narratario: 그가 편지를 쓰는 권세 있는 독자" });
    pawn(vm, { pal: 'blue', name: "Vuestra Merced", pos: [X + 13.4, 0, 0.8], s: 1.3 });
    const adult = pawn(lt, { pal: 'red', name: "어른이 되어 글을 쓰는 라사로", pos: [X + 5.6, 0, 0.8], s: 1.3 });
    const ar = arrow(root, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "그는 그에게 씁니다" });
    let p = M.frameU(0);
    labels.push(...M.MASTERS.map((m, i) => mark(`${m.t}`, () => V(sx(i) - 0.15, -0.3, -0.6), 'tick')),
      mark("los amos", () => V(x0 - 1.4, 2.4, -1.6), 'board'), mark("“relate el caso”", () => L.at(2).add(V(0.2, 0, 0)), "vec red"),
      mark("Vuestra Merced", () => V(X + 13.4, -0.5, 1.4), "vec blue"), mark("Lázaro adulto", () => V(X + 5.2, -0.5, 1.4), "vec red"),
      live(() => boy.visible ? boy.position.clone().add(V(0, 1.4, 0)) : null, () => `${M.MASTERS[Math.min(Math.floor(p.walk), 6)].who}`, 'mark'));
    ups.push(s => {
      p = M.frameU(M.U(s, 'frame'));
      const w = Math.min(p.walk, M.MASTERS.length - 0.001), i = Math.floor(w), f = smooth(0.55, 1, frac(w));
      boy.visible = p.out < 0.5 && p.letter < 0.5; boy.position.set(lerp(sx(i), sx(Math.min(i + 1, 6)), f), 0, -0.4);
      setArrow(ar, V(X + 6.3, 1.2, 0.8), V(6.2, 0, 0), p.letter * (1 - p.out));
      adult.scale.setScalar(1.3 * (0.6 + 0.4 * p.letter));
    });
  }

  // ---------- Tratado 1: the stone bull, the jar, the post ----------
  {
    const X = ST.bull, PX = [X - 5.5, X, X + 5.5];
    const tb = asm('bull', root, { title: "돌 황소", sub: "살라망카 밖 다리에서: 첫 번째 교훈" });
    slab(tb, 2.4, 1.2, 1.1, [PX[0], 1.1, -0.6], { pal: 'dark', name: "돌로 만든 황소(살라망카의 verraco)" });
    slab(tb, 2.4, 0.5, 1.1, [PX[0], 0.25, -0.6], { pal: 'base', tone: 'lo', name: "받침대" });
    for (const dz of [-0.3, 0.3]) { const h = part(tb, CONE, { pal: 'dark', name: "뿔", pos: [PX[0] - 1.45, 2.0, -0.6 + dz], rot: [0, 0, 0.9] }); h.scale.set(0.16, 0.6, 0.16); }
    const jr = asm('jar', root, { title: "항아리", sub: "빨대, 그다음 밀랍으로 막은 구멍, 그러고는 눈먼 사람의 복수" });
    const jar = part(jr, cyl(0.38, 0.9, 20, 0.28), { pal: 'blue', name: "“aquel dulce y amargo jarro”" }); jar.userData.home = null;
    const pt = asm('post', root, { title: "기둥", sub: "에스칼로나에서: 라사로의 복수, 그리고 그의 퇴장" });
    part(pt, cyl(0.32, 3.4, 18), { pal: 'paper', name: "광장의 돌 말뚝", pos: [PX[2] + 1.0, 1.7, -0.6] });
    slab(pt, 3.8, 0.06, 1.2, [PX[2] - 0.6, 0.03, 0.6], { pal: 'blue', name: "하천", opacity: 0.4 });
    const cg = asm('ciego', root, { title: "눈먼 사람", sub: "“después de Dios, éste me dio la vida”" });
    const blind = pawn(cg, { pal: 'blue', name: "눈먼 사람", s: 1.6 }); blind.userData.home = null;
    const lg = asm('lazaro1', root, { title: "소년 라사로", sub: "“me cumple avivar el ojo y avisar”" });
    const boy = pawn(lg, { pal: 'red', name: "Lázaro", s: 1.15 }); boy.userData.home = null;
    const hit = arrow(root, 'red', { r: 0.07, head: 0.36, headR: 0.17, name: "타격" });
    let p = M.bullU(0);
    labels.push(...M.BLOWS.map((b, i) => mark(`${b.who} → ${b.to}`, () => V(PX[i] - 1.2, 4.2, 0), i < 2 ? "vec blue" : "vec red")),
      ...M.BLOWS.map((b, i) => live(() => p.step === i && p.hit > 0.3 ? V(PX[i] - 0.6, -0.6, 1.4) : null, () => `“${b.words}”`, 'mark')),
      mark("el toro", () => V(PX[0], 2.6, -0.6), 'board'), mark("el jarro", () => V(PX[1], 2.6, -0.6), 'board'), mark("el poste", () => V(PX[2] + 1, 3.9, -0.6), 'board'));
    ups.push(s => {
      p = M.bullU(M.U(s, 'bull'));
      const x = PX[p.step], h = p.hit;
      if (p.step === 0) { boy.position.set(x - 0.4 - 0.5 * h, 0, 0.2); blind.position.set(x + 1.2, 0, 0.6); setArrow(hit, V(x + 0.8, 1.0, 0.4), V(-1.2, 0, -0.2), h); }
      if (p.step === 1) { boy.position.set(x, 0, 0.3); blind.position.set(x + 1.0, 0, 0.3); setArrow(hit, V(x + 0.2, 2.6, 0.3), V(0, -1.0, 0), h); }
      if (p.step === 2) { blind.position.set(x - 2.2 + 2.6 * smooth(0.2, 0.5, p.k), 0, -0.6); boy.position.set(x + 1.9, 0, 0.4); setArrow(hit, V(x - 0.6, 1.0, -0.6), V(1.0, 0, 0), h); }
      jar.position.set(PX[1] + 0.2, p.step === 1 ? 1.9 - 0.8 * h : 1.6, 0.3); jar.rotation.z = p.step === 1 ? 2.4 * h : 0;
      boy.rotation.y = p.step === 0 ? Math.PI / 2 : 0; blind.rotation.y = -Math.PI / 2;
    });
  }

  // ---------- Tratados 2–3: the priest's locked chest, and the squire's empty house ----------
  {
    const X = ST.hunger, CX = X - 7, SX = X + 6;
    const ch = asm('arcaz', root, { title: "arcaz", sub: "마케다의 사제가 빵을 잠가 둡니다. 열쇠는 그의 망토에" });
    slab(ch, 3.0, 1.4, 1.6, [CX, 0.7, 0], { pal: 'paper', name: "낡은 궤" });
    const lid = slab(ch, 3.1, 0.18, 1.7, [CX, 1.5, 0], { pal: 'dark', name: "잠긴 뚜껑" }); lid.userData.home = null;
    const loaves = swarm(ch, SPH, 6, { pal: 'red', tone: 'mid', name: "bodigo, 봉헌 빵", o: [CX, 1, 0], r: 3 });
    const cl = asm('clerigo', root, { title: "사제", sub: `라사로에게 ${M.ONION_DAYS}일에 양파 하나` });
    pawn(cl, { pal: 'blue', name: "마케다의 사제", pos: [CX - 2.6, 0, 0.6], s: 1.25 });
    const sq = asm('escudero', root, { title: "종자", sub: `“razonable vestido, bien peinado”, ${M.SQUIRE_DAYS}일 동안 한 입도 못 먹음` });
    const front = slab(sq, 3.2, 3.6, 0.2, [SX, 1.8, 1.4], { pal: 'blue', name: "거리가 보는 것: 망토, 칼, 이쑤시개" }); front.userData.home = null;
    slab(sq, 3.4, 0.14, 3.0, [SX, 0.07, -0.2], { pal: 'base', tone: 'lo', name: "집: “lóbrega, triste, obscura”" });
    for (const dx of [-1.6, 1.6]) slab(sq, 0.12, 2.6, 3.0, [SX + dx, 1.3, -0.2], { pal: 'paper', tone: 'lo', name: "빈방", opacity: 0.4 });
    const man = pawn(sq, { pal: 'paper', name: "지푸라기로 이를 쑤시는 종자", pos: [SX, 0, -0.6], s: 1.3 });
    const straw = part(sq, cyl(0.02, 0.5, 6), { pal: 'red', tone: 'hi', name: "“una paja… escarbando los dientes que nada entre sí tenían”", pos: [SX + 0.18, 0.74 * 1.3, -0.4], rot: [0, 0, 1.2] });
    let p = M.hungerU(0);
    labels.push(mark('hambre', () => V(CX - 1.2, 3.4, 0), 'board'), mark('honra', () => V(SX - 1.2, 4.5, 0), 'board'),
      live(() => p.bread > 0.5 && p.out < 0.5 ? V(CX + 1.8, 2.1, 0.6) : null, () => "“toda la laceria del mundo estaba encerrada en éste”", 'mark'),
      live(() => p.cape > 0.1 && p.out < 0.5 ? V(SX + 1.9, 3.6, 1.4) : null, () => 'parecer', "vec blue"),
      live(() => p.cape > 0.6 && p.out < 0.5 ? V(SX + 1.9, 1.0, -0.6) : null, () => "ser: nada", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'hunger'); p = M.hungerU(M.U(s, 'hunger'));
      lid.position.y = 1.5 + 0.5 * Math.sin(Math.PI * p.bread) * (1 - p.out); lid.rotation.z = 0.5 * Math.sin(Math.PI * p.bread);
      loaves.begin(); for (let i = 0; i < 6; i++) loaves.put(CX - 1 + 0.4 * i, 1.0, 0.1 * Math.sin(i * 2), 0.5); loaves.end();
      // the cape wall stands while the street looks, then lowers to show the house: nothing inside
      front.position.y = 1.8 - 1.7 * p.cape; front.scale.y = 1 - 0.95 * p.cape; front.position.y = 1.8 * front.scale.y;
      straw.rotation.z = 1.2 + 0.15 * Math.sin(TAU * c / 4);
      man.position.x = SX + 0.3 * Math.sin(TAU * c / 10);
    });
  }

  // ---------- Tratado 7: "la cumbre de toda buena fortuna", told and judged ----------
  {
    const X = ST.summit, B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 7], y: [0, 5], unit: [2.2, 1.2], grid: [1, 1] });
    const tg = asm('told', root, { title: "라사로가 이야기하는 대로", sub: "강가에서 “la cumbre de toda buena fortuna”까지" });
    const told = liveCurve(B, tg, { pal: 'red', name: "그가 이야기하는 그의 운수" });
    const jg = asm('judged', root, { title: "독자가 판단하는 대로", sub: "빵과 맞바꾼 그의 honra: 아내가 대사제를 섬기는 관보 낭독인" });
    const judged = liveCurve(B, jg, { pal: 'blue', name: "독자가 보는 그의 명예" });
    const top = dot(tg, { r: 0.18, pal: 'red', name: "La cumbre" }); top.userData.home = null;
    const lerpArr = (a, x) => { const i = Math.min(Math.floor(x - 1), a.length - 2); return lerp(a[Math.max(i, 0)], a[Math.max(i, 0) + 1], x - 1 - Math.max(i, 0)); };
    let p = M.summitU(0);
    labels.push(...B.tickLabels({ xName: 'tratado', yName: '' }).filter(l => l.cls !== 'tick' || /^[1-7]$/.test(l.html)),
      live(() => p.told > 0.95 && p.out < 0.5 ? B.P(7, M.TOLD[6]).add(V(-2.4, 0.6, 0)) : null, () => "“la cumbre de toda buena fortuna”", "vec red"),
      live(() => p.judged > 0.95 && p.out < 0.5 ? B.P(7, M.JUDGED[6]).add(V(-1.4, -0.5, 0)) : null, () => "la honra", "vec blue"));
    ups.push(s => {
      p = M.summitU(M.U(s, 'summit')); const o = 1 - p.out;
      const a = 1 + 6 * p.told * o, b = 1 + 6 * p.judged * o;
      told.visible = a > 1.02; if (told.visible) told.set(x => lerpArr(M.TOLD, x), 1, a);
      judged.visible = b > 1.02; if (judged.visible) judged.set(x => lerpArr(M.JUDGED, x), 1, b);
      top.visible = told.visible; top.position.copy(B.P(a - 1 >= 0 ? a : 1, lerpArr(M.TOLD, a), 0.06));
    });
  }

  // ---------- Cortés: Tenochtitlan in the salt lake ----------
  {
    const X = ST.lake, R = 9;
    const lk = asm('lake', root, { title: "소금 호수", sub: "“está fundada en esta laguna salada”: Texcoco" });
    part(lk, cyl(R, 0.12, 64), { pal: 'blue', tone: 'lo', name: "호수(텍스코코)", pos: [X, 0.06, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    const ct = asm('city', root, { title: "Temixtitan", sub: "“tan grande… como Sevilla y Córdoba”" });
    part(ct, cyl(3.0, 0.5, 48), { pal: 'paper', name: "섬 도시", pos: [X, 0.25, 0] });
    const homes = swarm(ct, new THREE.BoxGeometry(0.4, 0.4, 0.4), 70, { pal: 'paper', tone: 'lo', name: "집과 운하", o: [X, 0.7, 0], r: 4 });
    homes.begin(); for (let i = 0; i < 70; i++) { const a = rand() * TAU, r = 1.0 + 1.8 * Math.sqrt(rand()); homes.put(X + r * Math.cos(a), 0.7, r * Math.sin(a), 0.6 + 0.6 * rand()); } homes.end();
    const pyr = asm('templo', root, { title: "템플로 마요르", sub: "중심의 대신전" });
    [1.6, 1.2, 0.8].forEach((w, i) => slab(pyr, w, 0.45, w, [X, 0.72 + i * 0.45, 0], { pal: 'paper', name: "템플로 마요르" }));
    const cw = asm('causeways', root, { title: "네 개의 둑길", sub: "“cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas”" });
    const ways = M.CAUSEWAYS.map(a => block(cw, 'paper', "둑길", { tone: 'mid' }));
    const mk = asm('market', root, { title: "시장 광장", sub: `“tan grande como dos veces la ciudad de Salamanca”; “arriba de sesenta mil ánimas”` });
    slab(mk, 1.6, 0.06, 1.6, [X + 1.5, 0.53, 1.2], { pal: 'red', name: "광장(틀라텔롤코)" });
    const crowd = swarm(mk, TOKEN, M.MARKET_TOKENS, { pal: 'red', tone: 'lo', name: `하루 ${M.CITY.souls.toLocaleString('en-US')}명의 군중(500명당 토큰 하나)`, o: [X + 1.5, 0.6, 1.2], r: 2 });
    const sal = asm('salamanca', root, { title: "두 배의 살라망카", sub: "스페인 독자의 잣대" });
    for (let i = 0; i < 2; i++) slab(sal, 1.1, 0.4, 1.1, [X + 11 + i * 1.3, 0.2, 4], { pal: 'base', name: "살라망카(비교용)" });
    const cn = asm('canoes', root, { title: "카누", sub: "“por la cual andan en sus canoas”" });
    const canoes = swarm(cn, new THREE.BoxGeometry(0.7, 0.14, 0.22), 14, { pal: 'dark', tone: 'lo', name: "카누 한 척", o: [X, 0.2, 0], r: R });
    const narr = pawn(asm('cortes', root, { title: "Cortés", sub: "목격자 화자, 카를 5세에게 씀: “con nuestros propios ojos”" }), { pal: 'red', name: "목격자 코르테스", pos: [X - 11, 0, 4], s: 1.4 });
    let p = M.lakeU(0);
    labels.push(mark("Temixtitan", () => V(X - 1.4, 2.8, 0), 'board'), mark("laguna salada", () => V(X - 7, 0.4, 5.5), "vec blue"),
      mark("살라망카 × 2", () => V(X + 11, 1.0, 4.6), 'tick'), mark("Cortés", () => narr.position.clone().add(V(0, 2.1, 0)), "vec red"),
      ...M.GOODS.map((g, i) => live(() => p.goods > i + 0.5 && p.out < 0.5 ? V(X + 5 + (i % 2) * 2.4, 4.8 - 0.42 * i, 1.2) : null, () => i ? `de ${g},` : `joyas de ${g},`, 'tick')));
    ups.push(s => {
      const c = M.clk(s, 'lake'); p = M.lakeU(M.U(s, 'lake')); const o = 1 - p.out;
      M.CAUSEWAYS.forEach((a, i) => {
        const r = a * Math.PI / 180, L = 3 + (R + 0.5 - 3) * p.ways * o, dx = Math.cos(r), dz = -Math.sin(r);
        ways[i].visible = L > 3.05; ways[i].position.set(X + dx * (3 + L) / 2, 0.2, dz * (3 + L) / 2); ways[i].scale.set(L - 3, 0.18, 0.4); ways[i].rotation.y = r;
      });
      crowd.begin(); const n = Math.round(M.MARKET_TOKENS * smooth(0.3, 0.6, M.U(s, 'lake')) * o);
      for (let i = 0; i < n; i++) crowd.put(X + 1.5 + 0.7 * Math.sin(i * 2.399) * Math.sqrt(i / M.MARKET_TOKENS) * 1.6, 0.6, 1.2 + 0.7 * Math.cos(i * 2.399) * Math.sqrt(i / M.MARKET_TOKENS) * 1.6, 0.5);
      crowd.end();
      canoes.begin(); for (let i = 0; i < 14; i++) { const a = TAU * (i / 14 + c / M.RUN.lake * (i % 2 ? 1 : -1)), r = 4.2 + 3.6 * ((i * 0.37) % 1); canoes.put(X + r * Math.cos(a), 0.2, r * Math.sin(a), 1, new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -a)); } canoes.end();
    });
  }

  // ---------- Visión de los vencidos: the eight omens, then the fallen city ----------
  {
    const X = ST.omens, R = 6;
    const tp = asm('temple', root, { title: "테노치티틀란", sub: "스페인 사람들이 오기 전의 도시, 나우아족 정보 제공자들이 기억한 대로" });
    const steps = [3.6, 2.8, 2.0, 1.2].map((w, i) => slab(tp, w, 0.7, w, [X, 0.35 + i * 0.7, 0], { pal: 'paper', name: "템플로 마요르" }));
    steps.forEach(m => { m.userData.home = null; m.userData.y0 = m.position.y; });
    const om = asm('omens', root, { title: "여덟 전조", sub: "사아군의 정보 제공자들, 12권 1장: 정복 전에 본 징조들" });
    const pillars = M.OMENS.map((o, i) => { const a = TAU * i / 8; return part(om, cyl(0.3, 2.2, 16), { pal: 'paper', name: `전조 ${i + 1}: ${o}`, pos: [X + R * Math.cos(a), 1.1, R * Math.sin(a)] }); });
    const red = shadeMat('red'), plain = shadeMat('paper');
    let p = M.omensU(0);
    labels.push(...M.OMENS.map((o, i) => live(() => p.lit > i + 0.5 && p.out < 0.5 ? pillars[i].position.clone().add(V(0, 1.6, 0)) : null, () => `${i + 1}`, "vec red")),
      live(() => p.fall > 0.5 && p.out < 0.5 ? V(X - 2, 3.6, 0) : null, () => "la ciudad perdida (1521)", "vec blue"));
    ups.push(s => {
      p = M.omensU(M.U(s, 'omens')); const o = 1 - p.out;
      pillars.forEach((m, i) => { m.material = p.lit * o > i + 0.5 ? red : plain; });
      // the temple falls, top step first
      steps.forEach((m, i) => { const f = smooth(0.15 * (3 - i), 0.15 * (3 - i) + 0.55, p.fall * o); m.position.y = m.userData.y0 * (1 - f) + 0.2 * f; m.position.x = X + (i - 1.5) * 1.1 * f; });
    });
  }

  // ---------- Garcilaso, Soneto XXIII: fourteen lines, four stanzas, five rhymes ----------
  {
    const X = ST.sonnet;
    const sn = asm('sonnet', root, { title: "Soneto XXIII", sub: "14개의 endecasílabo: 두 cuarteto와 두 terceto" });
    const P = estrofas(sn, M.SONNET.stanzas, SONNET.map(l => l.length), { pos: [X - 2, 0, 0], width: 6.4, gap: 0.42, name: "Soneto XXIII", lineName: i => `${i + 1}: “${SONNET[i]}”` });
    const rh = asm('rhymes', root, { title: "각운", sub: "ABBA ABBA CDE DCE, 모두 완전 압운: -ena, -esto; -era, -ado, -umbre" });
    const sc = M.SONNET.scheme, pal = ch => ch === 'A' ? 'red' : ch === 'B' ? 'blue' : 'dark';
    const pairs = [];
    for (let i = 0; i < 14; i++) { const j = sc.indexOf(sc[i], i + 1); if (j > 0) pairs.push([i, j, lazo(rh, { pal: pal(sc[i]), name: `운 ${sc[i]}: ${i + 1}행과 ${j + 1}행`, r: 0.03 })]); }
    for (let i = 0; i < 14; i++) if (sc[i] === 'A') P.mark(i, 'red'); else if (sc[i] === 'B') P.mark(i, 'blue');
    const ln = asm('line1', root, { title: "1행의 음절 분석", sub: "en-tan-to-que-de-RO-sa y a-zu-CE-na: 11음절, 강세는 6번째와 10번째" });
    const v = verso(ln, M.SONNET.syl, { pos: [X - 5.8, 0, 3.4], w: 0.62, gap: 0.12, stress: M.STRESS, name: i => `${i + 1}음절` });
    M.STRESS.forEach(k => v.mark(k - 1, 'red'));
    const rs = asm('rose', root, { title: "장미와 눈", sub: "“Marchitará la rosa el viento helado”" });
    const rose = part(rs, SPH, { pal: 'red', name: "장미", pos: [X + 7.4, 1.6, 0.6] }); rose.scale.setScalar(1.1);
    const snow = part(rs, DOME, { pal: 'paper', name: "“cubra de nieve la hermosa cumbre”", pos: [X + 7.4, 1.6, 0.6], mat: fader('paper', 0) }); snow.userData.home = null;
    part(rs, cyl(0.06, 1.2, 8), { pal: 'dark', name: "줄기", pos: [X + 7.4, 0.6, 0.6] });
    const SYL = ["En", 'tan', 'to', 'que', 'de', 'ro', "sa y", 'a', 'zu', 'ce', 'na'];
    let p = M.sonnetU(0);
    labels.push(...SYL.map((t, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? v.at(i).add(V(-0.12, 0.3, 0)) : null, () => t, M.STRESS.includes(i + 1) ? "vec red" : 'tick')),
      ...[...sc].map((ch, i) => live(() => p.rhyme > 0.05 && p.out < 0.5 ? P.at(i).add(V(1.6, 0, 0)) : null, () => ch, ch === 'A' ? "vec red" : ch === 'B' ? "vec blue" : 'tick')),
      mark('cuartetos', () => P.left(1).add(V(-1.6, 0, 0)), 'board'), mark('tercetos', () => P.left(11).add(V(-1.4, 0, 0)), 'board'),
      live(() => p.snow > 0.5 && p.out < 0.5 ? V(X + 6, 3.2, 0.6) : null, () => "carpe diem: “coged…”", "vec red"));
    ups.push(s => {
      p = M.sonnetU(M.U(s, 'sonnet')); const o = 1 - p.out;
      v.show(Math.round(p.count * o));
      pairs.forEach(([i, j, m], k) => m.set(P.at(i), P.at(j), 0.5 + 0.12 * (j - i), smooth(k / pairs.length, k / pairs.length + 0.3, p.rhyme) * o));
      setFade(snow, p.snow * o); snow.scale.setScalar(1.18 * (0.8 + 0.2 * p.snow));
    });
  }

  // ---------- text and art: El nacimiento de Venus beside the sonnet ----------
  {
    const X = ST.venus, PX = X - 5, TX = X + 5;
    const pt = asm('painting', root, { title: "El nacimiento de Venus", sub: `보티첼리, ${M.VENUS.year}; ${M.VENUS.medium}; ${M.VENUS.where}` });
    slab(pt, 7.2, 4.6, 0.14, [PX, 2.6, -0.4], { pal: 'board', tone: 'lo', name: "캔버스" });
    const shell = part(pt, DOME, { pal: 'paper', name: "셸", pos: [PX, 0.75, 0.0], rot: [Math.PI, 0, 0] }); shell.scale.set(2.0, 0.5, 0.9);
    const venus = pawn(pt, { pal: 'paper', name: "바다에서 다 자란 채 태어난 비너스", pos: [PX, 0.8, 0.1], s: 2.2 });
    const hair = part(pt, SPH, { pal: 'red', name: "바람에 날리는 그녀의 금빛 머리카락", pos: [PX + 0.3, 2.1, 0.2] }); hair.scale.set(0.5, 0.9, 0.3); hair.userData.home = null;
    const zw = asm('zephyr', root, { title: "Céfiro", sub: "서풍이 그녀를 해안으로 불어 보내고, 장미가 그와 함께 떨어집니다" });
    const winds = Array.from({ length: 3 }, () => arrow(zw, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "바람" }));
    const roses = swarm(zw, SPH, 10, { pal: 'red', tone: 'lo', name: "떨어지는 장미", o: [PX, 3, 0.3], r: 4 });
    const tx = asm('sonnet2', root, { title: "Soneto XXIII", sub: "같은 이상: 장미와 백합, 바람에 날리는 금빛 머리카락, 봄" });
    const L = estrofas(tx, M.SONNET.stanzas, SONNET.map(l => l.length), { pos: [TX, 0, -0.4], width: 4.6, gap: 0.32, name: "Soneto XXIII", lineName: i => `${i + 1}: “${SONNET[i]}”` });
    const HIT = [0, 7, 8];   // the lines the shared features sit in: rosa y azucena; el viento mueve; primavera
    HIT.forEach(i => L.mark(i, 'red'));
    const links = M.SHARED.map(() => lazo(root, { pal: 'blue', name: "공통된 특징", r: 0.03 }));
    const ART = [V(PX + 1.2, 1.6, 0.3), V(PX + 0.4, 2.4, 0.4), V(PX + 2.6, 2.2, 0.2)];
    let p = M.venusU(0);
    labels.push(mark("보티첼리", () => V(PX - 3.4, 5.4, -0.4), 'board'), mark("Garcilaso", () => V(TX - 2.6, 5.9, -0.4), 'board'),
      ...M.SHARED.map((sh, i) => live(() => p.link > i + 0.6 && p.out < 0.5 ? V(PX + 0.4, -0.5 - 0.55 * i, 0.4) : null, () => `“${sh.text}” · ${sh.art}`, 'mark')));
    ups.push(s => {
      const c = M.clk(s, 'venus'); p = M.venusU(M.U(s, 'venus')); const o = 1 - p.out;
      winds.forEach((a, i) => { const t = frac(c / 5 + i / 3); setArrow(a, V(PX - 3.4 + 2.2 * t, 3.6 - 0.5 * i, 0.4), V(1.2, -0.25, 0), ends(t, 0.2)); });
      roses.begin(); for (let i = 0; i < 10; i++) { const t = frac(c / 10 + i / 10); roses.put(PX - 2.8 + 0.5 * i, 4.4 - 3.4 * t, 0.4 + 0.2 * Math.sin(i), 0.22 * ends(t, 0.15)); } roses.end();
      hair.rotation.z = 0.2 + 0.12 * Math.sin(TAU * c / 5);
      links.forEach((m, i) => m.set(ART[i], L.left(HIT[i]), 1.2, Math.min(Math.max(p.link - i, 0), 1) * o, V(0, 0, 1)));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
