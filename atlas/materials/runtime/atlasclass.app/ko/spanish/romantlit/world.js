// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The century is a map of
// the Atlantic over a timeline; Heredia's hurricane is a turning cloud with its wind, a veiled sun, a bull, rain and the
// poet lifted above it; Rima LIII is a leaf of six quatrains with its pairs tied and its meter counted out in blocks; the
// naturalist milieu is a village whose forces press on one person; "Las medias rojas" is a Galician kitchen, a ship and
// the routes the emigrants took. Colour code: red is what the page is about (the hurricane, what will not return, the
// red stockings, the character the forces press on, the device in the first text); blue the second thing (the poet,
// what returns, the father, the forces, the device in the second text). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { pawn, swarm, TOKEN, slab, block, place, fader, setFade, ends, lerp, mark, live } from '../text.js';
import { verso, estrofas, lazo } from '../verso.js';
import { hexMap, ship, house, timeline } from '../maps.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, storm: 44, rima: 88, medio: 128, medias: 168, barco: 212, compare: 256 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
let seed = 1822;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18), SPH = new THREE.SphereGeometry(0.5, 20, 14);
const lens = ls => ls.map(l => l.length);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the century: three writers on the Atlantic, three movements on a timeline ----------
  {
    const X = ST.map, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 44, name: "육지", graticule: 10, crop: [-95, 15, 5, 50] });
    const pg = asm('places', root, { title: "그들이 글을 쓴 곳", sub: M.WORKS.map(w => w.place).join(' · ') });
    const pins = M.WORKS.map(w => map.pin(pg, w.lon, w.lat, { pal: w.key === 'heredia' ? 'red' : w.key === 'becquer' ? 'blue' : 'dark', name: `${w.who}: ${w.place}`, s: 2.4 }));
    const TZ = 6.4, tl = timeline(root, { at: [X, 0, TZ], from: M.YEARS.from, to: M.YEARS.to, width: 26, step: 10, label: 20, name: "이 세기" });
    const per = asm('periods', root, { title: "사조들", sub: M.PERIODS.map(p => `${p.name}, 약 ${p.a}–${p.b}년`).join('; ') });
    M.PERIODS.forEach((p, i) => { const m = tl.span(p.a, p.b, { pal: ['red', 'blue', 'dark'][i], name: `${p.name}, 약 ${p.a}–${p.b}년`, row: i - 1, h: 0.14 }); tl.group.remove(m); per.add(m); });
    const wk = asm('works', root, { title: "세 작품", sub: M.WORKS.map(w => `${w.what}, ${w.year}`).join('; ') });
    const posts = M.WORKS.map(w => { const m = part(wk, cyl(0.06, 1, 10), { pal: 'ink', tone: 'hi', name: `${w.what} (${w.year})`, pos: [tl.X(w.year).x, 0, TZ + 0.5] }); m.userData.home = null; return m; });
    const cur = part(root, box(0.05, 0.5, 0.9, 0.01), { pal: 'ink', tone: 'hi', name: "해" }); cur.userData.home = null;
    let p = M.mapU(0);
    labels.push(...tl.tickLabels(), mark("대서양", () => map.P(-45, 30).add(V(0, 0.3, 0)), 'axis'),
      ...M.PERIODS.map((q, i) => mark(q.name, () => tl.X(q.a).add(V(-0.2, 0.3, (i - 1) * 0.2 - 0.6)), ["vec red", "vec blue", 'mark'][i])),
      ...M.WORKS.map((w, i) => live(() => p.year >= w.year && p.out < 0.5 ? pins[i].top().add(V(0.3, 0.4, 0)) : null, () => `${w.who}<br>${w.label}`, 'mark')),
      ...M.WORKS.map((w, i) => live(() => p.year >= w.year && p.out < 0.5 ? tl.X(w.year).add(V(0.1, 1.3, 0.5)) : null, () => `${w.what}, ${w.year}`, 'tick')));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map'));
      const o = 1 - p.out;
      M.WORKS.forEach((w, i) => {
        const g = smooth(w.year, w.year + 6, p.year) * o;
        pins[i].visible = g > 0.02; pins[i].scale.set(1, Math.max(g, 0.02), 1);
        posts[i].visible = g > 0.02; posts[i].scale.set(1, g, 1); posts[i].position.y = 0.06 + g / 2;
      });
      cur.position.copy(tl.X(p.year)).add(V(0, 0.25, 0)); cur.visible = o > 0.05;
    });
  }

  // ---------- Romanticism and Heredia: the hurricane, and the poet lifted above it ----------
  {
    const X = ST.storm;
    const gr = asm('land', root, { title: "땅과 그 생물들", sub: "“La tierra en calma / Siniestra, misteriosa”" });
    slab(gr, 20, 0.3, 10, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "평원" });
    for (let i = 0; i < 5; i++) { const h = 1.6 + rand(); const c = part(gr, CONE, { pal: 'paper', tone: 'lo', name: "“los lejanos montes”", pos: [X + 3 + i * 1.6, h / 2, -4 + rand()] }); c.scale.set(2.2, h, 2.2); }
    // the bull: “La frente poderosa levantando … Llama la tempestad con sus bramidos”
    const bull = new THREE.Group(); bull.position.set(X - 5.4, 0, 1.6); gr.add(bull);
    slab(bull, 1.6, 0.7, 0.7, [0, 0.85, 0], { pal: 'dark', name: "황소" });
    const head = slab(bull, 0.5, 0.45, 0.45, [0.95, 1.15, 0], { pal: 'dark', name: "머리를 쳐든 황소" }); head.userData.home = null;
    for (const z of [-0.2, 0.2]) part(bull, cyl(0.03, 0.4, 6), { pal: 'paper', name: "뿔", pos: [1.05, 1.5, z], rot: [z * 2, 0, -0.4] });
    for (const [dx, dz] of [[-0.6, -0.25], [-0.6, 0.25], [0.6, -0.25], [0.6, 0.25]]) part(bull, cyl(0.07, 0.5, 6), { pal: 'dark', name: "황소", pos: [dx, 0.25, dz] });
    const birds = swarm(gr, TOKEN, 6, { pal: 'paper', tone: 'mid', name: "“Los pajarillos tiemblan y se esconden”", o: [X - 1, 1, 2], r: 4 });
    const sk = asm('sky', root, { title: "태양", sub: "“Vela en triste vapor su faz gloriosa”" });
    const sun = part(sk, SPH, { pal: 'paper', tone: 'mid', name: "태양", pos: [X + 6, 7.2, -4.4], mat: fader('paper', 1) }); sun.scale.setScalar(1.6); sun.userData.home = null;
    const hu = asm('huracan', root, { title: "허리케인", sub: "“Huracán, huracán, venir te siento”: 사람처럼, 거인처럼 불립니다" });
    const cloud = new THREE.InstancedMesh(SPH, shadeMat('dark', { opacity: 0.55 }), M.STORM_N);
    cloud.userData = { tone: 0.4, baseTone: 0.4, part: "“Gigante de los aires”: 폭풍 구름", home: null, ex: V() }; cloud.frustumCulled = false; hu.add(cloud);
    const puffs = Array.from({ length: M.STORM_N }, (_, i) => ({ r: 0.6 + 4.4 * Math.sqrt(i / M.STORM_N), a: i * 2.39996, y: (rand() - 0.5) * 1.2, s: 0.9 + rand() * 0.9 }));
    const winds = Array.from({ length: 6 }, () => arrow(hu, 'red', { r: 0.06, head: 0.4, headR: 0.17, name: "“tu soplo abrasado”: 바람" }));
    const rain = swarm(hu, TOKEN, M.RAIN_N, { pal: 'dark', tone: 'lo', name: "“Cae a torrentes”: 비", o: [X, 4, 0], r: 10 });
    const drops = Array.from({ length: M.RAIN_N }, () => [X - 8 + rand() * 16, -4 + rand() * 8, rand()]);
    const po = asm('poeta', root, { title: "시적 화자", sub: "“Yo en ti me elevo / Al trono del Señor”" });
    slab(po, 2.4, 1.6, 2.4, [X - 1, 0.8, 3], { pal: 'paper', tone: 'lo', name: "솟아오른 땅" });
    const poet = pawn(po, { pal: 'blue', name: "시인, “de delicia lleno”", pos: [X - 1, 1.6, 3], s: 1.4 }); poet.userData.home = null;
    const MX = new THREE.Matrix4(), Q = new THREE.Quaternion(), P3 = V(), S3 = V(), CY = 7.6;
    let p = M.stormU(0);
    labels.push(mark("“Huracán, huracán”", () => V(X + 3.4, CY + 2.4, -2), "vec red"),
      live(() => p.dark > 0.5 && p.rise < 0.3 ? sun.position.clone().add(V(1.2, 1.2, 0)) : null, () => "“Luz fúnebre y sombría”", 'mark'),
      live(() => p.come > 0.2 && p.rise < 0.5 ? bull.position.clone().add(V(0, 2.4, 0)) : null, () => "“Llama la tempestad con sus bramidos”", 'mark'),
      live(() => p.rain > 0.5 && p.rise < 0.4 ? V(X + 4, 2.2, 3) : null, () => "“todo es confusión, horror profundo”", 'mark'),
      live(() => p.rise > 0.3 ? poet.position.clone().add(V(0.8, 2.2, 0)) : null, () => "“Yo en ti me elevo / Al trono del Señor”", "vec blue"),
      mark("시인", () => V(X - 2.8, 0.4, 4.6), "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'storm'), u = M.U(s, 'storm'); p = M.stormU(u);
      const o = 1 - p.out, g = p.come * o, spin = TAU * u;
      // the cloud swirls in from the right and spreads over the sky; it turns once a run
      const cx = lerp(X + 12, X + 1, g);
      puffs.forEach((q, i) => { const a = q.a + spin; P3.set(cx + q.r * Math.cos(a) * g, CY + q.y + 0.4 * Math.sin(a * 2), -1 + q.r * 0.5 * Math.sin(a)); S3.setScalar(q.s * Math.max(g, 0.01)); MX.compose(P3, Q, S3); cloud.setMatrixAt(i, MX); });
      cloud.instanceMatrix.needsUpdate = true; cloud.visible = g > 0.02;
      winds.forEach((a, i) => { const t = frac(c / 4 + i / 6); setArrow(a, V(X + 9 - 16 * t, 2 + i * 0.9, -2 + i * 0.7), V(-1.8, -0.2, 0), ends(t, 0.15) * g); });
      setFade(sun, 1 - 0.8 * p.dark * o);
      rain.begin(); if (p.rain > 0.02) drops.forEach(([x, z, ph]) => { const t = frac(c / M.RAIN_P + ph); rain.put(x, CY - 1 - (CY - 1) * t, z, 0.45 * p.rain * ends(t, 0.1), undefined, 1.8 * 0.45 * p.rain * ends(t, 0.1)); }); rain.end();
      // the bull raises its head and bellows (twice a run); the birds dive for cover as the storm comes
      head.position.y = 1.15 + 0.25 * g * (0.5 + 0.5 * Math.sin(TAU * u * 4));
      birds.begin(); for (let i = 0; i < 6; i++) { const a = TAU * (u * 2 + i / 6), h = lerp(3.2, 0.3, smooth(0.15, 0.35, u) * (1 - smooth(0.9, 1, u))); birds.put(X - 1 + 1.4 * Math.cos(a), h + 0.2 * Math.sin(a * 2), 2 + 1.4 * Math.sin(a), 0.8); } birds.end();
      poet.position.y = 1.6 + 3.4 * p.rise * o;
    });
  }

  // ---------- Bécquer, Rima LIII: three pairs of quatrains, and the meter of its lines ----------
  {
    const X = ST.rima, LX = X - 7;
    const lf = asm('rima', root, { title: "Rima LIII", sub: "세 쌍으로 이루어진 여섯 개의 4행 연: “Volverán …” 그다음 “Pero aquellas … ¡no volverán!”" });
    const L = estrofas(lf, M.RIMA_SIZES, lens(M.RIMA), { pos: [LX, 0, 0], width: 6.4, gap: 0.42, stanzaGap: 0.34, lineName: i => `“${M.RIMA[i]}”` });
    const pairs = [0, 1, 2].map(k => [8 * k, 8 * k + 7]);
    const ties = asm('pairs', root, { title: "병렬", sub: "돌아오는 것(파란색) 대 돌아오지 않을 것(빨간색)" });
    const arcs = pairs.map(() => lazo(ties, { pal: 'ink', name: "병렬: “volverán” 대 “no volverán”" }));
    const mt = asm('meter', root, { title: "운율", sub: `heptasílabo(${M.METER.short})로 닫히는 endecasílabo(${M.METER.long}): pie quebrado` });
    const v11 = verso(mt, M.METER.long, { pos: [X + 1.2, 3.2, 0], stress: M.LONG_STRESS, name: i => `“Volverán las oscuras golondrinas”의 ${i + 1}번째 음절` });
    const v7 = verso(mt, M.METER.short, { pos: [X + 1.2, 1.2, 0], stress: [6], name: i => i < 6 ? `“Jugando llamarán”의 ${i + 1}번째 음절` : "aguda로 끝나면 더해지는 음절" });
    v7.mark(6, 'blue'); v7.blocks[6].material = shadeMat('blue', { opacity: 0.45 });
    const sw = asm('golondrinas', root, { title: "제비들", sub: `${M.SWALLOWS}이(가) 발코니로 돌아옵니다. “aquellas”는 돌아오지 않습니다` });
    slab(sw, 2.4, 0.2, 1.2, [X + 9, 4.6, -0.4], { pal: 'paper', name: "“tu balcón”" });
    const back = swarm(sw, TOKEN, M.SWALLOWS, { pal: 'blue', tone: 'mid', name: "돌아오는 제비 한 마리", o: [X + 9, 5.4, 0], r: 4 });
    const gone = swarm(sw, TOKEN, M.GONE, { pal: 'red', tone: 'hi', name: "“aquellas que aprendieron nuestros nombres”", o: [X + 11, 7, 0], r: 6 });
    let p = M.rimaU(0);
    const W11 = ["Vol", 've', 'rán', 'las', 'os', 'cu', 'ras', 'go', 'lon', 'dri', 'nas'];
    labels.push(mark("Rima LIII", () => V(LX - 3.4, L.height + 0.6, 0), 'board'),
      ...W11.map((w, i) => ({ cls: 'tick', html: w, at: () => v11.at(i).add(V(-0.14, 0.12, 0.3)) })),
      ...[...M.SHORT_SYL, '+1'].map((w, i) => ({ cls: 'tick', html: w, at: () => v7.at(i).add(V(-0.14, 0.12, 0.3)) })),
      mark(`endecasílabo: ${M.METER.long}`, () => V(X + 1.2, 4.6, 0), 'mark'), mark(`heptasílabo: ${M.SHORT_SYL.length} + 1 = ${M.METER.short}`, () => V(X + 1.2, 2.5, 0), 'mark'),
      ...pairs.map(([a, b], k) => live(() => p.go > k + 0.6 && p.out < 0.5 ? L.at(a).add(V(0.4, 0.2, 0.2)) : null, () => "“Volverán …”", "vec blue")),
      ...pairs.map(([a, b], k) => live(() => p.go > k + 0.9 && p.out < 0.5 ? L.at(b).add(V(0.4, 0, 0.2)) : null, () => k < 2 ? "“¡no volverán!”" : "“¡Así no te querrán!”", "vec red")));
    ups.push(s => {
      const u = M.U(s, 'rima'); p = M.rimaU(u);
      const o = 1 - p.out;
      pairs.forEach(([a, b], k) => {
        const t = Math.min(Math.max(p.go - k, 0), 1) * o;
        L.mark(a, t > 0.3 ? 'blue' : 'paper'); L.mark(b, t > 0.9 ? 'red' : 'paper');
        arcs[k].set(L.left(a), L.left(b), -1.0, t, V(1, 0, 0));
      });
      // the swallows circle the balcony; aquellas fly off and fade before the loop comes round
      back.begin(); for (let i = 0; i < M.SWALLOWS; i++) { const a = TAU * (u * 2 + i / M.SWALLOWS); back.put(X + 9 + 1.6 * Math.cos(a), 5.6 + 0.4 * Math.sin(a * 3), -0.4 + 1.2 * Math.sin(a), 0.9); } back.end();
      gone.begin(); for (let i = 0; i < M.GONE; i++) { const t = frac(u + i / M.GONE); gone.put(X + 9 + 9 * t, 6 + 3 * t, -0.4 - 2 * t, ends(t, 0.2)); } gone.end();
    });
  }

  // ---------- realism and naturalism: one person inside the forces of the milieu ----------
  {
    const X = ST.medio, R = 5;
    const vl = asm('aldea', root, { title: "환경", sub: "있는 그대로 관찰된 마을: 집, 들, 일" });
    slab(vl, 16, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "칸" });
    for (let i = 0; i < 6; i++) { const h = house(vl, { name: "마을의 집 한 채", w: 1.2, d: 1, h: 0.8 }); h.position.set(X - 6 + i * 2.4, 0, -5); }
    const pe = asm('persona', root, { title: "글자", sub: "자연주의에서, 유전과 환경에 의해 빚어짐" });
    const who = pawn(pe, { pal: 'red', name: "글자", pos: [X, 0, 0], s: 1.5 });
    const fo = asm('fuerzas', root, { title: "힘들", sub: M.FORCES.map(f => f.es).join(', ') });
    const blocks = M.FORCES.map((f, i) => { const a = TAU * i / M.FORCES.length + TAU / 8; return { a, b: slab(fo, 1.4, 1.2, 1.4, [X + R * Math.cos(a), 0.6, R * Math.sin(a)], { pal: 'blue', name: `${f.es}: ${f.name}` }) }; });
    const arrs = M.FORCES.map(() => arrow(fo, 'blue', { r: 0.06, head: 0.35, headR: 0.16, name: "인물에 가해지는 힘" }));
    let p = M.medioU(0);
    labels.push(...blocks.map(({ a }, i) => mark(M.FORCES[i].es, () => V(X + (R + 0.6) * Math.cos(a), 1.9, (R + 0.6) * Math.sin(a)), "vec blue")),
      mark("인물", () => V(X + 0.4, 1.8, 0.4), "vec red"), mark("소설가는 과학자처럼 관찰한다", () => V(X - 6, 2.6, -5), 'mark'));
    ups.push(s => {
      p = M.medioU(M.U(s, 'medio'));
      blocks.forEach(({ a }, i) => { const r0 = R - 0.9, r1 = lerp(r0, 1.0, 0.35 + 0.4 * p.press); setArrow(arrs[i], V(X + r0 * Math.cos(a), 1, r0 * Math.sin(a)), V(-(r0 - r1) * Math.cos(a), 0, -(r0 - r1) * Math.sin(a))); });
      who.scale.set(1.5, 1.5 * (1 - 0.12 * p.press), 1.5);
    });
  }

  // ---------- "Las medias rojas": the kitchen, the stockings, the blows, and the ship that leaves without her ----------
  {
    const X = ST.medias;
    const ki = asm('cocina', root, { title: "주방", sub: "갈리시아의 농가: 화덕, 검은 솥, 젖은 나무의 연기" });
    slab(ki, 9, 0.3, 6, [X - 3, -0.15, 0], { pal: 'base', tone: 'lo', name: "바닥" });
    slab(ki, 9, 3.4, 0.2, [X - 3, 1.7, -3], { pal: 'paper', tone: 'lo', name: "벽" });
    slab(ki, 1.8, 0.4, 1.4, [X - 5.8, 0.2, -1.8], { pal: 'dark', tone: 'lo', name: "화덕" });
    part(ki, cyl(0.42, 0.6, 18, 0.32), { pal: 'ink', name: "“el pote negro”", pos: [X - 5.8, 0.85, -1.8] });
    const flames = [0, 1, 2].map(i => { const c = part(ki, CONE, { pal: 'paper', tone: 'mid', name: "제대로 타지 않는 불", pos: [X - 6.2 + i * 0.4, 0.7, -1.4] }); c.userData.home = null; return c; });
    const il = asm('ildara', root, { title: "Ildara", sub: "딸: “a la moda de las señoritas” 머리, 붉은 스타킹, 이민 계획" });
    const ild = pawn(il, { pal: 'paper', name: "Ildara", s: 1.8 }); ild.userData.home = null;
    const st = part(ild, cyl(0.18, 0.22, 16, 0.18), { pal: 'red', tone: 'hi', name: "“una media roja, de algodón”", pos: [0, 0.11, 0] });
    const cl = asm('clodio', root, { title: "Tío Clodio", sub: "아버지: 임차한 땅을 일구는 홀아비, 딸을 보내지 않으려 합니다" });
    const clo = pawn(cl, { pal: 'blue', name: "Tío Clodio", s: 1.9 }); clo.userData.home = null;
    const sea = asm('barco', root, { title: "배", sub: "“la esperaba el barco”: 아메리카, 그녀가 돈을 치르며 향하던 꿈" });
    slab(sea, 9, 0.12, 6, [X + 6, -0.06, 0], { pal: 'dark', tone: 'faint', name: "바다", opacity: 0.3 });
    const sh = ship(sea, { name: "이민선", s: 2.4, masts: 3 }); sh.userData.home = null;
    let p = M.mediasU(0);
    labels.push(mark("붉은 스타킹", () => ild.position.clone().add(V(-1.2, -0.4, 1.4)), "vec red"),
      live(() => p.see > 0.5 && p.blow < 0.5 && p.hurt < 0.5 ? clo.position.clone().add(V(0, 2.6, 0)) : null, () => "“¿Qué novidá es ésa?”", 'mark'),
      live(() => p.hurt > 0.5 && p.ship < 0.7 ? ild.position.clone().add(V(-0.4, 2.6, 0)) : null, () => "“Del ojo lastimado, no veía.”", 'mark'),
      live(() => p.ship > 0.3 && p.out < 0.5 ? sh.position.clone().add(V(0, 2.2, 0)) : null, () => "“Y nunca más el barco la recibió”", "vec blue"),
      mark("Ildara", () => ild.position.clone().add(V(0.6, 1.6, 0.3)), 'mark'), mark("tío Clodio", () => clo.position.clone().add(V(0.6, 2.0, 0.3)), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'medias'); p = M.mediasU(u);
      flames.forEach((f, i) => f.scale.set(0.5, 0.6 + 0.25 * Math.sin(TAU * (u * 10 + i / 3)), 0.5));
      // she bends to the fire; he sees the stockings, rises and strikes; she is thrown back against the wall
      ild.position.set(X - 3.4 - 0.5 * p.blow, 0, -0.6 - 1.4 * p.hurt);
      ild.rotation.z = 0.35 * (1 - p.see) - 0.25 * p.blow;
      clo.position.set(lerp(X - 0.6, X - 2.4, p.see * (1 - smooth(0.5, 0.7, u))), 0, 0.6);
      clo.rotation.z = 0.3 * p.blow;
      // the ship lies off the coast, then sails without her, and is back at its berth when the loop comes round
      sh.position.set(X + 3 + 6 * p.ship, 0, 0.5); sh.visible = p.ship < 0.98 || p.out > 0.99;
      sh.scale.setScalar(1 - 0.5 * p.ship);
    });
  }

  // ---------- Galicia and America: the routes of the ships ----------
  {
    const X = ST.barco, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 40, name: "육지", graticule: 10, crop: [-95, 15, -38, 50] });
    const gl = asm('galicia', root, { title: "갈리치아", sub: "스페인 북서쪽 모서리, 아메리카를 마주한 항구들" });
    const gal = map.layer(gl, { pal: 'blue', name: "갈리치아", where: t => t.country === 'Spain' && t.lon < -6.8 && t.lat > 41.8, lift: 0.4 });
    gal.all(1); map.flush();
    const rt = asm('rutas', root, { title: "항로", sub: M.PORTS.map(q => q.name).join(' and ') + " → " + M.DEST.map(d => d.name).join(' and ') });
    const routes = M.DEST.map(d => map.route(rt, [[M.PORTS[0].lon, M.PORTS[0].lat], [-30, (M.PORTS[0].lat + d.lat) / 2 + 4], [d.lon, d.lat]], { pal: 'ink', r: 0.05, lift: 0.1, arc: 0.06, name: `${d.name}행` }));
    const dp = M.DEST.map(d => map.pin(rt, d.lon, d.lat, { pal: 'ink', name: d.name, s: 2 }));
    const em = asm('emigrantes', root, { title: "이민자들", sub: "젊고 건강한 사람들: “han de ir sanos, válidos”" });
    const toks = swarm(em, TOKEN, M.EMIGRANTS, { pal: 'blue', tone: 'mid', name: "길을 떠나는 이민자들", o: [X, 1, 0], r: 24 });
    const stay = asm('quedada', root, { title: "남는 사람", sub: "“tuerta”가 되어 남겨진 일다라" });
    const her = pawn(stay, { pal: 'red', name: "남는 일다라", s: 1.2, pos: map.P(-8.2, 43).toArray() });
    labels.push(...M.DEST.map((d, i) => mark(d.name, () => dp[i].top().add(V(0.3, 0.3, 0)), 'mark')), mark("갈리치아", () => map.P(-8, 44.6).add(V(0.4, 0.8, 0)), "vec blue"),
      mark("일다라는 남는다", () => her.position.clone().add(V(-3.2, 0.6, 1.4)), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'barco');
      toks.begin(); for (let i = 0; i < M.EMIGRANTS; i++) { const t = frac(u * 2 + i / M.EMIGRANTS), r = routes[i % 2]; T1.copy(r.at(t)).add(V(0, 0.25, 0)); toks.put(T1.x, T1.y, T1.z, 1.6 * ends(t, 0.1)); } toks.end();
    });
  }

  // ---------- the comparison essay: Heredia and Espronceda, a device in each, one theme ----------
  {
    const X = ST.compare;
    const ha = asm('heredia', root, { title: "텍스트 1(필수): 에레디아", sub: "“En una tempestad”(1822), 마지막 연" });
    const A = estrofas(ha, [M.TEMPESTAD_8.length], lens(M.TEMPESTAD_8), { pos: [X - 7, 0, 0], width: 5, gap: 0.4, lineName: i => `“${M.TEMPESTAD_8[i]}”` });
    const ea = asm('espronceda', root, { title: "텍스트 2(필수 아님): 에스프론세다", sub: "“Canción del pirata”(1835), 후렴" });
    const B = estrofas(ea, [M.PIRATA.length], lens(M.PIRATA), { pos: [X + 7, 0, 0], width: 4, gap: 0.4, lineName: i => `“${M.PIRATA[i]}”` });
    const tm = asm('tema', root, { title: "주제", sub: "야생의 자연에 의해 자유로워진 개인(el individuo en su entorno)" });
    const tb = block(tm, 'paper', "두 텍스트가 전개하는 주제");
    const la = lazo(root, { pal: 'red', name: "장치 1: 돈호법" }), lb = lazo(root, { pal: 'blue', name: "장치 2: 수미상관 반복" });
    let p = M.compareU(0);
    labels.push(mark("에레디아, 1822", () => V(X - 9.4, A.height + 0.6, 0), 'board'), mark("에스프론세다, 1835", () => V(X + 5.4, B.height + 0.6, 0), 'board'),
      live(() => p.a > 0.5 && p.out < 0.5 ? A.at(0).add(V(0.2, 0.4, 0.3)) : null, () => "apóstrofe: “¡Sublime tempestad!”", "vec red"),
      live(() => p.b > 0.5 && p.out < 0.5 ? B.at(1).add(V(0.2, 0.4, 0.3)) : null, () => "anáfora: “Que es mi … / Que es mi …”", "vec blue"),
      live(() => p.theme > 0.5 && p.out < 0.5 ? V(X - 1.4, 4.4, 0.6) : null, () => "자연에 의해 자유로워진 자아", 'mark'));
    ups.push(s => {
      p = M.compareU(M.U(s, 'compare'));
      const o = 1 - p.out;
      A.mark(0, p.a * o > 0.3 ? 'red' : 'paper'); A.mark(5, p.a * o > 0.6 ? 'red' : 'paper');
      B.mark(0, p.b * o > 0.3 ? 'blue' : 'paper'); B.mark(1, p.b * o > 0.6 ? 'blue' : 'paper');
      const k = p.theme * o; tb.visible = k > 0.01; place(tb, X - 1.2, X + 1.2, 0, 3.2 * k + 0.001, -0.8, 0.8);
      la.set(A.at(0), V(X - 1.2, 3.2 * k, 0), 1.2, k, V(0, 1, 0)); lb.set(B.left(1), V(X + 1.2, 3.2 * k, 0), 1.2, k, V(0, 1, 0));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
