// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "7장", title: "이차 회로", sub: "RLC 회로, 감쇠와 진동",
    body: `
      <p class="lede">축전기와 인덕터를 한 회로에 넣으면 새로운 일이 일어납니다. 에너지가 둘 사이를 오갈 수 있습니다. 축전기의 전기장에서 인덕터의 자기장으로, 그리고 다시 돌아오므로 회로는 <b>진동</b>할 수 있습니다.</p>
<p>그림에서는 ${M.V0} V로 충전된 ${Cu} µF 축전기를 ${M.R_UNDER} Ω 저항과 ${Lm} mH 인덕터를 직렬로 연결한 회로에 스위치로 연결합니다. 전압은 RC 회로에서처럼 그냥 줄어들지 않고, 영을 넘어 되돌아오며 진동하면서 잦아듭니다. 밀리초마다 약 ${g(M.F_D, 2)}번 진동합니다.</p>
<p>에너지를 저장하는 소자가 둘이면 이차 미분방정식이 나오며, 이것이 <b>이차 회로</b>입니다. 이 단원에서 다루는 내용은 다음과 같습니다.</p>
<ul class="rules">
<li>직렬 RLC 회로의 <b>특성 방정식</b>과 그 두 근</li>
<li>응답의 세 종류: <b>과감쇠</b>, <b>임계감쇠</b>, <b>부족감쇠</b></li>
<li><b>계단 응답</b>과 오버슈트</li>
<li>축전기와 인덕터 사이를 오가는 에너지</li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "직렬 RLC 회로의 진동",
  },
  {
    kicker: '7.1', title: "특성방정식", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">직렬 RLC 회로에는 모든 소자를 지나는 하나의 전류 <i>i</i>가 흐릅니다. 축전기의 전압 <i>v</i>에 대해 <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>를 쓰고 회로를 한 바퀴 도는 KVL을 적으면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>상수 계수 선형 방정식에서 하던 대로 <i>v</i> = <i>Ae<sup>st</sup></i>로 놓아 봅니다. 미분할 때마다 <i>s</i>가 하나씩 나오고, 전체를 나누면 <b>특성 방정식</b>이 남습니다.</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b>는 <b>감쇠 계수</b>, <b>ω₀</b>는 <b>공진 주파수</b>이며, 둘 다 단위는 s⁻¹(rad/s)입니다. ${Lm} mH와 ${Cu} µF에서는 <i>R</i>이 얼마든 ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s입니다.</p>
      <p>그림은 <i>R</i>을 0에서 ${M.R_MAX} Ω까지 바꿀 때의 두 근을 <b>s평면</b>에 그린 것입니다. α &lt; ω₀인 동안에는 제곱근 안이 음수여서 두 근은 반지름 ω₀인 원 위의 켤레 복소수 쌍입니다. α = ω₀에서 두 근은 실수축 위에서 만나고, 그 너머에서는 실수축을 따라 갈라집니다. 근이 어디에 있느냐가 모든 것을 결정합니다.</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "서로 다른 두 실근", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["임계감쇠", "α = ω₀", "중근(실근 하나)", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "켤레 복소근", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>경계가 되는 저항은 <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω입니다.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "R을 바꿀 때 s평면 위 근의 움직임",
  },
  {
    kicker: '7.2', title: "과감쇠", sub: "서로 다른 두 실근",
    body: `
      <p class="lede"><i>R</i> = ${M.R_OVER} Ω이면 α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹로 ω₀보다 큽니다. 근은 실수입니다.</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>따라서 <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹, <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹입니다. 응답은 감쇠하는 두 지수 함수의 합입니다.</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>미지수가 둘이므로 초기 조건도 둘이 필요합니다. 축전기의 전압은 갑자기 변할 수 없으므로 <i>v</i>(0) = ${M.V0} V입니다. 인덕터의 전류도 갑자기 변할 수 없고 처음에 0이었으므로 <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0입니다.</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>이로부터 <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V, <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V를 얻습니다. 빠른 항은 밀리초의 몇분의 일도 되기 전에 사라지고, 시상수가 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms인 느린 항이 걸리는 시간을 정합니다. 전압은 0을 넘지 않고 0으로 가라앉습니다. 저항이 커지면 <i>s</i><sub>1</sub>이 0에 가까워져 더 느려집니다.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "과감쇠 응답",
  },
  {
    kicker: '7.3', title: "임계 감쇠", sub: "하나의 중근",
    body: `
      <p class="lede"><i>R</i> = ${g(M.R_CRIT)} Ω이면 정확히 α = ω₀ = ${g(M.W0 * 1000)} s⁻¹이고 제곱근이 0이 되어 두 근이 모두 −α입니다. 같은 지수 함수 두 개는 서로 독립인 두 해가 아니므로, 두 번째 해는 <i>te</i><sup>−α<i>t</i></sup>가 됩니다.</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p><i>v</i>(0) = ${M.V0} V에서 <i>B</i><sub>1</sub> = ${M.V0} V입니다. d<i>v</i>/d<i>t</i>(0) = 0에서 <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0이므로 <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s입니다.</p>
      <p>이것은 전압이 0을 넘지 않고 0으로 돌아오는 가장 빠른 경우입니다. 저항이 더 작으면 0을 넘어가고, 더 크면 과감쇠가 되어 더 느려집니다. 전류는 <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms에서 최댓값 ${g(ipk(M.R_CRIT), 1)} mA에 이릅니다.</p>
      <p>넘침이 해롭지만 속도가 중요한 곳에서는 임계 감쇠에 가깝게 설계합니다. 흔들리지 않고 자리를 잡아야 하는 계기 바늘, 자동차 서스펜션(기계적인 이차 계), 트랙 사이를 움직이는 하드 드라이브 헤드가 그 예입니다.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "임계 감쇠 응답",
  },
  {
    kicker: '7.4', title: "부족 감쇠", sub: "진동하며 줄어듦",
    body: `
      <p class="lede"><i>R</i> = ${M.R_UNDER} Ω이면 α = ${g(UN.a * 1000)} s⁻¹로 ω₀보다 작고, 근은 복소수입니다.</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>오일러 공식에 의해 <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup>는 코사인과 사인으로 합쳐집니다. 응답은 감쇠하는 포락선 안에서 <b>감쇠 진동수</b> ω<sub><i>d</i></sub>로 진동하는 정현파입니다.</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>초기 조건에서 <i>B</i><sub>1</sub> = ${M.V0} V, <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V입니다. 전압은 주기 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms(${g(M.F_D * 1000, 0)} Hz)로 진동하고, 포락선(파란색)은 <i>e</i><sup>−α<i>t</i></sup>로 줄어들어 ${g(1 / UN.a, 3)} ms마다 <i>e</i>분의 일이 됩니다.</p>
      <p><i>R</i> → 0이면 α → 0이어서 진동은 사라지지 않고 ω<sub><i>d</i></sub> → ω₀가 됩니다. 이상적인 LC 회로는 ω₀로 영원히 진동하며, 이것이 모든 라디오 튜너의 원리입니다.</p>
      ${rows(["<i>R</i>", 'type', "근(s⁻¹)", "최대 |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "부족 감쇠 응답",
  },
  {
    kicker: '7.5', title: "계단 응답", sub: "최종값 더하기 고유 응답",
    body: `
      <p class="lede"><i>t</i> = 0에서 ${M.VS} V 전원이 직렬 RLC 회로(<i>R</i> = ${M.R_UNDER} Ω)에 연결됩니다. 축전기는 비어 있고 전류는 흐르지 않던 상태입니다.</p>
      <p>답은 <b>최종값</b>에 같은 세 종류 중 하나인 고유 응답을 더한 꼴입니다.</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>정상 상태의 직류에서 축전기는 개방 회로, 인덕터는 단락 회로이므로 전류가 흐르지 않고 <i>v</i>(∞) = ${M.VS} V입니다. 초기 조건은 <i>v</i>(0) = 0, d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0이며, 이로부터 <i>B</i><sub>1</sub> = −${M.VS} V, <i>B</i><sub>2</sub> = −${g(UN.B2)} V를 얻습니다.</p>
      <p>전압은 <b>오버슈트</b>합니다. 첫 번째 최고점은 스위치를 닫은 뒤 진동의 반 주기가 지난 π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms에 나타나며, 그 값은</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>로, ${g(M.OVERSHOOT * 100, 1)}% 오버슈트입니다. 축전기는 잠시 전원의 전압보다 높은 전압을 가집니다. 전류가 흐르던 인덕터가 ${M.VS} V에 이른 뒤에도 계속 전하를 밀어 넣기 때문입니다.</p>
      <p>계단 입력에서 보이는 오버슈트와 진동은 빠른 디지털 신호가 긴 배선을 구동할 때 오실로스코프로 보는 모습입니다. 배선의 인덕턴스와 전기 용량이 부족 감쇠 RLC 회로를 이루기 때문입니다.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "오버슈트가 있는 계단 응답",
  },
  {
    kicker: '7.6', title: "에너지의 왕복", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">진동은 에너지가 오가는 것입니다. 7.4의 부족 감쇠 회로로 돌아가 봅니다. 축전기는 처음에 ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ을 갖고, 인덕터는 에너지가 없습니다.</p>
      <p>축전기가 방전하면서 인덕터에 전류가 커지고, 에너지는 인덕터의 자기장(빨간색)으로 옮겨 갑니다. 축전기의 전압이 0을 지나면 남은 에너지는 모두 인덕터에 있고, 전류는 계속 흘러 축전기를 반대 방향으로 충전합니다(파란색). 한 번 진동하는 동안 에너지는 두 번 왕복합니다.</p>
      <p>왕복할 때마다 저항이 자기 몫인 ${tex.inline(String.raw`\int i^2R\,dt`)}을 가져가므로, 전체(검은색)는 줄어들기만 합니다. 전류가 클 때 가장 빨리 줄고, 전류가 0인 곳에서는 잠시 멈춥니다.</p>
      <p>공진기의 품질은 에너지가 다 없어지기 전에 몇 번 진동하는지로 말하기도 합니다. 이 비율이 <b>품질 계수 <i>Q</i></b>이며, 9장에서 다시 나옵니다. 거기서 Q는 동조 회로가 많은 주파수 가운데 하나를 얼마나 날카롭게 골라내는지를 정합니다.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "질량 <i>m</i>", "인덕턴스 <i>L</i>"], ['spring', "용수철 상수 <i>k</i>", "1/<i>C</i>"], ['friction', "감쇠 <i>b</i>", "저항 <i>R</i>"], ["고유 진동수", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>표는 같은 방정식을 두 번 쓴 것입니다. 마찰이 있는 용수철 위의 질량은 직렬 RLC 회로와 같습니다.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "축전기와 인덕터의 에너지",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `충전된 ${Cu} µF 축전기, ${R} Ω, ${Lm} mH가 직렬로 연결되어 있습니다.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "비교를 위한 나머지 두 저항값.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "진동하며 줄어드는 축전기의 전압.")),
  rtCircuit: { text: "저항을 바꿔 가는 직렬 RLC 회로.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "근의 경로: 부족 감쇠일 때는 반지름 ω₀인 원을 따라 돌고, 그다음에는 실수축을 따라갑니다.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["임계 R", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "현재 R에서의 두 근.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "과감쇠: 0을 넘지 않고 천천히 0으로 돌아옵니다.")),
  ...pre('cr', nat(M.R_CRIT, "임계 감쇠: 넘치지 않고 가장 빨리 돌아옵니다.")),
  ...pre('un', nat(M.R_UNDER, "부족 감쇠: 감쇠하는 정현파.")),
  unEnvelope: { text: "진동이 그 안에 들어가는 포락선 e^(−αt).", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "직렬 RLC 회로에 연결된 전원.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "전압이 도달하는 값: 전원의 전압.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "계단 응답: 오버슈트한 뒤 최종값으로 진동하며 줄어듭니다.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "축전기의 전기장에 저장된 에너지.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "인덕터의 자기장에 저장된 에너지.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "전체: 저항이 에너지를 열로 바꾸므로 줄어들기만 합니다.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["지금까지 발생한 열", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
