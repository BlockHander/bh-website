// The figure for Networks of exchange: one scene per idea along +x, the camera flying between them page by page.
// Colour code. Afro-Eurasia (cover): red the Silk Roads, blue the Indian Ocean, dark the trans-Saharan routes; on 2.1 a
// caravan's red loads go west (silk, porcelain), its blue loads east (horses, silver). 2.2: red Mongol rule spreading
// (after 1260 the four khanates stand at four heights), blue the states that held the Mongols off. 2.3: red the merchant
// ships and their lanes, blue Zheng He's fleet, dark the states that grew with the trade, ink the monsoon winds. 2.4: red
// Mali and its gold, blue salt going south, dark the caravan routes. 2.5: red Ibn Battuta, blue Marco Polo, dark Margery
// Kempe. 2.6: red the Black Death spreading, blue crops spreading. 2.7: red the Mongols and the Silk Roads, blue the
// Indian Ocean, dark the Sahara, ink travel, plague and ideas. Every loop closes on its scene's run (model.js).
// ponytail: camels, caravanserais and salt slabs are built here; move them to history/maps.js if other chapters want them.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { hexMap, ship, pawn, army, timeline, inPoly } from '../maps-world.js';
import { MAPS } from '../geo-world.js';
import * as M from './model.js';

export const ST = { net: 0, mon: 50, ind: 100, sah: 145, time: 190 };
const MAPDEF = {
  net: { key: 'afroeurasia', at: [ST.net, 0, 0], width: 30 },
  mon: { key: 'afroeurasia', at: [ST.mon, 0, 0], width: 30, crop: [-20, 150, -18, 62] },
  ind: { key: 'indian', at: [ST.ind, 0, 0], width: 26, crop: [27, 125, -26, 34] },
  sah: { key: 'africa', at: [ST.sah, 0, 0], width: 22, crop: [-20, 45, 4, 38] },
};
// the world point over (lon, lat) on a scene's map, for the pages' cameras (the same projection as hexMap's)
export const camAt = (s, lon, lat, y = 0) => {
  const d = MAPDEF[s], m = MAPS[d.key], cosR = Math.cos(m.ref * Math.PI / 180), k = d.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [+(d.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k).toFixed(2), y, +(d.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k).toFixed(2)];
};
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = a > 0.01; }; return m; };
// point a solid that faces +x along the direction a → b on the map plane
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
// put a solid on a route at u, facing the way it travels (dir +1 along the route, −1 back)
const ride = (o, r, u, dir = 1) => { const a = r.at(u), b = r.at(u + 0.004 * dir); o.position.copy(a); if (a.distanceToSquared(b) > 1e-8) face(o, a, b); };

// ---------- small solids ----------
// a camel, facing +x: body, legs, neck and head, one or two humps, a load slung on each side
function camel(parent, { load = 'red', name = "Camelo", loadName = "Carga", humps = 2, s = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (geo, pos, rot, pal = 'paper', nm = name) => part(g, geo, { pal, tone: 'mid', name: nm, pos, rot });
  P(box(0.42, 0.14, 0.14, 0.05), [0, 0.32, 0]);
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) P(cyl(0.02, 0.26, 6), [x * 0.15, 0.13, z * 0.045]);
  P(box(0.07, 0.24, 0.07, 0.02), [0.24, 0.42, 0], [0, 0, -0.55]);
  P(box(0.14, 0.07, 0.07, 0.02), [0.33, 0.53, 0]);
  (humps === 2 ? [-0.09, 0.08] : [-0.01]).forEach(x => P(new THREE.SphereGeometry(0.075, 14, 8, 0, TAU, 0, Math.PI / 2), [x, 0.38, 0]));
  for (const z of [-0.095, 0.095]) P(box(0.15, 0.11, 0.05, 0.015), [-0.02, 0.31, z], null, load, loadName);
  g.scale.setScalar(s); g.userData.s = s;
  return g;
}
// a caravanserai: a walled courtyard with a gate, an inn for caravans
function serai(parent, { s = 1, name = "Caravançarai" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (const [x, z, w, d] of [[0, -0.2, 0.44, 0.06], [-0.2, 0, 0.06, 0.44], [0.2, 0, 0.06, 0.44], [-0.13, 0.2, 0.18, 0.06], [0.13, 0.2, 0.18, 0.06]])
    part(g, box(w, 0.14, d, 0.01), { pal: 'paper', tone: 'mid', name, pos: [x, 0.07, z] });
  part(g, box(0.3, 0.02, 0.3, 0.005), { pal: 'base', tone: 'lo', name, pos: [0, 0.01, 0] });
  g.scale.setScalar(s); g.userData.s = s;
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, opts = {}) => hexMap(root, MAPDEF[s].key, { at: MAPDEF[s].at, width: MAPDEF[s].width, crop: MAPDEF[s].crop, graticule: 10, name: "Terra", ...opts });

  // ---------- Afro-Eurasia: the cover (the three networks), 2.1 (the Silk Roads), 2.5 (the travellers) ----------
  {
    const map = mapOf('net'), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const NETPAL = { silk: 'red', ocean: 'blue', sahara: 'dark' };
    const SUB = { silk: "caravanas através da Ásia Central, da China ao Mediterrâneo", ocean: "navios movidos pelas monções, da África Oriental à China", sahara: "caravanas de camelos entre o norte e o oeste da África" };
    const nets = Object.entries(M.NETS).map(([key, n]) => {
      const g = asm(key, root, { title: n.name[0].toUpperCase() + n.name.slice(1), sub: SUB[key] });
      const routes = n.routes.map((pts, i) => {
        const sea = key === 'ocean' || (key === 'silk' && i === 3);
        const r = fader(map.route(g, pts, { pal: NETPAL[key], tone: 'mid', r: 0.05, lift: 0.03, name: `Rota de ${n.name}` }), NETPAL[key]);
        // two parties a route, one out and one back: a ship at sea, a file of camels on land
        const movers = [0, 1].map(j => sea
          ? { o: [ship(g, { s: 0.7, masts: key === 'ocean' && i >= 4 ? 3 : 1, sail: NETPAL[key] === 'dark' ? 'paper' : NETPAL[key], name: key === 'ocean' ? "Dhow ou junco" : "Galera" })], j }
          : { o: [0, 1].map(() => camel(g, { s: 1.5, humps: key === 'silk' ? 2 : 1, load: key === 'sahara' ? (j ? 'blue' : 'red') : (j ? 'blue' : 'red'), name: key === 'silk' ? "Camelo-bactriano" : "Dromedário",
              loadName: key === 'sahara' ? (j ? "Sal, rumo ao sul" : "Ouro, rumo ao norte") : (j ? "Arreios de cavalo, prata, vidro: rumo ao leste" : "Seda e porcelana: rumo ao oeste") })), j });
        return { r, movers, len: r.curve.getLength(), i };
      });
      return { key, g, routes };
    });
    const silk = nets[0];
    // 2.1: caravanserais along the main road, and the trading cities
    const sg = asm('serai', root, { title: "Caravançarais", sub: `hospedarias para caravanas, a cerca de um dia de viagem (${M.SERAI.km} km) uma da outra` });
    const serais = M.SERAI.every.map(u => { const o = serai(sg, { s: 1.3 }); o.position.copy(silk.routes[0].r.at(u)); o.position.y -= 0.03; return o; });
    const cg = asm('cities', root, { title: "Cidades comerciais", sub: "oásis e capitais por onde passavam as Rotas da Seda" });
    const cities = M.CITIES.map(c => ({ c, g: map.pin(cg, ...M.PL[c.key], { pal: 'ink', name: `${c.name}: ${c.what}`, s: 1.1 }) }));
    // 2.5: the travellers, each a route growing in turn with the traveller riding its tip
    const trav = M.TRAV.map(t => {
      const g = asm(t.key, root, { title: `${t.who}, ${t.years}`, sub: `desde ${t.from}; ${t.book}` });
      const r = fader(map.growRoute(g, t.pts, { pal: t.pal, tone: 'mid', r: 0.075, lift: 0.1, name: `rota de ${t.who}`, n: 240 }), t.pal);
      const who = pawn(g, { pal: t.pal, name: t.who, s: 2.4 });
      return { t, r, who };
    });
    let silkL = 0, travL = 0, c0 = 0;
    const CITY_OFF = { kaifeng: [0.9, -0.2], hangzhou: [1.2, 0.2], changan: [-0.6, 0.6], baghdad: [-0.2, 0.6], tabriz: [0, -0.55], caffa: [0, -0.55], bukhara: [-0.9, -0.3], samarkand: [0.5, 0.55] };
    labels.push(
      mark("Rotas da Seda", () => silkL < 0.5 && travL < 0.5 ? P(84, 47) : null), mark("Índico", () => silkL < 0.5 && travL < 0.5 ? P(75, -12) : null),
      mark("Saara", () => silkL < 0.5 && travL < 0.5 ? P(4, 23.5) : null),
      ...cities.map(({ c }) => { const [dx, dz] = CITY_OFF[c.key] || [0, -0.5]; return mark(c.name, () => silkL > 0.5 ? P(...M.PL[c.key], 0.7).add(V(dx, 0, dz)) : null); }),
      mark(`← ${M.SILK_GOODS.west.join(', ')}`, () => silkL > 0.5 ? P(96, 47.5) : null, 'axis'), mark(`${M.SILK_GOODS.east.slice(0, 3).join(', ')} →`, () => silkL > 0.5 ? P(58, 27.5) : null, 'axis'),
      ...trav.map(({ t, r }, i) => ({ ...mark('', () => { const u = M.travU(c0, i); return travL > 0.5 && u > 0.01 && M.travWipe(c0) < 0.05 ? r.at(u).clone().add(V(0, 0.95, 0)) : null; }), text: () => `${t.who.split(' ').pop()}, ${M.stopAt(t, M.travU(c0, i))[2]}` })));
    ups.push((s, lk) => {
      silkL = lk.silk || 0; travL = lk.trav || 0; c0 = s.c;
      const net = 1 - travL;
      for (const n of nets) {
        const vis = n.key === 'silk' ? net : net * (1 - silkL);
        for (const { r, movers, len, i } of n.routes) {
          r.fade(vis * (n.key === 'silk' ? 1 - 0.4 * silkL : 1));
          for (const { o, j } of movers) {
            const u0 = M.tripU(s.c, 0.5 * j + 0.13 * i), u = j ? 1 - u0 : u0, a = vis * ends(u0, 0.07);
            o.forEach((m, k) => { const uk = u - (j ? -1 : 1) * k * 0.62 * (m.userData.s || 1) / len; sc(m, a * (m.userData.s || 1)); if (m.visible) ride(m, r, uk, j ? -1 : 1); });
          }
        }
      }
      serais.forEach((o, k) => sc(o, 1.3 * smooth(0.1 + 0.08 * k, 0.4 + 0.08 * k, silkL)));
      for (const { g } of cities) sc(g, silkL);
      const wipe = M.travWipe(s.c);
      trav.forEach(({ r, who }, i) => {
        const u = M.travU(s.c, i);
        if (travL < 0.01) { r.visible = false; sc(who, 0); return; }
        r.set(u, Math.min(wipe, u)); r.fade(travL * (M.travNow(s.c).t === M.TRAV[i] ? 1 : 0.3));
        sc(who, travL * smooth(0, 0.01, u) * (1 - wipe)); if (who.visible) who.position.copy(r.at(u));
      });
    });
  }

  // ---------- Afro-Eurasia again: 2.2 (the Mongol conquests, then the khanates) and 2.6 (the Black Death, crops) ----------
  {
    const map = mapOf('mon'), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    // each tile's date of conquest and its khanate: the first region that holds it, spread from its seed
    const spreadDates = (rows, pick) => {
      const date = new Float32Array(map.tiles.length).fill(Infinity), who = new Int8Array(map.tiles.length).fill(-1);
      rows.forEach((r, ri) => {
        const mine = map.tiles.filter(t => who[t.i] < 0 && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
        for (const t of mine) { who[t.i] = pick(r, ri); date[t.i] = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far; }
      });
      return { date, who };
    };
    const KH = M.KHANATES.map(k => k.key), mon = spreadDates(M.MONGOL, r => KH.indexOf(r.kh)), pl = spreadDates(M.SPREAD, (r, i) => i);
    const ml = map.layer(asm('mongols', root, { title: "O Império Mongol", sub: "conquistas a partir de 1206; quatro canatos depois de 1260" }), { pal: 'red', name: "Domínio mongol", where: t => mon.date[t.i] < Infinity });
    const rs = map.layer(asm('resist', root, { title: "Estados que detiveram os mongóis", sub: "Egito mameluco, Sultanato de Délhi, Japão, Đại Việt" }), { pal: 'blue', name: "Estados que resistiram", where: t => M.RESIST.some(r => r.where(t)) });
    const rsY = new Float32Array(map.tiles.length).fill(Infinity);
    for (const t of map.tiles) for (const r of M.RESIST) if (r.where(t)) rsY[t.i] = r.y;
    const ag = asm('armies', root, { title: "Os exércitos mongóis", sub: "arqueiros a cavalo, uma campanha após a outra" });
    const armies = M.MONGOL.slice(1).map(r => { const a = army(ag, { pal: 'red', s: 1.8, name: `Campanha: ${r.name}, ${r.d0}–${r.d1}` }); a.position.copy(map.P(...r.seed, 0.12)); return { r, a }; });
    const pg = asm('mplaces', root, { title: "Pontos de virada", sub: "conquistas em vermelho, derrotas mongóis em azul" });
    const places = M.MPLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: p.pal, name: `${p.name}: ${p.text}`, s: 1.2 }) }));
    // 2.6: the plague, tile by tile, and three crops on the move
    const plg = map.layer(asm('plague', root, { title: "A Peste Negra", sub: `da Ásia Central, 1338, até a Rus’, 1353` }), { pal: 'red', name: "Peste", where: t => pl.date[t.i] < Infinity });
    const crops = M.CROPS.map(cr => {
      const g = asm(cr.key, root, { title: cr.name[0].toUpperCase() + cr.name.slice(1), sub: cr.what });
      const r = fader(map.growRoute(g, cr.pts, { pal: 'blue', r: 0.06, lift: 0.1, name: `${cr.name}: como se espalhou` }), 'blue');
      const seed = part(g, new THREE.SphereGeometry(0.16, 18, 12), { pal: 'blue', tone: 'hi', name: cr.name }); seed.userData.home = null;
      return { cr, r, seed };
    });
    let year = M.MON.y0, pyear = M.PLAGUE.y0, pL = 0, c0 = 0;
    const KH_AT = { yuan: [104, 32.5], chagatai: [79, 46.5], ilkhanate: [56, 33], horde: [58, 52] };
    const PL_OFF = { 'ain-jalut': [-1.7, 0.6], 'baghdad': [0.5, 0.75], 'zhongdu': [0.2, -0.5], 'hangzhou': [-1.7, 0.3], 'hakata-bay': [1.4, -0.3], 'kyiv': [-0.6, -0.4] };
    labels.push(
      { ...mark('', () => pL < 0.5 ? P(122, 6, 0.2) : null, 'board'), text: () => `${Math.round(year)}` }, { ...mark('', () => pL > 0.5 ? P(-12, 56, 0.2) : null, 'board'), text: () => `${Math.round(pyear)}` },
      ...places.map(({ p }) => { const [dx, dz] = PL_OFF[p.key] || [0, -0.45]; return mark(`${p.name} ${p.y}`, () => pL < 0.5 && year >= p.y + 0.5 ? P(p.lon, p.lat, 0.75).add(V(dx, 0, dz)) : null); }),
      ...M.KHANATES.map(k => mark(k.name, () => pL < 0.5 && year > M.MON.split + 3 ? P(...KH_AT[k.key], 0.6) : null)),
      ...M.RESIST.map(r => mark(r.name.replace(/^the /, ''), () => pL < 0.5 && year >= r.y + 1 ? P(...({ mamluk: [30, 25], delhi: [77, 25], japan: [141, 41], viet: [105.5, 20] })[r.key], 0.5) : null)),
      ...M.SPREAD.filter((_, i) => ![7, 8, 9, 11].includes(i)).map(r => mark(`${Math.floor(r.d0)}`, () => pL > 0.5 && pyear >= r.d0 + 0.2 ? P(...r.seed, 0.6) : null)),   // not every date: neighbours' would overlap
      ...crops.map(({ cr, r }, i) => mark(cr.name, () => pL > 0.5 && M.cropU(c0, i) > 0.97 && M.cropWipe(c0) < 0.05 ? r.at(1).clone().add(V(0, 0.4, 0.45)) : null)));
    ups.push((s, lk) => {
      pL = lk.plague || 0; c0 = s.c; year = M.monYear(s.c); pyear = M.plagueYear(s.c);
      const show = 1 - pL, split = smooth(M.MON.split, M.MON.split + 5, year);
      ml.set(t => show * smooth(mon.date[t.i], mon.date[t.i] + 2, year) * (1 + 0.8 * split * mon.who[t.i]));
      rs.set(t => show * 0.6 * smooth(rsY[t.i], rsY[t.i] + 2, year));
      for (const { r, a } of armies) sc(a, show * smooth(r.d0 - 1.5, r.d0, year) * (1 - smooth(r.d1 + 0.5, r.d1 + 2.5, year)));
      for (const { p, g } of places) sc(g, show * smooth(p.y - 0.5, p.y + 1.5, year));
      plg.set(t => pL * smooth(pl.date[t.i], pl.date[t.i] + 0.5, pyear));
      const wipe = M.cropWipe(s.c);
      crops.forEach(({ r, seed }, i) => {
        const u = M.cropU(s.c, i);
        if (pL < 0.01) { r.visible = false; sc(seed, 0); return; }
        r.set(u, Math.min(wipe, u)); r.fade(pL);
        sc(seed, pL * smooth(0, 0.02, u) * (1 - wipe)); if (seed.visible) seed.position.copy(r.at(u));
      });
      map.flush();
    });
  }

  // ---------- 2.3 the Indian Ocean: the monsoons turning, ships out and back with them, Zheng He's fleet ----------
  {
    const map = mapOf('ind'), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const dk = (key, title, sub, where) => map.layer(asm(key, root, { title, sub }), { pal: 'dark', name: title, where }).all(0.6);
    dk('swahili', "Cidades-Estado suaílis", "Kilwa, Mombaça, Malindi, Mogadíscio: bantus e árabes, muçulmanas, comerciantes", t => t.lat < 3 && M.SWAHILI_COAST.some(p => map.deg(t, ...p) < 1.3));
    dk('gujarat', "Guzerate", `tecidos de algodão; um sultanato independente desde ${M.STATES.gujarat}`, t => t.country === 'India' && t.lat > 20 && t.lat < 24.7 && t.lon < 74.3);
    dk('malacca', "O Sultanato de Malaca", `fundado por volta de ${M.STATES.malacca}; taxava os navios que passavam pelo estreito`, t => t.country === 'Malaysia' && t.lon < 104.5 && t.lat < 7);
    map.flush();
    const lg = asm('lanes', root, { title: "Navios mercantes", sub: "dhows e juncos, navegando com a monção e voltando com a seguinte" });
    const lanes = M.LANES.map((l, i) => {
      const r = map.route(lg, l.pts, { pal: 'red', tone: 'lo', r: 0.03, lift: 0.03, name: `Rota marítima: ${l.from} – ${l.to}` });
      const o = ship(lg, { s: l.kind === 'junk' ? 1.05 : 0.85, masts: l.kind === 'junk' ? 3 : 1, sail: 'red', name: l.kind === 'junk' ? "Junco (chinês)" : "Dhow (árabe, persa, indiano, suaíli)" });
      return { l, r, o, i };
    });
    const pg = asm('ports', root, { title: "Cidades portuárias", sub: "onde as rotas das monções se encontravam" });
    for (const p of M.PORTS) map.pin(pg, ...M.PL[p.key], { pal: 'ink', name: `${p.name}: ${p.what}` });
    map.pin(pg, ...M.PL.zimbabwe, { pal: 'dark', name: `Grande Zimbábue: cidade de pedra, ${M.STATES.zimbabwe}; seu ouro saía por Sofala e Kilwa` });
    // the winds: arrows over the open sea, from the southwest in summer and the northeast in winter
    const wg = asm('monsoon', root, { title: "As monções", sub: "de sudoeste, de cerca de junho a setembro; de nordeste, de cerca de dezembro a março" });
    const WIND = [[58, 6], [64, 14], [66, 2], [70, -6], [86, 14], [89, 4], [111, 13], [114, 18], [56, -2]].map(([lo, la]) => ({ at: P(lo, la, 0.7), a: arrow(wg, 'ink', { r: 0.05, head: 0.3, headR: 0.15, name: "Vento de monção" }) }));
    const DIR = V(1, 0, -1).normalize();
    const zg = asm('zheng', root, { title: `As viagens de Zheng He, ${M.ZHENG.y0}–${M.ZHENG.y1}`, sub: `sete frotas Ming, a Calicute, Ormuz e a África Oriental` });
    const zm = map.growRoute(zg, M.ZHENG.main, { pal: 'blue', r: 0.06, lift: 0.08, name: "Rota de Zheng He", n: 200 }), za = map.growRoute(zg, M.ZHENG.africa, { pal: 'blue', r: 0.06, lift: 0.08, name: "Rumo à África Oriental, 1417–1419" });
    const fleet = ship(zg, { s: 1.4, masts: 3, sail: 'blue', name: "Navio do tesouro" });
    let c0 = 0;
    const PORT_OFF = { kilwa: [-0.7, 0.2], mombasa: [-0.9, 0], mogadishu: [0.9, 0.1], aden: [-0.4, 0.45], hormuz: [0, -0.5], cambay: [-0.9, -0.2], calicut: [-0.9, 0.2], malacca: [-0.7, 0.45], quanzhou: [0.9, 0.2] };
    labels.push({ ...mark('', () => P(32, -20, 0.2), 'board'), text: () => M.MONTHS[Math.floor(M.month(c0))] },
      ...M.PORTS.map(p => { const [dx, dz] = PORT_OFF[p.key] || [0, -0.45]; return mark(p.name, () => P(...M.PL[p.key], 0.6).add(V(dx, 0, dz))); }),
      mark("Mar da Arábia", () => P(64, 9, 0.1), 'axis'), mark("Baía de Bengala", () => P(88, 9, 0.1), 'axis'), mark("Mar da China Meridional", () => P(114, 13, 0.1), 'axis'),
      mark("Grande Zimbábue", () => P(...M.PL.zimbabwe, 0.6).add(V(0, 0, 0.45))),
      mark("Zheng He", () => { const u = M.zhMain(c0); return u > 0.02 && M.zhWipe(c0) < 0.05 ? fleet.position.clone().add(V(0, 1.1, 0)) : null; }));
    ups.push(s => {
      c0 = s.c;
      const w = M.wind(s.c);
      for (const { at, a } of WIND) setArrow(a, at.clone().addScaledVector(DIR, -0.8 * w), DIR.clone().multiplyScalar(1.6 * w), 1);
      for (const { r, o, i } of lanes) {
        const cc = s.c - 0.5 * i, u = M.sailU(cc), dir = M.wind(cc) >= 0 ? 1 : -1;
        ride(o, r, u, dir); o.rotation.z = 0.05 * Math.sin(TAU * s.c / (M.IND.run / 10) + i);   // a roll on the swell, ten a year
      }
      const um = M.zhMain(s.c), ua = M.zhAfrica(s.c), wipe = M.zhWipe(s.c);
      zm.set(um, Math.min(wipe, um)); za.set(ua, Math.min(wipe, ua));
      sc(fleet, smooth(0, 0.02, um) * (1 - wipe));
      if (fleet.visible) { if (ua > 0.001) ride(fleet, za, ua); else ride(fleet, zm, um); }
    });
  }

  // ---------- 2.4 the trans-Saharan routes: Mali growing, gold north and salt south, Mansa Musa's hajj ----------
  {
    const map = mapOf('sah'), P = (lo, la, y = 0.3) => map.P(lo, la, y);
    const date = new Float32Array(map.tiles.length).fill(Infinity);
    const mine = map.tiles.filter(t => inPoly(M.MALI.poly, t.lon, t.lat)), far = Math.max(...mine.map(t => map.deg(t, ...M.MALI.seed)));
    for (const t of mine) date[t.i] = M.MALI.kirina + (M.MALI.peak - M.MALI.kirina) * map.deg(t, ...M.MALI.seed) / far;
    const mali = map.layer(asm('mali', root, { title: "O Império do Mali", sub: `da vitória de Sundiata em Kirina (c. ${M.MALI.kirina}) até seu auge, por volta de 1350` }), { pal: 'red', name: "Mali", where: t => date[t.i] < Infinity });
    const cg = asm('caravans', root, { title: "Caravanas de camelos", sub: `norte: ${M.TRADE.north.slice(0, 3).join(', ')}; sul: ${M.TRADE.south.slice(0, 3).join(', ')}` });
    const routes = M.NETS.sahara.routes.map((pts, i) => {
      const r = map.route(cg, pts, { pal: 'dark', tone: 'mid', r: 0.04, lift: 0.03, name: "Rota de caravanas" });
      const parties = [0, 1].map(j => ({ j, o: [0, 1, 2].map(() => camel(cg, { s: 1.5, humps: 1, load: j ? 'blue' : 'red', name: "Dromedário", loadName: j ? "Sal, rumo ao sul" : "Ouro, rumo ao norte" })) }));
      return { r, parties, len: r.curve.getLength(), i };
    });
    const mg = asm('musa', root, { title: `O hajj de Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}`, sub: "Do Mali ao Cairo e a Meca: tanto ouro que fez seu preço cair no Cairo" });
    const mr = map.growRoute(mg, M.MUSA.route, { pal: 'red', r: 0.07, lift: 0.12, name: "Rota de Mansa Musa (aproximada)" });
    const musa = pawn(mg, { pal: 'red', name: "Mansa Musa", s: 2.6 });
    const gg = asm('gold', root, { title: "As jazidas de ouro", sub: "Bambuk e Bure, nos altos rios Senegal e Níger" });
    for (const k of ['bambuk', 'bure']) part(gg, new THREE.ConeGeometry(0.28, 0.4, 7), { pal: 'red', tone: 'mid', name: `Jazida de ouro de ${k[0].toUpperCase() + k.slice(1)}`, pos: P(...M.PL[k], 0.2).toArray() });
    const sg = asm('salt', root, { title: "As minas de sal de Taghaza", sub: "sal cortado em placas e levado para o sul" });
    for (let k = 0; k < 6; k++) part(sg, box(0.5, 0.08, 0.26, 0.01), { pal: 'blue', tone: 'mid', name: "Blocos de sal", pos: P(...M.PL.taghaza, 0.04 + 0.085 * (k % 3)).add(V(k < 3 ? -0.28 : 0.28, 0, 0)).toArray(), ex: [0, 0.1 * k, 0] });
    const tg = asm('stowns', root, { title: "Cidades da orla do deserto e do Norte da África", sub: "onde as caravanas carregavam e descarregavam" });
    for (const t of M.STOWNS) map.pin(tg, ...M.PL[t.key], { pal: 'ink', name: `${t.name}: ${t.what}`, s: 1.1 });
    let year = M.SAH.y0, c0 = 0;
    const T_OFF = { timbuktu: [0.3, -0.5], gao: [0.7, 0.3], djenne: [-0.9, 0.2], niani: [-0.3, 0.55], walata: [-0.9, -0.2], sijilmasa: [-1.1, 0], fez: [-0.6, -0.4], tunis: [0, -0.5], tripoli: [0.6, -0.4], cairo: [0.5, -0.45], mecca: [0.9, 0.2] };
    labels.push({ ...mark('', () => P(-15, 33, 0.2), 'board'), text: () => `${Math.round(year)}` },
      ...M.STOWNS.map(t => { const [dx, dz] = T_OFF[t.key] || [0, -0.5]; return mark(t.name, () => P(...M.PL[t.key], 0.7).add(V(dx, 0, dz))); }),
      mark("Mali", () => year > M.MALI.kirina + 20 ? P(-12, 15.6, 0.5) : null), mark("Taghaza (sal)", () => P(...M.PL.taghaza, 0.4).add(V(1.4, 0, 0))),
      mark('gold', () => P(-10.3, 12.4, 0.5).add(V(-1.0, 0, 0.3)), 'axis'), mark("Saara", () => P(12, 23, 0.1), 'axis'),
      mark("Mansa Musa", () => musa.visible ? musa.position.clone().add(V(0, 1.2, 0)) : null));
    ups.push(s => {
      c0 = s.c; year = M.sahYear(s.c);
      mali.set(t => smooth(date[t.i], date[t.i] + 6, year));
      for (const { r, parties, len, i } of routes) for (const { j, o } of parties) {
        const u0 = M.tripU(s.c, 0.5 * j + 0.21 * i), u = j ? 1 - u0 : u0, a = ends(u0, 0.07);
        o.forEach((m, k) => { sc(m, a * m.userData.s); if (m.visible) ride(m, r, u - (j ? -1 : 1) * k * 0.62 * m.userData.s / len, j ? -1 : 1); });
      }
      const u = M.musaU(s.c), wipe = M.musaWipe(s.c);
      mr.set(u, Math.min(wipe, u));
      sc(musa, smooth(0, 0.02, u) * (1 - wipe)); if (musa.visible) musa.position.copy(mr.at(u));
      map.flush();
    });
  }

  // ---------- 2.7 the period on one strip: Mongol and Silk Road events rise above it, the rest hang below ----------
  {
    const X = ST.time, tl = timeline(root, { at: [X, 0, 0], from: M.TIME.from, to: M.TIME.to, width: 20, step: 10, label: 50 });
    const tg = asm('timeline', root, { title: "Redes de troca, 1200–1450", sub: "os pontos de virada do período, por rede" });
    const pal = M.NET_PAL;
    M.SPANS.forEach((sp, i) => tl.span(sp.a, sp.b, { pal: pal[sp.net], name: sp.name, row: i % 2 ? 1 : -1, h: 0.08 }));
    // each label ends at its pin (right-anchored) and a pin stands one step above every earlier pin of its row that its
    // label would reach over, so no stem crosses a label. CH: the strip's units per character of a label.
    const CH = 0.18, STEP = 0.5, placed = [];
    const pins = M.EVENTS.map(e => {
      const up = e.net === 'mon' ? 1 : -1, text = `${e.y} ${e.short}`, x = tl.X(e.y).x, w = text.length * CH + 0.3;
      const lvl = placed.filter(q => q.up === up && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
      placed.push({ up, x, lvl });
      const g = new THREE.Group(); tg.add(g); const hgt = 0.6 + STEP * lvl;
      const stem = part(g, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
      const head = part(g, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal[e.net], tone: 'hi', name: e.text }); head.userData.home = null;
      g.position.copy(tl.X(e.y)); g.position.z -= 0.1; if (up < 0) g.position.y -= 0.06;
      return { e, g, stem, head, hgt, up, text };
    });
    const cur = part(tg, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "O ano" }); cur.userData.home = null;
    const TOP = 0.6 + STEP * Math.max(0, ...placed.map(q => q.up > 0 ? q.lvl : 0)) + 0.5, BOT = 0.6 + STEP * Math.max(0, ...placed.map(q => q.up < 0 ? q.lvl : 0)) + 0.4;
    cur.scale.y = TOP + BOT;
    let yr = M.TIME.from;
    labels.push(...tl.tickLabels(), ...pins.map(p => mark(p.text, () => yr >= p.e.y + 0.5 ? p.g.position.clone().add(V(-0.16, p.up * p.hgt, 0)) : null, 'axis')),
      { ...mark('', () => tl.X(yr).add(V(0.12, TOP + 0.1, 0.15)), 'board'), text: () => `${Math.round(yr)}` });
    ups.push(s => {
      yr = M.timeYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, (TOP - BOT) / 2, 0.15));
      for (const p of pins) {
        const a = smooth(p.e.y - 1, p.e.y + 2.5, yr), b = smooth(p.e.y + 1.2, p.e.y + 4, yr);
        p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.up < 0 ? Math.PI : 0;
        sc(p.head, b); p.head.position.y = p.up * a * p.hgt;
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
