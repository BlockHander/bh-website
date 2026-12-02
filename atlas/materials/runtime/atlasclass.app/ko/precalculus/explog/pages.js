// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "2장", title: "지수함수와 로그함수", sub: "곱하면서 커지는 성장",
    body: `
      <p class="lede">어떤 양은 단계마다 같은 양을 더하며 늘어납니다. 어떤 양은 단계마다 같은 배수를 <b>곱하며</b> 늘어납니다. 두 번째 종류는 처음에는 느리다가 어떤 직선도 앞지릅니다.</p>
      <p>파란 곡선은 ${tex.inline("y = 2^x")}입니다. 오른쪽으로 1만큼 갈 때마다 높이가 두 배가 되어, <i>x</i> = −2에서의 ${g(M.exp2(-2))}이 <i>x</i> = 3에서는 ${M.exp2(3)}가 됩니다. 빨간 곡선은 이를 되돌립니다. ${tex.inline(String.raw`y = \log_2 x`)}은 2의 몇 제곱이 <i>x</i>가 되는지 묻기 때문에 ${M.exp2(3)}을 다시 3으로 바꿉니다.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>두 곡선은 점선 ${tex.inline("y = x")}에 대해 서로 대칭입니다. 한 곡선 위의 점 (<i>x</i>, 2<sup><i>x</i></sup>)은 다른 곡선 위에서 (2<sup><i>x</i></sup>, <i>x</i>)가 됩니다.</p>
      <p>이 장에서는 수열에서 지수함수와 그 모형으로 나아가고, 합성과 역함수를 거쳐 로그, 로그가 푸는 방정식, 그리고 지수 자료를 직선으로 바꾸는 반로그 그래프까지 다룹니다. AP Precalculus의 Unit 2입니다.</p>
`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ와 log₂ x, 서로 대칭",
  },
  {
    kicker: '2.1', title: "등차수열과 등비수열", sub: "더하거나, 곱하거나",
    body: `
      <p class="lede"><b>수열</b>은 입력이 자연수 <i>n</i>인 함수입니다. <b>등차</b>수열에서는 각 항이 같은 <b>공차</b> <i>d</i>를 더하고, <b>등비</b>수열에서는 각 항이 같은 <b>공비</b> <i>r</i>를 곱합니다.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>파란 점은 ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)}, 빨간 점은 ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}입니다. 둘 다 ${M.A0}에서 시작합니다. 등차수열은 매 단계 ${M.D}씩 오르고, 등비수열은 갈수록 더 많이 올라 <i>n</i> = ${M.NSEQ}에서는 앞서게 됩니다.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>알고 있는 어떤 항이든 시작점으로 삼을 수 있습니다. ${tex.inline("a_n = a_k + d(n - k)")}, ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>예.</b> ${tex.inline(`a_${k2} = ${M.arith(k2)}`)}이고 ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}이면 공차는 ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}입니다. ${tex.inline(`g_${j1} = ${M.geom(j1)}`)}이고 ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}이면 ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}이므로 <i>r</i> = ${M.R}입니다.</p>
      <p>자연수 단계 대신 모든 실수 입력에 대해 같은 두 패턴을 적용하면 일차함수와 지수함수가 됩니다.</p>
`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "3을 더하거나, 1.5를 곱하거나",
  },
  {
    kicker: '2.2', title: "일차 변화와 지수 변화", sub: "입력이 같은 간격이면 출력은 차가 같거나 비가 같다",
    body: `
      <p class="lede">길이가 같은 입력 구간에서 <b>일차</b>함수는 같은 <b>차</b>만큼 변하고, <b>지수</b>함수는 같은 <b>비</b>로 변합니다. 일차 변화는 덧셈적이고 지수 변화는 곱셈적입니다.</p>
      <p>구간 [<i>x</i>, <i>x</i> + ${M.DX}]을 두 곡선을 따라 밀어 보세요. ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)}에서는 증가량이 항상 ${M.D}입니다. ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)}에서는 증가량이 커지지만, 두 높이의 비는 항상 ${M.R}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>두 식은 같은 것을 말합니다. ${tex.inline("f(x) = b + mx")}은 <i>b</i>에서 시작해 단위마다 <i>m</i>을 더하고, ${tex.inline("g(x) = a r^x")}은 <i>a</i>에서 시작해 단위마다 <i>r</i>를 곱합니다. 등차수열은 자연수에서의 일차함수이고, 등비수열은 자연수에서의 지수함수입니다.</p>
      <p>길이가 2인 구간에서 일차함수는 ${2 * M.D}, 곧 ${M.D}의 두 배를 더하고, 지수함수는 ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}을 곱합니다. 두 점이 주어지면 일차 모형은 ${tex.inline('f(x) = y_i + m(x - x_i)')}, 지수 모형은 ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}입니다.</p>
`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "차 3, 비 1.5",
  },
  {
    kicker: '2.3', title: "지수함수", sub: "a·bˣ, 그리고 b가 정하는 것",
    body: `
      <p class="lede"><b>지수함수</b>는 처음값 <i>a</i> ≠ 0, 밑 <i>b</i> &gt; 0, <i>b</i> ≠ 1일 때 ${tex.inline("f(x) = a b^x")} 꼴입니다. 그래프는 (0, <i>a</i>)를 지납니다.</p>
      <p>빨간 곡선은 <i>b</i>가 2에서 1을 지나 ${tex.inline(String.raw`\tfrac{1}{2}`)}까지 줄었다가 되돌아올 때의 ${tex.inline("y = b^x")}입니다. <i>a</i> &gt; 0일 때:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>지수적 증가</b>, 항상 증가합니다. ${tex.inline(String.raw`x \to \infty`)}일 때 ${tex.inline(String.raw`f(x) \to \infty`)}, ${tex.inline(String.raw`x \to -\infty`)}일 때 ${tex.inline(String.raw`f(x) \to 0`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>지수적 감소</b>, 항상 감소합니다. 끝 거동이 반대가 됩니다.</li>
        <li>정의역: 모든 실수. 치역: <i>y</i> &gt; 0. 직선 <i>y</i> = 0은 수평 점근선입니다.</li>
        <li>항상 아래로 볼록하며 극값도 변곡점도 없습니다.</li>
      </ul>
      <p><i>b</i> = 1이면 곡선은 평평한 직선 <i>y</i> = 1이 되므로 1은 밑에서 제외됩니다. <i>a</i> &lt; 0이면 그래프가 축 아래로 뒤집히고 오목성이 반대가 됩니다.</p>
      <p><b>예.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)}은 ${M.EX3.a}에서 시작해 단위마다 절반이 됩니다. ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. <i>x</i>가 커질수록 0에 가까워지지만 0에 닿지는 않습니다.</p>
`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "b가 1을 지날 때의 bˣ",
  },
  {
    kicker: '2.4', title: "지수식 다루기", sub: "이동은 곧 늘리기",
    body: `
      <p class="lede">지수법칙을 쓰면 지수함수를 같은 값의 여러 꼴로 고쳐 쓸 수 있고, 꼴마다 그래프의 다른 면이 드러납니다.</p>
      <table class="data">
        <tr><th>곱</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>거듭제곱</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>음의 지수</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>유리수 지수</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>곱의 법칙에 따라 ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}입니다. 그래서 ${tex.inline("y = 2^x")}를 왼쪽으로 <i>k</i>만큼 옮긴 곡선(파랑)은 세로로 ${tex.inline('2^k')}배 늘린 곡선(빨강)과 완전히 같습니다. 그림은 <i>k</i>를 0에서 2까지 움직입니다. 점 (${M.X4}, ${2 ** M.X4})은 (${M.X4} − <i>k</i>, ${2 ** M.X4})으로 왼쪽으로 미끄러지고 (${M.X4}, ${tex.inline('2^{1+k}')})까지 올라가며, 둘 다 빨간 곡선 위에 놓입니다.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>지수함수의 가로 평행이동은 언제나 세로 확대입니다. 다른 법칙에서는 더 많은 것이 나옵니다. ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)}은 ${tex.inline('2^x')}을 <i>y</i>축에 대해 대칭이동한 것이고, ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}입니다. 모든 지수함수는 1이 아닌 어떤 양수 밑으로도 쓸 수 있으며, 자연상수 <i>e</i> ≈ ${f(Math.E, 4)}을 밑으로 할 수도 있습니다.</p>
`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "왼쪽으로 k만큼, 또는 2ᵏ배로 위로",
  },
  {
    kicker: '2.5', title: "지수 모델", sub: "일정한 비율의 변화",
    body: `
      <p class="lede">지수 모형은 같은 시간 동안 같은 <b>비율</b>로 변하는 양에 알맞습니다. 개체 수, 투자금, 방사성 시료가 그 예입니다.</p>
      <p>탄소-14의 <b>반감기</b>는 ${M.HALF.toLocaleString('en-US')}년입니다. ${M.HALF.toLocaleString('en-US')}년마다 남은 양의 절반이 붕괴합니다. <i>t</i>를 연 단위로 하면 남은 비율(%)은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>단위당으로 고쳐 쓰면 연간 배율은 ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}입니다. ${M.LEFT5}%가 남은 시료는 약 ${Math.round(M.AGE5).toLocaleString('en-US')}년 된 것으로, 반감기의 한 배와 두 배 사이입니다(<i>t</i>를 구하는 방법은 2.13에 나옵니다).</p>
      <p>상황에 따라 다른 꼴이 나옵니다.</p>
      <ul class="rules">
        <li><b>퍼센트 변화율</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")}(증가) 또는 ${tex.inline("a(1 - r)^t")}(감소).</li>
        <li>연 <i>n</i>번 <b>복리</b>: $${M.P5.toLocaleString('en-US')}를 월 ${M.RATE5 * 100}%로 ${M.YRS5}년 맡기면 ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}이고, 연속 복리로는 ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}입니다.</li>
        <li><b>두 점</b>이 모형 ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}을 정합니다. ${M.TWO5[0][1].toLocaleString('en-US')}명인 가상의 마을이 ${M.TWO5[1][0]}년 만에 ${M.TWO5[1][1].toLocaleString('en-US')}명이 되면 ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}이며, 연 ${f((M.B5 - 1) * 100)}% 증가입니다.</li>
        <li><b>자료</b>: 계산기의 지수 회귀는 산점도에 가장 잘 맞는 <i>a</i>와 <i>b</i>를 찾아 줍니다.</li>
      </ul>
      <p>모형은 가정만큼만 좋습니다. 자료 범위를 벗어나거나 먹이, 공간 같은 현실의 한계에 이르면 더 이상 맞지 않을 수 있습니다.</p>
`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "탄소-14, 5730년마다 절반으로",
  },
  {
    kicker: '2.6', title: "모형 고르기: 잔차", sub: "모형이 놓친 것",
    body: `
      <p class="lede"><b>잔차</b>는 실제값에서 모형의 예측값을 뺀 값입니다. <b>잔차그림</b>에 패턴이 없으면 그 모형이 알맞습니다.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>개수는 가상의 값으로, 세균 배양액을 매시간 센 것입니다. 여기에 최소제곱직선 ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)}(파랑)과 지수함수 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}(빨강), 두 모형을 맞춥니다.</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("일차 잔차", M.RES_LIN, r => f(r, 0))}
        ${tr("지수 잔차", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>직선의 잔차는 양, 음, 다시 양으로 이어지며 U자 모양을 이룹니다. 직선이 따라가지 못하는 곡선성의 신호입니다. 지수함수의 잔차는 0 위아래로 패턴 없이 흩어지므로 지수 모형이 더 알맞습니다.</p>
      <p>부호는 그대로 읽습니다. 잔차가 양이면 모형이 그 지점에서 <b>과소평가</b>한 것이고, 음이면 <b>과대평가</b>한 것입니다. 3시간째에 직선은 ${f(M.linHat(3), 0)}을 예측했지만 실제는 ${M.COUNTS[3]}이어서 ${f(-M.RES_LIN[3], 0)}만큼 과대평가했습니다.</p>
`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "두 모형, 두 잔차그림",
  },
  {
    kicker: '2.7', title: "함수의 합성", sub: "한 함수의 출력이 다음 함수의 입력",
    body: `
      <p class="lede">${tex.inline(String.raw`(f \circ g)(x)`)}로도 쓰는 <b>합성</b> ${tex.inline('f(g(x))')}은 먼저 <i>g</i>를, 그 결과에 <i>f</i>를 적용합니다.</p>
      <p>여기서 ${tex.inline("g(x) = x - 1")}이고 ${tex.inline("f(x) = 2^x")}입니다. 점을 따라 내려가 보세요. 맨 위 줄은 <i>x</i>, 다음은 <i>g</i>(<i>x</i>), 즉 1 작은 값, 그다음은 2의 그 거듭제곱입니다.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>따라서 ${tex.inline("f(g(x)) = 2^{x-1}")}입니다. 순서를 바꾸면 다른 함수가 됩니다. ${tex.inline("g(f(x)) = 2^x - 1")}이고 ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}이며 ${M.f7(M.g7(M.X7))}이 아닙니다. 일반적으로 ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}입니다.</p>
      <ul class="rules">
        <li>${tex.inline('f(g(x))')}의 정의역은 <i>g</i>의 입력 중 출력이 <i>f</i>의 정의역에 들어가는 것들입니다.</li>
        <li><b>항등함수</b> ${tex.inline("I(x) = x")}은 아무것도 바꾸지 않습니다. ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>변환은 합성입니다. ${tex.inline('f(x - 1)')}은 <i>f</i>와 입력에 대한 덧셈 이동을 합성한 것이고, ${tex.inline('3f(x)')}은 <i>f</i> 뒤에 3배를 합성한 것입니다.</li>
        <li>함수를 <b>분해</b>하면 합성할 조각을 찾을 수 있습니다. ${tex.inline("h(x) = (x^2 + 1)^3")}은 ${tex.inline("g(x) = x^2 + 1")}와 ${tex.inline("f(x) = x^3")}을 쓴 ${tex.inline('f(g(x))')}입니다.</li>
      </ul>
      <p>합성은 표나 그래프에서도 읽을 수 있습니다. <i>g</i>(<i>x</i>)를 구한 다음, 그 값을 <i>f</i>의 입력으로 찾아보면 됩니다.</p>
`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, 그다음 x − 1, 그다음 2의 그 거듭제곱",
  },
  {
    kicker: '2.8', title: "역함수", sub: "함수를 되돌리기",
    body: `
      <p class="lede">함수의 <b>역함수</b> ${tex.inline('f^{-1}')}은 그 함수를 되돌립니다. ${tex.inline("f(a) = b")}이면 ${tex.inline("f^{-1}(b) = a")}이고, ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}입니다.</p>
      <p>입력과 출력을 바꾸면 그래프가 ${tex.inline("y = x")}에 대해 대칭이동합니다. <i>f</i> 위의 점 (<i>a</i>, <i>b</i>)는 ${tex.inline('f^{-1}')} 위의 (<i>b</i>, <i>a</i>)가 됩니다. <i>f</i>의 정의역은 ${tex.inline('f^{-1}')}의 치역이 되고, 치역은 정의역이 됩니다.</p>
      <p>역함수는 <i>f</i>가 <b>일대일</b>일 때, 곧 각 출력이 단 하나의 입력에서 나올 때만 존재합니다. 파란 직선 ${tex.inline("y = c")}은 포물선 ${tex.inline("y = x^2")} 전체와 ${tex.inline(String.raw`x = \pm\sqrt{c}`)}에서 두 번 만나므로 ${tex.inline('x^2')}은 모든 실수에서 역함수가 없습니다. <b>정의역을 제한</b>해 <i>x</i> ≥ 0만 남기면 일대일인 절반이 되고, 그 위에서 역함수는 ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)}(빨강)입니다.</p>
      <p><b>역함수 구하기.</b> ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}로 놓고 <i>x</i>와 <i>y</i>를 바꾼 다음 <i>y</i>에 대해 풉니다.</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>확인: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)}이고 ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}입니다. 역함수는 <i>f</i>가 한 일을 거꾸로 한 단계씩 되돌립니다. ${-M.LIN8.b}을 더한 다음 ${M.LIN8.m}으로 나눕니다.</p>
`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x ≥ 0에서의 x²와 그 대칭인 √x",
  },
  {
    kicker: '2.9', title: "로그식", sub: "묻는 것은 지수",
    body: `
      <p class="lede"><b>로그</b> ${tex.inline(String.raw`\log_b c`)}는 <i>b</i> &gt; 0, <i>b</i> ≠ 1, <i>c</i> &gt; 0일 때 밑 <i>b</i>를 <i>c</i>로 만드는 지수 <i>a</i>입니다.</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>식</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>왜냐하면</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>값</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>두 밑에는 따로 이름이 있습니다. 밑이 10인 ${tex.inline(String.raw`\log x`)}는 <b>상용로그</b>, 밑이 <i>e</i>인 ${tex.inline(String.raw`\ln x`)}는 <b>자연로그</b>입니다. 항상 ${tex.inline(String.raw`\log_b 1 = 0`)}이고 ${tex.inline(String.raw`\log_b b = 1`)}입니다.</p>
      <p>그림은 값 ${tex.inline("c = 10^u")}을 <b>로그 눈금</b>(빨강) 위에, 그 지수 ${tex.inline(String.raw`u = \log_{10} c`)}(파랑) 아래에 놓았습니다. 눈금에서 길이가 같으면 비가 같습니다. 1에서 10, 10에서 100, 100에서 1000은 거리가 같습니다. 이 때문에 로그 눈금에서는 크기가 매우 다른 값을 한 줄에 놓을 수 있습니다.</p>
      <p>어림은 이웃한 거듭제곱에서 나옵니다. ${M.EST9}은 10과 100 사이이므로 ${tex.inline(String.raw`\log_{10} ${M.EST9}`)}는 1과 2 사이이고, 실제로는 ${f(Math.log10(M.EST9), 3)}입니다.</p>
`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "로그 눈금 위의 지수",
  },
  {
    kicker: '2.10', title: "지수함수의 역함수", sub: "로그는 bˣ를 되돌린다",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")}는 일대일이므로 역함수가 있고, 그 역함수가 로그 ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}입니다.</p>
      <p>${tex.inline("y = 2^x")} 표의 모든 열을 서로 바꾸면 ${tex.inline(String.raw`y = \log_2 x`)} 표가 됩니다. 그림의 빨간 점이 바로 그렇게 합니다. 각 (<i>x</i>, 2<sup><i>x</i></sup>)이 ${tex.inline("y = x")}를 건너 (2<sup><i>x</i></sup>, <i>x</i>)로 날아갑니다.</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>그래서 두 함수는 서로의 특징을 맞바꿉니다. ${tex.inline('b^x')}는 정의역이 모든 실수, 치역이 <i>y</i> &gt; 0이고 수평 점근선이 <i>y</i> = 0입니다. ${tex.inline(String.raw`\log_b x`)}는 정의역이 <i>x</i> &gt; 0, 치역이 모든 실수이고 수직 점근선이 <i>x</i> = 0입니다. 각각이 다른 하나를 되돌립니다.</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>밑이 <i>e</i>일 때 ${tex.inline('e^x')}와 ${tex.inline(String.raw`\ln x`)}는 서로 역함수입니다. ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)}이고 ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}입니다.</p>
`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "2ˣ의 각 행을 서로 바꾼 것",
  },
  {
    kicker: '2.11', title: "로그함수", sub: "입력은 곱하고, 출력은 더한다",
    body: `
      <p class="lede"><b>로그함수</b>는 <i>a</i> ≠ 0, <i>b</i> &gt; 0, <i>b</i> ≠ 1일 때 ${tex.inline(String.raw`f(x) = a \log_b x`)} 꼴입니다. 곱셈적 변화를 덧셈적 변화로 바꿉니다.</p>
      <p>${tex.inline(String.raw`y = \log_2 x`)}에서는 입력이 두 배가 될 때마다 출력이 1씩 늘어납니다. 파란 계단은 (1, 0)에서 (2, 1), (4, 2), (8, 3), (16, 4)로 이어집니다. <b>비</b>가 같은 입력 구간에서 출력은 같은 <b>차</b>만큼 변합니다. 지수함수와 정확히 반대입니다.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p><i>a</i> &gt; 0이고 <i>b</i> &gt; 1일 때:</p>
      <ul class="rules">
        <li>정의역은 <i>x</i> &gt; 0, 치역은 모든 실수이며 <i>x</i>절편은 (1, 0)입니다.</li>
        <li><i>y</i>축은 수직 점근선입니다. ${tex.inline(String.raw`x \to 0^+`)}일 때 ${tex.inline(String.raw`\log_b x \to -\infty`)}.</li>
        <li>항상 증가하고 항상 위로 볼록합니다. ${tex.inline(String.raw`x \to \infty`)}일 때 ${tex.inline(String.raw`\log_b x \to \infty`)}이지만, <i>x</i>의 어떤 양의 거듭제곱보다도 더 느리게 커집니다.</li>
        <li>극값도 변곡점도 없습니다. 0 &lt; <i>b</i> &lt; 1이면 항상 감소합니다(그리고 아래로 볼록합니다).</li>
      </ul>
      <p>느리다는 것이 이 함수의 특징입니다. 입력이 두 배가 될 때마다 출력이 1 올라가므로 ${tex.inline(String.raw`\log_2 x`)}은 <i>x</i> = ${2 ** 10}에서야 10에 이릅니다.</p>
`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "x를 두 배로, y에 1을 더한다",
  },
  {
    kicker: '2.12', title: "로그식 다루기", sub: "늘리기는 곧 이동",
    body: `
      <p class="lede">로그는 지수이기 때문에 지수법칙마다 짝이 되는 로그법칙이 있습니다.</p>
      <table class="data">
        <tr><th>곱</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>나눗셈</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>거듭제곱</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>밑의 변환</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>곱의 법칙에 따라 ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}입니다. ${tex.inline(String.raw`y = \log_2 x`)}를 <i>y</i>축 쪽으로 1/<i>k</i>배 좁힌 곡선(파랑)은 ${tex.inline(String.raw`\log_2 k`)}만큼 들어 올린 곡선(빨강)과 같습니다. <i>k</i>가 1에서 4까지 움직이면 점 (${M.X12}, 1)은 (${M.X12}/<i>k</i>, 1)로 안쪽으로, 또 (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)})로 위쪽으로 움직여 둘 다 빨간 곡선 위에 놓입니다.</p>
      <p>그러므로 로그의 가로 확대는 세로 평행이동이며, 2.4의 짝입니다. 거듭제곱 법칙에 따라 ${tex.inline(String.raw`\log_b x^n`)}은 <i>n</i>배의 세로 확대이고, ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)}은 <i>x</i>축에 대한 대칭이동입니다.</p>
      <p><b>예.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}, ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}, 그리고 밑의 변환으로 ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. 모든 로그함수는 ${tex.inline(String.raw`\ln x`)}의 상수배입니다.</p>
`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "1/k배로 안쪽으로, 또는 log₂ k만큼 위로",
  },
  {
    kicker: '2.13', title: "지수·로그 방정식과 부등식", sub: "되돌리고, 확인하기",
    body: `
      <p class="lede">지수방정식을 풀려면 거듭제곱을 따로 떼어 로그를 취하고, 로그방정식을 풀려면 로그를 따로 떼어 지수로 올립니다. 역함수가 함수를 되돌립니다.</p>
      <p>그림은 모든 수준 <i>c</i>에 대해 한꺼번에 ${tex.inline(`${M.A13} \\cdot 2^x = c`)}을 풉니다. 곡선이 파란 직선과 만나는 곳은 ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}입니다. ${tex.inline(`c = ${M.LEVEL13}`)}에서:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>부등식</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)}은 방향만 알면 됩니다. ${tex.inline('2^x')}은 증가함수이므로 <i>x</i> &gt; ${M.solve13(M.LEVEL13)}에서 성립하며, 축에서 빨간 구간입니다. 감소함수(밑이 0과 1 사이)는 부등호의 방향을 뒤집습니다.</p>
      <p><b>밑이 <i>e</i>일 때.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)}에서 ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}이므로 ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}입니다.</p>
      <p><b>로그방정식.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)}을 정리하면 ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}이므로 ${tex.inline("x^2 - 2x = 8")}이고 <i>x</i> = 4 또는 <i>x</i> = −2입니다. 그런데 −2는 ${tex.inline(String.raw`\log_2 x`)}의 정의역 밖에 있어 <b>무연근</b>입니다. 해는 <i>x</i> = 4뿐입니다. 해는 항상 처음 방정식에 넣어 확인하세요.</p>
      <p>같은 단계로 역함수도 구합니다. ${tex.inline(`y = ${M.A13} \\cdot 2^x`)}의 역함수는 ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}입니다.</p>
`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "3 · 2ˣ가 한 수준과 만나는 곳",
  },
  {
    kicker: '2.14', title: "로그 모형", sub: "처음엔 빠르게 늘다가 느려진다",
    body: `
      <p class="lede">로그 모형 ${tex.inline(String.raw`y = a + b\ln x`)}은 처음에는 빠르게 늘다가 점점 더 느리게 느는 양, 또는 입력의 <b>비</b>가 같을 때 출력의 <b>차</b>가 같은 양에 알맞습니다.</p>
      <p>자료는 가상의 값입니다. 한 타자수의 분당 타수를 연습 한 주가 지날 때마다 잰 것입니다. 로그 회귀를 하면 다음을 얻습니다.</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>주 수가 두 배가 될 때마다 분당 ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)}타가 늘어납니다. 1주에서 2주 사이의 증가는 4주에서 8주 사이의 증가와 같습니다. 10주째의 예측값은 ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}이며, 자료 범위 밖으로 나간 <b>외삽</b>이므로 덜 믿어야 합니다.</p>
      <p>값이 10의 여러 거듭제곱에 걸쳐 있기 때문에 실제의 많은 양을 로그 눈금으로 잽니다.</p>
      <ul class="rules">
        <li>데시벨로 나타낸 <b>소리의 크기</b>: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. 세기가 두 배가 되면 ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB이 늘고, 10배가 되면 10 dB이 늘어납니다.</li>
        <li><b>산성도</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. ${tex.inline("[\\text{H}^+] = 10^{-3}")}인 용액은 pH가 3이고, 농도가 10배가 되면 pH가 1 내려갑니다.</li>
      </ul>
      <p>로그 모형과 지수 모형은 서로 역입니다. <i>y</i>가 <i>x</i>에 따라 지수적으로 늘면 <i>x</i>는 <i>y</i>에 따라 로그적으로 늘어납니다.</p>
`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "연습한 주 수에 따른 타자 속도",
  },
  {
    kicker: '2.15', title: "반로그 그래프", sub: "지수 자료를 직선으로 펴기",
    body: `
      <p class="lede"><b>반로그 그래프</b>는 <i>x</i>축은 일차 눈금으로 두고 <i>y</i>를 로그 눈금에 놓습니다. 이 그래프에서 지수 자료는 직선 위에 놓입니다.</p>
      <p>지수 모형 ${tex.inline("y = a b^x")}에 로그를 취합니다.</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>이것은 ${tex.inline(String.raw`\log_{10} y`)}에서의 직선이며 기울기는 ${tex.inline(String.raw`\log_{10} b`)}, 세로 절편은 ${tex.inline(String.raw`\log_{10} a`)}입니다. 1보다 큰 어떤 밑 <i>n</i>을 써도 마찬가지입니다.</p>
      <p>2.6의 세균 개수(가상의 값)는 보통 방안지에서는 위로 휘지만 반로그 방안지에서는 한 줄로 늘어섭니다. 최적 직선은 ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}이므로</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>모형은 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}이며, 매시간 세균이 약 ${f((X.b - 1) * 100, 0)}%씩 늘어납니다.</p>
      <p>반로그 그래프는 도구이면서 검사이기도 합니다. 한 줄로 늘어서는 자료는 지수적이고, 여전히 휘는 자료는 그렇지 않아 다른 모형이 필요합니다.</p>
`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "같은 개수를 두 종류의 방안지에 나타낸 것",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: 모든 x에서 양수이고, x = 0에서 1이며, 오른쪽으로 1 갈 때마다 두 배가 됩니다.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, 곧 x가 되게 하는 2의 거듭제곱입니다. x > 0에서만 정의되며 (1, 0)과 (2, 1)을 지납니다.", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "y = x에 대한 대칭이동은 모든 점의 좌표를 서로 바꾸므로 함수의 그래프를 역함수의 그래프로 바꿉니다.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "y = 2ˣ 위의 한 점과 y = log₂ x 위의 그 대칭점입니다. 회색 선분은 y = x와 직각으로 만납니다.", facts: st => { const u = M.open(s(st, 'open')); return [["2ˣ 위", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["log₂ x 위", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `등차수열: ${M.A0}에서 시작해 ${M.D}을 더합니다. 점들은 한 직선 위에 놓입니다.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `등비수열: ${M.G0}에서 시작해 ${M.R}을 곱합니다. 각 증가량은 바로 앞 증가량의 ${M.R}배입니다.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "n에서 n + 1로 한 단계. 파란 증가량은 항상 같고, 빨간 증가량은 커지지만 언제나 같은 배수로 커집니다.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: 일정한 변화율, 단위당 ${M.D}.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: 일정한 비, 단위당 ×${M.R}. 변화율은 계속 커집니다.`, facts: () => [["단위당 비", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "너비 1인 구간을 밀어 봅니다. 어디에 놓아도 직선은 같은 양만큼, 지수함수는 같은 배수만큼 변합니다.", facts: st => { const x = M.win(s(st, 'lin')); return [["f 변화량", `+${f(M.lin(x + 1) - M.lin(x))}`], ["g 변화량", `+${f(M.expo(x + 1) - M.expo(x))}`], ["g 비", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ와 y = (1/2)ˣ = 2⁻ˣ: 증가와 감소이며, 서로 y축에 대한 대칭입니다.", facts: () => [["x = 3에서의 2ˣ", '8'], ["x = 3에서의 (1/2)ˣ", '0.125']] },
  expLive: { text: "b가 바뀔 때의 y = bˣ. 1보다 크면 증가하고, 1보다 작으면 감소하며, 정확히 1이면 상수 1입니다.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "b⁰ = 1이므로 모든 bˣ는 x = 0에서 1입니다. a · bˣ의 절편은 a입니다.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "점 (1, 2)를 지나는 y = 2ˣ.", facts: () => [["x = 1에서", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ는 곱의 법칙에 따라 2ᵏ · 2ˣ와 같습니다.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "파란 이동은 왼쪽으로 k만큼, 빨간 확대는 위로 2ᵏ배. 둘 다 같은 새 곡선에 놓입니다.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["위로 ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): t년 뒤에 남은 탄소-14의 비율(%).`, facts: () => [['C(0)', `${M.C0}%`], ["연간 배율", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `반감기 1, 2, 3번(${M.HALF}년, ${2 * M.HALF}년, ${3 * M.HALF}년)이 지나면 50%, 25%, 12.5%가 남습니다.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "나이를 먹어 가는 시료. 남은 비율을 재서 C(t)를 t에 대해 풀면 나이를 알 수 있습니다.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "여섯 시간 동안 매시간 센 세균 배양액의 가상 개수.", facts: () => [["0시간째", `${M.COUNTS[0]}`], ["6시간째", `${M.COUNTS[6]}`]] },
  residLin: { text: `최소제곱직선 ŷ = ${f(L.a)} + ${f(L.b)}x. 자료의 휘어짐을 놓칩니다.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `지수 회귀 ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "직선의 잔차: 양끝에서는 양수이고 가운데에서는 음수입니다. 패턴이 있다면 더 나은 모형이 있다는 뜻입니다.", facts: () => [["3시간째", f(M.RES_LIN[3], 1)], ["6시간째", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "10배 더 촘촘한 눈금으로 나타낸 지수 모형의 잔차: 작고 패턴이 없습니다. 이 모형이 알맞습니다.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "입력, 맨 위 줄.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1을 먼저 적용합니다. 모든 입력이 왼쪽으로 1 움직입니다.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "g의 출력에 적용하는 f(u) = 2^u. 합치면 f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "정의역을 x ≥ 0으로 제한한 f(x) = x²: 이제 각 출력이 하나의 입력에서 나옵니다.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "포물선의 왼쪽 절반. 이것까지 있으면 양의 높이마다 입력이 x와 −x 두 개이므로 역함수가 없습니다.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: 제한한 포물선을 y = x에 대해 대칭이동한 것.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "수평선 y = c는 y = x²과 x = ±√c에서 만납니다. 입력은 둘, 출력은 하나입니다.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, 그리고 f 위의 (√c, c)에서 f⁻¹ 위의 (c, √c)로 이어지는 선분: 좌표를 서로 바꾼 같은 쌍입니다.", facts: st => { const c = M.c8(s(st, 'inv')); return [["f 위", `(${f(Math.sqrt(c))}, ${f(c)})`], ["f⁻¹ 위", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "지수 직선: 0에서 3까지의 log₁₀ c, 같은 간격.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "로그 눈금: 1에서 10, 10에서 100, 100에서 1000은 길이가 같고, 2는 log₁₀ 2 ≈ 0.301만큼 간 곳에 있습니다.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "로그 눈금 위의 값 c와 그 위의 지수: u = log₁₀ c일 때, 그리고 그때에만 c = 10^u입니다.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. 수평 점근선 y = 0은 역함수의 수직 점근선 x = 0이 됩니다.", facts: () => [['domain', "모든 실수"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, 2ˣ의 역함수.", facts: () => [['domain', "x > 0"], ['range', "모든 실수"]] },
  swapMirror: { text: "x와 y를 바꾸면 모든 점이 y = x에 대해 대칭이동합니다.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "2ˣ 표의 행들. 각 쌍을 서로 바꾸면 점이 y = log₂ x 위로 옮겨 갑니다.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: 증가하고, 위로 볼록하며, 위로 유계가 아니지만 매우 느립니다.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "y축, x = 0. x → 0⁺일 때 log₂ x → −∞이며, 이 함수는 x ≤ 0에서 정의되지 않습니다.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "입력은 1에서 16까지 두 배씩 늘고, 출력은 매번 1씩 오릅니다. 곱셈적 변화가 들어가고 덧셈적 변화가 나옵니다.", facts: () => [["입력의 비", '× 2'], ["출력의 차", '+ 1']] },
  logDot: { text: "x = 2^u에 있는 점: 높이가 u입니다.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "점 (2, 1)을 지나는 y = log₂ x.", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x (곱의 법칙).", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "파란 이동은 y축 쪽으로 1/k배 좁히고, 빨간 이동은 log₂ k만큼 들어 올립니다. 둘 다 새 곡선에 놓입니다.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["안쪽으로", `x = ${f(M.X12 / k)}`], ["위로", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: 항상 증가하므로 각 양의 수준에 정확히 한 번 도달합니다.`, facts: () => [["x = 0에서의 y", `${M.A13}`]] },
  solveLevel: { text: "수준 y = c: 방정식의 우변.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `교점: 3 · 2ˣ = c는 x = log₂(c/3)일 때, 그리고 그때에만 성립합니다.`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "곡선이 수준보다 위에 있는 곳: 3 · 2ˣ > c의 해집합이며, 교점 오른쪽의 구간입니다.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "가상의 값: 8주 동안 매주 연습한 뒤의 타자 속도.", facts: () => [["1주", `${M.WPM[0]} wpm`], ["8주", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `로그 회귀: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. x가 두 배가 될 때마다 같은 양이 늘어납니다.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "x주째에 모형이 내놓는 예측값.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "보통 축에 나타낸 개수와 지수 모형: 위로 휘는 곡선입니다.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "세로축을 로그 눈금으로 바꾼 같은 개수: 10, 100, 1000이 같은 간격입니다.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "반로그 방안지에서 모형은 직선입니다. 기울기는 log₁₀ b, 절편은 log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "모형의 한 순간을 두 그래프에 모두 그린 것.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
