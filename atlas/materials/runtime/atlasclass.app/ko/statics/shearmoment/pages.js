// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "6단원", title: "내력", sub: "보를 안에서 붙잡아 주는 것",
    body: `
      <p class="lede">지지 반력은 보를 제자리에 붙잡아 둔다. 보를 설계하려면 보의 각 부분이 이웃한 부분에 무엇을 하는지, 곧 <b>내력</b>을 알아야 한다.</p>
      <p>보를 아무 단면에서나 자른다. 각 조각은 평형을 이루는 물체이므로 절단면은 그것과 균형을 이루는 것을 모두 받아야 한다. 보를 따르는 <b>축력</b> <i>N</i>, 보에 수직인 <b>전단력</b> <i>V</i>, 그리고 <b>굽힘모멘트</b> <i>M</i>이다. 반대쪽 면에서는 이들이 크기가 같고 방향이 반대이다(뉴턴의 제3법칙).</p>
      <p>이것은 4장의 보이다. ${PB.a} m 지점에 ${PB.P} kN이 작용하므로 <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN, <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN이다. 하중의 왼쪽 <i>x</i> 지점에서 자르면 왼쪽 조각에서 다음이 나온다.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>수평 하중이 없으므로 <i>N</i> = 0이다. 일반적인 <b>부호 규약</b>은 이렇다. 왼쪽 조각의 오른쪽 면에서 양의 <i>V</i>는 아래를, 양의 <i>M</i>은 반시계 방향을 향한다. 양의 모멘트는 보를 아래로 처지게 하여 윗면은 압축하고 아랫면은 늘인다.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "움직이는 단면에서 절단한 보",
  },
  {
    kicker: '6.1', title: "전단력도와 모멘트도", sub: "V(x)와 M(x)를 그린 것",
    body: `
      <p class="lede">모든 <i>x</i>에서 절단을 반복하여 답을 그래프로 그린다. <b>전단력도</b>와 <b>모멘트도</b>는 보가 어디서 가장 힘든지를 한눈에 보여 준다.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>집중하중이 있으면 전단력이 하중만큼 <b>도약</b>한다. +${f(PB.Ay, 0)}에서 ${f(PB.Ay - PB.P, 0)} kN으로 바뀐다. 모멘트는 직선으로 올라 하중 바로 아래에서 최댓값 ${f(PB.Mmax, 0)} kN·m에 이르고, 롤러에서 다시 0으로 내려온다.</p>
      <p>최댓값은 전단력의 부호가 바뀌는 곳에 있다. 우연이 아니며, 다음 페이지가 이유를 보여 준다.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "V, M 선도 위의 보",
  },
  {
    kicker: '6.2', title: "하중, 전단력, 모멘트", sub: "각 선도는 다음 선도의 기울기이다",
    body: `
      <p class="lede">분포하중 <i>w</i>(아래가 양)를 받는 보의 얇은 조각 d<i>x</i>에서 균형을 맞추면 두 관계가 나온다.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>전단력도의 기울기는 하중에 마이너스를 붙인 값이고, 모멘트도의 기울기는 전단력이다. 적분하면, 두 점 사이에서 <i>M</i>의 변화는 그 사이 <i>V</i>도의 넓이이다.</p>
      <p>${UB.L} m 보에 ${UB.w} kN/m 하중이 걸리면 각 지지점이 ${f(UB.R, 0)} kN을 받고 다음과 같다.</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>전단력은 직선으로 줄어들어 경간 중앙에서 0을 지나므로 거기서 모멘트의 기울기가 0이다. 이곳이 최댓값 <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m이다. 넓이로 확인하자. 0에서 3 m까지 <i>V</i> 삼각형은 ½(12)(3) = 18이다. 등분포하중은 포물선 모양의 모멘트도를 만든다.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "등분포하중을 받는 보와 그 선도",
  },
  {
    kicker: '6.3', title: "캔틸레버", sub: "부(負)모멘트와 고정단",
    body: `
      <p class="lede"><b>캔틸레버</b>는 한쪽 끝만 고정 지지(4.1)로 잡은 보이다. 다이빙 보드, 발코니, 비행기 날개가 캔틸레버이다.</p>
      <p>이 ${CB.L} m 캔틸레버를 <i>x</i> 지점에서 자르고 <i>오른쪽</i> 조각을 남기면 벽의 반력은 식에 들어오지 않는다. 끝의 ${CB.P} kN 하중만 작용한다.</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>모멘트는 전 구간에서 음수이다. 보는 윗면이 늘어나는 쪽으로 <b>휜다</b>. 벽에서 ${f(-CB.MA, 0)} kN·m로 가장 크며 이는 벽이 공급해야 하는 모멘트와 정확히 같고, 자유단에서는 0이다.</p>
      <p>그래서 캔틸레버는 뿌리 쪽이 가장 깊고, 날개는 몸통과 만나는 곳이 가장 두껍다.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "캔틸레버와 그 선도",
  },
  {
    kicker: '6.4', title: "케이블", sub: "장력뿐이므로 모양이 하중을 떠받친다",
    body: `
      <p class="lede">케이블은 전단력도 모멘트도 받을 수 없다. 순수한 장력만으로 하중과 균형을 이루는 모양이 된다. 경간을 따라 고르게 퍼진 하중에서는 그 모양이 <b>포물선</b>이다.</p>
      <p>케이블을 가장 낮은 점에서 자르면 거기의 장력은 수평인 <i>T</i><sub>0</sub>이다. 경간의 절반에 대해 탑을 기준으로 모멘트를 잡으면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>장력의 수평 성분은 케이블 전체에서 같고, 수직 성분은 탑으로 갈수록 커져 탑에서 상판의 절반씩을 떠받친다.</p>
      ${tbl(['', 'value'], [["경간 <i>L</i>, 처짐 <i>h</i>", `${CL.L} m, ${CL.h} m`], ["상판 하중 <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["각 탑의 수직 성분, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>처짐을 절반으로 줄이면 수평 당김이 두 배가 된다. 거의 팽팽하게 당겨진 케이블에는 엄청난 장력이 필요하며, 2장의 고리가 이를 보여 주었다.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "상판을 매단 현수 케이블",
  },
];

export const PLATES = {
  cut: { text: "두 조각과 그 절단면의 전단력과 모멘트: 크기가 같고 방향이 반대이다.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "전단력은 집중하중에서 도약하고, 모멘트는 거기서 최대가 된다.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["최대 <i>M</i>", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "직선인 전단력선과 포물선 모양의 모멘트, 전단력이 0인 곳에서 최대가 된다.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["최대 <i>M</i>", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "일정한 전단력, 자유단에서 벽으로 갈수록 커지는 모멘트.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "주 케이블, 행어, 상판. 수평 당김은 케이블 전체에서 같다.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["탑에서의 각", `${f(CL.ang)}°`]] },
};
