// The figure: three scenes along +x, the camera flying between them page by page.
// A balance of the states: free states (blue) on one pan, slave states (red) on the other, a block added as each
// state joins, 1789–1861; the beam tips toward the side with more. The enslaved population by census, 1790–1860, as
// bars. The map in 1860: free states, slave states, the Missouri Compromise line; on the last page, secession.
// Colour code: red is slavery's side (slave states, the enslaved population, states that seceded); blue the free states.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, balance, bar, strip, swarm, own, grow, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

export const ST = { balance: 0, census: 36, map: 76 };
export const NA = { crop: [-126, -66, 24, 50], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.map);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the balance of free and slave states ----------
  {
    const X = ST.balance;
    const bg = asm('scales', root, { title: "Una balanza de los estados", sub: "estados libres en el platillo izquierdo, estados esclavistas en el derecho" });
    const B = balance(bg, { span: 7, h: 4.2, name: "La balanza", at: [X, 0, 0], pan: 2.6 });
    const geo = box(0.36, 0.36, 0.36, 0.04);
    const fg = asm('free', root, { title: "Estados libres", sub: "estados donde la esclavitud estaba prohibida o se iba terminando" }), sg = asm('slave', root, { title: "Estados esclavistas", sub: "estados donde la esclavitud era legal" });
    const free = swarm(fg, geo, 20, { pal: 'blue', name: "Un estado libre" }), slave = swarm(sg, geo, 16, { pal: 'red', name: "Un estado esclavista" });
    labels.push(live(() => B.panTop(-1).add(V(0, 2.6, 0)), () => `free: ${M.countBy(M.balYear(now), 'F')}`, "vec blue"),
      live(() => B.panTop(1).add(V(0, 2.6, 0)), () => `slave: ${M.countBy(M.balYear(now), 'S')}`, "vec red"),
      live(V(X, 6.2, 0), () => `${Math.floor(M.balYear(now))}`, 'board'));
    const stack = (sw, P, n, k) => { for (let i = 0; i < n; i++) { const s = i === n - 1 ? k : 1; sw.put(P.x - 0.84 + (i % 5) * 0.42, P.y + 0.24 + Math.floor(i / 5) * 0.4, P.z, s); } };
    ups.push(s => {
      const y = M.balYear(s.c), f = M.balFade(s.c);
      const nf = M.countBy(y, 'F'), ns = M.countBy(y, 'S');
      // the newest block of each side grows in over its first months
      const lastF = M.STATES.filter(r => r[2] === 'F' && r[1] <= y).pop(), lastS = M.STATES.filter(r => r[2] === 'S' && r[1] <= y).pop();
      B.set(0.05 * (ns - nf) * f);
      free.begin(); stack(free, B.panTop(-1), Math.round(nf * f), lastF ? smooth(lastF[1], lastF[1] + 0.6, y) : 1); free.end();
      slave.begin(); stack(slave, B.panTop(1), Math.round(ns * f), lastS ? smooth(lastS[1], lastS[1] + 0.6, y) : 1); slave.end();
    });
  }

  // ---------- the enslaved population, census by census ----------
  {
    const X = ST.census, n = M.ENSLAVED.length, gap = 1.5, x0 = X - (n - 1) * gap / 2, H = 1.6;   // world units per million
    const cg = asm('census', root, { title: "Personas esclavizadas en Estados Unidos", sub: "por censo, millones (Censo de EE. UU., redondeado)" });
    strip(cg, n * gap + 1.4, 3, [X, 0, 0], "Papel milimétrico");
    for (let m = 1; m <= 4; m++) { part(cg, box(n * gap + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: "Un millón", pos: [X, 0.06 + m * H, -0.6] }); labels.push(mark(`${m} million`, V(x0 - 0.9, 0.06 + m * H, -0.6), 'tick')); }
    const bars = M.ENSLAVED.map(([y, v], i) => { labels.push(mark(`${y}`, V(x0 + i * gap, 0, 1.4), 'tick'), mark(`${v}`, () => M.barK(now, i) > 0.95 ? V(x0 + i * gap, v * H + 0.5, 0) : null)); return bar(cg, { w: 0.9, d: 0.9, pal: 'red', name: `${y}: unos ${v} millones`, x: x0 + i * gap, y: 0.06 }); });
    const gg = asm('gin', root, { title: "La desmotadora de algodón, 1793", sub: "limpiaba el algodón rápido: el algodón y la esclavitud se extendieron hacia el oeste" });
    part(gg, box(0.06, 7, 0.06, 0.01), { pal: 'ink', tone: 'hi', name: "La desmotadora de algodón, 1793", pos: [x0 + (M.GIN - 1790) / 10 * gap, 3.5, 0.6] });
    labels.push(mark("desmotadora de algodón, 1793", V(x0 + 0.3 * gap + 0.2, 7.2, 0.6)));
    ups.push(s => bars.forEach((b, i) => b.set(M.ENSLAVED[i][1] * H * M.barK(s.c, i))));
  }

  // ---------- the map: free and slave states, the line of 1820, Kansas, and secession ----------
  {
    const land = asm('land', root, { title: "América del Norte", sub: "la tierra, como relieve de papel" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 10, name: "Tierra" });
    const kind = Object.fromEntries(M.STATES.map(s => [s[0], s[2]])); kind.WV = 'S'; kind.ME = 'F';
    const FG = asm('freestates', root, { title: "Estados libres, 1861", sub: "diecinueve, casi todos en el Norte" }), SG = asm('slavestates', root, { title: "Estados esclavistas, 1861", sub: "quince, todos en el Sur" });
    const fL = map.layer(FG, { where: t => kind[t.state] === 'F' && t.state !== 'KS', pal: 'blue', name: "Estados libres", lift: 0.4, grow: 0 });
    const sL = map.layer(SG, { where: t => kind[t.state] === 'S' && !M.SECEDE.some(r => r[0] === t.state), pal: 'red', name: "Estados esclavistas que se quedaron en la Unión", lift: 0.4, grow: 0 });
    const kg = asm('kansas', root, { title: "Kansas", sub: "el “Kansas Sangriento”: colonos antiesclavistas y proesclavistas pelearon por él, 1854–1859" });
    const kL = map.layer(kg, { where: t => t.state === 'KS', pal: 'blue', name: "Kansas", lift: 0.4 });
    const cg = asm('confederacy', root, { title: "Los estados que se separaron", sub: "once estados que dejaron la Unión, diciembre de 1860 – junio de 1861" });
    const rows = M.SECEDE.map(([code, date, y]) => ({ y, L: map.layer(cg, { where: t => t.state === code, pal: 'red', name: `${code}, ${date}`, lift: 0.4 }) }));
    const lg = asm('line', root, { title: "La línea del Compromiso de Missouri, 1820", sub: "36°30′: la esclavitud quedó prohibida al norte de ella en la Compra de Luisiana (derogada en 1854)" });
    const line = map.route(lg, [[-94.6, 36.5], [-98, 36.5], [-103, 36.5]], { pal: 'ink', r: 0.07, lift: 0.5, name: "36°30′ norte" });
    labels.push(mark('36°30′', V(...NP(-104.5, 36.5)).setY(1.2), 'tick'), mark("estados libres", V(...NP(-84, 43)).setY(1.2), "vec blue"), mark("estados esclavistas", V(...NP(-86, 33)).setY(1.2), "vec red"),
      mark("Kansas", V(...NP(-98.5, 38.5)).setY(1.3)), live(V(...NP(-125, 49)).setY(1), () => (secOn ? M.monthOf(M.secYear(now)) : '1860'), 'board'));
    let secOn = false;
    ups.push((s, look) => {
      secOn = (look.secede ?? 0) > 0.5;
      fL.all(1); sL.all(1); line.visible = !secOn;
      const ks = (look.kansas ?? 0) > 0.5 ? 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(2 * Math.PI * s.c / 6)) : 1;
      kL.all(ks);
      const y = M.secYear(s.c), f = M.secFade(s.c);
      for (const r of rows) r.L.all(secOn ? 1 + 1.5 * smooth(r.y, r.y + 0.02, y) * f : 1);
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
