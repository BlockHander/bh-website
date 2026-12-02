// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "7장", title: "미분방정식", sub: "변화율이 함수를 정하는 방식",
    body: `
      <p class="lede">미분방정식은 어떤 양이 변하는 빠르기를 그 양 자체로 나타냅니다. 이를 푼다는 것은 그렇게 변하는 함수를 찾는 일입니다.</p>
      <p>그림은 호수에 사는 물고기 개체수에 대한 방정식입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>모든 점 (<i>t</i>, <i>P</i>)에서 기울기가 정해지고, 짧은 선분으로 그려집니다. 모든 해는 이 선분을 따라갑니다. ${M.COVER_P0.slice(0, 3).join(', ')}마리 또는 ${M.COVER_P0[3]}마리를 풀어 놓은 호수는 아무것도 풀지 않아도 모두 같은 크기 ${M.L}에 이릅니다.</p>
      <p>이 단원에서는 말로 된 식을 방정식으로 쓰고(7.1), 제시된 해를 검증하고(7.2), 그림으로 나타내고(7.3, 7.4), 따라가며 계산하고(7.5), 정확히 풀고(7.6, 7.7), 가장 중요한 두 모형인 지수 성장과 로지스틱 성장을 다룹니다(7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "기울기장을 따르는 해",
  },
  {
    kicker: '7.1', title: "미분방정식으로 모델링하기", sub: "변화율에 관한 문장을 방정식으로",
    body: `
      <p class="lede">“커피는 방보다 얼마나 뜨거운지에 비례하는 속도로 식는다.” 이 문장이 미분방정식입니다.</p>
      <p>속도는 <i>dT</i>/<i>dt</i>, 얼마나 뜨거운지는 <i>T</i> − ${M.ROOM}, 비례한다는 것은 상수배를 뜻하며 뜨거운 커피는 식으므로 음수입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p><i>k</i> = ${M.KC}/분이면 <i>T</i>(<i>t</i>)를 몰라도 어떤 온도에서든 변화율을 알 수 있습니다. 빨간 접선의 기울기는 항상 파란 간격의 −${M.KC}배입니다.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>마찬가지로 “√<i>y</i>에 비례”는 <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>이고, “<i>y</i>와 100 − <i>y</i>에 동시에 비례”는 <i>ky</i>(100 − <i>y</i>)입니다.</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "해 검증하기", sub: "대입했을 때 양변이 일치해야 합니다",
    body: `
      <p class="lede">함수를 방정식에 넣었을 때 구간의 모든 <i>x</i>에서 양변이 같아지면 그 함수는 해입니다. 한 점만으로는 충분하지 않습니다.</p>
      <p><i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>에 <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup>를 넣어 검증합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>양변이 같으므로 해이고, <i>y</i>(0) = ${M.Y0}로 이 해가 정해집니다. 이제 <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>를 봅시다. 도함수는 1 − 2<i>e</i><sup>−<i>x</i></sup>로 같지만 <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>입니다. 모든 곳에서 1만큼 차이가 나므로 해가 아닙니다.</p>
      <p>그림에서 각 곡선에는 접선(빨간색, 실제 기울기)과 기울기 <i>x</i> − <i>y</i>인 선분(파란색, 방정식이 요구하는 기울기)이 있습니다. 해에서는 두 선이 겹칩니다.</p>
      <p>이계도함수도 같은 방식입니다. <i>y</i> = sin 2<i>x</i>이면 <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>이므로 <i>y</i>″ = −4<i>y</i>의 해입니다.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "기울기가 x − y와 같을까?",
  },
  {
    kicker: '7.3', title: "기울기장 그리기", sub: "방정식을 점마다 그린 그림",
    body: `
      <p class="lede">미분방정식은 모든 점에서의 기울기를 알려 줍니다. 격자의 각 점마다 그 기울기를 가진 짧은 선분을 그리면, 그것이 기울기장입니다.</p>
      <p><i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>에 대해 각 점에서 값을 구해 봅시다.</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>기울기</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>지름길을 쓰면 계산이 줄어듭니다. 직선 <i>x</i> − <i>y</i> = <i>c</i> 위에서는 기울기가 어디서나 같습니다. <i>y</i> = <i>x</i> 위에서는 모든 선분이 수평이고(점선), 그 오른쪽으로 한 칸 옮긴 <i>y</i> = <i>x</i> − 1 위에서는 기울기가 모두 1입니다. 오른쪽으로 갈수록 기울기는 커지고 위로 갈수록 작아지므로, 왼쪽 위는 가파른 내리막, 오른쪽 아래는 가파른 오르막입니다.</p>
      <p>방정식에 <i>x</i>만 들어 있으면 각 열의 선분이 모두 평행하고, <i>y</i>만 들어 있으면 각 행의 선분이 모두 평행합니다.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "dy/dx = x − y의 기울기장",
  },
  {
    kicker: '7.4', title: "기울기장으로 추론하기", sub: "선분을 따라가기",
    body: `
      <p class="lede">해곡선은 지나는 모든 곳에서 기울기장에 접합니다. 한 점에서 출발해 선분을 따라가 보세요.</p>
      <p>(0, ${M.Y0})에서 기울기는 −1이므로 곡선은 내려갑니다. <i>y</i> = <i>x</i>와 만나는 (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)})에서 수평이 되어 가장 낮은 점을 지나고, 그 뒤로 올라갑니다.</p>
      <p>오목성도 방정식에서 알 수 있습니다. 양변을 <i>x</i>에 대해 미분하되, <i>y</i>가 <i>x</i>의 함수임을 기억하세요.</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>(0, ${M.Y0})에서 이 값은 ${f(1 - 0 + M.Y0, 0)} &gt; 0이므로 아래로 볼록입니다. 직선 <i>y</i> = <i>x</i> − 1 위쪽의 모든 점에서 양수이므로, 그 위에 있는 해는 모두 아래로 볼록이고 아래에 있는 해는 모두 위로 볼록입니다.</p>
      <p>이 직선(파란색) 자신도 해이며, <i>x</i>가 커지면 다른 모든 해 <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>가 이 직선에 가까워집니다.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "기울기장을 따라 그린 해",
  },
  {
    kicker: "7.5 · BC", title: "오일러 방법", sub: "접선을 따라 한 걸음씩 나아가기",
    body: `
      <p class="lede">해를 정확히 구할 수 없을 때는 한 걸음씩 나아갑니다. 아는 점에서 접선을 따라 짧은 거리 <i>h</i>만큼 움직인 다음, 도착한 곳에서 기울기를 다시 구합니다. <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>일 때:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p><i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, 출발점 (0, ${M.Y0}), <i>h</i> = ${M.H}인 경우:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>기울기 <i>x</i> − <i>y</i></th><th><i>h</i> · 기울기</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>따라서 <i>y</i>(2) ≈ ${f(E5[4][1], 3)}입니다. 참값은 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}입니다. 해가 아래로 볼록(7.4)이어서 모든 접선이 곡선 아래에 놓이므로 추정값은 참값보다 작습니다.</p>
      <p>걸음 간격을 반으로 줄여 ${M.HS[1]}로 하면 ${f(eu(M.HS[1]), 3)}이고, ${M.HS[2]}로 하면 ${f(eu(M.HS[2]), 3)}입니다. 간격을 반으로 줄일 때마다 오차도 대략 반으로 줄어듭니다(파란색).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "오일러 방법, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "변수분리", sub: "일반해",
    body: `
      <p class="lede"><i>dy</i>/<i>dx</i>가 <i>x</i>의 함수와 <i>y</i>의 함수의 곱이면, <i>y</i>가 들어 있는 항을 <i>dy</i>와 함께 한쪽에, <i>x</i>가 들어 있는 항을 <i>dx</i>와 함께 다른 쪽에 모은 뒤 양변을 적분합니다.</p>
      <p><i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>를 풀어 봅시다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>상수는 하나만 있으면 됩니다. 양변의 상수가 하나로 합쳐지기 때문입니다. 지수로 올리면 |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>이고, ±와 <i>e</i><sup><i>C</i></sup>를 하나의 상수 <i>A</i>로 합칩니다.</p>
      <p><i>y</i>로 나눌 때 <i>y</i> ≠ 0이라고 가정했으므로 <i>y</i> = 0은 따로 확인해야 합니다. 이것도 해입니다(<i>A</i> = 0).</p>
      <p>미분해서 확인합니다. <i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. 이것이 <b>일반해</b>이며, <i>A</i>마다 하나씩 있는 곡선군입니다. sin 0 = 0이므로 여기서 <i>A</i> = <i>y</i>(0)입니다.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x), 여러 A 값",
  },
  {
    kicker: '7.7', title: "특수해", sub: "하나의 곡선과 그 정의역",
    body: `
      <p class="lede">초기 조건은 곡선군에서 곡선 하나를 골라 줍니다. 적분한 직후, <i>y</i>에 대해 풀기 전에 상수를 구하세요.</p>
      <p><i>dy</i>/<i>dx</i> = 2<i>xy</i>², <i>y</i>(0) = 1을 풀어 봅시다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p><i>x</i> = 0일 때 <i>y</i> = 1이므로 −1 = 0 + <i>C</i>, 즉 <i>C</i> = ${M.DOM_C}입니다. 그러면 −1/<i>y</i> = <i>x</i>² − 1이고,</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>정의역이 중요합니다. 해는 초기점을 포함하는 <b>구간</b>에서 미분 가능해야 합니다. 이 식은 <i>x</i> = ±1에서 성립하지 않으므로, 특수해는 가운데 부분뿐입니다. 회색 부분도 방정식을 만족하지만, 점근선 때문에 (0, 1)과 끊어져 있습니다.</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), −1 < x < 1",
  },
  {
    kicker: '7.8', title: "지수 모델", sub: "dy/dt = ky",
    body: `
      <p class="lede">어떤 양이 자기 자신에 비례하는 비율로 변하면, 해는 항상 지수함수입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(변수분리: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, 따라서 ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0이면 증가, <i>k</i> &lt; 0이면 감소입니다. 세균 ${M.P0}마리의 배양액이 ${M.TD}시간마다 두 배가 됩니다.</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>10시간 뒤에는 <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}입니다. <i>P</i> = ${4 * M.P0}일 때 증가율은 <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)}마리/시간입니다. 개체 수가 클수록 더 빨리 늘어납니다.</p>
      <p>7.1의 커피도 이 경우에 해당합니다. 초과 온도 <i>D</i> = <i>T</i> − ${M.ROOM}는 <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>를 따르므로 <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>이고, 10분 뒤에는 ${f(M.coffee(10), 1)} °C입니다.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), 4 h마다 두 배",
  },
  {
    kicker: "7.9 · BC", title: "로지스틱 모델", sub: "상한이 있는 성장",
    body: `
      <p class="lede">실제 개체군은 영원히 지수적으로 늘어날 수 없습니다. 로지스틱 방정식은 <i>P</i>가 환경 수용력 <i>L</i>에 가까워질수록 증가를 늦춥니다.</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>풀지 않고 읽어 봅시다. <i>P</i>가 작으면 거의 <i>kP</i>이므로 지수적입니다. <i>P</i> → <i>L</i>이면 변화율 → 0입니다. <i>L</i>보다 크면 변화율이 음수여서 <i>P</i>는 다시 줄어듭니다. <i>P</i> = 0과 <i>P</i> = <i>L</i>은 상수해이고, <i>P</i>(0) &gt; 0이면 어떤 경우에도 <i>P</i> → <i>L</i>입니다.</p>
      <p><i>P</i>의 함수로 본 변화율은 포물선(아래)이며, 두 영점의 한가운데에서 가장 큽니다. 따라서 증가가 가장 빠른 때는 <b><i>P</i> = <i>L</i>/2</b>이고, 이곳이 <i>P</i>(<i>t</i>)의 변곡점입니다.</p>
      <p>호수에는 물고기가 최대 <i>L</i> = ${M.L}마리 살 수 있고, <i>k</i> = ${M.KL}/년이며, ${M.PL0}마리를 방류했습니다. 가장 빠른 증가는 ${M.L / 2}마리일 때이고, 그 값은 ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX}마리/년입니다. 해 <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>)에서는 <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)}년일 때입니다.</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `각 선분은 그 점에서의 기울기 dP/dt입니다. 기울기는 P에만 의존하므로 각 행의 선분은 모두 평행합니다. P = 0과 P = ${M.L}에서는 수평이고, P = ${M.L / 2}에서 가장 가파르며, ${M.L}보다 위에서는 아래를 향합니다.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["P = 600에서의 기울기", `t 한 단위당 ${M.RMAX}`], ["P = 1400에서의 기울기", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "네 개의 해, 시작 크기마다 하나씩입니다. 서로 교차하지 않습니다. 각 점을 지나는 해는 정확히 하나입니다. 모두 환경 수용력에서 수평에 가까워집니다.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`P(0) = ${p}에서 시작`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `직선 P = ${M.L} 위에서는 기울기가 0이므로, 개체 수가 정확히 ${M.L}이면 그대로 유지됩니다. 이것이 평형해입니다. 그보다 적으면 늘어서 이 값에 가까워지고, 많으면 줄어서 가까워집니다.`,
    facts: () => [["P = L에서의 dP/dt", '0']] },
  coffeeCurve: { text: `삼십 분 동안의 커피 온도. 7.8에서 구한 식: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). 처음에는 빠르게 식다가 실온에 가까워질수록 느려집니다.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `T = ${M.ROOM}에서 모형은 dT/dt = 0을 줍니다. 실온의 커피는 그대로 유지됩니다. 곡선은 이 직선에 가까워지지만 닿지는 않습니다.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, 즉 실온보다 얼마나 더 뜨거운가입니다. 모형에 따르면 냉각 속도는 이 값의 0.1배이므로, 차이가 줄어들수록 냉각이 느려집니다.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "현재 시점에서의 접선입니다. 기울기는 dT/dt이며, 미분방정식은 온도만으로 이 값을 알려 줍니다.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "이 곡선의 기울기는 곡선 위 모든 점에서 x − y와 같으므로 해입니다. 또 (0, 1)을 지납니다.",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "모양은 같고 한 단위 위에 있습니다. 기울기는 해의 기울기와 같지만, y가 1 더 크므로 x − y는 1 작습니다. 양변이 결코 일치하지 않습니다.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "항상 1"]]; } },
  tangents: { text: "빨간색: 각 곡선의 접선, 즉 실제 기울기입니다. 두 곡선은 평행하므로 두 접선의 기울기는 같으며, 1 − 2e^(−x)입니다.",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["둘의 기울기", ff(M.dsol(x))]]; } },
  deSlopes: { text: "파란색: 같은 점에서 방정식이 요구하는 기울기 x − y입니다. 해 위에서는 빨간 접선 안에 가려지고, 다른 곡선 위에서는 엉뚱한 방향을 가리킵니다.",
    facts: s => { const x = at(s).x; return [["해 위에서", ff(M.F(x, M.sol(x)))], ["후보 함수 위에서", ff(M.F(x, M.wrong(x)))], ["접선의 기울기", ff(M.dsol(x))]]; } },
  field: { text: "−3부터 3까지 정수점마다 하나씩, 모두 마흔아홉 개의 선분. 각 선분의 기울기는 x − y입니다. 대각선 x − y = c 위에서는 모두 평행합니다.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["기울기 x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "y = x인 모든 점에서 기울기는 x − y = 0이므로, 해는 수평이 되는 곳, 즉 가장 낮은 점에서만 이 직선과 만납니다.",
    facts: () => [["그 위에서의 기울기", '0']] },
  straight: { text: "y = x − 1 위에서 기울기장의 기울기는 x − (x − 1) = 1이고, 직선 자신의 기울기도 1입니다. 따라서 이 직선은 C = 0인 해이며, 다른 모든 해가 이 직선에 가까워집니다.",
    facts: () => [['C', '0'], ['slope', "모든 점에서 1"], ['d²y/dx²', '0']] },
  family: { text: "다른 출발점에서의 해: C = 4와 C = −1일 때 y = x − 1 + Ce^(−x). 파란 직선 위쪽 곡선은 아래로 볼록이고, 아래쪽 곡선은 위로 볼록입니다.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "(0, 1)을 지나는 해를 따라 그린 곡선입니다. 만나는 모든 선분에 접합니다. 내려가다가 y = x에서 수평이 되고, 이후 y = x − 1을 향해 올라갑니다.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "해가 y = x와 만나는 곳에서 기울기는 0입니다. 그곳에서 이계도함수는 1 − 0 = 1 > 0이므로 극솟값입니다.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "7.3과 같은 기울기장을 흐리게 나타냈습니다. 오일러 방법은 단계마다 도달한 점에서 선분 하나를 읽습니다.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `참 해 y = x − 1 + 2e^(−x)입니다. 구간 전체에서 아래로 볼록이므로 모든 접선 단계는 해보다 아래에 놓입니다.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "빨간 각 단계는 시작점의 접선을 따라 h만큼 나아가고, 그다음 새 기울기를 읽습니다. 단계가 작을수록 곡선을 더 가깝게 따라갑니다.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["그려진 단계", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["y(2)의 추정값", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "h = 0.5인 표의 네 단계를 회색으로 남겼습니다. 꼭짓점은 표의 각 행입니다: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "x = 2에서 참값과 추정값의 차이입니다. h를 절반으로 줄일 때마다 대략 절반이 됩니다.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "dy/dx = y cos x의 기울기장입니다. x축(y = 0)과 cos x = 0인 곳, 즉 x = ±π/2, 3π/2, …에서 기울기가 0입니다.",
    facts: () => [["기울기가 0이 되는 곳", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "일반해 y = Ae^(sin x)를 A = ±0.5, ±1, ±1.5로 그렸습니다. 각각 같은 파형의 A배이며 서로 만나지 않습니다.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "해의 족 가운데 하나이며, A가 여러 값을 지나갑니다. y축과 만나는 곳에서 sin 0 = 0이므로 y = A입니다. A = 0이면 해는 y = 0입니다.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `x = π/2에서 ${ff(A * Math.E)}`], ['lowest', `x = −π/2에서 ${ff(A / Math.E)}`]]; } },
  domSol: { text: "특수해: (0, 1)을 지나는 y = 1/(1 − x²)의 부분입니다. x가 ±1에 가까워지면 한없이 커지므로 그 너머로 이어질 수 없습니다.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "|x| > 1에서도 같은 식이 dy/dx = 2xy²을 만족하지만, 이 부분들은 초기점과 연결되어 있지 않으므로 이 해에 속하지 않습니다.",
    facts: () => [["x = 2에서의 y", ff(M.domSol(2), 3)], ["해의 일부인가?", 'no']] },
  asymptotes: { text: "1 − x² = 0인 곳에서는 해가 정의되지 않습니다. 특수해의 구간은 x = 0의 양쪽에서 처음 끊기는 곳까지입니다.",
    facts: () => [['at', "x = −1 그리고 x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "초기 조건 y(0) = 1로 상수가 정해집니다: −1/1 = 0² + C, 따라서 C = −1입니다.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt), k = ln 2/${M.TD}. 지수적입니다: 같은 시간마다 같은 배수로 증가합니다.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `크기와 관계없이 ${M.TD}시간마다 P가 두 배가 됩니다: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. 두 배가 되는 시간은 ln 2/k입니다.`,
    facts: () => [["배가 시간", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "접선의 기울기는 dP/dt = kP로, 점의 높이에 비례합니다. 그래서 곡선은 올라갈수록 가팔라집니다.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `시간당 ${ff(M.KG * P, 1)}`]]; } },
  logiCurve: { text: `로지스틱 곡선: 처음에는 느리고, P = ${M.L / 2}에서 가장 빠르며, 이후 ${M.L}에 가까워지며 완만해집니다. S자 모양이고 변곡점은 중간 높이에 있습니다.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `환경 수용력입니다. P = ${M.L}일 때 dP/dt = 0이므로, t → ∞에서 P는 이 직선에 가까워집니다.`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `환경 수용력의 절반, 물고기 ${M.L / 2}마리입니다. 곡선은 가장 가파른 지점(파란색)에서 이 값을 지나며, 그때 t = ln ${M.AL}/${M.KL}입니다.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "현재 시점의 접선입니다. 기울기는 kP(1 − P/L)로, 양 끝에서 작고 L/2에서 가장 큽니다.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `P에 대한 dP/dt: 포물선 0.6P(1 − P/1200)이며, P = 0과 P = ${M.L}에서 0이고, 중점 P = ${M.L / 2}에서 가장 높습니다.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `P = ${M.L / 2}에서 ${M.RMAX}`]] },
  rateNow: { text: "빨간 점은 변화율 포물선 위에 나타낸 현재 개체수입니다. P가 커지면 오른쪽으로 움직여, P < 600에서는 포물선을 올라가고 그 후에는 내려갑니다.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["성장은", P < M.L / 2 ? "빨라지고 있다" : "느려지고 있다"]]; } },
};
