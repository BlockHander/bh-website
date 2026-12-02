// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "1장", title: "빛과 광선", sub: "속력, 굴절률, 그리고 빛이 가는 경로",
    body: `
      <p class="lede">A에서 출발한 빛은 생각할 수 있는 많은 경로로 B에 닿을 수 있지만, 실제로는 단 하나만 택합니다. 공기와 유리의 경계를 지나면 그 경로는 꺾입니다.</p>
      <p>그림에서 시험 경로는 공기 중의 A에서 유리 속의 B로 가며, 앞뒤로 미끄러지는 한 점에서 표면을 지납니다. 그 아래 그래프는 각 구간의 길이를, 빛이 거기서 얼마나 느리게 가는지로 가중해 더한 값을 보여 줍니다. 빛이 실제로 택하는 경로는 그 곡선의 맨 아래에 있습니다.</p>
      <p>이 단원은 이 한 가지 생각으로 기하광학을 세웁니다. 빛은 물질 속에서 <i>c</i>/<i>n</i>의 속력으로 움직이고, 걸리는 시간이 가장 짧은 경로를 따릅니다(페르마의 원리). 여기서 반사 법칙, 스넬의 법칙, 광섬유 속의 전반사, 프리즘이 흰빛을 여러 색으로 펼치는 현상이 나옵니다.</p>
      <p>광선은 빛이 나아가는 방향을 따라 그린 선입니다. 빛이 만나는 물체와 구멍이 파장(수백 나노미터)보다 훨씬 클 때 광선은 빛을 잘 설명합니다. 그렇지 않을 때를 위해 5단원부터 7단원에서 파동 그림을 다룹니다.</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "시간이 가장 짧은 경로",
  },
  {
    kicker: '1.1', title: "빛의 속력과 굴절률", sub: "유리에서 더 느리지만 진동수는 같다",
    body: `
      <p class="lede">진공에서 모든 빛은 <i>c</i> = 299 792 458 m/s의 속력으로 나아가며, 이 값은 정확합니다(1983년부터 미터가 이 값으로 정의되었습니다). 물질 속에서는 더 느리며, 그 비율을 <b>굴절률</b>이라고 합니다.</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>공기의 <i>n</i> = 1.0003으로 대부분의 계산에서는 1에 가깝다고 봅니다. 물은 ${M.N_WATER}, 보통 유리는 약 ${n.toFixed(2)}, 다이아몬드는 ${M.N_DIAMOND}입니다. 굴절률이 ${n.toFixed(2)}인 유리에서 빛의 속력은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>파동이 유리로 들어갈 때 <b>진동수는 변하지 않습니다</b>. 표면에 도착하는 마루 하나마다 안쪽에 마루 하나가 생기므로, 마루가 표면에서 떠나는 빈도는 도착하는 빈도와 같습니다. 같은 빈도로 더 느려진 마루는 서로 더 가깝고, 그래서 파장도 같은 비율로 줄어듭니다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>그림은 이를 비례에 맞게 그립니다. 공기 중의 빨간 파동과 유리 속의 파란 파동은 표면에서 함께 오르내리며, 공기에서 파장 한 개가 차지하는 공간에 유리에서는 파장 1.5개가 들어갑니다. 색은 진동수에 속하며, 그래서 빨간빛은 물속에서도 빨갛게 보입니다.</p>
      <p>두께 <i>d</i>의 유리를 지나는 데 걸리는 시간은 진공 <i>nd</i>를 지나는 시간과 같습니다. 이 곱 <i>nd</i>가 <b>광학 거리</b>이며, 다음 두 쪽에서는 이것을 최소로 만드는 경로를 찾습니다.</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "유리로 들어가는 파동",
  },
  {
    kicker: '1.2', title: "페르마의 원리와 반사", sub: "거울을 거치는 가장 짧은 경로",
    body: `
      <p class="lede"><b>페르마의 원리</b>(1662): 빛은 두 점 사이를 시간이 가장 적게 걸리는 경로로 갑니다. 더 정확히는 경로를 조금 건드려도 걸리는 시간이 1차 근사에서 변하지 않는 경로입니다.</p>
      <p>거울 위에 광원 <i>A</i>와 눈 <i>B</i>가 있다고 합시다. 한 가지 물질 속에서는 시간이 가장 짧은 경로가 길이가 가장 짧은 경로입니다. 그림에서 시험 경로는 거울의 <i>P</i>에 닿고, 아래 그래프는 <i>P</i>가 미끄러질 때의 길이를 그립니다. 가장 짧은 길이는 <i>x</i> = ${f(M.FX, 0)}에서 ${M.FMIN.toFixed(2)}단위입니다.</p>
      <p>이것을 찾는 요령은 <i>A</i>를 거울에 대해 반사시키는 것입니다. <i>A</i>에서 <i>P</i>까지의 모든 경로는 <i>A</i>의 상에서 <i>P</i>까지의 점선과 길이가 같으므로, <i>B</i>까지의 가장 짧은 경로는 상에서 그은 직선이며 거울과 만나는 점은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p><i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}), <i>B</i> = (${M.FB.x}, ${M.FB.y})이고, 경로의 길이는 그 직선의 길이인 √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}입니다.</p>
      <p>직선은 거울의 양쪽에서 같은 각을 이루고, 이것이 <b>반사 법칙</b>입니다. 입사각은 반사각과 같으며, 둘 다 법선에서 재고, 입사 광선, 법선, 반사 광선은 한 평면 위에 있습니다.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>알렉산드리아의 헤론은 1세기에 거울의 이 최단 경로 성질을 증명했습니다. 평면거울이 상을 만드는 방법도 같은 상 반사 요령입니다(2단원).</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "거울을 거치는 가장 짧은 경로",
  },
  {
    kicker: '1.3', title: "스넬의 법칙", sub: "경계를 지나는 최단 시간 경로",
    body: `
      <p class="lede">공기 중의 <i>A</i>에서 유리 속의 <i>B</i>까지는 직선이 가장 빠른 경로가 아닙니다. 빛이 더 빠른 공기 중에서는 조금 더 멀리 가고 유리 속의 거리를 줄이는 편이 이득입니다. 구조 요원이 헤엄치기 전에 해변을 따라 먼저 달리는 것과 같습니다.</p>
      <p>경로를 따라가는 시간은 광학 거리를 <i>c</i>로 나눈 값이므로, 빛은 <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>를 최소로 만듭니다. <i>x</i>에 대한 도함수를 0으로 놓으면 (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub>, (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>가 되어</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>이것이 <b>스넬의 법칙</b>이며, 984년 바그다드의 이븐 사흘이 발견했고 1621년에 빌레브로르트 스넬이 다시 발견했습니다. 그림에서 최소 광학 거리는 ${M.SMIN.toFixed(2)}단위이고 직선은 ${M.SSTRAIGHT.toFixed(2)}이며, 빛은 <i>x</i> = ${M.SX.toFixed(2)}에서 경계를 지납니다. 이때</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>더 느린 물질(<i>n</i>이 더 큼)로 들어가는 빛은 법선 <b>쪽으로</b> 꺾이고, 나올 때는 법선에서 멀어집니다. 법선에서 ${M.SNELL_EX.th1}°로 유리에 닿은 광선은 다음 각도로 계속 나아갑니다.</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>모든 경계에서 일부 빛은 θ<sub>r</sub> = θ<sub>1</sub>로 반사하기도 하며, 유리에 수직으로 입사할 때는 약 4%입니다(그 양은 7단원에서 다룹니다).</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "최단 시간에서 나온 스넬의 법칙",
  },
  {
    kicker: '1.4', title: "전반사와 광섬유", sub: "유리 속에 갇힌 빛",
    body: `
      <p class="lede">굴절률이 큰 쪽에서 작은 쪽으로 가는 빛은 법선에서 멀어지도록 꺾입니다. <b>임계각</b> θ<sub>c</sub>에서 굴절 광선은 표면을 스치듯 나아가고(θ<sub>2</sub> = 90°), 그 너머에서는 빛이 전혀 나가지 못해 표면이 모두 반사합니다.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>유리(${n.toFixed(2)})에서 공기로 갈 때 θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}이고, 물에서는 ${deg(M.CRIT_WATER)}이며, 다이아몬드에서는 ${deg(M.CRIT_DIAMOND)}밖에 되지 않습니다. 그래서 가공한 다이아몬드는 빛을 가두었다가 윗면으로 다시 내보냅니다. 전반사는 몇 퍼센트를 흡수하는 어떤 금속 거울보다도 완전합니다.</p>
      <p><b>광섬유</b>는 굴절률이 약간 낮은 클래딩 안에 든 유리 코어입니다. 여기서는 ${M.CORE}와 ${M.CLAD}입니다. θ<sub>c</sub> = ${deg(M.CRIT_FIBER)}을 넘어 코어의 벽에 닿은 빛은 반사를 거듭하며 코어 안에 머뭅니다. 입구 면에서의 스넬의 법칙은 이를 광섬유가 받아들이는 빛의 원뿔로 바꾸며, 그 값이 <b>개구수</b>입니다.</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>그래서 광섬유는 축에서 θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}°까지의 빛을 받아들입니다.</p>
      <p>그림에서 입사각은 ${M.FIB.lo}°에서 ${M.FIB.hi}°까지 변합니다. 원뿔 안에서는 광선이 광섬유를 따라 안내되고, ${M.ACCEPT.toFixed(1)}°를 넘으면 임계각 아래로 벽에 닿아 클래딩으로 새어 나갑니다. 장거리 광섬유는 실리카가 가장 적게 흡수하는 1550 nm의 적외선을 실어 나르며 킬로미터당 약 0.2 dB를 잃습니다. 즉 빛의 절반은 약 15 km를 살아남습니다.</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "광섬유가 안내하는 빛",
  },
  {
    kicker: '1.5', title: "분산과 프리즘", sub: "굴절률은 색에 따라 다르다",
    body: `
      <p class="lede">유리의 굴절률은 한 숫자가 아니라 파랑 쪽으로 갈수록 커집니다. 그러면 스넬의 법칙에 따라 색마다 다른 양만큼 꺾이고, 흰빛은 스펙트럼으로 펼쳐집니다. 이것이 <b>분산</b>이며, 뉴턴이 1666년에 프리즘으로 연구했습니다.</p>
      <p>유리 제조업체는 세 가지 표준 선에서 굴절률을 제시합니다. 파란 수소 F선(${M.LINES.F} nm), 노란 헬륨 d선(${M.LINES.d} nm), 빨간 수소 C선(${M.LINES.C} nm)입니다. 그림의 밀도가 큰 플린트 N-SF11은 <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}입니다. <b>아베수</b>는 유리가 얼마나 적게 분산하는지를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>크라운 유리 N-BK7은 <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}이므로 색을 약 ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)}배 덜 펼칩니다.</p>
      <p>꼭지각 <i>A</i>인 프리즘은 광선을 <b>편각</b> δ만큼 꺾습니다. 광선이 프리즘을 대칭으로 지날 때 편각이 최소이고, 그 최솟값으로 굴절률을 바로 구할 수 있습니다.</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>거꾸로 계산하면, 이 프리즘의 노란빛 최소 편각은 δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°입니다.</p>
      <p>이 프리즘에 ${M.PR_EX}°로 입사하면 빨강은 편각 ${deg(ex.dev)}, 파랑은 ${deg(exB.dev)}로 나오며, 부채꼴의 너비는 ${deg(exB.dev - ex.dev)}입니다. 빗방울은 물로 같은 일을 하고, 이렇게 무지개가 햇빛을 가려 냅니다.</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "프리즘이 흰빛을 펼친다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `굴절률 ${n.toFixed(2)}인 유리. 빛은 c/n으로 지나므로, 진공에서 파장 한 개가 들어가는 길이에 파장이 ${n.toFixed(2)}개 들어갑니다.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `공기 중의 파동(n ≈ 1), ${M.LAM0} nm로 그림. 마루는 c로 오른쪽으로 움직입니다.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "유리 속의 같은 파동: 진동수가 같으므로 색은 같지만 더 느리므로 마루가 서로 더 가깝습니다.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "판 아래쪽을 따라 놓인 평면거울. A에서 온 빛이 거울 위 한 점을 거쳐 B에 닿습니다.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "A에서 거울 위의 P를 거쳐 B로 가는 시험 경로. 빛은 법선에서 잰 각이 같은, 가장 짧은 경로를 택합니다.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["P의 x", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "A의 상: A가 거울 위에 있는 만큼 거울 아래에 있습니다. A에서 P까지의 경로는 상에서 P까지의 점선 경로와 길이가 같으므로, B까지의 가장 짧은 경로는 상에서 그은 직선을 따릅니다.", facts: () => [["최소 길이", M.FMIN.toFixed(2)], ["x에서", f(M.FX, 0)]] },
  fPlot: { text: "P의 위치에 따른 A에서 P를 거쳐 B까지의 경로 길이. 점은 현재 경로이고, 파란 점은 최소로 빛이 택하는 경로입니다.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `표면 아래의 굴절률 ${M.N2.toFixed(2)}인 유리. 빛이 여기서 더 느리므로 경로 한 단위가 ${M.N2.toFixed(2)}배로 계산됩니다.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "공기 중의 A에서 표면 위의 P를 거쳐 유리 속의 B로 가는 시험 경로. 빛은 시간이 가장 적게 걸리는 경로, 즉 광학 거리 n₁·AP + n₂·PB가 최소인 경로를 택합니다.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["P의 x", f(x, 2)], ["광학 거리", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "P에서의 법선과 거기서 잰 각. 최소 경로에서 n₁ sin θ₁은 n₂ sin θ₂와 같습니다.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "경로가 표면을 지나는 위치에 따른 광학 거리. 파란색으로 표시한 최솟값이 빛이 택하는 경로입니다.", facts: () => [["최소인 x", M.SX.toFixed(2)], ["광학 거리", M.SMIN.toFixed(3)], ["직선", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `굴절률 ${M.CORE}인 코어. 빛은 벽에서 전반사하며 그 안을 따라갑니다.`, facts: () => [['n₁', `${M.CORE}`], ["임계각", deg(M.CRIT_FIBER)]] },
  fClad: { text: `굴절률 ${M.CLAD}인 클래딩. 코어보다 약간 낮아서 코어의 벽이 임계각을 넘으면 전반사합니다.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "수광 원뿔: 끝면으로 축에서 이 각도 이내로 들어온 빛은 안내되고, 그 너머로 들어온 빛은 새어 나갑니다.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "공기 중의 광선이 끝면 중심에 축과 θ의 각으로 닿습니다.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "코어 속의 광선. 축과의 각을 90°에서 뺀 각으로 벽에 닿으며, 임계각을 넘으면 전반사합니다.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["축과의 각", deg(M.insideOf(a))], ["벽에서", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "아니오: 샘"]]; }) },
  prism: { text: `밀도가 큰 플린트 유리(Schott N-SF11)로 만든 정삼각 프리즘, 꼭지각 ${M.APEX}°.`, facts: () => [["n_C (빨강)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (파랑)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "흰빛: 모든 가시광선 파장이 함께 왼쪽 면에 닿습니다.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "빨간빛(656 nm). 유리의 굴절률이 가장 낮아 가장 적게 꺾입니다.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "파란빛(486 nm). 굴절률이 더 높아 더 많이 꺾입니다.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "빛이 들어가는 면의 법선과 그에서 잰 입사각.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
