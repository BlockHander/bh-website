// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the event asked about (both girls, late, sick and positive, the car, ruin or the goal); blue
// what is given or the other side of it (the condition, a false positive, the first pick). Graph paper from the kit;
// families as tiles, a mosaic of the weather, 2000 people as balls, doors, and random walks built here from parts.
// Every random outcome comes from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { mark, live, small, grey, ball, block, named, swarm } from '../prob.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { kids: 0, mosaic: 30, screen: 60, indep: 90, monty: 120, ruin: 150 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f3 = x => x.toFixed(3);

  // ---------- 2.1 two children: the four families, and two different conditions ----------
  {
    const x0 = ST.kids, tile = box(2.0, 1.5, 0.12, 0.05);
    const panels = [{ key: 'given1', cx: x0 - 3.6, cond: M.atLeastOne, title: "Dado: al menos una niña", sub: "Quedan 3 de las 4 familias; 1 es GG" },
      { key: 'given2', cx: x0 + 3.6, cond: M.elderGirl, title: "Dado: la mayor es niña", sub: "Quedan 2 de las 4 familias; 1 es GG" }];
    const gg = asm('gg', root, { title: "Ambas niñas", sub: "el evento por el que se pregunta: GG" });
    const fg = asm('family', root, { title: "Una familia", sub: "dos hijos, cada uno niña o niño con probabilidad 1/2, de forma independiente" });
    const rings = [];
    for (const P of panels) {
      const g = asm(P.key, root, { title: P.title, sub: P.sub });
      const at = i => V(P.cx + (i % 2 ? 1.1 : -1.1), 4.4 - (i >> 1) * 1.8, 0);
      M.FAM.forEach((fam, i) => {
        const on = P.cond(fam), isGG = M.both(fam), p = at(i);
        part(isGG ? gg : g, tile, { pal: isGG ? 'red' : on ? 'blue' : 'board', tone: on ? 'mid' : 'faint', name: M.famWord(fam), pos: [p.x, p.y, 0], mat: on ? undefined : shadeMat('board', { opacity: 0.5 }) });
        fam.forEach((girl, j) => part(g, new THREE.SphereGeometry(0.26, 18, 12), { pal: girl ? 'ink' : 'paper', tone: on ? 'mid' : 'faint', name: girl ? "Una niña" : "Un niño", pos: [p.x + (j ? 0.45 : -0.45), p.y - 0.05, 0.25] }));
        labels.push(small(on ? M.famWord(fam) : `<span style="color:${COLOR.lo}">${M.famWord(fam)}</span>`, () => at(i).add(V(0, -0.98, 0.3))));
      });
      labels.push(mark(P.title.replace('Given: ', 'given '), () => V(P.cx - 2.1, 5.9, 0), 'board'));
      const r = part(fg, box(2.3, 1.8, 0.04, 0.05), { pal: 'ink', tone: 'hi', name: "Esta familia", mat: shadeMat('ink', { opacity: 0.2 }) }); r.userData.home = null;
      rings.push({ r, at });
    }
    labels.push(small("mayor, menor&ensp;● niña ○ niño", () => V(x0, 6.6, 0)));
    let n = 1;
    const line = (cond, exact) => { const [a, b] = M.share(n, cond); return `GG ${a} de ${b} = ${b ? f3(a / b) : '–'}&ensp;(exacto ${exact})`; };
    labels.push(live(() => V(x0 - 3.6, 0.5, 0), () => line(M.atLeastOne, '1/3')), live(() => V(x0 + 3.6, 0.5, 0), () => line(M.elderGirl, '1/2')),
      live(() => V(x0, -0.3, 0), () => `${n} familias sacadas al azar`, 'board'));
    ups.push(s => {
      n = M.kidsN(M.clk(s, 'kids'));
      const fi = M.FAMS[n - 1];
      rings.forEach(({ r, at }) => { r.position.copy(at(fi)).setZ(0.12); });
    });
  }

  // ---------- 2.2 the law of total probability: a mosaic of the weather, and the late days inside it ----------
  {
    const x0 = ST.mosaic, W = 9.0, H = 6.0, o = V(x0 - 6.2, 0.4, 0), X = u => o.x + u * W, Y = v => o.y + v * H;
    const sg = asm('strips', root, { title: "El clima", sub: "una partición: despejado, lluvia o nieve, anchos 0.6, 0.3, 0.1" });
    const lg = asm('late', root, { title: "Tarde", sub: "en cada franja, un bloque tan alto como P(tarde | ese clima)" });
    let u0 = 0;
    M.WX.p.forEach((p, i) => {
      const xa = X(u0), xb = X(u0 + p), h = M.WX.late[i];
      part(sg, box(xb - xa - 0.06, H, 0.06, 0.02), { pal: ['board', 'paper', 'base'][i], tone: 'lo', name: M.WX.names[i], pos: [(xa + xb) / 2, Y(0.5), -0.05] });
      part(lg, box(xb - xa - 0.06, h * H, 0.14, 0.02), { pal: 'red', tone: 'mid', name: `Tarde, ${M.WX.names[i]}`, pos: [(xa + xb) / 2, Y(h / 2), 0.04] });
      labels.push(mark(`${M.WX.names[i]}<br><span style="font-size:12px">${p}</span>`, () => V((xa + xb) / 2, Y(1) + 0.55, 0)),
        small(`${h}`, () => V((xa + xb) / 2, Y(h) + 0.25, 0.2)),
        mark(`<span style="font-size:12px">${M.JOINT[i].toFixed(3)}</span>`, () => V((xa + xb) / 2, Y(0) - 0.35, 0), "vec red"));
      u0 += p;
    });
    labels.push(small("P(tarde ∩ clima) = ancho × alto", () => V(X(0.5), Y(0) - 0.9, 0)),
      mark(grey('P(late | weather)'), () => V(X(0) - 0.4, Y(1) + 0.55, 0), 'board'));
    // days thrown at the square at random: red if late
    const dg = asm('days', root, { title: "Días", sub: "cada uno es un punto al azar: su clima es su franja, y llega tarde si cae en rojo" });
    const late = swarm(dg, M.DAYS.n, 0.07, 'red', "Un día con retraso", 'hi'), ok = swarm(dg, M.DAYS.n, 0.05, 'dark', "Un día puntual", 'lo');
    let n = 0;
    labels.push(live(() => V(X(1) + 1.9, Y(0.55), 0), () => `${n} días<br>tarde ${M.lateSoFar(n)}: ${n ? f3(M.lateSoFar(n) / n) : '–'}<br>P(tarde) = ${M.P_LATE.toFixed(3)}<br><br>tarde y nieve ${M.snowLateSoFar(n)}<br>de los tardíos: ${M.lateSoFar(n) ? f3(M.snowLateSoFar(n) / M.lateSoFar(n)) : '–'}<br>P(nieve | tarde) = ${M.POST[2].toFixed(3)}`, 'board'));
    const tmp = V();
    ups.push(s => {
      n = M.daysN(M.clk(s, 'mosaic'));
      late.begin(); ok.begin();
      for (let i = 0; i < n; i++) { const d = M.DAY[i]; tmp.set(X(d[0]), Y(d[1]), 0.24); (M.isLate(d) ? late : ok).put(tmp); }
      late.end(); ok.end();
    });
  }

  // ---------- 2.3 Bayes' rule: 2000 people screened; the positives step forward ----------
  {
    const x0 = ST.screen, C = M.TEST.cols, S = 0.24, at = i => V(x0 - 7.5 + (i % C) * S * 1.25, 7.2 - Math.floor(i / C) * S * 1.25, 0);
    const kinds = [['tp', 'red', "Enfermo, dio positivo", `verdaderos positivos: ${M.TP}`, 'hi'], ['fn', 'ink', "Enfermo, dio negativo", `falsos negativos: ${M.FN}`, 'hi'],
      ['fp', 'blue', "Sano, dio positivo", `falsos positivos: ${M.FP}`, 'mid'], ['tn', 'paper', "Sano, dio negativo", `verdaderos negativos: ${M.TN}`, 'faint']];
    const sw = kinds.map(([k, pal, title, sub, tone]) => swarm(asm(k, root, { title, sub }), M.KIND.filter(v => v === kinds.findIndex(q => q[0] === k)).length, S / 2, pal, title, tone));
    labels.push(mark(`${M.TEST.people.toLocaleString('en-US')} personas, ${M.SICK} de ellas enfermas`, () => at(0).add(V(-0.1, 0.55, 0)), 'board'),
      small(`<span style="color:${COLOR.red}">●</span> enfermo, + &ensp;● enfermo, − &ensp;<span style="color:${COLOR.blue}">●</span> sano, + &ensp;○ sano, −`, () => at(C * 39 + C / 2).add(V(0, -0.65, 0))));
    let u = 0;
    labels.push(live(() => at(C - 1).add(V(1.0, -1.6, 0)), () => u > 0.15 ? `positivos: ${M.TP} + ${M.FP} = ${M.TP + M.FP}<br>enfermos entre ellos: ${M.TP}<br>P(enfermo | +) = ${M.TP}/${M.TP + M.FP} = ${M.PPV.toFixed(3)}` : `P(enfermo) = ${M.TEST.prev}<br>sensibilidad ${M.TEST.sens}<br>especificidad ${M.TEST.spec}`, 'board'));
    const tmp = V();
    ups.push(s => {
      u = M.screenU(M.clk(s, 'screen'));
      const up = M.smooth((u - 0.1) / 0.3), fade = M.smooth((u - 0.45) / 0.3);
      sw.forEach(m => m.begin());
      M.KIND.forEach((k, i) => {
        const p = at(i), pos = k === 0 || k === 2;
        tmp.copy(p).setZ(pos ? 0.9 * up : 0);
        sw[k].put(tmp, pos ? 1 + 0.35 * up : 1 - 0.45 * fade);
      });
      sw.forEach(m => m.end());
    });
  }

  // ---------- 2.4 independence: two tosses, three events that are pairwise independent but not independent ----------
  {
    const x0 = ST.indep, at = (a, b) => V(x0 - 2.0 + (a ? 0 : 2.6), 2.2 + (b ? 2.6 : 0), 0);
    const tg = asm('outcomesTwo', root, { title: "Dos lanzamientos", sub: "cuatro resultados igualmente probables" });
    const coin = new THREE.CylinderGeometry(0.34, 0.34, 0.08, 28).rotateX(Math.PI / 2);
    for (const o of M.TWO) {
      const p = at(...o);
      part(tg, box(2.3, 2.3, 0.08, 0.05), { pal: 'paper', tone: 'lo', name: o.map(h => h ? 'H' : 'T').join(''), pos: [p.x, p.y, -0.1] });
      o.forEach((h, j) => part(tg, coin, { pal: h ? 'ink' : 'paper', tone: 'mid', name: h ? "Águilas" : "Soles", pos: [p.x + (j ? 0.45 : -0.45), p.y, 0.05] }));
      labels.push(small(o.map(h => h ? 'H' : 'T').join(''), () => at(...o).add(V(0, -0.75, 0.2))));
    }
    const evs = [['evA', 'red', "A: el primer lanzamiento es cara", "la columna izquierda"], ['evB', 'blue', "B: el segundo lanzamiento es cara", "la fila de arriba"], ['evC', 'ink', "C: los lanzamientos coinciden", "HH y TT"]];
    const ov = evs.map(([k, pal, title, sub]) => ({ g: asm(k, root, { title, sub }), pal }));
    const bandA = part(ov[0].g, box(2.5, 5.1, 0.04, 0.05), { pal: 'red', tone: 'hi', name: "Evento A", mat: shadeMat('red', { opacity: 0.25 }), pos: [at(1, 1).x, 3.5, 0.2] });
    const bandB = part(ov[1].g, box(5.1, 2.5, 0.04, 0.05), { pal: 'blue', tone: 'hi', name: "Evento B", mat: shadeMat('blue', { opacity: 0.25 }), pos: [x0 - 0.7, at(1, 1).y, 0.25] });
    const ringC = [[1, 1], [0, 0]].map(o => part(ov[2].g, new THREE.TorusGeometry(1.25, 0.05, 8, 64), { pal: 'ink', tone: 'hi', name: "Evento C", pos: [at(...o).x, at(...o).y, 0.3] }));
    labels.push(mark('A', () => at(1, 1).add(V(0, 1.55, 0)), "vec red"), mark('B', () => at(1, 1).add(V(-1.6, 0, 0)), "vec blue"), mark('C', () => at(0, 0).add(V(1.0, -1.0, 0.3)), 'vec'),
      mark("primer lanzamiento H", () => at(1, 0).add(V(0, -1.6, 0))), mark("primer lanzamiento T", () => at(0, 0).add(V(0, -1.6, 0))));
    const names = ['A', 'B', 'C', "A ∩ B ∩ C"];
    let k = 0;
    labels.push(live(() => V(x0 + 3.6, 3.5, 0), () => [
      'P(A) = 2/4 = 1/2<br>P(A ∩ B) = 1/4 = P(A)P(B)',
      'P(B) = 1/2<br>P(B ∩ C) = 1/4 = P(B)P(C)',
      'P(C) = 1/2<br>P(A ∩ C) = 1/4 = P(A)P(C)',
      "P(A ∩ B ∩ C) = 1/4<br>pero P(A)P(B)P(C) = 1/8"][k] + `<br><br><span style="font-size:12px">lit: ${names[k]}</span>`, 'board'));
    ups.push(s => {
      k = M.litEvent(M.clk(s, 'indep'));
      const pulse = 1 + 0.06 * Math.sin(2 * Math.PI * (M.clk(s, 'indep') % M.INDEP.each) / M.INDEP.each);
      bandA.scale.setScalar(k === 0 || k === 3 ? pulse : 1); bandB.scale.setScalar(k === 1 || k === 3 ? pulse : 1);
      ringC.forEach(r => r.scale.setScalar(k === 2 || k === 3 ? pulse : 1));
    });
  }

  // ---------- 2.5 the Monty Hall problem: three doors, game after game, and the tally of stay and switch ----------
  {
    const x0 = ST.monty, dx = d => x0 - 6.4 + d * 2.4, Y = 2.4;
    const dg = asm('doors', root, { title: "Tres puertas", sub: "un auto detrás de una, cabras detrás de las otras dos" });
    const cg = asm('car', root, { title: "El auto", sub: "colocado al azar, cada puerta 1/3" });
    const pg = asm('pick', root, { title: "La primera elección", sub: "luego el presentador, que sabe, abre una puerta con cabra que no elegiste" });
    const hinges = [0, 1, 2].map(d => {
      part(dg, box(1.95, 3.25, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "Marco de la puerta", pos: [dx(d), Y, -0.45] });
      const h = new THREE.Group(); h.position.set(dx(d) - 0.9, Y, 0.06); dg.add(h);
      const door = part(h, box(1.8, 3.1, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: `Puerta ${d + 1}`, pos: [0.9, 0, 0] }); door.userData.home = null;
      labels.push(mark(`${d + 1}`, () => V(dx(d), Y + 2.0, 0)));
      return h;
    });
    const car = block(cg, 'red', "El auto"), goats = [0, 1].map(() => ball(dg, 0.32, 'dark', "Una cabra"));
    const pick = part(pg, box(2.2, 3.5, 0.04, 0.03), { pal: 'blue', tone: 'hi', name: "Primera elección", mat: shadeMat('blue', { opacity: 0.35 }) }); pick.userData.home = null;
    // the tally: the share of games won by staying and by switching
    const B = graphBoard(root, { at: [x0 + 1.6, 0.4, 0], x: [0, 2], y: [0, 1], unit: [1.6, 4.4], grid: [0, 0.1], ticks: [1, 0.2] });
    named(labels, B, { xTicks: false, yName: "proporción de partidas ganadas" });
    const tg = asm('tally', root, { title: "Quedarse o cambiar", sub: "tras muchas partidas: quedarse gana 1/3, cambiar 2/3" });
    const tb = bars(B, tg, 2, { pal: 'red', opacity: 1, name: "Proporción ganada" });
    for (const [x, v] of [[0.5, M.P_STAY], [1.5, M.P_SWITCH]]) setRod(rod(tg, { r: 0.02, pal: 'ink', name: v > 0.5 ? '2/3' : '1/3' }), B.P(x - 0.45, v, 0.2), B.P(x + 0.45, v, 0.2));
    let k = 0, ph = 0;
    labels.push(mark('stay', () => B.P(0.5, 0).add(V(0, -0.35, 0))), mark('switch', () => B.P(1.5, 0).add(V(0, -0.35, 0))),
      small('1/3', () => B.P(2, M.P_STAY).add(V(0.35, 0, 0))), small('2/3', () => B.P(2, M.P_SWITCH).add(V(0.35, 0, 0))),
      live(() => V(dx(1), Y - 2.45, 0), () => { const g = M.GAMES[k]; return `partida ${k + 1}: elección ${g.pick + 1}, el presentador abre ${ph > 0.33 ? g.open + 1 : '…'}${ph > 0.66 ? `, auto detrás de ${g.car + 1}: ${g.switchWins ? "cambiar gana" : "quedarse gana"}` : ''}`; }, 'board'),
      live(() => B.P(1, 1).add(V(0, 0.55, 0)), () => `${k + 1} partidas: quedarse ${M.winsSoFar(k, 'stayWins')}, cambiar ${M.winsSoFar(k, 'switchWins')}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'monty'); k = M.gameIdx(c); ph = M.gamePhase(c);
      const g = M.GAMES[k], goatDoors = [0, 1, 2].filter(d => d !== g.car);
      car.scale.set(1.3, 0.8, 0.5); car.position.set(dx(g.car), Y - 1.05, -0.2);
      goats.forEach((m, i) => m.position.set(dx(goatDoors[i]), Y - 1.2, -0.2));
      pick.position.set(dx(g.pick), Y, 0.2);
      hinges.forEach((h, d) => { const open = d === g.open ? M.smooth((ph - 0.33) / 0.15) : ph > 0.66 ? M.smooth((ph - 0.66) / 0.15) : 0; h.rotation.y = -1.25 * open; });
      tb.set([[0.1, 0.9, M.winsSoFar(k, 'stayWins') / (k + 1)], [1.1, 1.9, M.winsSoFar(k, 'switchWins') / (k + 1)]]);
    });
  }

  // ---------- 2.6 the gambler's ruin: walks between 0 and N, betting $1 on red ----------
  {
    const x0 = ST.ruin, R = M.RUIN, T = 260;
    const B = graphBoard(root, { at: [x0 - 8.2, 0, 0], x: [0, T], y: [0, R.N], unit: [0.052, 0.34], grid: [20, 2], ticks: [40, 4] });
    named(labels, B, { xName: 'bets', yName: 'dollars' });
    const bg = asm('bounds', root, { title: "Los dos extremos", sub: `ruina en $0, o parar en la meta, $${R.N}` });
    setRod(rod(bg, { r: 0.05, pal: 'red', name: "Ruina, $0" }), B.P(0, 0, 0.05), B.P(T, 0, 0.05));
    setRod(rod(bg, { r: 0.05, pal: 'blue', name: `La meta, $${R.N}` }), B.P(0, R.N, 0.05), B.P(T, R.N, 0.05));
    const wg = asm('walks', root, { title: `Cinco apostadores, cada uno empieza con $${R.i}`, sub: `cada apuesta se gana con probabilidad 18/38: rojo en la ruleta` });
    const curves = M.WALKS.map(() => liveCurve(B, wg, { n: 260, r: 0.03, pal: 'ink', tone: 'mid', name: "La fortuna de un apostador" }));
    const heads = M.WALKS.map(w => dot(wg, { r: 0.1, pal: w.at(-1) ? 'blue' : 'red', name: "Ahora" }));
    labels.push(mark(`meta $${R.N}`, () => B.P(T, R.N).add(V(0.9, 0, 0)), "vec blue"), mark("ruina $0", () => B.P(T, 0).add(V(0.85, 0, 0)), "vec red"),
      live(() => B.P(T, R.N / 2).add(V(1.6, 0, 0)), () => `P(llegar a $${R.N}):<br>moneda justa ${M.P_FAIR.toFixed(3)}<br>rojo, 18/38: ${M.P_RED.toFixed(3)}`, 'board'));
    ups.push(s => {
      const t = Math.min(M.ruinT(M.clk(s, 'ruin')), T);
      M.WALKS.forEach((w, i) => {
        const end = Math.min(t, w.length - 1), at = x => { const a = Math.floor(x), u = x - a; return a + 1 < w.length ? w[a] * (1 - u) + w[a + 1] * u : w.at(-1); };
        curves[i].set(at, 0, Math.max(end, 0.01)); putAt(B, heads[i], end, at(end), 0.08);
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
