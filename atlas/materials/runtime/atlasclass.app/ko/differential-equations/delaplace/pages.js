// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "5장", title: "라플라스 변환", sub: "미적분을 대수로 바꾸기",
    body: `
      <p class="lede">라플라스 변환은 시간 <i>t</i>의 함수를 새로운 변수 <i>s</i>의 함수로 바꿉니다. 도함수는 <i>s</i>를 곱하는 것이 되므로 미분방정식이 대수 문제가 됩니다.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>위쪽 판은 ${t(String.raw`f(t) = e^{t/2}`)}일 때의 ${t(String.raw`e^{-st}f(t)`)}을 보여 주며, 붉은 넓이는 하나의 수입니다. <i>s</i>를 바꾸면 넓이도 바뀝니다. 아래쪽 판은 각 넓이를 높이로 기록합니다. 그 곡선이 변환입니다.</p>
      <p>변환은 지난 단원에서 어려웠던 곳에서 빛을 냅니다. 켜졌다 꺼지는 강제(5.3), 갑작스러운 충격(5.4), 그리고 어떤 입력에 대한 응답이든(5.5)입니다.</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "s마다 하나의 넓이",
  },
  {
    kicker: '5.1', title: "정의와 표", sub: "자주 쓰는 함수의 변환",
    body: `
      <p class="lede">${t(String.raw`f(t) = e^{at}`)}의 적분은 ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}이고, <i>s</i> &gt; <i>a</i>일 때만 유한합니다.</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p><i>a</i> = ½, <i>s</i> = ${M.S_EX}이면 붉은 넓이는 ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}입니다. <i>s</i>가 ½로 내려가면 피적분함수가 더 천천히 감소하여 넓이가 커지고, ½에서는 무한대가 됩니다. 점선이 그 경계입니다.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>변환은 선형이고, ${t('e^{at}')}를 곱하면 평행이동이 됩니다. ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. 부분적분을 하면 변환을 쓸모 있게 만드는 규칙이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>이 적분은 <i>f</i>가 구간별로 연속이고 어떤 ${t(String.raw`Ce^{at}`)}보다 빠르게 증가하지 않으면 존재합니다.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "초기값 문제 풀기", sub: "변환하고, 풀고, 역변환하기",
    body: `
      <p class="lede">초기 조건을 포함해 방정식을 변환하고, <i>Y</i>(<i>s</i>)에 대해 풀고, 표에서 <i>y</i>(<i>t</i>)를 읽어 냅니다.</p>
      <p>${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}의 경우입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>각 조각이 표에 있으므로</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>초기 조건이 처음에 들어갔으므로 맞춰야 할 상수가 남지 않습니다. ${t(String.raw`s^2 - s - 2`)}의 근, 즉 <i>Y</i>의 <b>극</b>은 특성방정식의 근입니다. 극 <i>p</i> 하나가 항 ${t('e^{pt}')} 하나를 줍니다. 2에 있는 극 때문에 해는 커지며, <i>t</i> = 2에서는 ${f(M.yivp(2))}인데 거의 전부 파란 항에서 나옵니다.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "계단 함수", sub: "켜졌다 꺼지는 강제",
    body: `
      <p class="lede">단위 계단 함수 ${t('u_c(t)')}은 <i>t</i> = <i>c</i> 전에는 0이고 이후에는 1입니다. 1부터 4까지 켜져 있는 펄스는 ${t(String.raw`u_1(t) - u_4(t)`)}입니다.</p>
      <p>함수를 <i>c</i>만큼 늦추면 그 변환에 ${t('e^{-cs}')}가 곱해집니다.</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}의 경우입니다.</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)}은 ${t(String.raw`1 - e^{-t}`)}의 변환입니다. 이를 1과 4만큼 평행이동하면</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>강제가 켜져 있는 동안 응답은 1을 향해 올라가 <i>t</i> = 4에서 ${f(M.ystep(M.OFF), 3)}에 이르고, 그 뒤에는 감소합니다. 하나의 식이 세 구간을 모두 나타냅니다.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "충격량", sub: "델타 함수",
    body: `
      <p class="lede">망치로 한 번 치면 거의 시간이 걸리지 않고 유한한 충격량이 전달됩니다. <i>t</i> = <i>c</i>에서의 이상화된 타격이 <b>델타 함수</b> δ(<i>t</i> − <i>c</i>)입니다. <i>c</i>를 제외한 모든 곳에서 0이고, 전체 넓이는 1입니다.</p>
      <p>이것은 넓이 1인 펄스를 점점 더 높고 좁게 만든 극한이며, 그 변환은 펄스들의 변환의 극한입니다.</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}인 질량이 정지해 있다가 <i>t</i> = π에서 맞습니다.</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>타격이 있기 전에는 아무 일도 없습니다. 그 뒤 질량은 충격량의 크기인 속도 1로 정지 상태를 떠나, 흔들리다가 가라앉습니다. <i>t</i> = π + π/4에서 ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}로 가장 높이 올라갑니다.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "t = π에서의 타격",
  },
  {
    kicker: '5.5', title: "합성곱", sub: "어떤 입력에 대한 응답",
    body: `
      <p class="lede">곱의 변환은 변환의 곱이 아니지만, <b>합성곱</b>의 변환은 변환의 곱입니다.</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>정지 상태에서 출발하는 ${t(String.raw`y'' + 2y' + 2y = g(t)`)}에서는 ${t(String.raw`Y = H(s)G(s)`)}이고, <b>전달 함수</b>는 ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}입니다. 그 역변환 ${t(String.raw`h(t) = e^{-t}\sin t`)}은 5.4의 충격 응답이며,</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>이를 타격들의 합으로 읽습니다. 앞선 각 시각 τ의 입력은 작은 충격량 ${t(String.raw`g(\tau)\,d\tau`)}이고, 시각 <i>t</i>에서 그 효과는 거기에 ${t(String.raw`h(t - \tau)`)}을 곱한 것입니다.</p>
      <p>위쪽 판은 뒤집은 응답 ${t(String.raw`h(t - \tau)`)}을 펄스 ${t(String.raw`g = u_1 - u_4`)} 위로 밀고 갑니다. 둘의 곱의 붉은 넓이가 <i>y</i>(<i>t</i>)이며 아래에 그려집니다. <i>h</i> 하나로 모든 입력에 대한 응답을 알 수 있습니다.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st)와 f(t) = e^(t/2)의 곱: 합치면 e^(−(s − ½)t)이며, s > ½일 때 감소합니다.", facts: s => [['s', ff(sAt(s))], ["감쇠율", ff(sAt(s) - M.A1)]] },
  area: { text: "0에서 ∞까지 그 곡선 아래의 넓이입니다. 그 값이 F(s)입니다.", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): 각 점은 위쪽 판의 넓이 하나입니다.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "s = ½에서는 피적분함수가 더 이상 감소하지 않아 넓이가 무한대입니다. 변환은 s > ½일 때만 존재합니다.", facts: () => [['s', '½']] },
  sNow: { text: "현재의 s와, 높이로 나타낸 넓이입니다.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "극 s = 2에서 나온 항: 계수 1/3, 증가합니다.", facts: () => [["t = 2에서", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "극 s = −1에서 나온 항: 계수 2/3, 감소합니다.", facts: () => [["t = 2에서", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "둘의 합이 해입니다. y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "움직이는 t에서 쌓은 감소하는 항(회색)과 증가하는 항(파란색)입니다.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "강제: t = 1부터 t = 4까지는 1, 그 밖에는 0입니다.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "하나의 식으로 나타낸 전체 해입니다.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "시간이 흐르면서의 응답: 강제가 시작될 때에야 시작됩니다.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "정지 상태의 질량, y″ + 2y′ + 2y = δ(t − π).", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "t = π에서의 충격량입니다. 높이는 없고 넓이 1만 있으므로 화살표로 그렸습니다.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "응답: 0이다가 e^(−(t−π)) sin(t − π)가 됩니다.", facts: () => [["최고점", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "입력 펄스 g입니다.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): 뒤집은 충격 응답이며, 시작점은 τ = t입니다.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ)입니다. 그 넓이 ∫₀ᵗ h(t − τ)g(τ) dτ가 시각 t에서의 응답입니다.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "모든 t에 대한 y = h ∗ g: 펄스에 대한 응답입니다.", facts: () => [["가장 높은 곳", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "현재의 t와, 높이로 나타낸 그 넓이입니다.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
