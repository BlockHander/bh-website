// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "7장", title: "마찰", sub: "꼭 필요한 만큼만 되밀어 주는 힘",
    body: `
      <p class="lede">블록을 판 위에 올려놓고 판을 기울여 보자. 한동안은 아무 일도 일어나지 않는다. 표면이 경사면을 따라 블록을 붙잡을 만큼만 되밀어 주기 때문이다. 그러다 갑자기 미끄러진다.</p>
      <p>이것이 <b>건조 마찰</b>이다. 블록이 버티는 동안 마찰력 <i>F</i>는 평형에 필요한 만큼이며, 수직항력 <i>N</i>이 정하는 한계까지 커질 수 있다.</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub>는 <b>정지마찰계수</b>이고, 이미 미끄러지고 있는 면의 <i>μ</i><sub>k</sub>(운동마찰계수)는 보통 약 4분의 1 작다. 둘 다 접촉 넓이와는 관계없다. 나무와 나무는 약 0.3에서 0.7이다.</p>
      <p>경사면에서 <i>F</i> = <i>W</i> sin <i>θ</i>, <i>N</i> = <i>W</i> cos <i>θ</i>이다. <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>이 되면 미끄러지기 시작하며, 이때의 각이 <b>정지마찰각</b>이다.</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>이 ${TI.m} kg 블록(<i>W</i> = ${f(TI.W)} N)은 <i>μ</i><sub>s</sub> = ${TI.mus}이므로 무게와 상관없이 ${f(TI.phi, 1)}°에서 미끄러진다. 이때 <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N, <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N으로 정확히 한계에 해당한다.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "마찰각까지 기울어지는 경사면 위의 블록",
  },
  {
    kicker: '7.1', title: "미끄러짐인가 넘어짐인가", sub: "평형을 잃는 두 가지 방식",
    body: `
      <p class="lede">상자를 옆에서 밀면 두 가지 방식으로 무너질 수 있다. <b>미끄러지거나</b>, 앞쪽 모서리를 축으로 <b>넘어진다</b>. 각각에 필요한 힘을 구하면 더 작은 쪽이 일어난다.</p>
      <p>이 상자는 무게 ${TP.W} N, 너비 ${TP.b} m이고, 옆면을 따라 ${TP.h} m 높이에서 밀리며 <i>μ</i><sub>s</sub> = ${TP.mus}이다.</p>
      <p><b>미끄러짐:</b> <i>N</i> = <i>W</i>이고, 마찰이 한계에 이르는 때는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>넘어짐:</b> 넘어지기 직전에는 바닥이 앞쪽 모서리에서만 닿으므로 <i>N</i>과 <i>F</i>가 그곳에 작용한다. 그 모서리에 대한 모멘트는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N이 먼저 오므로 미끄러진다. <i>N</i>을 보자. 미는 힘이 커지면 그 작용선이 앞쪽으로 <i>x</i> = <i>Ph</i>/<i>W</i>만큼 이동하여 200 N에서 ${f(TP.Pslip * TP.h / TP.W, 2)} m에 이르고, 이는 아직 반폭 0.5 m 안쪽이다.</p>
      <p>${TP.hEq} m보다 높은 곳을 밀면 넘어지는 데 필요한 힘이 200 N 아래로 내려가며, 그러면 먼저 넘어진다. 키 큰 상자를 낮게 밀어야 하는 이유이다.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "옆에서 밀리는 상자",
  },
  {
    kicker: '7.2', title: "기대어 세운 사다리", sub: "얼마나 눕혀야 미끄러지는가?",
    body: `
      <p class="lede">무게 ${LA.W} N, 길이 ${LA.L} m인 사다리가 매끄러운 벽에 기대어 있다. 벽은 수직으로만 밀 수 있으므로 사다리 아래쪽이 미끄러져 나가지 않게 하는 것은 바닥의 마찰뿐이다.</p>
      <p>식 세 개에 미지수 세 개이다. 아래쪽의 <i>N</i><sub>A</sub>와 <i>F</i><sub>A</sub>, 벽의 <i>N</i><sub>B</sub>.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>75°에서 아래쪽에 필요한 힘은 바닥이 줄 수 있는 ${f(at75.Fmax, 0)} N 중 ${f(at75.F)} N뿐이다(<i>μ</i> = ${LA.mu}). 더 눕히면 필요한 힘이 커지고, 다음 조건에서 한계와 같아진다.</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>길이와 무게는 약분되어 사라지고, 각은 <i>μ</i>만으로 정해진다. 실제 사다리는 75° 부근(밑으로 1, 높이로 4)에 세우므로 한계에서 한참 멀다.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "미끄러질 때까지 눕혀지는 사다리",
  },
  {
    kicker: '7.3', title: "쐐기", sub: "작은 힘으로 큰 것을 들어 올린다",
    body: `
      <p class="lede"><b>쐐기</b>는 옆으로 미는 힘을 큰 들어 올리는 힘으로 바꾼다. 여기서는 ${WE.a}° 쐐기를 매끄러운 수직 가이드에 갇힌 ${WE.W} kN 블록 밑으로 밀어 넣는다. 쐐기의 두 면 모두 <i>μ</i><sub>s</sub> = ${WE.mu}이다.</p>
      <p>블록과 쐐기를 따로 그린다. 각 면의 마찰은 일어나려는 미끄러짐을 방해한다. 블록만 보고 수직 방향으로 정리하면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>쐐기의 수직 방향에서 바닥의 <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN이 나오고, 수평 방향에서는 쐐기가 받는 미는 힘이 나온다.</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>면이 매끄럽다면 ${f(WE.P0, 2)} kN이면 되므로, 힘의 대부분을 마찰이 소모한다. 하지만 마찰은 그만큼 돌려준다. 미는 힘을 거두어도 쐐기는 그대로 있다. 빼내려면 ${f(-WE.Pout, 2)} kN으로 당겨야 한다. 쐐기는 <b>자기 잠김</b> 상태이며, 문 받침이 작동하는 이유가 이것이다.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "가이드 안의 블록 밑으로 밀려 들어가는 쐐기",
  },
  {
    kicker: '7.4', title: "벨트 마찰", sub: "한 바퀴마다 붙잡는 힘이 배가된다",
    body: `
      <p class="lede">밧줄을 기둥에 감고 당겨 보자. 감긴 곳의 모든 점에서 마찰이 조금씩 붙잡아 주므로 장력은 감긴 길이를 따라 변한다. 이 작은 몫들을 모두 더하면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub>는 더 큰 장력으로, 밧줄이 미끄러지려는 쪽의 장력이고 <i>β</i>는 감긴 각을 <b>라디안</b>으로 나타낸 값이다. 기둥의 반지름은 식에 나타나지 않는다.</p>
      ${tbl(['wrap', "<i>β</i>", "붙잡는 힘 <i>T</i><sub>1</sub>"], [["반 바퀴", 'π', `${f(M.holdOf(Math.PI))} N`], ["한 바퀴", '2π', `${f(M.BELT_1)} N`], ["한 바퀴 반", '3π', `${f(M.BELT_15)} N`]])}
      <p>하중이 ${BE.T2} N이고 <i>μ</i> = ${BE.mu}이면, 반 바퀴마다 붙잡는 힘이 <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}로 나뉜다. 몇 바퀴만 감으면 사람 손으로도 배를 붙잡을 수 있다. 선원의 클리트나 부두의 계선주가 작동하는 원리이다. 같은 법칙이 벨트가 미끄러지기 전에 도르래를 얼마나 세게 돌릴 수 있는지도 정한다.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "기둥에 감긴 밧줄",
  },
];

export const PLATES = {
  tilt: { text: "마찰력(빨강)은 기울기에 따라 커지다가 마찰각에서 한계 μsN에 이른다.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["필요한 <i>F</i>", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["미끄러지는 각", `${f(TI.phi)}°`]]; } },
  tip: { text: "미는 힘이 커질수록 수직항력이 앞쪽 모서리로 이동한다. 마찰이 먼저 한계에 이른다.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["미끄러지는 각", `${f(TP.Pslip, 0)} N`], ["끝단 속력", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "아래쪽에 필요한 마찰력(빨강)과 한계 μN(표시)을 비교한 것. 둘은 59°에서 만난다.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["필요한 <i>F</i><sub>A</sub>", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "블록과 쐐기, 미끄러지는 세 면 모두에서 마찰이 운동을 방해한다.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["빼내는 데 필요한 힘", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "밧줄, 기둥, 하중. 1라디안 감길 때마다 붙잡는 힘이 e^(−0.3)배로 줄어든다.",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
