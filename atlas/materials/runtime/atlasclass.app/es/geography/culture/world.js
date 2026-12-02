// The figure for Cultural patterns and processes (AP Human Geography, Unit 3): one scene per topic along +x, the camera
// flying between them page by page. Colour code (history/maps.js: red what the page is about, blue the second party,
// dark a third, paper the rest):
//   cover  red the universalizing religions, their hearths and paths; blue the hearths of the ethnic religions
//   3.1    paper and base the folk houses of Kniffen's three hearths; red the one mass-built house that replaces them
//   3.2    the Hagia Sophia on the layers of its uses: blue the church, red the mosque (and its minarets), dark the museum
//   3.3    each country's majority religion: red Christian, blue Muslim, dark Hindu or Buddhist; the world's shares as bars
//   3.4    one set of towns, five ways a trait spreads: red the trait; blue the trait changed (stimulus); ink the hearth
//   3.5    the colonial languages that stayed official: red English, blue Spanish or Portuguese, dark French; their sea lanes
//   3.6    the shrinking world: globes sized by the time a trip takes; red the share of people online
//   3.7    red Indo-European, from its hearth and then with colonization; blue Sino-Tibetan; dark Afro-Asiatic; its tree
//   3.8    a minority's traits (blue) beside a majority's (red): assimilation, acculturation, syncretism, multiculturalism
// Every scene's motion is a function of the one clock (model.js), and fades at its run's ends, so no loop jumps.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, crowd, house, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { cover: 0, folk: 60, land: 110, pattern: 160, types: 230, hist: 300, now: 370, lang: 420, effects: 490 };
const TAU = 2 * Math.PI;
const { frac, smooth, runU } = M;
const mark = (html, at, cls = 'mark', text) => ({ cls, html, at, text });
const ends = (u, e = 0.05) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// the world as paper relief, cropped to the inhabited latitudes (as world/globalization); 40 units for the whole 360°
const CROP = [-130, 156, -45, 64.5];
const worldMap = (parent, X, z = 0) => hexMap(parent, 'world', { at: [X, 0, z], width: 40, crop: CROP, graticule: 15, name: "Tierra" });
// a board on an easel, leaning back by `lean` so a camera above sees it face on; W(v) → world
function easel(parent, at, lean) {
  const g = new THREE.Group(); g.position.set(...at); g.rotation.x = -lean; parent.add(g);
  g.W = v => (g.updateMatrixWorld(true), g.localToWorld(v));
  return g;
}
const onEasel = (g, L) => L.map(l => ({ ...l, at: () => { const p = l.at(); return p && g.W(p); } }));
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const has = list => t => list.includes(t.country);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover: the hearths of the major religions; the universalizing ones spread, the ethnic ones stay ----------
  {
    const X = ST.cover, map = worldMap(root, X);
    const sg = asm('spread', root, { title: "Religiones universalizantes en movimiento", sub: "Budismo, cristianismo, islam, sijismo" });
    // a path is drawn over at least 80 years ending at its dated arrival, so even a fast conquest can be followed
    const routes = M.SPREAD.map(r => ({ r, a: Math.min(r.a, r.b - 80), m: map.growRoute(sg, r.pts, { pal: 'red', r: 0.06, lift: 0.12, arc: 0.03, name: `${M.hearth(r.rel).rel} a ${r.to}, ${M.yr(r.b)}` }),
      end: map.pin(sg, ...r.pts[r.pts.length - 1], { pal: 'red', s: 0.8, name: `${M.hearth(r.rel).rel} llega a ${r.to}, ${M.yr(r.b)}: ${r.how}` }) }));
    const hg = asm('hearths', root, { title: "Focos de origen de las religiones universalizantes", sub: "Bodh Gaya, Jerusalén, La Meca, el Punyab" });
    const uni = M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => ({ h, p: map.pin(hg, ...h.at, { pal: 'red', s: h.key === 'christianity' ? 2.0 : 1.5, name: `${h.rel}: ${h.place}, ${h.when}` }) }));
    const eg = asm('ethnic', root, { title: "Focos de origen de las religiones étnicas", sub: "El hinduismo en el sur de Asia, el judaísmo en el Levante" });
    const HL = map.layer(eg, { pal: 'blue', name: "Hinduismo: la India y Nepal, donde vive todavía la mayoría de los hindúes", where: has(M.MAJ.hindu) });
    const jp = map.pin(eg, ...M.hearth('judaism').at, { pal: 'blue', s: 1.2, name: "Judaísmo: el Levante" });
    let year = M.COVER.from, e = 0;
    const OFF = { buddhism: [2.4, -0.5], christianity: [-2.3, -0.9], islam: [0.4, 1.2], sikhism: [0.6, -1.5] };
    const hin = M.hearth('hinduism'), jud = M.hearth('judaism');
    labels.push(mark('', () => e > 0.3 ? map.P(-112, -38, 0.4) : null, 'board', () => M.yr(year)),
      ...uni.map(({ h }) => mark(h.rel, () => e > 0.3 && year >= h.y ? map.P(...h.at, 0.9).add(V(OFF[h.key][0], 0, OFF[h.key][1])) : null, "vec red")),
      mark(hin.rel, () => e > 0.3 ? map.P(77, 14, 0.6).add(V(-0.6, 0, 1.2)) : null, "vec blue"), mark(jud.rel, () => e > 0.3 ? map.P(...jud.at, 0.6).add(V(-1.6, 0, 0.7)) : null, "vec blue"),
      mark('', () => { const k = M.spreadNow(year); if (!k || e < 0.3 || year > k.b + 160) return null; const q = routes.find(o => o.r === k); return q.m.at(0.6).add(V(0, 0.7, 0)); }, 'mark',
        () => { const k = M.spreadNow(year); return k ? `a ${k.to}, ${M.yr(k.b)}` : ''; }));
    ups.push(s => {
      const u = runU(s.c); year = M.coverYear(s.c); e = ends(u);
      for (const q of routes) { q.m.set(e * smooth(q.a, q.r.b, year)); sc(q.end, e * smooth(q.r.b - 5, q.r.b + 15, year)); }
      for (const { h, p } of uni) sc(p, e * smooth(h.y - 10, h.y + 20, year));
      HL.all(e * 0.5); sc(jp, e);
      map.flush();
    });
  }

  // ---------- 3.1 folk and popular culture: three folk-housing hearths, then one tract house in all of them ----------
  {
    const X = ST.folk, SLOTS = [[-1.25, -0.75, 0.2], [0, -1.05, -0.1], [1.25, -0.6, 0.15], [-0.7, 0.75, -0.2], [0.85, 0.8, 0.1]];
    const VX = [-5.4, 0, 5.4];
    // the three folk houses (Kniffen): Cape Cod with its central chimney, the tall I-house, the Tidewater house with end chimneys
    const chim = (g, x, y, h, name) => part(g, cyl(0.05, h, 12), { pal: 'dark', tone: 'mid', name, pos: [x, y, 0], ex: [0, 0.3, 0] });
    const BUILD = {
      ne: g => { const o = house(g, { w: 0.62, d: 0.42, h: 0.26, pal: 'paper', roof: 'base', name: "Casa Cape Cod (Nueva Inglaterra)" }); chim(o, 0, 0.46, 0.3, "Chimenea central"); return o; },
      ma: g => house(g, { w: 0.74, d: 0.3, h: 0.6, pal: 'paper', roof: 'base', name: "Casa en I (Atlántico Medio)" }),
      lc: g => { const o = house(g, { w: 0.64, d: 0.4, h: 0.24, pal: 'paper', roof: 'base', name: "Casa de Tidewater (Bajo Chesapeake)" }); for (const x of [-0.36, 0.36]) chim(o, x, 0.32, 0.64, "Chimeneas en los extremos"); return o; },
    };
    const tract = g => { const o = house(g, { w: 0.62, d: 0.5, h: 0.22, pal: 'paper', roof: 'red', name: "Casa de fraccionamiento (el mismo diseño en todas partes)" });
      part(o, box(0.3, 0.2, 0.42, 0.01), { pal: 'paper', tone: 'mid', name: "Cochera adosada", pos: [0.46, 0.1, 0.04], ex: [0.3, 0, 0] }); return o; };
    const tg = asm('tract', root, { title: "Cultura popular: una casa, de costa a costa", sub: "construida en serie después de 1945, igual en todos los lugares" });
    const vil = M.FOLK.villages.map((v, i) => {
      const g = asm(v.key, root, { title: `Vivienda tradicional: ${v.name}`, sub: v.house });
      part(g, box(4.4, 0.1, 3.2, 0.03), { pal: 'board', tone: 'faint', name: `${v.name} (un foco de origen de la cultura tradicional)`, pos: [X + VX[i], -0.05, 0] });
      const hs = SLOTS.map(([x, z, r], k) => {
        const f = BUILD[v.key](g); f.position.set(X + VX[i] + x, 0, z); f.rotation.y = r;
        let t = null; if (k < 3) { t = tract(tg); t.position.set(X + VX[i] + x, 0, z); t.rotation.y = r; sc(t, 0); }
        return { f, t };
      });
      return { v, i, hs };
    });
    let pop = 0;
    labels.push(...vil.map(({ v, i }) => mark(v.name, () => V(X + VX[i], 0, 2.1), 'board')),
      mark("un diseño, en todas partes", () => pop > 0 ? V(X, 1.7, -1.6) : null, "vec red"),
      mark("cada lugar con su propia casa", () => pop === 0 ? V(X, 1.7, -1.6) : null, 'mark'));
    ups.push(s => {
      for (const { i, hs } of vil) hs.forEach(({ f, t }, k) => { const w = M.folkSwap(s.c, i, k); sc(f, 1 - w); if (t) sc(t, w); });
      pop = M.folkCounts(s.c).pop;
    });
  }

  // ---------- 3.2 sequent occupance: the Hagia Sophia on the layers of its uses, and a timeline ----------
  {
    const X = ST.land, SL = 0.34;
    const lg = asm('layers', root, { title: "Ocupación sucesiva", sub: "cada ocupante deja una capa en el lugar" });
    const slabs = M.HS_USE.map((r, k) => { const m = part(lg, box(7.2, SL - 0.02, 5.4, 0.03), { pal: r.pal, tone: 'mid', name: `${r.use}, desde ${r.from}: ${r.who}` }); m.userData.home = null; return { r, m, k }; });
    const bg = asm('hagia', root, { title: "Santa Sofía, Estambul", sub: "construida en 532–537; iglesia, mezquita, museo, mezquita" });
    const b = new THREE.Group(); bg.add(b); b.position.set(X, 0, 0);
    part(b, box(4.2, 1.3, 3.4, 0.04), { pal: 'paper', tone: 'mid', name: "La nave (la basílica de Justiniano)", pos: [0, 0.65, 0], ex: [0, -0.4, 0] });
    for (const [x, z] of [[-1.9, -1.5], [1.9, -1.5], [-1.9, 1.5], [1.9, 1.5]]) part(b, box(0.5, 1.7, 0.5, 0.03), { pal: 'base', tone: 'mid', name: "Contrafuertes", pos: [x, 0.85, z], ex: [x * 0.3, 0, z * 0.3] });
    part(b, cyl(1.3, 0.24, 40), { pal: 'base', tone: 'mid', name: "Tambor, rodeado de cuarenta ventanas", pos: [0, 1.42, 0], ex: [0, 0.6, 0] });
    part(b, new THREE.SphereGeometry(1.25, 40, 16, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "La gran cúpula, de unos 31 m de diámetro", pos: [0, 1.54, 0], ex: [0, 1.4, 0] });
    for (const s of [-1, 1]) part(b, new THREE.SphereGeometry(0.85, 32, 12, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Semicúpulas", pos: [s * 1.25, 1.3, 0], ex: [s * 0.8, 0.4, 0] });
    const mg = asm('minarets', root, { title: "Los minaretes", sub: "añadidos por los otomanos después de 1453" });
    const mins = [[-2.9, -2.2], [2.9, -2.2], [2.9, 2.2], [-2.9, 2.2]].map(([x, z], k) => {
      const g = new THREE.Group(); mg.add(g);
      part(g, cyl(0.11, 3.0, 16), { pal: 'red', tone: 'mid', name: "Minarete", pos: [0, 1.5, 0], ex: [0, 0.5, 0] });
      part(g, new THREE.ConeGeometry(0.17, 0.55, 16), { pal: 'red', tone: 'mid', name: "Minarete", pos: [0, 3.27, 0], ex: [0, 0.9, 0] });
      return { g, x, z, y: M.HS.minarets[k] };
    });
    const ug = asm('uses', root, { title: "Sus usos, de 537 a hoy", sub: "una línea del tiempo, 500–2030" });
    const tl = timeline(ug, { at: [X, 0, 4.3], from: 500, to: 2030, width: 14, step: 50, label: 250, name: "Línea del tiempo, 500–2030" });
    M.HS_USE.forEach((r, k) => tl.span(r.from, (M.HS_USE[k + 1] || { from: 2030 }).from, { pal: r.pal, name: `${r.use}, desde ${r.from}`, h: 0.1 }));
    tl.span(...M.HS.latin, { pal: 'blue', name: "Una catedral latina (católica) bajo los cruzados, 1204–1261", row: 1, h: 0.08 });
    const cur = part(ug, box(0.05, 0.9, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let year = M.LAND.from, top = 0;
    labels.push(...tl.tickLabels(),
      mark('', () => V(X, 4.6 + top, 0), 'board', () => { const k = M.hsUse(year); return `${Math.round(year)}: ${k ? k.use : 'building'}`; }),
      ...slabs.map(({ r, k }) => mark(`${r.use}, ${r.from}`, () => slabs[k].m.visible ? V(X + 3.75, SL * k + SL / 2, 2.7) : null, 'tick')));
    ups.push(s => {
      year = M.landYear(s.c); const e = ends(runU(s.c));
      top = 0;
      for (const { r, m } of slabs) { const f = smooth(r.from - 8, r.from + 8, year) * e; m.visible = f > 1e-3; m.scale.set(1, Math.max(f, 1e-3), 1); m.position.set(X, top + SL * f / 2, 0); top += SL * f; }
      b.position.y = top; sc(b, smooth(M.HS.built - 15, M.HS.built, year));
      for (const q of mins) { const f = e * smooth(q.y - 8, q.y + 8, year); q.g.position.set(X + q.x, top, q.z); q.g.visible = f > 1e-3; q.g.scale.set(1, Math.max(f, 1e-3), 1); }
      cur.position.copy(tl.X(year)).add(V(0, 0.45, 0.25));
    });
  }

  // ---------- 3.3 regional patterns: each country's majority religion, and the world's shares ----------
  {
    const X = ST.pattern, map = worldMap(root, X);
    const C = map.layer(asm('christian', root, { title: "Mayoría cristiana", sub: "más de la mitad de la gente (Pew, 2010)" }), { pal: 'red', name: "Países de mayoría cristiana", where: has(M.MAJ.christian) });
    const Mu = map.layer(asm('muslim', root, { title: "Mayoría musulmana", sub: "más de la mitad de la gente (Pew, 2010)" }), { pal: 'blue', name: "Países de mayoría musulmana", where: has(M.MAJ.muslim) });
    const D = map.layer(asm('dharmic', root, { title: "Mayoría hindú o budista", sub: "India y Nepal; el sudeste asiático continental, Sri Lanka, Mongolia" }), { pal: 'dark', name: "Países de mayoría hindú o budista", where: has([...M.MAJ.hindu, ...M.MAJ.buddhist]) });
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean);
    const Bd = graphBoard(eg, { at: [-9.1, 0, 0], x: [0, 7], y: [0, 30], unit: [2.6, 0.2], grid: [0, 5], ticks: [1, 10] });
    const sg = asm('shares', eg, { title: "La población mundial por religión, 2020", sub: "porcentaje (Pew Research Center, 2025)" });
    const PAL = { christian: 'red', muslim: 'blue', hindu: 'dark', buddhist: 'dark', none: 'base', other: 'base', jewish: 'base' };
    const PH = { christian: 'christian', muslim: 'muslim', hindu: 'dharmic', buddhist: 'dharmic', none: 'none', other: 'none', jewish: 'none' };
    const br = M.SHARES.map((r, i) => ({ r, i, b: bars(Bd, sg, 1, { pal: PAL[r.key], name: `${r.name}: ${r.pct}%`, depth: 0.25, opacity: 0.95 }) }));
    const f = {};
    labels.push(...onEasel(eg, [...Bd.tickLabels({ xName: '', yName: '%', xTicks: false, skipY: [30] }),
      ...br.map(({ r, i }) => mark(r.name, () => Bd.P(i + 0.5, i % 2 ? -5.2 : -2.6, 0.1), 'tick')),
      ...br.map(({ r, i }) => mark(`${r.pct}%`, () => (f[r.key] || 0) > 0.9 ? Bd.P(i + 0.5, r.pct + 2.4, 0.3) : null, r.key === 'christian' ? "vec red" : r.key === 'muslim' ? "vec blue" : 'mark'))]));
    ups.push(s => {
      for (const k of ['christian', 'muslim', 'dharmic', 'none']) f[k] = M.patU(s.c, k);
      for (const { r, i, b } of br) { f[r.key] = f[PH[r.key]]; b.set([[i + 0.15, i + 0.85, r.pct * f[r.key]]]); }
      C.all(f.christian * 0.6); Mu.all(f.muslim * 0.6); D.all(f.dharmic * 0.6);
      map.flush();
    });
  }

  // ---------- 3.4 the types of diffusion: one set of towns, five orders of adoption ----------
  {
    const X = ST.types, AT = { contagious: [-9, -4.6], hierarchical: [0, -4.6], reverse: [9, -4.6], stimulus: [-4.5, 4.6], relocation: [4.5, 4.6] };
    const panels = M.DIFF.map(d => {
      const [ox, oz] = AT[d.key], g = asm(d.key, root, { title: `Difusión ${d.name}`, sub: d.rule });
      part(g, box(7.2, 0.12, 7.2, 0.03), { pal: 'board', tone: 'faint', name: "La región (poblaciones hipotéticas)", pos: [X + ox, -0.06, oz] });
      const towns = M.TOWNS.map((t, i) => {
        const r = 0.12 + 0.3 * Math.sqrt(t.size), p = [X + ox + t.x, 0, oz + t.z];
        part(g, cyl(r, 0.18, 24), { pal: 'base', tone: 'mid', name: `Población en el lugar ${t.rank} por tamaño`, pos: [p[0], 0.09, p[2]] });
        const pal = d.changed && t !== d.hearth ? 'blue' : 'red';
        const cap = part(g, cyl(r * 1.12, 0.3, 24), { pal, tone: 'mid', name: pal === 'blue' ? "El rasgo, cambiado al llegar" : t === d.hearth ? "El foco de origen: donde nació el rasgo" : "Adoptó el rasgo", pos: [p[0], 0.15, p[2]] });
        cap.userData.home = null;
        return { cap, i };
      });
      const h = d.hearth, ring = part(g, new THREE.TorusGeometry(0.16 + 0.3 * Math.sqrt(h.size) + 0.12, 0.03, 8, 40).rotateX(Math.PI / 2), { pal: 'ink', tone: 'hi', name: "Foco de origen", pos: [X + ox + h.x, 0.02, oz + h.z] });
      let folk = null, line = null;
      if (d.key === 'relocation') {
        folk = crowd(g, 6, { pal: 'red', tone: 'mid', name: "Migrantes que llevan el rasgo", o: [X + ox, 0, oz], r: 6 });
        line = rod(g, { r: 0.02, pal: 'dark', tone: 'lo', name: "El traslado: un salto sobre los lugares intermedios" });
        setRod(line, V(X + ox + h.x, 0.05, oz + h.z), V(X + ox + M.RELOC.to.x, 0.05, oz + M.RELOC.to.z));
      }
      return { d, ox, oz, towns, ring, folk };
    });
    labels.push(...panels.map(({ d, ox, oz }) => mark(d.name, () => V(X + ox, 0, oz - 4.1), 'board')),
      ...panels.map(({ d, ox, oz }) => mark('hearth', () => V(X + ox + d.hearth.x, 0.1, oz + d.hearth.z + 0.6), 'tick')));
    ups.push(s => {
      const e = ends(runU(s.c));
      for (const { d, ox, oz, towns, ring, folk } of panels) {
        for (const { cap, i } of towns) sc(cap, M.adoptU(s.c, d, i));
        sc(ring, e);
        if (folk) {
          const w = M.walkU(s.c), on = e * smooth(0, 0.05, w) * (1 - smooth(0.95, 1, w)), A = d.hearth, B = M.RELOC.to;
          folk.begin();
          for (let j = 0; j < 6; j++) { const a = TAU * j / 6, q = Math.min(Math.max(w - 0.04 * (j % 3), 0), 1);
            folk.put(X + ox + A.x + (B.x - A.x) * q + 0.22 * Math.cos(a), 0.02 * Math.abs(Math.sin(TAU * 12 * s.c / M.RUN + j)), oz + A.z + (B.z - A.z) * q + 0.22 * Math.sin(a), on * 1.3); }
          folk.end();
        }
      }
    });
  }

  // ---------- 3.5 historical diffusion: the colonial languages that stayed official, and the sea lanes they came by ----------
  {
    const X = ST.hist, map = worldMap(root, X);
    const PAL = { english: 'red', iberian: 'blue', french: 'dark' };
    const SUB = { english: "El imperio de Gran Bretaña y el de Estados Unidos", iberian: "Los imperios de España y Portugal", french: "Los imperios de Francia y Bélgica" };
    const grp = Object.fromEntries(Object.keys(PAL).map(k => [k, asm(k, root, { title: `${M.LANG_NAME[k]}, oficial hoy`, sub: SUB[k] })]));
    const L = Object.fromEntries(Object.keys(PAL).map(k => [k, map.layer(grp[k], { pal: PAL[k], name: `${M.LANG_NAME[k]} idioma oficial`, where: has(M.COLONIAL[k]) })]));
    const lanes = M.LANES.map((l, i) => {
      const m = map.growRoute(grp[l.lang], l.pts, { pal: PAL[l.lang], r: 0.05, lift: 0.1, arc: 0.02, name: `Ruta marítima a ${l.to}` });
      const sh = ship(grp[l.lang], { pal: 'paper', sail: PAL[l.lang], s: 1.1, name: `Barco con destino a ${l.to}` }); sh.userData.home = null;
      return { l, i, m, sh };
    });
    const pins = [['london', 'red', "Londres"], ['seville', 'blue', "Sevilla"], ['lisbon', 'blue', "Lisboa"], ['paris', 'dark', "París"]].map(([k, pal, nm]) =>
      map.pin(grp[pal === 'red' ? 'english' : pal === 'blue' ? 'iberian' : 'french'], ...M.PORTS[k], { pal, s: 1.3, name: nm }));
    let e = 0, tiles = 0;
    labels.push(mark("English", () => tiles > 0.5 ? map.P(-100, 45, 0.6) : null, "vec red"), mark("Español", () => tiles > 0.5 ? map.P(-64, -30, 0.6) : null, "vec blue"),
      mark("Portugués", () => tiles > 0.5 ? map.P(-52, -8, 0.6) : null, "vec blue"), mark("francesa", () => tiles > 0.5 ? map.P(18, 2, 0.6) : null),
      mark("English", () => tiles > 0.5 ? map.P(134, -25, 0.6) : null, "vec red"), mark("English", () => tiles > 0.5 ? map.P(78, 22, 0.6) : null, "vec red"));
    ups.push(s => {
      const u = runU(s.c); e = ends(u); tiles = M.histU(s.c, 'tiles');
      for (const { l, i, m, sh } of lanes) {
        const w = M.laneU(s.c, i); m.set(w);
        const on = w > 0.01 && w < 0.99 ? 1 : 0; sc(sh, on * Math.min(1, 4 * Math.min(w, 1 - w)) * 1.1);
        if (on) { const a = m.at(w), b2 = m.at(Math.min(w + 0.01, 1)); sh.position.copy(a).add(V(0, -0.05, 0)); face(sh, a, b2); }
      }
      for (const p of pins) sc(p, e);
      for (const k in L) L[k].all(tiles * 0.6);
      map.flush();
    });
  }

  // ---------- 3.6 contemporary diffusion: the shrinking world, and the share of people online ----------
  {
    const X = ST.now, GX = [-9.6, -4.4, -1.9, 0.4];
    const gg = asm('globes', root, { title: "El mundo que se encoge", sub: "cada globo dimensionado según el tiempo que dura un viaje (Harvey, 1989)" });
    const globes = M.ERAS.map((r, k) => {
      const g = new THREE.Group(); gg.add(g); g.position.set(X + GX[k], r.r, 0);
      part(g, new THREE.SphereGeometry(r.r, 40, 24), { pal: k ? 'paper' : 'base', tone: 'mid', name: `${r.era}: ${r.how}, ${r.text}` });
      part(g, new THREE.TorusGeometry(r.r * 1.01, Math.max(r.r * 0.02, 0.008), 6, 60).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Ecuador" });
      const mer = part(g, new THREE.TorusGeometry(r.r * 1.01, Math.max(r.r * 0.02, 0.008), 6, 60), { pal: 'red', tone: 'mid', name: "Un viaje alrededor del mundo" }); mer.userData.home = null;
      return { r, k, g, mer };
    });
    const ux = 0.3, uy = 0.065, Bd = graphBoard(root, { at: [X + 3.4 - 2005 * ux, 0, 0], x: [2005, 2025], y: [0, 80], unit: [ux, uy], grid: [5, 10], ticks: [5, 20] });
    const ig = asm('online', root, { title: "Personas que usan internet", sub: "porcentaje de la población mundial, 2005–2024 (UIT)" });
    const cv = liveCurve(Bd, ig, { r: 0.05, pal: 'red', name: "Proporción en línea" }), tip = dot(ig, { r: 0.11, pal: 'red', name: "Proporción en línea: este año" }); tip.userData.home = null;
    let y = M.NOWT.from, e = 0, lastC = 0;
    const LY = [-0.45, -0.45, -0.45, -0.45];
    labels.push(...Bd.tickLabels({ xName: 'year', yName: "% en línea", skipX: [2005], skipY: [80] }),
      ...globes.map(({ r, k }) => mark(`${r.era}<br>${r.text}`, () => M.eraU(lastC, k) > 0.3 ? V(X + GX[k], LY[k], 0.4) : null, 'tick')),
      mark('', () => e > 0.3 ? Bd.P(Math.min(y, 2024), M.at(M.INTERNET, y), 0.1).add(V(0.3, 0.4, 0)) : null, "vec red", () => `${M.at(M.INTERNET, y).toFixed(0)}%`));
    ups.push(s => {
      lastC = s.c; const u = runU(s.c); e = ends(u); y = M.nowYear(s.c);
      for (const { k, g, mer } of globes) { sc(g, M.eraU(s.c, k)); mer.rotation.y = TAU * 2 * s.c / M.RUN; }
      cv.visible = e > 0.02 && y > M.NOWT.from + 0.2; if (cv.visible) cv.set(t => M.at(M.INTERNET, t), M.NOWT.from, Math.min(y, 2024));
      sc(tip, e); putAt(Bd, tip, Math.min(y, 2024), M.at(M.INTERNET, y), 0.08);
    });
  }

  // ---------- 3.7 language families: Indo-European from its hearth and with colonization; its tree ----------
  {
    const X = ST.lang, map = worldMap(root, X);
    const ig = asm('ie', root, { title: 'Indo-European', sub: "la familia de casi la mitad de la población mundial" });
    const old = t => M.IE.eurasia.includes(t.country) && !(t.country === 'India' && t.lat < M.DRAVID_LAT) && !(t.country === 'Russia' && t.lon > M.SIBERIA_LON);
    const nu = t => M.IE.colonial.includes(t.country) || (t.country === 'Russia' && t.lon > M.SIBERIA_LON);
    const A = map.layer(ig, { pal: 'red', name: "Indoeuropeo: la antigua expansión por Eurasia", where: old });
    const B = map.layer(ig, { pal: 'red', name: "Indoeuropeo: llevado por la colonización y el poblamiento", where: nu });
    const dmax = Math.max(...map.tiles.filter(old).map(t => map.deg(t, ...M.IE_HEARTH)));
    const dnew = t => t.country === 'Russia' ? (t.lon - M.SIBERIA_LON) / 120 : Math.min(map.deg(t, -9, 38.7) / 160, 1);
    const hp = map.pin(ig, ...M.IE_HEARTH, { pal: 'red', s: 1.6, name: "El foco de origen en la estepa (hipótesis kurgánica), hacia 4000–3000 a. C." });
    const ap = map.pin(ig, ...M.IE_ALT, { pal: 'dark', s: 1.0, name: "Anatolia (la hipótesis anatolia), más antigua" });
    const S = map.layer(asm('sino', root, { title: "Sinotibetano", sub: "Lenguas chinas, tibetano, birmano" }), { pal: 'blue', name: "Sinotibetano", where: has(M.SINO) });
    const F = map.layer(asm('afro', root, { title: "Afroasiático", sub: "Árabe, hebreo, amárico, somalí, hausa" }), { pal: 'dark', name: "Afroasiático", where: has(M.AFRO) });
    // the family tree on an easel behind the map: Proto-Indo-European, its branches, a few languages each
    const lean = 0.5, eg = easel(root, [X, 0.3, -8.4], lean), Bd = graphBoard(eg, { at: [-13, 0, 0], x: [0, 16], y: [0, 6], unit: [1.625, 1], grid: [0, 0], axes: false });
    const tg = asm('tree', eg, { title: "El árbol genealógico indoeuropeo", sub: "ramas y algunos de sus idiomas" });
    const R0 = [8, 5.1], BX = M.IE_TREE.map((_, i) => 1.6 + 3.2 * i);
    dot(tg, { r: 0.16, pal: 'red', name: "Protoindoeuropeo (reconstruido)" }).position.copy(Bd.P(...R0, 0.1));
    const limbs = M.IE_TREE.map((b, i) => ({ b, i, up: rod(tg, { r: 0.04, pal: 'red', tone: 'hi', name: `Rama ${b.branch}` }), dn: rod(tg, { r: 0.03, pal: 'dark', tone: 'mid', name: b.langs }),
      n: (() => { const d = dot(tg, { r: 0.12, pal: 'red', name: b.branch }); d.userData.home = null; return d; })() }));
    let ph = 0, tr = 0;
    labels.push(mark('', () => ph ? map.P(-112, -38, 0.4) : null, 'board', () => ph === 1 ? "desde 4000 a. C. aprox.: por Eurasia" : "después de 1492: con la colonización"),
      mark("foco de origen en la estepa", () => ph ? map.P(...M.IE_HEARTH, 0.9).add(V(1.6, 0, -0.5)) : null, "vec red"), mark('Anatolia?', () => ph ? map.P(...M.IE_ALT, 0.6).add(V(-1.1, 0, 0.6)) : null, 'tick'),
      mark('Sino-Tibetan', () => ph ? map.P(104, 33, 0.6) : null, "vec blue"), mark('Afro-Asiatic', () => ph ? map.P(15, 25, 0.6) : null),
      mark("Dravídico", () => ph ? map.P(78, 13, 0.6).add(V(0.4, 0, 0.6)) : null, 'tick'),
      ...onEasel(eg, [mark('Proto-Indo-European', () => tr > 0.05 ? Bd.P(R0[0], R0[1] + 0.55, 0.2) : null, 'board'),
        ...limbs.map(({ b, i }) => mark(b.branch, () => tr > 0.5 ? Bd.P(BX[i], 3.45, 0.2) : null)),
        ...limbs.map(({ b, i }) => mark(b.langs.replace(/, /g, '<br>'), () => tr > 0.9 ? Bd.P(BX[i], 1.25, 0.2) : null, 'tick'))]));
    ups.push(s => {
      const u = runU(s.c), e = ends(u); ph = M.langPhase(s.c); tr = M.langU(s.c, 'tree');
      const [a, b] = M.LANGT.eurasia, [c0, c1] = M.LANGT.colonial, back = 1 - smooth(...M.LANGT.back, u);
      A.set(t => { const q = a + (b - a) * 0.85 * map.deg(t, ...M.IE_HEARTH) / dmax; return 0.6 * smooth(q, q + 0.04, u) * back; });
      B.set(t => { const q = c0 + (c1 - c0) * 0.85 * dnew(t); return 0.6 * smooth(q, q + 0.04, u) * back; });
      S.all(0.5 * e * smooth(0.04, 0.1, u)); F.all(0.5 * e * smooth(0.04, 0.1, u)); sc(hp, e); sc(ap, e);
      for (const { i, up, dn, n } of limbs) {
        const k = M.clamp01(tr * 2 - i * 0.1), m = M.clamp01(tr * 2 - 1);
        const p0 = Bd.P(...R0, 0.1), p1 = Bd.P(BX[i], 3.0, 0.1);
        setRod(up, p0, p0.clone().lerp(p1, Math.max(k, 1e-3))); up.visible = k > 0.01;
        sc(n, k > 0.95 ? 1 : 0); n.position.copy(p1);
        setRod(dn, p1, p1.clone().lerp(Bd.P(BX[i], 1.9, 0.1), Math.max(m, 1e-3))); dn.visible = m > 0.01;
      }
      map.flush();
    });
  }

  // ---------- 3.8 effects of diffusion: one minority's traits beside a majority's, four outcomes ----------
  {
    const X = ST.effects, SX = [-7.5, -2.5, 2.5, 7.5], CUBE = 0.5, GAP = 0.56;
    const stations = M.OUTCOMES.map((o, k) => {
      const g = asm(o.key, root, { title: o.name, sub: o.text }), x0 = X + SX[k];
      part(g, box(4.2, 0.1, 2.8, 0.03), { pal: 'board', tone: 'faint', name: "Un lugar donde se encuentran dos culturas (hipotético)", pos: [x0, -0.05, 0] });
      const frame = k === 3 ? part(g, box(3.4, 0.12, 1.5, 0.03), { pal: 'dark', tone: 'mid', name: "Marco cívico compartido: una ley, un Estado, ambas culturas", pos: [x0, 0.06, 0] }) : null;
      if (frame) frame.userData.home = null;
      const slots = M.TRAITS.map((tr, j) => {
        const y = 0.12 + CUBE / 2 + GAP * j;
        part(g, box(0.7, CUBE, 0.7, 0.03), { pal: 'red', tone: 'mid', name: `Mayoría: su ${tr}`, pos: [x0 - 0.9, y, 0], ex: [-0.4, 0, 0] });
        const own = part(g, box(0.7, CUBE, 0.7, 0.03), { pal: 'blue', tone: 'mid', name: `Minoría: su propio ${tr}`, pos: [x0 + 0.9, y, 0] }); own.userData.home = null;
        let alt;
        if (o.blend.includes(j)) {
          alt = new THREE.Group(); g.add(alt); alt.position.set(x0 + 0.9, y, 0);
          part(alt, box(0.35, CUBE, 0.7, 0.02), { pal: 'red', tone: 'mid', name: `Un ${tr} mezclado`, pos: [-0.175, 0, 0], ex: [-0.2, 0, 0] });
          part(alt, box(0.35, CUBE, 0.7, 0.02), { pal: 'blue', tone: 'mid', name: `Un ${tr} mezclado`, pos: [0.175, 0, 0], ex: [0.2, 0, 0] });
        } else if (o.swap.includes(j)) { alt = part(g, box(0.7, CUBE, 0.7, 0.03), { pal: 'red', tone: 'mid', name: `Minoría: el ${tr} de la mayoría, adoptado`, pos: [x0 + 0.9, y, 0] }); alt.userData.home = null; }
        return { j, own, alt, y };
      });
      return { o, k, x0, slots, frame };
    });
    labels.push(...stations.map(({ o, x0 }) => mark(o.name, () => V(x0, 0, 2.3), 'board')),
      ...M.TRAITS.map((tr, j) => mark(tr, () => V(X + SX[0] - 1.35, 0.12 + CUBE / 2 + GAP * j, 0), 'tick')),
      mark('majority', () => V(X + SX[0] - 0.9, 0.05, 1.0), 'tick'), mark('minority', () => V(X + SX[0] + 0.9, 0.05, 1.0), 'tick'));
    ups.push(s => {
      for (const { k, slots, frame } of stations) {
        for (const { j, own, alt } of slots) { const f = M.effU(s.c, k, j); if (alt) { sc(own, 1 - f); sc(alt, f); } }
        if (frame) { const f = M.frameU(s.c); frame.visible = f > 1e-3; frame.scale.set(Math.max(f, 1e-3), 1, Math.max(f, 1e-3)); }
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
