// The figure: three scenes along +x, the camera flying between them page by page.
// The United States growing west, acquisition by acquisition, 1783–1853 (the newest land red, the rest blue); on the
// removal page, the Cherokee Trail of Tears to Indian Territory. The Erie Canal as a stair of locks lifting a boat.
// The Declaration of Sentiments, its 100 signers filling in.
// Colour code: red is what the page is about (the newest acquisition, the one a page discusses, the people forced
// west, the canal boat, the women who signed); blue the rest of the nation, the water, the men who signed; dark
// Indian Territory.
import * as THREE from 'three';
import { part, box, shadeMat } from '../engine/parts.js';
import { fitMap, proj, sheet, tally, strip, crowd, own, grow, mark, live, smooth, fadeMat, V } from '../ush.js';
import { MISSISSIPPI, lonAt } from '../lines.js';
import * as M from './model.js';

export const ST = { grow: 0, canal: 60, seneca: 96 };
export const NA = { crop: [-126, -66, 24, 50], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.grow);

// which acquisition a tile of today's United States came in with (drawn on today's state lines, so approximate)
const LP = ['AR', 'MO', 'IA', 'ND', 'SD', 'NE', 'KS', 'OK', 'LA', 'MN'];
export function acqOf(t) {
  const west = t.lon < lonAt(MISSISSIPPI, t.lat), s = t.state;
  if (s === 'FL' || (!west && t.lat < 31 && t.lon > -90.5)) return 'florida';
  if (!west) return 'us1783';
  if (s === 'TX' || (s === 'OK' && t.lon < -100)) return 'texas';
  if (LP.includes(s) || (s === 'MT' && t.lon > -112.5) || (s === 'WY' && t.lon > -109.5) || (s === 'CO' && t.lon > -106)) return 'louisiana';
  if (['WA', 'OR', 'ID', 'MT'].includes(s) || (s === 'WY' && t.lon < -110.5 && t.lat > 42)) return 'oregon';
  if (['AZ', 'NM'].includes(s) && t.lat < 32.6 && t.lon < -106.5) return 'gadsden';
  if (['CA', 'NV', 'UT', 'AZ', 'NM', 'CO', 'WY'].includes(s)) return 'cession';
  return null;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the nation growing west; the Trail of Tears ----------
  {
    const land = asm('land', root, { title: "북아메리카", sub: "종이 부조로 만든 땅(오늘날의 주 경계)" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.grow, 0, { graticule: 10, name: "육지" });
    for (const t of map.tiles) t.acq = t.country === 'USA' ? acqOf(t) : null;
    const L = M.ACQ.map(([key, name, year, how]) => {
      const g = asm(key, root, { title: `${name} (${year})`, sub: how });
      return { key, year, red: map.layer(g, { where: t => t.acq === key, pal: 'red', name, lift: 0.45 }), blue: map.layer(g, { where: t => t.acq === key, pal: 'blue', name, lift: 0.45 }) };
    });
    const ig = asm('territory', root, { title: "인디언 준주", sub: "쫓겨난 부족들이 보내진 곳: 오늘날의 오클라호마" });
    const itL = map.layer(ig, { where: t => t.state === 'OK' && t.lon > -100, pal: 'dark', name: "인디언 준주", lift: 0.6 });
    const tg = asm('trail', root, { title: "눈물의 길", sub: `체로키족 강제 이주, ${M.REMOVAL.trail}` });
    const route = map.route(tg, M.TRAIL, { pal: 'ink', r: 0.06, lift: 0.5, name: "눈물의 길" });
    const N = 28, ppl = crowd(tg, N, { pal: 'red', tone: 'mid', name: "서쪽으로 쫓겨난 체로키 사람들" });
    const LBL = { louisiana: [-99, 42], florida: [-82, 28.5], texas: [-99, 31], oregon: [-120, 45], cession: [-116, 38], gadsden: [-110, 31.5], us1783: [-83, 37] };
    for (const [key, name, year] of M.ACQ) labels.push(mark(`${name.replace(', 1783', '')} ${year === 1783 ? '' : year}`, () => {
      const y = M.growYear(now); return (focusAll || y >= year) && !trailOn ? V(...NP(...LBL[key])).setY(1.3) : null; }, 'tick'));
    labels.push(mark("인디언 준주", () => trailOn ? V(...NP(-97, 35.2)).setY(1.4) : null, 'vec'), live(V(...NP(-125, 49)).setY(1), () => trailOn ? M.REMOVAL.trail : `${Math.floor(M.growYear(now))}`, 'board'));
    let focusAll = false, trailOn = false;
    const FOCUS = { tx: ['texas'], or: ['oregon'], mc: ['cession', 'gadsden'] };
    ups.push((s, look) => {
      const y = M.growYear(s.c), f = M.growFade(s.c);
      trailOn = (look.trail ?? 0) > 0.5;
      const fk = Object.keys(FOCUS).find(k => (look[k] ?? 0) > 0.5), focus = fk ? FOCUS[fk] : null;
      focusAll = !!focus;
      const newest = M.latest(y)?.[0];
      for (const a of L) {
        const u = trailOn ? (a.year <= 1830 ? 1 : 0) : focus ? 1 : smooth(a.year, a.year + 1.2, y) * f;
        const red = trailOn ? false : focus ? focus.includes(a.key) : a.key === newest;
        a.red.all(red ? u : 0); a.blue.all(red ? 0 : u);
      }
      itL.all(trailOn ? 1 : 0);
      map.flush();
      route.visible = trailOn; ppl.visible = trailOn;
      if (trailOn) { const u = M.trailU(s.c); ppl.begin(); for (let i = 0; i < N; i++) { const w = (u + i / N) % 1; if (w < 0.97) { const p = route.at(w); ppl.put(p.x, p.y - 0.05, p.z, 1.5); } } ppl.end(); }
    });
  }

  // ---------- the Erie Canal: a stair of locks ----------
  {
    const X = ST.canal, n = M.STEPS_DRAWN, w = 2.4, dh = 0.7, x0 = X - (n + 2) * w / 2, D = 1.6;
    const cg = asm('canal', root, { title: "이리 운하", sub: `${M.ERIE.miles}마일, 갑문 ${M.ERIE.locks}개, 약 ${M.ERIE.rise}피트 올라감` });
    strip(cg, (n + 2) * w + 1, 5, [X, 0, 0], "땅");
    // the ground under each pool, stepping up; walls on the far side
    for (let i = 0; i <= n + 1; i++) {
      const top = Math.max(0, Math.min(i, n)) * dh, x = x0 + (i + 0.5) * w;
      part(cg, box(w, top + 0.3, D + 1.2, 0.02), { pal: 'paper', tone: 'mid', name: "운하 둑", pos: [x, (top + 0.3) / 2, -D / 2 - 0.6] });
      if (top > 0) part(cg, box(w, top, D, 0.02), { pal: 'base', tone: 'lo', name: "운하 바닥", pos: [x, top / 2 + 0.06, 0.3] });
    }
    const lg = asm('locks', root, { title: "락", sub: `각각 배를 약 ${M.perLock().toFixed(1)}피트 올림` });
    const water = [], wm = fadeMat('blue', 0.45);
    for (let i = 0; i <= n + 1; i++) {
      const m = part(lg, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'lo', name: i === 0 ? "허드슨강 쪽" : i === n + 1 ? "이리호 쪽" : "갑문 안의 물", mat: wm });
      m.userData.home = null; water.push(m);
      if (i > 0 && i <= n) part(lg, box(0.14, dh * (i + 1.2), D + 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "갑문의 문", pos: [x0 + i * w, dh * (i + 1.2) / 2 + 0.06, 0.3] });
    }
    const bg = asm('boat', root, { title: "운하 배", sub: "예선로의 노새가 끌고 있음" });
    const boat = new THREE.Group(); bg.add(boat);
    part(boat, box(1.5, 0.35, 0.8, 0.06), { pal: 'red', tone: 'mid', name: "운하 배" }); part(boat, box(0.7, 0.3, 0.6, 0.04), { pal: 'paper', tone: 'mid', name: "객실", pos: [-0.2, 0.32, 0] });
    own(boat);
    labels.push(mark("허드슨강 쪽", V(x0 + 0.5 * w, 0.6, 2.2)), mark("이리호 쪽으로", V(x0 + (n + 1.5) * w, n * dh + 0.6, 2.2)),
      live(V(X, n * dh + 2.6, 0), () => `실제 갑문 ${M.ERIE.locks}개 중 그린 ${n}개 가운데 ${Math.min(n, Math.floor(M.boatAt(now)) + 1)}번째 갑문`, 'board'));
    const level = (c, i) => i === 0 ? 0 : i === n + 1 ? n * dh : (i - 1 + M.lockLevel(c, i - 1)) * dh;   // pool i's surface
    ups.push(s => {
      for (let i = 0; i <= n + 1; i++) { const top = level(s.c, i) + 0.5, base = Math.max(0, Math.min(i, n)) * dh; const m = water[i]; m.scale.set(w - 0.16, Math.max(top - base, 0.02), D); m.position.set(x0 + (i + 0.5) * w, base + 0.06 + (top - base) / 2, 0.3); }
      const b = M.boatAt(s.c), i = Math.min(n, Math.floor(b));
      boat.position.set(x0 + (b + 0.5) * w, level(s.c, Math.min(n + 1, i + (b - i > 0.5 ? 1 : 0))) + 0.75, 0.3);
    });
  }

  // ---------- Seneca Falls: the Declaration of Sentiments and its signers ----------
  {
    const X = ST.seneca, W = 6, Hh = 7;
    const dg = asm('sentiments', root, { title: "감정 선언문", sub: `뉴욕의 세니커폴스, ${M.SENECA.dates}` });
    sheet(dg, { w: W, h: Hh, rows: 20, name: "감정 선언문", at: [X, 0, 0] });
    part(dg, box(W - 0.5, 0.8, 0.03, 0.02), { pal: 'red', tone: 'lo', name: "all men and women are created equal", pos: [X, Hh - 1.4, 0.04] });
    const wg = asm('women', root, { title: "서명한 여성들", sub: `여성 ${M.SENECA.women}명` }), mg = asm('men', root, { title: "서명한 남성들", sub: `“참석한 신사들” 아래의 남성 ${M.SENECA.men}명` });
    const tw = tally(wg, M.SENECA.women, { at: [X - W / 2 - 4.6, 0.2, 0.2], per: 10, s: 0.3, gap: 0.08, pal: 'red', name: "서명한 여성 한 명" });
    const tm = tally(mg, M.SENECA.men, { at: [X + W / 2 + 0.6, 0.2, 0.2], per: 10, s: 0.3, gap: 0.08, pal: 'blue', name: "서명한 남성 한 명" });
    labels.push(mark("“all men and women are created equal”", V(X + W / 2 + 0.3, Hh - 1.4, 0.2), "vec red"), mark('women', V(X - W / 2 - 2.7, 3.4, 0.2)), mark('men', V(X + W / 2 + 2.5, 2.0, 0.2)),
      live(V(X, -0.6, 0.6), () => `서명자 ${M.SIGNERS}명 중 ${M.signedN(now)}명`, 'mark'));
    ups.push(s => { const k = M.signedN(s.c); tw.show(Math.min(k, M.SENECA.women)); tm.show(Math.max(0, k - M.SENECA.women)); });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
