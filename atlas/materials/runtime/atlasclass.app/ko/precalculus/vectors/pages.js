// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "4장", title: "매개변수, 벡터, 행렬", sub: "운동, 방향, 변환",
    body: `
      <p class="lede">지금까지 모든 함수는 입력 하나를 받아 출력 하나를 냈습니다. 이 장은 움직이는 것과 움직여지는 것을 다룹니다. 경로를 따라 이동하는 점, 길이와 방향을 가진 화살표, 평면 전체를 돌리거나 늘리는 수의 배열입니다.</p>
      <p>Unit 4는 AP Precalculus 과정에 속하지만 AP 시험에서는 평가하지 않습니다.</p>
      <p>그림의 점은 8자를 그리며 움직입니다. 그 위치는 시간의 함수 한 쌍 ${tex.inline(String.raw`x = 3\sin t`)}와 ${tex.inline(String.raw`y = 2\sin 2t`)}이며, 파란 화살표는 매 순간 점이 향하는 방향을 보여 줍니다. <i>x</i>에 대한 <i>y</i>의 그래프로는 이 곡선을 결코 그릴 수 없습니다. 곡선이 원점에서 스스로와 교차하기 때문입니다.</p>
      <p>이 장은 세 가지 도구로 이루어집니다. <b>매개변수 함수</b>(점의 좌표를 매개변수 <i>t</i>의 함수로 나타낸 것), <b>벡터</b>(크기와 방향을 가진 양), <b>행렬</b>(벡터에 작용하는 수의 배열)입니다. 그 과정에서 <i>x</i>와 <i>y</i>의 방정식이 어느 한쪽에 대해 풀지 않고도 그리는 곡선인 원, 타원, 포물선, 쌍곡선도 만납니다.</p>
`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "경로와 그 진행 방향",
  },
  {
    kicker: '4.1', title: "매개변수 함수", sub: "t의 모든 값에 점 하나가 대응",
    body: `
      <p class="lede"><b>매개변수 함수</b>는 점의 두 좌표를 제3의 변수, 곧 매개변수 <i>t</i>로 나타냅니다. ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. <i>t</i>가 구간을 지나면 점은 방향이 있는 곡선을 그립니다.</p>
      <p>${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}에서 ${tex.inline(String.raw`x(t) = t^2 - 1`)}, ${tex.inline(String.raw`y(t) = 2t`)}라고 합시다. 값의 표가 점들을 주고, <i>t</i> 순서대로 이으면 곡선이 됩니다.</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>점은 (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))})에서 출발해 왼쪽 위로 <i>t</i> = 0에서 (${g(M.px(0))}, 0)에 이르고, 다시 오른쪽 위로 (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))})까지 갑니다. 곡선 위의 원뿔은 곡선만으로는 알 수 없는 그 방향을 기록합니다.</p>
      <p>이 곡선은 <i>x</i>의 함수의 그래프가 아닙니다. <i>x</i> = ${g(M.px(2))}에 점이 ${g(M.py(-2))}과 ${g(M.py(2))}로 두 개 있습니다. 매개변수 곡선은 그래도 됩니다. <b>매개변수를 소거</b>하면 <i>x</i>와 <i>y</i>의 방정식을 되찾습니다. ${tex.inline(String.raw`t = y/2`)}에서,</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>그 방정식은 점들은 지키지만 시간 정보는 잃습니다. <i>t</i> = 1에서 점이 어디 있는지, 어느 쪽으로 가는지는 더 이상 말해 주지 못합니다.</p>
`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "매개변수 함수로 나타낸 평면 운동", sub: "x(t)로 좌우, y(t)로 상하",
    body: `
      <p class="lede"><i>t</i>가 시간이면 매개변수 함수는 평면 위 입자의 운동입니다. 각 좌표를 따로 읽을 수 있습니다. <i>x</i>(<i>t</i>)는 좌우 위치, <i>y</i>(<i>t</i>)는 상하 위치입니다.</p>
      <p>여기서 입자는 ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}에서 ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)}, ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)}입니다.</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>경로 아래의 두 그래프가 운동을 구분해 줍니다.</p>
      <ul>
        <li><i>x</i>(<i>t</i>)는 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X}에서 감소하고 ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}에서 증가합니다. 입자는 <b>왼쪽</b>으로 갔다가 <b>오른쪽</b>으로 갑니다. 가장 왼쪽 점은 <i>x</i>(<i>t</i>)의 최솟값인 (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))})입니다.</li>
        <li><i>y</i>(<i>t</i>)는 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}에서 증가하고, ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]}에서 감소하며, ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}에서 다시 증가합니다. <b>위</b>, <b>아래</b>, <b>위</b>입니다. 가장 큰 높이 ${g(M.my(1))}에는 <i>t</i> = 1과 <i>t</i> = 4에서 두 번 이릅니다.</li>
      </ul>
      <p>종합하면 ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}에서는 두 좌표가 모두 증가하므로 입자는 오른쪽 위로 움직입니다. 1 &lt; <i>t</i> &lt; 2에서는 왼쪽 아래로 움직입니다. 한 좌표에서 방향이 바뀐다고 멈추는 것은 아닙니다. <i>t</i> = ${M.TURN_X}에서 입자는 여전히 아래로 움직이면서 좌우 방향이 반대로 바뀝니다.</p>
`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "입자와 그 두 좌표",
  },
  {
    kicker: '4.3', title: "매개변수 함수와 변화율", sub: "Δx/Δt, Δy/Δt, 그리고 그 비",
    body: `
      <p class="lede">시간 구간에서 각 좌표는 자기만의 <b>평균변화율</b>을 가집니다. 그 비는 <i>x</i>에 대한 <i>y</i>의 평균변화율, 곧 두 위치를 잇는 현의 기울기입니다.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>4.2의 입자가 ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}에서 (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))})에서 (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))})로 가므로,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>평균적으로 입자는 초당 오른쪽으로 ${g(DXR)}, 위로 ${g(DYR)}만큼 움직였고, 오른쪽으로 1 갈 때마다 위로 ${g(DYR / DXR)}만큼 움직였습니다. ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)}에서 변화율은 ${g(DXR2)}과 ${g(DYR2)}, 곧 왼쪽 위이며 현의 기울기는 ${tex.inline(String.raw`-\tfrac{4}{3}`)}입니다.</p>
      <p>부호가 방향을 알려 줍니다. Δ<i>x</i>/Δ<i>t</i>가 양수이면 오른쪽, Δ<i>y</i>/Δ<i>t</i>가 양수이면 위쪽입니다. Δ<i>x</i> = 0이면 비는 정의되지 않고 현은 수직으로 섭니다. [1, 3]에서처럼 <i>x</i>가 ${g(M.mx(1))}에서 시작해 같은 값에서 끝나는 경우입니다.</p>
      <p>그림은 1초짜리 구간 [<i>t</i>, <i>t</i> + 1]을 경로를 따라 밀어 갑니다. 구간이 짧을수록 그 현은 그 순간 입자가 향하는 방향에 가까워집니다.</p>
`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "1초 구간의 현",
  },
  {
    kicker: '4.4', title: "매개변수로 나타낸 원과 직선", sub: "돌고, 곧게 간다",
    body: `
      <p class="lede">(<i>h</i>, <i>k</i>)를 중심으로 하는 반지름 <i>r</i>인 원 위에서 각 <i>t</i>에 있는 점은 ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}입니다. <i>t</i>가 0에서 2π까지 가면 가장 오른쪽 점에서 출발해 <b>반시계 방향</b>으로 한 바퀴 돕니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>이것은 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}이므로 원 ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}입니다. 사인 항의 부호를 바꾼 ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}는 같은 원을 <b>시계 방향</b>으로 그립니다. <i>t</i>를 [0, π]에서 움직이면 원의 절반만 그려집니다.</p>
      <p>(<i>x</i>₁, <i>y</i>₁)에서 (<i>x</i>₂, <i>y</i>₂)까지의 <b>선분</b>은 <i>t</i>가 0에서 1까지 갈 때 일정한 속도로 그려집니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p><i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})에서 <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})까지: ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. <i>t</i> = ½에서 점은 중점 (${g(M.sx(0.5))}, ${g(M.sy(0.5))})입니다. 시간 구간 [<i>t</i>₁, <i>t</i>₂]에서 그리려면 <i>t</i>를 ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}로 바꿉니다.</p>
      <p><i>t</i>가 모든 실수 값을 취하게 하면 선분은 전체 <b>직선</b>으로 늘어납니다. 기울기는 변화율의 비 ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}이며, 모든 <i>t</i>에서 같습니다. 그래서 직선입니다.</p>
`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "매개변수로 나타낸 원과 선분",
  },
  {
    kicker: '4.5', title: "음함수로 정의된 함수", sub: "x와 y의 방정식, 어느 쪽에 대해서도 풀지 않음",
    body: `
      <p class="lede"><i>x</i>와 <i>y</i>의 방정식은 곡선을 <b>음함수</b>로 정의합니다. 곡선은 좌표가 방정식을 참으로 만드는 모든 점입니다. 어느 변수도 다른 변수의 함수로 쓸 필요가 없습니다.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>점을 검사하려면 대입합니다. (1, 2)는 1 − 2 + 4 = 3이므로 곡선 위에 있고, (1, 1)은 1이므로 곡선 위에 없습니다. 곡선은 좌표가 정수인 점 여섯 개를 지나며, 그림에 표시했습니다.</p>
      <p>주어진 <i>x</i> 위의 점을 찾으려면 <i>y</i>에 대해 풉니다. <i>y</i>에 대한 이차식으로 보면 ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}이므로</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p><i>x</i> = 1에서는 ${tex.inline(String.raw`(1 \pm 3)/2`)}이며 <i>y</i> = ${g(M.yUp(1))} 또는 ${g(M.yDn(1))}입니다. 그림의 수직선 <i>x</i> = <i>a</i>는 −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}에서 곡선과 두 번 만나므로 <i>y</i>는 <i>x</i>의 함수가 아닙니다. 위쪽 절반과 아래쪽 절반은 각각 함수입니다. 두 절반은 제곱근이 0인 곳, 곧 <i>x</i> = ±${M.IMP_X}에서 만납니다. 가장 오른쪽 점은 (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}), 가장 왼쪽 점은 (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))})입니다. 그 너머에서는 ${tex.inline(String.raw`12 - 3x^2 < 0`)}이고 점이 아예 없습니다.</p>
      <p><i>x</i>와 <i>y</i>를 바꿔도 방정식이 변하지 않으므로 곡선은 직선 <i>y</i> = <i>x</i>에 대해 대칭입니다. 꼭대기 점은 (1, 2)이고 (2, 1)의 대칭점입니다. 이 곡선은 45° 기울어진 타원입니다.</p>
`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x = a로 자른 x² − xy + y² = 3",
  },
  {
    kicker: '4.6', title: "원뿔곡선", sub: "포물선, 타원, 쌍곡선",
    body: `
      <p class="lede">이중 원뿔을 평면으로 자르면 잘린 가장자리가 <b>원뿔곡선</b>입니다. 타원(평면이 수평이면 원), 평면이 원뿔의 옆면과 평행하면 포물선, 두 부분을 모두 자르면 쌍곡선입니다. 각각 <i>x</i>와 <i>y</i>에 대한 이차 방정식으로 나타납니다.</p>
      <p>꼭짓점이나 중심이 (<i>h</i>, <i>k</i>)인 표준형에서 포물선, 타원, 쌍곡선은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `꼭짓점 (0, 0), 초점 (0, ${M.PARA.p}), 준선 <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `중심 (0, 0), 축 ${2 * M.ELL.a}과 ${2 * M.ELL.b}, 초점 (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `꼭짓점 (±${M.HYP.a}, 0), 점근선 <i>y</i> = ±½<i>x</i>`]])}
      <p>각 원뿔곡선은 거리 성질을 가진 점들의 집합이기도 하며, 그림은 <i>P</i>가 움직일 때 이를 잽니다. 포물선에서 <i>P</i>는 초점에서와 준선에서 같은 거리에 있습니다. 타원에서 두 초점까지의 거리의 합은 긴 축의 길이인 ${2 * M.ELL.a}입니다. 쌍곡선에서는 그 차가 ${2 * M.HYP.a}입니다. 둘 다 초점은 중심에서 거리 <i>c</i>에 있으며 타원에서는 ${tex.inline(String.raw`c^2 = a^2 - b^2`)}, 쌍곡선에서는 ${tex.inline(String.raw`c^2 = a^2 + b^2`)}입니다.</p>
      <p>쌍곡선의 가지는 중심에서 멀리서 직선 ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)}에 가까워집니다. 표준형이 아닌 방정식은 <b>완전제곱식으로 고쳐</b> 표준형으로 만듭니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>중심이 (1, 1)인 타원입니다. 두 변수의 제곱항의 부호가 같으면 타원, 반대이면 쌍곡선, 한 변수에만 제곱이 있으면 포물선입니다.</p>
`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "세 원뿔곡선과 그것을 정의하는 거리",
  },
  {
    kicker: '4.7', title: "음함수로 정의된 함수의 매개변수화", sub: "매개변수가 없는 곡선에 매개변수를",
    body: `
      <p class="lede">방정식으로 주어진 곡선은 흔히 매개변수 함수로도 그릴 수 있으며, 이는 방향과 출발점을 더해 줍니다. 요령은 방정식이 이미 품고 있는 항등식입니다.</p>
      <p>타원 ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}에서 ${tex.inline(String.raw`\frac{x}{3} = \cos t`)}, ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}로 놓으면 방정식은 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}이 되어 모든 <i>t</i>에서 참입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>그림은 각 점을 두 원으로 만듭니다. 각 <i>t</i>의 동경은 반지름 ${M.ELL.a}인 원과 만나 <i>x</i>를 주고, 반지름 ${M.ELL.b}인 원과 만나 <i>y</i>를 줍니다. 점은 (${M.ELL.a}, 0)에서 출발해 반시계 방향으로 갑니다.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>쌍곡선은 ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}를 씁니다. 매개변수화는 유일하지 않습니다. ${tex.inline(String.raw`-4 \le t \le 4`)}에서 ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)}은 4.1의 ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)}와 같은 곡선을 절반의 빠르기로 그립니다. 4.5의 기울어진 타원에도 ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}이 있습니다. 대입하면 ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}입니다.</p>
`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "두 원으로 만든 타원",
  },
  {
    kicker: '4.8', title: "벡터", sub: "길이와 방향",
    body: `
      <p class="lede"><b>벡터</b>는 크기와 방향만 가지며, 그려진 위치는 중요하지 않습니다. 평면에서는 성분 ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, 곧 가로로의 변화와 위로의 변화로 씁니다.</p>
      <p><i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])})에서 <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])})로 가는 벡터는 끝점 빼기 시작점인 ${vec(PQ)}입니다. 그 <b>크기</b>는 ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}이고, 크기로 나누면 그 방향의 <b>단위벡터</b> ${vec(M.scale(1 / M.len(PQ), PQ))}이 됩니다. 방향각이 θ이고 크기가 <i>r</i>인 벡터는 ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}입니다.</p>
      <p><b>u</b> = ${vec(M.VU)}, <b>v</b> = ${vec(M.VV)}일 때:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>더하기는 <b>머리와 꼬리를 잇는</b> 것입니다. <b>v</b>를 <b>u</b>가 끝나는 곳에서 시작하도록 옮기면 합은 한쪽의 시작에서 다른 쪽의 끝까지 이어집니다. <i>k</i>를 곱하면 길이가 |<i>k</i>|배가 되고 <i>k</i> &lt; 0이면 방향이 반대가 됩니다.</p>
      <p><b>내적</b>은 대응하는 성분끼리 곱해 더합니다. ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. 내적은 두 벡터 사이의 각을 줍니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>내적이 0이면 두 벡터는 수직입니다. ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>
`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, 머리와 꼬리를 이음",
  },
  {
    kicker: '4.9', title: "벡터함수", sub: "움직이는 위치벡터",
    body: `
      <p class="lede"><b>벡터함수</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)}는 벡터로 쓴 매개변수 함수입니다. 원점에서 시각 <i>t</i>의 입자까지의 화살표입니다.</p>
      <p>여기서는 ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}에서 ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)}입니다. <i>x</i>성분은 항상 증가하므로 입자는 항상 오른쪽으로 움직이고, <i>y</i>성분은 <i>t</i> = 2에서 ${g(M.vy(2))}까지 올랐다가 내려옵니다. <i>t</i> = 2에서 입자는 원점에서 ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} 떨어져 있습니다.</p>
      <p>두 시각 사이의 위치 변화도 벡터이며 <b>변위</b>라고 합니다. ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. <i>t</i> = ${M.V_A}에서 <i>t</i> = ${M.V_B}까지:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>걸린 ${M.V_B - M.V_A}초로 나누면 <b>p</b>의 <b>평균변화율</b>, 곧 초당 ${vec(AVV)}입니다. 평균적으로 오른쪽으로 ${g(AVV[0])}만큼 움직였고 높이의 순변화는 없지만, 그 사이에 입자는 올랐다가 내려왔습니다.</p>
      <p>그림의 빨간 화살표는 다음 1초 동안의 변위 ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}입니다. <i>x</i>성분은 항상 2이고, <i>y</i>성분 ${tex.inline(String.raw`3 - 2t`)}은 경로가 꼭대기에 이르면서 줄어들어 음수가 됩니다.</p>
`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t)와 1초 동안의 변화",
  },
  {
    kicker: '4.10', title: "행렬", sub: "행 곱하기 열",
    body: `
      <p class="lede"><b>행렬</b>은 수를 직사각형으로 늘어놓은 배열입니다. <i>m</i> × <i>n</i> 행렬은 <i>m</i>개의 행과 <i>n</i>개의 열이 있습니다. 첫 행렬의 열 수가 둘째 행렬의 행 수와 같을 때 두 행렬을 곱할 수 있습니다. (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>)는 <i>m</i> × <i>p</i>입니다.</p>
      <p>곱의 각 성분은 내적입니다. 첫 행렬의 <i>i</i>행과 둘째 행렬의 <i>j</i>열의 내적입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>일 때 <i>AB</i>의 왼쪽 위 성분은 ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}입니다. 순서가 중요합니다. <i>AB</i> ≠ <i>BA</i>.</p>
      <p>2 × 2 행렬의 <b>행렬식</b>은 하나의 수입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>그 절댓값은 두 열이 이루는 <b>평행사변형의 넓이</b>입니다. 여기서는 ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩와 ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩이며 넓이는 ${DA} 제곱단위로, 그림 아래의 모눈이 이를 확인해 줍니다. 둘째 열을 첫째 열을 따라 미끄러뜨리면 모양은 변하지만 밑변과 높이는 변하지 않으므로 넓이는 ${DA}으로 그대로이고 ad − bc도 그렇습니다. 행렬식은 곱해집니다. ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>
`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "넓이로서의 행렬식",
  },
  {
    kicker: '4.11', title: "행렬의 역행렬과 행렬식", sub: "행렬을 되돌리기, 되돌릴 수 있을 때",
    body: `
      <p class="lede"><b>단위행렬</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)}은 곱해지는 것을 바꾸지 않습니다. <i>A</i>의 <b>역행렬</b>은 ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}를 만족하는 행렬 ${tex.inline(String.raw`A^{-1}`)}입니다. 2 × 2 행렬에서는 대각 성분을 서로 바꾸고, 나머지 두 성분의 부호를 바꾼 다음 행렬식으로 나눕니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>역행렬은 <b>det <i>A</i> ≠ 0</b>일 때, 그리고 그때에만 존재합니다. 그림에서 <i>A</i>는 단위정사각형을 넓이 ${DA}인 평행사변형으로 옮기고, ${tex.inline(String.raw`A^{-1}`)}는 이를 원래대로 되돌려 넓이를 같은 비율로 줄입니다. ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. 행렬 ${tex.inline(mt(M.MS))}의 행렬식은 ${M.det(M.MS)}입니다. 두 열이 같은 방향을 가리켜 정사각형을 직선 위로 납작하게 만들며, 어떤 행렬도 이를 다시 펼 수 없습니다.</p>
      <p>역행렬은 연립방정식을 풉니다. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)}과 ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)}은 <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩이므로</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>확인: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]}이고 ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}입니다. det = 0이면 연립방정식은 해가 없거나 무수히 많고, 정확히 하나인 경우는 없습니다.</p>
`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, 그다음 A⁻¹, 그리고 역행렬이 없는 행렬",
  },
  {
    kicker: '4.12', title: "선형변환과 행렬", sub: "열은 i와 j가 가는 곳",
    body: `
      <p class="lede">평면의 <b>선형변환</b>은 각 벡터 ⟨<i>x</i>, <i>y</i>⟩를 ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩로 보냅니다. 이는 행렬 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}을 곱하는 것이며, 두 벡터에 대한 작용으로 정해집니다. 첫째 열은 ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)}이 가는 곳, 둘째 열은 ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)}가 가는 곳입니다.</p>
      <p>선형변환은 원점을 고정하고 직선을 곧게, 평행선을 평행하게 유지하며 합과 배수를 보존합니다. ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>평면을 반시계 방향으로 θ만큼 돌리면 <b>i</b>는 ⟨cos θ, sin θ⟩로, <b>j</b>는 ⟨−sin θ, cos θ⟩로 가므로</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`${M.ROT}° 회전`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["<i>x</i>축에 대한 대칭", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`${M.DIL}배 확대`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["가로로 2배 늘리기", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>행렬식은 변환이 모든 넓이를 늘리는 배율입니다. 회전과 대칭은 넓이를 보존합니다(|det| = 1). ${M.DIL}배 확대는 넓이를 ${M.DIL ** 2}배로 만듭니다. 행렬식이 음수이면 평면이 뒤집혔다는 뜻입니다. <b>i</b>와 <b>j</b>가 원점 둘레에서 순서를 바꿉니다.</p>
`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "열로 나타낸 회전",
  },
  {
    kicker: '4.13', title: "함수로서의 행렬", sub: "합성은 곱셈",
    body: `
      <p class="lede">행렬은 함수입니다. 벡터가 들어가고 벡터가 나옵니다. 변환을 차례로 하는 것은 <b>합성</b>이며, 그 행렬은 곱입니다. 먼저 적용하는 것을 <b>오른쪽</b>에 씁니다.</p>
      <p><i>A</i>는 평면을 90° 돌리고 <i>B</i>는 가로로 2배 늘린다고 합시다. <i>A</i>를 먼저, <i>B</i>를 나중에 적용하는 것이 ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>⟨${M.CP[0]}, ${M.CP[1]}⟩을 따라가 봅시다. <i>A</i>가 이를 ${vec(M.app(M.CA, M.CP))}로 돌리고, <i>B</i>가 그것을 ${vec(M.app(M.CBA, M.CP))}로 늘립니다. ${tex.inline(String.raw`BA${cv(M.CP)}`)}과 같습니다. 반대 순서로 <i>AB</i>는 이를 ${vec(M.app(M.CAB, M.CP))}로 보냅니다. 먼저 늘리고 나중에 돌리는 것은 다른 함수입니다.</p>
      <p><b>역행렬</b>은 역함수입니다. 변환을 되돌리며 det ≠ 0일 때만 존재합니다. 합성은 거꾸로 되돌립니다. ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: 늘린 것을 먼저 줄이고, 그다음 돌린 것을 되돌립니다. 같은 변환을 <i>n</i>번 적용하는 것은 거듭제곱 ${tex.inline(String.raw`A^n`)}입니다. 4분의 1바퀴를 네 번 하면 한 바퀴이므로 ${tex.inline(String.raw`A^4 = I`)}입니다.</p>
      <p>행렬은 위치가 아닌 것에도 작용합니다. 벡터가 여러 상태 각각에 들어 있는 양을 담을 수 있고, 행렬이 단계마다 그 양을 상태 사이로 옮길 수 있습니다. 다음 쪽이 그것입니다.</p>
`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "먼저 회전, 그다음 늘리기: BA",
  },
  {
    kicker: '4.14', title: "행렬을 이용한 상황 모형화", sub: "전이행렬, 단계별로",
    body: `
      <p class="lede"><b>전이행렬</b>은 상태 사이로 양을 옮깁니다. 각 열은 한 단계에서 한 상태의 내용물이 어디로 가는지를 말하므로 각 열의 합은 1입니다. <b>상태벡터</b>에 행렬을 곱하면 다음 상태가 됩니다.</p>
      <p>자전거 공유 대여소가 두 곳 있습니다(가상의 값). 매일 밤 <i>A</i>의 자전거 중 ${g(M.TM[0][0] * 100)}%는 그대로 있고 ${g(M.TM[1][0] * 100)}%는 <i>B</i>로 옮겨지며, <i>B</i>의 ${g(M.TM[1][1] * 100)}%는 그대로 있고 ${g(M.TM[0][1] * 100)}%는 <i>A</i>로 갑니다. 각각 자전거가 ${M.S0[0]}대 있을 때:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>셋째 밤에는 ${vec(S3)}입니다. <i>n</i>일 밤 뒤의 상태는 ${tex.inline(String.raw`T^n\mathbf{s}_0`)}입니다. 모든 열의 합이 1이므로 총량은 ${M.TOTAL}으로 유지됩니다. 하룻밤 전으로 돌아가려면 역행렬을 곱합니다. ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, 그리고 ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>그림의 막대는 <b>정상상태</b>, 곧 <i>T</i>가 바꾸지 않는 상태 ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}를 향해 자리 잡습니다. 정상상태에서는 매일 밤 <i>A</i>를 떠나는 자전거와 도착하는 자전거가 같아야 합니다. ${tex.inline(String.raw`0.2a = 0.3b`)}이고 ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}이므로 ${vec(M.STEADY)}입니다. 여기서는 정상상태와의 차이가 밤마다 절반이 됩니다. ${M.STEADY[0]} − <i>a</i>가 ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}로 이어집니다.</p>
`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "두 대여소의 자전거, 밤마다",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "0 ≤ t ≤ 2π에서의 모든 점 (3 sin t, 2 sin 2t). t = 0과 t = π에서 원점을 두 번 지나며 매번 다른 방향으로 향합니다. 원뿔은 진행 방향을 보여 줍니다.", facts: () => [["x 범위", `−${M.OPEN.a}에서 ${M.OPEN.a}`], ["y 범위", `−${M.OPEN.b}에서 ${M.OPEN.b}`]] },
  oPoint: { text: "시각 t의 점. x는 한 바퀴에 한 번 왕복하고 y는 두 번 왕복하며, 그래서 경로가 8자로 접힙니다.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `점이 향하는 방향: 다음 ${M.OPEN.dt} s 동안의 위치 변화를 ${M.OPEN.dt}로 나눈 것. 구간이 짧아도 거의 같은 화살표가 나옵니다.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "−2 ≤ t ≤ 2에서의 곡선 x = t² − 1, y = 2t. t를 소거하면 x = y²/4 − 1, 오른쪽으로 열린 포물선입니다.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "표의 다섯 행, t = −2에서 2. t 순서대로 이으면 곡선과 그 방향이 그려집니다.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "t가 커질 때의 점 (x(t), y(t)). y = 2t가 증가하므로 내내 위로 올라가고, t = 0까지는 왼쪽으로, 그 뒤로는 오른쪽으로 갑니다.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "0 ≤ t ≤ 4에서 입자의 경로와 1초마다의 위치.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "입자. 좌우 운동은 x(t)에서, 상하 운동은 y(t)에서 따로 읽으세요.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "t에 대한 x(t) = t² − 4t + 5. t = 2까지 감소하고 그 뒤로 증가합니다. 입자는 왼쪽으로 갔다가 오른쪽으로 갑니다. 최솟값 x = 1이 가장 왼쪽 점입니다.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "t에 대한 y(t) = t³ − 6t² + 9t. t = 1까지 증가, t = 3까지 감소, 다시 증가합니다. 위, 아래, 위.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "4.2의 입자, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `t = ${M.R_A}에서 t = ${M.R_B}까지의 현. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}이므로 기울기는 ${g(DYR / DXR)}입니다.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "p(t)에서 p(t + 1)까지의 현. 기울기는 그 1초 동안 x에 대한 y의 평균변화율 (Δy/Δt)/(Δx/Δt)입니다.", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "정의되지 않음(수직)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "1초 동안의 가로 변화 Δx와 세로 변화 Δy. 1초 동안에는 평균변화율 Δx/Δt, Δy/Δt와 같습니다.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `(${M.CIRC.h}, ${M.CIRC.k})를 중심으로 하는 반지름 ${M.CIRC.r}인 원: (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. 원뿔은 반시계 방향을 보여 줍니다.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "점 (h + r cos t, k + r sin t)와 그 반지름. 각 t는 오른쪽 방향에서 반시계 방향으로 잽니다.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `A에서 B까지의 선분: 0 ≤ t ≤ 1에서 x = −3 + 8t, y = −2 + 4t. 기울기는 ${SEGD[1]}/${SEGD[0]}입니다.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "점 A + t(B − A)가 A(t = 0)에서 B(t = 1)까지 일정한 속도로 움직입니다.", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "x² − xy + y² = 3을 만족하는 모든 점: 45° 기울어지고 y = x에 대해 대칭인 타원.", facts: () => [["x의 범위", `−${M.IMP_X}에서 ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "좌표가 정수인 여섯 점. 각각 방정식을 정확히 만족합니다.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "직선 x = a는 y = (a ± √(12 − 3a²))/2에서 곡선과 만납니다. x 하나에 y가 둘이며, 위(빨강)와 아래(파랑)입니다.", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["위쪽 y", g(M.yUp(a), 2)], ["아래쪽 y", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, 곧 x² = 4y. 모든 점 P는 초점 (0, 1)에서와 준선 y = −1에서 같은 거리에 있습니다.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["초점까지", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["준선까지", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. 어떤 점 P에서든 초점 (±√5, 0)까지의 거리의 합은 긴 축의 길이 ${2 * M.ELL.a}입니다.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, 점근선 y = ±x/2 사이의 두 가지. 어떤 점 P에서든 초점 (±√5, 0)까지의 거리의 차는 ${2 * M.HYP.a}입니다.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "타원 x²/9 + y²/4 = 1, x = 3 cos t, y = 2 sin t로 (3, 0)에서 반시계 방향으로 그려집니다.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "반지름 3과 2인 원, 그리고 각 t의 동경. 큰 원이 점의 x를, 작은 원이 y를 줍니다.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "점 (3 cos t, 2 sin t): 동경이 큰 원과 만나는 곳의 바로 아래나 위, 그리고 작은 원과 만나는 곳과 같은 높이.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 가로 3, 세로 1. 방향각은 약 18.4°입니다.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. 옮겨도 변하지 않습니다. 어디에 그려도 길이와 방향이 같습니다.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, v를 u가 끝나는 곳에서 시작하면 u의 시작에서 v의 끝까지.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "u와 v 사이의 각, 내적으로: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "입자의 경로 p(t) = ⟨2t, 4t − t²⟩와 1초마다의 위치.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "위치벡터 p(t): 그 성분이 입자의 좌표입니다.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "다음 1초 동안의 변위 p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: 항상 오른쪽으로 2, 3 − 2t > 0인 동안은 위로, 그 뒤로는 아래로.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `행렬의 열이 이루는 평행사변형. 한 변을 다른 변을 따라 밀어도 밑변과 높이가 유지되므로 넓이 |ad − bc|는 매 순간 ${DA}입니다.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "행렬의 두 열을 원점에서 그은 벡터로 그린 것. 빨간 열은 ⟨3, 1⟩로 그대로이고 파란 열은 그것을 따라 미끄러집니다.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["열 1", vec([A[0][0], A[1][0]])], ["열 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `단위정사각형과 그 안의 종이가 I에서 A로, 다시 되돌아옵니다. A는 모든 넓이에 ${DA}을 곱하고, A⁻¹는 ${DA}로 나눕니다.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "i와 j가 닿는 곳: 옮기는 행렬의 열.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "행렬 [[2, 1], [4, 2]]: 열 ⟨2, 4⟩와 ⟨1, 2⟩가 한 직선 위에 있으므로 정사각형이 넓이 0인 선분으로 납작해집니다. 여러 점이 같은 점에 닿으므로 어떤 것도 되돌릴 수 없습니다.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "평면과 함께 돌아간 단위정사각형과 그 둘레의 모눈. 길이, 각, 넓이가 보존됩니다.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "i와 j의 상. 이것이 행렬의 열입니다. ⟨cos θ, sin θ⟩와 ⟨−sin θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j이므로 그 상은 3L(i) + L(j)입니다. ${M.ROT}°에서는 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "단위정사각형이 A(4분의 1바퀴 회전)를 거치고 B(모든 x를 2배)를 거칩니다. 결과는 단일 행렬 BA로 옮긴 정사각형입니다.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "i와 j의 상: 지금까지의 행렬의 열. BA에서는 ⟨0, 1⟩과 ⟨−2, 0⟩입니다.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩가 A로 ⟨−2, 1⟩로 돌아가고, B로 ⟨−4, 1⟩로 늘어납니다. 반대 순서 AB라면 ⟨−2, 2⟩에 닿습니다.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `매일 아침 A의 자전거. A의 자전거 중 ${g(M.TM[0][0] * 100)}%가 그대로 있고, B의 ${g(M.TM[0][1] * 100)}%가 도착합니다.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["A에서", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `매일 아침 B의 자전거. B의 자전거 중 ${g(M.TM[1][1] * 100)}%가 그대로 있고, A의 ${g(M.TM[1][0] * 100)}%가 도착합니다.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["B에서", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `정상상태 ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${M.STEADY[0]}의 ${g(M.TM[1][0] * 100)}%가 A를 떠나고 ${M.STEADY[1]}의 ${g(M.TM[0][1] * 100)}%가 도착하며, 양쪽 모두 ${g(M.TM[1][0] * M.STEADY[0])}입니다.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
