// The figure for Period 8, 1945–1980: one scene per idea along +x, the camera flying between them page by page.
// Maps are paper relief (history/maps.js); charts are graph paper (kit.js); the rest are paper dioramas.
// Colour code. Cold War pages (the cover, Europe and Korea, Cuba, Vietnam): red is the United States and its allies,
// blue the Soviet Union, its bloc and the communist side, dark the nonaligned. Home-front pages: red is the change the
// page follows (the movement, the people named, the growth, the new law, the protest), blue the resistance or the
// thing in decline (segregationists, the Rust Belt, the states that rescinded), dark the federal government's force
// and the background. Each scene runs a date clock (model.js: yearOf) out and back, so nothing jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, bars, dot, putAt, region } from '../kit.js';
import { hexMap, inPoly, ship, army, pawn, crowd, house, factory, timeline } from '../maps.js';
import * as M from './model.js';

// where each scene sits along x (the North America map serves four pages: 8.4, 8.7, 8.10, 8.14)
// live values the readout shows that only the figure knows (the share of Korea each side holds)
export const NOW = { unShare: 0, pres: '' };
export const ST = { world: 0, europe: 50, red: 100, na: 140, levit: 186, rights: 224, viet: 266, great: 306, expand: 344, youth: 386, env: 424, synth: 464 };

const TAU = 2 * Math.PI;
const { smooth, frac } = M;
let seed = 19451980;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), UPY = V(0, 1, 0), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const on = (y, t, w = 0.3) => smooth(t, t + w, y);   // 0 before t, 1 from t + w
const clamp = M.clamp01;
const fmtK = n => Math.round(n).toLocaleString('en-US');
// a tile changing hands: h runs 0 → 1 (old side → new); the old side sinks into the land, then the new one rises, so the
// two never stand in one place at once. Returns the new side's raise; old(h) the old side's.
const gain = h => Math.max(0, 2 * h - 1), lose = h => Math.max(0, 1 - 2 * h);
// h for a tile that changes hands at t over w years (a ramp, so a front flows across the tiles rather than flipping)
const held = (y, t, w) => smooth(t, t + w, y);
// each tile's place within its group (a country): 0 at the group's centre, 1 at its farthest tile, so a change can
// spread out from the middle of a country over a short delay instead of every tile at once
function spread(tiles, key) {
  const c = new Map();
  for (const t of tiles) { const k = key(t); if (!c.has(k)) c.set(k, [0, 0, 0, 0]); const q = c.get(k); q[0] += t.lon; q[1] += t.lat; q[2]++; }
  const d = new Float32Array(tiles.length);
  for (const t of tiles) { const q = c.get(key(t)); d[t.i] = Math.hypot(t.lon - q[0] / q[2], t.lat - q[1] / q[2]); q[3] = Math.max(q[3], d[t.i]); }
  for (const t of tiles) { const q = c.get(key(t)); d[t.i] = q[3] ? d[t.i] / q[3] : 0; }
  return d;
}
// a turn from angle a to b by u, the short way round
const turn = (a, b, u) => a + (Math.atan2(Math.sin(b - a), Math.cos(b - a))) * u;

// many copies of one small solid: put(x, y, z, s) between begin() and end(); the mesh sits at o for picking
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s, ry = 0) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, ry ? Q1.setFromAxisAngle(UPY, ry) : Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a transport plane (the airlift's C-54): fuselage along +x, wings, tail
function plane(parent, { pal = 'paper', s = 1, name = "avião de transporte C-54" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.035 * s, 0.36 * s, 12).rotateZ(Math.PI / 2), { pal, tone: 'mid', name });
  part(g, box(0.07 * s, 0.012 * s, 0.4 * s, 0.004), { pal, tone: 'mid', name, pos: [0.02 * s, 0, 0] });
  part(g, box(0.05 * s, 0.07 * s, 0.012 * s, 0.004), { pal, tone: 'mid', name, pos: [-0.16 * s, 0.04 * s, 0] });
  return g;
}
// great-circle distance (km) and the point at a distance and bearing, for the missile ranges
const R_E = 6371, rad = Math.PI / 180;
const gcKm = (lo1, la1, lo2, la2) => { const a = Math.sin((la2 - la1) * rad / 2) ** 2 + Math.cos(la1 * rad) * Math.cos(la2 * rad) * Math.sin((lo2 - lo1) * rad / 2) ** 2; return 2 * R_E * Math.asin(Math.sqrt(a)); };
const dest = (lo, la, km, brg) => { const dl = km / R_E, p1 = la * rad, th = brg * rad, p2 = Math.asin(Math.sin(p1) * Math.cos(dl) + Math.cos(p1) * Math.sin(dl) * Math.cos(th));
  return [lo + Math.atan2(Math.sin(th) * Math.sin(dl) * Math.cos(p1), Math.cos(dl) - Math.sin(p1) * Math.sin(p2)) / rad, p2 / rad]; };
// the label of a board: shown only while the board is
const boardTitle = (html, at, shown) => ({ cls: 'board', html, at: () => shown() ? at() : null });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 8.1 the cover: the world splits into blocs, 1945–1980 ----------
  {
    const X = ST.world;
    const g = asm('worldmap', root, { title: "O mundo, 1945–1980", sub: "a descolonização dobrou o número de Estados" });
    const map = hexMap(g, 'world', { at: [X, 0, 0], width: 34, graticule: 30, crop: [-170, 190, -47, 76], name: "Terra" });
    const cn = t => t.country === 'Germany' ? (inPoly(M.EAST_DE, t.lon, t.lat) ? 'East Germany' : "Alemanha Ocidental") : t.country === 'Vietnam' ? (t.lat > 17 ? "Vietnã do Norte" : "Vietnã do Sul") : t.country;
    const natoAt = new Map(M.NATO.members.map(c => [c, M.NATO.at])); for (const [t, l] of M.NATO.later) for (const c of l) natoAt.set(c, t);
    const allyAt = new Map(M.ALLIES.map(([t, c]) => [c, t]));
    const redAt = new Map(M.RED_STATES.map(([t, c]) => [c, t])); for (const c of M.USSR) redAt.set(c, 1945);
    const bloc = c => M.USSR.includes(c) || M.WARSAW.members.includes(c);
    const ng = asm('nato', root, { title: "A OTAN e os aliados dos EUA", sub: "segurança coletiva: um ataque a um é um ataque a todos" });
    const natoL = map.layer(ng, { pal: 'red', where: t => natoAt.has(cn(t)), name: "Membro da OTAN", lift: 0.32 });
    const allyL = map.layer(ng, { pal: 'red', where: t => allyAt.has(cn(t)), name: "Aliado dos EUA por tratado", lift: 0.13 });
    const bg = asm('bloc', root, { title: "A União Soviética e os Estados comunistas", sub: "a URSS, o Pacto de Varsóvia, a China e outros" });
    const sovL = map.layer(bg, { pal: 'blue', where: t => bloc(cn(t)), name: "URSS e Pacto de Varsóvia", lift: 0.32 });
    const commL = map.layer(bg, { pal: 'blue', where: t => redAt.has(cn(t)) && !bloc(cn(t)), name: "Estado comunista", lift: 0.13 });
    const yg = asm('nonaligned', root, { title: "Os não alinhados", sub: "Iugoslávia, Índia, Egito, Indonésia, Gana: a conferência de Belgrado, 1961" });
    const nonL = map.layer(yg, { pal: 'dark', where: t => M.YUGO.includes(t.country) || M.NONALIGNED.members.includes(t.country), name: "Estado não alinhado", lift: 0.13 });
    const hg = asm('hot', root, { title: "Pontos de tensão", sub: "crises e guerras da Guerra Fria, 1948–1979" });
    const pins = M.HOT.map(([t, nm, lo, la]) => ({ t, nm, p: map.pin(hg, lo, la, { pal: 'ink', name: nm, s: 2.4 }), lo, la }));
    // détente: a line between the capitals, drawn in 1972 and taken back with Afghanistan
    const dg = asm('detente', root, { title: "Détente (distensão)", sub: "Nixon em Pequim e Moscou, 1972: SALT I; os Acordos de Helsinque, 1975" });
    const dline = map.growRoute(dg, [[-77.0, 38.9], [-30, 58], [37.6, 55.75]], { pal: 'dark', r: 0.09, lift: 0.4, arc: 0.12, name: "Détente (distensão)" });
    // a takeover or an alliance spreads out from the middle of each country over SP years, each tile ramping over W0
    const sp = spread(map.tiles, cn), SP = 0.6, W0 = 0.7;   // years: long enough that each tile is seen to grow in
    const at = (t, d) => on(y, d + SP * sp[t.i], W0);
    let y = 1945, cur = null, det = 0;
    labels.push(mark('NATO', () => map.P(-35, 47, 0.3)), mark('USSR', () => map.P(95, 62, 0.5)), mark("Pacto de Varsóvia", () => y > M.WARSAW.at ? map.P(26, 45, 0.5) : null),
      mark('China', () => y > 1949.8 ? map.P(104, 33, 0.3) : null), live(() => map.P(-150, -38, 0.1), () => `${Math.floor(y)}`, 'board'),
      mark('détente', () => det > 0.6 ? dline.at(0.5).add(V(0, 0.5, 0)) : null, 'tick'),
      ...pins.map(q => mark(`${q.nm}, ${Math.floor(q.t)}`, () => cur === q ? q.p.top().add(V(0, 1.0, 0)) : null)));
    ups.push(s => {
      y = M.yearOf('world', s);
      natoL.set(t => at(t, natoAt.get(cn(t))));
      allyL.set(t => at(t, allyAt.get(cn(t))));
      sovL.set(t => { const c = cn(t); if (M.USSR.includes(c)) return 1; const a = at(t, redAt.get(c)), w = on(y, M.WARSAW.at + 0.3 * sp[t.i], W0) * (c === 'Albania' ? 1 - on(y, M.WARSAW.albaniaOut, 0.3) : 1); return a * (0.4 + 0.6 * w); });
      commL.set(t => at(t, redAt.get(cn(t))));
      nonL.set(t => M.YUGO.includes(t.country) ? at(t, M.YUGO_SPLIT) : at(t, M.NONALIGNED.at));
      // each crisis: its pin grows in, swells, and settles to a small mark as the next one comes
      cur = null;
      for (const q of pins) { const k = y - q.t, g = smooth(0, 0.3, k), b = Math.exp(-Math.max(k, 0) / 1.6); q.p.scale.setScalar(Math.max(g * (0.55 + 1.1 * b), 1e-3)); if (k >= 0 && k < 3) cur = q; }
      det = on(y, M.DETENTE[0], 0.8) * (1 - on(y, M.DETENTE[1] - 0.3, 0.3));
      dline.set(det);
      map.flush();
    });
  }

  // ---------- 8.2 containment, 1947–1955: Europe (left) and Korea (right) on one date ----------
  {
    const X = ST.europe;
    const g = asm('eumap', root, { title: "Europa, 1947–1955", sub: "dividida pela Cortina de Ferro" });
    const map = hexMap(g, 'europe', { at: [X - 4, 0, 0], width: 17, graticule: 10, crop: [-11, 34, 35, 64], name: "Terra" });
    const cn = t => t.country === 'Germany' ? (inPoly(M.EAST_DE, t.lon, t.lat) ? 'East Germany' : "Alemanha Ocidental") : t.country;
    const natoAt = new Map(M.NATO.members.map(c => [c, M.NATO.at])); for (const [t, l] of M.NATO.later) for (const c of l) natoAt.set(c, t);
    const redAt = new Map(M.RED_STATES.map(([t, c]) => [c, t])); for (const c of M.USSR) redAt.set(c, 1945); redAt.set('East Germany', 1945.5);
    const sp = spread(map.tiles, cn), at = (t, d, w = 0.35) => on(y, d + 0.3 * sp[t.i], w);   // each change spreads out from a country's middle
    const ng = asm('nato2', root, { title: "OTAN", sub: "abril de 1949: doze nações; Grécia e Turquia em 1952; Alemanha Ocidental em 1955" });
    const natoL = map.layer(ng, { pal: 'red', where: t => natoAt.has(cn(t)), name: "Membro da OTAN", lift: 0.2 });
    const eg = asm('east', root, { title: "O bloco soviético", sub: "a URSS e seus satélites; o Pacto de Varsóvia, 1955" });
    const eastL = map.layer(eg, { pal: 'blue', where: t => (redAt.has(cn(t)) || M.YUGO.includes(t.country)) && t.country !== 'Kazakhstan', name: "Bloco soviético", lift: 0.2 });
    const yg = asm('yugo', root, { title: "Iugoslávia", sub: "comunista, mas expulsa do bloco soviético em 1948" });
    const yugoL = map.layer(yg, { pal: 'dark', where: t => M.YUGO.includes(t.country), name: "Iugoslávia", lift: 0.12 });
    const cg = asm('curtain', root, { title: "A Cortina de Ferro", sub: "“De Stettin, no Báltico, a Trieste, no Adriático”: Churchill, março de 1946" });
    map.route(cg, M.CURTAIN, { pal: 'ink', r: 0.05, lift: 0.36, name: "Cortina de Ferro" });
    // Marshall aid as crates at each capital, one per $100 million, stacked as the money is spent; Truman's crates first
    const ag = asm('marshall', root, { title: "O Plano Marshall", sub: "cerca de US$ 13.3 bilhões, 1948–1952: um caixote para cada US$ 100 milhões" });
    const CAP = { 'United Kingdom': [-0.13, 51.5], France: [2.35, 48.86], 'West Germany': [7.1, 50.73], Italy: [12.5, 41.9], Netherlands: [4.9, 52.37], Belgium: [4.35, 50.85],
      Austria: [16.37, 48.2], Denmark: [12.57, 55.68], Norway: [10.75, 59.91], Greece: [23.73, 37.98], Sweden: [18.07, 59.33], Turkey: [32.85, 39.93], Ireland: [-6.26, 53.35], Portugal: [-9.14, 38.72] };
    const CR = 0.17, crates = swarm(ag, new THREE.BoxGeometry(CR, CR, CR), 200, { pal: 'paper', tone: 'hi', name: "Ajuda: US$ 100 milhões", o: [X - 4, 0, 0], r: 9 });
    const tg = asm('truman', root, { title: "A Doutrina Truman", sub: "março de 1947: US$ 400 milhões para a Grécia e a Turquia" });
    const tcrates = swarm(tg, new THREE.BoxGeometry(CR, CR, CR), 8, { pal: 'base', tone: 'hi', name: "Ajuda: US$ 100 milhões", o: [X + 2, 0, 3], r: 4 });
    // n crates (n may be fractional: the newest crate drops in and grows as its $100 million is spent)
    const col = (n, lo, la, out) => { const p = map.P(lo, la, 0.2); for (let k = 0; k < Math.ceil(n - 1e-4); k++) { const u = smooth(0, 1, Math.min(1, n - k));
      out.put(p.x + ((k % 4) % 2 - 0.5) * (CR + 0.015), p.y + CR / 2 + Math.floor(k / 4) * (CR + 0.01) + 0.5 * (1 - u), p.z + (Math.floor((k % 4) / 2) - 0.5) * (CR + 0.015), u); } };
    // the airlift: three corridors into Berlin, planes on them while the blockade lasts
    const bg = asm('airlift', root, { title: "A Ponte Aérea de Berlim", sub: "junho de 1948 – setembro de 1949: cerca de 2.3 milhões de toneladas por via aérea" });
    const berlin = map.pin(bg, ...M.BERLIN.at, { pal: 'red', name: "Berlim Ocidental", s: 0.9 });
    const cors = M.BERLIN.corridors.map(([a, b]) => ({ a: map.P(...a, 0.55), b: map.P(...b, 0.55) }));
    const planes = cors.flatMap((c, i) => [0, 1, 2].map(k => ({ c, off: (k + i / 3) / 3, m: plane(bg, { s: 1.4 }) })));
    // Korea: the front, tile by tile, from dated holds (model.js FRONT); between holds it moves out from the advancing side
    const KX = X + 9.2, kmap = hexMap(root, 'pacific', { at: [KX + 17.9, 0, 17.6], width: 95.1, graticule: 2, crop: [123.8, 131.2, 33.0, 43.0], name: "Terra" });
    const isK = t => t.country === 'North Korea' || t.country === 'South Korea';
    const KT = kmap.tiles.filter(isK), kidx = new Map(KT.map((t, j) => [t.i, j]));
    const flips = KT.map(() => []), held0 = KT.map(t => M.FRONT[0][1](t.lon, t.lat) ? 1 : 0);
    {
      let cur = held0.slice();
      for (let k = 0; k < M.FRONT.length - 1; k++) {
        const [ta, , seedAt] = M.FRONT[k], [tb, hb] = M.FRONT[k + 1], next = KT.map(t => hb(t.lon, t.lat) ? 1 : 0);
        for (const gain of [1, 0]) {
          const dist = KT.map((t, j) => cur[j] === gain ? 0 : Infinity), q = KT.map((t, j) => j).filter(j => dist[j] === 0);
          if (gain === 1 && seedAt) { const n = kidx.get(kmap.near(...seedAt).i); if (n !== undefined && dist[n]) { dist[n] = 1; q.push(n); } }
          for (let h = 0; h < q.length; h++) for (const nb of KT[q[h]].nb) { const j = kidx.get(nb); if (j !== undefined && dist[j] === Infinity) { dist[j] = dist[q[h]] + 1; q.push(j); } }
          const ch = KT.map((t, j) => j).filter(j => cur[j] !== next[j] && next[j] === gain), mx = Math.max(1, ...ch.map(j => Number.isFinite(dist[j]) ? dist[j] : 0));
          for (const j of ch) flips[j].push([ta + (tb - ta) * Math.min(1, (Number.isFinite(dist[j]) ? dist[j] : mx) / mx) * 0.999, gain]);
        }
        cur = next;
      }
      flips.forEach(f => f.sort((a, b) => a[0] - b[0]));
    }
    // a tile's hold, 0 (North) to 1 (UN), ramping over FW years at each change so the front flows from tile to tile
    const FW = 0.06;
    const stepAt = (j, y) => { let h = held0[j]; for (const [t, s] of flips[j]) { if (t > y) break; h = s; } return h; };
    const heldAt = (j, y) => { let h = held0[j]; for (const [t, s] of flips[j]) { if (t > y) break; h += (s - h) * smooth(t, t + FW, y); } return h; };
    // where each army stands: the mean of its side's tiles that touch the other's, sampled through the war and smoothed
    // over a fortnight, so the tokens glide with the front instead of jumping as tiles change
    const FS = 0.004, F0 = M.KOREA.invade, NF = Math.ceil((M.KOREA.armistice - F0) / FS) + 1, track = [new Float32Array(NF * 2), new Float32Array(NF * 2)];
    {
      const raw = [[], []];
      for (let i = 0; i < NF; i++) {
        const yy = F0 + i * FS, H = KT.map((t, j) => stepAt(j, yy));
        for (const side of [1, 0]) {
          let lo = 0, la = 0, n = 0;
          KT.forEach((t, j) => { if (H[j] === side && t.nb.some(b => kidx.has(b) && H[kidx.get(b)] !== side)) { lo += t.lon; la += t.lat; n++; } });
          raw[side].push(n ? [lo / n, la / n] : raw[side][i - 1] || [127.5, 38]);
        }
      }
      for (const side of [0, 1]) for (let i = 0; i < NF; i++) {
        let lo = 0, la = 0, n = 0;
        for (let k = Math.max(0, i - 4); k <= Math.min(NF - 1, i + 4); k++) { lo += raw[side][k][0]; la += raw[side][k][1]; n++; }
        track[side][2 * i] = lo / n; track[side][2 * i + 1] = la / n;
      }
    }
    const frontAt = (side, y) => { const f = Math.min(Math.max((y - F0) / FS, 0), NF - 1.001), i = Math.floor(f), u = f - i, T = track[side];
      return [T[2 * i] + (T[2 * i + 2] - T[2 * i]) * u, T[2 * i + 1] + (T[2 * i + 3] - T[2 * i + 1]) * u]; };
    const ug = asm('un', root, { title: "A Coreia do Sul e as forças da ONU", sub: "dezesseis nações enviaram tropas; a maioria era americana" });
    const unL = kmap.layer(ug, { pal: 'red', where: isK, name: "Sob controle da Coreia do Sul e da ONU", lift: 0.32 });
    const kg = asm('kpa', root, { title: "A Coreia do Norte e, a partir de outubro de 1950, a China", sub: "o Exército Popular da Coreia e os Voluntários do Povo Chinês" });
    const kpaL = kmap.layer(kg, { pal: 'blue', where: isK, name: "Sob controle da Coreia do Norte", lift: 0.32 });
    const chL = kmap.layer(kg, { pal: 'blue', where: t => t.country === 'China', name: 'China', lift: 0.12 });
    const pg = asm('parallel', root, { title: "O paralelo 38", sub: "onde a Coreia foi dividida em 1945; a linha do armistício passa perto dele" });
    kmap.route(pg, [[124.6, 38], [128.75, 38]], { pal: 'ink', r: 0.06, lift: 0.45, name: "paralelo 38" });
    const kp = asm('kplaces', root, { title: "A guerra da Coreia", sub: "junho de 1950 – julho de 1953" });
    for (const [nm, lo, la] of [["Seul", 126.98, 37.57], ["Pusan", 129.04, 35.18], ["Pyongyang", 125.75, 39.03], ["Panmunjom", 126.68, 37.96]]) kmap.pin(kp, lo, la, { name: nm, s: 1.6 });
    const ig = asm('inchon', root, { title: "O desembarque em Inchon", sub: "15 de setembro de 1950: na retaguarda das linhas do Norte" });
    const iship = ship(ig, { pal: 'red', s: 1.4, name: "Força de desembarque" }), iA = kmap.P(124.6, 36.9, 0.05), iB = kmap.P(126.45, 37.42, 0.05);
    const rArmy = army(ug, { pal: 'red', s: 1.6, name: "Forças da ONU" }), bArmy = army(kg, { pal: 'blue', s: 1.6, name: "Forças norte-coreanas e chinesas" });
    let y = 1947, unShare = 0;
    labels.push(mark("Seul", () => kmap.P(126.4, 37.7, 0.9)), mark("Pusan", () => kmap.P(129.5, 34.9, 0.9)), mark("Pyongyang", () => kmap.P(125.2, 39.3, 0.9)),
      mark("Inchon", () => y > M.KOREA.inchon - 0.05 && y < M.KOREA.inchon + 0.12 ? kmap.P(124.9, 36.9, 0.6) : null),
      mark("paralelo 38", () => kmap.P(124.4, 38.25, 0.5), 'tick'), mark("Yalu", () => kmap.P(124.6, 40.4, 0.3), 'tick'), mark('China', () => kmap.P(125.0, 42.0, 0.3)),
      mark("Berlim", () => map.P(14.3, 52.9, 0.8)), mark("Cortina de Ferro", () => map.P(14.4, 47.0, 0.5), 'tick'),
      mark('NATO', () => y > M.NATO.at ? map.P(-1.5, 46.5, 0.4) : null), mark("Pacto de Varsóvia", () => y > M.WARSAW.at ? map.P(24, 50, 0.4) : null),
      mark("Grécia", () => map.P(21.8, 39.6, 0.4), 'tick'), mark("Turquia", () => map.P(35.0, 39.0, 0.4), 'tick'));
    const P2 = V();
    ups.push(s => {
      y = M.yearOf('europe', s);
      natoL.set(t => at(t, natoAt.get(cn(t))));
      eastL.set(t => { const c = cn(t); if (M.USSR.includes(c)) return 1; if (c === 'East Germany') return 0.4 + 0.3 * at(t, M.GDR, 0.15) + 0.3 * at(t, M.WARSAW.at, 0.15);
        if (M.YUGO.includes(c)) return 0.6 * lose(at(t, M.YUGO_SPLIT, 0.12));
        return at(t, redAt.get(c)) * (0.6 + 0.4 * at(t, M.WARSAW.at, 0.15)); });
      yugoL.set(t => gain(at(t, M.YUGO_SPLIT, 0.12)));
      crates.begin();
      for (const [c, [lo, la]] of Object.entries(CAP)) col(M.MARSHALL.aid[c] / 100 * M.marshallSpent(y), lo, la, crates);
      crates.end();
      tcrates.begin(); const tr = on(y, M.TRUMAN.at, 0.25); col(M.TRUMAN.greece / 100 * tr, 23.73, 39.0, tcrates); col(M.TRUMAN.turkey / 100 * tr, 33.2, 40.8, tcrates); tcrates.end();
      // the airlift: planes fly the corridors (easing out of the take-off and into the landing) while it lasts
      const lift = on(y, M.BERLIN.lift, 0.04) * (1 - on(y, M.BERLIN.end - 0.04, 0.04));
      for (const q of planes) {
        const u = frac(s.c / 4 + q.off);
        q.m.visible = lift > 0.01; if (!q.m.visible) continue;
        q.m.position.lerpVectors(q.c.a, q.c.b, 0.5 - 0.5 * Math.cos(Math.PI * u) * 0.35 + (u - 0.5) * 0.65); q.m.position.y += 0.25 * Math.sin(Math.PI * u);
        q.m.scale.setScalar(Math.max(ends(u, 0.12) * lift, 1e-3));
        q.m.rotation.y = Math.atan2(-(q.c.b.z - q.c.a.z), q.c.b.x - q.c.a.x);
      }
      // Korea: before the invasion both halves stand low; each tile sinks to the land and rises in the other side's colour
      const war = 0.55 + 0.45 * on(y, M.KOREA.invade - 0.02, 0.02);
      let hsum = 0;
      const H = KT.map((t, j) => heldAt(j, y));
      unL.set(t => { const h = H[kidx.get(t.i)]; hsum += h; return gain(h) * war; });
      kpaL.set(t => lose(H[kidx.get(t.i)]) * war);
      unShare = hsum / KT.length;
      chL.set(() => on(y, M.KOREA.china, 0.05) * (1 - on(y, M.KOREA.armistice + 0.1, 0.1)));
      // the armies glide with the front and face the way they move: north while the UN advances, south in retreat
      const sa = on(y, M.KOREA.invade, 0.015) * (1 - on(y, M.KOREA.armistice, 0.03));
      rArmy.visible = bArmy.visible = sa > 0.01;
      if (rArmy.visible) {
        const fr = frontAt(1, y), fb = frontAt(0, y), v = (frontAt(1, y + 0.01)[1] - frontAt(1, y - 0.01)[1]) / 0.02;   // degrees of latitude a year
        rArmy.position.copy(kmap.P(fr[0], fr[1] - 0.45, 0.35)); bArmy.position.copy(kmap.P(fb[0], fb[1] + 0.45, 0.35));
        rArmy.rotation.y = Math.PI / 2 * Math.tanh(v / 6 + 1); bArmy.rotation.y = -Math.PI / 2 * Math.tanh(-v / 6 + 1);
        rArmy.scale.setScalar(Math.max(sa, 1e-3)); bArmy.scale.setScalar(Math.max(sa, 1e-3));
      }
      // Inchon: the landing force sails in from the Yellow Sea, slowing to the beach
      const iu = smooth(M.KOREA.inchon - 0.05, M.KOREA.inchon, y), iv = on(y, M.KOREA.inchon - 0.06, 0.01) * (1 - on(y, M.KOREA.inchon + 0.03, 0.02));
      iship.visible = iv > 0.01;
      if (iship.visible) { iship.position.lerpVectors(iA, iB, iu); iship.rotation.y = Math.atan2(-(iB.z - iA.z), iB.x - iA.x); iship.scale.setScalar(iv); }
      map.flush(); kmap.flush();
    });
    // what the readout reads
    ups.push(() => { NOW.unShare = unShare; });
  }

  // ---------- 8.3 the Red Scare: a hearing room; the audience, named one by one ----------
  {
    const X = ST.red;
    part(root, box(11, 0.08, 7.4, 0.02), { pal: 'board', tone: 'faint', name: "Chão", pos: [X, -0.04, 0.2] });
    const dg = asm('dais', root, { title: "A comissão", sub: "o HUAC (desde 1938) e a subcomissão do Senado de McCarthy" });
    part(dg, box(7.4, 0.3, 1.8, 0.04), { pal: 'base', tone: 'mid', name: "Plataforma", pos: [X, 0.15, -2.3] });
    for (let k = -2; k <= 2; k++) part(dg, box(1.36, 0.6, 0.5, 0.03), { pal: 'base', tone: 'mid', name: "Mesa da comissão", pos: [X + k * 1.4, 0.6, -1.85 + 0.1 * k * k], rot: [0, -0.1 * k, 0] });
    for (const k of [-2, -1, 1, 2]) pawn(dg, { pal: 'paper', s: 2.6, name: "Membro da comissão" }).position.set(X + k * 1.4, 0.3, -2.45 + 0.1 * k * k);
    // a microphone at each seat, and the chairman's gavel (it beats once every 3 s, ten times a run)
    for (let k = -2; k <= 2; k++) { const mx = X + k * 1.4 + 0.25, mz = -1.75 + 0.1 * k * k; part(dg, cyl(0.016, 0.26, 8), { pal: 'dark', tone: 'mid', name: "Microfone", pos: [mx, 1.03, mz], ex: [0, 0.3, 0] });
      part(dg, new THREE.SphereGeometry(0.045, 12, 8), { pal: 'ink', tone: 'mid', name: "Microfone", pos: [mx, 1.18, mz], ex: [0, 0.3, 0] }); }
    part(dg, cyl(0.12, 0.03, 20), { pal: 'dark', tone: 'mid', name: "Bloco de som", pos: [X - 0.4, 0.915, -1.75] });
    const gavel = new THREE.Group(); dg.add(gavel); gavel.position.set(X - 0.62, 0.95, -1.75);
    part(gavel, cyl(0.018, 0.34, 8).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Martelo", pos: [0.17, 0, 0], ex: [0, 0.4, 0] });
    part(gavel, cyl(0.055, 0.16, 14).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Martelo", pos: [0.3, 0, 0], ex: [0, 0.4, 0] });
    const mg = asm('mccarthy', root, { title: "Senador Joseph McCarthy", sub: "republicano de Wisconsin: de Wheeling, 1950, até a censura, 1954" });
    const mc = pawn(mg, { pal: 'ink', s: 2.8, name: "Joseph McCarthy" }); mc.position.set(X, 0.3, -2.45); mc.children.forEach(c => { c.userData.home = null; });
    const wg = asm('witness', root, { title: "A testemunha", sub: "“O senhor é ou já foi…?”" });
    part(wg, box(1.6, 0.55, 0.7, 0.03), { pal: 'base', tone: 'mid', name: "Mesa da testemunha", pos: [X, 0.275, 0.2] });
    part(wg, cyl(0.02, 0.32, 8), { pal: 'dark', tone: 'mid', name: "Microfone", pos: [X, 0.71, -0.02] });
    pawn(wg, { pal: 'red', s: 1.7, name: "Testemunha" }).position.set(X, 0, 0.85);
    const tvg = asm('tv', root, { title: "Televisão", sub: "as audiências Exército–McCarthy, abril–junho de 1954: 36 dias no ar" });
    const cam = new THREE.Group(); tvg.add(cam); cam.position.set(X + 3.6, 0, 0.9);
    for (let k = 0; k < 3; k++) { const a = TAU * k / 3; part(cam, cyl(0.025, 1.1, 8), { pal: 'dark', tone: 'mid', name: "Tripé", pos: [0.22 * Math.cos(a), 0.5, 0.22 * Math.sin(a)], rot: [0.2 * Math.sin(a), 0, -0.2 * Math.cos(a)] }); }
    part(cam, box(0.7, 0.45, 0.42, 0.04), { pal: 'paper', tone: 'mid', name: "Câmera de televisão", pos: [0, 1.25, 0] });
    part(cam, cyl(0.12, 0.3, 20).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Lente", pos: [-0.48, 1.25, 0] });
    cam.rotation.y = -0.45;
    // the audience: sixty seats; each person is named at a seeded moment, more of them after 1950
    const ag = asm('named', root, { title: "O acusado", sub: "funcionários do governo, professores, escritores, atores, sindicalistas, homens gays e lésbicas" });
    const pg = new THREE.CylinderGeometry(0.05, 0.09, 0.26, 12); pg.translate(0, 0.13, 0);
    const people = [];
    for (let r = 0; r < 5; r++) for (let k = 0; k < 12; k++) people.push({ x: X - 4.4 + k * 0.8 + (r % 2) * 0.2, z: 1.7 + r * 0.42, t: 1947.3 + 7.4 * Math.sqrt(rand()) });
    const plain = swarm(ag, pg, 60, { pal: 'paper', tone: 'lo', name: "Plateia", o: [X, 0, 2.5], r: 6 }), named = swarm(ag, pg, 60, { pal: 'red', tone: 'mid', name: "Citados", o: [X, 0, 2.5], r: 6 });
    const hp = new THREE.SphereGeometry(0.07, 12, 8); hp.translate(0, 0.33, 0);
    const plainH = swarm(ag, hp, 60, { pal: 'paper', tone: 'lo', name: "Plateia", o: [X, 0, 2.5], r: 6 }), namedH = swarm(ag, hp, 60, { pal: 'red', tone: 'mid', name: "Citados", o: [X, 0, 2.5], r: 6 });
    let y = 1947, n = 0;
    labels.push(mark("a comissão", () => V(X - 2.8, 1.9, -2.4)), mark('witness', () => V(X + 0.9, 1.3, 0.9)), mark('McCarthy', () => y > 1950.1 && y < M.CENSURE.at ? V(X, 1.65, -2.4) : null),
      mark('television', () => y > M.HEARINGS.from - 0.1 ? V(X + 3.6, 2.0, 0.9) : null), live(() => V(X - 0.6, 0.0, 4.1), () => `${n} de ${people.length} citados`, 'tick'));
    ups.push(s => {
      y = M.yearOf('red', s); n = 0;
      plain.begin(); named.begin(); plainH.begin(); namedH.begin();
      // a person named stands up, and red spreads over them from within (the red figure grows through the paper one)
      for (const p of people) {
        const u = smooth(p.t, p.t + 0.12, y), s1 = 1.5, hop = 0.18 * Math.sin(Math.PI * u);
        n += y >= p.t;
        if (u < 1) { plain.put(p.x, 0, p.z, s1); plainH.put(p.x, 0, p.z, s1); }
        if (u > 0) { named.put(p.x, hop, p.z, s1 * (0.3 + 0.75 * u), s1 * (0.3 + 0.75 * u)); namedH.put(p.x, hop, p.z, s1 * (0.3 + 0.75 * u)); }
      }
      plain.end(); named.end(); plainH.end(); namedH.end();
      const mv = on(y, 1950.05, 0.08); mc.visible = mv > 0.01; mc.scale.setScalar(Math.max(mv, 1e-3));
      mc.rotation.z = -1.35 * on(y, M.CENSURE.at, 0.12); mc.position.y = 0.3 + 0.1 * Math.sin(Math.PI * on(y, M.CENSURE.at, 0.12));
      cam.visible = y > M.HEARINGS.from - 0.15; cam.scale.setScalar(Math.max(on(y, M.HEARINGS.from - 0.15, 0.15), 1e-3));
      // the gavel: raised slowly, struck quickly, at rest at the loop's seam
      const g = frac(s.c / 3); gavel.rotation.z = 0.9 * smooth(0, 0.7, g) * (1 - smooth(0.82, 0.9, g));
    });
  }

  // ---------- North America: four pages on one map (8.4 Sun Belt, 8.7 Cuba, 8.10 voting, 8.14 the ERA) ----------
  {
    const X = ST.na;
    const g = asm('namap', root, { title: "América do Norte", sub: "os Estados Unidos, por estado" });
    const map = hexMap(g, 'na', { at: [X, 0, 0], width: 24, graticule: 5, crop: [-126, -62, 17, 50], name: "Terra" });
    const usa = t => t.country === 'USA' && t.state;
    const centroid = st => { let lo = 0, la = 0, n = 0; for (const t of map.tiles) if (t.state === st) { lo += t.lon; la += t.lat; n++; } return [lo / n, la / n]; };
    const BZ = map.P(-94, 50).z - 0.8;                     // the boards stand behind the map's north edge
    const board = (opts) => { const grp = new THREE.Group(); root.add(grp); return { grp, B: graphBoard(grp, opts) }; };
    // 8.4: Sun Belt and Rust Belt states raised by their growth, 1950–1980; the interstates; births behind
    const sg = asm('sunbelt', root, { title: "O Sun Belt", sub: "crescimento da população, 1950–1980" });
    const sunL = map.layer(sg, { pal: 'red', where: t => M.SUNBELT.includes(t.state), name: "Estado do Sun Belt", lift: 0.32, grow: 0 });
    const rg = asm('rustbelt', root, { title: "Os estados do Rust Belt", sub: "crescimento mais lento, 1950–1980" });
    const rustL = map.layer(rg, { pal: 'blue', where: t => M.RUSTBELT.includes(t.state), name: "Estado do Nordeste e do Meio-Oeste", lift: 0.32, grow: 0 });
    const ig = asm('interstates', root, { title: "As rodovias interestaduais", sub: "a Lei de Auxílio Federal às Rodovias (Federal-Aid Highway Act), 1956: 41,000 milhas" });
    const roads = Object.entries(M.INTERSTATES).map(([nm, pts]) => ({ nm, r: map.growRoute(ig, pts, { pal: 'ink', r: 0.045, lift: 0.04, name: nm }) }));
    const bb = board({ at: [X - 5 - 1940 * 0.25, 0.4, BZ], x: [1940, 1980], y: [0, 5], unit: [0.25, 1.25], grid: [5, 0.5], ticks: [10, 1] });
    const big = asm('births', root, { title: "Nascimentos nos Estados Unidos", sub: "o baby boom, 1946–1964" });
    curve(bb.B, big, M.births, 1940, 1980, { pal: 'dark', tone: 'mid', r: 0.025, name: "Nascimentos por ano" });
    const bc = liveCurve(bb.B, big, { pal: 'red', r: 0.05, name: "Nascimentos por ano" }), bd = dot(big, { pal: 'red', r: 0.11, name: "Este ano" }); bd.userData.home = null;
    const boom = region(bb.B, big, { pal: 'red', opacity: 0.18, name: "O baby boom, 1946–1964" });
    // Americans moving South and West: people travel arcs from four older industrial states to four Sun Belt states
    const mg0 = asm('migration', root, { title: "Mudança para o Sul e o Oeste", sub: "empregos, bases militares, ar-condicionado, aposentadoria: o Sun Belt atraiu americanos do Norte" });
    const flows = [[[-74.0, 40.7], [-78.5, 34.5], [-81.4, 28.5]], [[-87.6, 41.9], [-100, 38.5], [-112.0, 33.4]], [[-83.0, 42.3], [-100, 40.5], [-118.2, 34.0]], [[-81.7, 41.5], [-89, 36], [-95.4, 29.8]]]
      .map(pts => map.route(mg0, pts, { pal: 'dark', tone: 'lo', r: 0.03, lift: 0.75, arc: 0.06, name: "Migração" }));
    const movers = crowd(mg0, 24, { pal: 'paper', tone: 'mid', name: "Pessoas se mudando", o: [X, 0, 0], r: 14 });
    // 8.7: the missiles in Cuba, their ranges; the quarantine; Soviet ships; the arsenals behind
    const site = M.MISSILES.site, km = map.tiles.map(t => gcKm(site[0], site[1], t.lon, t.lat));
    const mg = asm('ranges', root, { title: "O alcance dos mísseis", sub: "mísseis de médio alcance (interno) e de alcance intermediário (externo) em Cuba" });
    const rangeL = map.layer(mg, { pal: 'blue', where: t => t.country === 'USA', name: "Ao alcance dos mísseis de médio alcance", lift: 0.45 });
    const outerL = map.layer(mg, { pal: 'blue', where: t => t.country === 'USA', name: "Ao alcance dos mísseis de alcance intermediário", lift: 0.05, inset: 0.55 });
    const ringGeo = liveTube(120, 0.06, 8), ring = part(mg, ringGeo, { pal: 'blue', tone: 'hi', name: "Mísseis de médio alcance: alcance" }); ring.userData.home = null;
    const ringPts = Array.from({ length: 121 }, () => V());   // the ring's arc north of the map's southern edge (bearings −95° to 95°)
    const cubaG = asm('cuba', root, { title: 'Cuba', sub: "a revolução de Castro, 1959; aliada à União Soviética" });
    const cubaL = map.layer(cubaG, { pal: 'blue', where: t => t.country === 'Cuba', name: 'Cuba', lift: 0.4 });
    const qg = asm('quarantine', root, { title: "A quarentena", sub: "a linha da Marinha dos EUA em torno de Cuba, a partir de 24 de outubro" });
    // the warships steam in from the open sea to their stations on the line, then turn to patrol along it
    const qShips = Array.from({ length: 7 }, (_, k) => { const b = 50 + k * 15, [lo, la] = dest(site[0], site[1], 800, b), [lo0, la0] = dest(site[0], site[1], 1500, b);
      const p = map.P(lo, la, 0.02), p0 = map.P(lo0, la0, 0.02); return { m: ship(qg, { pal: 'red', s: 0.75, name: "Navio de guerra dos EUA" }), p, p0, a: b * rad, h: Math.atan2(-(p.z - p0.z), p.x - p0.x) }; });
    const qline = map.route(qg, Array.from({ length: 13 }, (_, i) => dest(site[0], site[1], 800, 45 + i * 9.17)), { pal: 'red', tone: 'lo', r: 0.025, lift: 0.03, name: "Linha de quarentena" });
    qline.material = fadeMat('red', 0);
    // the missiles at the sites in western Cuba, raised when the U-2's photographs find them, lowered when the deal is struck
    const mis = [[-83.3, 22.75], [-82.9, 22.6], [-82.5, 22.8]].map(([lo, la]) => { const g0 = new THREE.Group(); cubaG.add(g0); g0.position.copy(map.P(lo, la, 0.4));
      const arm = new THREE.Group(); g0.add(arm);
      part(arm, cyl(0.05, 0.55, 12), { pal: 'blue', tone: 'hi', name: "Míssil SS-4", pos: [0, 0.3, 0], ex: [0, 0.5, 0] });
      part(arm, new THREE.ConeGeometry(0.05, 0.14, 12), { pal: 'blue', tone: 'hi', name: "Míssil SS-4", pos: [0, 0.645, 0], ex: [0, 0.5, 0] });
      part(g0, box(0.3, 0.05, 0.16, 0.01), { pal: 'dark', tone: 'mid', name: "Lançador", pos: [0, 0.025, 0] }); return arm; });
    const ug2 = asm('u2', root, { title: "O U-2", sub: "14 de outubro de 1962: um avião espião fotografa as bases de mísseis" });
    const u2 = plane(ug2, { pal: 'paper', s: 2.2, name: "Avião espião U-2" }), u2A = map.P(-83.0, 18.0, 1.4), u2B = map.P(-83.0, 27.5, 1.4);
    const sg2 = asm('sovships', root, { title: "Navios soviéticos", sub: "a caminho de Cuba; em 24 de outubro, pararam e deram meia-volta" });
    const sShips = [0, 1, 2].map(k => ({ m: ship(sg2, { pal: 'blue', s: 0.8, name: "Cargueiro soviético" }), a: map.P(-62.5, 25.5 + k * 1.6, 0.02), b: map.P(-70.5 + k * 0.6, 24.6 + k * 1.2, 0.02) }));
    const wb = board({ at: [X - 4.5 - 1945 * 0.28, 0.4, BZ], x: [1945, 1980], y: [0, 32000], unit: [0.28, 1.9e-4], grid: [5, 2000], ticks: [5, 10000] });
    const wg = asm('warheads', root, { title: "Ogivas nucleares", sub: "os arsenais dos EUA e da União Soviética, 1945–1980" });
    curve(wb.B, wg, x => M.interp(M.WARHEADS.us, x), 1945, 1980, { pal: 'red', r: 0.05, name: "Ogivas dos EUA" });
    curve(wb.B, wg, x => M.interp(M.WARHEADS.su, x), 1945, 1980, { pal: 'blue', r: 0.05, name: "Ogivas soviéticas" });
    const wd = [dot(wg, { pal: 'red', r: 0.1, name: "EUA, 1962" }), dot(wg, { pal: 'blue', r: 0.1, name: "URSS, 1962" })];
    putAt(wb.B, wd[0], 1962, M.interp(M.WARHEADS.us, 1962)); putAt(wb.B, wd[1], 1962, M.interp(M.WARHEADS.su, 1962));
    // 8.10: Black registration in the seven states with figures, before and after the Voting Rights Act; the routes
    const vg = asm('registration', root, { title: "Registro de eleitores negros", sub: "parcela dos residentes negros em idade de votar que estavam registrados: 1965 e 1967" });
    const regL = map.layer(vg, { pal: 'red', where: t => t.state in M.REG, name: "Registrados (altura: parcela)", lift: 0.9 });
    const fr = asm('rides', root, { title: "As Freedom Rides (Viagens da Liberdade)", sub: "maio de 1961: de Washington rumo a Nova Orleans, em ônibus interestaduais" });
    const rideR = map.growRoute(fr, M.RIDES, { pal: 'ink', r: 0.06, lift: 0.75, name: "Rota das Freedom Rides" });
    const sm = asm('selma', root, { title: "de Selma a Montgomery", sub: "março de 1965: 54 milhas, pelo voto" });
    const selmaR = map.growRoute(sm, M.SELMA, { pal: 'ink', r: 0.07, lift: 0.9, name: "A marcha" });
    const rp = asm('rplaces', root, { title: "Lugares do movimento", sub: "sit-ins, campanhas e marchas" });
    const vPins = M.PLACES.map(([nm, lo, la, t, what]) => ({ nm, t, what, p: map.pin(rp, lo, la, { name: nm, s: 1.4 }) }));
    const vb = board({ at: [X - 3.5, 0.4, BZ], x: [0, 7], y: [0, 70], unit: [1.0, 0.075], grid: [0, 10], ticks: [1, 10] });
    const vbg = asm('regbars', root, { title: "O registro, antes e depois", sub: "Comissão de Direitos Civis dos EUA, 1968" });
    const before = bars(vb.B, vbg, 7, { pal: 'dark', name: "Antes (março de 1965)", depth: 0.1 }), after = bars(vb.B, vbg, 7, { pal: 'red', name: "Depois (1967)", depth: 0.14 });
    const REGS = Object.keys(M.REG);
    before.set(REGS.map((st, i) => [i + 0.1, i + 0.45, M.REG[st][0]]));
    // 8.14: the ERA, state by state; trust in government behind
    const eg = asm('ratified', root, { title: "Ratificaram a ERA", sub: "35 estados, 1972–1977: três a menos que os 38" });
    const eraL = map.layer(eg, { pal: 'red', where: t => usa(t) && M.eraYear(t.state) !== null, name: "Ratificada", lift: 0.32 });
    const xg = asm('rescinded', root, { title: "Votaram para revogar", sub: "cinco estados tentaram retirar a ratificação" });
    const resL = map.layer(xg, { pal: 'blue', where: t => t.state in M.ERA.rescind, name: "Revogaram", lift: 0.2 });
    const tb = board({ at: [X - 5.5 - 1958 * 0.5, 0.4, BZ], x: [1958, 1980], y: [0, 100], unit: [0.5, 0.065], grid: [2, 10], ticks: [4, 20] });
    const tg = asm('trust', root, { title: "Confiança no governo", sub: "confiam que Washington faz o que é certo sempre ou quase sempre (ANES)" });
    curve(tb.B, tg, M.trustAt, 1958, 1980, { pal: 'dark', tone: 'mid', r: 0.025, name: "Confiança (ANES)" });
    const tc = liveCurve(tb.B, tg, { pal: 'red', r: 0.05, name: "Confiança (ANES)" }), td = dot(tg, { pal: 'red', r: 0.11, name: "Este ano" }); td.userData.home = null;
    for (const [x, yv] of M.TRUST) putAt(tb.B, dot(tg, { pal: 'ink', r: 0.06, name: `${x}: ${yv}%` }), x, yv, 0.05);
    // 38 seats in a row in the Gulf, one per state needed: each fills red as a state ratifies; three never fill
    const ng38 = asm('needed', root, { title: "Três quartos dos estados", sub: "uma emenda precisa de 38 dos 50 legislativos" });
    const g38 = map.P(-95, 15.3, -0.25), seatGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 16); seatGeo.translate(0, 0.06, 0);
    const seatE = swarm(ng38, seatGeo, 38, { pal: 'paper', tone: 'mid', name: "Um estado que ainda faltava", o: g38.toArray(), r: 5 }), seatF = swarm(ng38, seatGeo, 38, { pal: 'red', tone: 'mid', name: "Um estado que ratificou", o: g38.toArray(), r: 5 });
    const eraOrder = Object.values(M.ERA.ratified).flat().map(st => M.eraYear(st)).sort((a, b) => a - b);
    let y = 1950, L = {}, rngR = [0, 0], vCur = null;
    const showIf = k => () => (L[k] || 0) > 0.5;
    const C = {}; for (const st of [...M.SUNBELT, ...M.RUSTBELT, ...REGS]) C[st] = centroid(st);
    // the Freedom Riders' bus at the head of the ride, and the Selma marchers walking behind the head of the march
    const rbus = new THREE.Group(); fr.add(rbus);
    part(rbus, box(0.42, 0.16, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: "Ônibus dos Freedom Riders", pos: [0, 0.1, 0] });
    for (const sx of [-0.12, 0.12]) part(rbus, cyl(0.04, 0.18, 10).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Ônibus dos Freedom Riders", pos: [sx, 0.03, 0] });
    const marchers = crowd(sm, 14, { pal: 'red', tone: 'mid', name: "Manifestantes", o: map.P(...M.SELMA[1]).toArray(), r: 3 });
    labels.push(
      ...M.SUNBELT.concat(M.RUSTBELT).map(st => live(() => showIf('sun')() ? map.P(...C[st], 0.5 + 1.1 * M.growth(st) * M.clamp01((y - 1950) / 30)) : null, () => `${st} +${Math.round(100 * M.growth(st) * M.clamp01((y - 1950) / 30))}%`, 'tick')),
      ...bb.B.tickLabels({ xName: 'year', yName: "nascimentos (milhões)" }).map(l => ({ ...l, at: () => showIf('sun')() ? l.at() : null })),
      boardTitle("Nascimentos por ano", () => bb.B.P(1960, 5.35), showIf('sun')), mark('I-95', () => showIf('sun')() ? map.P(-76.5, 36.4, 0.3) : null, 'tick'), mark('I-10', () => showIf('sun')() ? map.P(-104, 30.6, 0.3) : null, 'tick'),
      mark('I-80', () => showIf('sun')() ? map.P(-101, 41.7, 0.3) : null, 'tick'),
      mark('Cuba', () => showIf('cuba')() ? map.P(-80.0, 19.2, 0.8) : null), live(() => showIf('cuba')() && rngR[0] > 900 ? map.P(...dest(site[0], site[1], rngR[0], 268), 0.3) : null, () => `${fmtK(M.MISSILES.mrbm)} km`, 'tick'),
      mark("Washington", () => showIf('cuba')() ? map.P(-77.0, 39.4, 0.7) : null), mark('quarantine', () => showIf('cuba')() && y > M.CRISIS.speech ? map.P(...dest(site[0], site[1], 950, 62), 0.3) : null, 'tick'),
      ...wb.B.tickLabels({ xName: 'year', yName: 'warheads' }).map(l => ({ ...l, at: () => showIf('cuba')() ? l.at() : null })),
      boardTitle("Ogivas nucleares", () => wb.B.P(1962.5, 33500), showIf('cuba')), mark('US', () => showIf('cuba')() ? wb.B.P(1957.5, 21000) : null, "vec red"), mark('USSR', () => showIf('cuba')() ? wb.B.P(1975.5, 14000) : null, "vec blue"),
      ...REGS.map(st => live(() => showIf('vote')() ? map.P(...C[st], 0.9 * (0.4 + M.regAt(st, y) / 100) + 0.15) : null, () => `${st} ${Math.round(M.regAt(st, y))}%`, 'tick')),
      ...vPins.map(q => mark(`${q.nm}, ${Math.floor(q.t)}: ${q.what}`, () => showIf('vote')() && vCur === q ? q.p.top().add(V(0, 1.1, 0)) : null)),
      mark("baby boom", () => showIf('sun')() ? bb.B.P(1952.5, 2.2, 0.05) : null, "vec red"),
      live(() => showIf('era')() ? g38.clone().add(V(-0.3, 0.2, 0.55)) : null, () => `${M.eraCount(y)} ratificaram · 38 necessários`, 'tick'),
      ...REGS.map((st, i) => mark(st, () => showIf('vote')() ? vb.B.P(i + 0.5, -4.5) : null, 'tick')),
      ...vb.B.tickLabels({ xName: '', yName: "% registrados", xTicks: false }).map(l => ({ ...l, at: () => showIf('vote')() ? l.at() : null })),
      boardTitle("Registro de não brancos, %: antes e depois da Lei", () => vb.B.P(3.5, 74), showIf('vote')),
      live(() => showIf('era')() ? map.P(-121, 28, 0.4) : null, () => `${M.eraCount(y)} de ${M.ERA.need} estados`, 'mark'),
      ...tb.B.tickLabels({ xName: 'year', yName: "confiança (%)" }).map(l => ({ ...l, at: () => showIf('era')() ? l.at() : null })),
      boardTitle("Confiança no governo federal", () => tb.B.P(1969, 106), showIf('era')));
    const view = (k, ...xs) => { const v = smooth(0.1, 0.9, L[k] || 0); for (const o of xs) { o.visible = v > 0.01; o.scale.y = Math.max(v, 1e-3); } };
    ups.push((s, look) => {
      L = look;
      const ls = look.sun || 0, lc = look.cuba || 0, lv = look.vote || 0, le = look.era || 0;
      view('sun', bb.grp, big, mg0, ig); view('cuba', wb.grp, wg, qg, sg2, ug2, ...mis.map(a => a.parent)); view('vote', vb.grp, vbg, fr, sm, rp); view('era', tb.grp, tg, ng38);
      // the active page's date
      y = lv > 0.5 ? M.yearOf('vote', s) : le > 0.5 ? M.yearOf('era', s) : lc > 0.5 ? M.yearOf('cuba', s) : M.yearOf('sun', s);
      const gy = M.clamp01((y - 1950) / 30);
      sunL.set(t => ls * (0.25 + 3.4 * M.growth(t.state) * gy));
      rustL.set(t => ls * (0.25 + 3.4 * M.growth(t.state) * gy));
      // the interstates are built one after another from 1956, each over about fifteen years
      roads.forEach((q, i) => q.r.set(smooth(M.HIGHWAY.at + 0.6 * i, 1971 + 0.8 * i, y)));
      if (ls > 0.01) { const yb = Math.min(y, 1980); bc.set(M.births, 1940, Math.max(1940.05, yb)); putAt(bb.B, bd, yb, M.births(yb), 0.08);
        boom.visible = yb > M.BOOM.from + 0.02; if (boom.visible) boom.set(() => 0, M.births, M.BOOM.from, Math.min(yb, M.BOOM.to)); } else boom.visible = false;
      const mv = ls > 0.01 ? smooth(1949.5, 1952, y) : 0;
            movers.begin(); if (mv > 0) flows.forEach((r, i) => { for (let k = 0; k < 6; k++) { const u = frac(s.c / 10 + k / 6 + i / 24), p = r.at(u); movers.put(p.x, p.y, p.z, 1.6 * mv * ends(u, 0.15)); } }); movers.end();
      // Cuba: the ranges spread out from the site over the first days of the crisis
      const rr = on(y, M.CRISIS.found, 4 / 365);
      rngR = [M.MISSILES.mrbm * rr, M.MISSILES.irbm * rr];
      // each tile rises as the ring passes it (over 150 km), so the reach flows out across the country
      const mr = M.MISSILES.mrbm;
      rangeL.set(t => km[t.i] < mr ? lc * smooth(0, 300, rngR[0] - km[t.i]) : 0); outerL.set(t => km[t.i] >= mr ? lc * smooth(0, 300, rngR[1] - km[t.i]) : 0);
      cubaL.set(() => lc);
      if (lc > 0.01 && rngR[0] > 50) { for (let i = 0; i <= 120; i++) ringPts[i].copy(map.P(...dest(site[0], site[1], rngR[0], -95 + i * 190 / 120), 0.36)); ringGeo.update(ringPts); ring.visible = true; ring.scale.y = Math.max(smooth(0.1, 0.9, lc), 1e-3); } else ring.visible = false;
      const up = on(y, M.CRISIS.found - 2 / 365, 2 / 365) * (1 - on(y, M.CRISIS.deal + 0.5 / 365, 1.5 / 365));
      mis.forEach(a => { a.rotation.z = -Math.PI / 2 * (1 - up); a.position.y = 0.05 * (1 - up); });
      const uu = smooth(M.CRISIS.u2, M.CRISIS.u2 + 1 / 365, y), uv = ends(uu, 0.15); u2.visible = lc > 0.01 && uv > 0.01;
      if (u2.visible) { u2.position.lerpVectors(u2A, u2B, uu); u2.rotation.y = Math.PI / 2; u2.scale.setScalar(uv); }
      const qo = on(y, M.CRISIS.speech, 1.5 / 365), qa = smooth(M.CRISIS.speech, M.CRISIS.quarantine, y);
      qline.material.uniforms.uOpacity.value = 0.7 * smooth(0.6, 1, qa); qline.visible = lc > 0.01 && qa > 0.6;
      for (const q of qShips) { q.m.visible = qo > 0.01; q.m.position.lerpVectors(q.p0, q.p, qa); q.m.scale.setScalar(Math.max(qo, 1e-3)); q.m.rotation.y = turn(q.h, -q.a, smooth(0.85, 1, qa)); }
      // the Soviet ships come on toward Cuba, stop short of the line, turn about (slowly) and steam back east
      const go = smooth(M.CRISIS.found - 4 / 365, M.CRISIS.quarantine, y), back = on(y, M.CRISIS.quarantine + 1 / 365, 3 / 365);
      for (const q of sShips) { q.m.position.lerpVectors(q.a, q.b, go * (1 - 0.6 * smooth(0.3, 1, back))); q.m.rotation.y = Math.PI * (1 - smooth(0, 0.6, back)); }
      // voting
      regL.set(t => lv * (0.4 + M.regAt(t.state, y) / 100));   // a base of 0.4, so every state stands full-size and its share is the height above it
      after.set(lv > 0.01 ? REGS.map((st, i) => [i + 0.5, i + 0.85, M.regAt(st, y)]) : []);
      const ru = smooth(M.RIDE.from, M.RIDE.to, y), su = smooth(M.SELMA_MARCH.from, M.SELMA_MARCH.to, y);
      rideR.set(ru); selmaR.set(su);
      // the bus rides at the head of the route while the ride is on; the marchers walk behind the head of the march
      const rv = lv > 0.01 ? smooth(0, 0.03, ru) * (1 - smooth(0.97, 1, ru)) : 0; rbus.visible = rv > 0.01;
      if (rbus.visible) { const p = rideR.at(ru), q = rideR.at(Math.min(1, ru + 0.01)); rbus.position.copy(p).add(V(0, 0.02, 0)); rbus.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); rbus.scale.setScalar(rv * 1.3); }
      const mv2 = lv > 0.01 ? smooth(0, 0.05, su) * (1 - smooth(0.97, 1, su)) : 0;
      marchers.begin(); if (mv2 > 0) for (let k = 0; k < 14; k++) { const p = selmaR.at(Math.max(0, su - 0.012 * k)); marchers.put(p.x + 0.07 * ((k % 3) - 1), p.y + 0.02 + 0.03 * Math.abs(Math.sin(TAU * (s.c / 1 + k / 7))), p.z + 0.07 * ((k % 2) - 0.5), 0.9 * mv2); } marchers.end();
      // the places light in turn: each pin grows in at its date and the newest is named
      vCur = null;
      for (const q of vPins) { const k = y - q.t, g = smooth(0, 0.12, k); q.p.scale.setScalar(Math.max(g * (1 + 0.6 * Math.exp(-Math.max(k, 0) / 0.4)), 1e-3)); if (k >= 0 && k < 1.2) vCur = q; }
      // the ERA
      // a state rises red as it ratifies; a state that rescinds sinks and comes back up blue
      eraL.set(t => { const ry = M.eraYear(t.state); if (ry === null) return 0; const r = held(y, ry, 0.25); const x = M.ERA.rescind[t.state]; return le * (x ? Math.min(r, lose(held(y, x, 0.3))) : r); });
      resL.set(t => le * gain(held(y, M.ERA.rescind[t.state], 0.3)));
      seatE.begin(); seatF.begin();
      if (le > 0.01) for (let i = 0; i < 38; i++) { const x = g38.x + (i - 18.5) * 0.22, u = i < eraOrder.length ? held(y, eraOrder[i], 0.25) : 0;
        if (u < 1) seatE.put(x, g38.y, g38.z, 1); if (u > 0) seatF.put(x, g38.y, g38.z, 1.04, 1.04 * (0.2 + 0.8 * u) + 0.6 * Math.sin(Math.PI * u)); }
      seatE.end(); seatF.end();
      if (le > 0.01) { tc.set(M.trustAt, 1958, Math.max(1958.05, Math.min(y, 1980))); putAt(tb.B, td, Math.min(y, 1980), M.trustAt(Math.min(y, 1980)), 0.08); }
      map.flush();
    });
  }

  // ---------- 8.5 mass culture: a Levittown street, an antenna on every roof that has a set; TV ownership behind ----------
  {
    const X = ST.levit, N = 40;
    part(root, box(13, 0.08, 9, 0.02), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.04, 1.5] });
    const lg = asm('levittown', root, { title: "Levittown, Nova York", sub: "17,447 casas, 1947–1951: subúrbios produzidos em massa" });
    const sg = asm('streets', root, { title: "Ruas curvas", sub: "feitas para carros: o trajeto até a cidade" });
    for (let r = 0; r < 3; r++) { const R = 5.8 + r * 1.5; const geo = new THREE.RingGeometry(R - 0.22, R + 0.22, 48, 1, Math.PI / 2 - 0.85, 1.7); geo.rotateX(-Math.PI / 2); part(sg, geo, { pal: 'dark', tone: 'lo', name: "Rua", pos: [X, 0.01, 7.4] }); }
    const homes = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) {
      const R = 5.05 + r * 1.5 - (r ? 0 : 0), a = (k - 4.5) * 0.15, x = X + R * Math.sin(a), z = 7.4 - R * Math.cos(a);
      const h = house(lg, { w: 0.62, d: 0.5, h: 0.34, name: "Casa estilo Cape Cod" }); h.position.set(x, 0, z); h.rotation.y = -a;
      // a chimney, a front door facing the street, a picture window
      part(h, box(0.09, 0.3, 0.09, 0.01), { pal: 'base', tone: 'mid', name: "Chaminé", pos: [0.17, 0.42, -0.05], ex: [0, 0.3, 0] });
      part(h, box(0.1, 0.18, 0.02, 0.005), { pal: 'dark', tone: 'mid', name: "Porta da frente", pos: [-0.12, 0.09, 0.255] });
      part(h, box(0.18, 0.1, 0.02, 0.005), { pal: 'board', tone: 'mid', name: "Janela panorâmica", pos: [0.12, 0.17, 0.255] });
      // built in order along the street, row after row, 1947–1951
      homes.push({ h, x, z, a, t: rand(), b: M.LEVITTOWN.from + (r * 10 + k + 0.5) / N * (M.LEVITTOWN.to - M.LEVITTOWN.from) });
    }
    homes.sort((p, q) => p.t - q.t);
    // commuters: cars driving the curving streets, one way on the inner and outer streets, the other way on the middle one
    const cars = Array.from({ length: 6 }, (_, k) => { const c = new THREE.Group(); sg.add(c);
      part(c, box(0.42, 0.13, 0.2, 0.03), { pal: 'paper', tone: 'mid', name: "Carro", pos: [0, 0.1, 0] }); part(c, box(0.22, 0.1, 0.18, 0.03), { pal: 'paper', tone: 'mid', name: "Carro", pos: [-0.03, 0.21, 0] });
      return { c, r: k % 3, k }; });
    const tg = asm('antennas', root, { title: "Antenas de televisão", sub: "uma em cada casa que tem aparelho" });
    homes.forEach(p => { const g = new THREE.Group(); tg.add(g); g.position.set(p.x, 0.6, p.z); g.rotation.y = -p.a;
      part(g, cyl(0.012, 0.42, 6), { pal: 'ink', tone: 'mid', name: "Antena", pos: [0, 0.21, 0] }); part(g, box(0.34, 0.02, 0.02, 0.005), { pal: 'ink', tone: 'mid', name: "Antena", pos: [0, 0.36, 0] });
      part(g, box(0.24, 0.02, 0.02, 0.005), { pal: 'ink', tone: 'mid', name: "Antena", pos: [0, 0.28, 0] }); p.ant = g; });
    const B = graphBoard(root, { at: [X - 4.6 - 1946 * 0.62, 0.3, -3.2], x: [1946, 1961], y: [0, 100], unit: [0.62, 0.05], grid: [1, 10], ticks: [2, 20] });
    const cg = asm('tvchart', root, { title: "Lares com televisão", sub: "parcela dos domicílios dos EUA, em janeiro de cada ano" });
    curve(B, cg, M.tvShare, 1946, 1961, { pal: 'dark', tone: 'mid', r: 0.025, name: "Parcela com TV" });
    const lc = liveCurve(B, cg, { pal: 'red', r: 0.05, name: "Parcela com TV" }), dd = dot(cg, { pal: 'red', r: 0.11, name: "Este ano" }); dd.userData.home = null;
    let y = 1947, n = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "domicílios com TV (%)" }), mark("Lares com televisão", () => B.P(1953.5, 108), 'board'),
      live(() => V(X + 5.4, 0.4, 5.6), () => `${n} de ${N} telhados`, 'tick'), mark("Levittown", () => V(X - 5.4, 0.4, 5.6)));
    ups.push(s => {
      y = M.yearOf('levit', s); const sh = M.tvShare(y), want = sh / 100 * N; n = Math.min(N, Math.floor(want + 0.5));
      // houses rise from their slabs as they are built; each antenna grows as its house's share of the country gets a set
      for (const p of homes) { const b = smooth(p.b - 0.12, p.b + 0.12, y); p.h.visible = b > 0.002; p.h.scale.set(1, Math.max(b, 1e-3), 1); }
      homes.forEach((p, k) => { const v = smooth(0, 1, want - k) * smooth(p.b, p.b + 0.2, y); p.ant.visible = v > 0.002; p.ant.scale.set(1, Math.max(v, 1e-3), 1); });
      const traffic = smooth(1947.5, 1951, y);
      for (const q of cars) { const R = 5.8 + q.r * 1.5, u = frac(s.c / 13 + q.k / 6), dir = q.r === 1 ? -1 : 1, th = Math.PI / 2 - 0.85 + 1.7 * (dir > 0 ? u : 1 - u);
        const v = traffic * ends(u, 0.1); q.c.visible = v > 0.01; q.c.scale.setScalar(Math.max(v, 1e-3));
        q.c.position.set(X + R * Math.cos(th), 0.02, 7.4 - R * Math.sin(th)); q.c.rotation.y = Math.atan2(Math.cos(th), -Math.sin(th)) + (dir > 0 ? 0 : Math.PI); }
      lc.set(M.tvShare, 1946, Math.max(1946.05, y)); putAt(B, dd, y, sh, 0.08);
    });
  }

  // ---------- 8.6 early civil rights: the Montgomery bus (left), Little Rock Central High (right), the years in front ----------
  {
    const X = ST.rights, BX = X - 3.7, SX = X + 3.4;
    part(root, box(14, 0.08, 8.6, 0.02), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.04, 0.6] });
    const bg = asm('bus', root, { title: "Um ônibus urbano de Montgomery", sub: "bancos da frente reservados aos passageiros brancos; os negros pagavam na frente e entravam pela porta de trás" });
    part(bg, box(3.4, 1.05, 1.2, 0.12), { pal: 'base', tone: 'mid', name: "Ônibus", mat: fadeMat('base', 0.3), pos: [BX, 0.95, 0] });
    part(bg, box(3.3, 0.06, 1.1, 0.02), { pal: 'paper', tone: 'mid', name: "Chão", pos: [BX, 0.43, 0] });
    for (const sx of [-1.1, 1.1]) for (const sz of [-0.62, 0.62]) part(bg, cyl(0.22, 0.12, 20).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Roda", pos: [BX + sx, 0.22, sz] });
    part(root, box(4.6, 0.04, 0.6, 0.01), { pal: 'base', tone: 'faint', name: "Calçada", pos: [BX, 0.02, 1.35] });
    // the bus's windows, its front door, the route sign and the driver
    for (let i = 0; i < 6; i++) for (const sz of [-0.61, 0.61]) part(bg, box(0.4, 0.26, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "Janela", mat: fadeMat('dark', 0.35), pos: [BX - 1.3 + i * 0.5, 1.12, sz] });
    part(bg, box(0.3, 0.6, 0.03, 0.01), { pal: 'dark', tone: 'mid', name: "Porta da frente", pos: [BX + 1.45, 0.78, 0.61] });
    part(bg, box(0.04, 0.16, 0.7, 0.01), { pal: 'paper', tone: 'mid', name: "Letreiro da linha", pos: [BX + 1.71, 1.32, 0] });
    pawn(bg, { pal: 'paper', s: 1.1, name: "Motorista" }).position.set(BX + 1.5, 0.46, -0.28);
    // the color line: a movable sign between the white and the Black sections, taken down when the buses desegregate
    const cline = part(bg, box(0.04, 0.42, 1.0, 0.01), { pal: 'ink', tone: 'hi', name: "A linha de cor", pos: [BX + 0.5, 0.7, 0] }); cline.userData.home = null;
    const seat = (i, j) => [BX - 1.3 + i * 0.5, 0.46, (j ? 0.28 : -0.28)];
    const wg = asm('whiteriders', root, { title: "Passageiros brancos", sub: "nos bancos reservados a eles, na frente" });
    const white = [[5, 0], [5, 1], [4, 1]].map(([i, j]) => { const p = pawn(wg, { pal: 'paper', s: 1.1, name: "Passageiro branco" }); p.position.set(...seat(i, j)); return p; });
    const rg = asm('boycott', root, { title: "O boicote", sub: "381 dias: os passageiros negros andaram a pé e dividiram caronas" });
    const riders = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]].map(([i, j], k) => {
      const p = pawn(rg, { pal: 'red', s: 1.1, name: "Passageiro negro" }); p.children.forEach(c => { c.userData.home = null; });
      return { p, a: seat(i, j), b: seat(...[[3, 0], [3, 1], [4, 0], [1, 1], [2, 0], [2, 1]][k]), k };   // after: three move up into the free front seats
    });
    const sch = asm('school', root, { title: "Escola Central de Little Rock", sub: "setembro de 1957" });
    part(sch, box(4.4, 1.5, 1.4, 0.03), { pal: 'base', tone: 'mid', name: "Escola", pos: [SX, 0.75, -1.4] });
    part(sch, box(1.2, 2.3, 1.6, 0.03), { pal: 'base', tone: 'mid', name: "Torre de entrada", pos: [SX, 1.15, -1.3] });
    for (const c of [-0.42, -0.14, 0.14, 0.42]) part(sch, cyl(0.06, 1.3, 12), { pal: 'paper', tone: 'mid', name: "Coluna", pos: [SX + c, 0.65, -0.42] });
    part(sch, box(1.6, 0.12, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: "Etapas", pos: [SX, 0.06, -0.15] });
    const ng = asm('nine', root, { title: "Os Nove de Little Rock", sub: "nove estudantes negros matriculados por ordem judicial" });
    const nine = Array.from({ length: 9 }, (_, k) => { const p = pawn(ng, { pal: 'red', s: 1.1, name: "Aluno" }); p.children.forEach(c => { c.userData.home = null; }); return { p, dx: ((k % 3) - 1) * 0.28, dz: Math.floor(k / 3) * 0.3 }; });
    const mg = asm('mob', root, { title: "A multidão segregacionista", sub: "e a Guarda Nacional do Arkansas, enviada pelo governador Faubus para barrar os Nove" });
    const mob = crowd(mg, 30, { pal: 'blue', tone: 'mid', name: "Multidão segregacionista", o: [SX, 0, 1.6], r: 4 });
    const mobAt = Array.from({ length: 30 }, (_, k) => ({ x: SX + (k % 2 ? 1 : -1) * (0.75 + 0.9 * rand()), z: 0.6 + 2.2 * rand(), ph: rand() * TAU }));
    const guard = [-0.5, 0, 0.5].map(dx => { const a = army(mg, { pal: 'blue', s: 0.9, name: "Guarda Nacional do Arkansas" }); a.position.set(SX + dx, 0, 0.35); a.rotation.y = Math.PI / 2; return a; });
    const fg = asm('airborne', root, { title: "A 101ª Divisão Aerotransportada", sub: "Eisenhower federalizou a Guarda e enviou paraquedistas (Ordem Executiva 10730)" });
    const troops = Array.from({ length: 6 }, (_, k) => { const a = army(fg, { pal: 'dark', s: 0.8, name: "101ª Aerotransportada" }); a.children.forEach(c => { c.userData.home = null; }); return { a, ang: TAU * k / 6 }; });
    const tl = timeline(root, { at: [X, 0, 4.3], from: 1946, to: 1958, width: 12, step: 1, label: 2, name: "Anos" });
    const eg = asm('rtimeline', root, { title: "O início do movimento, 1946–1957", sub: "tribunais, presidente e protesto" });
    const marks = M.RIGHTS.map(([t, nm]) => { const m = part(eg, cyl(0.06, 0.2, 12), { pal: 'red', tone: 'mid', name: nm }); m.position.copy(tl.X(t, 0.1)); m.userData.home = null; return { t, m }; });
    const cur = part(eg, box(0.05, 0.5, 0.5, 0.01), { pal: 'ink', tone: 'hi', name: "Agora" }); cur.userData.home = null;
    let y = 1946, b = 0, evI = -1;
    labels.push(...tl.tickLabels(), ...M.RIGHTS.map(([, nm], i) => mark(nm, () => evI === i ? tl.X(Math.min(y, 1955.4), 0.2).add(V(0, 0, 0.95)) : null)), mark("Montgomery", () => V(BX - 1.2, 1.9, 0)), mark("Little Rock", () => V(SX - 1.6, 2.5, -1.3)),
      mark('walking', () => b > 0.5 ? V(BX + 1.8, 0.7, 1.4) : null, 'tick'), mark("101ª Aerotransportada", () => y > M.LITTLEROCK.eo ? V(SX + 1.1, 0.9, 2.6) : null, 'tick'),
      mark("os Nove", () => y > 1957.6 ? V(SX - 0.9, 0.8, 2.9 - 2.5 * smooth(M.LITTLEROCK.escort, M.LITTLEROCK.escort + 0.012, y)) : null, 'tick'));
    const T = V();
    ups.push(s => {
      y = M.yearOf('rights', s); evI = M.RIGHTS.findLastIndex(e => y >= e[0]);
      b = on(y, M.BOYCOTT.from, 0.03) * (1 - on(y, M.BOYCOTT.to, 0.03)); const after = on(y, M.BOYCOTT.to, 0.05);
      // walking: a step bob (twelve steps a crossing, so it closes with the walk)
      for (const r of riders) {
        const u = frac(s.c / 17 + r.k / 6), wx = BX - 2.1 + 4.2 * u, bob = 0.04 * Math.abs(Math.sin(TAU * 6 * u));
        T.set(r.a[0] + (r.b[0] - r.a[0]) * after, r.a[1], r.a[2] + (r.b[2] - r.a[2]) * after);
        r.p.position.set(T.x + (wx - T.x) * b, T.y * (1 - b) + bob * b, T.z + (1.35 - T.z) * b);
        r.p.scale.setScalar(Math.max(1 - b + b * ends(u, 0.1), 1e-3));
      }
      const cl = 1 - smooth(0.2, 0.9, after); cline.visible = cl > 0.01; cline.scale.set(1, Math.max(cl, 1e-3), 1); cline.position.set(BX + 0.5, 0.49 + 0.21 * cl, 0);
      // Little Rock: the Guard bars the Nine (Sep 4–20), the crowd stays; the 101st escorts them in on Sep 25
      const here = on(y, 1957.62, 0.03), walk = smooth(M.LITTLEROCK.escort, M.LITTLEROCK.escort + 0.012, y), gd = on(y, M.LITTLEROCK.barred, 0.008) * (1 - on(y, M.LITTLEROCK.guardOut, 0.008));
      for (const q of nine) { q.p.visible = here > 0.01; q.p.position.set(SX + q.dx, 0.03 * Math.abs(Math.sin(TAU * 8 * walk)), 2.6 + q.dz - 2.6 * walk); q.p.scale.setScalar(Math.max(here, 1e-3)); }
      mob.begin(); if (y > M.LITTLEROCK.barred - 0.01) for (const p of mobAt) mob.put(p.x + 0.04 * Math.sin(TAU * s.c / 2 + p.ph), 0, p.z, 1.3 * on(y, M.LITTLEROCK.barred - 0.01, 0.01)); mob.end();
      guard.forEach(a => { a.visible = gd > 0.01; a.scale.setScalar(Math.max(gd * 0.9, 1e-3)); });
      const tr = on(y, M.LITTLEROCK.eo, 0.007);
      troops.forEach(q => { q.a.visible = tr > 0.01; q.a.position.set(SX + 0.85 * Math.cos(q.ang), 0, 2.9 - 2.6 * walk + 0.75 * Math.sin(q.ang)); q.a.rotation.y = -q.ang; q.a.scale.setScalar(Math.max(tr * 0.8, 1e-3)); });
      // each event's post rises tall as it happens, then settles to the strip's height
      for (const q of marks) q.m.scale.set(1, Math.max(on(y, q.t, 0.05) * (1 + 1.2 * (1 - smooth(q.t + 0.2, q.t + 0.8, y))), 1e-3), 1);
      cur.position.copy(tl.X(Math.min(y, 1958), 0.25));
    });
  }

  // ---------- 8.8 Vietnam: North and South, the trail, Tet, the fall of Saigon; US troops behind ----------
  {
    const X = ST.viet;
    const g = asm('vmap', root, { title: "Indochina", sub: "Vietnã, Laos e Camboja" });
    const map = hexMap(g, 'pacific', { at: [X + 32.3, 0, -1.6], width: 84.6, graticule: 2, crop: [100.5, 110.6, 8.2, 23.6], name: "Terra" });
    const isV = t => t.country === 'Vietnam';
    const sg = asm('south', root, { title: "Vietnã do Sul", sub: "a República do Vietnã, 1955–1975" });
    const southL = map.layer(sg, { pal: 'red', where: t => isV(t) && t.lat <= 17.05, name: "Vietnã do Sul", lift: 0.3 });
    const ng = asm('north', root, { title: "Vietnã do Norte", sub: "a República Democrática do Vietnã: Ho Chi Minh" });
    const northL = map.layer(ng, { pal: 'blue', where: isV, name: "Vietnã do Norte", lift: 0.3 });
    const dz = asm('dmz', root, { title: "O paralelo 17", sub: "a linha de Genebra, 1954: uma divisão temporária, com eleições prometidas para 1956" });
    map.route(dz, [[106.35, 17.05], [107.25, 17.05]], { pal: 'ink', r: 0.06, lift: 0.42, name: "paralelo 17" });
    const tg = asm('trail', root, { title: "A Trilha Ho Chi Minh", sub: "homens e suprimentos do Norte, através do Laos e do Camboja" });
    const trail = map.growRoute(tg, M.TRAIL, { pal: 'blue', r: 0.07, lift: 0.06, name: "Trilha Ho Chi Minh" });
    const pg = asm('tet', root, { title: "A Ofensiva do Tet", sub: "30–31 de janeiro de 1968: ataques a mais de 100 cidades e vilas" });
    const tet = M.TET.map(([nm, lo, la]) => ({ nm, p: map.pin(pg, lo, la, { pal: 'blue', name: nm, s: 1.5 }) }));
    const ug = asm('usforces', root, { title: "forças dos EUA", sub: "um bloco para cerca de 50,000 americanos no Vietnã" });
    const BASES = [[108.2, 16.05], [108.7, 15.4], [108.0, 13.98], [109.2, 13.8], [109.15, 12.0], [106.85, 10.95], [106.5, 11.3], [106.66, 10.6], [105.8, 10.05], [107.2, 16.6], [108.9, 14.5]];
    const forces = BASES.map(([lo, la]) => { const a = army(ug, { pal: 'red', s: 1.0, name: "forças dos EUA" }); a.position.copy(map.P(lo, la, 0.3)); a.children.forEach(c => { c.userData.home = null; }); return a; });
    // supplies down the trail: small loads moving south, five on the route at a time
    const loads = swarm(tg, new THREE.BoxGeometry(0.16, 0.12, 0.16), 5, { pal: 'blue', tone: 'mid', name: "Suprimentos", o: map.P(106.5, 15).toArray(), r: 6 });
    // Rolling Thunder: two US planes out from Da Nang over the North and back, 1965–1968
    const rg = asm('rolling', root, { title: "Rolling Thunder", sub: "o bombardeio do Vietnã do Norte, março de 1965 – novembro de 1968" });
    const jets = [0, 1].map(k => ({ m: plane(rg, { pal: 'red', s: 2.2, name: "Bombardeiro dos EUA" }), k }));
    // they fly a closed loop (an ellipse from Da Nang to Hanoi and back), so they turn rather than flip at the ends
    const jA = map.P(108.2, 16.05, 1.3), jB = map.P(105.9, 20.6, 1.3), jM = jA.clone().lerp(jB, 0.5), jH = jB.clone().sub(jA).multiplyScalar(0.5), jP = V(-jH.z, 0, jH.x).normalize().multiplyScalar(0.7);
    // Dien Bien Phu, where the French lost in May 1954
    const bg = asm('dbp', root, { title: "Dien Bien Phu", sub: "março–maio de 1954: o Viet Minh derrota a França" });
    const dbp = map.pin(bg, ...M.VIET.dbp, { pal: 'blue', name: "Dien Bien Phu", s: 1.6 });
    const BZ = map.P(105, 23.6).z - 0.6;
    const B = graphBoard(root, { at: [X - 3.6 - 1959 * 0.42, 0.3, BZ], x: [1959, 1976], y: [0, 600], unit: [0.42, 0.0095], grid: [1, 50], ticks: [4, 100] });
    const cg = asm('troopchart', root, { title: "Tropas dos EUA no Vietnã", sub: "milhares, no fim de cada ano" });
    curve(B, cg, M.troopsAt, 1959, 1976, { pal: 'dark', tone: 'mid', r: 0.025, name: "Tropas dos EUA" });
    const lc = liveCurve(B, cg, { pal: 'red', r: 0.05, name: "Tropas dos EUA" }), dd = dot(cg, { pal: 'red', r: 0.11, name: "Este ano" }); dd.userData.home = null;
    let y = 1954, tr = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "Tropas dos EUA (milhares)" }), mark("Tropas dos EUA no Vietnã", () => B.P(1967.5, 640), 'board'),
      mark("Hanói", () => map.P(105.0, 21.4, 0.7)), mark("Saigon", () => map.P(106.0, 10.5, 0.8)), mark("paralelo 17", () => map.P(108.2, 17.3, 0.5), 'tick'),
      mark("Laos", () => map.P(102.6, 19.3, 0.3), 'tick'), mark("Camboja", () => map.P(104.4, 12.6, 0.3), 'tick'), mark("Trilha Ho Chi Minh", () => y > 1960 ? map.P(104.9, 15.6, 0.4) : null, 'tick'),
      live(() => y > M.VIET.tet - 0.01 && y < M.VIET.tet + 0.25 ? map.P(108.6, 16.9, 1.2) : null, () => "Tet, 1968"),
      mark("Dien Bien Phu, 1954", () => y < 1956 ? dbp.top().add(V(0, 0.5, 0)) : null, 'tick'),
      mark("Rolling Thunder", () => y > M.VIET.rolling + 0.05 && y < M.VIET.rollingEnd ? map.P(109.6, 19.3, 1.6) : null, 'tick'),
      mark("Queda de Saigon, abril de 1975", () => y > M.VIET.saigon - 0.01 ? map.P(107.4, 8.9, 1.0) : null));
    ups.push(s => {
      y = M.yearOf('viet', s); tr = M.troopsAt(y);
      // 1954: both halves rise from the Geneva line outward; 1975: the South's tiles sink and rise blue, north to south
      const geo = t => on(y, M.VIET.geneva + 0.05 * Math.abs(t.lat - 17.05), 0.5);
      southL.set(t => geo(t) * lose(held(y, M.fallDate(t.lat), 0.04)));
      northL.set(t => t.lat > 17.05 ? geo(t) : gain(held(y, M.fallDate(t.lat), 0.04)));
      const tu = smooth(1959.4, 1961.5, y); trail.set(tu);
      loads.begin(); const flow = smooth(1960.5, 1961.5, y) * (1 - smooth(1975.3, 1975.5, y));
      if (flow > 0) for (let k = 0; k < 5; k++) { const u = frac(s.c / 8 + k / 5), p = trail.at(u * tu); loads.put(p.x, p.y + 0.06, p.z, flow * ends(u, 0.1)); } loads.end();
      // Tet: the towns are struck in turn over two nights (Jan 30–31); each pin flares, then holds small until 1975
      M.TET.forEach((_, i) => { const q = tet[i], k = y - M.VIET.tet - 0.0035 * i, g = smooth(0, 0.03, k) * (1 - on(y, M.VIET.saigon - 0.05, 0.05));
        q.p.visible = g > 0.002; q.p.scale.setScalar(Math.max(g * (0.5 + 1.0 * Math.exp(-Math.max(k, 0) / 0.08)), 1e-3)); });
      const db = 1 - on(y, 1955.5, 0.5); dbp.visible = db > 0.01; dbp.scale.setScalar(Math.max(db * (1 + 0.5 * Math.exp(-Math.max(y - M.VIET.dienbienphu, 0) / 0.3)), 1e-3));
      // one block per 50,000: each grows as the troops pass its share and shrinks as they leave
      forces.forEach((a, k) => { const v = smooth(0, 1, tr / 50 - k + 0.2); a.visible = v > 0.01; a.scale.setScalar(Math.max(v, 1e-3)); });
      const rt = on(y, M.VIET.rolling, 0.05) * (1 - on(y, M.VIET.rollingEnd, 0.05));
      for (const q of jets) { const th = Math.PI + TAU * frac(s.c / 5 + q.k / 2), c = Math.cos(th), sn = Math.sin(th);
        q.m.visible = rt > 0.01; if (!q.m.visible) continue;
        q.m.position.copy(jM).addScaledVector(jH, c).addScaledVector(jP, sn);
        const dx = -sn * jH.x + c * jP.x, dz = -sn * jH.z + c * jP.z; q.m.rotation.y = Math.atan2(-dz, dx); q.m.scale.setScalar(rt); }
      lc.set(M.troopsAt, 1959, Math.max(1959.05, Math.min(y, 1976))); putAt(B, dd, Math.max(1959, Math.min(y, 1976)), M.troopsAt(Math.max(1959, Math.min(y, 1976))), 0.08);
      map.flush();
    });
  }

  // ---------- 8.9 the Great Society: three pillars of laws, set as they were signed; poverty on graph paper ----------
  {
    const X = ST.great;
    part(root, box(12.5, 0.08, 6, 0.02), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.04, 0.5] });
    const PX = [X - 5.3, X - 3.0, X - 0.7], BH = 0.46;
    const lg = asm('laws', root, { title: "A Grande Sociedade", sub: "As leis de Johnson, 1964–1968" });
    part(lg, box(6.6, 0.3, 1.8, 0.03), { pal: 'base', tone: 'mid', name: "Pedestal", pos: [X - 3.0, 0.15, 0] });
    const slots = [0, 0, 0], blocks = M.LAWS.map(([t, nm, p]) => { const m = part(lg, box(1.45, BH - 0.04, 1.1, 0.03), { pal: 'red', tone: 'mid', name: nm }); m.userData.home = null; return { t, nm, m, x: PX[p], k: slots[p]++ }; });
    const top = Math.max(...slots) * BH + 0.3;
    const roofG = asm('roof', root, { title: "“A Grande Sociedade”", sub: "Johnson em Michigan, 22 de maio de 1964: “o fim da pobreza e da injustiça racial”" });
    const roof = part(roofG, box(6.6, 0.3, 1.6, 0.03), { pal: 'base', tone: 'mid', name: "A Grande Sociedade" }); roof.userData.home = null;
    const B = graphBoard(root, { at: [X + 1.0 - 1959 * 0.28, 0.3, -0.5], x: [1959, 1980], y: [0, 40], unit: [0.28, 0.13], grid: [1, 5], ticks: [5, 10] });
    const cg = asm('poverty', root, { title: "A taxa de pobreza", sub: "taxa oficial, todos os americanos (vermelho) e os de 65 anos ou mais (azul)" });
    curve(B, cg, M.povertyAt, 1959, 1980, { pal: 'dark', tone: 'lo', r: 0.02, name: "Taxa de pobreza" });
    curve(B, cg, M.povertyOldAt, 1959, 1980, { pal: 'dark', tone: 'lo', r: 0.02, name: "Taxa de pobreza, 65 anos ou mais" });
    const la = liveCurve(B, cg, { pal: 'red', r: 0.05, name: "Taxa de pobreza, todos" }), lo = liveCurve(B, cg, { pal: 'blue', r: 0.05, name: "Taxa de pobreza, 65 anos ou mais" });
    const da = dot(cg, { pal: 'red', r: 0.1, name: 'All' }), d65 = dot(cg, { pal: 'blue', r: 0.1, name: "65 anos ou mais" }); da.userData.home = d65.userData.home = null;
    // the war on poverty declared (January 1964) and Medicare signed (July 1965): two upright marks on the paper
    const wp = asm('waronpoverty', root, { title: "A guerra contra a pobreza", sub: "declarada por Johnson em 8 de janeiro de 1964" });
    part(wp, box(0.03, 40 * B.uy, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: "Guerra contra a pobreza declarada", pos: B.P(M.WAR_ON_POVERTY, 20, 0.03).toArray() });
    let y = 1959, newest = null;
    labels.push(...B.tickLabels({ xName: 'year', yName: "na pobreza (%)" }), mark("A taxa de pobreza", () => B.P(1969.5, 43), 'board'),
      mark('all', () => B.P(1976, M.povertyAt(1976) - 3.2), "vec red"), mark("65 anos ou mais", () => B.P(1962.2, 37), "vec blue"),
      mark("direitos,<br>votos", () => V(PX[0] + 0.72, 0.0, 1.3), 'tick'), mark("pobreza,<br>saúde,<br>escolas", () => V(PX[1] + 0.72, 0.0, 1.3), 'tick'), mark("terra, artes,<br>imigração", () => V(PX[2] + 0.72, 0.0, 1.3), 'tick'),
      mark("guerra contra a pobreza", () => B.P(M.WAR_ON_POVERTY + 7.6, 3), 'tick'),
      ...blocks.map(b => mark(`${b.nm}, ${Math.floor(b.t)}`, () => newest === b ? V(X - 3.0, top + 1.0, 0.4) : null)));
    ups.push(s => {
      y = M.yearOf('great', s); newest = null;
      // each law drops onto its pillar as it is signed: falling faster as it comes (u²), with a small settle on landing
      for (const b of blocks) { const u = clamp((y - b.t) / 0.14), f = 1 - u * u, land = 0.05 * Math.sin(Math.PI * clamp((y - b.t - 0.14) / 0.05));
        b.m.visible = y > b.t; b.m.position.set(b.x, 0.3 + BH / 2 + b.k * BH + 2.4 * f - land, 0); const sc = Math.max(smooth(0, 0.35, u), 1e-3); b.m.scale.set(sc, sc * (1 - 0.6 * land), sc); if (y >= b.t && y < b.t + 0.6) newest = b; }
      const r = on(y, M.LAWS[M.LAWS.length - 1][0], 0.25); roof.visible = r > 0.001; roof.position.set(X - 3.0, top + 0.15 + 1.5 * (1 - r), 0);
      const yy = Math.min(y, 1980);
      la.set(M.povertyAt, 1959, Math.max(1959.05, yy)); lo.set(M.povertyOldAt, 1959, Math.max(1959.05, yy));
      putAt(B, da, yy, M.povertyAt(yy), 0.08); putAt(B, d65, yy, M.povertyOldAt(yy), 0.08);
    });
  }

  // ---------- 8.11 the movements expand: lanes on a timeline, 1960–1980 ----------
  {
    const X = ST.expand, W = 16, from = 1960, to = 1980;
    const tl = timeline(root, { at: [X, 0, 2.4], from, to, width: W, step: 1, label: 5, name: "Anos" });
    const lanes = M.LANES.map((L, i) => {
      const z = 1.6 - i * 0.95, pal = L.key === 'black' ? 'dark' : 'red';
      const g = asm(L.key, root, { title: L.name, sub: `${L.span[0]}–${L.span[1] === 1980 ? '' : L.span[1]}`.replace(/–$/, ' onward') });
      part(g, box(W + 0.4, 0.04, 0.62, 0.02), { pal: 'board', tone: 'faint', name: L.name, pos: [X, 0.02, z] });
      const bar = part(g, box(1, 0.12, 0.3, 0.02), { pal, tone: 'mid', name: L.name }); bar.userData.home = null;
      const pins = L.marks.map(([t, nm]) => { const p = part(g, cyl(0.07, 0.4, 12), { pal: 'ink', tone: 'mid', name: nm }); p.userData.home = null; return { t, nm, p }; });
      const walkers = crowd(g, 5, { pal, tone: 'mid', name: "Manifestantes", o: [X, 0, z], r: 9 });
      return { L, z, bar, pins, walkers, last: null };
    });
    const cur = part(root, box(0.05, 0.4, 6.6, 0.01), { pal: 'ink', tone: 'faint', name: "Agora" }); cur.userData.home = null;
    let y = from;
    labels.push(...tl.tickLabels(), ...lanes.map(q => mark(q.L.name, () => V(X - W / 2 - 0.3, 0.2, q.z), 'tick')),
      ...lanes.flatMap(q => q.pins.map(p => mark(p.nm, () => q.last === p ? tl.X(p.t).setZ(q.z).add(V(0.15, 0.65, 0)) : null))));
    ups.push(s => {
      y = M.yearOf('expand', s);
      for (const q of lanes) {
        // the bar starts at the strip's left end for a movement already under way in 1960 (the freedom struggle, from 1954)
        const a = Math.max(q.L.span[0], from), b = Math.min(Math.max(y, a), q.L.span[1]), w = Math.max((b - a) * W / (to - from), 0.001);
        q.bar.visible = y > a; q.bar.scale.set(w, 1, 1); q.bar.position.set(tl.X(a).x + w / 2, 0.1, q.z);
        q.last = null;
        // each milestone springs up a little taller than its post, then settles
        for (const p of q.pins) { const u = p.t < from ? 0 : on(y, p.t, 0.35), o = 1 + 0.5 * Math.sin(Math.PI * smooth(0.3, 1, u)) * (1 - smooth(p.t + 0.35, p.t + 0.8, y)); p.p.visible = u > 0.01;
          p.p.scale.set(1, Math.max(u * o, 1e-3), 1); p.p.position.set(tl.X(p.t).x, 0.2 * u * o + 0.04, q.z); if (y >= p.t && y < p.t + 2.2) q.last = p; }
        q.walkers.begin();
        const wv = on(y, a, 0.4) * (1 - on(y, q.L.span[1], 0.4));
        if (wv > 0) for (let k = 0; k < 5; k++) { const u = frac(s.c / 6 + k / 5); q.walkers.put(tl.X(b).x - 0.25 - 0.9 * u, 0.05 + 0.03 * Math.abs(Math.sin(TAU * 4 * u)), q.z + (k % 2 ? 0.12 : -0.12), 1.15 * ends(u, 0.2) * wv); }
        q.walkers.end();
      }
      cur.position.set(tl.X(Math.min(y, to)).x, 0.2, -1.0);
    });
  }

  // ---------- 8.12 youth and the war at home: a hundred Americans polled, before the Pentagon; Gallup behind ----------
  {
    const X = ST.youth;
    part(root, box(12, 0.08, 8, 0.02), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.04, 0.8] });
    const pg = asm('pentagon', root, { title: "O Pentágono", sub: "21 de outubro de 1967: cerca de 50,000 marcharam até ele" });
    const sh = new THREE.Shape(Array.from({ length: 5 }, (_, k) => new THREE.Vector2(2.0 * Math.sin(TAU * k / 5), 2.0 * Math.cos(TAU * k / 5))));
    sh.holes.push(new THREE.Path(Array.from({ length: 5 }, (_, k) => new THREE.Vector2(1.1 * Math.sin(-TAU * k / 5), 1.1 * Math.cos(-TAU * k / 5)))));
    const pgeo = new THREE.ExtrudeGeometry(sh, { depth: 0.55, bevelEnabled: false }); pgeo.rotateX(-Math.PI / 2);
    part(pg, pgeo, { pal: 'base', tone: 'mid', name: "O Pentágono", pos: [X - 2.6, 0, -1.4] });
    const og = asm('poll', root, { title: "Cem americanos, perguntados pelo Gallup", sub: "“Os EUA cometeram um erro ao enviar tropas para lutar no Vietnã?”: vermelho, sim" });
    const pgm = new THREE.CylinderGeometry(0.05, 0.09, 0.26, 12); pgm.translate(0, 0.13, 0);
    const hdm = new THREE.SphereGeometry(0.07, 12, 8); hdm.translate(0, 0.33, 0);
    const yes = [swarm(og, pgm, 100, { pal: 'red', name: "Sim, um erro", o: [X - 2.6, 0, 2.4], r: 4 }), swarm(og, hdm, 100, { pal: 'red', name: "Sim, um erro", o: [X - 2.6, 0, 2.4], r: 4 })];
    const no = [swarm(og, pgm, 100, { pal: 'paper', tone: 'lo', name: "Não, ou sem opinião", o: [X - 2.6, 0, 2.4], r: 4 }), swarm(og, hdm, 100, { pal: 'paper', tone: 'lo', name: "Não, ou sem opinião", o: [X - 2.6, 0, 2.4], r: 4 })];
    const B = graphBoard(root, { at: [X + 0.8 - 1965 * 0.75, 0.3, -1.0], x: [1965, 1971.5], y: [0, 80], unit: [0.75, 0.065], grid: [0.5, 10], ticks: [1, 20] });
    const cg = asm('gallup', root, { title: "“Um erro”", sub: "Gallup, 1965–1971: a parcela que disse que enviar tropas foi um erro" });
    curve(B, cg, M.mistakeAt, M.MISTAKE[0][0], M.MISTAKE[M.MISTAKE.length - 1][0], { pal: 'dark', tone: 'mid', r: 0.025, name: "Disseram “um erro”" });
    for (const [x, v] of M.MISTAKE) putAt(B, dot(cg, { pal: 'ink', r: 0.06, name: `${M.monthOf(x)}: ${v}%` }), x, v, 0.05);
    const lc = liveCurve(B, cg, { pal: 'red', r: 0.05, name: "Disseram “um erro”" }), dd = dot(cg, { pal: 'red', r: 0.11, name: "Agora" }); dd.userData.home = null;
    // October 1967: marchers circle toward the Pentagon (a ring of them walking, for the weeks around the march)
    const mpg = asm('march67', root, { title: "A Marcha sobre o Pentágono", sub: "21 de outubro de 1967: dezenas de milhares marcharam contra a guerra" });
    const march = crowd(mpg, 36, { pal: 'red', tone: 'mid', name: "Manifestantes", o: [X - 2.6, 0, -1.4], r: 4 });
    let y = 1965, pct = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "“um erro” (%)" }), mark("Marcha sobre o Pentágono, 1967", () => y > M.MARCH67 - 0.05 && y < M.MARCH67 + 0.2 ? V(X - 2.6, 1.6, -3.9) : null, 'tick'), mark("Enviar tropas foi um erro?", () => B.P(1968.25, 86), 'board'),
      mark("o Pentágono", () => V(X - 2.6, 1.0, -3.0)), live(() => V(X - 3.6, 0.1, 3.7), () => `${Math.round(pct)} em 100 dizem “um erro”`, 'tick'));
    ups.push(s => {
      y = M.yearOf('youth', s); const t0 = M.MISTAKE[0][0], t1 = M.MISTAKE[M.MISTAKE.length - 1][0], yy = Math.min(Math.max(y, t0), t1);
      pct = M.mistakeAt(yy); const n = Math.round(pct);
      for (const m of [...yes, ...no]) m.begin();
      // the share is continuous: the next person to change their answer turns red from within as it rises
      for (let k = 0; k < 100; k++) { const x = X - 2.6 + ((k % 20) - 9.5) * 0.24, z = 1.4 + Math.floor(k / 20) * 0.38, u = smooth(0, 1, pct - k);
        if (u < 1) { no[0].put(x, 0, z, 1.25); no[1].put(x, 0, z, 1.25); }
        if (u > 0) { const sc = 1.25 * (0.3 + 0.75 * u), hop = 0.12 * Math.sin(Math.PI * u); yes[0].put(x, hop, z, sc); yes[1].put(x, hop, z, sc); } }
      for (const m of [...yes, ...no]) m.end();
      const mw = on(y, M.MARCH67 - 0.04, 0.03) * (1 - on(y, M.MARCH67 + 0.06, 0.04));
      march.begin(); if (mw > 0) for (let k = 0; k < 36; k++) { const th = TAU * (k / 36 + s.c / 30), R = 2.35 + 0.22 * (k % 2); march.put(X - 2.6 + R * Math.sin(th), 0.03 * Math.abs(Math.sin(TAU * (8 * s.c / 30 * 4 + k / 5))), -1.4 + R * Math.cos(th), 1.2 * mw); } march.end();
      lc.set(M.mistakeAt, t0, Math.max(t0 + 0.01, yy)); putAt(B, dd, yy, pct, 0.08);
    });
  }

  // ---------- 8.13 the environment and oil: a factory by a river, a gas line; the price of oil behind ----------
  {
    const X = ST.env;
    part(root, box(13, 0.08, 7.5, 0.02), { pal: 'board', tone: 'faint', name: "Solo", pos: [X, -0.04, 0.8] });
    const fg = asm('factory', root, { title: "Uma fábrica", sub: "sua fumaça reduzida pela Lei do Ar Limpo de 1970" });
    const FS = 2.4, f = factory(fg, { s: FS, teeth: 4, name: "Fábrica" }); f.position.set(X - 3.6, 0, -0.9);
    const chim = V(X - 3.6 + 0.32 * 4 * FS / 2 - 0.12 * FS, 0.8 * FS, -0.9 - 0.6 * FS / 4);
    const sg = asm('smoke', root, { title: "Poluição do ar", sub: "reduzida após 1970: a EPA fixou padrões nacionais" });
    const smoke = swarm(sg, new THREE.SphereGeometry(0.26, 14, 10), 16, { pal: 'dark', tone: 'lo', name: "Fumaça", o: chim.toArray(), r: 3 });
    const rg = asm('river', root, { title: "Um rio", sub: "o Cuyahoga pegou fogo em junho de 1969; a Lei da Água Limpa, 1972" });
    part(rg, box(13, 0.05, 0.9, 0.02), { pal: 'blue', tone: 'lo', name: "Rio", mat: fadeMat('blue', 0.55), pos: [X, 0.03, 1.4] });
    const eg = asm('earthday', root, { title: "Dia da Terra", sub: "22 de abril de 1970: cerca de 20 milhões de americanos" });
    const people = crowd(eg, 28, { pal: 'red', tone: 'mid', name: "Multidão do Dia da Terra", o: [X - 4.5, 0, 2.6], r: 3 });
    const ppl = Array.from({ length: 28 }, () => ({ x: X - 6.0 + 3.0 * rand(), z: 2.2 + 1.0 * rand(), ph: rand() * TAU }));
    const gg = asm('gasline', root, { title: "Uma fila de carros no posto", sub: "os choques do petróleo de 1973–74 e 1979: escassez e filas nas bombas" });
    part(gg, box(0.3, 0.6, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "Bomba", pos: [X + 4.6, 0.3, 2.9] });
    part(gg, box(1.4, 0.06, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "Cabine", pos: [X + 4.6, 1.1, 2.9] });
    for (const sx of [-0.55, 0.55]) part(gg, cyl(0.04, 1.1, 8), { pal: 'dark', tone: 'mid', name: "Pilar da cobertura", pos: [X + 4.6 + sx, 0.55, 2.9] });
    const cars = Array.from({ length: 9 }, (_, k) => { const c = new THREE.Group(); gg.add(c); part(c, box(0.62, 0.2, 0.32, 0.04), { pal: 'paper', tone: 'mid', name: "Carro", pos: [0, 0.16, 0] });
      part(c, box(0.32, 0.14, 0.28, 0.04), { pal: 'paper', tone: 'mid', name: "Carro", pos: [-0.04, 0.33, 0] }); c.position.set(X + 3.9 - k * 0.78, 0, 2.9); return c; });
    // the Cuyahoga burning (June 1969): smoke rising off the river for a few weeks of the clock
    const fireAt = V(X + 1.2, 0.06, 1.4), fire = swarm(rg, new THREE.SphereGeometry(0.2, 12, 8), 10, { pal: 'dark', tone: 'lo', name: "O rio pega fogo", o: fireAt.toArray(), r: 3 });
    const B = graphBoard(root, { at: [X - 2.4 - 1960 * 0.4, 0.3, -2.8], x: [1960, 1980], y: [0, 40], unit: [0.4, 0.12], grid: [1, 5], ticks: [5, 10] });
    const cg = asm('oil', root, { title: "O preço do petróleo", sub: "Arabian Light, preço de referência, US$ por barril (Energy Institute), 1970–1980" });
    curve(B, cg, M.oilAt, 1970.5, 1980, { pal: 'dark', tone: 'mid', r: 0.025, name: "Preço do petróleo" });
    const lc = liveCurve(B, cg, { pal: 'red', r: 0.05, name: "Preço do petróleo" }), dd = dot(cg, { pal: 'red', r: 0.11, name: "Este ano" }); dd.userData.home = null;
    let y = 1960, evI = -1;
    labels.push(...B.tickLabels({ xName: 'year', yName: "US$ por barril" }), mark("O preço do petróleo", () => B.P(1970, 44), 'board'), ...M.ENV.map(([, nm], i) => mark(nm, () => evI === i ? V(X - 4.4, 4.6, -0.9) : null)),
      mark("fila no posto", () => y > M.EMBARGO.from - 0.05 && (y < M.EMBARGO.to + 0.3 || (y > M.IRAN79.from && y < M.IRAN79.to + 0.2)) ? V(X + 2.6, 0.8, 2.9) : null, 'tick'),
      mark("Dia da Terra", () => y > M.EARTHDAY.at - 0.1 ? V(X - 5.6, 0.1, 3.9) : null, 'tick'), mark("o Cuyahoga pega fogo, 1969", () => y > M.CUYAHOGA - 0.02 && y < M.CUYAHOGA + 0.4 ? fireAt.clone().add(V(0, 1.9, 0)) : null, 'tick'));
    ups.push(s => {
      y = M.yearOf('env', s); evI = M.ENV.findLastIndex(e => y >= e[0]);
      const lvl = 1 - 0.75 * smooth(M.CLEANAIR, 1976, y);
      smoke.begin(); for (let k = 0; k < 16; k++) { const u = frac(s.c / 8.5 + k / 16); smoke.put(chim.x + 0.5 * u + 0.12 * Math.sin(TAU * (u + k / 7)), chim.y + 2.2 * u, chim.z - 0.2 * u, (0.6 + 1.4 * u) * lvl * ends(u, 0.12)); } smoke.end();
      people.begin(); const ed = on(y, M.EARTHDAY.at - 0.08, 0.08); for (const p of ppl) people.put(p.x + 0.05 * Math.sin(TAU * s.c / 2 + p.ph), 0, p.z, 1.2 * ed); people.end();
      const short = Math.max(on(y, M.EMBARGO.from, 0.05) * (1 - on(y, M.EMBARGO.to, 0.08)), on(y, M.IRAN79.from + 0.25, 0.05) * (1 - on(y, M.IRAN79.to - 0.3, 0.1)));
      // the line grows from the pump back: each car rolls up into its place, easing to a stop
      const nc = 1 + 8 * short;
      cars.forEach((c, k) => { const u = smooth(0, 1, nc - k); c.visible = u > 0.01; c.position.set(X + 3.9 - k * 0.78 - 1.6 * (1 - u), 0, 2.9); c.scale.setScalar(Math.max(Math.min(1, u * 1.5), 1e-3)); });
      const fv = on(y, M.CUYAHOGA, 0.03) * (1 - on(y, M.CUYAHOGA + 0.25, 0.1));
      fire.begin(); if (fv > 0) for (let k = 0; k < 10; k++) { const u = frac(s.c / 4.25 + k / 10); fire.put(fireAt.x + 0.25 * Math.sin(TAU * (u + k / 3)), fireAt.y + 1.6 * u, fireAt.z + 0.15 * Math.cos(TAU * k / 10), (0.5 + 1.2 * u) * fv * ends(u, 0.15)); } fire.end();
      const yy = Math.min(Math.max(y, 1970.5), 1980);
      lc.visible = y > 1970.5; dd.visible = y > 1970.5; dd.scale.setScalar(Math.max(on(y, 1970.5, 0.4), 1e-3)); lc.set(M.oilAt, 1970.5, Math.max(1970.55, yy)); putAt(B, dd, yy, M.oilAt(yy), 0.08);
    });
  }

  // ---------- 8.15 the period on one strip: presidents, wars, and the changes ----------
  {
    const X = ST.synth, W = 18, from = 1945, to = 1981;
    const tl = timeline(root, { at: [X, 0, 2.2], from, to, width: W, step: 1, label: 5, name: "Anos" });
    const pg = asm('presidents', root, { title: "Presidentes", sub: "De Truman a Carter" });
    const pres = M.PRESIDENTS.map(([a, b, nm], i) => { const m = part(pg, box((b - a) * W / (to - from) - 0.04, 0.16, 0.5, 0.02), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: nm, pos: [(tl.X(a).x + tl.X(b).x) / 2, 0.08, 1.2] }); m.userData.home = null; return { a, b, m }; });
    const wg = asm('wars', root, { title: "Guerras quentes", sub: "Coreia, 1950–53; Vietnã, tropas de combate dos EUA 1965–73" });
    M.WARS.forEach(([a, b, nm]) => part(wg, box((b - a) * W / (to - from), 0.24, 0.5, 0.02), { pal: 'blue', tone: 'mid', name: nm, pos: [(tl.X(a).x + tl.X(b).x) / 2, 0.12, 0.4] }));
    const eg = asm('changes', root, { title: "Pontos de virada", sub: "os eventos a que as questões do período sempre voltam" });
    const pins = M.SYNTH.map(([t, nm]) => { const p = part(eg, cyl(0.08, 0.6, 14), { pal: 'red', tone: 'mid', name: nm }); p.userData.home = null; return { t, nm, p }; });
    const cur = part(root, box(0.06, 0.6, 3.0, 0.01), { pal: 'ink', tone: 'hi', name: "Agora" }); cur.userData.home = null;
    let y = from, ev = '', now = '';
    labels.push(...tl.tickLabels(), mark('presidents', () => V(X - W / 2 - 0.4, 0.2, 1.2), 'tick'), mark('wars', () => V(X - W / 2 - 0.4, 0.2, 0.4), 'tick'), mark("pontos de retorno", () => V(X - W / 2 - 0.4, 0.2, -0.6), 'tick'),
      ...M.PRESIDENTS.map(([a, b, nm]) => mark(nm, () => V(tl.X(b).x - 0.12, 0.1, 1.5), 'tick')),
      ...M.WARS.map(([a, b, nm]) => mark(nm.replace(/ \(.*/, ''), () => V(tl.X(b).x - 0.12, 0.55, 0.4), 'tick')),
      live(() => tl.X(Math.min(y, to)).setZ(3.3), () => `${Math.floor(y)}`),
      ...M.SYNTH.map(([t, nm], i) => mark(nm.split(';')[0], () => y >= t ? V(tl.X(t).x, 0.75 + (i % 3) * 0.55, -0.6) : null, 'tick')));
    ups.push(s => {
      y = M.yearOf('synth', s); ev = '';
      // a turning point rises tall as the clock reaches it, then settles to its post's height
      for (const p of pins) { const u = on(y, p.t, 0.3), k = y - p.t, o = u * (1 + 0.8 * (1 - smooth(0.6, 1.6, k))); p.p.visible = u > 0.01; p.p.scale.set(1, Math.max(o, 1e-3), 1); p.p.position.set(tl.X(p.t).x, 0.3 * o, -0.6); if (k >= 0 && k < 1.6) ev = p.nm; }
      cur.position.set(tl.X(Math.min(y, to)).x, 0.3, 0.4);
      // the president in office stands up from the strip
      for (const q of pres) { const u = smooth(q.a - 0.25, q.a + 0.25, y) * (1 - smooth(q.b - 0.25, q.b + 0.25, y)); q.m.scale.set(1, 1 + 1.5 * u, 1); q.m.position.y = 0.08 * (1 + 1.5 * u); }
      now = M.PRESIDENTS.find(([a, b]) => y >= a && y < b)?.[2] || '';
      NOW.pres = now;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
