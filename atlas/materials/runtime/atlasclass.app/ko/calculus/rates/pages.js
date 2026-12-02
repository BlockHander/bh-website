// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "4장", title: "상황 속의 도함수", sub: "의미 있는 변화율",
    body: `
      <p class="lede">도함수는 변화율입니다. 한 양이 다른 양에 따라 얼마나 빠르게 변하는지를 나타냅니다. 실제 상황에서는 단위와 부호를 가지며, 여러 질문에 답해 줍니다.</p>
      <p>이 원뿔에는 분당 ${f(M.CONE.q, 1)} m³의 일정한 양으로 물이 들어가지만, 수면은 점점 더 느리게 올라갑니다. 깊이가 ${M.CONE.at} m일 때 수면은 분당 ${f(M.CONE_DH, 3)} m씩 올라갑니다. 도함수는 그 속도가 정확히 얼마인지, 그리고 왜 느려지는지를 알려 줍니다.</p>
      <p>이 단원에서는 도함수를 움직이는 입자의 속도로, 그리고 냉각, 성장, 채움의 변화율로 해석합니다. 함께 변하는 변화율을 연결하고(<b>관련 변화율</b>), 접선으로 값을 추정하며(<b>선형 근사</b>), 도함수로 0/0 꼴과 ∞/∞ 꼴의 극한을 구합니다(<b>로피탈의 정리</b>).</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "원뿔형 탱크 채우기",
  },
  {
    kicker: '4.1', title: "상황 속의 도함수", sub: "단위와 부호",
    body: `
      <p class="lede"><i>y</i> = <i>f</i>(<i>x</i>)이면 <i>f</i> ′(<i>x</i>)는 <i>x</i>에 대한 <i>y</i>의 변화율입니다. 단위는 <i>x</i> 한 단위당 <i>y</i>의 단위이고, 부호는 <i>y</i>가 증가하는지 감소하는지를 알려 줍니다.</p>
      <p>${M.COFFEE.T0} °C로 따른 커피가 ${M.COFFEE.room} °C의 방에서 식습니다: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, <i>t</i>의 단위는 분입니다. 빨간 접선의 기울기는</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>의미:</b> <i>t</i> = ${T10}분일 때 커피의 온도는 분당 ${f(-M.DT_AT)} °C의 비율로 <i>감소</i>하고 있습니다. 완전한 답에는 양, 시점, 방향, 단위가 들어갑니다.</p>
      <p>처음 ${T10}분 동안 커피가 ${f(-M.DT_AT)} °C 식었다는 뜻은 아닙니다. 그 평균 변화율은 (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min입니다. 또 ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}이므로 냉각 자체는 느려지고 있습니다.</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "식어 가는 커피 한 잔",
  },
  {
    kicker: '4.2', title: "위치, 속도, 가속도", sub: "직선 위의 운동",
    body: `
      <p class="lede">위치가 <i>x</i>(<i>t</i>)인 직선 위의 입자에서 속도는 <i>v</i> = <i>x</i>′이고 가속도는 <i>a</i> = <i>v</i>′ = <i>x</i>″입니다.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>따라서 <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3)이고 <i>a</i> = 6<i>t</i> − 12입니다. 입자는 <i>v</i> = 0일 때, 즉 <i>t</i> = 1과 <i>t</i> = 3에서 <b>정지</b>합니다. <i>v</i>의 부호가 바뀌는 곳에서만 <b>방향이 바뀌는데</b>, 두 곳 모두 그렇습니다. 입자는 0 &lt; <i>t</i> &lt; 1과 <i>t</i> &gt; 3에서 오른쪽(<i>v</i> &gt; 0)으로, 1 &lt; <i>t</i> &lt; 3에서 왼쪽으로 움직입니다. 직선 옆의 궤적은 각 구간을 별도의 줄에 보여 줍니다.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>0초에서 4초까지 변위는 ${f(M.px(4), 0)} m이지만, 이동한 거리는 ${f(M.pdist(4), 0)} m입니다. 나아갔다가, 되돌아오고, 다시 나아갑니다.</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "입자와 그 그래프",
  },
  {
    kicker: '4.3', title: "빨라지는가, 느려지는가", sub: "v와 a의 부호를 비교하세요",
    body: `
      <p class="lede">속력은 |<i>v</i>|입니다. <i>v</i>와 <i>a</i>의 부호가 같으면 입자는 <b>빨라지고</b>, 부호가 반대이면 <b>느려집니다</b>.</p>
      <p>가속도가 음수라고 해서 느려지는 것은 아닙니다. 1 &lt; <i>t</i> &lt; 2에서는 둘 다 음수이므로, 입자는 왼쪽으로 점점 더 빠르게 움직입니다. 색칠한 띠는 빨라지는 구간을 나타냅니다.</p>
      <table class="data">
        <tr><th>구간</th><th><i>v</i></th><th><i>a</i></th><th>속력</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>느려짐</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>빨라짐</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>느려짐</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>빨라짐</td></tr>
      </table>
      <p><i>t</i> = 2에서 <i>a</i> = 0이고 왼쪽 방향의 속력은 최대인 ${f(-M.pv(2), 0)} m/s입니다. 속도 그래프에서는 이 규칙을 한눈에 읽을 수 있습니다. 그래프가 <i>t</i>축에서 멀어지는 곳마다 입자는 빨라집니다.</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "부호가 같거나 반대",
  },
  {
    kicker: '4.4', title: "다른 상황에서의 변화율", sub: "무엇에 대한 변화율이든",
    body: `
      <p class="lede">변화율이 꼭 시간에 대한 것일 필요는 없습니다. 어떤 양을 다른 양으로 미분하면 단위는 둘째 양 한 단위당 첫째 양의 단위가 됩니다.</p>
      <p>풍선의 부피는 반지름에 따라 달라집니다: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, 부피의 단위는 cm³이고 <i>r</i>의 단위는 cm입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>의미:</b> 반지름이 ${M.BAL.at} cm일 때 부피는 반지름 1 cm당 약 ${f(M.DV_AT, 1)} cm³씩 증가하고 있습니다.</p>
      <p>4π<i>r</i>²은 풍선의 겉넓이이며, 빨간 껍질이 그 이유를 보여 줍니다. 두께 Δ<i>r</i>의 얇은 층의 부피는 약 (넓이)·Δ<i>r</i>입니다. Δ<i>r</i> = ${M.BAL.dr}일 때 그 값은 ${f(M.bdvol(3) * M.BAL.dr)} cm³이고, 실제 증가량은 ${f(M.SHELL)} cm³입니다.</p>
      <p>경제학에서도 똑같이 읽습니다. <i>C</i>(<i>x</i>)가 <i>x</i>개를 만드는 데 드는 비용(달러)이면, 달러/개 단위의 <i>C</i>′(<i>x</i>)는 한 개를 더 만드는 데 드는 비용과 거의 같습니다.</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "풍선의 부피와 반지름",
  },
  {
    kicker: '4.5', title: "표로 주어진 변화율", sub: "데이터로 도함수 추정하기",
    body: `      <p class="lede">어떤 양을 몇 개의 시각에서만 알고 있을 때는, 그 점을 포함하는 가장 가까운 구간에서 평균변화율(차분몫)로 도함수를 추정합니다.</p>
      <table class="data">
        <tr><th><i>t</i> (시간)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (갤런)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p><i>W</i> ′(${TAB.at})를 추정하려면, 이 값을 사이에 두는 <i>t</i> = 5와 <i>t</i> = 9를 이용합니다.</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>즉, ${f(M.TAB_EST)} gal/h입니다.</p>
      <p><b>의미:</b> <i>t</i> = ${TAB.at}시간일 때 물의 양은 시간당 약 ${f(M.TAB_EST)}갤런의 비율로 증가하고 있습니다. 할선의 기울기는 [5, 9]에서의 <b>평균</b>변화율이며, 순간변화율을 가장 잘 대신하는 값입니다.</p>
      <p>12시간 전체의 평균변화율은 (248 − 120)/12 = ${f(M.TAB_AVG)} gal/h입니다. 기울기는 구간마다 (20, 15, 7.75, 4) 줄어들므로, 탱크는 점점 더 천천히 차오릅니다.</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "데이터를 지나는 할선",
  },
  {
    kicker: '4.6', title: "관련된 변화율", sub: "함께 변하는 양",
    body: `      <p class="lede">두 양이 어떤 식으로 연결되어 있고 둘 다 시간에 따라 변할 때, 그 식을 <i>t</i>에 대해 미분하면 두 변화율이 서로 연결됩니다.</p>
      <p>연못에 돌을 떨어뜨리자 물결의 반지름이 ${M.POND.drdt} m/s로 커집니다. 안쪽 넓이는 <i>A</i> = π<i>r</i>²입니다. <i>A</i>와 <i>r</i>는 모두 <i>t</i>의 함수이므로, 연쇄법칙에 따라 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p><i>r</i> = ${M.POND.at} m일 때, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>반지름은 일정하게 커지지만 넓이는 점점 더 빠르게 커집니다. 매 순간 원주 2π<i>r</i>만큼의 길이를 가진 띠(짙은 빨간 고리)만큼 넓어지기 때문입니다.</p>
      <p><i>r</i> = ${M.POND.at}는 반드시 미분한 <b>후에</b> 대입하세요. 먼저 대입하면 <i>A</i> = 16π는 상수가 되어 도함수가 0이 됩니다.</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "퍼져 나가는 물결",
  },
  {
    kicker: '4.7', title: "미끄러지는 사다리", sub: "관련 변화율 문제 풀기",
    body: `      <p class="lede">방법은 이렇습니다. 그림을 그리고, 변하는 양에 이름을 붙이고, 그 양들을 잇는 식을 세우고, <i>t</i>에 대해 미분한 다음, 그제야 그 순간의 값을 대입합니다.</p>
      <p>길이 ${M.LAD.L} m의 사다리가 벽에 기대어 있습니다. 사다리의 아래쪽 끝을 ${M.LAD.dxdt} m/s로 잡아당깁니다. 아래쪽 끝이 벽에서 ${M.LAD.at} m 떨어졌을 때, 위쪽 끝은 얼마나 빠르게 미끄러져 내려갑니까?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>따라서 d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>)입니다. <i>x</i> = ${M.LAD.at}일 때 <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}이므로:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>위쪽 끝은 ${f(-M.LAD_DY, 1)} m/s로 미끄러져 내려갑니다. 마이너스 부호가 “아래쪽”을 뜻합니다. 아래쪽 끝은 일정하게 움직이지만 <i>x</i>/<i>y</i>가 커지므로 위쪽 끝은 내려올수록 빨라집니다. <i>x</i> = ${M.LAD.x1}일 때는 이미 ${f(-M.ladDY(M.LAD.x1))} m/s입니다.</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "벽을 타고 미끄러져 내리는 사다리",
  },
  {
    kicker: '4.8', title: "물이 차오르는 원뿔", sub: "여분의 변수를 없애기",
    body: `      <p class="lede">식에 변수가 하나 너무 많으면 다른 관계식(흔히 닮은 삼각형)을 찾아, 변화율을 모르는 변수를 없애는 데 사용합니다.</p>
      <p>반지름 ${M.CONE.R} m, 깊이 ${M.CONE.H} m인 거꾸로 선 원뿔에 ${M.CONE.q} m³/min로 물을 채웁니다. 물의 깊이가 ${M.CONE.at} m일 때 수면은 얼마나 빠르게 올라갑니까?</p>
      <p>물도 원뿔 모양입니다: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. 닮은 삼각형에 의해 <i>r</i>/<i>h</i> = 2/4이므로 <i>r</i> = <i>h</i>/2이고</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p><i>h</i> = ${M.CONE.at}일 때: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}이므로</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4는 물 표면의 넓이 π<i>r</i>²입니다. 같은 유입량이 점점 더 넓은 표면으로 퍼지므로, 수면은 갈수록 천천히 올라갑니다.</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "물이 채워지는 거꾸로 선 원뿔",
  },
  {
    kicker: '4.9', title: "길어지는 그림자", sub: "다시 닮은 삼각형",
    body: `      <p class="lede">빛은 직선으로 나아가므로, 가로등, 사람, 그림자 끝이 닮은 삼각형을 이룹니다.</p>
      <p>키 ${M.SHA.tall} m인 사람이 높이 ${M.SHA.lamp} m인 가로등에서 ${M.SHA.v} m/s로 멀어지며 걷습니다. <i>x</i>를 가로등 기둥으로부터의 거리, <i>s</i>를 그림자의 길이라고 하겠습니다. 큰 삼각형(가로등)과 작은 삼각형(사람)은 그림자 끝에서의 각을 공유합니다.</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>따라서 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i>, <i>s</i> = (3/7)<i>x</i>입니다. 미분하면:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>그림자는 걷는 사람이 어디에 있든 ${f(M.SHA_DS, 3)} m/s로 길어집니다. 이 비율은 <i>x</i>에 의존하지 않습니다. 그림자 끝은 ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s로 움직이며, 걷는 사람보다 빠릅니다. 문제를 주의 깊게 읽으세요. “그림자의 길이”와 “그림자의 끝”은 서로 다른 변화율입니다.</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "가로등에서 멀어지며 걷기",
  },
  {
    kicker: '4.10', title: "국소 선형성", sub: "추정값으로서의 접선",
    body: `
      <p class="lede">미분 가능한 함수를 충분히 확대하면 그래프는 곧게 보입니다. 거의 자기 자신의 접선과 같습니다.</p>
      <p>그래서 <i>x</i> = <i>a</i> 근처에서는 접선, 곧 <b>선형 근사</b>가 함수를 근사합니다.</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p><i>a</i> = 4에서 ${tex.inline(String.raw`f(x) = \sqrt{x}`)}이면 <i>f</i>(4) = 2이고 ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}이므로 <i>f</i> ′(4) = 1/4이며,</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>참값은 ${f(M.LIN_TRUE, 5)}이므로 오차는 ${f(M.LIN_EST - M.LIN_TRUE, 5)}입니다. 그림은 (4, 2) 둘레의 창을 백 배로 확대합니다. 곡선이 붉은 직선 위로 곧게 펴집니다. <i>a</i>에서 멀어질수록 추정은 나빠지므로, 구하려는 점에 가깝고 값을 아는 점을 고르세요.</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "√x 확대해 보기",
  },
  {
    kicker: '4.11', title: "과대 추정일까, 과소 추정일까?", sub: "오목성이 결정한다",
    body: `      <p class="lede">접선을 이용한 추정값이 큰지 작은지는 곡선이 접선의 어느 쪽에 놓이는지에 달려 있고, 이는 곧 오목성입니다.</p>
      <p><i>a</i> 근처에서 <i>f</i> ″ &lt; 0(위로 볼록)이면 곡선은 접선 아래로 휘므로 <i>L</i>(<i>x</i>)는 <b>과대추정</b>입니다. <i>f</i> ″ &gt; 0(아래로 볼록)이면 접선 위로 휘므로 <b>과소추정</b>입니다.</p>
      <p>√<i>x</i>의 경우 ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}이므로 ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)}은 과대추정입니다(빨간 간격).</p>
      <p>0에서 e<sup><i>x</i></sup>의 접선은 <i>L</i>(<i>x</i>) = 1 + <i>x</i>이고 ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}이므로</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>은 과소추정입니다. 참값은 ${f(M.EX_TRUE, 4)}입니다(파란 간격). AP 시험에서는 <i>a</i>와 <i>x</i> 사이 구간에서 <i>f</i> ″의 부호로 근거를 제시하세요.</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "위에 있는 접선, 아래에 있는 접선",
  },
  {
    kicker: '4.12', title: "로피탈의 정리", sub: "0/0 꼴",
    body: `      <p class="lede"><i>x</i> → <i>a</i>일 때 <i>f</i>(<i>x</i>)와 <i>g</i>(<i>x</i>)가 모두 0에 가까워지거나 (또는 모두 ±∞로 가면), <i>f</i>/<i>g</i>의 극한은 <i>f</i> ′/<i>g</i> ′의 극한과 같습니다. 단, 그 극한이 존재해야 합니다.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p><i>x</i> = 1에서 ln <i>x</i>/(<i>x</i>² − 1)은 0/0 꼴입니다. 분자와 분모를 <b>따로따로</b> 미분합니다(몫의 미분법이 아닙니다).</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>원리: <i>a</i> 근처에서 두 함수는 거의 접선과 같아서 <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>)이고, (<i>x</i> − <i>a</i>)가 약분됩니다. 그림에서 두 높이는 모두 0으로 줄어들지만 그 비는 기울기의 비, 곧 1 대 2에 가까워집니다.</p>
      <p>먼저 꼴을 확인하세요. 0/0 또는 ∞/∞가 아니면 이 법칙은 적용되지 않습니다.</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "함께 0으로 가는 두 함수",
  },
  {
    kicker: '4.13', title: "무한대에서의 로피탈 정리", sub: "∞/∞ 꼴, 두 번 사용",
    body: `      <p class="lede">이 법칙은 ∞/∞ 꼴에서도 똑같이 성립하며, 결과가 여전히 부정형이면 다시 사용할 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>두 단계 모두 ∞/∞ 꼴에서 시작합니다. 각 단계는 함수를 바꾸지만 극한은 바꾸지 않습니다. 세 곡선은 서로 다르지만 모두 함께 0으로 떨어집니다.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>꼴이 더는 부정형이 아니면 멈춥니다. 2/e<sup><i>x</i></sup>는 2/∞이므로 분명히 0입니다. 같은 과정을 반복하면 e<sup><i>x</i></sup>가 <i>x</i>의 모든 거듭제곱보다 빠르게 증가함을 알 수 있습니다.</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "세 가지 비, 하나의 극한",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "커피의 온도 T(t) = 20 + 70e^(−0.08t). 처음에는 빠르게 내려가다가, 실내 온도 20 °C를 향해 완만해집니다.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "접선의 기울기는 순간변화율 T′(t)입니다. 단위는 그래프의 세로 단위를 가로 단위로 나눈 것, 곧 °C/분입니다.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "온도계는 그래프의 높이 눈금에 맞추어 그려져 있습니다. 빨간 기둥은 움직이는 점과 같은 높이에 있습니다.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "시간에 따른 위치. 기울기는 속도입니다. 접선이 수평인 곳(t = 1, t = 3)에서 입자는 순간적으로 정지합니다.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["기울기 = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "시간에 따른 속도. 부호는 방향이고, 기울기는 가속도이며, 축으로부터의 거리는 속력입니다.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["기울기 = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "시간에 따른 가속도: a = 6t − 12, t = 2에서 0. 속도의 부호와 비교하면 빨라지는지 느려지는지 알 수 있습니다.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: 속력이 증가함" : "< 0: 느려짐"]] },
  line: { text: "입자가 움직이는 수직선. 궤적은 구간별로 나뉘어 있습니다. t = 1까지 오른쪽, t = 3까지 왼쪽, 그다음 다시 오른쪽입니다.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["지금까지 이동한 거리", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "검은 화살표는 속도, 빨간 화살표는 가속도입니다. 둘이 같은 방향을 가리키면 입자는 빨라집니다.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "반지름에 따른 부피, V = (4/3)πr³. 어느 축도 시간이 아닙니다. 기울기는 반지름 단위 길이당 부피의 변화율입니다.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "기울기 dV/dr = 4πr²는 겉넓이입니다. r가 커질수록 커집니다. 반지름이 1 cm 늘어날 때마다 이전보다 더 많은 부피가 더해집니다.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "반지름이 r인 구, 커지는 중.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `두께 ${M.BAL.dr} cm의 껍질. 부피는 대략 겉넓이 × 두께입니다: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "W(t)의 측정값 다섯 개. 측정값 사이는 확실히 알 수 없으며, 회색 선분은 점을 이을 뿐입니다.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "이웃한 두 측정값을 지나는 할선. 기울기 ΔW/Δt는 그 구간의 평균변화율이며, 구간 안에서의 W′를 추정합니다.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] h`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "측정값이 나온 탱크. 시간이 갈수록 더 천천히 차오릅니다.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (이어 붙임)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "잔잔한 물. 돌이 막 한가운데로 떨어졌습니다.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "물결과 그 안쪽의 넓이. 어두운 고리는 다음 사분의 일초 동안 늘어나는 넓이로, 대략 원둘레에 반지름의 증가량을 곱한 값입니다.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "반지름은 일정하게 0.5 m/s로 커집니다. 이 변화율은 주어져 있고, 구해야 할 것은 넓이의 변화율입니다.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "벽과 바닥이 직각으로 만나므로, 매 순간 x² + y² = 5²입니다.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "양 끝은 움직이지만 길이는 변하지 않습니다. 이 일정한 길이가 dx/dt와 dy/dt를 연결합니다.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "아래쪽 끝은 일정한 속도로 끌려 나갑니다.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "위쪽 끝의 속도는 dy/dt = −(x/y)·dx/dt입니다. 사다리가 눕혀질수록 x/y가 커져서 위쪽 끝이 더 빨리 내려갑니다.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `뒤집힌 원뿔로, 윗면 너비(반지름)가 ${M.CONE.R} m이고 깊이가 ${M.CONE.H} m입니다. 모든 수평 단면은 원이며, 그 반지름은 꼭짓점으로부터의 높이의 절반입니다.`, facts: () => [["가득 찼을 때의 부피", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "물은 물탱크와 닮은 원뿔입니다. r = h/2이므로 V = πh³/12은 h만으로 정해집니다.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "수면의 변화율은 dh/dt = 1.5 / (πr²)입니다. 유입량을 수면의 넓이로 나눈 값입니다.", facts: s => { const h = M.coneHt(s.cone.t); return [["겉넓이", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "6 m 높이에 있는 전등입니다. 전등에서 나온 빨간 광선은 걷는 사람의 머리를 스치고 그림자의 끝에 닿습니다.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "기둥에서 일정한 속도로 멀어지는 걷는 사람입니다.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "그림자는 s = (3/7)x입니다. 그림자의 길이는 (3/7)(1.2) m/s로 일정하게 늘어나고, 그림자 끝은 (10/7)(1.2) m/s로 움직입니다.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["끝점의 속력", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "√x의 전체 그래프입니다. 빨간 틀은 오른쪽에 확대해서 보여 주는 창이며, (4, 2)에 다가갑니다.", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "(4, 2) 주변의 창을 항상 같은 크기의 정사각형을 채우도록 확대한 것입니다. 창이 작아질수록 곡선은 접선과 구별되지 않게 됩니다.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["창의 가장자리에서의 √x", `${r(M.sq(4 + 2 * k), 4)}`], ["그 지점에서의 L(x)", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "x = 4에서의 접선은 L(x) = 2 + (x − 4)/4입니다.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x는 위로 볼록합니다. f″(x) = −x^(−3/2)/4 < 0입니다. 접선보다 아래로 휘어집니다.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ는 아래로 볼록합니다. 이계도함수가 eˣ > 0입니다. 접선보다 위로 휘어집니다.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "오차 L(x) − √x는 양수입니다. 접선으로 구한 추정값이 실제보다 큽니다.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "오차 L(x) − eˣ는 음수입니다. 접선으로 구한 추정값이 실제보다 작습니다.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "위쪽 함수 ln x입니다. (1, 0)을 지나고 기울기는 1입니다.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "아래쪽 함수 x² − 1입니다. (1, 0)을 지나고 기울기는 2입니다.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "x = 1에서의 두 접선은 y = x − 1과 y = 2(x − 1)입니다. 1 근처에서 곡선이 접선에 붙어 있으므로 f/g ≈ (x − 1)/(2(x − 1)) = 1/2입니다.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "움직이는 x에서의 f(x)와 g(x)를 높이로 나타냈습니다. 둘 다 0에 가까워지지만, 한쪽은 계속 다른 쪽의 약 절반입니다.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: 분자와 분모가 모두 한없이 커지는 ∞/∞ 꼴입니다.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "한 번 적용하면 2x/eˣ입니다. 여전히 ∞/∞이므로 규칙을 다시 적용합니다.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "두 번 적용하면 2/eˣ입니다. 분자는 상수이고 분모는 한없이 커지므로 극한은 0입니다.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
