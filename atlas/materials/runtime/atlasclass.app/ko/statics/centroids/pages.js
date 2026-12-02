// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "8장", title: "도심", sub: "물체가 균형을 이루는 곳",
    body: `
      <p class="lede">물체의 모든 부분에는 무게가 있지만, 평형을 따질 때는 그 전부를 하나의 힘, 즉 <b>무게중심</b> <i>G</i>에 작용하는 전체 무게로 바꿀 수 있다.</p>
      <p>두께와 재질이 균일한 평판에서 <i>G</i>는 넓이의 평균 위치인 넓이의 <b>도심</b>이다.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>판을 핀에 매달면 <i>G</i>가 핀 바로 아래에 올 때까지 돌아간다. 다른 위치라면 무게가 핀에 대해 모멘트를 만들기 때문이다. 연직선을 긋고, 다른 구멍에 매달아 다시 그으면 두 선이 <i>G</i>에서 만난다.</p>
      <p>이 L자 판은 변의 길이가 ${LP.a} m이고 폭이 ${LP.t} m이다. 이를 세로 부분(${f(LP.parts[0].A, 2)} m²)과 밑 부분(${f(LP.parts[1].A, 2)} m²)으로 나누면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>그리고 대칭에 의해 <i>ȳ</i> = ${f(LP.y, 3)} m이다. 이 점은 모서리의 빈 곳, 즉 금속 바깥에 있다. 도심이 반드시 물체 안에 있을 필요는 없다.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "두 구멍에 매단 L자 판",
  },
  {
    kicker: '8.1', title: "적분으로 구하는 도심", sub: "얇은 띠를 더한다",
    body: `
      <p class="lede">곡선이나 비스듬한 모서리가 있을 때는 넓이를 얇은 띠로 잘라 합을 적분으로 바꾼다.</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>밑변 <i>b</i>, 높이 <i>h</i>인 삼각형에서 높이 <i>y</i>에 있는 띠의 너비는 <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>이므로 d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>이다.</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>삼각형의 모양과 상관없이 밑에서 3분의 1 높이에 있다. 밑변 근처의 넓은 띠가 평균을 아래로 끌어당기기 때문이다.</p>
      <p>반지름 <i>r</i>인 반원에 같은 적분을 하면 지름 위로 <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i>이다. 공학자는 두 번 적분하는 일이 드물다. 표준 도형의 도심은 표에 나와 있고, 조합 단면은 이를 이용해 구한다.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "얇은 띠가 쓸고 지나가는 삼각형",
  },
  {
    kicker: '8.2', title: "조합 단면", sub: "이미 아는 도형들",
    body: `
      <p class="lede">대부분의 단면은 직사각형, 삼각형, 원으로 이루어져 있다. 각 도형의 넓이와 도심을 구한 뒤 가중평균을 낸다. 구멍은 <b>음의 넓이</b>로 센다.</p>
      <p>이 T형 단면은 ${TS.fw} × ${TS.ft} mm 플랜지가 ${TS.ww} × ${TS.wh} mm 웨브 위에 놓인 모양이다. <i>ỹ</i>는 밑에서부터 잰다.</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>대칭이므로 <i>x̄</i>는 웨브의 중심선 위에 있다. 두 부분의 넓이가 같으므로 도심은 두 부분의 도심 한가운데에 있다.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "분해한 T형 단면",
  },
  {
    kicker: '8.3', title: "넓이의 관성모멘트", sub: "넓이가 축에서 얼마나 퍼져 있는가",
    body: `
      <p class="lede">보는 재료를 늘이고 누르면서 휨에 저항하는데, 휨축에서 먼 재료일수록 훨씬 더 큰 역할을 한다. 이를 나타내는 양이 <b>단면 2차 모멘트</b>, 곧 넓이의 관성모멘트이다.</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>각 띠는 축까지의 거리 <i>y</i>의 제곱만큼 기여한다. 너비 <i>b</i>, 높이 <i>h</i>인 직사각형에서 도심을 지나는 축에 대해서는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>${PK.b} × ${PK.h} mm 판자를 눕히면 <i>Ī</i> = ${e6(PK.flat)} mm⁴이다. 모로 세우면 <i>Ī</i> = ${e6(PK.edge)} mm⁴로 ${f(PK.edge / PK.flat, 0)}배이며, 이는 200/50의 제곱이다. 마루 장선을 모로 세우는 이유가 이것이다.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "눕힌 상태에서 모로 세운 판자",
  },
  {
    kicker: '8.4', title: "평행축 정리", sub: "관성모멘트 옮기기",
    body: `
      <p class="lede">표에는 각 도형의 자기 도심축에 대한 <i>Ī</i>가 나와 있다. 이를 거리 <i>d</i>만큼 떨어진 평행한 축으로 옮기려면 다음과 같이 한다.</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p><i>Ad</i>² 항은 결코 음수가 아니므로 <i>I</i>는 도심축에 대해 가장 작다.</p>
      <p>8.2의 T형 단면을 80 mm 높이에 있는 자기 도심축에 대해 보자. 각 부분은 그 축에서 ${f(Math.abs(WEB.d), 0)} mm 떨어져 있다.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>플랜지 자신의 <i>Ī</i>는 매우 작지만 축에서 멀리 떨어져 있으므로 <i>Ad</i>² 항이 거의 모든 몫을 한다.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "부분별로 본 T형 단면",
  },
  {
    kicker: '8.5', title: "회전반지름", sub: "그리고 보를 I형으로 만드는 이유",
    body: `
      <p class="lede"><b>회전반지름</b>은 단면을 하나의 수로 압축한 것이다. 모든 넓이를 얇은 띠로 모았을 때 같은 <i>I</i>를 갖게 되는 거리이다.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>강철 ${IB.A} mm²를 생각하자. 한 변이 ${f(SQ.s)} mm인 속이 찬 정사각형 막대라면 <i>I</i> = ${e6(SQ.I)} mm⁴이고 <i>k</i> = ${f(SQ.k)} mm이다. 이를 높이 ${IB.hw + 2 * IB.tf} mm, 플랜지 ${IB.bf} × ${IB.tf} mm, 웨브 ${IB.tw} mm인 I형 보로 바꾸면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>같은 강철인데 휘기 어려움이 ${f(IB.ratio)}배가 되고 <i>k</i> = ${f(IB.k)} mm이다. 플랜지는 휨응력이 가장 큰 곳에 있고, 웨브는 둘 사이를 벌려 줄 뿐이다.</p>
      <p>재료역학에서 <i>k</i>는 기둥이 얼마나 가느다란지, 따라서 얼마나 쉽게 좌굴하는지도 결정한다.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "I형 보로 바뀐 정사각형 막대",
  },
];

export const PLATES = {
  cg: { text: "어느 구멍에 매달아도 판은 도심 G가 핀 아래에 올 때까지 돌아간다.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "높이 y에 있는 띠 하나 dA, 밑에서 꼭짓점까지 더하면 평균 높이는 h/3이다.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["띠의 너비", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "웨브와 플랜지로 나눈 T형, 각각의 도심이 있고 합치면 80 mm 높이에 있다.",
    facts: () => [['web', `${WEB.y} mm에서 ${WEB.A} mm²`], ['flange', `${FL.y} mm에서 ${FL.A} mm²`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "축은 그대로이고, 판자를 돌리면 넓이가 축에서 멀어진다.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["모로 세움", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "각 부분의 자기 도심축과, T의 도심축으로부터의 거리 d.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "같은 넓이의 강철, 플랜지가 축에서 멀리 옮겨졌다.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
