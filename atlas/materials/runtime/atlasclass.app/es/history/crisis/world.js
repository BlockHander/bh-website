// The figure for Conflict, crisis and reaction, c. 1648–1815: one scene per idea along +x, the camera flying between them.
// Colour code. Napoleon's Europe (cover, 5.6): red France and the lands annexed to it, blue the dependent states (sister
// republics, family kingdoms, the Confederation of the Rhine, the Duchy of Warsaw), dark the states bound to France as
// allies; 5.6's battle pins red for a French victory, blue for a defeat, and the march on Moscow in red. 5.1 (the three
// estates): red the Third Estate, blue the clergy, dark the nobility. 5.2–5.3 (the world of the sea powers): red Britain,
// blue France, dark the Dutch; battle pins red for a British win, blue for a French one. 5.4 (the Revolution on one
// strip): blue the liberal phase, red the radical republic and the Terror, dark Thermidor and the Directory. 5.5: red the
// Revolution's friends in print, blue its critics. 5.7 (the 1815 map): red what the victors gained, blue France within
// its 1790 borders, dark the great powers' own lands. 5.8: red feeling (the Romantic wanderer, the revival's crowd),
// blue reason (the formal garden). 5.9: red wars and revolutions above the strip, blue treaties and settlements below.
// Every loop closes on its scene's run (model.js: all 30 s).
// ponytail: the small solids (the hall, the guillotine, the flags, the garden) are built here; move them to a shared
// European kit if other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { hexMap, army, pawn, crowd, timeline } from '../maps-europe.js';
import * as M from './model.js';

export const ST = { empire: 0, estates: 50, globe: 92, terror: 152, debate: 196, vienna: 240, roman: 290, long: 330 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const T1 = V();
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const home0 = o => { o.traverse(m => { if (m.isMesh) m.userData.home = null; }); o.userData.home = null; return o; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const yrs = y => `${Math.floor(y)}`;
// a step list [[from, kind], …] → intervals [a, b, kind] (b: the next step, or never)
const spans = steps => steps.map(([a, k], i) => [a, i + 1 < steps.length ? steps[i + 1][0] : 1e9, k]).filter(s => s[2]);
// how far a tile holding [a, b] is raised at year y: it rises over a short window from a and sinks from b
const win = (a, b, y, w = 0.2) => smooth(a, a + w, y) * (1 - smooth(b, b + w, y));
// a timeline's pins: each label ends at its pin (right-anchored); a pin stands one step above every earlier pin of its
// row that its label would reach over, so no stem crosses a label. CH: the strip's units per character.
function stack(tl, g, list, { CH = 0.17, STEP = 0.5, pal, text }) {
  const placed = [];
  return list.map(e => {
    const up = e.up, t = text(e), x = tl.X(e.y).x, w = t.length * CH + 0.3;
    const lvl = placed.filter(q => q.up === up && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
    placed.push({ up, x, lvl });
    const o = new THREE.Group(); g.add(o); const hgt = 0.6 + STEP * lvl;
    const stem = part(o, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
    const head = part(o, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal(e), tone: 'hi', name: e.text }); head.userData.home = null;
    o.position.copy(tl.X(e.y)); o.position.z -= 0.1; if (up < 0) o.position.y -= 0.06;
    return { e, o, stem, head, hgt, up, text: t, lvl };
  });
}
const growPins = (pins, yr) => { for (const p of pins) {
  const a = smooth(p.e.y - 0.02, p.e.y + 0.12 * p.k, yr), b = smooth(p.e.y + 0.06 * p.k, p.e.y + 0.2 * p.k, yr);
  p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
  sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
} };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the cover and 5.6: France's Europe, 1789 → 1815, tile by tile; the battles; the march on Moscow ----------
  {
    const X = ST.empire, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 28, name: "Tierra", graticule: 5 });
    const reg = map.tiles.map(t => M.region(t)), ivs = reg.map(r => M.HOLD[r] ? spans(M.HOLD[r]) : []);
    const has = k => t => ivs[t.i].some(s => s[2] === k);
    const emp = map.layer(asm('empire', root, { title: "Francia y sus anexiones", sub: "gobernadas desde París: la República, luego el Imperio" }), { pal: 'red', name: "Francia y tierras anexadas", where: has('emp'), lift: 0.55 });
    const sat = map.layer(asm('satellites', root, { title: "Estados dependientes", sub: "repúblicas hermanas, reinos familiares, la Confederación del Rin" }), { pal: 'blue', name: "Estados dependientes", where: has('sat'), lift: 0.3 });
    const ally = map.layer(asm('allies', root, { title: "Aliados por derrota o por tratado", sub: "Prusia, Austria, Dinamarca-Noruega" }), { pal: 'dark', name: "Estados aliados", where: has('ally'), lift: 0.15 });
    const val = (t, k, y) => { let v = 0; for (const [a, b, kk] of ivs[t.i]) if (kk === k) v = Math.max(v, win(a, b, y, 0.15)); return v; };
    // 5.6: the battles and the march on Moscow
    const bg = asm('battles', root, { title: "Las batallas de Napoleón", sub: "rojo una victoria francesa, azul una derrota" });
    const pins = M.BATTLES.map(b => ({ b, g: map.pin(bg, b.lon, b.lat, { pal: b.win ? 'red' : 'blue', name: `${b.name}, ${Math.floor(b.y)}: ${b.text}`, s: 1.5 }) }));
    const mg = asm('march', root, { title: "La marcha sobre Moscú, 1812", sub: `unos ${M.MARCH.out / 1000},000 hombres de ida, unos ${M.MARCH.home / 1000},000 de regreso (Minard)` });
    const road = fader(map.growRoute(mg, M.MARCH.pts, { pal: 'red', r: 0.07, lift: 0.62, name: "El camino de la Grande Armée a Moscú" }), 'red');
    const host = home0(army(mg, { pal: 'red', name: "La Grande Armée", s: 1.6 }));
    let year = M.EMP.y0, nap = 0;
    const P = (lo, la, y = 0.7) => map.P(lo, la, y);
    const when = (cond, p) => () => cond() ? p : null;
    const OFF = { marengo: [-1.3, 0.2], trafalgar: [1.5, 0.3], austerlitz: [1.6, 0.1], jena: [-1.1, -0.35], friedland: [1.4, -0.3], madrid: [1.2, 0.2], wagram: [1.3, 0.45], borodino: [0.4, 0.55], leipzig: [1.0, 0.3], waterloo: [-1.4, -0.2] };
    labels.push({ ...mark('', () => P(-9, 37, 0.3), 'board'), text: () => yrs(year) },
      mark('France', () => P(1.5, 46.6, 0.8)), mark("Gran Bretaña", () => P(-2, 53.6, 0.4)), mark('Russia', () => P(36, 58.5, 0.4)), mark("Imperio otomano", () => P(33, 39.4, 0.4)),
      mark('Spain', when(() => nap < 0.5, P(-4.2, 39.2, 0.6))), mark("República Bátava", when(() => nap < 0.5 && year > 1795.2 && year < 1806.4, P(5.4, 53.6, 0.6))),
      mark("República Helvética", when(() => nap < 0.5 && year > 1798.4 && year < 1803.1, P(8.2, 46.2, 0.6))),
      mark("Reino de Italia", when(() => nap < 0.5 && year > 1805.4 && year < 1814.3, P(12.6, 45.6, 0.6))), mark("Reino de Nápoles", when(() => nap < 0.5 && year > 1806.3 && year < 1815.4, P(16.2, 40.6, 0.6))),
      mark("Confederación del Rin", when(() => nap < 0.5 && year > 1806.7 && year < 1813.8, P(10.4, 50.6, 0.7))), mark("Ducado de Varsovia", when(() => nap < 0.5 && year > 1807.7 && year < 1813.1, P(19.8, 52.2, 0.6))),
      mark("Prusia", when(() => nap < 0.5 && year > 1807.7 && year < 1813.2, P(15.5, 54.4, 0.4))), mark('Austria', when(() => nap < 0.5 && year > 1810.3 && year < 1813.6, P(17.5, 47.6, 0.4))),
      ...pins.map(({ b }) => { const [dx, dz] = OFF[b.key] || [0, -0.4]; return mark(`${b.name} ${Math.floor(b.y)}`, () => nap > 0.5 && year > b.y + 0.05 ? P(b.lon, b.lat, 0.9).add(V(dx, 0, dz)) : null); }),
      { ...mark('', () => nap > 0.5 && M.marchOn(year) ? road.at(M.marchU(year)).add(V(0, 1.4, -0.4)) : null, 'tick'), text: () => `unos ${Math.round(M.marchMen(year) / 1000)},000 hombres` });
    ups.push((s, lk) => {
      nap = lk.nap || 0; year = M.empYear(s.c);
      emp.set(t => val(t, 'emp', year)); sat.set(t => val(t, 'sat', year)); ally.set(t => val(t, 'ally', year));
      for (const { b, g } of pins) sc(g, nap * smooth(b.y - 0.03, b.y + 0.15, year));
      const on = nap > 0.01 && M.marchOn(year), u = M.marchU(year);
      road.set(on ? Math.max(u, 0.005) : 0); road.fade(nap);
      sc(host, on ? nap * 1.4 * Math.sqrt(M.marchMen(year) / M.MARCH.out) : 0);
      if (host.visible) { const a = road.at(u), back = year > M.MARCH.back[0]; host.position.copy(a).add(V(0, -0.1, 0)); face(host, back ? road.at(Math.min(u + 0.02, 1)) : road.at(Math.max(u - 0.02, 0)), back ? road.at(Math.max(u - 0.02, 0)) : road.at(Math.min(u + 0.02, 1))); }
      map.flush();
    });
  }

  // ---------- 5.1 the society of orders: France's people by estate, the land they owned, their deputies in 1789 ----------
  {
    const X = ST.estates, PX = X - 3.8, HX = X + 3.6;
    part(root, box(16, 0.12, 7.6, 0.03), { pal: 'board', tone: 'faint', name: "Piso", pos: [X, -0.06, 0] });
    // the people: one pawn per half percent of France (200), the clergy first, then the nobles, then everyone else
    const COLS = 20, GAP = 0.3, N = M.EG.peoplePawns, est = M.ESTATES;
    const per = est.map(e => Math.round(e.pop / 100 * N));
    const pcs = est.map((e, i) => crowd(asm(`${e.key}_people`, root, { title: `${e.name}: ${e.who}`, sub: `cerca del ${e.pop}% de la población, cerca del ${e.land}% de la tierra` }), per[i], { pal: e.pal, tone: 'mid', name: `${e.name} (${e.who})`, o: [PX, 0, 0], r: 5 }));
    const spot = k => [PX - (COLS - 1) * GAP / 2 + (k % COLS) * GAP, -1.7 + Math.floor(k / COLS) * GAP];
    // the land: one bar split by who owned it
    const lg = asm('land', root, { title: "Quién poseía la tierra", sub: "estimaciones: el clero cerca de una décima parte, la nobleza cerca de una cuarta parte" });
    const L = 6.2, lbars = []; let x0 = PX - L / 2;
    est.forEach(e => { const w = L * e.land / 100, m = part(lg, box(1, 0.16, 0.5, 0.02), { pal: e.pal, tone: 'mid', name: `Tierras del ${e.who.split(':')[0]} (cerca del ${e.land}%)` }); m.userData.home = null; lbars.push({ m, x: x0 + w / 2, w }); x0 += w; });
    // the hall of the Estates-General: three benches, a pawn per 50 deputies
    part(root, box(6.4, 0.14, 5.0, 0.03), { pal: 'base', tone: 'lo', name: "La sala de los Estados Generales", pos: [HX, 0.07, -0.3] });
    const deps = [], BZ = -1.9;
    est.forEach((e, i) => {
      const g = asm(`${e.key}_deputies`, root, { title: `Diputados del ${e.name}`, sub: `unos ${e.deputies}; un voto por estamento en el voto por orden` });
      const bx = HX - 2.1 + 2.1 * i, n = e.deputies / M.EG.perPawn;
      part(g, box(i === 2 ? 2.0 : 1.7, 0.25, 0.7, 0.02), { pal: 'paper', tone: 'mid', name: `Banca del ${e.name}`, pos: [bx, 0.26, BZ] });
      for (let k = 0; k < n; k++) {
        const p = home0(pawn(g, { pal: e.pal, name: `Diputado del ${e.name}`, s: 1.6 }));
        const seat = V(bx - 0.7 + 0.28 * (k % 6), 0.38, BZ + 0.15 - 0.3 * Math.floor(k / 6));
        // who walks out to the National Assembly: the whole Third Estate and half the clergy (most of its deputies joined on 19 June)
        const goes = i === 2 || (i === 0 && k % 2 === 0), m = deps.filter(d => d.goes).length, dest = V(HX - 1.45 + 0.38 * (m % 8), 0.17, 1.0 + 0.4 * Math.floor(m / 8));
        deps.push({ p, seat, goes, dest, k, i });
      }
    });
    const ag = asm('assembly', root, { title: "La Asamblea Nacional", sub: `17 de junio de 1789: el Tercer Estado se proclama la nación` });
    part(ag, box(3.8, 0.06, 1.0, 0.02), { pal: 'red', tone: 'lo', name: "La Asamblea Nacional", pos: [HX - 0.1, 0.17, 1.2], mat: shadeMat('red', { opacity: 0.3 }) });
    // the ballots: one disc per estate, rising over its bench in the vote by order
    const vg = asm('vote', root, { title: "Voto por orden", sub: "un voto por estamento: los dos privilegiados superan al Tercero" });
    const discs = est.map((e, i) => home0(part(vg, cyl(0.3, 0.08, 28).rotateX(Math.PI / 2), { pal: e.pal, tone: 'hi', name: `El único voto del ${e.name}`, pos: [HX - 2.1 + 2.1 * i, 1.4, BZ] })));
    let c0 = 0;
    const U = M.ESTU, ph = () => frac(c0 / M.RUN);
    labels.push(...est.map((e, i) => mark(`${e.name} ≈ ${e.pop}%`, () => ph() > U.people[0] + 0.04 * i + 0.03 ? i === 2 ? V(PX + 1.4, 0.9, -0.2) : V(PX - 2.2 + 2.6 * i, 1.2, -2.3) : null)),
      mark("el pueblo de Francia", () => V(PX, 2.3, -2.0), 'board'), mark("la sala, 1789", () => V(HX, 2.7, -2.0), 'board'),
      ...est.map((e, i) => mark(`${e.land}%`, () => ph() > U.land[1] ? V(lbars[i].x, 0.5, 2.0) : null, 'tick')),
      mark("tierras poseídas", () => ph() > U.land[0] + 0.03 ? V(PX - L / 2 - 0.9, 0.3, 2.0) : null, 'axis'),
      ...est.map((e, i) => mark("1 voto", () => ph() > U.order[0] + 0.03 && ph() < U.assembly[0] + 0.02 ? V(HX - 2.1 + 2.1 * i, 2.0, BZ) : null, 'tick')),
      mark("Asamblea Nacional", () => ph() > U.assembly[1] - 0.04 && ph() < 0.9 ? V(HX - 0.1, 0.9, 1.9) : null));
    ups.push(s => {
      c0 = s.c; const u = frac(s.c / M.RUN), back = M.estBack(s.c);
      let k = 0;
      pcs.forEach((cr, i) => { cr.begin(); for (let j = 0; j < per[i]; j++, k++) { const [x, z] = spot(k), w = smooth(U.people[0] + 0.15 * k / N, U.people[0] + 0.15 * k / N + 0.03, u) * back; cr.put(x, 0, z, 1.4 * w); } cr.end(); });
      lbars.forEach(b => { const w = smooth(U.land[0], U.land[1], u) * back; b.m.scale.set(Math.max(b.w * w, 1e-3), 1, 1); b.m.position.set(b.x, 0.08, 2.0); b.m.visible = w > 1e-3; });
      for (const d of deps) {
        const sit = smooth(U.seat[0] + 0.006 * d.k + 0.03 * d.i, U.seat[0] + 0.006 * d.k + 0.03 * d.i + 0.05, u) * back;
        const walk = d.goes ? smooth(U.assembly[0] + 0.004 * d.k, U.assembly[0] + 0.004 * d.k + 0.1, u) * back : 0;
        T1.copy(d.seat).lerp(d.dest, walk); d.p.position.copy(T1); d.p.position.y += 0.6 * (1 - sit);
        sc(d.p, sit);
      }
      discs.forEach((m, i) => { const r = smooth(U.order[0] + 0.02 * i, U.order[0] + 0.02 * i + 0.05, u) * (1 - smooth(U.assembly[0], U.assembly[0] + 0.05, u)); sc(m, r); m.position.y = 1.0 + 0.4 * r; m.rotation.y = TAU * 2 * u; });
    });
  }

  // ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815: colonies, trade routes, the battles ----------
  {
    const X = ST.globe, map = hexMap(root, 'world', { at: [X, 0, 0], width: 36, name: "Tierra", graticule: 30, crop: [-170, 190, -50, 75] });
    const own = map.tiles.map(t => M.OVERSEAS.findIndex(o => o.where(t)));
    const ivs = own.map(j => j < 0 ? [] : spans(M.OVERSEAS[j].steps));
    const HOME = { brit: ['United Kingdom', "Irlanda"], fr: ['France'], dutch: ['Netherlands'] };
    const isHome = (t, k) => HOME[k].includes(t.country) && t.lat > 40;
    const PAL = { brit: 'red', fr: 'blue', dutch: 'dark' }, NAME = { brit: "británica", fr: "francesa", dutch: "Holandeses" };
    const lay = Object.fromEntries(Object.keys(PAL).map(k => [k, map.layer(asm(`col_${k}`, root, { title: `El imperio ${NAME[k]}`, sub: k === 'brit' ? "Gran Bretaña y sus colonias" : k === 'fr' ? "Francia y sus colonias" : "la República de los Países Bajos y sus colonias" }),
      { pal: PAL[k], name: `Tierras ${NAME[k]}`, lift: 0.35, where: t => isHome(t, k) || ivs[t.i].some(s => s[2] === k) })]));
    const val = (t, k, y) => { if (isHome(t, k)) return 1; let v = 0; for (const [a, b, kk] of ivs[t.i]) if (kk === k) v = Math.max(v, win(a, b, y, 1.5)); return v; };
    // 5.2: the routes, a ship riding each; the ports
    const routes = M.ROUTES.map(r => {
      const g = asm(`rt_${r.key}`, root, { title: r.short, sub: r.name });
      const m = fader(map.growRoute(g, r.pts, { pal: PAL[r.kind], r: 0.06, lift: 0.1, name: r.name }), PAL[r.kind]);
      const tok = home0(part(g, new THREE.SphereGeometry(0.16, 14, 10), { pal: PAL[r.kind], tone: 'hi', name: `Un barco (${r.short})` }));
      return { r, m, tok };
    });
    const pg = asm('ports', root, { title: "Los puertos del comercio", sub: "Europa, África occidental, las islas azucareras, Asia" });
    const ports = M.PORTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: PAL[p.kind], name: p.name, s: 1.3 }) }));
    // 5.3: the battles
    const wg = asm('rivalpins', root, { title: "Batallas de la rivalidad anglo-francesa", sub: "rojo una victoria británica, azul una francesa (o de un aliado de Francia)" });
    const rpins = M.RIVAL_PINS.map(b => ({ b, g: map.pin(wg, b.lon, b.lat, { pal: PAL[b.win], name: `${b.name}, ${Math.floor(b.y)}: ${b.text}`, s: 1.6 }) }));
    let year = M.GLOBE.y0, trade = 0, rival = 0;
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const POFF = { Liverpool: [-1.4, -0.3], Nantes: [-1.2, 0.3], Amsterdam: [1.5, -0.3], Ouidah: [1.2, 0.3], Jamaica: [-1.2, 0.4], 'Saint-Domingue': [1.9, -0.2], Batavia: [1.2, 0.3], Calcutta: [-1.3, -0.3], Canton: [1.2, -0.2] };
    const ROFF = { plassey: [1.2, -0.3], louisbourg: [1.7, 0.2], quebec: [-1.1, -0.4], pondicherry: [1.6, 0.3], yorktown: [-1.4, 0.2], nile: [1.0, -0.4], trafalgar: [-1.6, 0.3] };
    labels.push({ ...mark('', () => P(-150, -30, 0.2), 'board'), text: () => yrs(year) },
      mark("Nueva Francia", () => year < 1763 && rival + trade < 0.5 ? P(-88, 48) : null), mark("India británica", () => year > 1758 && rival < 0.5 ? P(80, 30) : null),
      mark("Indias Orientales Neerlandesas", () => P(118, -12)), mark("trece colonias", () => year < 1783 ? P(-66, 36) : null), mark("Estados Unidos", () => year > 1784 ? P(-96, 37) : null),
      mark("Luisiana", () => (year < 1762.8 || (year > 1800.8 && year < 1803.3)) ? P(-103, 40) : null), mark("El Cabo", () => P(28, -38)),
      ...ports.map(({ p }) => { const [dx, dz] = POFF[p.name] || [0, -0.4]; return mark(p.name, () => trade > 0.5 ? P(p.lon, p.lat, 0.8).add(V(dx, 0, dz)) : null); }),
      ...rpins.map(({ b }) => { const [dx, dz] = ROFF[b.key] || [0, -0.4]; return mark(`${b.name} ${Math.floor(b.y)}`, () => rival > 0.5 && year > b.y + 0.3 ? P(b.lon, b.lat, 0.9).add(V(dx, 0, dz)) : null); }));
    ups.push((s, lk) => {
      trade = lk.trade || 0; rival = lk.rival || 0; year = M.globeYear(s.c);
      for (const [k, L] of Object.entries(lay)) L.set(t => val(t, k, year));
      routes.forEach(({ m, tok }, j) => {
        if (trade < 0.01) { m.visible = false; sc(tok, 0); return; }
        m.set(1); m.fade(trade);
        const v = frac(s.c / (M.RUN / 3) + j * 0.23), u = smooth(0.04, 0.96, v);
        sc(tok, trade * ends(v, 0.05)); if (tok.visible) tok.position.copy(m.at(u));
      });
      for (const { g } of ports) sc(g, trade);
      for (const { b, g } of rpins) sc(g, rival * smooth(b.y - 0.5, b.y + 1.5, year));
      map.flush();
    });
  }

  // ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine beside it ----------
  {
    const X = ST.terror, W = 22, tl = timeline(root, { at: [X, 0, 0], from: M.TERROR.y0, to: M.TERROR.y1, width: W, step: 1, label: 1 });
    const tg = asm('revstrip', root, { title: "La Revolución, 1789–1799", sub: "azul la fase liberal, rojo la república radical, gris el Directorio" });
    const PH = { lib: 'blue', rad: 'red', dir: 'dark' };
    M.PHASES.forEach(p => tl.span(p.a, p.b, { pal: PH[p.key], name: p.name, row: 0, h: 0.12 }));
    const pins = stack(tl, tg, M.REV, { CH: 0.16, STEP: 0.42, pal: e => PH[M.phaseAt(e.y).key], text: e => e.short }).map(p => ({ ...p, k: 0.25 }));
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "La fecha" }); cur.userData.home = null;
    const TOP = 0.6 + 0.42 * Math.max(...pins.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + 0.42 * Math.max(...pins.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    // the guillotine: two uprights, a crossbeam, the slanted blade, the lunette and the bench
    const GX = X + W / 2 + 2.4, gg = asm('guillotine', root, { title: "La guillotina", sub: "la máquina de la muerte igualitaria de la Revolución, desde abril de 1792" });
    part(gg, box(1.6, 0.12, 1.2, 0.02), { pal: 'base', tone: 'mid', name: "Cadalso", pos: [GX, 0.06, 0] });
    for (const dx of [-0.32, 0.32]) part(gg, box(0.12, 3.4, 0.14, 0.02), { pal: 'paper', tone: 'mid', name: "Montante", pos: [GX + dx, 1.82, 0] });
    part(gg, box(0.9, 0.14, 0.2, 0.02), { pal: 'paper', tone: 'mid', name: "Travesaño", pos: [GX, 3.55, 0], ex: [0, 0.4, 0] });
    part(gg, box(0.6, 0.18, 0.16, 0.02), { pal: 'dark', tone: 'mid', name: "Lunette", pos: [GX, 0.75, 0] });
    part(gg, box(0.3, 0.12, 1.4, 0.02), { pal: 'paper', tone: 'mid', name: "Mesa", pos: [GX, 0.55, 0.75], ex: [0, 0, 0.5] });
    const sh = new THREE.Shape([new THREE.Vector2(-0.26, 0), new THREE.Vector2(0.26, 0.2), new THREE.Vector2(0.26, 0.5), new THREE.Vector2(-0.26, 0.5)]);
    const blade = part(gg, new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }).translate(0, 0, -0.02), { pal: 'dark', tone: 'hi', name: "Aspa" }); blade.userData.home = null;
    let yr = M.TERROR.y0;
    const mon = y => `${["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.05 ? p.o.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => mon(yr) }, mark('guillotine', () => V(GX, -0.4, 1.0)));
    ups.push(s => {
      yr = M.terrorYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      growPins(pins, yr);
      blade.position.set(GX, 2.9 - 2.0 * M.bladeDown(yr), 0);
    });
  }

  // ---------- 5.5 the debate in print: the Revolution's friends (red) and critics (blue); the tricolour; Haiti's flag ----------
  {
    const X = ST.debate, BASE = 0.12;
    part(root, box(9.6, 0.12, 4.4, 0.03), { pal: 'board', tone: 'faint', name: "Pupitre", pos: [X, 0.06, 0] });
    const books = M.DEBATE.map(b => {
      const g = asm(b.key, root, { title: `${b.who}, ${b.title}`, sub: `${Math.floor(b.y)}: ${b.idea}` });
      const o = new THREE.Group(); g.add(o); home0(o);
      const n = M.DEBATE.filter(q => q.side === b.side && q.y < b.y).length, w = 1.5 - 0.1 * ((n * 3) % 4), h = 0.26;
      part(o, box(w, h, 1.1, 0.03), { pal: b.side ? 'red' : 'blue', tone: 'mid', name: `${b.title} (${b.who}, ${Math.floor(b.y)})` });
      part(o, box(w + 0.02, h * 0.7, 1.0, 0.01), { pal: 'paper', tone: 'lo', name: `${b.title} (${b.who}, ${Math.floor(b.y)})`, pos: [0.04, 0, 0.06] });
      const x = X + (b.side ? -2.6 : 2.6), y = BASE + h / 2 + n * (h + 0.02);
      return { b, o, x, y, n, rot: 0.12 * ((n % 3) - 1) };
    });
    // the tricolour in the middle, waving; Haiti's blue and red flag rising behind it in 1803
    const flag = (g, cols, at, name) => {
      const pole = part(g, cyl(0.04, 3.2, 10), { pal: 'dark', tone: 'mid', name: `${name}: poste`, pos: [at[0], 1.6 + BASE, at[2]] });
      const cloth = new THREE.Group(); cloth.position.set(at[0] + 0.02, 2.9 + BASE, at[2]); g.add(cloth); home0(cloth);
      const bw = 1.5 / cols.length, bands = cols.map((c, i) => { const m = part(cloth, box(bw, 0.95, 0.04, 0.005), { pal: c, tone: 'mid', name }); m.position.x = bw * (i + 0.5); return m; });
      return { pole, cloth, bands, bw };
    };
    const fg = asm('tricolour', root, { title: "La tricolor", sub: "azul, blanca y roja: la bandera de la Revolución" });
    const tri = flag(fg, ['blue', 'paper', 'red'], [X - 0.8, 0, -0.4], "La tricolor");
    const hg = asm('haiti', root, { title: "La bandera de Haití, 1803", sub: "según la tradición, la tricolor con el blanco arrancado" });
    const hai = flag(hg, ['blue', 'red'], [X - 0.2, 0, -1.6], "La bandera de Haití");
    let year = M.DEB.y0;
    labels.push({ ...mark('', () => V(X - 4.3, 3.4, -1.8), 'board'), text: () => yrs(year) },
      mark("sus partidarios", () => V(X - 2.6, 0.5, 1.9), 'axis'), mark("sus críticos", () => V(X + 2.6, 0.5, 1.9), 'axis'),
      ...books.map(q => mark(`${q.b.who.split(' ').pop()} ${Math.floor(q.b.y)}`, () => year >= q.b.y + 0.3 ? V(q.x + (q.b.side ? -1.5 : 1.5), q.y + 0.1, 0.4) : null)),
      mark("Haití, 1803", () => year > M.HAITI.flag + 0.3 ? V(X + 1.3, 3.6, -1.6) : null));
    ups.push(s => {
      year = M.debYear(s.c);
      for (const q of books) { const k = smooth(q.b.y, q.b.y + 0.8, year); sc(q.o, k > 0.001 ? 1 : 0); q.o.position.set(q.x, q.y + 1.6 * (1 - k), 0); q.o.rotation.y = q.rot * k; }
      // the cloth ripples band by band: a wave of period RUN/6
      const wave = (f, ph) => f.bands.forEach((m, i) => { m.position.z = 0.08 * Math.sin(TAU * 6 * s.c / M.RUN - 1.4 * i + ph) * (i + 1) / f.bands.length; m.rotation.y = -0.15 * Math.cos(TAU * 6 * s.c / M.RUN - 1.4 * i + ph); });
      wave(tri, 0); wave(hai, 1);
      const h = smooth(M.HAITI.flag, M.HAITI.flag + 0.6, year);
      sc(hai.cloth, h); hai.pole.visible = h > 0.01; hai.pole.scale.y = Math.max(h, 1e-3); hai.pole.position.y = 1.6 * h + BASE;
      hai.cloth.position.y = 2.9 * h + BASE;
    });
  }

  // ---------- 5.7 the Congress of Vienna: the 1815 map, gain by gain; Britain's bases; the old dynasties restored ----------
  {
    const X = ST.vienna, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 28, name: "Tierra", graticule: 5 });
    const fr = map.layer(asm('france1815', root, { title: "Francia, 1815", sub: "reducida a sus fronteras de 1790" }), { pal: 'blue', name: 'France', where: t => M.region(t) === 'france', lift: 0.3 });
    const gid = map.tiles.map(t => M.GAINS.findIndex(g => g.where(t)));
    const gl = M.GAINS.map((g, j) => map.layer(asm(`g_${g.key}`, root, { title: `Ganancias de ${g.who}`, sub: g.what }), { pal: 'red', name: `${g.who}: ${g.what}`, where: t => gid[t.i] === j, lift: 0.55 }));
    const pw = map.layer(asm('powers', root, { title: "Las grandes potencias", sub: "Gran Bretaña, Rusia, Austria, Prusia" }), { pal: 'dark', name: "Las grandes potencias", where: t => gid[t.i] < 0 && !!M.powerOf(t), lift: 0.15 });
    const bg = asm('bases', root, { title: "Las ganancias de Gran Bretaña", sub: "bases en el mar, no tierras en Europa" });
    const bases = M.BRIT_BASES.map(b => map.pin(bg, b.lon, b.lat, { pal: 'red', name: `${b.name} (británico)`, s: 1.5 }));
    const rg = asm('restored', root, { title: "Legitimidad", sub: "las viejas dinastías de vuelta en sus tronos" });
    const rest = M.RESTORED.map(r => map.pin(rg, r.lon, r.lat, { pal: 'ink', name: `${r.name}: ${r.who}`, s: 1.5 }));
    let c0 = 0;
    const P = (lo, la, y = 0.8) => map.P(lo, la, y), u0 = () => frac(c0 / M.RUN);
    const SPOT = { russia: [21.5, 52.4], prussia: [7.6, 51.6], austria: [11.8, 45.8], netherlands: [4.5, 50.4], sardinia: [7.5, 44.0], sweden: [10, 61.5] };
    labels.push(mark("Francia, fronteras de 1790", () => P(1.6, 46.6, 0.5)), mark("Viena", () => P(16.37, 48.5, 0.3)),
      ...M.GAINS.map(g => mark(`to ${g.who}`, () => u0() > g.at + 0.05 && u0() < 0.9 ? P(...SPOT[g.key]) : null)),
      ...M.BRIT_BASES.map(b => mark(b.name, () => u0() > M.BRIT_AT + 0.05 && u0() < 0.9 ? P(b.lon, b.lat, 0.6).add(V(1.4, 0, 0.1)) : null)),
      ...M.RESTORED.map(r => mark(r.who.split(' (')[0], () => u0() > M.REST_AT + 0.05 && u0() < 0.9 ? P(r.lon, r.lat, 0.9).add(V(r.name === 'Rome' ? -1.4 : 1.4, 0, r.name === 'Naples' ? 0.4 : -0.2)) : null)));
    ups.push(s => {
      c0 = s.c;
      fr.all(1); pw.all(1);
      gl.forEach((L, j) => L.all(M.vienU(s.c, M.GAINS[j].at)));
      bases.forEach(b => sc(b, M.vienU(s.c, M.BRIT_AT)));
      rest.forEach((r, i) => sc(r, M.vienU(s.c, M.REST_AT + 0.02 * i)));
      map.flush();
    });
  }

  // ---------- 5.8 reason and feeling: the formal garden, the sublime mountains, a wanderer, a ruin, a field preacher ----------
  {
    const X = ST.roman, GX = X - 4.2;
    part(root, box(15, 0.12, 7.4, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.06, 0] });
    // the garden of reason: clipped cones on a grid, straight paths
    const gg = asm('garden', root, { title: "El jardín formal", sub: "el orden de la Ilustración: la geometría impuesta a la naturaleza" });
    part(gg, box(5.2, 0.08, 5.2, 0.02), { pal: 'base', tone: 'lo', name: "Parterre", pos: [GX, 0.04, 0] });
    for (const [w, d] of [[5.2, 0.3], [0.3, 5.2]]) part(gg, box(w, 0.1, d, 0.01), { pal: 'paper', tone: 'lo', name: "Camino recto", pos: [GX, 0.06, 0] });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = GX - 1.95 + 1.3 * i + (i > 1 ? 0 : 0), z = -1.95 + 1.3 * j; part(gg, new THREE.ConeGeometry(0.28, 0.9, 20).translate(0, 0.45, 0), { pal: 'blue', tone: 'mid', name: "Árbol podado", pos: [x, 0.08, z] }); }
    // the sublime: crags, the wanderer on the highest, fog drifting through
    const mg = asm('peaks', root, { title: "Lo sublime", sub: "naturaleza salvaje, asombro y terror: el paisaje romántico" });
    const CR = [[X + 2.0, -1.4, 2.6, 1.3], [X + 3.6, -1.9, 3.6, 1.5], [X + 5.2, -1.2, 2.2, 1.2], [X + 4.4, 0.4, 1.6, 1.0], [X + 2.8, 0.2, 1.2, 0.8]];
    CR.forEach(([x, z, h, r], i) => part(mg, new THREE.ConeGeometry(r, h, 5).translate(0, h / 2, 0), { pal: 'paper', tone: 'mid', name: "Risco", pos: [x, 0, z], rot: [0, 0.7 * i, 0] }));
    const wg = asm('wanderer', root, { title: "El caminante", sub: "el yo solitario ante la naturaleza: el sentimiento por encima de la razón" });
    const wand = pawn(wg, { pal: 'red', name: "El caminante", s: 2.2, tone: 'hi' }); wand.position.set(X + 3.6, 3.45, -1.9);
    const og = asm('fog', root, { title: "El mar de nubes", sub: "misterio, lo incognoscible: lo que la razón no puede trazar en un mapa" });
    const fogs = Array.from({ length: 4 }, (_, k) => home0(part(og, box(2.6, 0.08, 1.4, 0.04), { pal: 'paper', tone: 'faint', name: "Niebla", mat: shadeMat('paper', { opacity: 0.4 }) })));
    // the ruin: a Gothic arch, the past the Romantics loved
    const rg = asm('ruin', root, { title: "La ruina gótica", sub: "la Edad Media, el pasado de la nación, la decadencia y el tiempo" });
    for (const dx of [-0.55, 0.55]) part(rg, box(0.22, 1.6, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Arco gótico", pos: [X + 1.2 + dx, 0.8, 2.1] });
    const arch = new THREE.Shape(); arch.moveTo(-0.66, 0); arch.quadraticCurveTo(-0.6, 0.8, 0, 1.1); arch.quadraticCurveTo(0.6, 0.8, 0.66, 0); arch.lineTo(0.44, 0); arch.quadraticCurveTo(0.4, 0.6, 0, 0.82); arch.quadraticCurveTo(-0.4, 0.6, -0.44, 0); arch.lineTo(-0.66, 0);
    part(rg, new THREE.ExtrudeGeometry(arch, { depth: 0.3, bevelEnabled: false }).translate(0, 1.6, -0.15), { pal: 'paper', tone: 'mid', name: "Arco gótico", pos: [X + 1.2, 0, 2.1], ex: [0, 0.4, 0] });
    part(rg, box(0.4, 0.25, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "Piedra caída", pos: [X + 2.1, 0.12, 2.5], rot: [0, 0.5, 0.2] });
    // the revival: a preacher in the open air, a crowd round him (Wesley's field preaching)
    const pg = asm('revival', root, { title: "Despertar religioso", sub: "Metodismo: John Wesley predicando en el campo desde 1739" });
    const PX = X + 4.6, PZ = 2.1;
    part(pg, cyl(0.5, 0.3, 24), { pal: 'base', tone: 'mid', name: "Montículo", pos: [PX, 0.15, PZ] });
    const preacher = home0(pawn(pg, { pal: 'dark', name: "El predicador (Wesley)", s: 2 })); preacher.position.set(PX, 0.3, PZ);
    const NF = 14, folk = crowd(pg, NF, { pal: 'red', tone: 'mid', name: "Los oyentes", o: [PX, 0, PZ], r: 3 });
    const fspot = Array.from({ length: NF }, (_, k) => { const a = Math.PI * (0.15 + 0.7 * k / (NF - 1)), r = 1.1 + 0.35 * (k % 2); return [PX - r * Math.cos(a) * 1.2, PZ + 0.1 + r * Math.sin(a) * 0.8 - 0.5]; });
    labels.push(mark('reason', () => V(GX, 1.6, -2.7), 'board'), mark('feeling', () => V(X + 3.6, 4.6, -2.4), 'board'),
      mark("jardín formal", () => V(GX, 0.5, 3.0)), mark("el caminante", () => V(X + 4.9, 3.9, -1.9)), mark('ruin', () => V(X + 1.2, 3.1, 2.1)), mark("predicación al aire libre", () => V(PX + 0.4, 1.4, PZ + 1.2)));
    ups.push(s => {
      fogs.forEach((m, k) => { const v = frac(s.c / M.ROMAN.fog + k / 4); m.position.set(X + 1.0 + 5.2 * v, 1.2 + 0.5 * (k % 2) + 0.15 * Math.sin(TAU * v), -1.4 + 0.5 * (k % 3) - 0.4); sc(m, ends(v, 0.2)); });
      folk.begin();
      fspot.forEach(([x, z], k) => folk.put(x, 0, z, 1.5 * (1 + 0.04 * Math.sin(TAU * s.c / M.ROMAN.sway + k))));
      folk.end();
      preacher.rotation.z = 0.06 * Math.sin(TAU * s.c / M.ROMAN.sway);
      wand.rotation.y = 0.4 * Math.sin(TAU * s.c / M.RUN);
    });
  }

  // ---------- 5.9 the period on one strip, 1648–1815: wars and revolutions above, treaties and settlements below ----------
  {
    const X = ST.long, tl = timeline(root, { at: [X, 0, 0], from: M.LONG.from, to: M.LONG.to, width: 24, step: 10, label: 20 });
    const tg = asm('longstrip', root, { title: "Crisis y reacción, 1648–1815", sub: "rojo guerras y revoluciones, azul tratados y acuerdos" });
    const PK = { war: 'red', order: 'blue' };
    M.LONG_SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: PK[sp.kind], name: sp.name, row: i % 2 ? 1 : -1, h: 0.08 }));
    const pins = stack(tl, tg, M.LONG_EVENTS.map(e => ({ ...e, up: e.kind === 'war' ? 1 : -1 })), { pal: e => PK[e.kind], text: e => `${e.y} ${e.short}` }).map(p => ({ ...p, k: 6 }));
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    const TOP = 0.6 + 0.5 * Math.max(...pins.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + 0.5 * Math.max(...pins.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    let yr = M.LONG.from;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.o.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => yrs(yr) });
    ups.push(s => {
      yr = M.longYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      growPins(pins, yr);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
