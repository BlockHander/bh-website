// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "1장", title: "다항함수와 유리함수", sub: "입력에 따라 출력이 어떻게 변하는가",
    body: `
      <p class="lede">함수는 모든 입력에 출력 하나를 짝지어 줍니다. Precalculus는 입력이 변할 때 출력이 어떻게 <b>변하는지</b>를 묻습니다. 어디서 오르고 내리는지, 얼마나 빠른지, 멀리 가면 어떻게 되는지입니다.</p>
      <p>그래프는 삼차함수 ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}입니다. 인수를 보면 그래프가 <i>x</i>축과 만나는 <b>영점</b> ${M.ZEROS0.map(z => g(z)).join(', ')}을 알 수 있습니다. 빨간 <b>할선</b>이 그래프를 따라 미끄러지고, 그 기울기는 구간에서의 <b>평균변화율</b>입니다. [${M.EX0[0]}, ${M.EX0[1]}]에서:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>이 장은 AP Precalculus의 Unit 1로, 시험에서 가장 큰 단원입니다(약 30–40%). <b>다항</b>함수(<i>x</i>의 거듭제곱의 합)와 <b>유리</b>함수(다항식을 다항식으로 나눈 꼴)를 다루는 도구를 쌓습니다. 변화율, 영점, 끝 거동, 점근선과 구멍, 변환, 그리고 마지막으로 실제 자료를 나타내는 함수를 고르고 만드는 일까지입니다.</p>
`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "삼차함수와 그 영점, 그리고 할선",
  },
  {
    kicker: '1.1', title: "함께 변하다", sub: "입력과 출력이 함께 변한다",
    body: `
      <p class="lede">함수 <i>f</i>는 각 입력 <i>x</i>를 출력 <i>f</i>(<i>x</i>) 하나에 보냅니다. 입력이 변하면 출력도 함께 변합니다. 그래프는 둘을 한꺼번에 보여 줍니다. 입력은 <i>x</i>축을 따라, 출력은 높이로 나타납니다.</p>
      <p><i>x</i>가 움직일 때 ${tex.inline("f(x) = x^3 - 3x")} 위의 점을 따라가 보세요. 회색 보조선이 입력은 <i>x</i>축으로, 출력은 <i>y</i>축으로 이어 줍니다.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p>어떤 구간에서 입력이 커질 때 출력이 항상 커지면 <i>f</i>는 그 구간에서 <b>증가</b>합니다. 그 구간의 모든 <i>a</i> &lt; <i>b</i>에 대해 <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>)입니다. 출력이 항상 작아지면 <b>감소</b>합니다. 여기서 <i>f</i>는 <i>x</i> &lt; ${M.TURN1[0]}에서 증가하고(빨강), ${M.TURN1[0]}과 ${M.TURN1[1]} 사이에서 감소하며(파랑), ${M.TURN1[1]} 이후 다시 증가합니다.</p>
      <p>그래프가 <i>x</i>축 위에 있는 곳에서 출력은 <b>양수</b>이고 아래에 있는 곳에서 <b>음수</b>입니다. 부호는 <i>f</i>(<i>x</i>) = 0인 입력, 곧 <b>영점</b>에서 바뀝니다. 여기서는 0과 ±√3 ≈ ±${f(M.ZERO1)}입니다.</p>
      <p>상황 속에서도 같은 말이 쓰입니다. 꽃병에 물을 일정한 속도로 부으면 깊이는 늘어나는데, 병이 좁은 곳에서는 빠르게, 넓은 곳에서는 느리게 늘어납니다. 부피에 대한 깊이의 그래프는 두 양이 함께 변하는 모습을 그린 그림입니다.</p>
`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "입력과 그 출력",
  },
  {
    kicker: '1.2', title: "변화율", sub: "할선의 기울기와 한 점에서의 기울기",
    body: `
      <p class="lede">[<i>a</i>, <i>b</i>]에서 <i>f</i>의 <b>평균변화율</b>은 입력의 변화량에 대한 출력의 변화량의 비, 곧 (<i>a</i>, <i>f</i>(<i>a</i>))에서 (<i>b</i>, <i>f</i>(<i>b</i>))까지 지나는 할선의 기울기입니다.</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>한 점에서의 변화율</b>은 그 점 둘레의 점점 더 작은 구간에서의 평균변화율로 근사합니다. ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)}의 <i>x</i> = ${M.A2}에서 [${M.A2} − <i>h</i>, ${M.A2}](파랑)과 [${M.A2}, ${M.A2} + <i>h</i>](빨강)에서 할선을 잡아 보세요.</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>두 열은 양쪽에서 ${M.RATE2}에 다가갑니다. <i>x</i> = ${M.A2}에서의 변화율은 ${M.RATE2}이며, 점선으로 그린 접선의 기울기입니다. <i>x</i> = ${M.B2}에서 같은 계산을 하면 ${M.RATE2B}입니다.</p>
      <p>둘을 비교하면 ${M.A2}에서의 변화율이 ${M.B2}에서의 변화율보다 크므로, <i>x</i>가 커질수록 그래프는 더 가팔라집니다. 기억할 두 가지 연결:</p>
      <ul class="rules">
        <li>변화율이 양수이면 그곳에서 <i>f</i>는 증가하고, 음수이면 감소합니다.</li>
        <li>변화율이 증가하는 곳에서 그래프는 <b>아래로 볼록</b>하고(이 그래프처럼 위로 휘어집니다), 감소하는 곳에서는 <b>위로 볼록</b>합니다.</li>
      </ul>
`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "양쪽에서 다가오는 할선",
  },
  {
    kicker: '1.3', title: "일차함수와 이차함수의 변화율", sub: "일정한 변화, 그리고 일정하게 변하는 변화",
    body: `
      <p class="lede">입력을 같은 양씩 움직이며 출력을 지켜보세요. 변화의 패턴으로 일차함수와 이차함수를 구별할 수 있습니다.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["변화의 변화", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>일차</b>: 평균변화율은 모든 구간에서 같고 기울기 ${M.D1L[0]}과 같습니다. 입력 간격이 같으면 출력의 변화량도 같습니다.</p>
      <p><b>이차</b>: 길이가 같은 연속한 구간들에서 평균변화율은 ${M.D1Q.map(d => g(d)).join(', ')}입니다. 일정하지는 않지만 한 단계마다 일정한 비율 ${M.D2Q[0]}로 변합니다. 간격이 1인 ${tex.inline("ax^2 + bx + c")}에서 그 상수는 2<i>a</i>입니다.</p>
      <p>변화율로 꼭짓점도 찾을 수 있습니다. 변화율은 <i>x</i> = 2까지 음수이고(함수가 감소) 그 뒤로는 양수이므로(증가) 최솟값은 <i>x</i> = 2에 있습니다. 변화율이 증가하므로 포물선은 아래로 볼록합니다. <i>a</i> &lt; 0이면 변화율이 감소하여 위로 볼록해집니다.</p>
`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "같은 간격, 두 가지 패턴",
  },
  {
    kicker: '1.4', title: "다항함수와 변화율", sub: "전환점, 변곡점, 전역 극값",
    body: `
      <p class="lede"><b>다항함수</b>는 계수가 실수이고 <i>a<sub>n</sub></i> ≠ 0일 때 ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)} 꼴입니다. <b>차수</b>는 <i>n</i>이고 <i>a<sub>n</sub></i>은 <b>최고차항의 계수</b>입니다. 0이 아닌 상수는 차수가 0인 다항식입니다.</p>
      <p>그래프는 ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}입니다. 빨간 직선은 곡선의 기울기, 곧 변화율을 따라 움직입니다.</p>
      <ul class="rules">
        <li><b>극대</b>는 변화율이 양수에서 음수로 바뀌는 곳입니다. (${M.MAX4}, ${g(M.VMAX4)}).</li>
        <li><b>극소</b>는 음수에서 양수로 바뀌는 곳입니다. (${g(M.MIN4[0])}, ${g(M.VMIN4)})와 (${M.MIN4[1]}, ${g(M.VMIN4)}).</li>
        <li><b>변곡점</b>은 변화율이 증가에서 감소로, 또는 그 반대로 바뀌어 오목성이 달라지는 곳입니다. <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>함수가 취하는 가장 낮은 값 ${g(M.VMIN4)}은 <b>전역 최솟값</b>입니다. 짝수 차수의 다항함수에는 항상 전역 최댓값이나 전역 최솟값이 있습니다(여기처럼 <i>a<sub>n</sub></i> &gt; 0이면 최솟값). 홀수 차수의 다항함수는 출력이 ∞와 −∞ 양쪽으로 뻗어 나가므로 둘 다 없습니다.</p>
      <p>영점은 ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])}과 ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}입니다. 상수가 아닌 다항식의 서로 다른 두 실수 영점 사이에는 반드시 극대나 극소가 있습니다. 여기서는 ${g(M.MIN4[0])}에서 극소, ${M.MAX4}에서 극대, ${M.MIN4[1]}에서 극소입니다.</p>
`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "사차함수의 전환점",
  },
  {
    kicker: '1.5', title: "다항함수와 복소수 영점", sub: "차수 n이면 영점이 n개, 중복도를 센다",
    body: `
      <p class="lede">차수가 <i>n</i>인 다항식은 중복도를 세면 복소수 영점이 정확히 <i>n</i>개입니다. 실수인 것도 있고 아닌 것도 있습니다.</p>
      <p>차수가 2 + 1 + 2 = ${M.DEG5}인 ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}를 보세요. 영점은 다음과 같습니다.</p>
      ${rows(['zero', 'multiplicity', "그래프 위"], [['−2', '2', "<i>x</i>축에 닿고 가로지르지 않는다"], ['1', '1', "<i>x</i>축을 가로지른다"], ["<i>i</i>, −<i>i</i>", "각 1개", "<i>x</i>절편 없음: 실수가 아님"]])}
      <ul class="rules">
        <li>(<i>x</i> − <i>a</i>)가 <i>p</i>(<i>x</i>)의 인수일 때, 그리고 그때에만 <i>a</i>는 <i>p</i>의 영점입니다. <i>a</i>가 실수이면 (<i>a</i>, 0)은 <i>x</i>절편입니다.</li>
        <li>(<i>x</i> − <i>a</i>)가 <i>k</i>번 나타나면 <i>a</i>의 <b>중복도</b>는 <i>k</i>입니다. 중복도가 짝수인 실수 영점에서는 그래프가 축에 닿았다가 되돌아가고, 홀수이면 축을 가로지릅니다.</li>
        <li>계수가 실수이면 실수가 아닌 영점은 <b>켤레 쌍</b>으로 나타납니다. <i>a</i> + <i>bi</i>가 영점이면 <i>a</i> − <i>bi</i>도 영점입니다.</li>
      </ul>
      <p>그림은 마지막 인수를 ${tex.inline("x^2 + q")}로 바꾸고 <i>q</i>를 움직입니다. <i>q</i> &lt; 0이면 영점 ±√(−<i>q</i>)는 실수이고 빨간 <i>x</i>절편 두 개입니다. <i>q</i> = 0에서 만나고, 그 뒤 함께 실수축을 떠나 허수축 위아래로 ±<i>i</i>√<i>q</i>로 갑니다. 차수와 영점의 개수는 바뀌지 않습니다.</p>
      <p><b>짝함수와 홀함수.</b> 모든 <i>x</i>에 대해 <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>)이면 <i>f</i>는 <b>짝함수</b>입니다(<i>y</i>축 대칭). 1.4의 ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)}가 그 예입니다. <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>)이면 <b>홀함수</b>입니다(원점 대칭). 1.1의 ${tex.inline("x^3 - 3x")}가 그 예입니다. 짝수 차수의 항만 있는 다항식은 짝함수이고, 홀수 차수의 항만 있으면 홀함수입니다.</p>
`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "실수 영점과 켤레 쌍",
  },
  {
    kicker: '1.6', title: "다항함수와 끝 거동", sub: "멀리서는 최고차항이 전부다",
    body: `
      <p class="lede">함수의 <b>끝 거동</b>은 <i>x</i> → ∞와 <i>x</i> → −∞일 때 출력이 어떻게 되는지입니다. 다항함수에서는 최고차항만으로 정해집니다.</p>
      <p>빨간 곡선은 ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}입니다. 곡선을 담은 창이 원래 크기의 ${M.ZOOM6}배까지 커졌다가 되돌아옵니다. 축의 숫자를 보세요. 멀리서 보면 영점이 원점으로 몰리고 굴곡이 사라지며, 곡선은 최고차항 ${tex.inline('-x^3')}(파랑) 위에 놓입니다. <i>x</i> = ${X6 * M.ZOOM6}에서 <i>p</i>(<i>x</i>)는 −<i>x</i>³의 ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)}배입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i>이 짝수", "양쪽 끝이 위로", "양쪽 끝이 아래로"], ["<i>n</i>이 홀수", "왼쪽은 아래로, 오른쪽은 위로", "왼쪽은 위로, 오른쪽은 아래로"]])}
      <p>이유는 ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}이고, 대괄호 안에서 1 뒤의 모든 항이 |<i>x</i>|가 커지면 0으로 줄어들기 때문입니다. 극한 기호는 “<i>x</i>가 한없이 커질 때 <i>p</i>(<i>x</i>)는 한없이 작아진다”로 읽습니다.</p>
`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "최고차항으로 축소하기",
  },
  {
    kicker: '1.7', title: "유리함수와 끝 거동", sub: "최고차항의 비",
    body: `
      <p class="lede"><b>유리함수</b>는 <i>q</i>가 영다항식이 아닐 때 다항식의 비 ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)}입니다. 멀리서는 각 다항식이 최고차항처럼 행동하므로 <i>r</i>는 두 최고차항의 비처럼 행동합니다.</p>
      ${rows(['degrees', "수평 점근선", "멀리서"], [["분자 &lt; 분모", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["분자 = 분모", "<i>y</i> = 최고차항 계수의 비", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["분자 &gt; 분모", "없음, 다항식처럼 행동", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>각 판에서 빨간 점과 파란 점이 −∞와 ∞ 쪽으로 달려 나가 빨간 점선을 따라 자리 잡습니다. 차수가 같으면 ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}입니다. 2에 가까워지지만 아래쪽에서는 끝내 닿지 않습니다.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>분자의 차수가 분모의 차수보다 정확히 하나 크면 그래프는 <b>사선 점근선</b>, 곧 나눗셈(1.11)으로 구하는 직선 <i>y</i> = <i>mx</i> + <i>b</i>에 가까워집니다. 여기서는 <i>y</i> = <i>x</i> + ${M.SLANT7[1]}입니다. 그래프는 수평 점근선이나 사선 점근선을 가로지를 수 있습니다. 점근선은 양쪽 끝의 모습만 말해 줍니다.</p>
`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "차수에 따른 세 경우",
  },
  {
    kicker: '1.8', title: "유리함수와 영점", sub: "분자는 0이고 분모는 0이 아닌 곳",
    body: `
      <p class="lede">${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)}의 실수 영점은 분자 <i>p</i>의 실수 영점 중 <i>r</i>의 정의역에 속하는 것, 곧 <i>p</i>는 0이고 <i>q</i>는 0이 아닌 입력입니다.</p>
      <p>${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}의 영점은 ${M.ZEROS8.map(z => g(z)).join(' and ')}입니다. 입력 ${M.VA8.map(z => g(z)).join(' and ')}은 정의역에 없습니다. 그곳에서 분모가 0이고 그래프에 수직 점근선이 있기 때문입니다(1.9).</p>
      <p>출력의 부호는 영점이나 <i>r</i>가 정의되지 않는 곳에서만 바뀔 수 있습니다. 그러므로 이 네 입력이 수직선을 구간으로 나누고, 각 구간에서 시험 입력 하나로 그 구간 전체의 부호를 알 수 있습니다.</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["시험 <i>x</i>", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>이것으로 부등식을 풉니다. ${tex.inline(String.raw`r(x) \ge 0`)}는 그래프가 축 위나 축 위에 있는 곳(빨강)이며 <i>x</i> ≤ −2, 또는 −1 &lt; <i>x</i> ≤ 1, 또는 <i>x</i> &gt; 3입니다. 영점은 포함하지만(그곳에서 <i>r</i> = 0) 점근선은 결코 포함하지 않습니다.</p>
      <p>분자의 영점이 분모의 영점이기도 하면 <i>r</i>의 영점이 아닙니다. 그것은 구멍이거나 점근선입니다(1.10).</p>
`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "영점과 부호표",
  },
  {
    kicker: '1.9', title: "유리함수와 수직 점근선", sub: "분모가 0이고, 0으로 남는 곳",
    body: `
      <p class="lede"><i>a</i>가 분모의 실수 영점이면서 분자의 영점이 아니거나, 분모에서 중복도가 더 높은 영점이면 직선 <i>x</i> = <i>a</i>는 <i>r</i>의 <b>수직 점근선</b>입니다. 그 근처에서 출력은 한없이 커집니다.</p>
      <p>${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)}에서 분모는 ${M.VA9.map(z => g(z)).join(' and ')}에서 0이고 분자는 결코 0이 아닙니다.</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>양쪽의 부호는 인수에서 나옵니다. <i>x</i> = −1 근처에서는 인수 <i>x</i> + 1의 부호가 바뀌므로 양쪽이 반대 방향으로 갑니다. <i>x</i> = 2 근처에서는 인수가 제곱이라 양쪽에서 양수이므로 양쪽이 모두 위로 갑니다. 중복도가 홀수이면 반대 방향, 짝수이면 같은 방향입니다.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)}는 <i>x</i>가 <i>a</i>보다 큰 값들을 거쳐 오른쪽에서 <i>a</i>에 다가간다는 뜻이고, ${tex.inline(String.raw`\lim_{x\to a^-}`)}는 왼쪽에서 다가간다는 뜻입니다.</p>
`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "홀수와 짝수 점근선",
  },
  {
    kicker: '1.10', title: "유리함수와 구멍", sub: "약분되는 인수",
    body: `
      <p class="lede"><i>a</i>가 분자와 분모의 영점이고 분자에서의 중복도가 분모에서의 중복도 이상이면, 그래프는 <i>x</i> = <i>a</i>에 <b>구멍</b>, 곧 빠진 점 하나가 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>인수 <i>x</i> − 2는 위와 아래에서 한 번씩 약분되므로 <i>x</i> = ${M.HOLE10[0]}은 구멍입니다. 구멍의 높이는 간단히 한 식이 그곳에서 주는 값이며, 양쪽이 다가가는 극한값이기도 합니다.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>인수 <i>x</i> + 1은 약분되지 않으므로 <i>x</i> = ${M.VA10}은 수직 점근선입니다. <i>x</i> + 3이 분자에 남으므로 <i>x</i> = ${M.ZERO10}이 유일한 영점입니다. 2는 분자를 0으로 만들지만 영점이 아님에 유의하세요.</p>
      <p>분모에서의 중복도가 더 높으면 약분 후에도 분모에 인수가 남아 구멍이 아니라 점근선이 됩니다. ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)}은 <i>x</i> = 2에 수직 점근선이 있습니다.</p>
`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "(2, 5/3)의 구멍",
  },
  {
    kicker: '1.11', title: "다항식과 유리식의 같은 표현들", sub: "인수분해한 꼴, 표준형, 나눈 꼴, 전개한 꼴",
    body: `
      <p class="lede">같은 함수를 여러 방식으로 쓸 수 있습니다. 각 꼴은 다른 꼴이 숨기는 것을 보여 줍니다.</p>
      <ul class="rules">
        <li><b>표준형</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")}은 최고차항(끝 거동)과 <i>y</i>절편 6을 보여 줍니다.</li>
        <li><b>인수분해한 꼴</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")}은 영점을 보여 주며, 유리함수에서는 점근선과 구멍도 보여 줍니다.</li>
      </ul>
      <p><b>다항식의 긴 나눗셈</b>은 유리함수를 다항식과 나머지 분수의 합으로 고쳐 씁니다. ${tex.inline("x^2 + x + 1")}을 ${tex.inline("x - 1")}로 나눕니다. <i>x</i>(<i>x</i> − 1)이 <i>x</i>² − <i>x</i>를 덜어 내고 2<i>x</i> + 1이 남으며, 2(<i>x</i> − 1)이 2<i>x</i> − 2를 덜어 내고 ${M.REM11}이 남습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>|<i>x</i>|가 커지면 나머지 항(파란 간격)은 0으로 줄어드므로 몫 <i>y</i> = <i>x</i> + ${M.Q11[1]}은 사선 점근선입니다. 일반적으로 <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>이면 <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>입니다. 나머지가 0이면 나누는 식은 인수입니다.</p>
      <p><b>이항정리</b>는 ${tex.inline("(a + b)^n")}을 파스칼의 삼각형 <i>n</i>행의 수로 전개합니다. 각 수는 위의 두 수의 합입니다.</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>${M.BIN11}행은 ${M.PASCAL[M.BIN11].join(', ')}이므로 ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}입니다.</p>
`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "나눗셈과 파스칼의 삼각형",
  },
  {
    kicker: '1.12', title: "함수의 변환", sub: "이동, 늘리기, 대칭",
    body: `
      <p class="lede">그래프를 이동하고 늘려서 부모 함수 <i>f</i>로부터 새 함수를 만들 수 있습니다. 빨간 그래프는 [−2, 2]에서 회색 ${tex.inline("f(x) = x^3 - 3x")}로부터 만든 ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}이며, 그림은 <i>h</i>, <i>k</i>, <i>a</i>, <i>b</i>를 하나씩 바꿉니다.</p>
      ${rows(['form', "<i>f</i>의 그래프"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "세로로 <i>k</i>만큼 평행이동 (<i>k</i> &gt; 0이면 위로)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "가로로 <i>h</i>만큼 평행이동 (<i>h</i> &gt; 0이면 오른쪽), <i>f</i>(<i>x</i> + <i>h</i>)는 왼쪽으로 이동"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "세로로 |<i>a</i>|배 늘림, <i>a</i> &lt; 0이면 <i>x</i>축에 대해 대칭이동"], ["<i>f</i>(<i>bx</i>)", "가로로 1/|<i>b</i>|배 늘림, <i>b</i> &lt; 0이면 <i>y</i>축에 대해 대칭이동"]])}
      <p>덧셈적 변화는 평행이동하고 곱셈적 변화는 늘리거나 줄입니다. <i>f</i> 바깥의 변화는 출력에 작용하여 말 그대로 하고, 안쪽의 변화는 입력에 작용하여 반대로 합니다. <i>x</i> − ${FIN.h}은 오른쪽으로 옮기고, <i>b</i> = ${FIN.b}은 그래프의 너비를 절반으로 좁힙니다.</p>
      <p>정의역과 치역도 그래프와 함께 움직입니다. 그림이 끝날 때 <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}입니다.</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>정의역 [−2, 2]는 1/${FIN.b}배로 좁아지고 ${FIN.h}만큼 이동하여 [${g(DOMF[0])}, ${g(DOMF[1])}]이 됩니다. 치역 [−2, 2]는 ${FIN.a}배로 늘어나고 위로 ${FIN.k}만큼 이동하여 [${g(RANF[0])}, ${g(RANF[1])}]이 됩니다. 축 위의 파란 막대가 둘 다 보여 줍니다.</p>
`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "함수 모형 선택과 가정 서술", sub: "어떤 종류의 함수가, 어떤 정의역에서 맞는가",
    body: `
      <p class="lede">자료를 모형화하려면 변화의 패턴이 자료와 같은 종류의 함수를 고르고, 모형이 의미를 갖는 가정과 정의역을 서술합니다.</p>
      <p>공을 위로 던지고 1초마다 높이를 쟀습니다(가상의 자료).</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["변화의 변화", ...M.D2_13.map(d => g(d))]])}
      <p>일차 차분이 일정하지 않으므로 일차 모형은 틀렸습니다. 처음 두 점을 지나는 점선은 <i>t</i> = 4에서 ${g(M.lin13(4))} m를 예측하지만 실측값은 ${g(M.H13[4])} m입니다. 이차 차분은 ${g(M.D2_13[0])}으로 일정하므로 이차함수가 정확히 맞습니다.</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>일차</b>: 변화율이 대략 일정합니다.</li>
        <li><b>이차</b>: 변화율이 대략 일정하게 변하거나, 자료가 오르다가 하나의 극값을 중심으로 대칭으로 내려갑니다.</li>
        <li><b>삼차</b> 이상: 꺾임이 더 많거나, 변화율의 변화율도 변합니다.</li>
        <li><b>구간별 함수</b>: 입력의 구간마다 패턴이 다릅니다.</li>
        <li><b>유리함수</b>: 서로 반비례하거나 어떤 값에 가까워지며 평평해지는 양입니다.</li>
      </ul>
      <p><b>가정.</b> 이 모형은 공기 저항을 무시하며, 공이 공중에 있는 동안, 곧 던진 순간부터 <i>h</i>(<i>t</i>) = 0이 될 때까지인 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}에서만 성립합니다. 그 정의역 밖에서 출력(음의 높이)은 아무 의미가 없습니다.</p>
`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "맞지 않는 직선, 맞는 포물선",
  },
  {
    kicker: '1.14', title: "함수 모형의 구성과 적용", sub: "상황에서 함수로, 그리고 다시 상황으로",
    body: `
      <p class="lede">모형을 세운다는 것은 입력의 이름을 정하고, 상황의 기하나 규칙에서 그것으로 출력을 표현하고, 상황이 허용하는 정의역을 찾는 일입니다. 그러면 모형이 질문에 답합니다.</p>
      <p>${M.L14} × ${M.W14}인치 판의 네 모서리에서 <i>x</i> × <i>x</i> 정사각형을 잘라 내고 옆면을 접어 올립니다. 상자는 깊이가 <i>x</i>, 길이가 ${M.L14} − 2<i>x</i>, 너비가 ${M.W14} − 2<i>x</i>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>정의역은 상황에서 나옵니다. 잘라 낸 크기는 양수여야 하고, ${M.W14}인치 변은 <i>x</i> = ${M.DOM14[1]}에서 바닥이 납니다. 삼차함수의 다른 거동(그 너머의 음의 부피)은 모형 밖입니다.</p>
      <ul class="rules">
        <li><b>가장 큰 상자</b>: 그래프(또는 계산기)에서 최댓값은 <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³에서 나옵니다.</li>
        <li><b>${M.GOAL14} in³ 상자</b>: <i>V</i>(<i>x</i>) = ${M.GOAL14}을 풉니다. 해 하나는 정확히 <i>x</i> = ${g(M.SOL14[0])}입니다. ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. 다른 해는 <i>x</i> ≈ ${f(M.SOL14[1])}입니다.</li>
      </ul>
      <p>다른 모형도 같은 방식으로 세웁니다. 입력이 서로 다른 <i>n</i> + 1개의 점을 지나는 <i>n</i>차 다항식을 맞출 수 있습니다. 개당 평균 비용 ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)}달러처럼 비를 나타낼 때는 유리함수 모형이 알맞고, 그 수평 점근선 3은 고정 비용 $500이 널리 퍼졌을 때의 개당 비용입니다. 답은 항상 상황의 단위로 쓰고, 상황의 한계에 비추어 확인하세요.</p>
`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "뚜껑 없는 상자와 그 부피",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "차수가 3인 다항식: 일차 인수 셋이므로 영점이 셋입니다. 극대까지 오르고, 극소까지 내려가고, 그 뒤로는 계속 오릅니다.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "각 인수 x − a는 x = a에서 영점을 만듭니다. 각 영점의 중복도가 1이므로 그래프는 영점마다 x축을 가로지릅니다.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "구간의 두 끝에서 곡선을 지나는 직선. 그 기울기, 곧 입력의 변화에 대한 출력의 변화가 그 구간의 평균변화율입니다.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "f가 증가하는 곳: 입력이 클수록 출력이 항상 큽니다.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "f가 감소하는 곳: (−1, 2)에서 (1, −2)까지 내려가며, 입력이 클수록 출력이 작습니다.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "입력 하나와 그 출력. 입력이 오른쪽으로 움직일 때 출력이 오르는지 내리는지 보세요.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. 어떤 x에서든 변화율이 x 자체이므로 오른쪽으로 갈수록 가팔라집니다.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "변화율을 구하려는 점. 점 하나만으로는 변화를 볼 수 없고, 가까운 점들이 보여 줍니다.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "[2 − h, 2]와 [2, 2 + h]에서의 할선. 왼쪽 기울기는 x = 2에서의 변화율보다 조금 작고 오른쪽은 조금 큽니다. h가 줄면 둘 다 가까워집니다.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["왼쪽 기울기", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["오른쪽 기울기", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "(2, 2)에서의 접선 y = 2x − 2. 그 기울기가 x = 2에서의 변화율입니다.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. 그래프가 직선입니다. 어디서나 변화율이 2로 같습니다.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. 꼭짓점 (2, 1)은 변화가 음수에서 양수로 바뀌는 곳입니다.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "회색 구간은 각각 1이고, 빨간 증가량은 각각 출력의 변화입니다. 직선에서는 모두 같습니다.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "포물선에서는 증가량이 단계마다 같은 양씩 커집니다. 이차 차분이 일정합니다.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["변화의 변화", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, 차수가 4인 짝함수. 양 끝이 모두 올라가므로 전역 최솟값은 있지만 전역 최댓값은 없습니다.", facts: () => [['degree', '4'], ["최고차항의 계수", '1/4']] },
  p4Ext: { text: "전환점. 각 전환점에서 변화율의 부호가 바뀝니다. 극대에서는 양수에서 음수로, 극소에서는 음수에서 양수로.", facts: () => [["극대", `(${M.MAX4}, ${g(M.VMAX4)})`], ["전역 최소", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "변곡점. 변화율이 감소를 멈추고 증가하기 시작하므로(또는 그 반대) 그래프가 위로 볼록에서 아래로 볼록으로 바뀝니다.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "움직이는 점에서의 기울기: p가 증가하는 곳에서는 양수, 감소하는 곳에서는 음수, 전환점마다 0.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["변화율", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "마지막 인수가 x² + q인 5차 다항식. q = 1이면 이 쪽의 예이며, 그래프는 −2에서 축에 닿고 1에서 가로지릅니다.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "움직이지 않는 영점: 제곱 인수에서 나오는 −2(닿음)와 1(가로지름). 복소평면의 실수축 위에도 있습니다.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "x² + q의 영점. q < 0이면 실수이고 그래프가 그곳에서 축을 가로지르며, q > 0이면 켤레 쌍 ±i√q이고 그래프는 결코 닿지 않습니다.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "최고차항 −x³. s배로 축소해도 −x³은 −(sx)³/s³ = −x³이 됩니다. 어느 배율에서나 같아 보입니다.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "지금 배율에서의 다항식. 낮은 차수의 항은 x³보다 느리게 커지므로 충분히 축소하면 최고차항 속으로 사라집니다.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["가장자리에서 p(x)/(−x³)", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): 분모가 분자보다 빨리 커지므로 출력이 양 끝에서 0으로 줄어듭니다.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): 분자와 분모가 같은 속도로 커지므로 출력이 최고차항 계수의 비 2에 가까워집니다.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): 분자의 차수가 하나 더 높으므로 그래프가 직선 y = x + 2를 따릅니다. x = 1에 수직 점근선도 있습니다.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "그래프가 x축 위에 있으면 빨강, 아래에 있으면 파랑. 색은 영점이나 점근선에서만 바뀝니다.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "유리함수. 인수분해하면 영점과 점근선을 바로 읽을 수 있습니다.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["정의역에 없음", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1과 x = 3은 분모를 0으로 만들고 분자는 0으로 만들지 않으므로 수직 점근선입니다. 차수가 같으므로 수평 점근선은 y = 1입니다.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "분자는 0이고 분모는 0이 아닌 영점. 각각 중복도가 1이므로 그래프가 그곳에서 축을 가로지릅니다.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "움직이는 시험 입력. 그 출력의 부호는 입력이 속한 구간 전체의 부호와 같습니다.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): 분자가 4이므로 결코 0이 되지 않고, 양 끝에서 0으로 향합니다.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1은 −1에서 부호가 바뀌므로, 출력이 왼쪽에서는 −∞로 곤두박질치고 오른쪽에서는 ∞로 치솟습니다.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)²은 2의 양쪽에서 양수이므로, 출력이 양쪽에서 모두 ∞로 치솟습니다.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "(x + 3)/(x + 1)과 같은 그래프이지만 x = 2에서 점 하나가 빠져 있습니다.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2는 분자와 분모에 한 번씩 있는 인수이므로 약분됩니다. 점 (2, 5/3)이 빠져 있습니다. r(2)는 정의되지 않지만 그곳의 극한은 5/3입니다.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1은 약분되지 않으므로 x = −1에 수직 점근선이 있습니다. 차수가 같으므로 y = 1에 수평 점근선이 있습니다.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "유일한 영점 −3, 분자에 남은 인수 x + 3에서 나옵니다.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "양쪽에서 x = 2에 다가오는 점들. 두 높이 모두 구멍의 높이 5/3으로 향합니다.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "유리함수와 그 나눈 꼴: x + 2에 양 끝에서 사라지는 나머지 분수를 더한 것.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "몫 y = x + 2. x = 1에서 멀리서는 그래프가 이 직선을 따라 달립니다. 사선 점근선입니다.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "움직이는 x에서 곡선과 직선 사이의 간격: 바로 나머지 항 3/(x − 1)이며 x가 커질수록 줄어듭니다.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "각 수는 위의 두 수의 합입니다. n행은 (a + b)ⁿ의 계수를 주고, 빨간 3행은 (x + 2)³을 줍니다.", facts: () => [["3행", M.PASCAL[3].join(' ')], ["4행", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "[−2, 2]로 제한한 부모 함수 x³ − 3x. 이 정의역에서 치역은 [−2, 2]입니다.", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. h(오른쪽), k(위), a(더 크게), b(더 좁게)를 차례로 바꿨다가 되돌립니다.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "x축을 따라 나타낸 g의 정의역과 y축을 따라 나타낸 치역. h와 b는 정의역을, k와 a는 치역을 움직입니다.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "처음 두 자료점을 지나는 h = 15t + 1. 변화율이 일정하다고 가정하지만 자료는 그렇지 않습니다.", facts: () => [["h(4)를 예측", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1은 모든 자료점을 지납니다. 이차 차분이 −10으로 일정합니다.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "1초마다 잰 높이(가상의 값). t = 2를 중심으로 대칭이고 최댓값이 하나입니다. 이차함수의 신호입니다.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "모형이 의미를 갖는 입력: 던진 순간 t = 0부터 h = 0인 착지까지.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "움직이는 시각에서 모형이 주는 공의 높이.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), 삼차함수이며 상자가 허용하는 정의역 0 < x < 4로 제한.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "그래프에서 읽은 최대 부피: V의 변화율이 양수에서 음수로 바뀌는 곳.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `수준 V = ${M.GOAL14}. 정의역 안에서 그래프와 두 번 만납니다. 서로 다른 두 상자가 ${M.GOAL14} in³을 담습니다.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "지금 잘라 낸 크기와 그것으로 만든 상자의 부피.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "지금 잘라 낸 크기로 만든 상자: 깊이 x, 길이 12 − 2x, 너비 8 − 2x. 회색 윤곽은 처음 판이고 모서리는 잘라 낸 부분입니다.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
