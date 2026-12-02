// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "4장", title: "강제 진동", sub: "용수철을 밀어 주기, 그리고 공명",
    body: `
      <p class="lede">그네를 흔들리는 박자에 맞춰 밀면 한 번 흔들릴 때마다 더 높이 올라갑니다. 강제 방정식은 우변에 구동항을 더합니다.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>붉은 질량은 <i>m</i> = 1, <i>k</i> = 1이므로 ω₀ = 1 rad/s로 자연스럽게 흔들리고, 감쇠가 전혀 없는 상태에서 정확히 그 진동수의 cos <i>t</i>로 밀립니다. 흔들림은 한 주기마다 일정한 양씩, 한없이 커집니다.</p>
      <p>이 단원에서는 특수해를 두 가지 방법으로 구한 다음(4.1, 4.2), 구동이 용수철에 미치는 영향을 살펴봅니다. 맥놀이(4.3), 공명(4.4), 그리고 감쇠계의 정상 응답(4.5)입니다.</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "미정계수법", sub: "답의 꼴을 짐작하기",
    body: `
      <p class="lede">강제 선형 방정식의 모든 해는 특수해 <i>Y</i> 하나와 강제가 없는 방정식의 일반해를 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>강제항이 다항식, 지수함수, 사인이나 코사인, 또는 이들의 곱이면 <i>Y</i>는 미지의 계수를 가진 같은 꼴입니다.</p>
      <table class="data">
        <tr><th>강제항</th><th>시도할 꼴</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td><i>n</i>차 다항식</td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} 또는 ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>짐작한 꼴의 항 하나가 이미 강제가 없는 방정식의 해이면, 그 꼴에 <i>t</i>(또는 ${t('t^2')})를 곱합니다.</p>
      <p>${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}에서는 <i>Y</i> = <i>At</i> + <i>B</i>를 시도합니다. ${t(String.raw`3A + 2At + 2B = 2t + 3`)}이므로 <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}이고 <i>Y</i> = <i>t</i>입니다. 근이 −1과 −2이므로</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>지수함수는 사라지므로 모든 해는 결국 파란 직선 <i>Y</i> = <i>t</i>를 따라갑니다. <i>y</i>(0) = 1, <i>y</i>′(0) = 0에서는 ${t(String.raw`y = t + e^{-t}`)}입니다.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "매개변수 변화법", sub: "어떤 강제항에도 쓰이는 특수해",
    body: `
      <p class="lede">sec <i>t</i>처럼 강제항이 그런 꼴이 아닐 때는 상수들을 변하게 합니다. ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}의 꼴로 찾아봅니다.</p>
      <p>${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)}을 요구하면 <i>Y</i>′이 간단하게 유지되고, 방정식 ${t(String.raw`y'' + p y' + q y = g`)}에서 다음이 나옵니다.</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>${t(String.raw`y'' + y = \sec t`)}에서는 ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}를 잡으며 <i>W</i> = 1입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>그림은 움직이는 <i>t</i>에서 두 조각을 쌓아 보여 줍니다. 회색 ${t(String.raw`u_1\cos t`)}, 다음 파란색 ${t(String.raw`u_2\sin t`)}, 그리고 마지막은 붉은 <i>Y</i>입니다. 이 방법은 연속인 어떤 <i>g</i>에도 통하지만, 그 대가로 어려울 수 있는 적분이 두 개 필요합니다.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "맥놀이", sub: "고유 진동수 근처의 구동",
    body: `
      <p class="lede">감쇠가 없는 용수철 ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}이 정지 상태에서 출발합니다. 고유 진동수는 1이고, 미는 진동수는 ${M.BW}입니다.</p>
      <p>미정계수법으로 ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}를 얻고, 초기 조건이 자연 운동을 더해 줍니다.</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>둘째 식은 ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}에서 나옵니다. 평균 진동수 0.9의 빠른 파동이 느린 포락선 ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)} 안에 들어 있는 모양입니다.</p>
      <p>미는 힘과 움직임이 박자가 맞는 동안에는 진폭이 커지고, 박자가 어긋나면서 아무것도 없을 만큼 줄어드는 일이 ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} 시간 단위마다 되풀이됩니다. 음이 조금 어긋난 기타 줄 두 개도 소리에서 같은 무늬를 만듭니다. 커졌다 작아지는 소리입니다.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "맥놀이: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "공명", sub: "정확히 고유 진동수로 구동",
    body: `
      <p class="lede">${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)}일 때 짐작한 꼴 ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)}은 맞지 않습니다. 강제가 없는 방정식의 해이기 때문입니다. <i>t</i>를 곱하세요.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>정지 상태에서 출발하고 <i>F</i> = ω₀ = 1이면 그것이 해의 전부입니다. ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. 포락선 ±<i>t</i>/2(파란색)는 한없이 커집니다. 이는 ω → ω₀일 때 맥놀이의 극한입니다. 맥놀이 주기 ${t(String.raw`2\pi/|\omega_0 - \omega|`)}가 무한대가 되어, 흔들림이 약해질 틈이 없습니다.</p>
      <p>매 주기마다 미는 힘이 속도와 박자가 맞아 언제나 양의 일을 하고, 에너지는 계속 늘어납니다. 실제 구조물에서는 무언가가 버티지 못합니다. 감쇠가 진폭을 제한하거나(4.5), 용수철이 훅의 법칙을 따르지 않게 되거나, 부러집니다.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "감쇠 강제 운동", sub: "과도 상태, 정상 상태, 응답 곡선",
    body: `
      <p class="lede">감쇠를 더합니다. ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. 이제 동차 부분은 사라지는데, 이것이 <b>과도 상태</b>이고, 남는 것은 구동 진동수의 파동인 <b>정상 상태</b>입니다.</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>지연은 ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}입니다. 위쪽 판은 ω에 대한 <i>A</i>를 그리고, 아래쪽 판은 움직이는 ω에 대한 강제(파란색)와 응답(붉은색)을 보여 줍니다.</p>
      <ul>
        <li>느린 구동: <i>A</i> → <i>F</i>/<i>k</i> = 1이며 박자가 맞습니다(φ → 0).</li>
        <li>ω₀ 근처: <i>A</i>는 ω ≈ ${f(M.W_PEAK, 3)}에서 <i>A</i> ≈ ${f(M.A_PEAK)}로 최대가 되고, 정확히 ω = 1이면 <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)}, φ = π/2입니다.</li>
        <li>빠른 구동: <i>A</i> → 0이며, 질량은 미는 힘과 반대로 움직입니다(φ → π).</li>
      </ul>
      <p>감쇠가 작을수록 봉우리는 더 높고 좁아집니다. 같은 방정식이 RLC 회로 ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}도 지배하며, 질량 자리에 인덕턴스, 감쇠 자리에 저항, 강성 자리에 1/<i>C</i>가 들어갑니다. 라디오는 봉우리를 그 방송국의 진동수에 맞춰서 한 방송국에 조율합니다.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω)와 정상 상태",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "용수철에 매달린 감쇠 없는 질량, m = 1, k = 1: 고유 진동수 1 rad/s, 주기 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "구동력 cos t, 정확히 고유 진동수입니다.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "직선 ±t/2입니다. 응답은 한 번 흔들릴 때마다 이 직선에 닿습니다.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: 흔들릴 때마다 조금씩 커집니다.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: At + B를 시도하고 t의 항과 상수항을 맞추면 A = 1, B = 0입니다.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "다른 초기 조건의 해입니다. 지수함수가 사라지므로 모두 이 직선에 만납니다.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "y(0) = 1, y′(0) = 0인 해: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "c₁과 c₂가 원을 따라 돌 때의 또 다른 해입니다.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "y″ + y = 0의 해들입니다. 이들의 론스키안은 cos²t + sin²t = 1입니다.", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t는 ±π/2에서 정의되지 않으므로 해는 그 사이에 있습니다.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "매개변수 변화법으로 구한 특수해입니다.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t)(회색)와 u₂ sin t = t sin t(파란색)를 쌓아 Y를 만듭니다.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). 파란 점은 t = 10π에서 다시 0으로 돌아오는 곳입니다.`, facts: () => [['amplitude', ff(M.BAMP)], ["무음 주기", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "전체 해: 포락선 안의 0.9 진동수 파동입니다.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "시간이 흐르면서의 응답입니다.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "c = 0.25일 때, 구동 진동수에 대한 정상 상태 진폭입니다.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `가장 큰 응답, ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}에서입니다.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "현재의 구동 진동수와 그 진폭입니다.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "미는 힘, cos ωt입니다.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "과도 상태가 지나고 남는 것: 같은 진동수에 A(ω)가 곱해지고 φ만큼 늦어집니다.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
