// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "2장", title: "연관과 지도 작성", sub: "유전자는 염색체의 어디에 있는가",
    body: `
      <p class="lede">멘델의 두 번째 법칙은 서로 다른 염색체에 있는 유전자에 적용된다. 같은 염색체에 있는 유전자는 교차가 둘을 갈라놓지 않는 한 함께 이동하며, 교차가 얼마나 자주 일어나는지는 둘이 얼마나 멀리 떨어져 있는지를 나타낸다.</p>
      <p>이 생각으로 염색체는 지도가 되었다. ${M.MORGAN.year}년 토머스 헌트 모건은 처음으로 유전자 하나를 염색체에 연결했고, 3년 뒤 그의 학생 앨프리드 스터티번트는 초파리 X 염색체 위의 유전자로 최초의 유전자 지도를 그렸다.</p>
      <p>이 단원은 그 경로를 따라간다. 성염색체 위의 유전자, 연관과 재조합, 유전자의 순서를 정하는 삼점 교배, 지도 거리가 재조합 빈도와 다른 이유, 그리고 가계에서 사람의 유전자를 지도화하는 방법을 다룬다.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "흰 눈 어미, 붉은 눈 아비",
  },
  {
    kicker: '2.1', title: "성염색체와 X 연관", sub: "모건의 흰 눈 초파리",
    body: `
      <p class="lede">많은 동물에서 성별은 서로 다른 한 쌍의 염색체와 관련이 있다. 사람과 초파리에서 암컷은 XX, 수컷은 XY이다.</p>
      <p>성별이 결정되는 방식은 서로 다르다. 포유류에서는 Y의 <i>SRY</i> 유전자가 수컷으로의 발생을 시작시키므로, XXY인 사람은 남성이고 X만 있는 사람(터너 증후군)은 여성이다. 초파리에서는 Y가 성별을 결정하지 않고, 상염색체 세트 수에 대한 X 염색체 수의 비가 결정한다. 따라서 XXY 초파리는 암컷이고 X만 있는 초파리는 수컷이다. 조류는 Z와 W를 쓰며 암컷이 ZW이다.</p>
      <p>${M.MORGAN.year}년 모건은 붉은 눈 초파리들 사이에서 흰 눈 수컷을 발견했다. 이 수컷을 붉은 눈 암컷과 교배하자 자손은 모두 붉은 눈이었고, F<sub>2</sub>는 붉은 눈 3 : 흰 눈 1이었지만 흰 눈 초파리는 모두 수컷이었다. 그는 눈 색깔 유전자가 X 염색체에 있고 Y에는 이에 대응하는 유전자가 없다고 제안했다.</p>
      <p>역교배가 결정적이다. 그림은 흰 눈 암컷(X<sup>w</sup>X<sup>w</sup>) × 붉은 눈 수컷(X<sup>+</sup>Y)이다.</p>
      <table class="data">
        <tr><th></th><th>정자 X<sup>+</sup></th><th>정자 Y</th></tr>
        <tr><th>난자 X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> 붉은 눈 딸</td><td>X<sup>w</sup>Y 흰 눈 아들</td></tr>
      </table>
      <p>딸은 아버지의 X를, 아들은 어머니의 X를 받으므로 형질은 어머니에서 아들로 “십자 모양”으로 전달된다. 수컷은 X 유전자를 하나씩만 가지므로(<b>반접합</b>) 열성 X 대립유전자는 항상 발현된다. 혈우병 A와 적록 색맹 같은 X 연관 열성 질환이 남성에게 훨씬 흔한 까닭이다.</p>
      <p>역교배에서 서로 다른 결과가 나오는 것은 반성 유전의 특징이다. 1916년 캘빈 브리지스가 이를 확정지었다. 예상 밖의 눈 색깔을 가진 드문 예외 초파리들이 이론이 예측한 바로 그 비정상 성염색체를 가지고 있었다.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "연관과 재조합", sub: "함께 이동하는 유전자",
    body: `
      <p class="lede">한 염색체 위의 두 유전자는 <b>연관</b>되어 있다. 감수 1분열에서 둘 사이에 교차가 일어나 다른 상동 염색체로 바뀌지 않는 한, 배우자는 부모가 받은 조합 그대로 두 유전자를 받는다.</p>
      <p>한쪽 부모에게서 <i>A B</i>를, 다른 쪽 부모에게서 <i>a b</i>를 받은 초파리를 생각하자. 이것이 <b>상인 연관</b>(시스)이며 <i>A B</i>/<i>a b</i>로 쓴다. (<i>A b</i>/<i>a B</i>는 <b>상반 연관</b>, 곧 트랜스이다.) <i>a b</i>/<i>a b</i>와의 검정 교배는 이 초파리의 배우자를 하나하나 그대로 보여 준다. 가상의 교배 결과는 다음과 같다.</p>
      <table class="data">
        <tr><th>배우자</th><th>자손</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>연관되지 않은 유전자라면 네 부류가 같은 수로 나타날 것이다. 여기서는 부모형이 우세한데, 이것이 연관의 표시이다. <b>재조합 빈도</b>는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>스터티번트의 통찰은 교차가 어디에서든 거의 같은 확률로 일어나므로 멀리 떨어진 유전자일수록 더 자주 재조합한다는 것이었다. <b>지도 단위</b>, 즉 <b>센티모건</b>(cM) 하나는 재조합 1%이다. <i>A</i>와 <i>B</i>는 약 ${Math.round(M.RF * 100)} cM 떨어져 있다.</p>
      <p>그림에서는 감수 분열 ${M.LINK.events}번이 진행되며, 각각 서로 다른 곳에서 교차가 한 번씩 일어난다. <i>A</i>와 <i>B</i> 사이에서 일어난 교차만 재조합 염색분체를 만든다.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "A와 B 사이의 교차만 센다",
  },
  {
    kicker: '2.3', title: "삼점 검정 교배", sub: "순서와 거리를 한꺼번에",
    body: `
      <p class="lede">세 유전자가 모두 이형 접합인 개체를 세 유전자가 모두 열성인 개체와 교배하면 자손이 여덟 부류로 나타나며, 이로부터 유전자의 거리뿐 아니라 순서도 알 수 있다.</p>
      <table class="data">
        <tr><th>배우자(유전자 순서 a, b, c)</th><th>자손</th><th>종류</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. 부모형:</b> 가장 큰 두 부류인 <i>A B C</i>와 <i>a b c</i>이다. <b>2. 이중 교차형:</b> 가장 작은 두 부류인 <i>A B c</i>와 <i>a b C</i>이다. 이중 교차는 <b>가운데</b> 유전자만 바꾸며, 이를 부모형과 비교하면 자리가 바뀐 것은 <i>C</i>이다. 따라서 순서는 <i>A</i>–<i>C</i>–<i>B</i>이다.</p>
      <p><b>3. 거리:</b> 각 구간의 재조합형은 그 구간의 단일 교차형과, 두 구간을 모두 재조합시키는 이중 교차형을 더한 것이다.</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>따라서 <i>A</i>와 <i>B</i>는 ${M.D_AB} cM 떨어져 있다. <i>A</i>–<i>B</i> 재조합형만 직접 세면 ${M.RF_AB}%가 나온다. 이중 교차가 <i>A</i>와 <i>B</i>를 다시 부모형 조합으로 돌려놓아 가려지기 때문이다.</p>
      <p><b>4. 간섭:</b> 두 구간의 교차가 서로 독립적이라면 이중 교차형은 ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}개가 되어야 한다. 실제로는 ${M.DCO}개였다.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>한 곳에서 교차가 일어나면 그 가까이에서 또 다른 교차가 일어날 가능성이 낮아진다. 이런 양의 간섭이 일반적이다.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "이중 교차에서는 가운데 유전자가 이동한다",
  },
  {
    kicker: '2.4', title: "지도 거리와 50%의 상한", sub: "지도 함수",
    body: `
      <p class="lede">재조합 빈도는 두 유전자가 아무리 멀리 떨어져 있어도 50%를 넘지 않는다. 교차에는 4분 염색체의 염색분체 네 개 중 두 개만 관여하며, 교차가 많아지면 두 유전자는 무작위로 섞여서 배우자의 절반은 부모형, 절반은 재조합형이 된다.</p>
      <p>지도 거리는 두 유전자 사이에서 염색분체 하나당 일어나는 교차의 평균 횟수에 100을 곱한 값이다. 가까운 유전자에서는 두 값이 일치한다. 먼 유전자에서는 교차가 짝수 번 일어나면 부모형 조합이 회복되므로, 재조합 빈도는 거리를 따라가지 못한다.</p>
      <p>교차가 독립적으로 일어난다면(간섭이 없다면) 홀데인의 지도 함수가 둘을 연결한다. 여기서 <i>d</i>는 모건(M) 단위이다(1 M = 100 cM).</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>측정된 재조합 빈도 ${pct(M.HAL_R, 0)}은(는) 다음과 같이 바뀐다.</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>그래서 지도는 긴 구간 하나로 만들지 않고 짧은 구간을 더해서 만든다. 한 염색체 위의 유전자는 지도상에서 50 cM보다 멀리 떨어져 있어도 연관되지 않은 것처럼 독립적으로 분배될 수 있다. 그래도 이들은 한 염색체 위에 있는 <b>동일 염색체성</b>(syntenic) 유전자이며, 이는 지도로만 알 수 있다.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "재조합은 50%에서 더 늘지 않는다",
  },
  {
    kicker: '2.5', title: "사람 유전자의 지도 작성", sub: "LOD 점수",
    body: `
      <p class="lede">사람의 가계는 작으므로, 질병 유전자와 표지 유전자 사이의 연관은 증거로 평가한다. 두 유전자가 재조합 비율 θ로 연관되어 있을 때, 연관되어 있지 않을 때(θ = 0.5)보다 이 가계의 자녀들이 얻어질 가능성은 얼마나 더 큰가?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>정보를 주는 감수 분열이 <i>n</i>번이고 그중 <i>k</i>번이 재조합형일 때의 값이다. 그림의 가계에서는 자녀 ${M.LOD.n}명 중 ${M.LOD.k}명이 재조합형이다. 최선의 추정값은 θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}이며, 이때</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>자료는 연관이 있을 때 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)}배 더 일어나기 쉽다. 독립된 가계들의 가능도는 곱해지므로 LOD 점수는 <b>더해진다</b>. 관례상 합이 3 이상(1,000 대 1의 승산)이면 연관의 증거로, −2 이하이면 연관이 없다는 증거로 본다. 이와 같은 가계 두 개를 합치면 ${f(2 * M.LOD_MAX)}이 되어 기준을 넘는다.</p>
      <p>가계에서의 연관 지도 작성은 1980년대에 헌팅턴병과 낭포성 섬유증의 유전자를 찾아냈다. 지금은 대규모 집단에서의 전장 유전체 연관 분석(8단원)이 이 일의 상당 부분을 대신한다.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "연관의 증거를 가계별로 더한다",
  },
];

export const PLATES = {
  xlGametes: { text: "어미의 난자는 모두 Xʷ(흰색)를 가지고, 아비의 정자는 X⁺(빨강) 또는 Y(검정, 짧음)를 가진다.", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ 또는 Y"]] },
  xlKids: { text: "딸은 모두 아비의 X⁺를 받아 붉은 눈이 되고, 아들은 모두 어미의 Xʷ를 받아 흰 눈이 된다.", facts: s => [['filled', `4개 중 ${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)}개`], ['daughters', "모두 붉은색"], ['sons', "모두 흰색"]] },
  linkChroms: { text: "A B / a b 초파리의 상동 염색체 각각에서 염색분체 하나씩. 교차는 그 오른쪽 부분을 모두 맞바꾼다.", facts: () => [["A의 위치", `${M.LINK.A}`], ["B의 위치", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "이번 감수 분열의 교차 위치. A와 B 사이에서 일어나면 염색분체가 재조합형(A b, a B)이 되고, 바깥에서 일어나면 A와 B는 함께 남는다.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["교차 위치", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "누적 집계. 충분히 많이 하면 재조합형의 비율은 두 유전자 사이가 염색체에서 차지하는 비율이 된다.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["기댓값 비율", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "세 유전자가 모두 이형 접합인 개체의 두 상동 염색체. A, C, B가 실제 순서대로 놓여 있다. 그림은 교차가 없는 경우, 각 구간에서 한 번씩 일어난 경우, 두 구간 모두에서 일어난 경우를 차례로 보여 준다.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "검정 교배의 여덟 부류. 파랑: 부모형. 흰색: 단일 교차형. 빨강: 이중 교차형으로 가장 드물다.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "홀데인의 지도 함수: 교차가 독립적일 때 지도 거리에 따른 재조합 빈도. 50%를 향해 평평해진다.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: 모든 교차가 다 드러난다면 재조합 빈도가 가질 값. 가까운 유전자는 이를 따르고, 먼 유전자는 훨씬 아래로 벗어난다.", facts: () => [["재조합 30%", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "10번의 감수 분열 중 재조합이 1번인 한 가계의 LOD 점수를 θ의 각 값에 대해 나타냈다.", facts: () => [["최고점의 θ", `${M.LOD.theta}`], ["최고 LOD", f(M.LOD_MAX)]] },
  lodTwo: { text: "같은 종류의 독립된 가계 두 개: LOD 점수가 더해지고 최고점이 3을 넘는다.", facts: () => [["최고 LOD", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
