// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "8장", title: "적분의 응용", sub: "조각을 더하기",
    body: `
      <p class="lede">정적분은 얇은 조각을 더합니다. 조각이 무엇인지 바꾸면 같은 적분으로 평균, 순변화량, 넓이, 부피, 길이를 구할 수 있습니다.</p>
      <p>그림은 ${tex.inline(String.raw`y = \sqrt{x}`)}와 ${tex.inline(String.raw`y = x/2`)} 사이의 영역을 직선 <i>y</i> = −1을 축으로 회전시킵니다. 입체의 모든 조각은 <b>와셔</b>, 즉 구멍이 뚫린 원판이며, 두께는 ${tex.inline('dx')}, 바깥 반지름은 ${tex.inline(String.raw`R = \sqrt{x} + 1`)}, 안쪽 반지름은 ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}입니다. 이를 모두 더하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>이 단원의 모든 페이지는 같은 세 단계를 따릅니다.</p>
      <ul class="rules">
        <li>조각 하나를 그리고, 그 크기를 <i>x</i>(또는 <i>y</i>)로 나타내기</li>
        <li>조각이 시작하고 끝나는 곳 찾기</li>
        <li>그 구간에서 조각의 크기를 적분하기</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "입체가 된 영역",
  },
  {
    kicker: '8.1', title: "평균값", sub: "넓이가 같은 높이",
    body: `
      <p class="lede">[<i>a</i>, <i>b</i>]에서 <i>f</i>의 <b>평균값</b>은 <i>f</i> 아래 영역과 넓이가 같은, [<i>a</i>, <i>b</i>] 위 직사각형의 높이입니다.</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>[0, 3]에서 ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)}인 경우: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}이므로 ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}입니다.</p>
      <p>이유: 같은 길이의 <i>n</i>개 구간의 가운데에서 <i>f</i>를 표본으로 잡아 평균을 냅니다. 이 평균은 리만 합을 <i>b</i> − <i>a</i>로 나눈 것이므로 적분 공식으로 수렴합니다.</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>평균</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p><i>f</i>가 연속이므로 어딘가에서 평균값을 가집니다(적분의 평균값 정리): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)}, 위치는 ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. 평균 <i>변화율</i> ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}과 혼동하지 마세요.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "표본을 점점 더 많이 평균하기",
  },
  {
    kicker: '8.2', title: "직선 위의 운동", sub: "변위와 총 이동 거리",
    body: `
      <p class="lede">속도를 적분하면 위치의 변화량을, 속력 |<i>v</i>|를 적분하면 이동 거리를 얻습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>입자의 속도가 0 ≤ <i>t</i> ≤ 4에서 ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s이고 <i>x</i> = 0에서 출발합니다. 속도는 <i>t</i> = 1과 <i>t</i> = 3에서 0이며, 그곳에서 입자는 방향을 바꿉니다. 그곳에서 나눕니다.</p>
      <table class="data">
        <tr><th>구간</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>운동</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>변위</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: 뒤로 간 구간이 앞으로 간 구간 하나를 상쇄합니다. <b>이동 거리</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: 모든 구간이 더해집니다. 입자는 <i>x</i> = ${f(M.px(4))}에서 끝납니다.</p>
      <p>한 단계 아래에서도 마찬가지입니다: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "v(t) 아래의 부호 있는 넓이",
  },
  {
    kicker: '8.3', title: "상황 속의 누적", sub: "들어오는 비율, 나가는 비율",
    body: `
      <p class="lede">알려진 값에서 시작해 알려진 비율로 변하는 양: 처음 값에 변화율의 적분을 더합니다.</p>
      <p>탱크에 <i>t</i> = 0일 때 ${M.TK.A0} L가 들어 있습니다. 물은 ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)}로 들어오고 ${tex.inline(String.raw`D(t) = 1 + t`)}로 빠져나가며, 둘 다 분당 리터 단위이고 0 ≤ <i>t</i> ≤ ${M.TK.T}입니다.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>단위 확인: L/min × min = L. <i>t</i> = ${M.TK.T}일 때: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>탱크가 가장 가득 찬 때는 언제일까요?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}은 <i>t</i> = ${M.TK_TMAX}에서 0이 되고 + 에서 − 로 바뀝니다. 양 끝값과 비교해 보세요.</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>파란 영역(유입이 유출보다 큼)은 물을 더하고, 빨간 영역은 물을 덜어 냅니다.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "물이 차고 빠지는 탱크",
  },
  {
    kicker: '8.4', title: "곡선 사이의 넓이", sub: "위쪽 빼기 아래쪽, x에 대해",
    body: `
      <p class="lede">영역을 세로 띠로 자릅니다. 각 띠의 높이는 (위 − 아래)이고 너비는 ${tex.inline('dx')}입니다. 이를 모두 더합니다.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)}와 ${tex.inline(String.raw`y = x^2`)}는 ${tex.inline(String.raw`4x - x^2 = x^2`)}에서 만납니다. 즉 <i>x</i> = 0과 <i>x</i> = 2입니다. 그 사이에서 <i>x</i> = 1을 넣어 보면 3 대 1이므로 ${tex.inline(String.raw`4x - x^2`)}가 위에 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>(위 − 아래)는 음수가 되지 않으므로 영역이 <i>x</i>축 아래로 내려가는 곳에서도 넓이는 음수가 아닙니다. 적분 구간은 곡선이 축과 만나는 곳이 아니라 곡선끼리 만나는 곳에서 정해집니다.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "가로질러 움직이는 띠",
  },
  {
    kicker: '8.5', title: "y에 대한 넓이", sub: "오른쪽 빼기 왼쪽",
    body: `
      <p class="lede">곡선이 <i>y</i>에 대한 <i>x</i>의 식으로 주어지면 가로로 나눕니다. 길이는 (오른쪽 − 왼쪽), 두께는 ${tex.inline('dy')}입니다.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)}와 ${tex.inline(String.raw`x = y + 2`)}는 ${tex.inline(String.raw`y^2 = y + 2`)}에서 만나고, <i>y</i> = −1과 <i>y</i> = 2입니다. 직선이 오른쪽에 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p><i>x</i>로 적분하면 아래쪽 경계가 <i>x</i> = 1에서 바뀌므로(${tex.inline(String.raw`-\sqrt{x}`)}에서 직선으로) 적분이 두 개 필요합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>띠가 항상 같은 두 곡선 사이에 있게 되는 변수를 고르세요.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "y 방향의 띠",
  },
  {
    kicker: '8.6', title: "교점이 두 개보다 많을 때", sub: "곡선이 만나는 곳에서 나누기",
    body: `
      <p class="lede">구간 안에서 곡선이 교차하면 그곳에서 위와 아래가 바뀝니다. 교차점마다 나누거나 |<i>f</i> − <i>g</i>|를 적분하세요.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)}와 ${tex.inline(String.raw`g(x) = x`)}는 ${tex.inline(String.raw`x^3 - 4x = 0`)}에서 만나고, <i>x</i> = −2, 0, 2입니다. [−2, 0]에서는 <i>f</i>가 위에 있고(<i>x</i> = −1에서 2와 −1), [0, 2]에서는 <i>g</i>가 위에 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>나누지 않으면 두 부분이 서로 상쇄됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>계산기에서는 절댓값을 적분하고, 손으로 풀 때는 먼저 모든 교차점을 찾으세요.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "서로 상쇄되는 두 부분",
  },
  {
    kicker: '8.7', title: "단면: 정사각형과 직사각형", sub: "밑면 위에 세운 판",
    body: `
      <p class="lede">단면의 넓이 <i>A</i>(<i>x</i>)를 아는 입체의 부피는 ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}입니다. 각 판의 부피는 넓이 × 두께입니다.</p>
      <p>밑면은 ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)} 아래, <i>x</i>축 위의 영역입니다. <i>x</i>축에 수직인 단면은 밑면 위에 서 있는 <b>정사각형</b>이므로, 한 변은 그 위치에서 밑면의 너비인 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>높이가 밑면의 절반인 <b>직사각형</b>이면 ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)}이고 ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}입니다.</p>
      <p>변의 길이는 밑면을 가로지르는 거리(위 − 아래)이며, 바닥에서 위로의 높이가 아닙니다.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "밑면 위의 정사각형 판",
  },
  {
    kicker: '8.8', title: "단면: 삼각형과 반원", sub: "같은 밑면, 다른 모양",
    body: `
      <p class="lede">바뀌는 것은 넓이 공식뿐입니다. 밑면을 가로지르는 변 <i>s</i>(<i>x</i>)로 나타낸 뒤 적분하세요.</p>
      <table class="data">
        <tr><th>단면</th><th>넓이</th><th>이 밑면에서의 <i>V</i></th></tr>
        ${row("정사각형, 한 변 <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("정삼각형, 한 변 <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("직각이등변삼각형, 직각을 낀 변 <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("반원, 지름 <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>밑면이 앞과 같은 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}이므로, 각 부피는 계수에 ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}를 곱한 값입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>지름이 <i>s</i>인 반원의 반지름은 <i>s</i>/2이므로 넓이는 ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}입니다. <i>s</i>를 반지름으로 쓰는 것이 흔한 실수입니다.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "삼각형과 반원",
  },
  {
    kicker: '8.9', title: "원판법", sub: "영역을 축 둘레로 회전시키기",
    body: `
      <p class="lede">영역이 축에 전체 길이에 걸쳐 닿아 있을 때 그 축을 중심으로 회전시킵니다. 축에 수직인 모든 조각은 넓이가 ${tex.inline(String.raw`\pi R^2`)}인 <b>원판</b>입니다.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} 아래, 0 ≤ <i>x</i> ≤ 4인 영역을 <i>x</i>축을 중심으로 회전시키면, <i>x</i>에서의 반지름은 곡선의 높이인 ${tex.inline(String.raw`R = \sqrt{x}`)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b><i>y</i>축을 중심으로</b> 회전시킬 때는 가로로 나누고 <i>y</i>로 적분합니다. ${tex.inline(String.raw`x = y^2`)}와 <i>y</i>축 사이, 0 ≤ <i>y</i> ≤ 2의 영역은 반지름이 ${tex.inline('y^2')}인 원판이 되고, 부피는 ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}입니다.</p>
      <p>조각은 항상 축에 수직이므로, 축을 따라 적분합니다.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "x축 둘레의 원판",
  },
  {
    kicker: '8.10', title: "다른 축 둘레의 원판", sub: "반지름은 축까지의 거리",
    body: `
      <p class="lede">어떤 축이든 반지름은 축에서 곡선까지의 거리입니다. 직선 <i>y</i> = <i>k</i>에서는 ${tex.inline(String.raw`|f(x) - k|`)}, <i>x</i> = <i>h</i>에서는 ${tex.inline(String.raw`|h - x(y)|`)}입니다.</p>
      <p>같은 영역(${tex.inline(String.raw`y = \sqrt{x}`)} 아래, 0 ≤ <i>x</i> ≤ 4)을 수직선 <i>x</i> = 4를 축으로 회전시킵니다. 단면이 수평이므로 <i>y</i>에 대해 0부터 2까지 적분합니다. 높이 <i>y</i>에서 영역은 곡선 ${tex.inline(String.raw`x = y^2`)}에서 축 <i>x</i> = 4까지 뻗어 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>영역이 가장자리 전체(<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2)에서 축에 닿으므로 구멍이 없습니다. 와셔가 아니라 원판입니다.</p>
      <p>반지름은 (먼 쪽) − (가까운 쪽)으로 써서 양수가 되게 하세요. 제곱하면 부호 실수는 가려지지만, 거리를 잘못 잡은 것은 가려지지 않습니다.</p>
    `,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "x = 4 둘레의 원판",
  },
  {
    kicker: '8.11', title: "와셔법", sub: "구멍이 뚫린 원판",
    body: `
      <p class="lede">영역이 축에 닿지 않으면 각 단면은 <b>와셔</b>입니다. 바깥 원판에서 안쪽 원판을 뺀 모양입니다.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)}와 ${tex.inline(String.raw`y = x/2`)} 사이의 영역(<i>x</i> = 0과 4에서 만납니다)을 <i>x</i>축을 중심으로 회전시킵니다. 바깥 반지름은 더 먼 곡선 ${tex.inline(String.raw`R = \sqrt{x}`)}이고, 안쪽 반지름은 더 가까운 ${tex.inline(String.raw`r = x/2`)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>각 반지름을 제곱한 다음 뺍니다. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)}은(는) ${f(M.WX.minusSquared)}을(를) 주는데, 이는 다른 입체의 부피입니다.</p>
    `,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "x축 둘레의 와셔",
  },
  {
    kicker: '8.12', title: "다른 축 둘레의 와셔", sub: "모든 반지름을 축에서부터 재기",
    body: `
      <p class="lede">두 반지름 모두 <i>x</i>축이 아니라 회전축에서 재세요.</p>
      <p>같은 영역을 <i>y</i> = −1을 축으로 회전시킵니다. 직선이 영역 아래에 있으므로 각 높이에 1을 더합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p><i>x</i>축을 중심으로 한 와셔 부피의 두 배입니다. 구멍과 고리가 모두 커졌습니다.</p>
      <p>영역 위쪽의 <i>y</i> = 2를 축으로 하면 역할이 바뀝니다. 이제 직선 <i>y</i> = <i>x</i>/2가 더 멉니다. ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)}, 그리고 ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}입니다.</p>
    `,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "y = −1 둘레의 와셔",
  },
  {
    kicker: "8.13 · BC", title: "곡선의 길이", sub: "그리고 이동 거리",
    body: `
      <p class="lede">곡선의 짧은 조각은 거의 직선입니다. ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. 조각들을 더합니다.</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>[0, 3]에서 ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)}일 때, ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>아래에서 본 현: 모든 다각형은 곡선보다 짧고, 곡선에 점점 가까워집니다.</p>
      <table class="data"><tr><th>현</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>길이</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>${tex.inline(String.raw`(x(t), y(t))`)}에 있는 입자는 속력의 적분인 ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}만큼 이동합니다. <i>x</i> = <i>t</i>이면 ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}이고, 속력은 ${tex.inline(String.raw`\sqrt{1 + t}`)}이며 <i>t</i> = 3까지 같은 ${g(M.AL.len)}만큼 이동합니다.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "곡선에 다가가는 현",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "평균을 구하는 함수와 [0, 3]에서 그 아래의 넓이 7.5입니다.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f를 n개의 같은 구간의 가운데에서 표본으로 잡습니다. 그 평균은 (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx로, 폭으로 나눈 리만 합입니다.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["표본의 평균", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "빨간 선은 표본의 평균이며, 평균값 2.5에 가까워집니다. 점은 f가 그 값에 도달하는 곳, x = c입니다.", facts: s => [["현재 평균", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: t = 1 이전과 t = 3 이후에는 양(앞으로 이동), 그 사이에는 음입니다.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "축 위의 넓이는 앞으로의 운동, 아래는 뒤로의 운동입니다. 부호를 포함하면 변위, 모두 양으로 세면 이동 거리입니다.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "입자의 위치는 x(0)에 지금까지의 부호 있는 넓이를 더한 값입니다. v = 0인 곳에서 방향을 바꿉니다.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "분당 리터로 나타낸 두 비율입니다. 두 곡선이 만나는 곳(t = 4)에서 양이 늘다가 줄기 시작합니다.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "두 곡선 사이의 넓이는 물의 순변화량입니다. R > D인 곳은 파란색(증가), D > R인 곳은 빨간색(감소)입니다.", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "양 = 처음 양 + 순변화량. R − D의 부호가 양에서 음으로 바뀌는 t = 4에서 가장 가득 찹니다.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `t = 4에서 ${f(M.TK_MAX, 2)} L`]]; } },
  axCurves: { text: "위쪽은 y = 4x − x², 아래쪽은 y = x²입니다. x = 0과 x = 2에서 만나며, 이 값이 적분 구간의 끝입니다.", facts: () => [['meet', "x = 0, 2"], ["위쪽 − 아래쪽", "4x − 2x²"]] },
  axRegion: { text: "지금까지의 넓이는 0부터 x까지 (위 − 아래)의 적분입니다.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["지금까지의 넓이", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "수직 띠 하나: 높이는 위 − 아래, 폭은 dx입니다. 넓이는 (f − g) dx입니다.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y²은 오른쪽으로 열려 있습니다. 직선 x = y + 2는 y = −1과 y = 2 사이에서 그 오른쪽에 있습니다.", facts: () => [['meet', '(1, −1), (4, 2)'], ["오른쪽 − 왼쪽", "y + 2 − y²"]] },
  ayRegion: { text: "y로 더하면 적분 하나로 충분합니다. x로 더하면 x = 1에서 나누어 둘이 필요합니다.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["지금까지의 넓이", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "수평 띠 하나: 길이는 오른쪽 − 왼쪽, 두께는 dy입니다.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x와 g(x) = x는 x = −2, 0, 2에서 세 번 만납니다.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "빨강: f가 위. 파랑: g가 위. f − g의 부호 있는 적분은 파랑을 음으로 세므로 둘이 상쇄됩니다.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["지금까지의 ∫(f − g) dx", f(M.mxSigned(x))], ["지금까지의 ∫|f − g| dx", f(M.mxAbs(x))]]; } },
  mStrip: { text: "띠는 어느 쪽이든 항상 아래 곡선에서 위 곡선까지 뻗습니다.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["위쪽", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "밑면은 바닥에 놓여 있습니다. y = 2 − x²/2와 x축 사이의 영역입니다. x에서의 폭은 그 자리의 정사각형의 한 변입니다.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2에서 2까지"]] },
  sqSlabs: { text: "두께 dx, 부피 s² dx인 얇은 판들입니다. 극한에서 이들의 합이 적분입니다.", facts: () => [["표시된 판", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "x에서의 단면: 한 변이 s(x)인 정사각형.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "밑면 위에 세운 정삼각형: 넓이 (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "밑면 위에 세운 반원, 지름 s: 반지름 s/2, 넓이 (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "같은 x에서 같은 폭 s(x) 위에 서로 다른 두 모양을 세웠습니다.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "영역을 x축을 중심으로 한 바퀴 회전시킵니다. 부피는 π∫R² dx이고 R = √x입니다.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "0부터 4까지 y = √x 아래의 영역입니다. 전체 길이에 걸쳐 축에 닿으므로 단면은 꽉 찬 원판입니다.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "x에서의 원판: 반지름 √x, 넓이 πx, 부피 πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "회전이 끝나기를 기다리는 중"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "영역을 직선 x = 4를 축으로 회전시킵니다. 축에 수직인 단면은 수평이므로 y로 적분합니다.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "같은 영역, y = √x 아래입니다. y로 나타내면 x = y²에서 x = 4까지입니다.", facts: () => [['y', "0에서 2까지"]] },
  dvDisc: { text: "높이 y에서의 수평 원판: 반지름은 축 x = 4에서 곡선 x = y²까지의 거리입니다.", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "회전이 끝나기를 기다리는 중"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "√x와 x/2 사이의 영역을 x축을 중심으로 회전시킨 것: 원뿔을 파낸 그릇입니다.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["π∫(R − r)²이 아님", f(M.WX.minusSquared)]] },
  wxRegion: { text: "y = √x(축에서 더 먼 쪽)와 y = x/2(더 가까운 쪽) 사이입니다. x = 0과 x = 4에서 만납니다.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "x에서의 와셔: 바깥 반지름 √x, 안쪽 반지름 x/2. 넓이 π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "회전이 끝나기를 기다리는 중"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "같은 영역을 y = −1(빨간 선)을 축으로 회전합니다. 두 반지름 모두 그 선에서 잽니다.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "지난 페이지와 같은 영역이며, 축만 옮겼습니다.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "x에서의 와셔: 바깥 반지름 √x + 1, 안쪽 반지름 x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "회전이 끝나기를 기다리는 중"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2)이므로 dy/dx = √x이고 √(1 + (dy/dx)²) = √(1 + x)입니다.", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "같은 간격의 점들 사이의 현 n개입니다. 각 현은 호보다 짧으므로 합도 그렇고, 14/3에 가까워집니다.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). 속력은 √(x′² + y′²) = √(1 + t)이고, 지금까지의 이동 거리는 그 적분입니다.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
