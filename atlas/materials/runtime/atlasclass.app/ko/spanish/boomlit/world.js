// The figure for El Boom latinoamericano: one scene per work, spread along +x, the camera flying between them page by page.
// Every work here is under copyright, so the figures carry the stories' shapes (doubles, journeys, two planes, a town's gaze)
// rather than their words. Colour code: red is what the page is about (the lit country and work, the public “Borges”,
// the criollo grandfather and the plain, the carried son, the living statue, the jungle plane, the mother, the drowned man,
// Belisa's two words, the marked device); blue the second thing (the Boom decade, the private “yo”, the city, the father,
// the water, the city plane, the daughter, the repainted village, the colonel, the theme it serves). Every loop closes on
// its scene's run (model.js RUN).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { estrofas, lazo } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { boom: 0, borges: 60, sur: 100, perros: 140, chac: 180, noche: 220, siesta: 260, ahogado: 300, palabras: 340, compara: 380 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V(), T2 = V();
const SPH = new THREE.SphereGeometry(0.5, 20, 14), RING = new THREE.TorusGeometry(1, 0.035, 8, 48);
// a polyline as a function of t in 0..1 (by length)
const path = pts => {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return (t, out) => { const d = Math.min(Math.max(t, 0), 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); };
};
const show = (o, k) => { o.visible = k > 0.01; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the authors' countries on the map of the Americas; the works on a timeline ----------
  {
    const X = ST.boom;
    const mp = asm('map', root, { title: "라틴아메리카", sub: "이 단원의 작가들이 글을 쓴 곳" });
    const map = hexMap(mp, 'americas', { at: [X, 0, -3], width: 24, crop: [-118, -34, -56, 33], graticule: 10, name: "육지" });
    const countries = [...new Set(M.WORKS.map(w => w.country))];
    const cl = asm('countries', root, { title: "작가들의 나라", sub: countries.join(', ') });
    const layers = Object.fromEntries(countries.map(c => [c, map.layer(cl, { pal: 'red', name: c, lift: 0.5, grow: 0, where: t => t.country === c })]));
    const pn = asm('pins', root, { title: "장소들", sub: [...new Set(M.WORKS.map(w => w.city))].join(' · ') });
    const seen = new Set();
    for (const w of M.WORKS) if (!seen.has(w.city)) { seen.add(w.city); map.pin(pn, ...w.place, { pal: 'ink', name: w.city, s: 2.2 }); }
    const tlA = asm('timeline', root, { title: "연도별 작품", sub: `${M.TL.from}–${M.TL.to}. 붐의 십 년은 파란색` });
    const tl = timeline(tlA, { at: [X, 0, 14], from: M.TL.from, to: M.TL.to, width: 24, step: 5, label: 10, name: "그 해들" });
    tl.span(M.BOOM.from, M.BOOM.to, { pal: 'blue', name: "붐: 1960년대", row: -1, h: 0.14 });
    const ticks = M.WORKS.map((w, i) => { const m = part(tlA, box(0.16, 0.7, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: `${w.title} (${w.year})`, pos: [tl.X(w.year).x, 0.45, 14 + 0.24 * (i % 2)] }); return m; });
    const litMat = shadeMat('red'), offMat = shadeMat('paper');
    let k = 0;
    labels.push(...tl.tickLabels(), mark("붐", () => tl.X(M.BOOM.from + 5, 0.3).add(V(-0.6, 0, -0.9)), "vec blue"),
      live(() => ticks[k].position.clone().add(V(0, 0.7, 0)), () => `“${M.WORKS[k].title}” · ${M.WORKS[k].year}`, "vec red"),
      live(() => map.P(...M.WORKS[k].place, 1.6), () => `${M.WORKS[k].author}`, 'mark'),
      mark("Ciudad de México", () => map.P(-99.1, 19.4, 0.6).add(V(1.2, 0, 0.3)), 'tick'), mark("부에노스아이레스", () => map.P(-58.4, -34.6, 0.6).add(V(1.4, 0, 0)), 'tick'));
    ups.push(s => {
      k = M.boomK(M.U(s, 'boom'));
      const c = M.WORKS[k].country, u = frac(M.U(s, 'boom') * M.WORKS.length), e = smooth(0, 0.15, u) * (1 - smooth(0.88, 1, u));
      for (const [n, L] of Object.entries(layers)) L.all(n === c ? Math.max(e, 0.001) : 0);
      ticks.forEach((m, i) => { m.material = i === k ? litMat : offMat; });
      map.flush();
    });
  }

  // ---------- “Borges y yo”: the tastes pass from the private “yo” to the public “Borges”; the page between them ----------
  {
    const X = ST.borges, YX = X - 5, BX = X + 5;
    const yo = asm('yo', root, { title: "“yo”", sub: "부에노스아이레스를 걷고 살아가는 사적인 자아" });
    slab(yo, 3.4, 0.2, 3.4, [YX, 0.1, 0], { pal: 'base', tone: 'lo', name: "사적인 터전" });
    pawn(yo, { pal: 'blue', name: "Yo, 살아가는 사람", pos: [YX, 0.2, 0], s: 1.6 });
    const bo = asm('borges', root, { title: "“Borges”", sub: "공적인 작가: 인명사전에 실린 이름" });
    slab(bo, 2.4, 1.6, 2.4, [BX, 0.8, 0], { pal: 'paper', tone: 'lo', name: "받침대: 명성" });
    pawn(bo, { pal: 'red', name: "Borges, 작가", pos: [BX, 1.6, 0], s: 2.2 });
    const pg = asm('pagina', root, { title: "이 페이지", sub: "둘 중 한 사람이 썼지만 서술자는 누구인지 말하지 못한다" });
    const L = leaf(pg, [44, 52, 38, 50, 46, 30, 48, 20], { pos: [X, 0, -1.2], width: 2.6, gap: 0.36, name: "쪽", lineName: () => "페이지의 한 줄" });
    const tk = asm('gustos', root, { title: "취향들", sub: M.TASTES.join(', ') });
    const toks = swarm(tk, TOKEN, M.TASTES.length, { pal: 'blue', tone: 'hi', name: "취향 하나", o: [X, 2, 0], r: 8 });
    const at = (i, side) => V(side + 1.4 * Math.cos(i * 1.05), side === YX ? 0.6 + 0.25 * i : 3.4 + 0.25 * i, 1.4 * Math.sin(i * 1.05));
    const q = asm('pregunta', root, { title: "마지막 줄", sub: "“No sé cuál de los dos escribe esta página.”" });
    const qm = part(q, RING, { pal: 'red', tone: 'hi', name: "둘 중 누구?", rot: [0, 0, 0], pos: [X, L.height + 0.8, -1.2] }); qm.userData.home = null; qm.scale.setScalar(0.5);
    let p = M.borgesU(0);
    labels.push(mark('yo', () => V(YX, 2.0, 0), "vec blue"), mark("Borges", () => V(BX, 4.4, 0), "vec red"),
      ...M.TASTES.map((t, i) => live(() => p.go > i + 0.9 && p.out < 0.5 ? at(i, BX).add(V(0.3, 0.3, 0)) : null, () => t, 'tick')),
      live(() => p.page > 0.5 && p.out < 0.5 ? V(X, L.height + 1.6, -1.2) : null, () => "“No sé cuál de los dos escribe esta página.”", 'qmark'));
    ups.push(s => {
      p = M.borgesU(M.U(s, 'borges'));
      const o = 1 - p.out;
      toks.begin();
      M.TASTES.forEach((_, i) => { const t = Math.min(Math.max(p.go - i, 0), 1); arcAt(at(i, YX), at(i, BX), 2.4, 1.2, t, T1); toks.put(T1.x, T1.y, T1.z, 1.6 * o); });
      toks.end();
      const g = p.page * o; qm.visible = g > 0.01; qm.scale.setScalar(Math.max(0.5 * g, 1e-3)); qm.rotation.y = TAU * frac(M.clk(s, 'borges') / 8);
    });
  }

  // ---------- “El Sur”: two grandfathers; Dahlmann's way from the library to the plain; the dream reading over it ----------
  {
    const X = ST.sur;
    const lg = asm('linajes', root, { title: "두 혈통", sub: `요하네스 달만(${M.SUR.arrived}년 도착) · 국경에서 죽은 프란시스코 플로레스` });
    slab(lg, 1.0, 2.6, 1.0, [X - 10, 1.3, -3.5], { pal: 'blue', name: "독일인 목사 요하네스 달만: 유럽 쪽 혈통" });
    slab(lg, 1.0, 2.6, 1.0, [X - 8.4, 1.3, -3.5], { pal: 'red', name: "국경에서 창에 찔린 군인 프란시스코 플로레스: 달만이 택한 criollo 혈통" });
    const ci = asm('ciudad', root, { title: "부에노스아이레스", sub: "도서관, 요양원: 도시" });
    slab(ci, 7, 0.2, 5, [X - 6.5, 0.1, 1], { pal: 'base', tone: 'lo', name: "도시" });
    slab(ci, 2, 1.4, 1.4, [X - 8, 0.9, 1.6], { pal: 'blue', name: "칼레 코르도바의 도서관" });
    slab(ci, 2, 1.8, 1.4, [X - 4.8, 1.1, -0.4], { pal: 'blue', name: "요양원" });
    const tr = asm('tren', root, { title: "남쪽으로 가는 기차", sub: "도시를 벗어나 과거 속으로" });
    const rail = rod(tr, { r: 0.05, pal: 'ink', tone: 'mid', name: "남쪽으로 가는 철도" }); setRod(rail, V(X - 3, 0.05, 1.2), V(X + 4, 0.05, 1.2));
    const ll = asm('llanura', root, { title: "평원", sub: "almacén, 가우초, 칼: 남쪽" });
    slab(ll, 9, 0.12, 6, [X + 7.5, 0.06, 1], { pal: 'red', tone: 'lo', name: "평원" });
    slab(ll, 1.6, 1.0, 1.2, [X + 5.2, 0.62, -0.6], { pal: 'paper', name: "almacén" });
    const knife = part(ll, box(0.9, 0.05, 0.1, 0.01), { pal: 'ink', tone: 'hi', name: "늙은 가우초가 그에게 던져 주는 단검", pos: [X + 7.4, 0.3, 1.8] }); knife.userData.home = null;
    const da = asm('dahlmann', root, { title: "후안 달만", sub: `사서, ${M.SUR.year}` });
    const man = pawn(da, { pal: 'paper', name: "후안 달만", s: 1.2 });
    const walk = path([V(X - 8, 0.2, 3), V(X - 4.8, 0.2, 1.2), V(X - 3, 0.2, 1.6), V(X + 4, 0.2, 1.6), V(X + 5.2, 0.12, 0.6), V(X + 8.6, 0.12, 2.2)]);
    const dr = asm('sueno', root, { title: "꿈으로 읽기", sub: "어쩌면 그는 요양원을 떠난 적이 없다" });
    const dome = part(dr, new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'blue', tone: 'faint', name: "어쩌면 전부 요양원에서 꾼 꿈", mat: fader('blue', 0) });
    dome.userData.home = null; dome.scale.set(8.6, 3.2, 4.6); dome.position.set(X + 3.4, 0, 1);
    const tie = rod(dr, { r: 0.04, pal: 'blue', tone: 'mid', name: "요양원과 평원" });
    let p = M.surU(0);
    labels.push(mark("la biblioteca", () => V(X - 8, 2.0, 2.6), 'tick'), mark("el sanatorio", () => V(X - 4.8, 2.4, 0), 'tick'), mark("el almacén", () => V(X + 5.2, 1.6, -0.2), 'tick'),
      mark("la ciudad · civilización", () => V(X - 6.5, -0.6, 4.2), "vec blue"), mark("la llanura · barbarie", () => V(X + 7.5, -0.6, 4.6), "vec red"),
      mark("달만", () => V(X - 10, 3.0, -3.5), 'tick'), mark("Flores", () => V(X - 8.4, 3.0, -3.5), 'tick'),
      live(() => p.dream > 0.5 && p.out < 0.5 ? V(X + 3.4, 3.8, 1) : null, () => "¿un sueño en el sanatorio?", "vec blue"));
    ups.push(s => {
      p = M.surU(M.U(s, 'sur'));
      walk(p.walk, T1); man.position.copy(T1); man.visible = p.out < 0.5;
      knife.visible = p.walk > 0.9 && p.out < 0.5;
      setFade(dome, 0.22 * p.dream * (1 - p.out));
      if (p.dream > 0.01 && p.out < 0.5) setRod(tie, V(X - 4.8, 1.9, -0.4), V(X - 4.8 + (8.2 + 4.8) * p.dream * 0.62, 1.9, 1)); else tie.visible = false;
    });
  }

  // ---------- “No oyes ladrar los perros”: the father carries the son toward Tonaya; the dogs bark only at the end ----------
  {
    const X = ST.perros, A = V(X - 9, 0, 1.5), B = V(X + 5, 0, -0.5);
    const rd = asm('camino', root, { title: "밤길", sub: "언덕에서 토나야 쪽으로" });
    slab(rd, 18, 0.2, 6, [X - 2, -0.1, 0.5], { pal: 'base', tone: 'lo', name: "언덕" });
    const road = rod(rd, { r: 0.08, pal: 'paper', tone: 'lo', name: "도로" }); setRod(road, A.clone().setY(0.02), B.clone().setY(0.02));
    const tw = asm('tonaya', root, { title: "토나야", sub: "의사가 있는 마을, 걸음의 끝" });
    for (let i = 0; i < 5; i++) slab(tw, 0.9, 0.7 + 0.2 * (i % 2), 0.9, [X + 6 + 1.1 * (i % 3), 0.4, -1.8 + 1.0 * Math.floor(i / 3)], { pal: 'paper', name: "토나야의 집" });
    const lu = asm('luna', root, { title: "달", sub: "밤의 유일한 빛, 둘의 그림자는 하나" });
    const moon = dot(lu, { r: 0.6, pal: 'paper', name: "달" }); moon.position.set(X - 2, 6.5, -4);
    const fa = asm('padre', root, { title: "아버지", sub: "늙은 몸으로 다 큰 아들을 어깨에 메고 있다" });
    const dad = pawn(fa, { pal: 'blue', name: "아버지", s: 1.3 });
    const so = asm('hijo', root, { title: "이그나시오", sub: "다친 아들. 도둑이자 살인자. 어쩌면 이미 죽었는지도" });
    const son = new THREE.Group(); so.add(son);
    const sonP = pawn(son, { pal: 'red', name: "아버지의 어깨 위의 이그나시오", s: 1.1 }); sonP.position.set(0, 0.95, 0);
    const pr = asm('perros', root, { title: "짖는 소리", sub: "도착해서야 들린다" });
    const rings = Array.from({ length: 3 }, () => { const r = part(pr, RING, { pal: 'red', tone: 'hi', name: "짖는 개들", rot: [Math.PI / 2, 0, 0], mat: fader('red', 0) }); r.userData.home = null; return r; });
    let p = M.perrosU(0);
    labels.push(mark("토나야", () => V(X + 7.2, 2.0, -1.8), 'board'),
      live(() => p.walk > 0.05 && p.walk < 0.95 ? dad.position.clone().add(V(0, 2.7, 0)) : null, () => "“¿No oyes ladrar los perros?”", "vec blue"),
      live(() => p.bark > 0.3 && p.out < 0.5 ? V(X + 7.2, 3.2, -1.2) : null, () => "개들이 짖는다: 너무 늦은 희망", "vec red"));
    ups.push(s => {
      p = M.perrosU(M.U(s, 'perros'));
      T1.lerpVectors(A, B, p.walk); const bob = 0.05 * Math.abs(Math.sin(TAU * M.clk(s, 'perros') / 1.5));
      dad.position.set(T1.x, bob, T1.z); son.position.set(T1.x, bob, T1.z);
      dad.visible = son.visible = p.out < 0.5;
      const c = M.clk(s, 'perros');
      rings.forEach((r, i) => { const t = frac(c / M.BARK_P + i / 3); r.position.set(X + 7, 0.3, -1.2); r.scale.setScalar(0.4 + 3 * t); setFade(r, p.bark * (1 - p.out) * (1 - t)); });
    });
  }

  // ---------- “Chac Mool”: the water rises in the basement; the stone god becomes flesh; Filiberto flees to the sea ----------
  {
    const X = ST.chac;
    const hs = asm('casa', root, { title: "집", sub: "멕시코시티에 있는 필리베르토의 오래된 가족 집과 그 지하실" });
    slab(hs, 8, 0.2, 5, [X, 1.5, 0], { pal: 'paper', tone: 'lo', name: "1층" });
    slab(hs, 8, 3.4, 0.2, [X, 1.6, -2.5], { pal: 'paper', tone: 'lo', name: "벽" });
    slab(hs, 0.2, 3.4, 5, [X - 4, 1.6, 0], { pal: 'paper', tone: 'lo', name: "벽" });
    slab(hs, 8, 0.2, 5, [X, -1.6, 0], { pal: 'base', tone: 'lo', name: "지하층" });
    const wt = asm('agua', root, { title: "물", sub: "누수로 지하실이 물에 잠기고, 조각상이 그 물을 마신다" });
    const water = block(wt, 'blue', "지하실의 물", { opacity: 0.35 });
    const cm = asm('chacmool', root, { title: "Chac Mool", sub: "라라구니야에서 산 비의 신 조각상, 살아난다" });
    const stone = new THREE.Group(), flesh = new THREE.Group(); cm.add(stone, flesh);
    // a reclining figure: legs bent up, torso raised on the elbows, the head turned, a bowl on the belly
    const fig = (g, pal, name) => {
      slab(g, 1.6, 0.4, 0.8, [0, 0.2, 0], { pal, name });
      slab(g, 0.4, 0.9, 0.7, [0.9, 0.45, 0], { pal, name });
      slab(g, 0.8, 0.5, 0.7, [-0.7, 0.55, 0], { pal, name });
      part(g, SPH, { pal, name, pos: [-1.1, 1.0, 0.1] }).scale.setScalar(0.55);
      part(g, cyl(0.25, 0.12, 20), { pal, name, pos: [0, 0.46, 0] });
    };
    fig(stone, 'dark', "Chac Mool: 돌"); fig(flesh, 'red', "Chac Mool: 살아 있음");
    stone.position.set(X, -1.5, 0); flesh.position.copy(stone.position);
    const sea = asm('acapulco', root, { title: "아카풀코", sub: "필리베르토가 달아나 익사하는 곳" });
    slab(sea, 5, 0.1, 5, [X + 8, -0.05, 0], { pal: 'blue', tone: 'lo', name: "아카풀코의 바다", opacity: 0.5 });
    const fi = asm('filiberto', root, { title: "필리베르토", sub: "공무원, 그의 일기가 이야기를 전한다" });
    const fil = pawn(fi, { pal: 'paper', name: "필리베르토", s: 1.2 });
    const dy = asm('diario', root, { title: "일기", sub: "시신을 집으로 데려오는 친구가 읽는다" });
    const D = leaf(dy, [40, 46, 30, 48, 42, 36, 44, 22], { pos: [X - 7.2, 0, 1], width: 2.2, gap: 0.34, name: "필리베르토의 일기", lineName: () => "기록 한 편" });
    const flee = path([V(X + 1, 1.6, 1), V(X + 4.2, 1.6, 1.6), V(X + 8, 0, 0.4)]);
    let p = M.chacU(0);
    labels.push(mark("el sótano", () => V(X + 3.4, -0.6, 2.6), 'tick'), mark("아카풀코", () => V(X + 8, 0.8, -2.2), 'board'),
      live(() => p.flesh > 0.5 && p.out < 0.5 ? V(X - 1.1, 0.4, 0.6) : null, () => "돌 → 살", "vec red"),
      live(() => p.door > 0.5 && p.out < 0.5 ? V(X - 2, 3.6, 1) : null, () => "문간에서: “un indio amarillo”", "vec red"));
    ups.push(s => {
      p = M.chacU(M.U(s, 'chac'));
      const o = 1 - p.out, wl = p.water * o;
      water.visible = wl > 0.01; place(water, X - 3.9, X + 3.9, -1.5, -1.5 + 2.6 * wl, -2.4, 2.4);
      stone.visible = p.flesh < 0.5; flesh.visible = !stone.visible && o > 0.5;
      const up = p.door; flesh.position.set(X - 1.2 * up, -1.5 + 3.2 * up, 1.2 * up); flesh.rotation.z = 0.9 * up;
      fil.visible = p.flee < 0.99 && o > 0.5; flee(p.flee, T1); fil.position.copy(T1);
      D.bars.forEach((b, i) => { if (b) b.visible = i < Math.ceil(D.bars.length * smooth(0, 0.85, M.U(s, 'chac'))); });
    });
  }

  // ---------- “La noche boca arriba”: two planes, the man moving between them; at the end they trade places ----------
  {
    const X = ST.noche, HI = 3.4, LO = 0;
    const ci = asm('ciudad2', root, { title: "도시와 병원", sub: "오토바이, 사고, 병동: 처음에는 현실로 읽힌다" });
    const top = new THREE.Group(); ci.add(top);
    slab(top, 10, 0.2, 5, [0, 0, 0], { pal: 'blue', tone: 'lo', name: "도시의 평면", opacity: 0.6 });
    for (let i = 0; i < 4; i++) slab(top, 1, 1 + 0.4 * i, 1, [-3.6 + 2.4 * i, 0.6 + 0.2 * i, -1.6], { pal: 'paper', tone: 'lo', name: "도시의 건물 한 채" });
    slab(top, 1.6, 0.4, 0.8, [2.6, 0.3, 1.2], { pal: 'paper', name: "병원 침대: 반듯이 누워 있다" });
    const sj = asm('selva', root, { title: "정글", sub: "아스테카인의 guerra florida를 피해 달아나는 모테카" });
    const bot = new THREE.Group(); sj.add(bot);
    slab(bot, 10, 0.2, 5, [0, 0, 0], { pal: 'red', tone: 'lo', name: "정글의 평면", opacity: 0.6 });
    for (let i = 0; i < 6; i++) { const c = part(bot, new THREE.ConeGeometry(0.4, 1.4, 12), { pal: 'paper', tone: 'lo', name: "정글", pos: [-4 + 1.4 * i, 0.8, -1.6 + 0.4 * (i % 2)] }); }
    slab(bot, 1.6, 0.5, 1.0, [3, 0.35, 1.2], { pal: 'dark', name: "제단의 돌" });
    top.position.set(X, HI, 0); bot.position.set(X, LO, 0);
    const mn = asm('hombre', root, { title: "남자", sub: "하나의 의식, 두 세계. 각각이 서로에게서 깨어난다" });
    const man = pawn(mn, { pal: 'ink', name: "남자", s: 1.1 });
    const tm = asm('tiempo', root, { title: "장면들", sub: M.EPISODES.join(' → ') });
    const steps = M.EPISODES.map((e, i) => part(tm, box(0.8, 0.3, 0.6, 0.03), { pal: M.PLANE[i] ? 'blue' : 'red', tone: 'mid', name: e, pos: [X - 3.5 + 1.4 * i, 0, 4.2] }));
    const cur = arrow(tm, 'ink', { r: 0.04, head: 0.25, headR: 0.12, name: "현재" });
    let p = M.nocheU(0);
    const yOf = pl => lerp(pl ? HI : LO, pl ? LO : HI, p.swap);
    labels.push(live(() => V(X - 5.6, yOf(1) + 0.6, 2.6), () => p.swap > 0.5 ? "도시: 꿈" : "도시", "vec blue"),
      live(() => V(X - 5.6, yOf(0) + 0.6, 2.6), () => p.swap > 0.5 ? "정글: 깨어남" : "정글: 꿈?", "vec red"),
      live(() => V(X - 3.5 + 1.4 * p.ep, 0.7, 4.8), () => M.EPISODES[p.ep], 'tick'));
    ups.push(s => {
      p = M.nocheU(M.U(s, 'noche'));
      top.position.y = yOf(1); bot.position.y = yOf(0);
      const pl = M.PLANE[p.ep], bx = X - 3 + 1.2 * p.ep;
      man.position.set(bx, yOf(pl) + 0.1, 0.6); man.visible = p.out < 0.5;
      steps.forEach((m, i) => { m.position.y = i === p.ep ? 0.25 : 0.15; });
      setArrow(cur, V(X - 3.5 + 1.4 * p.ep, 1.4, 4.2), V(0, -0.9, 0), 1 - p.out);
    });
  }

  // ---------- “La siesta del martes”: the train, the walk at two in the afternoon, the town gathering at its windows ----------
  {
    const X = ST.siesta;
    const tn = asm('pueblo', root, { title: "마을", sub: "무덥고, 시에스타로 문을 닫았다가 이내 지켜본다" });
    slab(tn, 16, 0.2, 9, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "마을" });
    const fronts = Array.from({ length: M.WINDOWS }, (_, i) => { const x = X - 5 + 1.3 * (i % 5), z = i < 5 ? -2.6 : 2.6; slab(tn, 1.1, 1.3, 1.0, [x, 0.65, z], { pal: 'paper', tone: 'lo', name: "시에스타로 문을 닫은 집" }); return V(x, 0, z + (i < 5 ? 0.7 : -0.7)); });
    const ch = asm('casacural', root, { title: "사제의 집", sub: "그녀가 묘지 열쇠를 부탁하는 곳" });
    slab(ch, 1.8, 1.8, 1.6, [X + 3.6, 0.9, -2.4], { pal: 'paper', name: "사제관" });
    const tr = asm('tren2', root, { title: "기차", sub: "바나나 농장을 지나, 더위 속에서" });
    const train = slab(tr, 3, 0.8, 0.9, [X - 8, 0.4, 0], { pal: 'paper', name: "기차" }); train.userData.home = null;
    const md = asm('madre', root, { title: "어머니", sub: "카를로스 센테노의 어머니: 꼿꼿하게, 상복을 입고, 숨지 않는다" });
    const mom = pawn(md, { pal: 'red', name: "어머니", s: 1.25 });
    const hj = asm('nina', root, { title: "딸", sub: "열두 살, 꽃을 들고 있다" });
    const girl = pawn(hj, { pal: 'blue', name: "딸", s: 0.9 });
    const gz = asm('mirada', root, { title: "마을의 시선", sub: "창마다 얼굴, 문가에는 아이들" });
    const eyes = pawns(gz, M.WINDOWS + 6, { pal: 'dark', name: "마을 사람들", o: [X, 0, 0], r: 10 });
    const walk = path([V(X - 6, 0, 0.4), V(X + 1, 0, 0.4), V(X + 3.6, 0, -1.2), V(X + 3.6, 0, 0.6), V(X + 7, 0, 0.6)]);
    let p = M.siestaU(0);
    labels.push(mark("la casa cural", () => V(X + 3.6, 2.4, -2.4), 'tick'),
      live(() => p.gaze > 0.4 && p.out < 0.5 ? V(X - 2, 2.6, 2.6) : null, () => "el pueblo mira", "vec grey"),
      live(() => p.walk > 0.05 && p.out < 0.5 ? mom.position.clone().add(V(0, 1.4, 0)) : null, () => "la madre", "vec red"));
    ups.push(s => {
      p = M.siestaU(M.U(s, 'siesta'));
      const o = 1 - p.out;
      train.position.x = X - 14 + 6 * p.train; train.visible = o > 0.5;
      walk(p.walk, T1); mom.position.copy(T1); girl.position.copy(T1).add(V(-0.6, 0, 0.4));
      mom.visible = girl.visible = p.train > 0.95 && o > 0.5;
      eyes.begin();
      const n = Math.floor(p.gaze * o * (M.WINDOWS + 6));
      for (let i = 0; i < n; i++) { if (i < M.WINDOWS) { const f = fronts[i]; eyes.put(f.x, 0, f.z, 0.8); } else eyes.put(X + 2.6 + 0.5 * (i - M.WINDOWS), 0, -1.2 + 0.2 * (i % 2), 0.6); }
      eyes.end();
    });
  }

  // ---------- “El ahogado más hermoso del mundo”: the body on the beach; the village made over after him ----------
  {
    const X = ST.ahogado;
    const bc = asm('playa', root, { title: "해변과 바다", sub: "황량한 곶, 그를 데려왔다가 도로 데려가는 바다" });
    slab(bc, 16, 0.2, 4, [X, -0.1, 3], { pal: 'base', tone: 'lo', name: "해변" });
    slab(bc, 16, 0.1, 4, [X, -0.15, 7], { pal: 'blue', tone: 'lo', name: "바다", opacity: 0.5 });
    const vl = asm('aldea', root, { title: "마을", sub: `꽃 한 송이 없는 판자집 약 ${M.HOUSES}채` });
    const H = Array.from({ length: M.HOUSES }, (_, i) => { const x = X - 7 + 1.5 * (i % 10), z = -2.6 + 1.6 * Math.floor(i / 10); const b = block(vl, 'paper', "마을의 집 한 채"); return { b, x, z }; });
    const paint = shadeMat('blue'), bare = shadeMat('paper');
    const dm = asm('ahogado', root, { title: "익사자", sub: "에스테반: 그들이 본 중 가장 키가 크고, 가장 힘세고, 가장 잘생긴 남자" });
    const body = new THREE.Group(); dm.add(body);
    slab(body, 3.4, 0.5, 0.9, [0, 0.25, 0], { pal: 'red', name: "어떤 집에도 들어가지 못할 만큼 큰 익사자" });
    part(body, SPH, { pal: 'red', name: "익사자", pos: [2.0, 0.35, 0] }).scale.setScalar(0.7);
    const lk = asm('mujeres', root, { title: "여인들", sub: "그를 씻기고, 이름을 짓고, 옷을 지어 준다" });
    const women = pawns(lk, 8, { pal: 'paper', name: "마을 여자들", o: [X, 0, 2.6], r: 6 });
    let p = M.ahogadoU(0);
    labels.push(live(() => p.grow > 0.5 && p.out < 0.5 ? body.position.clone().add(V(0, 1.2, 0)) : null, () => "hipérbole: 그들이 바라볼수록 그는 커진다", "vec red"),
      live(() => p.paint > 0.5 && p.out < 0.5 ? V(X, 2.2, -2.6) : null, () => "다시 칠한 집들, 넓힌 문들", "vec blue"));
    ups.push(s => {
      p = M.ahogadoU(M.U(s, 'ahogado'));
      const o = 1 - p.out, sc = 0.7 + 0.5 * p.grow;
      body.scale.setScalar(sc); body.visible = p.find > 0.05 && p.sea < 0.95 && o > 0.5;
      body.position.set(X - 1 + 2 * p.sea, 0, lerp(7, 3, p.find) + 4 * p.sea);
      women.begin(); if (p.find > 0.9 && p.sea < 0.5 && o > 0.5) for (let i = 0; i < 8; i++) women.put(X - 2 + 0.7 * i, 0, 2.2 + 0.25 * (i % 2), 1); women.end();
      H.forEach(({ b, x, z }, i) => { const g = (p.paint > (i + 1) / (M.HOUSES + 1)) * o, w = 0.5 + 0.25 * g, h = 0.8 + 0.6 * g; b.material = g ? paint : bare; place(b, x - w, x + w, 0, h, z - 0.45, z + 0.45); });
    });
  }

  // ---------- “Dos palabras”: words for sale; the speech goes out to the crowd; two words go only to the colonel ----------
  {
    const X = ST.palabras;
    const bl = asm('belisa', root, { title: "Belisa Crepusculario", sub: "그녀는 말을 판다: 시, 편지, 욕설, 꿈" });
    const bel = pawn(bl, { pal: 'red', name: "Belisa Crepusculario", pos: [X - 6, 0, 0], s: 1.3 });
    slab(bl, 1.8, 0.7, 1, [X - 6, 0.35, 1.2], { pal: 'paper', name: "그녀의 좌판" });
    const co = asm('coronel', root, { title: "대령", sub: "대통령이 되고 싶어 하는 군벌" });
    const col = pawn(co, { pal: 'blue', name: "대령", s: 1.5 });
    const sp = asm('discurso', root, { title: "연설", sub: "국민의 마음을 얻기 위해 그를 위해 쓰였다" });
    const S = leaf(sp, [30, 36, 26, 34, 28], { pos: [X + 1, 0, -2.4], width: 1.8, gap: 0.36, name: "연설", lineName: () => "연설의 한 줄" });
    const cr = asm('pueblo2', root, { title: "군중", sub: "그 목소리에 표를 던질 사람들" });
    const crowd = pawns(cr, M.CROWD, { pal: 'paper', name: "군중", o: [X + 5, 0, 1], r: 6 });
    const wd = asm('dospalabras', root, { title: "두 낱말", sub: "그녀의 선물, 비밀: 독자는 끝내 알지 못한다" });
    const two = swarm(wd, TOKEN, 2, { pal: 'red', tone: 'hi', name: "두 낱말 중 하나", o: [X, 1.5, 0], r: 8 });
    const words = swarm(sp, TOKEN, 10, { pal: 'paper', tone: 'mid', name: "연설의 낱말들", o: [X + 3, 1.5, 0], r: 8 });
    const homeC = V(X + 1, 0, 0.8), nearB = V(X - 4.6, 0, 0.4);
    let p = M.palabrasU(0);
    labels.push(mark("“Belisa Crepusculario”", () => V(X - 6, 2.4, 0), "vec red"),
      live(() => p.two > 0.3 && p.out < 0.5 ? col.position.clone().add(V(0, 2.4, 0)) : null, () => "그에게만 건네는 두 낱말", "vec red"),
      live(() => p.crowd > 0.5 && p.out < 0.5 ? V(X + 5, 1.8, 1) : null, () => "연설: 모두를 위한 것", 'mark'));
    ups.push(s => {
      p = M.palabrasU(M.U(s, 'palabras'));
      const o = 1 - p.out, c = M.clk(s, 'palabras');
      col.position.lerpVectors(homeC, nearB, p.back); col.visible = o > 0.5;
      words.begin(); for (let i = 0; i < 10; i++) { const t = frac(c / 3 + i / 10); arcAt(V(X + 2, 1.6, -2.2), V(X + 4 + (i % 5) * 0.8, 1, 1 + (i % 2)), 1, 0.6, t, T1); words.put(T1.x, T1.y, T1.z, p.speech * o * ends(t, 0.1)); } words.end();
      crowd.begin(); for (let i = 0; i < Math.floor(M.CROWD * p.crowd * o); i++) crowd.put(X + 3.4 + 0.6 * (i % 7), 0, 0.6 + 0.8 * Math.floor(i / 7), 0.9); crowd.end();
      two.begin(); for (let i = 0; i < 2; i++) { arcAt(V(X - 5.6, 1.6, 0), col.position.clone().add(V(0.15 * i, 1.0, 0)), 1.6, 0.8 + 0.4 * i, p.two, T1); two.put(T1.x, T1.y, T1.z, 1.4 * (p.two > 0.02 ? 1 : 0) * o); } two.end();
    });
  }

  // ---------- writing Q4: “Lo fatal” (public domain) set beside a required work; a device in each, tied to the theme ----------
  {
    const X = ST.compara, LX = X - 6, RX = X + 6;
    const lf = asm('fatal', root, { title: "“Lo fatal”", sub: "루벤 다리오, Cantos de vida y esperanza(1905): 필수 목록에 없음" });
    const P = estrofas(lf, M.FATAL_SIZES, M.FATAL.map(l => l.length), { pos: [LX, 0, 0], width: 4.2, gap: 0.36, name: "“Lo fatal”", lineName: i => `“${M.FATAL[i]}”` });
    const rq = asm('borgesyo', root, { title: "“Borges y yo”", sub: "필수 작품, 여러분 자신의 요약으로: 많아야 한 줄만 인용" });
    const R = leaf(rq, [40, 44, 36, 42, 30, 44, 38, 26], { pos: [RX, 0, 0], width: 3.2, gap: 0.42, name: "“Borges y yo”에 대한 여러분의 메모", lineName: () => "메모 하나" });
    const th = asm('tema', root, { title: "주제", sub: "la introspección: 자기가 자기를 들여다보는 것" });
    const T = block(th, 'blue', "주제: la introspección");
    const ties = M.FATAL_MARKS.map(() => lazo(th, { pal: 'red', name: "작동하는 장치" }));
    const tie2 = [lazo(th, { pal: 'red', name: "작동하는 장치" }), lazo(th, { pal: 'red', name: "작동하는 장치" })];
    const ts = asm('tesis', root, { title: "Thesis", sub: "요약 두 개가 아닌 비교" });
    const TS = block(ts, 'paper', "Thesis");
    const markMat = shadeMat('red'), base0 = R.bars[1].material;
    let p = M.comparaU(0);
    const TC = V(X, 1.4, 1);
    labels.push(mark("Texto 1 · Darío", () => V(LX, P.height + 0.5, 0), 'board'), mark("Texto 2 · Borges", () => V(RX, R.height + 0.5, 0), 'board'),
      live(() => p.ties > 0.5 && p.out < 0.5 ? V(X, 3.0, 1) : null, () => "la introspección", "vec blue"),
      live(() => p.thesis > 0.5 && p.out < 0.5 ? V(X, -0.8, 2.4) : null, () => "tesis: 두 자아 모두 자기를 아는 것 때문에 괴로워한다", 'mark'));
    ups.push(s => {
      p = M.comparaU(M.U(s, 'compara'));
      const o = 1 - p.out;
      M.FATAL_MARKS.forEach((l, i) => { P.mark(l, p.marks * o > (i + 1) / (M.FATAL_MARKS.length + 1) ? 'red' : 'paper'); ties[i].set(P.at(l), TC, 0.4, p.ties * o, V(0, 0, 1)); });
      [1, 5].forEach((l, i) => { R.bars[l].material = p.marks * o > 0.5 ? markMat : base0; const a = R.at(l); a.x = RX - 1.8; tie2[i].set(a, TC, 0.4, p.ties * o, V(0, 0, 1)); });
      const g = p.ties * o; T.visible = g > 0.01; place(T, X - 0.9, X + 0.9, 0, 2.4 * g + 0.001, 0.4, 1.6);
      const k = p.thesis * o; TS.visible = k > 0.01; place(TS, X - 2.4, X + 2.4, 0, 0.3, 2.0, 2.0 + 1.2 * k + 0.001);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
