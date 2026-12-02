// The figure: five scenes along +x, the camera flying between them page by page.
// The three branches as halls, a red arrow passing each check from one to another. The Articles of Confederation:
// thirteen equal states voting, one vote each. Congress under three plans: a column of seats for each state. Federalism
// as two overlapping circles of power. Ratification on the map, state by state.
// Colour code: red is what the page is about (the check being made, a yes vote, the House, the states' powers, a state
// that has ratified); blue the second thing (a no vote, the Senate, the national government's powers).
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { fitMap, proj, hall, tablet, bar, flow, strip, own, grow, mark, live, smooth, fadeMat, V } from '../ush.js';
import * as M from './model.js';

export const ST = { branches: 0, articles: 40, congress: 78, federal: 118, ratify: 156 };
export const SEA = { crop: [-84, -68, 31, 46.5], W: 20 };
export const EP = proj('east', SEA.crop, SEA.W, ST.ratify);
const SEAT = 0.32;                                       // height of one House seat in the columns

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the three branches and the checks between them ----------
  {
    const X = ST.branches, at = { L: V(X - 7.5, 0, 0), E: V(X, 0, 0), J: V(X + 7.5, 0, 0) };
    strip(root, 24, 7, [X, 0, 0], "Suelo");
    const lg = asm('legislative', root, { title: "La rama legislativa", sub: "El Congreso (Artículo I): hace las leyes" });
    hall(lg, { w: 4.6, d: 2.2, h: 1.8, cols: 8, name: "Congreso", at: at.L.toArray(), dome: true });
    const eg = asm('executive', root, { title: "La rama ejecutiva", sub: "el presidente (Artículo II): ejecuta las leyes" });
    hall(eg, { w: 3.4, d: 2.0, h: 1.8, cols: 4, name: "El presidente", at: at.E.toArray() });
    const jg = asm('judicial', root, { title: "El poder judicial", sub: "la Corte Suprema y los tribunales inferiores (Artículo III): deciden qué significan las leyes" });
    hall(jg, { w: 4.0, d: 2.0, h: 1.8, cols: 8, name: "La Corte Suprema", at: at.J.toArray() });
    labels.push(mark("Congreso<br><small>hace las leyes</small>", at.L.clone().add(V(0, -0.2, 3.0))), mark("Presidente<br><small>ejecuta las leyes</small>", at.E.clone().add(V(0, -0.2, 3.0))),
      mark("Corte Suprema<br><small>interpreta las leyes</small>", at.J.clone().add(V(0, -0.2, 3.0))));
    const cg = asm('checks', root, { title: "Frenos y contrapesos", sub: "cada rama puede limitar a las otras" });
    const arrow = flow(cg, { pal: 'red', r: 0.09, name: "Un control" });
    labels.push(live(V(X, 6.4, 0), () => M.CHECKS[M.checkAt(now)][2], 'board'));
    const A = V(), B = V();
    ups.push(s => {
      const [f, t] = M.CHECKS[M.checkAt(s.c)], w = M.checkW(s.c), up = f < t ? 0 : 0.7;   // the two directions at different heights
      A.copy(at[f]).add(V(Math.sign(at[t].x - at[f].x) * 1.6, 3.6 + up, 1.3)); B.copy(at[t]).add(V(Math.sign(at[f].x - at[t].x) * 1.6, 3.6 + up, 1.3));
      arrow.set(A, B, w < 0.92 ? smooth(0.05, 0.45, w) : 0);   // drawn out, held, gone before the next
    });
  }

  // ---------- the Articles: thirteen equal states, one vote each ----------
  {
    const X = ST.articles, R = 7;
    const cg = asm('confed', root, { title: "El Congreso de la Confederación", sub: "una cámara; cada estado un voto, sin importar cuánta gente tuviera" });
    part(cg, cyl(R + 1.2, 0.1, 64), { pal: 'board', tone: 'faint', name: "El piso de la cámara", pos: [X, 0.05, -2] });
    const sg = asm('states', root, { title: "Los trece estados", sub: "votos iguales bajo los Artículos" });
    const mats = { paper: shadeMat('paper'), red: shadeMat('red'), blue: shadeMat('blue') };
    const tabs = M.STATES.map(([code, name], i) => {
      const th = Math.PI * (0.08 + 0.84 * i / 12), p = V(X - R * Math.cos(th), 0.1, -2 + R * Math.sin(th) * 0.55);
      const m = tablet(sg, { w: 0.9, h: 1.6, d: 0.25, name, pos: p.toArray() });
      m.userData.home = null; m.rotation.y = (th - Math.PI / 2) * 0.5;
      labels.push(mark(code, p.clone().add(V(0, 2.1, 0))));
      return { m, code };
    });
    labels.push(live(V(X, 4.2, -2), () => { const v = M.vote(now); return `${v.half ? "una enmienda" : "una ley importante"}: ${v.yes} sí de ${v.need} necesarios${v.done ? (v.passed ? " · se aprueba" : " · fracasa") : ''}`; }, 'board'));
    ups.push(s => {
      const v = M.vote(s.c);
      // states vote in order, a voted tablet raised a little; in the law the last two vote no, in the amendment Rhode Island
      tabs.forEach(({ m, code }, i) => {
        const voted = i < v.k, no = voted && (v.half ? code === M.NO_STATE : i >= M.LAW_YES);
        m.material = voted ? (no ? mats.blue : mats.red) : mats.paper;
        m.position.y = 0.9 + (voted ? 0.25 : 0);
      });
    });
  }

  // ---------- Congress under the three plans: a column of seats for each state ----------
  {
    const X = ST.congress, n = M.STATES.length, gap = 1.25, x0 = X - (n - 1) * gap / 2;
    const fg = asm('chamber', root, { title: "Los trece estados", sub: "en el orden en que los enumera la Constitución, de norte a sur" });
    strip(fg, n * gap + 1.4, 4.4, [X, 0, 0], "Piso");
    const hg = asm('house', root, { title: "La Cámara de Representantes", sub: `escaños según la población: ${M.HOUSE} en el primer Congreso` });
    const sg = asm('senate', root, { title: "El Senado", sub: "dos senadores por cada estado" });
    const cols = M.STATES.map(([code, name, seats], i) => {
      const x = x0 + i * gap;
      labels.push(mark(code, V(x, 0, 2.6), 'tick'));
      return { seats, h: bar(hg, { w: 0.6, d: 0.6, pal: 'red', name: `${name}: escaños de la Cámara`, x, z: 0.8, y: 0.06 }), s: bar(sg, { w: 0.6, d: 0.6, pal: 'blue', name: `${name}: escaños del Senado`, x, z: -0.8, y: 0.06 }) };
    });
    // per plan: [House seats, Senate seats] for a state with `seats` House seats (the Virginia Plan's second house is drawn
    // in proportion too, scaled to the same 26 seats; the New Jersey Plan has one house of equal votes)
    const plan = (p, seats) => p === 0 ? [seats, seats * M.SENATE / M.HOUSE] : p === 1 ? [1, 0] : [seats, 2];
    labels.push(live(V(X - n * gap / 2, 5.2, 0), () => M.stepOfPlan(now), 'board'),
      mark("Cámara de Representantes", V(x0 - 1.2, 0.6, 0.8), 'tick'), mark("Senado", V(x0 - 1.2, 0.6, -0.8), 'tick'));
    ups.push(s => {
      const { p, prev, t } = M.planMix(s.c);
      for (const c of cols) {
        const a = plan(prev, c.seats), b = plan(p, c.seats);
        c.h.set(SEAT * (a[0] + (b[0] - a[0]) * t)); c.s.set(SEAT * (a[1] + (b[1] - a[1]) * t));
      }
    });
  }

  // ---------- federalism: two overlapping circles ----------
  {
    const X = ST.federal, r = 5, dx = 3.2;
    const ng = asm('national', root, { title: "Poderes del gobierno nacional", sub: "poderes delegados (enumerados)" });
    part(ng, cyl(r, 0.12, 72), { pal: 'blue', tone: 'mid', name: "Poderes nacionales", pos: [X - dx, 0.06, 0], mat: fadeMat('blue', 0.55) });
    const stg = asm('statepw', root, { title: "Poderes de los estados", sub: "poderes reservados (la Décima Enmienda)" });
    part(stg, cyl(r, 0.12, 72), { pal: 'red', tone: 'mid', name: "Poderes estatales", pos: [X + dx, 0.2, 0], mat: fadeMat('red', 0.55) });
    const sh = asm('shared', root, { title: "Poderes compartidos", sub: "concurrentes: los dos niveles los tienen" });
    const lens = part(sh, cyl(0.5, 0.05, 24), { pal: 'paper', tone: 'lo', name: "Poderes compartidos", pos: [X, 0.4, 0] }); lens.scale.set(2.2, 1, 7.2);
    const list = (xs, x, head) => { labels.push(mark(`<b>${head}</b>`, V(x, 0.5, -2.8))); xs.forEach((t, i) => labels.push(mark(t, V(x, 0.5, -1.7 + i * 0.95)))); };
    list(M.POWERS.national, X - dx - 1.9, 'national'); list(M.POWERS.shared, X, 'shared'); list(M.POWERS.state, X + dx + 1.9, 'states');
    ups.push(s => { lens.position.y = 0.4 + 0.05 * Math.sin(2 * Math.PI * s.c / 12); });
  }

  // ---------- ratification, state by state ----------
  {
    const land = asm('land', root, { title: "Los trece estados", sub: "en cada uno se reunieron convenciones de ratificación" });
    const map = fitMap(land, 'east', SEA.crop, SEA.W, ST.ratify, 0, { graticule: 5, name: "Tierra" });
    const codes = { MA: ['MA', 'ME'], VA: ['VA', 'WV'] };
    const rg = asm('ratified', root, { title: "Estados que ratificaron", sub: `se necesitaban nueve (Artículo VII); los trece para ${M.RATIFY[12][1]}` });
    const og = asm('notyet', root, { title: "Estados que todavía deciden", sub: "Los antifederalistas eran fuertes en Virginia, Nueva York, Carolina del Norte y Rhode Island" });
    const rows = M.RATIFY.map(([code, date, y]) => {
      const where = t => (codes[code] ?? [code]).includes(t.state);
      return { y, red: map.layer(rg, { where, pal: 'red', name: `${code}: ratificó ${date}`, lift: 0.5 }), wait: map.layer(og, { where, pal: 'base', name: `${code}: todavía no`, lift: 0.2, grow: 0 }) };
    });
    const [lx, , lz] = EP(-83.6, 46);
    labels.push(live(V(lx + 0.4, 0.6, lz + 0.8), () => M.monthOf(M.ratYear(now)), 'board'));
    for (const [code] of M.RATIFY) {
      const ts = map.tiles.filter(t => t.state === code), c = V(); for (const t of ts) c.add(V(t.x, 0, t.z)); c.multiplyScalar(1 / ts.length);
      labels.push(mark(code, c.setY(1.2), 'tick'));
    }
    ups.push(s => {
      const y = M.ratYear(s.c), f = M.ratFade(s.c);
      for (const r of rows) { const u = smooth(r.y, r.y + 0.08, y) * f; r.red.all(u); r.wait.all(u > 0.3 ? 0 : 1); }
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
