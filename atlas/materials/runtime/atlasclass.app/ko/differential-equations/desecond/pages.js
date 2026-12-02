// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "3장", title: "2계 선형 방정식", sub: "용수철과 특성방정식",
    body: `
      <p class="lede">용수철에 매달린 질량은 2계 도함수가 들어 있는 방정식을 따릅니다. 가속도는 위치와 속도에 의존합니다. 계수가 상수인 2계 선형 방정식은 용수철, 회로, 조금만 흔들리는 진자, 지진 속의 건물을 설명합니다.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>이들은 모두 같은 방법으로 풀 수 있습니다. ${t("y = e^{rt}")}로 짐작하면 방정식은 <i>r</i>에 대한 이차방정식이 됩니다. 그 근이 실수든 복소수든 중근이든, 질량이 천천히 정지 상태로 돌아올지 지나쳐 흔들릴지를 결정합니다.</p>
      <p>붉은 블록은 <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m이고 약간의 감쇠 <i>c</i> = ${M.CS} N·s/m인 용수철에 매달려 있습니다. 1 m 끌어올렸다가 놓으면, 옆의 종이에 시간에 대한 자신의 위치를 그립니다.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "y(t)를 그리는 감쇠 용수철",
  },
  {
    kicker: '3.1', title: "용수철–질량 방정식", sub: "두 힘으로 쓴 뉴턴의 법칙",
    body: `
      <p class="lede"><i>y</i>를 정지 위치에서부터 잽니다. 균형을 이루는 힘 말고도 두 힘이 작용합니다.</p>
      <ul>
        <li><b>용수철</b>은 늘어난 길이에 비례해 되돌립니다. −<i>ky</i>(훅의 법칙). 파란 화살표입니다.</li>
        <li><b>감쇠기</b>(공기, 마찰, 댐퍼)는 운동에 저항합니다. −<i>cy</i>′. 회색 화살표입니다.</li>
      </ul>
      <p>뉴턴의 제2법칙 <i>my</i>″ = −<i>ky</i> − <i>cy</i>′을 정리하면</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>이 방정식은 <b>선형</b>(<i>y</i>와 그 도함수가 1제곱으로 나타남)이고 <b>동차</b>(우변이 0)입니다. 처음 위치와 처음 속도, 두 초기 조건이 필요합니다. 여기서는 <i>y</i>(0) = 1, <i>y</i>′(0) = 0입니다.</p>
      <p>감쇠가 없다면 질량은 ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s로 흔들리고 주기는 ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s입니다. 여기서는 감쇠가 흔들림을 조금 늦춰 ${f(M.SPRING.w, 3)} rad/s가 되고, 진폭을 ${t('e^{-t/4}')}만큼 줄입니다.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "특성방정식", sub: "서로 다른 두 실근",
    body: `
      <p class="lede">${t(String.raw`ay'' + by' + cy = 0`)}에 ${t("y = e^{rt}")}을 넣어 봅니다. 도함수마다 <i>r</i>이 하나씩 내려오고 ${t('e^{rt}')}는 결코 0이 아니므로</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>${t(String.raw`y'' + 5y' + 6y = 0`)}에서는 ${t(String.raw`(r + 2)(r + 3) = 0`)}이고, <i>r</i> = −2와 −3입니다. 두 지수함수가 모두 해이며, 그 모든 결합도 해입니다.</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>초기 조건에 맞춥니다. ${t(String.raw`c_1 + c_2 = 1`)}과 ${t(String.raw`-2c_1 - 3c_2 = 0`)}에서 ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}을 얻습니다.</p>
      <p>그림은 매 순간 두 항을 쌓아 보여 줍니다. 파란 ${t('3e^{-2t}')}과 회색 ${t('-2e^{-3t}')}을 더하면 붉은 해가 됩니다. 더 빠른 항이 먼저 사라지므로 큰 <i>t</i>에서는 ${t(String.raw`y \approx 3e^{-2t}`)}입니다. 0에 가장 가까운 근이 해가 얼마나 느리게 가라앉는지를 정합니다.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "복소근", sub: "감쇠에 진동이 곱해진다",
    body: `
      <p class="lede">${t(String.raw`y'' + 2y' + 5y = 0`)}에서 특성방정식 ${t(String.raw`r^2 + 2r + 5 = 0`)}의 근은 ${t(String.raw`r = -1 \pm 2i`)}입니다.</p>
      <p>오일러 공식 ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)}이 ${t(String.raw`e^{(-1 + 2i)t}`)}를 ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}로 바꾸고, 그 실수부와 허수부가 각각 실수 해입니다. 근이 ${t(String.raw`\lambda \pm i\mu`)}일 때:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p><i>y</i>(0) = 1과 <i>y</i>′(0) = 0에서 ${t("c_1 = 1")}과 ${t(String.raw`-c_1 + 2c_2 = 0`)}를 얻으므로 ${t(String.raw`c_2 = \tfrac12`)}입니다.</p>
      <p>실수부 λ = −1은 흔들림이 그 안에서 줄어드는 <b>포락선</b>(파란색) ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}을 정합니다. 허수부 μ = 2는 <b>준진동수</b>를 정합니다. 해는 ${t(String.raw`2\pi/\mu = \pi`)}마다 포락선에 닿습니다.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "중근", sub: "두 번째 해에는 t가 곱해진다",
    body: `
      <p class="lede">${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}에서는 근이 <i>r</i> = −2 하나뿐이고 중근입니다. 지수함수가 ${t('e^{-2t}')} 하나만 나오는데, 2계 방정식에는 서로 독립인 해가 둘 필요합니다.</p>
      <p>두 번째 해는 ${t('te^{-2t}')}입니다. ${t("y = te^{-2t}")}로 확인해 봅니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(이를 찾는 방법인 <b>차수 낮추기</b>는 ${t(String.raw`y = v(t)e^{-2t}`)}을 시도하여 ${t(String.raw`v'' = 0`)}을 얻습니다.) 따라서</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p><i>y</i>(0) = 1, <i>y</i>′(0) = 0이면 ${t(String.raw`y = (1 + 2t)e^{-2t}`)}입니다. 붉은 곡선은 모두 1에서 서로 다른 기울기로 출발합니다. 인수 <i>t</i> 덕분에 해는 한 번 올라가거나 0을 한 번 지날 수는 있지만 진동하지는 않습니다.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, 중근",
  },
  {
    kicker: '3.5', title: "중첩과 론스키안", sub: "두 해로 모든 해를 만든다",
    body: `
      <p class="lede">${t('y_1')}과 ${t('y_2')}이 선형 동차 방정식의 해이면 ${t(String.raw`c_1y_1 + c_2y_2`)}도 해입니다. 이것이 <b>중첩의 원리</b>입니다.</p>
      <p>두 해가 모든 해를 주는 경우, 즉 <b>기본 해 집합</b>이 되는 경우는 <b>론스키안</b>이 0이 아닐 때 그리고 그때에 한합니다.</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>이것은 임의의 초기값에 대해 ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)}를 풀 수 있는 조건입니다. 아벨의 정리에 따르면 <i>W</i>는 구간 위에서 한 번도 0이 아니거나 항상 0입니다.</p>
      <p>${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}에서 모든 해는 ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}이며, 하나의 파동입니다.</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>예를 들어 ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, ${t(String.raw`\tan\delta = \tfrac43`)}일 때 δ ≈ ${f(M.EX5_D, 3)}입니다. 그림에서 (${t('c_1')}, ${t('c_2')})는 타원을 따라 돕니다. 붉은 파동은 진동수를 유지하고 높이 <i>R</i>과 이동 δ만 바뀝니다.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "감쇠", sub: "부족, 임계, 과감쇠",
    body: `
      <p class="lede">${t(String.raw`my'' + cy' + ky = 0`)}일 때 근은 ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}이고, ${t(String.raw`c^2 - 4mk`)}의 부호가 운동을 가릅니다.</p>
      <p>질량이 각각 <i>m</i> = 1, <i>k</i> = 4인 세 질량을 1만큼 끌어올렸다 놓습니다. 임계 감쇠는 ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}입니다.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>근</th><th>운동</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>부족 감쇠: 지나쳤다가 진동한다</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, 중근</td><td>임계 감쇠</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>과감쇠: 지나치지 않지만 느리다</td></tr>
      </table>
      <p>임계 감쇠는 지나치지 않으면서 가장 빠르게 돌아옵니다. 감쇠가 더 크면 더 빠른 것이 아니라 더 느립니다. 과감쇠된 질량은 0에 가장 가까운 근 ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}에 붙들려 있으며, 임계 감쇠의 근은 −2입니다. 자동차 완충기를 임계 근처로 조율하는 이유입니다.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "부족, 임계, 과감쇠",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `강성 ${M.KS} N/m인 용수철에 매달린 질량 ${M.MS} kg이며, 약한 감쇠가 있습니다. 위쪽이 양수이고, 0은 정지하여 매달린 위치입니다.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "시간에 대한 위치: 줄어드는 진동입니다.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "훅의 법칙: 용수철은 −ky로 정지 위치를 향해 되밀며, 질량이 정지 위치에서 멀수록 큽니다.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "감쇠는 −cy′로 속도에 반대합니다. 흔들림의 맨 위와 맨 아래에서는 0이고, 정지 위치를 지날 때 가장 큽니다.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "r = −2에서 나온 항입니다. 시간이 절반 단위 흐를 때마다 e의 인수만큼 줄어듭니다.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "r = −3에서 나온 항: 음수이고 더 빨리 사라집니다.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "둘의 합은 y(0) = 1, y′(0) = 0인 해입니다. 3(−2) + (−2)(−3) = 0이므로 평평하게 출발합니다.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "움직이는 시각에서: 파란 막대는 3e^(−2t), 그 위의 회색 막대는 −2e^(−3t), 붉은 점은 그 합입니다.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t)이며 근의 실수부가 정합니다. 해는 그 사이에 머뭅니다.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "전체 해 e^(−t)(cos 2t + ½ sin 2t)입니다.", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "시간이 흐르면서 그려지는 해입니다.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "해가 포락선에 닿는 곳이며 π 간격입니다. 준주기 2π/μ입니다.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "중근 −2에 대한 두 기저 해입니다.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "y(0) = 1, y′(0) = 0인 해입니다.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "1에서 기울기 b − 2로 출발하는 해입니다. b가 충분히 크면 질량이 가라앉기 전에 올라가고, 음수이면 0을 한 번 지납니다.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t는 y″ + 4y = 0의 해입니다. 2계 도함수가 −4 cos 2t이기 때문입니다.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t도 해이며, cos 2t의 상수배가 아닙니다.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "움직이는 c₁, c₂에 대한 c₁ cos 2t + c₂ sin 2t: 언제나 주기 π의 파동입니다.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "직선 ±R, R = √(c₁² + c₂²): 파동의 높이입니다.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. 지나쳤다가 e^(−t/2) 안에서 ${ff(U.w, 3)} rad/s로 진동합니다.`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. 지나치지 않으면서 가능한 가장 빠르게 돌아옵니다. y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. 서로 다른 두 실근이며, 더 느린 근 ${ff(O.roots[0][0], 3)}이 천천히 되돌아오게 합니다.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
