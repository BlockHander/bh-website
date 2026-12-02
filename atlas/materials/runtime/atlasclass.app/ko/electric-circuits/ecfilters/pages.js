// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "9장", title: "주파수 응답", sub: "필터, 보데 선도, 공진",
    body: `
      <p class="lede">인덕터의 임피던스는 주파수와 함께 커지고 축전기의 임피던스는 작아지므로, 이 둘이 든 회로는 주파수마다 다르게 반응합니다. 이것이 <b>필터</b>입니다. 어떤 주파수는 통과시키고 어떤 주파수는 막습니다.</p>
<p>그림은 1 V 사인파를 저항과 축전기에 넣고, 주파수를 ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s의 십분의 일에서 열 배까지 두 데케이드에 걸쳐 훑습니다. 낮은 주파수에서는 출력(빨강)이 입력과 같고, 높은 주파수에서는 작아지며 뒤처집니다. 오른쪽 그래프가 필터의 모든 것을 보여 줍니다. 주파수마다의 이득입니다.</p>
<p>필터는 어디에나 있습니다. 스피커의 음색 조절, 저음을 우퍼로 보내는 크로스오버, 방송국 하나를 골라내는 튜너, 모든 아날로그-디지털 변환기 앞의 앨리어싱 방지 필터. 이 단원에서 다루는 내용은 다음과 같습니다.</p>
<ul class="rules">
<li><b>전달 함수</b>와 <b>차단 주파수</b></li>
<li><b>데시벨</b>과 <b>보데 선도</b></li>
<li>RC <b>저역 통과</b> 필터와 <b>고역 통과</b> 필터</li>
<li>직렬 <b>공진</b>, <b>대역폭</b>, <b>품질 계수</b>, 그리고 <b>대역 통과</b> 필터와 <b>대역 저지</b> 필터</li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "주파수를 훑는 저역 통과 필터",
  },
  {
    kicker: '9.1', title: "전달 함수", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede">필터의 <b>전달 함수</b>는 주파수에 따른 출력 페이저와 입력 페이저의 비입니다. 그 크기는 이득이고 그 각은 위상 변이입니다.</p>
<p>출력을 축전기 양단에서 취하는 RC 회로에 임피던스를 이용한 전압 분배 법칙을 적용하면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
<p>여기서 <b>차단 주파수</b>는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
<p>크기 |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²)는 축전기가 열린 회로가 되는 직류에서 1이고, 축전기가 출력을 단락시킴에 따라 0으로 떨어집니다. 낮은 주파수가 통과하므로 <b>저역 통과 필터</b>입니다.</p>
<p>ω = ω<sub><i>c</i></sub>에서 |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}입니다. 전력은 전압의 제곱에 비례하므로 전력의 절반이 통과합니다. 그래서 ω<sub><i>c</i></sub>를 <b>반전력 주파수</b>라고도 하며, 통과 대역의 관례적인 가장자리입니다.</p>
${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "RC 저역 통과 필터와 그 이득",
  },
  {
    kicker: '9.2', title: "데시벨과 보데 선도", sub: "데케이드당 −20 dB",
    body: `
      <p class="lede">이득은 십의 여러 거듭제곱에 걸치므로 공학자들은 로그 눈금으로 그립니다. <b>데시벨</b>로 나타낸 이득은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
<p><b>보데 선도</b>는 이득(dB)과 위상을 로그 눈금의 주파수에 대해 그린 것이며, 축의 한 칸이 <b>데케이드</b>(10배)입니다. 여러 단이 이어진 회로에서 곱해지는 이득은 dB로 나타내면 그냥 더해집니다.</p>
<p>보데 선도에서 저역 통과 필터는 거의 두 직선(파랑)입니다. ω<sub><i>c</i></sub>보다 훨씬 낮으면 |<i>H</i>| ≈ 1이므로 0 dB입니다. 훨씬 높으면 |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω이므로, 주파수가 한 데케이드 오를 때마다 이득이 10으로 나뉘어 <b>데케이드당 20 dB</b>씩 떨어집니다. 두 직선은 ω<sub><i>c</i></sub>에서 만나며, 실제 곡선은 그 점에서 직선보다 ${g(-M.dB(M.lpMag(1)), 2)} dB 낮습니다. 이것이 <b>−3 dB 점</b>입니다.</p>
<p>위상은 0°에서 −90°로 내려가며 ω<sub><i>c</i></sub>에서 −45°를 지납니다. 점근선으로 스케치하는 것이 공학자들이 회로의 응답을 한눈에 읽는 방법입니다. 축전기와 인덕터가 <i>n</i>개인 필터는 데케이드당 최대 20<i>n</i> dB까지 빠르게 떨어질 수 있습니다.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "저역 통과 필터의 보데 선도",
  },
  {
    kicker: '9.3', title: "고역 통과 필터", sub: "R과 C를 맞바꾸기",
    body: `
      <p class="lede">저항과 축전기를 맞바꿔 출력을 저항 양단에서 취합니다. 이제 축전기가 낮은 주파수를 막고 높은 주파수를 통과시킵니다.</p>
<div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
<p>차단 주파수는 같아서 ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s입니다. 그보다 낮으면 이득이 <b>데케이드당 +20 dB</b>로 오르고, 그보다 높으면 이득은 0 dB입니다. 보데 선도는 ω<sub><i>c</i></sub>를 기준으로 한 저역 통과 필터의 거울상이며, 위상은 +90°에서 0°로 내려가 ω<sub><i>c</i></sub>에서 +45°를 지납니다.</p>
<p>모든 주파수에서 두 출력은 하나의 전압 분배기의 두 부분이므로 그 페이저를 더하면 입력이 됩니다. 크기는 단순히 더해지지 않지만 전력은 더해집니다. |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["저역 통과(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["고역 통과(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
<p>수 헤르츠의 고역 통과 필터는 증폭기 단 사이의 <b>결합 축전기</b>입니다. 한 단의 직류 준위가 다음 단을 흐트러뜨리지 않도록 막으면서 신호는 통과시킵니다.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "RC 고역 통과 필터",
  },
  {
    kicker: '9.4', title: "직렬 공진", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">직렬 RLC 회로의 임피던스는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
<p>인덕터의 리액턴스는 ω와 함께 커지고 축전기의 리액턴스는 작아집니다. 어느 한 주파수에서 둘이 같아져 상쇄되고 <i>Z</i> = <i>R</i>로 가장 작아집니다. 이것이 <b>공진</b>입니다.</p>
<div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
<p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) 같은 ω₀가 7장의 진동을 정했습니다. 회로는 자연스럽게 진동하는 주파수에서 가장 강하게 반응합니다.</p>
<p>최댓값 ${RLC.V} V로 구동하면 전류는 공진에서 <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A로 최대가 되며 전원과 위상이 같습니다. 공진에서 벗어나면 리액턴스가 되살아나 전류가 줄어듭니다. 0.5ω₀에서는 ${g(M.iPk(RLC.R, 0.5), 3)} A입니다.</p>
<p>공진에서 축전기 전압은 <i>I</i>/(ω₀<i>C</i>) = 최댓값 ${g(M.VC_RES)} V로, 전원의 ${RLC.V} V의 ${g(M.Q)}배입니다. 인덕터 전압은 크기가 같고 방향이 반대여서 루프에서 상쇄됩니다. 공진 회로는 전압을 증폭하는데, 라디오에서는 유용하지만 전력 계통에서는 위험합니다.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "공진에서 최대가 되는 전류",
  },
  {
    kicker: '9.5', title: "대역폭과 Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">출력을 저항 양단에서 취하면 <i>H</i> = <i>R</i>/<i>Z</i>이며, ω₀에서 1이고 양쪽으로 갈수록 떨어집니다. 이것이 <b>대역 통과 필터</b>입니다. 대역이 얼마나 좁은지는 <i>R</i>에 달려 있습니다.</p>
<p>|<i>H</i>| = 1/√2인 <b>반전력 주파수</b> ω<sub>1</sub>과 ω<sub>2</sub>가 가장자리를 나타냅니다. 둘의 차가 <b>대역폭</b>이고, ω₀를 그것으로 나눈 비가 <b>품질 계수</b>입니다.</p>
<div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
<p>저항이 작을수록 <i>Q</i>가 높고 봉우리가 뾰족해집니다. <i>Q</i>가 높으면 대역은 거의 ω₀를 중심으로 놓입니다. ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. 정확히는 ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), 곧 기하평균입니다.</p>
<p><i>Q</i>는 같은 수를 세 가지로 본 것입니다. 봉우리의 뾰족함, 공진에서의 전압 증폭(축전기의 ${g(M.VC_RES)} V는 전원의 <i>Q</i> = ${g(M.Q)}배), 그리고 7장에서 본, 자유 진동이 얼마나 천천히 사라지는가입니다. AM 라디오는 방송국 하나의 10 kHz 채널을 통과시키고 이웃 채널을 거부할 만큼 높은 <i>Q</i>가 필요하며, 수정 진동자는 수만의 <i>Q</i>에 이릅니다.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "두 가지 대역 통과 응답, Q = 5와 Q = 1",
  },
  {
    kicker: '9.6', title: "대역 저지 필터", sub: "ω₀에서의 노치",
    body: `
      <p class="lede">대신 출력을 인덕터와 축전기를 합친 양단에서 취합니다. 공진에서는 두 임피던스가 상쇄되어 단락처럼 동작하므로 출력은 영입니다. ω₀에서 벗어나면 합쳐진 리액턴스가 커서 입력의 대부분이 그 양단에 걸립니다. 이것이 <b>대역 저지</b> 필터, 또는 <b>노치 필터</b>입니다.</p>
<div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
<p>대역 통과와 대역 저지의 출력은 하나의 분배기의 두 부분이므로 그 페이저를 더하면 입력이 됩니다. <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. 노치는 대역 통과와 같은 ω₀, 대역폭, <i>Q</i>를 가집니다. 여기서는 ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}입니다.</p>
<p>노치 필터는 나머지는 그대로 두고 원하지 않는 주파수 하나만 없앱니다. 송전선이 심전도와 오디오 장비에 유도하는 60 Hz 험이나, 강하게 간섭하는 방송국 하나가 그 예입니다.</p>
${rows(['filter', 'passes', "출력을 취하는 곳", "ω₀에서"], [["저역 통과(RC)", "ω<sub><i>c</i></sub> 아래", "<i>C</i>", '—'], ["고역 통과(RC)", "ω<sub><i>c</i></sub> 위", "<i>R</i>", '—'], ["대역 통과(RLC)", "ω₀ 근처", "<i>R</i>", "|<i>H</i>| = 1"], ["대역 저지(RLC)", "ω₀에서 먼 곳", "<i>L</i>과 <i>C</i>", "|<i>H</i>| = 0"]])}
<p>이런 수동 필터는 신호를 잃기만 합니다. 연산 증폭기(5장)를 더하면 같은 아이디어로 이득이 있고 더 가파른 기울기를 가진 <b>능동 필터</b>를 만들 수 있으며, 이는 전자 회로나 신호 및 시스템 과목에서 다루는 내용입니다.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "노치 필터",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "현재 주파수에서의 저역 통과 필터의 입력(파랑)과 출력(빨강).", facts: lpFacts },
  opBode: { text: "주파수마다의 필터 이득(데시벨).", facts: lpFacts },
  tfCircuit: { text: "RC 저역 통과 필터: R은 직렬, C는 출력 양단.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "차단 주파수: 이득이 1/√2, 곧 반전력.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "보통 축으로 그린 주파수에 대한 이득.", facts: lpFacts },
  bdAsymptotes: { text: "직선 근사: 평평하다가 데케이드당 −20 dB.", facts: () => [['slope', "−20 dB/데케이드"]] },
  bdMag: { text: "로그 주파수 축에 나타낸 데시벨 크기.", facts: lpFacts },
  bdPhase: { text: "위상: 0°에서 −90°.", facts: lpFacts },
  hpCircuit: { text: "RC 고역 통과 필터: C는 직렬, R은 출력 양단.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "같은 소자로 만든 저역 통과 응답.", facts: () => [] },
  hpCurve: { text: "고역 통과 응답.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "직렬 RLC 회로, 출력은 R 양단.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "주파수에 대한 전류: 공진에서 최대.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, 넓은 응답.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "반전력 수준, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, 뾰족한 응답. 차단 주파수가 표시되어 있습니다.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "노치 필터: 출력은 L과 C 양단.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "같은 회로의 대역 통과 응답.", facts: () => [] },
  bsCurve: { text: "노치: ω₀에서 출력이 사라집니다.", facts: rsFacts(M.bsMag) },
};
