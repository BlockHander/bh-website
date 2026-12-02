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
    const panels = [{ key: 'given1', cx: x0 - 3.6, cond: M.atLeastOne, title: "Diketahui: setidaknya satu perempuan", sub: "3 dari 4 keluarga tersisa; 1 adalah GG" },
      { key: 'given2', cx: x0 + 3.6, cond: M.elderGirl, title: "Diketahui: kakaknya perempuan", sub: "2 dari 4 keluarga tersisa; 1 adalah GG" }];
    const gg = asm('gg', root, { title: "Kedua perempuan", sub: "kejadian yang ditanyakan: GG" });
    const fg = asm('family', root, { title: "Satu keluarga", sub: "dua anak, masing-masing perempuan atau laki-laki dengan peluang 1/2, secara saling bebas" });
    const rings = [];
    for (const P of panels) {
      const g = asm(P.key, root, { title: P.title, sub: P.sub });
      const at = i => V(P.cx + (i % 2 ? 1.1 : -1.1), 4.4 - (i >> 1) * 1.8, 0);
      M.FAM.forEach((fam, i) => {
        const on = P.cond(fam), isGG = M.both(fam), p = at(i);
        part(isGG ? gg : g, tile, { pal: isGG ? 'red' : on ? 'blue' : 'board', tone: on ? 'mid' : 'faint', name: M.famWord(fam), pos: [p.x, p.y, 0], mat: on ? undefined : shadeMat('board', { opacity: 0.5 }) });
        fam.forEach((girl, j) => part(g, new THREE.SphereGeometry(0.26, 18, 12), { pal: girl ? 'ink' : 'paper', tone: on ? 'mid' : 'faint', name: girl ? "Perempuan" : "Laki-laki", pos: [p.x + (j ? 0.45 : -0.45), p.y - 0.05, 0.25] }));
        labels.push(small(on ? M.famWord(fam) : `<span style="color:${COLOR.lo}">${M.famWord(fam)}</span>`, () => at(i).add(V(0, -0.98, 0.3))));
      });
      labels.push(mark(P.title.replace('Given: ', 'given '), () => V(P.cx - 2.1, 5.9, 0), 'board'));
      const r = part(fg, box(2.3, 1.8, 0.04, 0.05), { pal: 'ink', tone: 'hi', name: "Keluarga ini", mat: shadeMat('ink', { opacity: 0.2 }) }); r.userData.home = null;
      rings.push({ r, at });
    }
    labels.push(small("kakak, adik&ensp;● perempuan ○ laki-laki", () => V(x0, 6.6, 0)));
    let n = 1;
    const line = (cond, exact) => { const [a, b] = M.share(n, cond); return `GG ${a} dari ${b} = ${b ? f3(a / b) : '–'}&ensp;(eksak ${exact})`; };
    labels.push(live(() => V(x0 - 3.6, 0.5, 0), () => line(M.atLeastOne, '1/3')), live(() => V(x0 + 3.6, 0.5, 0), () => line(M.elderGirl, '1/2')),
      live(() => V(x0, -0.3, 0), () => `${n} keluarga diundi secara acak`, 'board'));
    ups.push(s => {
      n = M.kidsN(M.clk(s, 'kids'));
      const fi = M.FAMS[n - 1];
      rings.forEach(({ r, at }) => { r.position.copy(at(fi)).setZ(0.12); });
    });
  }

  // ---------- 2.2 the law of total probability: a mosaic of the weather, and the late days inside it ----------
  {
    const x0 = ST.mosaic, W = 9.0, H = 6.0, o = V(x0 - 6.2, 0.4, 0), X = u => o.x + u * W, Y = v => o.y + v * H;
    const sg = asm('strips', root, { title: "Cuaca", sub: "sebuah partisi: cerah, hujan, atau salju, lebar 0.6, 0.3, 0.1" });
    const lg = asm('late', root, { title: "Terlambat", sub: "pada tiap lajur, blok setinggi P(terlambat | cuaca itu)" });
    let u0 = 0;
    M.WX.p.forEach((p, i) => {
      const xa = X(u0), xb = X(u0 + p), h = M.WX.late[i];
      part(sg, box(xb - xa - 0.06, H, 0.06, 0.02), { pal: ['board', 'paper', 'base'][i], tone: 'lo', name: M.WX.names[i], pos: [(xa + xb) / 2, Y(0.5), -0.05] });
      part(lg, box(xb - xa - 0.06, h * H, 0.14, 0.02), { pal: 'red', tone: 'mid', name: `Terlambat, ${M.WX.names[i]}`, pos: [(xa + xb) / 2, Y(h / 2), 0.04] });
      labels.push(mark(`${M.WX.names[i]}<br><span style="font-size:12px">${p}</span>`, () => V((xa + xb) / 2, Y(1) + 0.55, 0)),
        small(`${h}`, () => V((xa + xb) / 2, Y(h) + 0.25, 0.2)),
        mark(`<span style="font-size:12px">${M.JOINT[i].toFixed(3)}</span>`, () => V((xa + xb) / 2, Y(0) - 0.35, 0), "vec red"));
      u0 += p;
    });
    labels.push(small("P(terlambat ∩ cuaca) = lebar × tinggi", () => V(X(0.5), Y(0) - 0.9, 0)),
      mark(grey('P(late | weather)'), () => V(X(0) - 0.4, Y(1) + 0.55, 0), 'board'));
    // days thrown at the square at random: red if late
    const dg = asm('days', root, { title: "Hari", sub: "masing-masing titik acak: cuacanya adalah lajurnya, terlambat jika jatuh di merah" });
    const late = swarm(dg, M.DAYS.n, 0.07, 'red', "Hari terlambat", 'hi'), ok = swarm(dg, M.DAYS.n, 0.05, 'dark', "Hari tepat waktu", 'lo');
    let n = 0;
    labels.push(live(() => V(X(1) + 1.9, Y(0.55), 0), () => `${n} hari<br>terlambat ${M.lateSoFar(n)}: ${n ? f3(M.lateSoFar(n) / n) : '–'}<br>P(terlambat) = ${M.P_LATE.toFixed(3)}<br><br>terlambat dan salju ${M.snowLateSoFar(n)}<br>dari yang terlambat: ${M.lateSoFar(n) ? f3(M.snowLateSoFar(n) / M.lateSoFar(n)) : '–'}<br>P(salju | terlambat) = ${M.POST[2].toFixed(3)}`, 'board'));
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
    const kinds = [['tp', 'red', "Sakit, dites positif", `positif benar: ${M.TP}`, 'hi'], ['fn', 'ink', "Sakit, dites negatif", `negatif palsu: ${M.FN}`, 'hi'],
      ['fp', 'blue', "Sehat, dites positif", `positif palsu: ${M.FP}`, 'mid'], ['tn', 'paper', "Sehat, dites negatif", `negatif benar: ${M.TN}`, 'faint']];
    const sw = kinds.map(([k, pal, title, sub, tone]) => swarm(asm(k, root, { title, sub }), M.KIND.filter(v => v === kinds.findIndex(q => q[0] === k)).length, S / 2, pal, title, tone));
    labels.push(mark(`${M.TEST.people.toLocaleString('en-US')} orang, ${M.SICK} di antaranya sakit`, () => at(0).add(V(-0.1, 0.55, 0)), 'board'),
      small(`<span style="color:${COLOR.red}">●</span> sakit, + &ensp;● sakit, − &ensp;<span style="color:${COLOR.blue}">●</span> sehat, + &ensp;○ sehat, −`, () => at(C * 39 + C / 2).add(V(0, -0.65, 0))));
    let u = 0;
    labels.push(live(() => at(C - 1).add(V(1.0, -1.6, 0)), () => u > 0.15 ? `positif: ${M.TP} + ${M.FP} = ${M.TP + M.FP}<br>yang sakit di antaranya: ${M.TP}<br>P(sakit | +) = ${M.TP}/${M.TP + M.FP} = ${M.PPV.toFixed(3)}` : `P(sakit) = ${M.TEST.prev}<br>sensitivitas ${M.TEST.sens}<br>spesifisitas ${M.TEST.spec}`, 'board'));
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
    const tg = asm('outcomesTwo', root, { title: "Dua lemparan", sub: "empat hasil yang sama mungkin" });
    const coin = new THREE.CylinderGeometry(0.34, 0.34, 0.08, 28).rotateX(Math.PI / 2);
    for (const o of M.TWO) {
      const p = at(...o);
      part(tg, box(2.3, 2.3, 0.08, 0.05), { pal: 'paper', tone: 'lo', name: o.map(h => h ? 'H' : 'T').join(''), pos: [p.x, p.y, -0.1] });
      o.forEach((h, j) => part(tg, coin, { pal: h ? 'ink' : 'paper', tone: 'mid', name: h ? "Gambar" : "Angka", pos: [p.x + (j ? 0.45 : -0.45), p.y, 0.05] }));
      labels.push(small(o.map(h => h ? 'H' : 'T').join(''), () => at(...o).add(V(0, -0.75, 0.2))));
    }
    const evs = [['evA', 'red', "A: lemparan pertama muncul kepala", "kolom kiri"], ['evB', 'blue', "B: lemparan kedua muncul kepala", "baris atas"], ['evC', 'ink', "C: kedua lemparan sama", "HH dan TT"]];
    const ov = evs.map(([k, pal, title, sub]) => ({ g: asm(k, root, { title, sub }), pal }));
    const bandA = part(ov[0].g, box(2.5, 5.1, 0.04, 0.05), { pal: 'red', tone: 'hi', name: "Kejadian A", mat: shadeMat('red', { opacity: 0.25 }), pos: [at(1, 1).x, 3.5, 0.2] });
    const bandB = part(ov[1].g, box(5.1, 2.5, 0.04, 0.05), { pal: 'blue', tone: 'hi', name: "Kejadian B", mat: shadeMat('blue', { opacity: 0.25 }), pos: [x0 - 0.7, at(1, 1).y, 0.25] });
    const ringC = [[1, 1], [0, 0]].map(o => part(ov[2].g, new THREE.TorusGeometry(1.25, 0.05, 8, 64), { pal: 'ink', tone: 'hi', name: "Kejadian C", pos: [at(...o).x, at(...o).y, 0.3] }));
    labels.push(mark('A', () => at(1, 1).add(V(0, 1.55, 0)), "vec red"), mark('B', () => at(1, 1).add(V(-1.6, 0, 0)), "vec blue"), mark('C', () => at(0, 0).add(V(1.0, -1.0, 0.3)), 'vec'),
      mark("lemparan pertama H", () => at(1, 0).add(V(0, -1.6, 0))), mark("lemparan pertama T", () => at(0, 0).add(V(0, -1.6, 0))));
    const names = ['A', 'B', 'C', "A ∩ B ∩ C"];
    let k = 0;
    labels.push(live(() => V(x0 + 3.6, 3.5, 0), () => [
      'P(A) = 2/4 = 1/2<br>P(A ∩ B) = 1/4 = P(A)P(B)',
      'P(B) = 1/2<br>P(B ∩ C) = 1/4 = P(B)P(C)',
      'P(C) = 1/2<br>P(A ∩ C) = 1/4 = P(A)P(C)',
      "P(A ∩ B ∩ C) = 1/4<br>tetapi P(A)P(B)P(C) = 1/8"][k] + `<br><br><span style="font-size:12px">lit: ${names[k]}</span>`, 'board'));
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
    const dg = asm('doors', root, { title: "Tiga pintu", sub: "mobil di balik satu pintu, kambing di balik dua pintu lainnya" });
    const cg = asm('car', root, { title: "Mobil", sub: "ditempatkan secara acak, tiap pintu 1/3" });
    const pg = asm('pick', root, { title: "Pilihan pertama", sub: "lalu pembawa acara, yang tahu, membuka pintu kambing yang tidak kamu pilih" });
    const hinges = [0, 1, 2].map(d => {
      part(dg, box(1.95, 3.25, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "Kusen pintu", pos: [dx(d), Y, -0.45] });
      const h = new THREE.Group(); h.position.set(dx(d) - 0.9, Y, 0.06); dg.add(h);
      const door = part(h, box(1.8, 3.1, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: `Pintu ${d + 1}`, pos: [0.9, 0, 0] }); door.userData.home = null;
      labels.push(mark(`${d + 1}`, () => V(dx(d), Y + 2.0, 0)));
      return h;
    });
    const car = block(cg, 'red', "Mobil"), goats = [0, 1].map(() => ball(dg, 0.32, 'dark', "Seekor kambing"));
    const pick = part(pg, box(2.2, 3.5, 0.04, 0.03), { pal: 'blue', tone: 'hi', name: "Pilihan pertama", mat: shadeMat('blue', { opacity: 0.35 }) }); pick.userData.home = null;
    // the tally: the share of games won by staying and by switching
    const B = graphBoard(root, { at: [x0 + 1.6, 0.4, 0], x: [0, 2], y: [0, 1], unit: [1.6, 4.4], grid: [0, 0.1], ticks: [1, 0.2] });
    named(labels, B, { xTicks: false, yName: "porsi permainan yang dimenangkan" });
    const tg = asm('tally', root, { title: "Bertahan atau berganti", sub: "dalam banyak permainan: bertahan menang 1/3, berganti 2/3" });
    const tb = bars(B, tg, 2, { pal: 'red', opacity: 1, name: "Porsi kemenangan" });
    for (const [x, v] of [[0.5, M.P_STAY], [1.5, M.P_SWITCH]]) setRod(rod(tg, { r: 0.02, pal: 'ink', name: v > 0.5 ? '2/3' : '1/3' }), B.P(x - 0.45, v, 0.2), B.P(x + 0.45, v, 0.2));
    let k = 0, ph = 0;
    labels.push(mark('stay', () => B.P(0.5, 0).add(V(0, -0.35, 0))), mark('switch', () => B.P(1.5, 0).add(V(0, -0.35, 0))),
      small('1/3', () => B.P(2, M.P_STAY).add(V(0.35, 0, 0))), small('2/3', () => B.P(2, M.P_SWITCH).add(V(0.35, 0, 0))),
      live(() => V(dx(1), Y - 2.45, 0), () => { const g = M.GAMES[k]; return `permainan ${k + 1}: pilih ${g.pick + 1}, pembawa acara membuka ${ph > 0.33 ? g.open + 1 : '…'}${ph > 0.66 ? `, mobil di balik ${g.car + 1}: ${g.switchWins ? "berganti menang" : "bertahan menang"}` : ''}`; }, 'board'),
      live(() => B.P(1, 1).add(V(0, 0.55, 0)), () => `${k + 1} permainan: bertahan ${M.winsSoFar(k, 'stayWins')}, berganti ${M.winsSoFar(k, 'switchWins')}`, 'board'));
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
    const bg = asm('bounds', root, { title: "Kedua ujung", sub: `bangkrut di $0, atau berhenti di target, $${R.N}` });
    setRod(rod(bg, { r: 0.05, pal: 'red', name: "Bangkrut, $0" }), B.P(0, 0, 0.05), B.P(T, 0, 0.05));
    setRod(rod(bg, { r: 0.05, pal: 'blue', name: `Target, $${R.N}` }), B.P(0, R.N, 0.05), B.P(T, R.N, 0.05));
    const wg = asm('walks', root, { title: `Lima penjudi, masing-masing mulai dengan $${R.i}`, sub: `setiap taruhan dimenangkan dengan peluang 18/38: merah di roulette` });
    const curves = M.WALKS.map(() => liveCurve(B, wg, { n: 260, r: 0.03, pal: 'ink', tone: 'mid', name: "Kekayaan seorang penjudi" }));
    const heads = M.WALKS.map(w => dot(wg, { r: 0.1, pal: w.at(-1) ? 'blue' : 'red', name: "Sekarang" }));
    labels.push(mark(`target $${R.N}`, () => B.P(T, R.N).add(V(0.9, 0, 0)), "vec blue"), mark("bangkrut $0", () => B.P(T, 0).add(V(0.85, 0, 0)), "vec red"),
      live(() => B.P(T, R.N / 2).add(V(1.6, 0, 0)), () => `P(mencapai $${R.N}):<br>koin adil ${M.P_FAIR.toFixed(3)}<br>merah, 18/38: ${M.P_RED.toFixed(3)}`, 'board'));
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
