// The figure: four scenes along +x, the camera flying between them page by page.
// The first five presidents as tablets rising term by term, coloured by party, with Washington's first cabinet. The
// scales of justice: the Constitution outweighs a law that conflicts with it, and the law is struck down. North America:
// the Louisiana Purchase rises and Lewis and Clark's route is drawn to the Pacific; on the War of 1812's page, its battles.
// The Atlantic in 1823: Europe's arrows stopped short of the Americas.
// Colour code: red is what the page is about (the Democratic-Republicans, the Constitution, the purchase, American
// victories, the independent nations of the Americas); blue is the other side (the Federalists, the struck law, the
// United States before 1803, British victories, European powers).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { fitMap, proj, tablet, sheet, balance, strip, pawn, flow, own, grow, mark, live, smooth, V } from '../ush.js';
import { MISSISSIPPI, lonAt } from '../lines.js';
import * as M from './model.js';

export const ST = { pres: 0, court: 36, lp: 74, doc: 134 };
export const NA = { crop: [-126, -66, 24, 52], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.lp);
export const ATL = { crop: [-120, 25, -38, 62], W: 30 };
export const AP = proj('atlantic', ATL.crop, ATL.W, ST.doc);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the first five presidents, and Washington's cabinet ----------
  {
    const X = ST.pres, k = 0.5, x = y => X + (y - 1807) * k;          // world units per year
    strip(root, 20, 6, [X, 0, 0], "Linha do tempo");
    const PAL = { none: 'paper', Federalist: 'blue', 'Democratic-Republican': 'red' };
    const G = { none: asm('washington', root, { title: "George Washington", sub: "presidente de 1789 a 1797, sem partido" }),
      Federalist: asm('federalists', root, { title: "Os federalistas", sub: "O partido de Hamilton: um governo nacional forte" }),
      'Democratic-Republican': asm('republicans', root, { title: "Os democratas-republicanos", sub: "O partido de Jefferson: um governo nacional limitado" }) };
    const tabs = M.PRESIDENTS.map(([n, a, b, party]) => {
      const m = tablet(G[party], { w: (b - a) * k - 0.25, h: 2.4, d: 0.5, pal: PAL[party], name: `${n} (${a}–${b})`, pos: [x((a + b) / 2), 0.06, 0] });
      m.userData.home = null; m.base = m.position.clone();
      labels.push(mark(n.split(' ').pop(), () => m.scale.y > 0.5 ? V(x((a + b) / 2), 2.9, 0) : null), mark(`${a}`, V(x(a), 0, 1.4), 'tick'));
      return { m, a };
    });
    labels.push(mark('1825', V(x(1825), 0, 1.4), 'tick'));
    const cg = asm('cabinet', root, { title: "O primeiro gabinete de Washington", sub: M.CABINET.map(c => c[1]).join(', ') });
    M.CABINET.forEach(([job, who], i) => { const p = pawn(cg, { pal: 'paper', s: 2.2, name: `${who}, ${job}` }); p.position.set(x(1789) + 0.4 + i * 0.9, 0.06, 1.9); labels.push(mark(who.split(' ').pop(), V(x(1789) + 0.4 + i * 0.9, 1.1, 2.4), 'tick')); });
    ups.push(s => {
      const y = M.presYear(s.c), f = M.presFade(s.c);
      for (const t of tabs) { const u = smooth(t.a, t.a + 0.6, y) * f; t.m.visible = u > 1e-3; t.m.scale.set(1, Math.max(u, 1e-3), 1); t.m.position.copy(t.m.base).setY(0.06 + (t.m.base.y - 0.06) * u); }
    });
  }

  // ---------- Marbury v. Madison: the scales ----------
  {
    const X = ST.court;
    const bg = asm('scales', root, { title: "A balança da justiça", sub: "uma lei que entra em conflito com a Constituição não pode valer" });
    const B = balance(bg, { span: 5, h: 3.4, name: "A balança", at: [X, 0, 0], pan: 1.6 });
    const cg = asm('constitution', root, { title: "A Constituição", sub: "a lei suprema" });
    const con = tablet(cg, { w: 1.1, h: 1.5, d: 0.35, pal: 'red', name: "A Constituição" }); con.userData.home = null;
    const lg = asm('law', root, { title: "Uma lei do Congresso", sub: `${M.MARBURY.act}, Seção 13: derrubada` });
    const law = own(sheet(lg, { w: 0.9, h: 1.1, rows: 6, pal: 'blue', name: "A lei", head: false }));
    labels.push(mark("Constituição", () => B.panTop(-1).add(V(0, 2.1, 0))), mark("uma lei", () => law.visible ? law.position.clone().add(V(0, 1.6, 0)) : null),
      mark("“to say what the law is”", V(X, 4.6, 0), 'board'));
    ups.push(s => {
      const t = M.tip(s.c), k = M.struck(s.c);
      B.set(-0.22 * t + 0.1 * (1 - t));
      con.position.copy(B.panTop(-1)).add(V(0, 0.75 + 0.06, 0));
      const L = B.panTop(1); law.position.set(L.x + 1.4 * k, L.y + 0.06 - 2.6 * k * k, L.z + 0.6 * k); law.rotation.z = -1.2 * k;
      law.visible = k < 0.98;
    });
  }

  // ---------- North America: the Louisiana Purchase, Lewis and Clark, the War of 1812 ----------
  {
    const land = asm('na', root, { title: "América do Norte", sub: "a terra, em relevo de papel" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.lp, 0, { graticule: 10, name: "Terra" });
    const west = t => t.lon < lonAt(MISSISSIPPI, t.lat);
    const us1803 = t => t.country === 'USA' && !west(t) && t.state !== 'FL' && t.lat >= 31;
    const purchase = t => t.country === 'USA' && west(t) && (['AR', 'MO', 'IA', 'ND', 'SD', 'NE', 'KS', 'OK', 'LA', 'MN'].includes(t.state)
      || (t.state === 'MT' && t.lon > -112.5) || (t.state === 'WY' && t.lon > -109.5) || (t.state === 'CO' && t.lon > -106));
    const ug = asm('us1803', root, { title: "The United States in 1803", sub: "do Atlântico ao Mississippi" });
    const usL = map.layer(ug, { where: us1803, pal: 'blue', name: "The United States, 1803", lift: 0.4, grow: 0 });
    const pg = asm('purchase', root, { title: "A Compra da Louisiana", sub: `comprada da França, ${M.LP.date}: cerca de 828,000 milhas quadradas por US$ 15 milhões` });
    const lpL = map.layer(pg, { where: purchase, pal: 'red', name: "A Compra da Louisiana", lift: 0.4 });
    const rg = asm('lewisclark', root, { title: "Lewis e Clark", sub: `o Corpo de Descoberta, de ${M.LC.left} a ${M.LC.back}` });
    const route = map.growRoute(rg, M.ROUTE, { pal: 'ink', r: 0.07, lift: 0.5, name: "A rota de Lewis e Clark" });
    const ends = [["St. Louis", ...M.ROUTE[0]], ["Fort Clatsop", ...M.ROUTE.at(-1)]].map(([n, lo, la]) => { map.pin(rg, lo, la, { name: n, s: 1.4 }); return mark(n, map.P(lo, la, 1.2)); });
    const wg = asm('war1812', root, { title: "A Guerra de 1812", sub: `declarada em ${M.WAR.declared}; paz assinada em Ghent em ${M.WAR.ghent}` });
    const pins = M.BATTLES.map(([d, n, lo, la, w]) => { const p = own(map.pin(wg, lo, la, { name: `${n}, ${d}`, pal: w === 'US' ? 'red' : 'blue', s: 1.8 })); return { p, lab: mark(n, map.P(lo, la, 1.3)) }; });
    labels.push(...ends.map(l => ({ ...l, at: (f => () => !pins[0].p.visible ? f() : null)(l.at) })),
      ...pins.map(({ p, lab }) => ({ ...lab, at: (f => () => p.visible ? f() : null)(lab.at) })),
      mark("Compra da Louisiana", V(...NP(-100, 41)).setY(1.2), "vec red"));
    ups.push((s, look) => {
      const war = (look.war ?? 0) > 0.5, b = M.buy(s.c);
      usL.all(1); lpL.set(t => war ? 1 : smooth(0, 1, b * 1.6 - map.deg(t, -90, 38) / 40));
      map.flush();
      route.visible = !war; if (!war) route.set(M.trek(s.c));
      for (const { p } of pins) grow(p, war ? 1 : 0);
    });
  }

  // ---------- 1823: the Americas closed to new European colonies ----------
  {
    const land = asm('atl', root, { title: "O mundo atlântico, 1823", sub: "A Europa e as Américas" });
    const map = fitMap(land, 'atlantic', ATL.crop, ATL.W, ST.doc, 0, { graticule: 15, name: "Terra" });
    const LATIN = ['Mexico', "Guatemala", "Honduras", "El Salvador", "Nicarágua", "Costa Rica", "Panamá", "Colômbia", "Venezuela", "Equador", "Peru", "Chile", "Argentina", "Paraguai", "Brasil", "Haiti"];   // today's borders; not Bolivia (royalist until 1825) or Uruguay (part of Brazil until 1828)
    const ng = asm('newnations', root, { title: "As novas nações das Américas", sub: "independentes da Espanha e de Portugal (o Haiti, da França), a maioria desde 1810–1822" });
    map.layer(ng, { where: t => LATIN.includes(t.country), pal: 'red', name: "Nações independentes", lift: 0.4, grow: 0 }).all(1);
    const ug = asm('usa1823', root, { title: "Os Estados Unidos", sub: "O alerta do presidente Monroe, dezembro de 1823" });
    map.layer(ug, { where: t => t.country === 'USA', pal: 'red', name: "Os Estados Unidos", lift: 0.55, grow: 0 }).all(1);
    const eg = asm('europe', root, { title: "As potências europeias", sub: "Espanha, França, Grã-Bretanha, Rússia e Áustria" });
    map.layer(eg, { where: t => ["Espanha", "Portugal", "França", 'United Kingdom', 'Russia', "Áustria", "Alemanha", "Itália"].includes(t.country), pal: 'blue', name: "Europa", lift: 0.4, grow: 0 }).all(1);
    map.flush();
    const arrows = [[-4, 40, -48, 16], [2, 47, -44, 34], [-2, 53, -42, 46]].map(([a, b, c, d]) => ({ f: flow(eg, { pal: 'blue', r: 0.12, name: "potência europeia estendendo a mão para as Américas" }), A: map.P(a, b, 0.9), B: map.P(c, d, 0.9) }));
    const wall = part(ug, box(0.12, 1.4, 12, 0.03), { pal: 'red', tone: 'hi', name: "A doutrina: nenhuma nova colônia", pos: [AP(-40, 30)[0], 0.9, AP(-40, 30)[2]] });
    labels.push(mark("“not to be considered as subjects for future colonization”", V(...AP(-55, 55)).setY(1.4), 'board'),
      mark("Europa", V(...AP(5, 52)).setY(1.2), "vec blue"), mark("as Américas", V(...AP(-62, -8)).setY(1.2), "vec red"));
    const T = V();
    ups.push(s => {
      const k = M.push(s.c);
      for (const a of arrows) { T.lerpVectors(a.A, a.B, 1); a.f.set(a.A, T, Math.max(0.02, 0.15 + 0.85 * k)); }
      wall.scale.y = 0.7 + 0.3 * k;
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
