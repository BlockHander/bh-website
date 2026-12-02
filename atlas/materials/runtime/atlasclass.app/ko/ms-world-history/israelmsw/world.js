// The figure for Ancient Israel and Judaism: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 4.1, 4.4, 4.5): blue the rivers; red Canaan, and Abraham's journey as the Bible tells it
// (4.1); on 4.4 red the one kingdom and then Judah, blue Israel in the north after the split; on 4.5 red Judah
// and the exiles' road to Babylon and back. The tablets (4.2): red the commandment being read. The scroll (4.3): red
// the book of the Torah the scroll is open at, and the Torah in the Hebrew Bible. The diaspora (4.6): red the roads
// from Jerusalem to the Jewish communities abroad. The roots (4.7): red Judaism, blue the two faiths that grew from it.
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, inPoly, mark, mover, sc, homeless, strip, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, tab: 44, scroll: 74, dias: 112, roots: 160 };
const MAP = { map: { key: 'islam', w: 24, crop: [28, 49, 26, 39] }, dias: { key: 'islam', w: 34, crop: [-10, 52, 24, 48] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "육지" });
  let now = 0, lk = {};

  // ---------- cover, 4.1, 4.2, 4.4, 4.5: Canaan between Egypt and Mesopotamia ----------
  {
    const map = mapOf('map', asm('land', root, { title: "서남아시아와 이집트", sub: "가나안은 나일강과 비옥한 초승달 지대 사이에 있음" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const cg = asm('canaan', root, { title: "가나안", sub: "요르단강과 지중해 사이의 땅" });
    const canaan = map.layer(cg, { pal: 'red', name: "가나안", where: t => inPoly(M.CANAAN, t.lon, t.lat), grow: 0 });
    const kg = asm('kingdom', root, { title: "다윗과 솔로몬의 왕국", sub: `하나의 왕국, 약 ${yr(M.DAVID)}년부터 약 ${yr(M.SPLIT)}년까지` });
    const unitedI = map.layer(kg, { pal: 'red', name: "통일 왕국", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const ig = asm('israel', root, { title: "이스라엘 왕국", sub: `북쪽, 수도는 사마리아. ${yr(M.ASSYRIA)}년경 아시리아에 정복됨` });
    const israel = map.layer(ig, { pal: 'blue', name: "이스라엘", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const jg = asm('judah', root, { title: "유다 왕국", sub: `남쪽, 수도는 예루살렘. ${yr(M.EXILE.fall)}년 바빌론에 정복됨` });
    const judah = map.layer(jg, { pal: 'red', name: "유다", where: t => inPoly(M.JUDAH, t.lon, t.lat), grow: 0 });
    const ag = asm('abraham', root, { title: "아브라함의 여정", sub: "창세기가 전하는 대로: 우르에서 하란을 거쳐 가나안으로" });
    const abe = map.growRoute(ag, M.ABRAHAM_ROUTE, { pal: 'red', r: 0.07, lift: 0.3, name: "아브라함의 여정", n: 120 });
    const abeP = homeless(pawn(ag, { pal: 'red', name: "아브라함과 그의 가족", s: 2 }));
    const eg = asm('exile', root, { title: "유배의 길", sub: `예루살렘에서 바빌론까지, ${yr(M.EXILE.fall)}. ${yr(M.EXILE.cyrus)} 뒤에 고향으로 돌아옴` });
    const exr = map.route(eg, M.EXILE_ROUTE, { pal: 'red', tone: 'hi', r: 0.06, lift: 0.25, name: "바빌론으로 가는 길" });
    const exP = [0, 1, 2].map(() => homeless(pawn(eg, { pal: 'red', name: "유다의 유배자들", s: 1.6 })));
    const wg = asm('rivers', root, { title: "큰 강들", sub: "이집트의 나일강. 메소포타미아의 유프라테스강과 티그리스강" });
    for (const [n, pts] of Object.entries(M.RIVERS)) map.route(wg, pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.12, name: n[0].toUpperCase() + n.slice(1) });
    const pg = asm('places', root, { title: "자리", sub: "이야기와 왕국의 도시들" });
    for (const k of ['ur', 'harran', 'jerusalem', 'samaria', 'babylon', 'memphis', 'nineveh', 'damascus']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    const on = (key, html, at) => mark(html, () => (lk[key] || 0) > 0.5 ? at() : null);
    const any = (keys, html, at, cls) => mark(html, () => keys.some(k => (lk[k] || 0) > 0.5) || (keys.includes('cover') && !['abe', 'king', 'exile'].some(k => (lk[k] || 0) > 0.5)) ? at() : null, cls);
    labels.push(mark("지중해", () => P(31, 34, 0)), mark("아라비아 사막", () => P(41, 29, 0), 'tick'),
      mark("유프라테스강", () => P(40.6, 35.6, 0), 'tick'), mark("티그리스강", () => P(44.6, 35.4, 0), 'tick'), mark("나일강", () => P(31.9, 27.6, 0), 'tick'),
      any(['abe', 'exile'], "우르", () => P(...M.PL.ur).add(V(0.7, 0, 0.3))), on('abe', "하란", () => P(...M.PL.harran).add(V(0, 0, -0.5))),
      any(['cover', 'abe'], "가나안", () => P(35.4, 32.4, 0.4).add(V(1.4, 0, 0))), mark("이집트", () => P(30.2, 28.0, 0), 'tick'),
      any(['king', 'exile'], "예루살렘", () => P(...M.PL.jerusalem).add(V(-1.3, 0, 0.3))), on('king', "사마리아", () => P(...M.PL.samaria).add(V(-1.2, 0, -0.3))),
      on('king', "이스라엘", () => P(36.9, 33.0, 0.3)), on('king', "유다", () => P(36.6, 31.0, 0.3)), on('king', "아시리아", () => P(...M.PL.nineveh).add(V(0, 0, -0.5))),
      any(['exile'], "바빌론", () => P(...M.PL.babylon).add(V(0.4, 0, 0.6))));
    ups.push((s, look) => {
      lk = look; const ab = look.abe || 0, ki = look.king || 0, xl = look.exile || 0;
      const yk = M.kingYear(s.c), ye = M.exYear(s.c);
      canaan.all(Math.max(0, 1 - ki - xl));
      unitedI.all(ki * (yk < M.SPLIT ? 1 : 0)); israel.all(ki * (yk >= M.SPLIT && yk < M.ASSYRIA ? 1 : 0));
      judah.all(Math.max(ki, xl * (ye < M.EXILE.fall || ye >= M.EXILE.cyrus + 12 ? 1 : 0.15)));
      const ua = M.abeU(s.c); abe.set(ab > 0.5 ? ua : 0); sc(abeP, ab > 0.5 && ua > 0.01 ? 1 : 0); if (abeP.visible) abeP.position.copy(abe.at(ua));
      exr.visible = xl > 0.5; const uu = M.exU(ye);
      exP.forEach((p, i) => { sc(p, xl > 0.5 && ye >= M.EXILE.first ? 1 : 0); if (p.visible) p.position.copy(exr.at(Math.max(uu - i * 0.03, 0))); });
      map.flush();
    });
  }

  // ---------- 4.2 the Ten Commandments: two tablets, read one line at a time ----------
  {
    const X = ST.tab;
    part(root, box(16, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X, -0.1, 0] });
    const mg = asm('sinai', root, { title: "시내산", sub: "성경에 따르면 하느님이 모세에게 계명을 주신 곳" });
    part(mg, new THREE.ConeGeometry(3.4, 4.2, 7), { pal: 'base', tone: 'lo', name: "시내산", pos: [X, 2.1, -3.2] });
    const tg = asm('tablets', root, { title: "두 돌판", sub: "돌판 두 개에 새긴 열 가지 계명(출애굽기 20장, 신명기 5장)" });
    const rows = [];
    for (const [sx, k0] of [[-1, 0], [1, 5]]) {
      const tx = X + sx * 1.15;
      part(tg, box(1.9, 2.4, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "돌판", pos: [tx, 1.4, 0] });
      part(tg, cyl(0.95, 0.3, 32), { pal: 'paper', tone: 'mid', name: "돌판", pos: [tx, 2.6, 0], rot: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 5; i++) rows.push(part(tg, box(1.4, 0.1, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: M.TEN[k0 + i], pos: [tx, 2.6 - i * 0.48, 0.17] }));
    }
    const lg = asm('law', root, { title: "지금 읽는 계명", sub: "하느님에 관한 계명과 다른 사람을 대하는 법에 관한 계명" });
    const lit = mover(lg, box(1.5, 0.14, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "이 계명" });
    const who = pawn(mg, { pal: 'paper', name: "모세", s: 3 }); who.position.set(X - 3.2, 0, 1.2);
    labels.push(mark("시내산", () => V(X, 4.7, -3.2)), mark("모세", () => V(X - 3.2, 1.4, 1.2), 'tick'),
      { ...mark('', () => V(X, 3.9, 0.6), 'board'), text: () => `${M.tabStep(now) + 1}. ${M.TEN[M.tabStep(now)]}` });
    ups.push(s => { const i = M.tabStep(s.c); lit.position.copy(rows[i].position).add(V(0, 0, 0.03)); });
  }

  // ---------- 4.3 the Torah scroll, and the three parts of the Hebrew Bible ----------
  {
    const X = ST.scroll, W = 7, N = M.BOOKS.length;
    part(root, box(16, 0.2, 8, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X + 2, -0.1, 0] });
    const sg = asm('scroll', root, { title: "토라 두루마리", sub: "양피지에 손으로 쓰고 두 개의 막대에 감은 모세의 다섯 권의 책" });
    const rollers = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(X - 1.5 + sx * (W / 2 + 0.2), 0, 0); sg.add(g);
      part(g, cyl(0.06, 3.6, 10), { pal: 'dark', tone: 'mid', name: "나무 막대", pos: [0, 1.8, 0] });
      part(g, cyl(0.26, 2.4, 24), { pal: 'paper', tone: 'mid', name: "말린 양피지", pos: [0, 1.8, 0] }); return homeless(g); });
    part(sg, box(W, 2.3, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "양피지", pos: [X - 1.5, 1.8, 0] });
    const cols = M.BOOKS.map((b, i) => part(sg, box(W / N - 0.3, 1.8, 0.06, 0.01), { pal: 'base', tone: 'lo', name: `${b}`, pos: [X - 1.5 - W / 2 + W * (i + 0.5) / N, 1.8, 0.04] }));
    const bg = asm('book', root, { title: "두루마리가 펼쳐진 책", sub: "회당에서 매주 한 부분씩 소리 내어 읽음" });
    const lit = mover(bg, box(W / N - 0.28, 1.82, 0.08, 0.01), { pal: 'red', tone: 'mid', name: "이 책" });
    const hg = asm('tanakh', root, { title: "히브리 성경", sub: "토라, 예언서, 성문서: 히브리어로 타나크" });
    M.TANAKH.forEach(([n], i) => part(hg, box(1.8, 0.5, 1.2, 0.03), { pal: i ? 'paper' : 'red', tone: 'mid', name: n, pos: [X + 5.2, 0.25 + i * 0.52, 0] }));
    labels.push(...M.BOOKS.map((b, i) => mark(b, () => V(X - 1.5 - W / 2 + W * (i + 0.5) / N, 0.4, 0.3), 'tick')), mark("토라", () => V(X - 1.5, 3.9, 0)),
      ...M.TANAKH.map(([n], i) => mark(n, () => V(X + 6.6, 0.25 + i * 0.52, 0.6), 'tick')), mark("히브리 성경", () => V(X + 5.2, 2.2, 0)));
    ups.push(s => {
      const i = M.bookAt(s.c), u = M.scrollU(s.c);
      lit.position.copy(cols[i].position).add(V(0, 0, 0.02));
      rollers.forEach(r => { r.rotation.y = 6 * u; });
    });
  }

  // ---------- 4.6 the diaspora: from Jerusalem to Jewish communities around the Mediterranean and beyond ----------
  {
    const map = mapOf('dias', asm('diasland', root, { title: "지중해 세계", sub: "에스파냐에서 페르시아까지" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('jerusalem', root, { title: "예루살렘", sub: `${M.TEMPLE_FALL}년(CE) 로마가 제2성전을 무너뜨림` });
    map.pin(jg, ...M.PL.jerusalem, { pal: 'red', name: "예루살렘", s: 1.8 });
    const dg = asm('diaspora', root, { title: "디아스포라", sub: "이스라엘 땅 밖에 사는 유대인 공동체" });
    const roads = M.COMMUNITIES.map(([n, k]) => map.growRoute(dg, [M.PL.jerusalem, M.PL[k]], { pal: 'red', r: 0.06, lift: 0.2, arc: 0.12, name: `${n}행`, n: 48 }));
    const cg = asm('communities', root, { title: "유대인 공동체", sub: "로마 시대와 그 이후의 가장 큰 공동체 몇 곳" });
    const pins = M.COMMUNITIES.map(([n, k]) => homeless(map.pin(cg, ...M.PL[k], { pal: 'ink', name: n, s: 1.4 })));
    labels.push(mark("예루살렘", () => P(...M.PL.jerusalem).add(V(0.4, 0, 0.8))), ...M.COMMUNITIES.map(([n, k], i) => mark(n, () => M.diaU(i, now) > 0.5 ? P(...M.PL[k], 0.8).add(V(0, 0, -0.5)) : null)),
      mark("지중해", () => P(18, 35, 0), 'tick'));
    ups.push(s => {
      roads.forEach((r, i) => r.set(M.diaU(i, s.c)));
      pins.forEach((p, i) => { const u = M.diaU(i, s.c); p.visible = u > 0.95; });
      map.flush();
    });
  }

  // ---------- 4.7 roots: Judaism, and the two faiths that grew from it ----------
  {
    const X = ST.roots, T = M.ROOTS;
    const tg = asm('timeline', root, { title: "시간에 따른 세 믿음", sub: "각 믿음의 막대는 역사학자들이 시작으로 보는 때부터 시작함" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 15, step: 100, label: 400 });
    const g0 = asm('judaism', root, { title: 'Judaism', sub: M.FAITHS[0].what });
    const g1 = asm('daughters', root, { title: "기독교와 이슬람교", sub: "둘 다 믿음의 뿌리를 아브라함과 한 분이신 하느님에게서 찾음" });
    const bars = M.FAITHS.map((f, i) => ({ f, i, m: mover(i ? g1 : g0, box(1, 0.3, 0.5, 0.03), { pal: i ? 'blue' : 'red', tone: 'mid', name: f.name }) }));
    const links = [1, 2].map(i => arrow(g1, 'ink', { r: 0.05, head: 0.3, headR: 0.14, name: `${M.FAITHS[i].name}은(는) 유대교에서 자라났음` }));
    const Z = i => -1 - i * 1.3;
    labels.push(...tl.tickLabels(), ...bars.map(({ f, i }) => mark(f.name, () => now && M.rootsYear(now) > f.from ? tl.X(f.from, 0.6).add(V(0.9, 0, Z(i))) : null)),
      { ...mark('', () => V(X, 3.2, -2.5), 'board'), text: () => yr(Math.round(M.rootsYear(now) / 10) * 10) });
    ups.push(s => {
      const y = M.rootsYear(s.c);
      for (const { f, i, m } of bars) {
        const w = Math.max((y - f.from) * tl.u, 0); m.visible = w > 0.02; m.scale.set(Math.max(w, 1e-3), 1, 1);
        m.position.copy(tl.X(f.from, 0.2)).add(V(w / 2, 0, Z(i)));
      }
      links.forEach((a, j) => { const f = M.FAITHS[j + 1], on = y > f.from; a.visible = on; if (on) setArrow(a, tl.X(f.from, 0.4).add(V(0, 0, Z(0) - 0.2)), V(0, 0, Z(j + 1) - Z(0) + 0.5)); });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
