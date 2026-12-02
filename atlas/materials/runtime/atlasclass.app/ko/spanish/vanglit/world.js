// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The century's works
// are pins on a paper map over a timeline; plays are paper stages (../verso.js escenario) with pawns for characters;
// poems are leaves of bars as long as their lines and rows of syllable blocks. Colour code: red is what the page is
// about (the work's subject: the war, Bernarda's rule, the man becoming a dog, Antonio, the stressed syllable, the
// speaker who speaks, the tear, the theme); blue the second thing (what it presses on or is set against: the Cuban
// Revolution, Adela, the guards, the assonance, the public double, the woman who drinks the tear, the period).
// Copyrighted works (Bernarda Alba, Dragún, Neruda, Guillén, Morejón, Burgos) are drawn from their situations only.
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, V } from '../engine/parts.js';
import { leaf, pawn, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { verso, estrofas, lazo, escenario } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, house: 44, dog: 84, road: 124, meter: 164, city: 204, abuelos: 244, mirror: 284, tear: 324, explain: 364 };

const { smooth, frac } = M, TAU = 2 * Math.PI;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18), SPH = new THREE.SphereGeometry(0.5, 20, 14);
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const has = list => t => list.includes(t.country);
const tree = (g, x, z, h, { name = "올리브나무", pal = 'paper' } = {}) => {
  part(g, cyl(0.06 * h, 0.4 * h, 10), { pal: 'dark', tone: 'lo', name, pos: [x, 0.2 * h, z] });
  const c = part(g, SPH, { pal, tone: 'lo', name, pos: [x, 0.62 * h, z] }); c.scale.set(0.55 * h, 0.45 * h, 0.55 * h); return c;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the unit's works on the map, the century's line under it ----------
  {
    const X = ST.map;
    const lg = asm('land', root, { title: "스페인과 아메리카", sub: "이 단원의 여덟 작품이 쓰인 곳" });
    const map = hexMap(lg, 'atlantic', { at: [X, 0, -1.5], width: 48, crop: [-92, 6, -40, 46], graticule: 10, name: "육지" });
    const wg = asm('war', root, { title: "스페인 내전", sub: `${M.WAR[0]}–${M.WAR[1]}년. 로르카가 그라나다 근처에서 총살당함, ${M.LORCA_DIED}년` });
    const SP = map.layer(wg, { pal: 'red', name: `전쟁 중인 스페인, ${M.WAR[0]}–${M.WAR[1]}년`, where: has(['Spain']) });
    const cg = asm('revolution', root, { title: "쿠바 혁명", sub: `${M.REVOLUTION}년부터 집권` });
    const CU = map.layer(cg, { pal: 'blue', name: `${M.REVOLUTION}년 이후의 쿠바`, where: has(['Cuba']) });
    const pg = asm('works', root, { title: "작품", sub: M.WORKS.map(w => `${w.who.split(' ').at(-1)} ${w.year}`).join(' · ') });
    const pins = M.WORKS.map((w, i) => map.pin(pg, ...w.at, { pal: 'ink', s: 1.3 + 0.25 * (i % 2), name: `${w.who}, ${w.what} (${w.year}), ${w.where}` }));
    const tg = asm('century', root, { title: "이 세기", sub: `${M.ERA.from}–${M.ERA.to}` });
    const TZ = map.bounds.z1 + 1.6, tl = timeline(tg, { at: [X, 0, TZ], from: M.ERA.from, to: M.ERA.to, width: 26, step: 5, label: 15, name: "20세기" });
    tl.span(...M.WAR, { pal: 'red', name: `스페인 내전, ${M.WAR[0]}–${M.WAR[1]}년` });
    tl.span(M.REVOLUTION, M.ERA.to, { pal: 'blue', name: `혁명 이후의 쿠바, ${M.REVOLUTION}년부터`, row: 1, h: 0.06 });
    const now = part(tg, TOKEN, { pal: 'red', tone: 'hi', name: "해" }); now.userData.home = null;
    const ticks = swarm(tg, TOKEN, M.WORKS.length, { pal: 'ink', tone: 'mid', name: "작품의 연도", o: [X, 0, TZ], r: 14 });
    let year = M.ERA.from, e = 0;
    const latest = () => [...M.WORKS].reverse().find(w => w.year <= year);
    labels.push(...tl.tickLabels(), live(() => e > 0.3 ? map.P(-90, 44, 0.4) : null, () => `${Math.round(year)}`, 'board'),
      live(() => { const w = latest(); return w && e > 0.3 ? map.P(...w.at, 1.1) : null; }, () => { const w = latest(); return w ? `${w.who}<br><i>${w.what}</i>, ${w.year}` : ''; }, 'mark'),
      live(() => e > 0.3 && year >= M.WAR[0] - 0.5 && year < M.WAR[1] + 4 ? map.P(-14, 40, 0.5) : null, () => "남북 전쟁", "vec red"),
      live(() => e > 0.3 && year >= M.REVOLUTION ? map.P(-80, 19, 0.5) : null, () => "혁명", "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'map'); year = M.mapYear(u); e = ends(u);
      SP.all(e * (year >= M.WAR[0] && year <= M.WAR[1] + 1 ? 1 : 0)); CU.all(e * (year >= M.REVOLUTION ? 0.8 : 0));
      M.WORKS.forEach((w, i) => sc(pins[i], e * smooth(w.year - 1, w.year + 1, year)));
      now.position.copy(tl.X(year, 0.12)); sc(now, 1.6 * e);
      ticks.begin(); M.WORKS.forEach(w => { if (year >= w.year) { const p = tl.X(w.year, 0.1); ticks.put(p.x, p.y, p.z + 0.3, 0.8); } }); ticks.end();
      map.flush();
    });
  }

  // ---------- La casa de Bernarda Alba: the white house, the mother's rule, the daughter at the door ----------
  {
    const X = ST.house;
    const hs = asm('house', root, { title: "집", sub: "3막을 위한 하나의 무대: 하얀 벽, 닫힌 문" });
    const st = escenario(hs, { pos: [X, 0, 0], w: 12, d: 7, wall: 3.6, name: "무대: 베르나르다 집 안의 방" });
    slab(hs, 1.4, 2.6, 0.08, [X + 4.2, st.top + 1.3, -3.3], { pal: 'ink', tone: 'mid', name: "마당과 거리로 난 문", ex: [0, 0, 0.6] });
    for (const dx of [-3.6, -1.2]) slab(hs, 1.0, 1.1, 0.06, [X + dx, st.top + 2.1, -3.3], { pal: 'board', tone: 'lo', name: "벽 높이 있는 창살 달린 창" });
    const pp = asm('pepe', root, { title: "Pepe el Romano", sub: "밖에 있는 남자, 무대에는 나오지 않습니다" });
    const pepe = part(pp, box(0.36, 1.3, 0.36, 0.08), { name: "무대 밖의 페페 엘 로마노", pos: [X + 4.2, 0.65, -5.2], mat: fader('dark', 0.35) });
    const bd = asm('bernarda', root, { title: "Bernarda", sub: `${M.BERNARDA_AGE}, 과부. 그녀는 ${M.MOURNING_YEARS}년의 상을 선포합니다` });
    const bern = pawn(bd, { pal: 'red', name: "Bernarda", pos: [X - 3.6, st.top, 0.6], s: 1.25 }); bern.userData.home = null;
    const cane = part(bern, cyl(0.03, 0.9, 8), { pal: 'ink', tone: 'hi', name: "베르나르다의 지팡이(el bastón): 그녀의 권위", pos: [0.25, 0.45, 0] });
    const ds = asm('daughters', root, { title: "딸들", sub: M.DAUGHTERS.map(([n, a]) => `${n} ${a}`).join(' · ') });
    const sis = M.DAUGHTERS.slice(0, 4).map(([n, a], i) => pawn(ds, { pal: 'paper', name: `${n}, ${a}`, pos: [X - 1.4 + i * 1.1, st.top, -0.8], s: 0.95 }));
    const ad = asm('adela', root, { title: "Adela", sub: `막내(${M.DAUGHTERS[4][1]}세): 초록 드레스, 문, 페페` });
    const adela = pawn(ad, { pal: 'blue', name: "Adela", s: 0.95 }); adela.userData.home = null;
    const A0 = V(X + 3.0, st.top, 0.4), A1 = V(X + 4.2, st.top, -2.6);
    let p = M.houseU(0);
    labels.push(mark("La casa de Bernarda Alba", () => V(X - 6, 5.4, -3.4), 'board'),
      mark("Bernarda", () => bern.position.clone().add(V(-0.6, 1.4, 0)), "vec red"), mark("Adela", () => adela.position.clone().add(V(0.3, 1.3, 0)), "vec blue"),
      mark("하얀 벽", () => V(X - 1, st.top + 3.9, -3.4)), mark("페페: 보이지 않음", () => V(X + 4.6, 1.8, -5.2)),
      live(() => p.cane > 0.5 ? bern.position.clone().add(V(0.8, 1.9, 0)) : null, () => "지팡이: 질서, 침묵", 'mark'));
    ups.push(s => {
      p = M.houseU(M.U(s, 'house'));
      adela.position.lerpVectors(A0, A1, p.go); adela.rotation.y = -0.6 * p.go;
      bern.rotation.y = 0.9 * p.turn; cane.position.y = 0.45 + 0.5 * p.cane; cane.rotation.z = -0.5 * p.cane;
      setFade(pepe, 0.15 + 0.3 * p.go);
    });
  }

  // ---------- Dragún: the man who became a dog ----------
  {
    const X = ST.dog;
    const sg = asm('stage', root, { title: "빈 무대", sub: `배우 ${M.ACTORS}명이 이야기를 들려주고 모든 역을 연기합니다` });
    const st = escenario(sg, { pos: [X, 0, 0], w: 10, d: 6, wall: 3, name: "빈 무대" });
    const ac = asm('actors', root, { title: "다른 배우들", sub: "사장들, 아내, 경비원: 배우마다 여러 역할" });
    for (let i = 0; i < M.ACTORS - 1; i++) pawn(ac, { pal: 'paper', name: i === 2 ? "여자 배우: 아내, 그리고 그 밖의 역" : `배우 ${i + 2}: 사장, 경비원, 서술자`, pos: [X - 3.6 + i * 1.3, st.top, -1.6], s: 0.95 });
    const mn = asm('man', root, { title: "남자(배우 1)", sub: "실직한 그는 죽은 경비견의 일자리를 받아들입니다" });
    const man = new THREE.Group(); man.position.set(X + 0.6, st.top, 0.8); mn.add(man); man.userData.home = null;
    pawn(man, { pal: 'red', name: "개가 되어 가는 남자", s: 1.15 });
    const kn = asm('kennel', root, { title: "개집", sub: "공장 문 앞의 개의 집" });
    slab(kn, 1.4, 0.9, 1.2, [X + 3.4, st.top + 0.45, 0.4], { pal: 'paper', name: "개집" });
    part(kn, CONE, { pal: 'dark', tone: 'lo', name: "개집의 지붕", pos: [X + 3.4, st.top + 1.2, 0.4] }).scale.set(1.9, 0.6, 1.7);
    let p = M.dogU(0);
    labels.push(mark("El hombre que se convirtió en perro", () => V(X - 5, 4.4, -3), 'board'),
      live(() => man.position.clone().add(V(-0.4, 1.8 - p.fall, 0)), () => p.fall < 0.3 ? "일자리를 찾는 남자" : p.fall < 0.8 ? "사람의 급료를 받는 경비원의 개" : "네발로", "vec red"),
      mark("한 배우, 여러 역할", () => V(X - 2.3, st.top + 1.6, -1.6)));
    ups.push(s => { p = M.dogU(M.U(s, 'dog')); man.rotation.z = -1.0 * p.fall; man.position.y = st.top; man.position.x = X + 0.6 + 0.5 * p.fall; });
  }

  // ---------- Prendimiento: the road to Seville, the elm, the five guards ----------
  {
    const X = ST.road;
    const rd = asm('road', root, { title: "세비야로 가는 길", sub: "올리브 숲, 강, 느릅나무" });
    slab(rd, 22, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "시골" });
    slab(rd, 22, 0.06, 1.4, [X, 0.03, 1], { pal: 'paper', tone: 'lo', name: "세비야로 가는 길" });
    slab(rd, 2.2, 0.08, 8, [X - 4, 0.04, 0], { pal: 'board', tone: 'lo', name: "강, “la puso de oro”", ex: [0, 0.3, 0] });
    for (let i = 0; i < 6; i++) tree(rd, X - 9 + i * 3.4, -2.6 - (i % 2) * 0.8, 1.6, { name: "“Las aceitunas aguardan”: 올리브나무" });
    const elm = tree(rd, X + 1.5, -0.6, 3.2, { name: "“bajo las ramas de un olmo”", pal: 'base' });
    const jail = slab(rd, 2.2, 1.8, 2, [X + 9.2, 0.9, -0.4], { pal: 'dark', name: "“el calabozo”", ex: [0, 0.6, 0] });
    const an = asm('antonio', root, { title: "Antonio Torres Heredia", sub: "“hijo y nieto de Camborios”" });
    const ant = pawn(an, { pal: 'red', name: "Antoñito el Camborio" }); ant.userData.home = null;
    const vara = part(ant, cyl(0.025, 1.0, 6), { pal: 'dark', name: "“una vara de mimbre”", pos: [0.22, 0.45, 0], rot: [0, 0, 0.3] });
    const gd = asm('guards', root, { title: "Guardia Civil", sub: `“guardia civil caminera”: 삼각모 ${M.GUARDS}개` });
    const guards = Array.from({ length: M.GUARDS }, (_, i) => { const g = pawn(gd, { pal: 'blue', name: "민병대원 한 명(“los cinco tricornios”)" }); g.userData.home = null; return g; });
    const lemons = swarm(rd, TOKEN, 6, { pal: 'paper', tone: 'mid', name: "“cortó limones redondos”", o: [X - 4, 0.5, 1], r: 3 });
    const A = V(X - 10, 0, 1), B = V(X + 1.4, 0, 1), C = V(X + 8, 0, 1);
    let p = M.roadU(0);
    labels.push(mark("“va a Sevilla a ver los toros”", () => V(X + 7.4, 0.4, 2.6)), mark("느릅나무", () => V(X + 1.5, 3.6, -0.6)), mark("감옥", () => V(X + 9.2, 2.2, -0.4)),
      live(() => ant.visible ? ant.position.clone().add(V(0, 1.2, 0)) : null, () => p.guards < 0.5 ? "자유로운 안토니오, 버드나무 지팡이를 들고" : "Antonio, “sin vara de mimbre”", "vec red"),
      live(() => p.guards > 0.5 && p.out < 0.5 ? guards[0].position.clone().add(V(0, 1.3, 0)) : null, () => "“guardia civil caminera”", "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'road'), u = M.U(s, 'road'); p = M.roadU(u);
      const o = 1 - p.out;
      (p.led > 0 ? T1.lerpVectors(B, C, p.led) : T1.lerpVectors(A, B, p.walk)); ant.position.copy(T1); ant.visible = o > 0.5;
      vara.visible = p.guards < 0.5;
      guards.forEach((g, i) => {
        const a = TAU * i / M.GUARDS, r = 1.1;
        T2.set(B.x + 2.5 + i * 0.5, 0, -1.5).lerp(V(T1.x + r * Math.cos(a), 0, T1.z + r * Math.sin(a)), p.guards);
        g.position.copy(T2); g.visible = p.guards > 0.02 && o > 0.5; g.rotation.y = -a;
      });
      lemons.begin(); for (let i = 0; i < 6; i++) { const t = frac(c / 3 + i / 6); if (p.walk > 0.3 && p.walk < 0.99) { arcAt(V(X - 3, 0.6, 1), V(X - 4.2, 0.08, -1.5 + i * 0.5), 1.2, 0, t, T2); lemons.put(T2.x, T2.y, T2.z, 1.2); } } lemons.end();
    });
  }

  // ---------- the romance's form: eight syllables; ó-o on the even lines ----------
  {
    const X = ST.meter, LX = X - 6;
    const lf = asm('romance', root, { title: "로만세", sub: "로르카, “Prendimiento de Antoñito el Camborio”, 첫 16행" });
    const head = M.ROMANCE.slice(0, 16);
    const L = estrofas(lf, [16], head.map(l => l.length), { pos: [LX, 0, 0], width: 5, gap: 0.42, lineName: i => `“${head[i]}”` });
    const ty = asm('ties', root, { title: "모음운", sub: `짝수 행마다 ${M.ASSONANCE}. 홀수 행은 자유롭습니다(verso blanco)` });
    const ties = M.EVEN.slice(1).map(() => lazo(ty, { pal: 'blue', name: `Rima asonante en ${M.ASSONANCE}` }));
    const ct = asm('count', root, { title: "8음절 시행 세기", sub: M.OCTO.syl.join('-') });
    const row = verso(ct, 8, { pos: [X + 0.5, 2.6, 0], stress: [M.OCTO.stress], name: i => `${i + 1}번째 음절: “${M.OCTO.syl[i]}”` });
    row.mark(M.OCTO.stress - 1, 'red');
    const row2 = verso(ct, 8, { pos: [X + 0.5, 0.6, 0], stress: [M.OCTO2.stress], name: i => `${i + 1}번째 음절: “${M.OCTO2.syl[i]}”` });
    row2.mark(M.OCTO2.stress - 1, 'red');
    let p = M.meterU(0);
    labels.push(mark('octosílabo', () => V(X + 0.4, 4.2, 0), 'board'),
      ...M.OCTO.syl.map((t, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? row.at(i).add(V(-0.12, 0.2, 0.3)) : null, () => t, 'tick')),
      ...M.OCTO2.syl.map((t, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? row2.at(i).add(V(-0.12, 0.2, 0.3)) : null, () => t, 'tick')),
      live(() => p.count > 7.5 && p.out < 0.5 ? row.at(7).add(V(0.9, -0.2, 0)) : null, () => '8', "vec red"),
      ...M.EVEN.map(i => live(() => p.ties > 0.2 && p.out < 0.5 ? L.at(i).add(V(0.25, 0, 0)) : null, () => head[i].replace(/[,.]$/, '').split(' ').at(-1), 'tick')),
      live(() => p.ties > 0.6 ? L.at(15).add(V(0.4, -0.7, 0)) : null, () => `rima asonante: ${M.ASSONANCE}`, "vec blue"));
    ups.push(s => {
      p = M.meterU(M.U(s, 'meter'));
      const k = Math.floor(p.count * (1 - p.out) + 0.001); row.show(k); row2.show(k);
      M.EVEN.forEach(i => L.mark(i, p.ties > 0.05 && p.out < 0.5 ? 'blue' : 'paper'));
      ties.forEach((t, j) => t.set(L.at(M.EVEN[j]).add(V(1.4, 0, 0)), L.at(M.EVEN[j + 1]).add(V(1.4, 0, 0)), 0.5, smooth(j / 7, (j + 1) / 7, p.ties) * (1 - p.out)));
    });
  }

  // ---------- Neruda: a man walking through the city's shops, tired of being a man ----------
  {
    const X = ST.city;
    const ct = asm('street', root, { title: "도시", sub: "양복점, 영화관, 이발소, 병원: 시의 목록" });
    slab(ct, 20, 0.2, 7, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "거리" });
    for (let i = 0; i < M.SHOPS; i++) for (const z of [-2.4, 2.4]) {
      const h = 1.8 + 1.4 * ((i * 7 + (z > 0 ? 3 : 0)) % 5) / 4;
      slab(ct, 2.2, h, 1.6, [X - 7.2 + i * 2.4, h / 2, z], { pal: z < 0 ? 'paper' : 'base', tone: 'lo', name: ["양복점", "영화관", "이발소", "병원", "정형외과 용품점", "진열창", "출입구"][i] });
    }
    const wk = asm('walker', root, { title: "화자", sub: "“Sucede que me canso de ser hombre.”" });
    const man = pawn(wk, { pal: 'red', name: "걷고 있는 화자" }); man.userData.home = null;
    const an = asm('anaphora', root, { title: "수미상관 반복", sub: "행마다 같은 식으로 시작함" });
    const bars = Array.from({ length: M.ANAPHORA }, (_, i) => slab(an, 2.4, 0.26, 0.3, [X - 11.6, 0.4 + i * 0.5, 0], { pal: 'red', name: "“Sucede que …”, 다시" }));
    let p = M.cityU(0);
    labels.push(mark("Walking around", () => V(X - 9, 4.4, -2.4), 'board'), mark("“Sucede que …”", () => V(X - 12.6, 3.4, 0), "vec red"),
      live(() => man.position.clone().add(V(0, 1.3, 0)), () => p.walk < 0.5 ? "자유시, 긴 행" : "enumeración: 가게가 줄줄이", 'mark'));
    ups.push(s => {
      p = M.cityU(M.U(s, 'city'));
      man.position.set(X - 8 + 16 * p.walk, 0, 0.3); man.rotation.y = 0; man.scale.setScalar(1 - 0.25 * p.walk);
      bars.forEach((b, i) => { b.visible = p.walk * (1 - p.out) > i / M.ANAPHORA; });
    });
  }

  // ---------- Guillén's two grandfathers; Morejón's woman climbing through Cuba's history ----------
  {
    const X = ST.abuelos, GX = X - 6, MX = X + 3;
    const gb = asm('grandfathers', root, { title: "두 할아버지", sub: "기옌, 1934: 화자 안에서 만나는 아프리카인과 스페인인" });
    const g1 = pawn(gb, { pal: 'dark', name: "아프리카인 할아버지", s: 1.1 }); g1.userData.home = null;
    const g2 = pawn(gb, { pal: 'paper', name: "스페인인 할아버지", s: 1.1 }); g2.userData.home = null;
    const sp = asm('poet', root, { title: "화자", sub: "둘을 모두 보는 사람" });
    pawn(sp, { pal: 'blue', name: "화자, 그들의 손자", pos: [GX, 0, 1.2] });
    slab(gb, 7, 0.2, 5, [GX, -0.1, 0], { pal: 'base', tone: 'lo', name: 'Cuba' });
    const mw = asm('woman', root, { title: "“Mujer negra”의 여인", sub: "모레혼, 1979: 그녀의 “나”가 쿠바의 여러 세기를 가로지릅니다" });
    const steps = M.STEPS.map((n, i) => slab(mw, 1.6, 0.5 * (i + 1), 2, [MX + i * 1.6, 0.25 * (i + 1), 0], { pal: i === M.STEPS.length - 1 ? 'blue' : 'paper', tone: 'lo', name: n }));
    const her = pawn(mw, { pal: 'red', name: "“나”라고 말하는 여인" }); her.userData.home = null;
    let p = M.abuelosU(0);
    labels.push(mark("Balada de los dos abuelos", () => V(GX - 3.4, 3.6, -2), 'board'), mark("Mujer negra", () => V(MX, 4.6, -2), 'board'),
      mark("African", () => g1.position.clone().add(V(-0.5, 1.5, 0)), 'tick'), mark("에스파냐어", () => g2.position.clone().add(V(0, 1.5, 0)), 'tick'),
      ...M.STEPS.map((n, i) => live(() => p.climb > i + 0.4 && p.out < 0.5 ? V(MX + i * 1.6 - 0.6, 0.5 * (i + 1) + 0.05, 1.3) : null, () => n, 'tick')));
    ups.push(s => {
      p = M.abuelosU(M.U(s, 'abuelos'));
      g1.position.set(GX - 2.6 + 1.6 * p.meet, 0, -0.6); g2.position.set(GX + 2.6 - 1.6 * p.meet, 0, -0.6); g1.rotation.y = -0.5; g2.rotation.y = 0.5;
      const k = Math.min(Math.floor(p.climb), M.STEPS.length - 1), f = p.climb - Math.floor(p.climb);
      const top = i => 0.5 * (i + 1);
      her.position.set(MX + k * 1.6 + (f > 0.7 && k < M.STEPS.length - 1 ? 1.6 * smooth(0.7, 1, f) : 0), top(k) + (f > 0.7 && k < M.STEPS.length - 1 ? 0.5 * smooth(0.7, 1, f) : 0), 0);
      her.visible = p.out < 0.5;
    });
  }

  // ---------- Julia de Burgos: “yo” and “tú” across a mirror ----------
  {
    const X = ST.mirror;
    const mg = asm('glass', root, { title: "거울", sub: "desdoblamiento: 둘로 갈라진 한 여인" });
    part(mg, box(0.08, 3.6, 5, 0.02), { name: "거울", pos: [X, 1.8, 0], mat: fader('board', 0.45) });
    slab(mg, 12, 0.2, 7, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "바닥" });
    const pub = asm('public', root, { title: "“Tú”", sub: "다른 사람들이 보는 훌리아 데 부르고스: 아내, 숙녀, 소유된 사람" });
    const tu = pawn(pub, { pal: 'blue', name: "“Tú”: 사회적 자아", pos: [X + 2.4, 0, 0], s: 1.1 });
    const ties = swarm(pub, TOKEN, 3, { pal: 'dark', tone: 'mid', name: "남편, 가족, 사회", o: [X + 2.4, 0.8, 0], r: 2 });
    ties.begin(); [[0.7, 1.0, 0.5], [-0.6, 0.9, 0.6], [0.2, 1.4, -0.7]].forEach(([dx, y, dz]) => ties.put(X + 2.4 + dx, y, dz, 1.3)); ties.end();
    const ess = asm('self', root, { title: "“Yo”", sub: "시를 말하는 시인의 참된 자아" });
    const yo = pawn(ess, { pal: 'red', name: "“Yo”: 시인", s: 1.1 }); yo.userData.home = null;
    let p = M.mirrorU(0);
    labels.push(mark("A Julia de Burgos", () => V(X - 5, 4.6, -2), 'board'), mark("“tú”: 세상이 보는 것", () => V(X + 3.2, 2.2, 0), "vec blue"),
      live(() => yo.position.clone().add(V(-0.8, 1.6, 0)), () => "“yo”: 말하는 목소리", "vec red"));
    ups.push(s => { p = M.mirrorU(M.U(s, 'mirror')); yo.position.set(X - 3.4 + 2.2 * p.step, 0, 0); yo.scale.setScalar(1.1 + 0.15 * p.step); });
  }

  // ---------- Storni: men of steel, one tear, the weight of centuries ----------
  {
    const X = ST.tear, LX = X - 7.5;
    const lf = asm('peso', root, { title: "“Peso ancestral”", sub: "스토르니, 1919: 11, 11, 11, 5음절의 세 연" });
    const lines = M.PESO.filter(l => l);
    const L = estrofas(lf, [4, 4, 4], lines.map(l => l.length), { pos: [LX, 0, 0], width: 4.6, gap: 0.42, lineName: i => `“${lines[i]}”` });
    [3, 7, 11].forEach(i => L.mark(i, 'blue'));
    const an = asm('ancestors', root, { title: "혈통의 남자들", sub: "“no lloró mi padre … no lloró mi abuelo”: “Eran de acero.”" });
    slab(an, 3.6, 0.4, 2, [X - 1.4, 0.2, -1.2], { pal: 'dark', name: "“Eran de acero.”" });
    for (let i = 0; i < M.ANCESTORS; i++) pawn(an, { pal: 'dark', name: ["아버지", "할아버지", "“los hombres de mi raza”"][i], pos: [X - 2.6 + i * 1.2, 0.4, -1.2], s: 1.05 });
    const mn = asm('tu', root, { title: "“Tú”", sub: "자기 집안 남자들은 울지 않았다고 말하면서 우는 남자" });
    const tu = pawn(mn, { pal: 'paper', name: "“Tú”", pos: [X + 1.4, 0, 0.4], s: 1.1 });
    const wm = asm('speaker', root, { title: "화자", sub: "“Débil mujer, pobre mujer que entiende”" });
    const her = new THREE.Group(); her.position.set(X + 3.4, 0, 0.6); wm.add(her); pawn(her, { pal: 'blue', name: "화자" }); her.userData.home = null;
    const vaso = part(wm, cyl(0.12, 0.2, 14, 0.09), { pal: 'paper', tone: 'hi', name: "“otro vaso / Así pequeño”: 그녀 입의 잔", pos: [X + 3.0, 0.68, 0.9] }); vaso.userData.home = null;
    const td = asm('tear', root, { title: "눈물", sub: "“más veneno / Yo no he bebido nunca”" });
    const tear = part(td, SPH, { pal: 'red', tone: 'hi', name: "눈물" }); tear.scale.setScalar(0.18); tear.userData.home = null;
    const weight = block(td, 'red', "“Dolor de siglos”: 그녀가 견딜 수 없는 무게", { opacity: 0.85 });
    let p = M.tearU(0);
    labels.push(mark("pie quebrado: 5음절", () => L.left(3).add(V(-3.2, 0, 0)), "vec blue"), mark("“Eran de acero.”", () => V(X - 1.4, 2.2, -1.2)),
      live(() => tear.visible ? tear.position.clone().add(V(0.3, 0.2, 0)) : null, () => "눈물", "vec red"),
      live(() => p.weigh > 0.3 && p.out < 0.5 ? V(X + 3.6, 3.4, 0.6) : null, () => "“todo su peso”", "vec red"));
    ups.push(s => {
      p = M.tearU(M.U(s, 'tear'));
      const o = 1 - p.out;
      arcAt(V(X + 1.45, 1.35, 0.6), V(X + 3.0, 0.82, 0.9), 0.6, 0, p.fall, T1); tear.position.copy(T1); tear.visible = p.fall > 0.01 && p.fall < 0.99 && o > 0.5;
      const w = p.weigh * o, top = 3.2 - 1.85 * w;
      weight.visible = w > 0.01; place(weight, X + 2.9, X + 3.9, top, top + 0.6, 0.1, 1.1);
      her.scale.set(1, 1 - 0.25 * smooth(0.7, 1, p.weigh) * o, 1);
    });
  }

  // ---------- explaining a text: three clues → the period and the author → the theme ----------
  {
    const X = ST.explain, LX = X - 9;
    const lf = asm('excerpt', root, { title: "발췌문", sub: "로만세의 셋째와 넷째 부분: 체포" });
    const ex = M.ROMANCE.slice(25, 40).filter(l => l);
    const L = leaf(lf, ex.map(l => l.length), { pos: [LX, 0, 0], width: 5.2, gap: 0.42, lineName: i => `“${ex[i]}”` });
    const CL = [{ line: 3, what: "8음절 시행, ó-o: 로만세" }, { line: 10, what: "gitanos와 Guardia Civil" }, { line: 12, what: "떨리는 칼: 놀라운 이미지" }];
    CL.forEach(c => L.mark(c.line, 'red'));
    const cg = asm('clues', root, { title: "단서들", sub: "형식, 세계, 이미지" });
    const cubes = CL.map(() => block(cg, 'red', "단서 하나"));
    const pg = asm('period', root, { title: "시대와 저자", sub: "1920년대의 전위주의. 로르카, Romancero gitano(1928)" });
    const pb = block(pg, 'blue', "시대와 저자");
    const tg = asm('theme', root, { title: "주제", sub: "las relaciones de poder: 국가에 꺾인 자존심 센 남자" });
    const tb = block(tg, 'red', "주제");
    const a1 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "그러므로" }), a2 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "그러므로" });
    const tok = swarm(cg, TOKEN, 1, { pal: 'red', tone: 'hi', name: "진행 중인 단서", o: [X, 2, 0], r: 10 });
    const DX = X + 0.4, PX = X + 3.6, TX = X + 7, cube = i => V(DX, 0.35 + i * 0.75, 0.3);
    let p = M.explainU(0);
    labels.push(mark('clues', () => V(DX - 0.6, 3.2, 0), 'board'), mark("시대 · 저자", () => V(PX - 1.2, 3.2, 0), 'board'), mark('theme', () => V(TX - 0.6, 3.2, 0), 'board'),
      ...CL.map((c, i) => live(() => p.go > i + 0.8 && p.out < 0.5 ? cube(i).add(V(-0.75, 0, 0.6)) : null, () => c.what, 'tick')),
      live(() => p.period > 0.6 && p.out < 0.5 ? V(PX, -0.4, 1.2) : null, () => "로르카 · vanguardias, 1928", "vec blue"),
      live(() => p.theme > 0.6 && p.out < 0.5 ? V(TX - 0.6, -1.0, 1.2) : null, () => "권력과 주변부", "vec red"));
    ups.push(s => {
      p = M.explainU(M.U(s, 'explain'));
      const o = 1 - p.out;
      tok.begin();
      CL.forEach((c, i) => {
        const t = Math.min(Math.max(p.go - i, 0), 1) * o, at = cube(i);
        if (t > 0.02 && t < 0.8) { arcAt(L.at(c.line), at, 1.6, 1.4, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.4); }
        const g = smooth(0.75, 1, t); cubes[i].visible = g > 0.01; place(cubes[i], at.x - 0.6 * g, at.x + 0.6 * g, at.y - 0.3 * g, at.y + 0.3 * g, -0.3, 0.3 + 0.6 * g);
      });
      tok.end();
      const f = p.period * o, k = p.theme * o;
      pb.visible = f > 0.01; place(pb, PX - 0.9, PX + 0.9, 0, 2.4 * f + 0.001, -0.6, 0.6);
      tb.visible = k > 0.01; place(tb, TX - 1.1, TX + 1.1, 0, 2.6 * k + 0.001, -0.7, 0.7);
      setArrow(a1, V(DX + 0.75, 1.1, 0.3), V(PX - DX - 1.8, 0, 0), f); setArrow(a2, V(PX + 1.0, 1.1, 0.3), V(TX - PX - 2.2, 0, 0), k);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
