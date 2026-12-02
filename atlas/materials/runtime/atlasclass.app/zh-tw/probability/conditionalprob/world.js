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
    const panels = [{ key: 'given1', cx: x0 - 3.6, cond: M.atLeastOne, title: "已知：至少有一個女孩", sub: "4 個家庭中剩下 3 個；其中 1 個是 GG" },
      { key: 'given2', cx: x0 + 3.6, cond: M.elderGirl, title: "已知：老大是女孩", sub: "4 個家庭中剩下 2 個；其中 1 個是 GG" }];
    const gg = asm('gg', root, { title: "兩個都是女孩", sub: "所問的事件：GG" });
    const fg = asm('family', root, { title: "一個家庭", sub: "兩個小孩，每個是女孩或男孩的機率都是 1/2，且互相獨立" });
    const rings = [];
    for (const P of panels) {
      const g = asm(P.key, root, { title: P.title, sub: P.sub });
      const at = i => V(P.cx + (i % 2 ? 1.1 : -1.1), 4.4 - (i >> 1) * 1.8, 0);
      M.FAM.forEach((fam, i) => {
        const on = P.cond(fam), isGG = M.both(fam), p = at(i);
        part(isGG ? gg : g, tile, { pal: isGG ? 'red' : on ? 'blue' : 'board', tone: on ? 'mid' : 'faint', name: M.famWord(fam), pos: [p.x, p.y, 0], mat: on ? undefined : shadeMat('board', { opacity: 0.5 }) });
        fam.forEach((girl, j) => part(g, new THREE.SphereGeometry(0.26, 18, 12), { pal: girl ? 'ink' : 'paper', tone: on ? 'mid' : 'faint', name: girl ? "女孩" : "男孩", pos: [p.x + (j ? 0.45 : -0.45), p.y - 0.05, 0.25] }));
        labels.push(small(on ? M.famWord(fam) : `<span style="color:${COLOR.lo}">${M.famWord(fam)}</span>`, () => at(i).add(V(0, -0.98, 0.3))));
      });
      labels.push(mark(P.title.replace('Given: ', 'given '), () => V(P.cx - 2.1, 5.9, 0), 'board'));
      const r = part(fg, box(2.3, 1.8, 0.04, 0.05), { pal: 'ink', tone: 'hi', name: "這個家庭", mat: shadeMat('ink', { opacity: 0.2 }) }); r.userData.home = null;
      rings.push({ r, at });
    }
    labels.push(small("老大，老二&ensp;● 女孩 ○ 男孩", () => V(x0, 6.6, 0)));
    let n = 1;
    const line = (cond, exact) => { const [a, b] = M.share(n, cond); return `${b} 個中有 ${a} 個 GG = ${b ? f3(a / b) : '–'}&ensp;（精確值 ${exact}）`; };
    labels.push(live(() => V(x0 - 3.6, 0.5, 0), () => line(M.atLeastOne, '1/3')), live(() => V(x0 + 3.6, 0.5, 0), () => line(M.elderGirl, '1/2')),
      live(() => V(x0, -0.3, 0), () => `隨機抽出 ${n} 個家庭`, 'board'));
    ups.push(s => {
      n = M.kidsN(M.clk(s, 'kids'));
      const fi = M.FAMS[n - 1];
      rings.forEach(({ r, at }) => { r.position.copy(at(fi)).setZ(0.12); });
    });
  }

  // ---------- 2.2 the law of total probability: a mosaic of the weather, and the late days inside it ----------
  {
    const x0 = ST.mosaic, W = 9.0, H = 6.0, o = V(x0 - 6.2, 0.4, 0), X = u => o.x + u * W, Y = v => o.y + v * H;
    const sg = asm('strips', root, { title: "天氣", sub: "一個分割：晴、雨或雪，寬度為 0.6、0.3、0.1" });
    const lg = asm('late', root, { title: "遲到", sub: "每條長條中，方塊的高等於 P(late | 該天氣)" });
    let u0 = 0;
    M.WX.p.forEach((p, i) => {
      const xa = X(u0), xb = X(u0 + p), h = M.WX.late[i];
      part(sg, box(xb - xa - 0.06, H, 0.06, 0.02), { pal: ['board', 'paper', 'base'][i], tone: 'lo', name: M.WX.names[i], pos: [(xa + xb) / 2, Y(0.5), -0.05] });
      part(lg, box(xb - xa - 0.06, h * H, 0.14, 0.02), { pal: 'red', tone: 'mid', name: `遲到，${M.WX.names[i]}`, pos: [(xa + xb) / 2, Y(h / 2), 0.04] });
      labels.push(mark(`${M.WX.names[i]}<br><span style="font-size:12px">${p}</span>`, () => V((xa + xb) / 2, Y(1) + 0.55, 0)),
        small(`${h}`, () => V((xa + xb) / 2, Y(h) + 0.25, 0.2)),
        mark(`<span style="font-size:12px">${M.JOINT[i].toFixed(3)}</span>`, () => V((xa + xb) / 2, Y(0) - 0.35, 0), "vec red"));
      u0 += p;
    });
    labels.push(small("P(late ∩ weather) = 寬 × 高", () => V(X(0.5), Y(0) - 0.9, 0)),
      mark(grey('P(late | weather)'), () => V(X(0) - 0.4, Y(1) + 0.55, 0), 'board'));
    // days thrown at the square at random: red if late
    const dg = asm('days', root, { title: "天數", sub: "每一天是一個隨機點：它的天氣由所在的長條決定，落在紅色區域就是遲到" });
    const late = swarm(dg, M.DAYS.n, 0.07, 'red', "遲到的一天", 'hi'), ok = swarm(dg, M.DAYS.n, 0.05, 'dark', "準時的一天", 'lo');
    let n = 0;
    labels.push(live(() => V(X(1) + 1.9, Y(0.55), 0), () => `${n} 天<br>遲到 ${M.lateSoFar(n)}：${n ? f3(M.lateSoFar(n) / n) : '–'}<br>P(late) = ${M.P_LATE.toFixed(3)}<br><br>遲到且下雪 ${M.snowLateSoFar(n)}<br>遲到者中：${M.lateSoFar(n) ? f3(M.snowLateSoFar(n) / M.lateSoFar(n)) : '–'}<br>P(snow | late) = ${M.POST[2].toFixed(3)}`, 'board'));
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
    const kinds = [['tp', 'red', "患病，檢測呈陽性", `真陽性：${M.TP}`, 'hi'], ['fn', 'ink', "患病，檢測呈陰性", `偽陰性：${M.FN}`, 'hi'],
      ['fp', 'blue', "健康，檢測呈陽性", `偽陽性：${M.FP}`, 'mid'], ['tn', 'paper', "健康，檢測呈陰性", `真陰性：${M.TN}`, 'faint']];
    const sw = kinds.map(([k, pal, title, sub, tone]) => swarm(asm(k, root, { title, sub }), M.KIND.filter(v => v === kinds.findIndex(q => q[0] === k)).length, S / 2, pal, title, tone));
    labels.push(mark(`${M.TEST.people.toLocaleString('en-US')} 人，其中 ${M.SICK} 人患病`, () => at(0).add(V(-0.1, 0.55, 0)), 'board'),
      small(`<span style="color:${COLOR.red}">●</span> 患病，+ &ensp;● 患病，− &ensp;<span style="color:${COLOR.blue}">●</span> 健康，+ &ensp;○ 健康，−`, () => at(C * 39 + C / 2).add(V(0, -0.65, 0))));
    let u = 0;
    labels.push(live(() => at(C - 1).add(V(1.0, -1.6, 0)), () => u > 0.15 ? `陽性：${M.TP} + ${M.FP} = ${M.TP + M.FP}<br>其中患病：${M.TP}<br>P(sick | +) = ${M.TP}/${M.TP + M.FP} = ${M.PPV.toFixed(3)}` : `P(sick) = ${M.TEST.prev}<br>敏感度 ${M.TEST.sens}<br>特異度 ${M.TEST.spec}`, 'board'));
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
    const tg = asm('outcomesTwo', root, { title: "兩次擲幣", sub: "四種可能性相同的結果" });
    const coin = new THREE.CylinderGeometry(0.34, 0.34, 0.08, 28).rotateX(Math.PI / 2);
    for (const o of M.TWO) {
      const p = at(...o);
      part(tg, box(2.3, 2.3, 0.08, 0.05), { pal: 'paper', tone: 'lo', name: o.map(h => h ? 'H' : 'T').join(''), pos: [p.x, p.y, -0.1] });
      o.forEach((h, j) => part(tg, coin, { pal: h ? 'ink' : 'paper', tone: 'mid', name: h ? "正面" : "反面", pos: [p.x + (j ? 0.45 : -0.45), p.y, 0.05] }));
      labels.push(small(o.map(h => h ? 'H' : 'T').join(''), () => at(...o).add(V(0, -0.75, 0.2))));
    }
    const evs = [['evA', 'red', "A：第一次擲出正面", "左邊那一欄"], ['evB', 'blue', "B：第二次擲出正面", "上面那一列"], ['evC', 'ink', "C：兩次結果相同", "HH 與 TT"]];
    const ov = evs.map(([k, pal, title, sub]) => ({ g: asm(k, root, { title, sub }), pal }));
    const bandA = part(ov[0].g, box(2.5, 5.1, 0.04, 0.05), { pal: 'red', tone: 'hi', name: "事件 A", mat: shadeMat('red', { opacity: 0.25 }), pos: [at(1, 1).x, 3.5, 0.2] });
    const bandB = part(ov[1].g, box(5.1, 2.5, 0.04, 0.05), { pal: 'blue', tone: 'hi', name: "事件 B", mat: shadeMat('blue', { opacity: 0.25 }), pos: [x0 - 0.7, at(1, 1).y, 0.25] });
    const ringC = [[1, 1], [0, 0]].map(o => part(ov[2].g, new THREE.TorusGeometry(1.25, 0.05, 8, 64), { pal: 'ink', tone: 'hi', name: "事件 C", pos: [at(...o).x, at(...o).y, 0.3] }));
    labels.push(mark('A', () => at(1, 1).add(V(0, 1.55, 0)), "vec red"), mark('B', () => at(1, 1).add(V(-1.6, 0, 0)), "vec blue"), mark('C', () => at(0, 0).add(V(1.0, -1.0, 0.3)), 'vec'),
      mark("第一次是 H", () => at(1, 0).add(V(0, -1.6, 0))), mark("第一次是 T", () => at(0, 0).add(V(0, -1.6, 0))));
    const names = ['A', 'B', 'C', "A ∩ B ∩ C"];
    let k = 0;
    labels.push(live(() => V(x0 + 3.6, 3.5, 0), () => [
      'P(A) = 2/4 = 1/2<br>P(A ∩ B) = 1/4 = P(A)P(B)',
      'P(B) = 1/2<br>P(B ∩ C) = 1/4 = P(B)P(C)',
      'P(C) = 1/2<br>P(A ∩ C) = 1/4 = P(A)P(C)',
      "P(A ∩ B ∩ C) = 1/4<br>但 P(A)P(B)P(C) = 1/8"][k] + `<br><br><span style="font-size:12px">lit: ${names[k]}</span>`, 'board'));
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
    const dg = asm('doors', root, { title: "三扇門", sub: "一扇門後是車，另外兩扇後是山羊" });
    const cg = asm('car', root, { title: "車", sub: "隨機放置，每扇門 1/3" });
    const pg = asm('pick', root, { title: "第一次選擇", sub: "接著，知道答案的主持人打開一扇你沒選、後面是山羊的門" });
    const hinges = [0, 1, 2].map(d => {
      part(dg, box(1.95, 3.25, 0.1, 0.02), { pal: 'board', tone: 'lo', name: "門框", pos: [dx(d), Y, -0.45] });
      const h = new THREE.Group(); h.position.set(dx(d) - 0.9, Y, 0.06); dg.add(h);
      const door = part(h, box(1.8, 3.1, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: `${d + 1} 號門`, pos: [0.9, 0, 0] }); door.userData.home = null;
      labels.push(mark(`${d + 1}`, () => V(dx(d), Y + 2.0, 0)));
      return h;
    });
    const car = block(cg, 'red', "車"), goats = [0, 1].map(() => ball(dg, 0.32, 'dark', "山羊"));
    const pick = part(pg, box(2.2, 3.5, 0.04, 0.03), { pal: 'blue', tone: 'hi', name: "第一次選擇", mat: shadeMat('blue', { opacity: 0.35 }) }); pick.userData.home = null;
    // the tally: the share of games won by staying and by switching
    const B = graphBoard(root, { at: [x0 + 1.6, 0.4, 0], x: [0, 2], y: [0, 1], unit: [1.6, 4.4], grid: [0, 0.1], ticks: [1, 0.2] });
    named(labels, B, { xTicks: false, yName: "獲勝局數的比例" });
    const tg = asm('tally', root, { title: "不換或換門", sub: "玩很多局之後：不換贏 1/3，換門贏 2/3" });
    const tb = bars(B, tg, 2, { pal: 'red', opacity: 1, name: "獲勝比例" });
    for (const [x, v] of [[0.5, M.P_STAY], [1.5, M.P_SWITCH]]) setRod(rod(tg, { r: 0.02, pal: 'ink', name: v > 0.5 ? '2/3' : '1/3' }), B.P(x - 0.45, v, 0.2), B.P(x + 0.45, v, 0.2));
    let k = 0, ph = 0;
    labels.push(mark('stay', () => B.P(0.5, 0).add(V(0, -0.35, 0))), mark('switch', () => B.P(1.5, 0).add(V(0, -0.35, 0))),
      small('1/3', () => B.P(2, M.P_STAY).add(V(0.35, 0, 0))), small('2/3', () => B.P(2, M.P_SWITCH).add(V(0.35, 0, 0))),
      live(() => V(dx(1), Y - 2.45, 0), () => { const g = M.GAMES[k]; return `第 ${k + 1} 局：選 ${g.pick + 1} 號門，主持人打開 ${ph > 0.33 ? g.open + 1 : '…'} 號門${ph > 0.66 ? `，車在 ${g.car + 1} 號門後：${g.switchWins ? "換門贏" : "不換贏"}` : ''}`; }, 'board'),
      live(() => B.P(1, 1).add(V(0, 0.55, 0)), () => `${k + 1} 局：不換 ${M.winsSoFar(k, 'stayWins')}，換門 ${M.winsSoFar(k, 'switchWins')}`, 'board'));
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
    const bg = asm('bounds', root, { title: "兩端", sub: `在 $0 破產，或在目標 $${R.N} 停止` });
    setRod(rod(bg, { r: 0.05, pal: 'red', name: "破產，$0" }), B.P(0, 0, 0.05), B.P(T, 0, 0.05));
    setRod(rod(bg, { r: 0.05, pal: 'blue', name: `目標，$${R.N}` }), B.P(0, R.N, 0.05), B.P(T, R.N, 0.05));
    const wg = asm('walks', root, { title: `五位賭徒，每位從 $${R.i} 開始`, sub: `每次下注獲勝的機率是 18/38：輪盤押紅色` });
    const curves = M.WALKS.map(() => liveCurve(B, wg, { n: 260, r: 0.03, pal: 'ink', tone: 'mid', name: "賭徒的財富" }));
    const heads = M.WALKS.map(w => dot(wg, { r: 0.1, pal: w.at(-1) ? 'blue' : 'red', name: "現在" }));
    labels.push(mark(`目標 $${R.N}`, () => B.P(T, R.N).add(V(0.9, 0, 0)), "vec blue"), mark("破產 $0", () => B.P(T, 0).add(V(0.85, 0, 0)), "vec red"),
      live(() => B.P(T, R.N / 2).add(V(1.6, 0, 0)), () => `P(到達 $${R.N})：<br>公平硬幣 ${M.P_FAIR.toFixed(3)}<br>紅色，18/38：${M.P_RED.toFixed(3)}`, 'board'));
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
