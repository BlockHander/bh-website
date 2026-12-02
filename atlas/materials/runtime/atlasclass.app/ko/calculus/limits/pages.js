// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "1장", title: "극한과 연속", sub: "다가가지만 도달하지는 않는다",
    body: `
      <p class="lede">미적분의 모든 개념은 한 가지 질문에서 출발합니다. 입력이 어떤 점에 가까워질 때, 출력은 어떤 값에 가까워질까요? 그 값이 <b>극한</b>입니다.</p>
      <p>그래프는 ${t(String.raw`y = \dfrac{\sin x}{x}`)}입니다. <i>x</i> = 0에서 식은 0/0이 되어 수가 아니므로, 그래프에는 그 자리에 구멍이 있습니다. 그래도 양쪽에서 미끄러져 오는 두 점은 같은 높이 1을 향해 올라갑니다.</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>함수는 값 1을 갖지 않습니다. 원하는 만큼 가까워질 뿐입니다. 극한은 다가감에 관한 것이지, 도달에 관한 것이 아닙니다.</p>
      <p>이 단원에서는 극한을 구하는 방법(그래프, 표, 대수, 샌드위치 정리), 함수가 <b>연속</b>이라는 것의 의미, 그리고 연속성이 주는 첫 번째 정리를 배웁니다.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "0 근처에서 sin x / x",
  },
  {
    kicker: '1.1', title: "순간의 변화", sub: "한순간에도 변화율이 존재할 수 있을까?",
    body: `
      <p class="lede">변화율은 두 순간을 비교합니다. 입력이 변한 양에 대해 출력이 얼마나 변했는지를 봅니다. 한 순간에는 아직 아무것도 변하지 않았습니다. 극한이 이 문제를 해결합니다.</p>
      <p>${t("y = x^2")}에서 <i>x</i> = ${M.P1}부터 <i>x</i> = ${M.P1} + <i>h</i>까지의 <b>평균변화율</b>은 빨간 할선의 기울기입니다.</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>기울기</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p><i>h</i> = 0을 넣으면 0/0이 되어 아무것도 알 수 없습니다. 하지만 <i>h</i> → 0일 때 기울기는 ${M.TAN1}에 가까워지고, 할선은 점선으로 그린 접선이 됩니다. 그 극한 ${M.TAN1}이 <i>x</i> = ${M.P1}에서의 <b>순간변화율</b>, 곧 그 한 점에서 곡선의 기울기입니다. 2장에서는 이것을 도함수라고 부릅니다.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "접선에 가까워지는 할선",
  },
  {
    kicker: '1.2', title: "극한", sub: "f(c)의 값이 아니라 f(x)가 가까워지는 값",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)}은 <i>x</i>가 <i>c</i>에 충분히 가까워지면(<i>x</i> ≠ <i>c</i>) <i>f</i>(<i>x</i>)가 원하는 만큼 <i>L</i>에 가깝게 머문다는 뜻입니다.</p>
      <p>“<i>x</i>가 <i>c</i>에 가까워질 때 <i>f</i>(<i>x</i>)의 극한은 <i>L</i>이다”라고 읽습니다. 입력은 양쪽에서 다가가며, 극한이 존재한다면 그것은 하나의 유한한 수입니다.</p>
      <p>여기서 <i>x</i> ≠ ${M.A2}일 때 ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)}이고, <i>f</i>(${M.A2})에는 값 ${M.F2_AT}이 지정되어 있습니다. ${M.A2}에서 떨어진 곳에서는 <i>f</i>(<i>x</i>) = <i>x</i> + 1이므로, 미끄러지는 두 점은 모두 ${M.L2}을 향합니다.</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>극한은 <i>x</i> = ${M.A2} 자체는 보지 않습니다. <i>f</i>(${M.A2})를 100으로 바꾸거나 정의하지 않아도 극한은 여전히 ${M.L2}입니다. 한 점에서의 함숫값과 그 점에서의 극한은 별개의 문제입니다. 둘이 일치하면 함수는 그 점에서 <b>연속</b>입니다(1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "f(1)을 무시하는 극한",
  },
  {
    kicker: '1.3', title: "그래프로 보는 극한", sub: "한쪽씩 살펴보기",
    body: `
      <p class="lede"><b>단측극한</b>은 <i>x</i>를 한쪽에서만 접근시킵니다. ${t(String.raw`x \to c^-`)}은 왼쪽(<i>x</i> &lt; <i>c</i>)에서, ${t(String.raw`x \to c^+`)}은 오른쪽에서 접근하는 극한입니다.</p>
      <p>그래프는 <i>x</i> &lt; ${M.A3}에서 ${t(String.raw`g(x) = x^2/2 + 1`)}이고 <i>x</i> ≥ ${M.A3}에서 ${t("g(x) = x - 1")}입니다. 양쪽에서 <i>x</i> = ${M.A3}을 향해 곡선을 따라가며 곡선이 향하는 높이를 읽어 보세요.</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>양쪽 극한이 모두 존재하고 서로 같을 때만 양측극한이 존재합니다. 여기서는 ${M.LEFT3} ≠ ${M.RIGHT3}이므로 ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)}은 존재하지 않습니다.</p>
      <p>그래프 읽기: 속이 빈 원은 곡선이 가까워지지만 갖지는 않는 높이를 나타내고, 속이 찬 점은 값 <i>g</i>(${M.A3})만을 나타냅니다. 그래프가 한없이 커지거나(1.14), 0 근처의 ${t(String.raw`\sin(1/x)`)}처럼 점점 빠르게 진동해도 극한은 존재하지 않을 수 있습니다.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "서로 다른 좌극한과 우극한",
  },
  {
    kicker: '1.4', title: "표로 보는 극한", sub: "증명이 아니라 근거",
    body: `
      <p class="lede">표로 극한을 추정할 수 있습니다. <i>x</i>를 양쪽에서 <i>c</i>에 점점 가깝게 하고 <i>f</i>(<i>x</i>)가 어디에 머무는지 봅니다.</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)}은 <i>x</i> = 0에서 정의되지 않습니다. 그 근처에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>왼쪽에서는 값이 줄어들고 오른쪽에서는 늘어나며, 양쪽 모두 2.718…, 곧 수 <i>e</i>로 모여듭니다.</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>표는 증거일 뿐 증명이 아닙니다. 잘못 고른 입력은 오해를 낳을 수 있습니다. ${t(String.raw`\sin(\pi/x)`)}은 <i>x</i> = 0.1, 0.01, 0.001, …에서 정확히 0이지만, 그 사이에서는 −1과 1 사이를 오가며 0에서 극한이 없습니다. 양쪽을 모두 쓰고, 특별하지 않은 입력을 고르세요.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "표의 각 행, 점점 가까워지며",
  },
  {
    kicker: '1.5', title: "극한의 성질", sub: "극한은 사칙연산을 따른다",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)}이고 ${t(String.raw`\lim_{x\to c} g(x) = M`)}이며 둘 다 유한하면, 극한은 사칙연산을 그대로 통과합니다.</p>
      <p><i>c</i> = ${M.C5}에서 ${t("f(x) = x^2/2")}, ${t("g(x) = 3 - x")}일 때 <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}입니다.</p>
      <table class="data">
        <tr><th>법칙</th><th>극한</th><th>이 경우</th></tr>
        <tr><td>합, 차</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>상수배</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>곱</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>몫 (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>거듭제곱</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>합성, <i>h</i>가 <i>M</i>에서 연속</td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>${t('x')}과 상수의 극한은 자명하므로, 이 법칙들에 따라 모든 다항함수는 <b>직접 대입</b>으로 극한을 구할 수 있고, 분모가 0이 아닌 곳에서는 모든 유리함수도 마찬가지입니다. ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, 곧 빨간 곡선이 그 예입니다.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "x = 2 근처에서 f, g, f + g",
  },
  {
    kicker: '1.6', title: "대수적 변형", sub: "인수분해, 약분, 유리화",
    body: `
      <p class="lede">대입했을 때 0/0이 나오면 식에 공통인수가 숨어 있는 것입니다. <i>c</i>를 제외한 모든 곳에서 원래 식과 같은 함수로 고쳐 쓴 다음 대입하세요.</p>
      <p><b>인수분해 후 약분.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>유리화</b>: 분자와 분모에 켤레식을 곱합니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p><i>c</i>에서의 극한은 <i>x</i> ≠ <i>c</i>인 점만 쓰고 그곳에서는 <i>x</i> − <i>c</i> ≠ 0이므로 약분해도 됩니다. 그래프는 그 대가를 보여 줍니다. 간단히 한 함수는 같은 직선 또는 곡선이지만, 원래 함수는 <i>c</i>에 구멍이 있습니다.</p>
      <p>다른 변형도 같은 생각입니다. 복합분수를 통분하여 합치거나, ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)} 같은 삼각함수 항등식을 쓰기도 합니다.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "0/0 꼴 극한 두 개, 식 변형하기",
  },
  {
    kicker: '1.7', title: "방법 선택하기", sub: "먼저 대입하고, 결과를 읽는다",
    body: `
      <p class="lede">항상 직접 대입부터 해 보세요. 그 결과가 다음 단계를 정합니다.</p>
      <table class="data">
        <tr><th>대입한 결과</th><th>할 일</th></tr>
        <tr><td>수</td><td>그것이 극한입니다(그곳에서 함수는 연속). ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>부정형: 인수분해, 유리화, 항등식 사용 또는 샌드위치 정리. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>유한한 극한 없음: 수직점근선. 양쪽의 부호를 확인하여 ±∞를 정합니다. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>구간별 함수의 끊어짐</td><td>각 단측극한을 해당 식으로 구한 뒤 비교합니다</td></tr>
      </table>
      <p>세 그래프 모두 <i>x</i> → 1을 묻고, 모두 같은 방식으로 시작합니다. 다른 점은 대입했을 때 나오는 결과뿐입니다. 0/0은 결코 답이 아닙니다. 아직 풀이가 끝나지 않았다는 뜻입니다. 0으로 나눈 수는 전혀 다른 신호입니다. 출력이 한없이 커지고 있다는 것입니다.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "수, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "샌드위치 정리", sub: "같은 값을 갖는 두 함수 사이에 갇힌다",
    body: `
      <p class="lede"><i>c</i> 근처에서 ${t(String.raw`g(x) \le f(x) \le h(x)`)}이고 ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}이면, ${t(String.raw`\lim_{x\to c} f(x) = L`)}도 성립합니다.</p>
      <p><b>위쪽:</b> ${t(String.raw`\sin(1/x)`)}은 0에서 극한이 없지만 [−1, 1]을 벗어나지 않으므로</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>아래쪽:</b> 단위원 그림을 보면 0 &lt; |<i>x</i>| &lt; π/2에서 ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)}임을 알 수 있습니다. 두 경계가 모두 1로 가므로</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p><i>x</i>는 라디안입니다. 세로 단면은 샌드위치를 보여 줍니다. 단면이 안쪽으로 움직일수록 각 단면의 세 높이가 서로 가까워집니다.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "극한으로 조여지다",
  },
  {
    kicker: '1.9', title: "여러 가지 표현", sub: "그래프, 표, 식이 일치한다",
    body: `
      <p class="lede">극한은 그래프에서 읽고, 표로 추정하고, 식으로 구할 수 있습니다. 세 가지 모두 같은 답을 주어야 합니다.</p>
      <p><i>x</i> → 0일 때 ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)}을 생각해 봅시다.</p>
      <p><b>그래프:</b> 곡선은 높이 ${M.K9}에 있는 구멍으로 향합니다.</p>
      <p><b>표:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>식:</b> 각과 분모를 맞춘 다음 <i>u</i> = 3<i>x</i> → 0으로 1.8을 사용합니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>방법마다 결과가 다르면 보는 방식을 의심하세요. 행이 너무 적은 표, 구멍을 보여 주기에는 너무 거친 그래프 창이 원인일 수 있습니다. 대수가 증명이고, 그래프와 표는 그것을 확인하는 방법입니다.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sin 3x / x를 세 가지 방법으로",
  },
  {
    kicker: '1.10', title: "불연속의 종류", sub: "제거 가능, 점프, 무한",
    body: `
      <p class="lede">함수의 그래프가 <i>c</i>에서 끊어지면 함수는 그 점에서 <b>불연속</b>이라고 합니다. 끊어진 모양의 종류는 극한이 어떻게 되는지에 따라 이름이 붙습니다.</p>
      <p><b>제거 가능:</b> 극한은 존재하지만 <i>f</i>(<i>c</i>)가 정의되지 않거나 극한값과 다릅니다. <i>x</i> → ${M.A10R}일 때 ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R}이고, 식은 ${M.A10R}에서 정의되지 않습니다. 그래프에는 구멍이 생깁니다.</p>
      <p><b>도약:</b> 좌극한과 우극한이 모두 존재하지만 서로 다릅니다. <i>x</i> &lt; 1일 때 <i>x</i> + 1, <i>x</i> ≥ 1일 때 <i>x</i> − 2인 함수는 왼쪽에서 2, 오른쪽에서 −1에 가까워집니다.</p>
      <p><b>무한:</b> 좌극한과 우극한 중 적어도 하나가 ±∞입니다. ${t(String.raw`\frac{1}{x - 1}`)}는 왼쪽에서 −∞로, 오른쪽에서 +∞로 갑니다. 이것이 수직 점근선입니다.</p>
      <p>값 하나만 바꿔서 고칠 수 있는 것은 제거 가능 불연속뿐입니다(1.13). 도약이나 점근선은 <i>f</i>(<i>c</i>)가 무엇이든 그래프가 실제로 끊어진 것입니다.</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "끊어지는 세 가지 방식",
  },
  {
    kicker: '1.11', title: "한 점에서의 연속", sub: "세 가지 조건, 하나의 식",
    body: `
      <p class="lede"><i>f</i>가 <i>x</i> = <i>c</i>에서 <b>연속</b>이라는 것은 ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}이라는 뜻입니다. 이 식 하나에 세 가지 조건이 들어 있고, 각각 깨질 수 있습니다.</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>)가 정의되어 있다.</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)}가 존재한다(좌극한과 우극한이 같다).</li>
        <li>둘이 같다.</li>
      </ol>
      <p>여기서 <i>f</i>(<i>x</i>)는 <i>x</i> ≤ ${M.A11}이면 <i>x</i> + 1, <i>x</i> &gt; ${M.A11}이면 3 − <i>x</i>²입니다. <i>c</i> = ${M.A11}에서 각각 확인합니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>세 조건이 모두 성립하므로 <i>f</i>는 ${M.A11}에서 연속입니다. 그곳이 꺾여 있어도 마찬가지입니다. 연속은 끊어짐이 없다는 뜻이지, 매끄럽다는 뜻이 아닙니다.</p>
      <p>앞의 그래프들은 각각 조건 하나가 깨집니다. 1.6의 구멍은 (1), 1.3의 점프는 (2), 1.2의 엉뚱한 자리의 점은 (3)이 깨집니다.</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "꺾인 점에서도 연속",
  },
  {
    kicker: '1.12', title: "구간에서의 연속", sub: "처음부터 끝까지 끊어짐이 없다",
    body: `
      <p class="lede"><i>f</i>가 열린구간의 모든 점에서 연속이면 그 구간에서 연속입니다. 닫힌구간 [<i>a</i>, <i>b</i>]에서는 양 끝점은 한쪽 극한만 있으면 됩니다. ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)}이고 ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}입니다.</p>
      <p>다음 함수들은 정의역의 모든 점에서 연속입니다. 다항함수, 유리함수, 근호와 거듭제곱, 사인과 코사인, 지수함수와 로그함수입니다. 이들의 합, 차, 곱, 몫(분모가 0이 아닌 곳), 합성함수도 마찬가지입니다.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)}의 정의역은 [−3, 3]이고 그 전체에서 연속입니다. ±3에서는 안쪽 극한만 존재하고, 그 값은 함숫값 0과 같습니다. 펜을 떼지 않고 한 번에 그릴 수 있습니다.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)}은 유리함수이므로 정의되지 않는 곳을 제외한 모든 곳에서 연속입니다. 즉 (−∞, −2), (−2, 2), (2, ∞)에서 연속입니다.</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "−3에서 3까지 한 번에 그리기",
  },
  {
    kicker: '1.13', title: "불연속 제거하기", sub: "틈을 메우는 값 고르기",
    body: `
      <p class="lede">제거 가능 불연속은 <i>f</i>(<i>c</i>)를 극한값으로 정의하면 고쳐집니다. 조각별 함수는 상수를 알맞게 골라 조각들이 이어지게 하면 연속이 됩니다.</p>
      <p><b>구멍.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)}은 2에서의 값을 극한인 ${M.L10R}로 정의하면 2에서 연속이 됩니다.</p>
      <p><b>상수.</b> <i>f</i>(<i>x</i>)는 <i>x</i> &lt; ${M.A13}이면 <i>kx</i> + 1, <i>x</i> ≥ ${M.A13}이면 <i>x</i>² − 1이라 합시다. 함숫값과 우극한은 ${M.right13(M.A13)}이고, 좌극한은 2<i>k</i> + 1입니다. ${M.A13}에서 연속이려면 둘이 같아야 합니다.</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>그림에서는 <i>k</i>가 바뀔 때 (0, 1)을 지나는 빨간 직선이 회전합니다. <i>k</i> = ${M.K13}일 때만 직선의 열린 끝이 채워진 점에 닿습니다. 다른 <i>k</i>에서는 모두 점프가 생깁니다.</p>
      <p>모르는 상수가 두 개이고 끊어지는 점이 두 개이면, 각 점에서 이런 식을 하나씩 세워 연립해서 풉니다.</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "조각들이 만날 때까지 k 돌리기",
  },
  {
    kicker: '1.14', title: "무한 극한", sub: "수직 점근선",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)}은 <i>x</i> → <i>c</i>일 때 <i>f</i>(<i>x</i>)가 어떤 수보다도 커진다는 뜻입니다. 이때도 극한은 수로서는 존재하지 않습니다. ∞는 어떤 식으로 존재하지 않는지를 알려 줍니다.</p>
      <p><i>c</i>에서 한쪽 극한이라도 ∞ 또는 −∞이면 직선 <i>x</i> = <i>c</i>는 <b>수직 점근선</b>입니다.</p>
      <p><i>x</i> = ${M.A14}에서 ${t(String.raw`\dfrac{x + 1}{x - 2}`)}에 대입하면 3/0이 됩니다. 분자는 3으로, 분모는 0으로 갑니다. 분모의 부호가 방향을 정합니다.</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>유리함수에서 약분되지 않는 분모의 영점은 수직 점근선을 만들고, 분자와 약분되는 영점은 구멍을 만듭니다(1.10).</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "x = 2에서의 수직 점근선",
  },
  {
    kicker: '1.15', title: "무한대에서의 극한", sub: "수평 점근선과 증가 속도",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)}은 <i>x</i>가 충분히 크면 <i>f</i>(<i>x</i>)가 <i>L</i>에 원하는 만큼 가까워진다는 뜻입니다. 이때 <i>y</i> = <i>L</i>은 <b>수평 점근선</b>입니다. <i>x</i> → −∞도 마찬가지입니다.</p>
      <p>유리함수는 분자와 분모를 분모의 최고차항 <i>x</i>의 거듭제곱으로 나눕니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>분자의 차수가 낮으면 극한은 0입니다. 같으면 최고차항 계수의 비입니다. 높으면 수평 점근선이 없습니다. 그래프는 점근선을 가로지를 수 있습니다(이 함수는 <i>x</i> = ${M.CROSS15}에서 가로지릅니다). 점근선은 양쪽 끝의 모습만 나타냅니다. <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}입니다.</p>
      <p><b>증가 속도.</b> <i>x</i> → ∞일 때 모든 지수함수 <i>b</i><sup><i>x</i></sup>(<i>b</i> &gt; 1)는 모든 거듭제곱 <i>x</i><sup><i>p</i></sup>보다 빠르게 커지고, 거듭제곱은 ln <i>x</i>보다 빠르게 커집니다. 따라서 ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)}이고 ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}입니다.</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "y = 3에 가까워지며 평평해짐",
  },
  {
    kicker: '1.16', title: "사잇값 정리", sub: "연속인 그래프는 어떤 값도 건너뛸 수 없다",
    body: `
      <p class="lede"><i>f</i>가 [<i>a</i>, <i>b</i>]에서 연속이고 <i>N</i>이 <i>f</i>(<i>a</i>)와 <i>f</i>(<i>b</i>) 사이의 임의의 수이면, (<i>a</i>, <i>b</i>)에서 <i>f</i>(<i>c</i>) = <i>N</i>인 <i>c</i>가 적어도 하나 있습니다.</p>
      <p>연속인 그래프는 두 높이 사이의 모든 높이를 지나지 않고는 한 높이에서 다른 높이로 갈 수 없습니다. 빨간 수준선 <i>N</i>은 ${M.FA16}과 ${M.FB16} 사이를 움직이며, 어디에 있든 곡선이 그 선과 만납니다.</p>
      <p><b>예.</b> ${t("x^3 - x - 1 = 0")}는 (1, 2)에서 해를 가질까요? ${t("f(x) = x^3 - x - 1")}이라 합시다.</p>
      <ul class="rules">
        <li><i>f</i>는 다항함수이므로 [1, 2]에서 연속입니다.</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0이고 <i>f</i>(2) = ${M.FB16} &gt; 0입니다.</li>
        <li>0이 둘 사이에 있으므로 사잇값 정리에 의해 (1, 2)에 <i>f</i>(<i>c</i>) = 0인 <i>c</i>가 있습니다.</li>
      </ul>
      <p>(<i>c</i> ≈ ${f(M.ROOT16, 4)}입니다.) 이 정리는 해가 존재한다고만 말할 뿐, 해가 어디에 있는지, 몇 개인지는 말해 주지 않습니다. 그리고 연속이라는 조건이 꼭 필요합니다. 1/<i>x</i>는 <i>x</i> = −1에서 −1이고 <i>x</i> = 1에서 1이지만 0이 되는 적은 없습니다.</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "그 사이의 모든 값을 지난다",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "sin x / x의 그래프입니다(x는 라디안). 우함수이므로 양쪽이 서로 대칭이고, 가운데에서 멀어질수록 물결이 1/x처럼 줄어듭니다.", facts: () => [["x = π에서", '0'], ["x → ±∞일 때", '→ 0']] },
  sincHole: { text: "x = 0에서 식은 0/0이라 값이 없습니다. 구멍은 그래프가 다가가는 높이인 1에 있습니다.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "한 점은 왼쪽에서, 다른 한 점은 오른쪽에서 다가갑니다. 회색 선으로 y축에 옮긴 두 점의 높이가 함께 1에 가까워집니다.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². 가팔라지는 정도가 점마다 달라서, 기울기 하나로는 나타낼 수 없습니다.", facts: () => [["x = 1에서", "y = 1"]] },
  instant: { text: "점 P = (1, 1). 변화율에는 변화가 필요한데, 점 하나만으로는 변화가 보이지 않습니다. 할선 기울기의 극한이 변화를 만들어 줍니다.", facts: () => [['P', '(1, 1)'], ["그 점에서의 기울기", `${M.TAN1}`]] },
  secLine: { text: "P와 Q = (1 + h, (1 + h)²)를 지나는 할선입니다. 기울기 2 + h는 [1, 1 + h]에서의 평균변화율입니다. Q가 P로 다가가면 h → 0이고 기울기 → 2입니다.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "P에서의 접선 y = 2x − 1은 할선들이 변해서 이르는 직선입니다. 이 기울기가 순간변화율입니다.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 (x ≠ 1인 모든 x에서).", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "점 (1, 2)는 곡선에서 빠져 있지만, 양쪽에서 곡선이 향하는 곳입니다. 그 높이가 극한입니다.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1)에 곡선 밖의 값 3을 주었습니다. 극한은 전혀 바뀌지 않습니다. 극한은 x ≠ 1인 곳만 보기 때문입니다.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "1의 양쪽에서 입력값이 다가갑니다. 출력값은 2에 가까워지고, f(1) = 3에는 가까워지지 않습니다.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "x < 2에서 g(x) = x²/2 + 1입니다. 2²/2 + 1 = 3으로 향하며, 열린 원이 그 값을 나타냅니다. 3에 다가갈 뿐 도달하지는 않습니다.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "x ≥ 2에서 g(x) = x − 1이며 x = 2도 포함합니다. 채워진 점이 g(2) = 1입니다.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "왼쪽에서 다가가면 높이가 3에 가까워집니다. 이것이 좌극한입니다.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "오른쪽에서 다가가면 높이가 1에 가까워집니다. 양쪽이 다르므로 양쪽 극한은 존재하지 않습니다.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x)는 x > −1에서 0을 제외하고 정의됩니다. 왼쪽 끝에서는 치솟고, 오른쪽에서는 천천히 올라갑니다.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "빠진 점의 높이는 자연로그의 밑 e = 2.71828…입니다. 이 극한은 e를 정의하는 한 방법입니다.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "각 위치는 표의 한 행입니다. 왼쪽에서는 값이 e로 내려오고, 오른쪽에서는 e로 올라갑니다.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2는 다항함수이므로 2에서의 극한은 f(2) = 2입니다.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x의 2에서의 극한은 g(2) = 1입니다.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "각 x에서 두 높이를 더하면 빨간 곡선이 됩니다. 이 곡선의 극한은 극한의 합 2 + 1 = 3입니다.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). x ≠ 2이므로 x − 2를 약분할 수 있고, 남는 것은 직선 x + 3이며 (2, 5)에 구멍이 있습니다.", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "(√x + 2)/(√x + 2)를 곱하면 분모가 x − 4가 되어 약분됩니다. 남는 것은 √x + 2이며 (4, 4)에 구멍이 있습니다.", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1은 다항함수입니다. 대입하면 1² + 1 = 2이고, 끝입니다.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1)은 x = 1에서 0/0이 됩니다. 인수분해하면 (x − 1)(x + 1)/(x − 1) = x + 1 → 2입니다.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)²은 1/0이 됩니다. 분모가 제곱이라 양쪽 모두 양수이므로, 함수는 양쪽에서 +∞로 커집니다. 유한한 극한은 없습니다.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (존재하지 않음)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x)는 0 근처에서 무한히 진동하지만 진폭이 x²에 눌려 있습니다. x = 0에서 0으로 정의하면 그곳에서 연속이기도 합니다.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x²과 y = −x². −1 ≤ sin(1/x) ≤ 1이므로 진동은 두 곡선 사이에 머물고, 두 곡선 모두 0으로 갑니다.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x는 0에서 정의되지 않습니다. 0 근처에서 cos x와 1 사이에 있으므로 극한은 1입니다.", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "상한과 하한 cos x와 1. 0 < |x| < π/2일 때, 단위원 위의 두 삼각형과 부채꼴의 넓이를 비교하면 cos x ≤ sin x / x ≤ 1이 성립합니다.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "x에서의 수직 단면입니다. 이 단면에서 가운데 곡선은 두 경계 사이에 끼어 있습니다. 단면이 0으로 다가갈수록 두 경계가 좁혀지고, 가운데 곡선은 갈 곳이 없어집니다.", facts: s => [["위쪽 조각 x", g(h(s, 0.9), 4)], ["아래쪽 조각 x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x. 우함수이며, x = 0에서는 정의되지 않지만 3에 가까워집니다.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "파란 점은 표의 각 행입니다. 양쪽에서 구멍으로 다가가며, 가까운 점일수록 3에 더 가깝습니다.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "양쪽에서 다가오는 입력값입니다. 출력값은 대수적 계산과 일치합니다: 3 · (sin 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "(2, 3)에 구멍이 있습니다. 극한은 존재하지만(3) 그 점에서 함수는 정의되지 않습니다. f(2) = 3으로 정의하면 끊어짐이 사라집니다.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "왼쪽에서는 그래프가 2로 향하고, 오른쪽에서와 x = 1에서는 −1입니다. 두 편측극한이 모두 존재하지만 서로 다릅니다.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): 분모는 0에 가까워지고 분자는 1로 그대로입니다. 왼쪽에서는 음수, 오른쪽에서는 양수입니다.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "x = 1에서 이어지는 두 식입니다. 같은 높이에서 만나므로 펜을 떼지 않고 그릴 수 있지만, 방향은 급격히 바뀝니다.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2이고, 두 편측극한도 모두 2입니다. 세 조건이 모두 성립합니다.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "서로 다른 식 위에서 각 방향으로 다가오는 점들이 같은 높이 2에 도달합니다.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "원 x² + y² = 9의 위쪽 절반입니다. 정의역은 [−3, 3]이며, 그 밖에서는 9 − x²이 음수입니다.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "펜을 떼지 않고 x = −3부터 x = 3까지 그래프 전체를 그릴 수 있습니다. 닫힌구간에서 연속입니다.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "x = −3에서는 우극한만, x = 3에서는 좌극한만 존재합니다. 각각 함숫값 0과 같으며, [−3, 3]에서의 연속은 그 끝점에서 이것만 요구합니다.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "직선 y = kx + 1은 항상 (0, 1)을 지나며, k가 기울기를 돌립니다. x = 2에서의 열린 끝점은 높이 2k + 1에 있습니다.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x = 2 이상에서 x² − 1이며 x = 2를 포함합니다: f(2) = 3. 왼쪽 조각은 3에 도달해야 합니다.", facts: () => [['f(2)', '3'], ["k 필요", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): x = 2에서 나뉘는 두 가지입니다.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "직선 x = 2. 분자(3)는 그대로이고 분모는 0으로 줄어들어, 출력값이 한없이 커집니다. 왼쪽에서는 아래로, 오른쪽에서는 위로 갑니다.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "직선 y = 1: x → ±∞일 때 최고차항의 비는 x/x = 1입니다. 자세한 이야기는 다음 페이지에 있습니다.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "x = 2로 다가가는 점들입니다. 빨간 점은 내려가고 파란 점은 올라가며, 둘 다 화면 밖으로 벗어납니다.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). (2, 4)에서 최댓값을 갖고, (−0.5, −1)에서 최솟값을 가지며, x = 0.75에서 y = 3과 만나고, 양쪽 끝에서 3에 가까워집니다.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "직선 y = 3, 최고차항 계수의 비 3x²/x²입니다. 그래프는 오른쪽 멀리에서는 이 직선 위에, 왼쪽 멀리에서는 아래에 있습니다.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "왼쪽과 오른쪽으로 멀어지는 점들입니다. 멀리 갈수록 y = 3에 더 가까워집니다.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1은 다항함수이므로 모든 곳에서 연속이며, 특히 [1, 2]에서 연속입니다.", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "[1, 2]의 양 끝에서의 값은 −1과 5입니다. 그 사이의 모든 N은 (1, 2)의 어딘가에서 얻어집니다.", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "빨간 직선 y = N과 곡선이 만나는 점 x = c입니다. N이 −1과 5 사이를 움직이면 c는 (1, 2) 안에서 움직이지만, 항상 그 안에 있습니다.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
