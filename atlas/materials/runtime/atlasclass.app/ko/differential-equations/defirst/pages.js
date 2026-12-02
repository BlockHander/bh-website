// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "1장", title: "1계 방정식", sub: "지금 어디에 있느냐에 따라 달라지는 변화율",
    body: `
      <p class="lede">미분방정식은 어떤 양이 변하는 방식을 그 양 자신으로 나타냅니다. 방정식을 푼다는 것은 그렇게 변하는 모든 함수를 찾는 일입니다.</p>
      <p>그림은 공기 속을 떨어지는 공입니다. 중력은 공을 빠르게 하고, 속력에 따라 커지는 공기 저항은 느리게 합니다.</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>짧은 선분마다 그 점에서 방정식이 주는 기울기를 가집니다. 정지 상태에서 놓은 공이나 ${M.COVER_V0[1]} m/s로 아래로 던진 공은 빨라지고, ${M.COVER_V0[2]} 또는 ${M.COVER_V0[3]} m/s로 던진 공은 느려집니다. 모두 ${M.VT} m/s에 가까워지는데, 방정식을 풀기 전에도 눈으로 알 수 있습니다.</p>
      <p>이 단원에서는 손으로 풀 수 있는 1계 방정식(변수분리형, 선형, 완전 방정식)을 풀고, 해가 언제 존재하며 유일한지 따져 보고, 풀 수 없는 방정식은 계산으로 구합니다.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "네 가지 출발점에서의 속력",
  },
  {
    kicker: '1.1', title: "미분방정식과 그 해", sub: "계수, 선형성, 초기값",
    body: `
      <p class="lede">뉴턴의 제2법칙은 힘에 관한 문장을 변화율에 관한 방정식으로 바꿉니다. 공의 질량은 ${M.MASS} kg이고, 무게는 아래로 <i>mg</i> = ${f(M.MASS * M.G, 0)} N이며, 공기는 γ<i>v</i>의 힘으로 밀어냅니다. 여기서 γ = ${M.GAMMA} kg/s입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>방정식은 몇 가지 질문으로 분류합니다.</p>
      <ul>
        <li><b>상미분인가, 편미분인가?</b> 독립변수가 하나(여기서는 <i>t</i>)이면 상미분방정식(ODE)입니다. 열방정식 ${t(String.raw`u_t = u_{xx}`)}처럼 여러 개이면 편미분방정식(PDE)입니다.</li>
        <li><b>계수:</b> 나타나는 가장 높은 미분의 차수입니다. 이 방정식은 1계이고, ${t(String.raw`my'' + ky = 0`)}는 2계입니다.</li>
        <li><b>선형인가?</b> 미지함수와 그 도함수가 1제곱으로만 나타나고, <i>t</i>만의 함수가 곱해져 있으면 선형입니다. ${t(String.raw`y' = y^2`)}과 ${t(String.raw`y'' + \sin y = 0`)}은 비선형입니다.</li>
      </ul>
      <p><b>해</b>는 어떤 구간에서 방정식을 참으로 만드는 함수입니다. ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}을 확인해 보세요. 그 도함수는 ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}이고, ${t(String.raw`${M.G} - ${M.KF}v`)}도 같습니다. <b>초기 조건</b>, 여기서는 <i>v</i>(0) = 0이 해의 족에서 하나의 해를 골라 줍니다. ${M.T_CHECK} s 후에 공의 속력은 ${f(M.V_CHECK)} m/s입니다.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "변수분리형 방정식", sub: "y는 한쪽에, x는 다른 쪽에 모으기",
    body: `
      <p class="lede">우변이 <i>x</i>의 함수와 <i>y</i>의 함수의 곱일 때는 <i>y</i>를 모두 한쪽으로 옮기고 양변을 적분합니다.</p>
      <p>${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}을 봅시다.</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>답은 <b>음함수</b>입니다. <i>y</i>를 구하는 공식이 아니라 <i>x</i>와 <i>y</i> 사이의 방정식입니다. 그 곡선은 원이고, 방향장이 그 이유를 보여 줍니다. 모든 선분이 원점에서 그은 직선에 수직입니다.</p>
      <p>해는 함수여야 하므로 원 하나에 해가 두 개 들어 있습니다. (0, ${M.R_SEP})를 지나는 해는 위쪽 반원 ${t(String.raw`y = \sqrt{4 - x^2}`)}이고, −2 &lt; <i>x</i> &lt; 2에서만 정의됩니다. (±2, 0)에서는 기울기 −<i>x</i>/<i>y</i>가 발산하여 해가 끝납니다.</p>
      <p><i>y</i>의 인수로 나누면 해를 잃을 수 있습니다. ${t(String.raw`y' = 2xy`)}에서 상수 <i>y</i> = 0은 해인데, ${t(String.raw`\int dy/y`)}는 이를 놓칩니다. <i>y</i> 인수의 영점은 따로 확인하세요.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "선형 방정식", sub: "적분 인자",
    body: `
      <p class="lede">1계 선형 방정식은 ${t(String.raw`y' + p(t)\,y = g(t)`)}의 꼴로 쓸 수 있습니다. 여기에 ${t(String.raw`\mu(t) = e^{\int p\,dt}`)}을 곱하면 좌변이 하나의 곱의 도함수가 됩니다.</p>
      <p>${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}을 봅시다. 여기서 <i>p</i> = ½이므로 ${t(String.raw`\mu = e^{t/2}`)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>둘째 줄은 곱의 미분법을 거꾸로 쓴 것이고, 이것이 방법의 전부입니다. 한 번 적분하면 상수 <i>C</i> 하나로 모든 해가 나옵니다.</p>
      <p>초기 조건 <i>y</i>(0) = ${M.LIN_Y0}에서 ${t(String.raw`\tfrac35 + C = 1`)}이므로 <i>C</i> = ${f(M.LIN_C0, 1)}입니다. <i>C</i>가 무엇이든 ${t(String.raw`Ce^{-t/2}`)}은 사라지고, 모든 해는 파란 곡선 ${t(String.raw`\tfrac35 e^{t/3}`)}에 가까워집니다.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "완전 방정식", sub: "등위 곡선으로서의 해",
    body: `
      <p class="lede">방정식을 ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}으로 쓰세요. ${t(String.raw`\psi_x = M`)}이고 ${t(String.raw`\psi_y = N`)}인 함수 ψ가 있으면 방정식은 ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}이 되므로, 해는 등위 곡선 ψ = <i>C</i>입니다.</p>
      <p>그런 ψ가 존재하는 것은 ${t(String.raw`M_y = N_x`)}일 때, 그리고 그때에 한합니다(둘 다 연속인 직사각형 위에서). 다음 방정식에서는</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)}이고 ${t(String.raw`N_x = 2x`)}이므로 완전합니다. <i>M</i>을 <i>x</i>에 대해 적분하면 ${t(String.raw`\psi = x^2y + 3x + h(y)`)}입니다. 그러면 ${t(String.raw`\psi_y = x^2 + h'(y)`)}이 ${t(String.raw`x^2 - 1`)}이어야 하므로 <i>h</i> = −<i>y</i>입니다.</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>(2, 1)을 지나는 해는 ψ = 4 + 6 − 1 = ${M.EX_C0}입니다. 이 해는 <i>x</i> &gt; 1에서만 이어지는데, <i>N</i> = 0인 <i>x</i> = ±1에서 식이 성립하지 않기 때문입니다.</p>
      <p>${t(String.raw`M_y \ne N_x`)}일 때는 <i>x</i>만 또는 <i>y</i>만의 적분 인자로 방정식을 완전하게 만들 수 있는 경우가 있습니다.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "존재성과 유일성", sub: "해가 정확히 하나일 때",
    body: `
      <p class="lede">초기값 문제 ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)}은 <i>f</i>와 ${t(String.raw`\partial f/\partial y`)}가 ${t(String.raw`(t_0, y_0)`)}를 둘러싼 직사각형 위에서 연속이면 ${t('t_0')} 근처에서 해가 정확히 하나 있습니다.</p>
      <p>이 정리는 어떤 구간에서만 해를 보장합니다. ${t(String.raw`y' = y^2,\ y(0) = 1`)}의 해는 ${t(String.raw`1/(1 - t)`)}이고 <i>t</i> = 1에서 발산합니다. ${t('y^2')}은 더없이 매끄러운데도 그렇습니다. 선형 방정식에서는 더 좋은 소식이 있습니다. <i>p</i>와 <i>g</i>가 한 구간에서 연속이면 해는 그 구간 전체에서 존재합니다.</p>
      <p>조건이 깨지면 유일성이 깨질 수 있습니다. 다음 방정식에서는</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)}이 <i>y</i> = 0에서 정의되지 않습니다. <i>y</i> = 0과 <i>y</i> = <i>t</i>³ 모두 해입니다. ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. <i>t</i> = <i>a</i>까지는 0에 머물다가 그 뒤 ${t(String.raw`(t - a)^3`)}을 따르는 모든 곡선도 해입니다. 한 점을 지나는 해가 무수히 많습니다.</p>
      <p>유일성은 그림으로도 나타납니다. 유일성이 성립하는 곳에서는 두 해 곡선이 결코 교차하거나 접하지 않습니다.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "(0, 0)을 지나는 무수히 많은 해",
  },
  {
    kicker: '1.6', title: "수치 방법", sub: "오일러, 개선된 오일러, 룽게–쿠타",
    body: `
      <p class="lede">대부분의 방정식은 해를 나타내는 공식이 없습니다. 수치 방법은 대신 크기 <i>h</i>의 걸음으로 해를 따라 나아갑니다.</p>
      <p><b>오일러 방법</b>은 각 걸음의 시작점에서의 기울기를 따라갑니다. ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>개선된 오일러 방법</b>(호인)은 오일러 방법이 도착할 지점에서의 기울기도 구해 둘을 평균합니다. <b>RK4</b>는 1, 2, 2, 1의 가중치로 네 기울기를 평균합니다.</p>
      <p>${t(String.raw`y' = y,\ y(0) = 1`)}에서는 한 걸음마다 <i>y</i>에 일정한 인수가 곱해지는데, 이는 ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}의 처음 몇 항과 일치합니다. <i>h</i> = ${M.NUM_H}의 네 걸음으로 <i>t</i> = 1에 이릅니다.</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("오일러", M.EULER)}${row("개선된", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>참값은 <i>e</i> ≈ ${f(M.EXACT_1, 5)}입니다. 오차는 ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)}, ${f(M.ERR.rk4, 6)}입니다. <i>h</i>를 절반으로 줄이면 오일러 방법의 오차는 대략 절반(1차), 호인 방법은 4분의 1(2차)이 되고, RK4는 약 16분의 1(4차)로 줄어듭니다.</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "세 가지 방법, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `각 점 (t, v)에서 기울기가 ${M.G} − ${M.KF}v인 선분입니다. ${M.VT} m/s보다 아래에서는 올라가고, 위에서는 내려가며, 그 직선 위에서는 평평합니다.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["평평한 곳", `v = ${M.VT}`]] },
  coverSols: { text: "네 가지 처음 속력과, 선분을 따라가는 각각의 해입니다. 해들은 서로 교차하지 않고 모두 같은 속력에 가까워집니다.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`${v0} m/s에서 출발`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `상수 해 v = ${M.VT}입니다. 여기서는 dv/dt = 0이므로 정확히 이 속력으로 떨어지는 공은 그 속력을 유지합니다.`,
    facts: () => [["종단 속력", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `질량 ${M.MASS} kg의 공입니다. 공기는 속력에 비례해서 밀어내며, γv이고 γ = ${M.GAMMA} kg/s입니다.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "중력은 mg로 당기며, 속력과 상관없이 같습니다.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "공기 저항 γv는 위로 향하고, 공이 빨라지면 커집니다.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "남은 힘 mg − γv가 공을 가속합니다. 저항이 무게를 따라잡으면서 0으로 줄어듭니다.",
    facts: s => { const { v } = fallAt(s); return [["알짜힘", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `정지 상태에서 출발한 해: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "속력 곡선의 기울기가 가속도이고, 방정식은 속력만으로 그것을 알려 줍니다.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `γv = mg일 때, 즉 v = ${M.VT} m/s에서 무게와 저항이 균형을 이룹니다.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "−x/y의 각 선분은 원점에서 그 점까지 그은 직선에 수직입니다. 방향장이 이미 원을 그리고 있습니다.",
    facts: () => [['equation', "dy/dx = −x/y"], ["정의되지 않음:", "y = 0"]] },
  circles: { text: "r = 1, 2, 3일 때의 음함수 해 x² + y² = r²입니다. 각 원에는 위쪽 반원과 아래쪽 반원, 두 해가 들어 있습니다.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "(0, 2)를 지나는 해: 반지름 2인 원의 위쪽 반원이며 −2 < x < 2에서 정의됩니다.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "움직이는 점에서의 방정식의 기울기 −x/y입니다. 원의 접선과 일치합니다.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "(±2, 0)에서는 접선이 수직이어서 −x/y가 정의되지 않습니다. 해를 함수로서 그 너머까지 이어 갈 수 없습니다.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "y′ = ½e^(t/3) − y/2의 방향장입니다.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "C = ±1, ±2, ±3일 때의 일반해입니다. 항 Ce^(−t/2)는 t가 2 ln 2 ≈ 1.39 늘어날 때마다 절반이 됩니다.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: 특수해 (3/5)e^(t/3)이며, 모든 해의 장기적 거동입니다.", facts: () => [["t = 6에서", ff(M.linPart(6), 3)]] },
  linLive: { text: "족의 구성원 하나입니다. 출발점은 y(0) = 3/5 + C입니다.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "−(2xy + 3)/(x² − 1)의 방향장이며, N = 0인 x = ±1을 따라 수직입니다.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "C = −6, −3, 0, 3, 6일 때의 ψ = x²y + 3x − y의 등위 곡선입니다. C = ±3에서는 끊어지는 곳 하나가 상쇄됩니다. C = 3일 때 y = −3/(x + 1)입니다.",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "x² − 1 = 0인 곳에서는 방정식을 y′에 대해 풀 수 없습니다. 해는 이 직선들 사이에 있습니다.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `(2, 1)을 지나는 해는 x > 1에서의 등위 곡선 ψ = ${M.EX_C0}입니다.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "C가 값을 바꾸어 가는 하나의 등위 곡선입니다.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "y′ = 3y^(2/3)의 방향장입니다. y = 0을 따라 평평하고, 그 위로 갈수록 점점 가팔라집니다.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["y = 0에서", 'undefined']] },
  uniZero: { text: "상수 해 y = 0입니다. 방정식과 초기 조건을 모두 만족합니다.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "a = 0, 0.75, 1.5일 때, t = a까지 0에 머물다가 (t − a)³을 따르는 해입니다. t = a에서 기울기 0으로 y = 0과 매끄럽게 이어집니다.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "a를 움직이면 또 하나의 해가 생깁니다. 모두 (0, 0)을 지나므로 이 초기값 문제는 해가 무수히 많습니다.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "y′ = y, y(0) = 1의 참된 해입니다.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "오일러 방법: 걸음마다 시작점의 기울기 하나를 씁니다. y′ = y에서는 걸음마다 y에 1 + h = 1.25가 곱해집니다. e^t가 위로 휘기 때문에 뒤처집니다.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "개선된 오일러 방법: 시작점과 오일러 방법의 도착점에서의 기울기를 평균합니다. 걸음마다 1 + h + h²/2가 곱해집니다.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: 걸음마다 기울기 넷을 1, 2, 2, 1의 가중치로 씁니다. 걸음마다 1 + h + h²/2 + h³/6 + h⁴/24가 곱해지며, 이는 e^h에 거의 같습니다.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
