// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "6단원", title: "차원 분석과 관 유동", sub: "층류인가 난류인가",
    body: `
      <p class="lede">1883년 오즈번 레이놀즈는 탱크에서 유리관으로 물을 흘리고 가느다란 염료 줄기를 흘려 넣었습니다. 속력이 낮을 때 염료는 실처럼 관을 따라 곧게 나아갔습니다. 더 빠르면 흔들렸습니다. 그보다 더 빠르면 흩어져서 관 전체가 물들었습니다.</p>
      <p>그는 이를 결정하는 것이 속력 하나가 아니라 하나의 무차원 수라는 것을 알아냈습니다. 지금은 <b>레이놀즈 수</b>라고 부릅니다.</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>관성력과 점성력의 비입니다. 원형 관에서 흐름은 보통 다음과 같습니다.</p>
      <ul>
        <li>Re ≈ ${big(M.DYE.lam)} 아래에서는 <b>층류</b>: 매끄러운 층들이 서로 미끄러져 지나갑니다.</li>
        <li>${big(M.DYE.lam)}에서 ${big(M.DYE.turb)} 사이에서는 <b>천이</b>: 난류가 생겼다 사라지기를 반복합니다.</li>
        <li>Re ≈ ${big(M.DYE.turb)} 위에서는 <b>난류</b>: 무질서한 소용돌이가 모든 것을 섞습니다.</li>
      </ul>
      <p>지름 ${f(M.DYE.D * 100, 0)} cm의 이 관에서 물은 겨우 ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s에서 Re = ${big(M.DYE.lam)}입니다. 공학에서 다루는 물과 공기의 흐름은 거의 모두 난류입니다.</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "레이놀즈의 염료 실험",
  },
  {
    kicker: '6.1', title: "차원 분석", sub: "버킹엄 파이 정리",
    body: `
      <p class="lede">관을 따라 일어나는 압력 강하는 여섯 가지에 좌우됩니다. 지름 <i>D</i>, 길이 ℓ, 벽면 거칠기 ε, 평균 속력 <i>V</i>, 그리고 유체의 ρ와 μ입니다. Δ<i>p</i>를 이 여섯 가지에 대해 실험으로 모두 조사하려면 수백만 번의 실험이 필요합니다.</p>
      <p><b>버킹엄 파이 정리</b>가 이를 줄여 줍니다. <i>r</i>개의 기본 차원으로 이루어진 <i>k</i>개 변수 사이의 식은 <i>k</i> − <i>r</i>개의 무차원 수 사이의 식으로 다시 쓸 수 있습니다. 여기서는 <i>k</i> = ${M.PI.vars}(Δ<i>p</i>와 여섯 변수), <i>r</i> = ${M.PI.dims}(질량, 길이, 시간)이므로 무차원 수는 ${M.piGroups()}개입니다.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>무차원 수를 구하려면 <i>r</i>개의 반복 변수(여기서는 ρ, <i>V</i>, <i>D</i>)를 고르고, 나머지 변수에 그 거듭제곱을 곱해 모든 차원이 사라지게 합니다. Δ<i>p</i>는 Δ<i>p</i>/ρ<i>V</i>²이 되고, μ는 Re가 되며, 길이들은 비가 됩니다. 긴 관에서 Δ<i>p</i>는 ℓ에 비례해 커져야 하므로, 이는 두 무차원 수의 함수 하나로 줄어듭니다. 바로 마찰 계수 <i>f</i>(Re, ε/<i>D</i>)이며, 이 장의 나머지가 이것을 구합니다.</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "관과 Δp가 의존하는 것들",
  },
  {
    kicker: '6.2', title: "모형과 상사", sub: "탱크에서 배 시험하기",
    body: `
      <p class="lede">무차원 수 덕분에 모형 실험이 가능합니다. 모형의 모든 파이 군이 실물과 같으면 결과를 정확히 확대해 적용할 수 있습니다. 이것이 <b>상사</b>입니다. 같은 모양(기하학적 상사)과 같은 무차원 수가 필요합니다.</p>
      <p>배에서는 배가 만드는 파도가 가장 중요하며, 파도는 관성력과 중력의 비인 <b>프루드 수</b>가 좌우합니다.</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>길이 ${S.L} m의 배가 ${S.V} m/s로 가면 Fr = ${f(M.Fr(S.V, S.L), 3)}입니다. 1:${S.scale} 모형은 길이가 ${f(M.modelL(), 0)} m이고, <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s에서 같은 Fr을 가집니다. 같은 크기로 그리면 둘은 같은 파도 무늬를 만듭니다. 파도의 길이는 ${f(M.waveL(S.V), 0)} m와 ${f(M.waveL(M.modelVFr()), 1)} m이며, 비는 같은 1:${S.scale}입니다.</p>
      <p>그러나 레이놀즈 수는 맞지 않습니다. 배는 ${sci(M.shipRe(), 1)}, 모형은 ${sci(M.modelRe(), 1)}입니다. 물에서 Re를 맞추려면 모형이 ${f(M.modelVRe(), 0)} m/s로 가야 합니다. 둘을 동시에 맞출 수는 없으므로 조선 공학자는 Fr을 맞추고 마찰 저항은 따로 보정합니다. 대부분의 모형 실험은 이런 타협 속에서 이루어집니다.</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "같은 크기로 그린 배와 모형",
  },
  {
    kicker: '6.3', title: "입구 영역", sub: "유동이 완전 발달할 때까지",
    body: `
      <p class="lede">물은 탱크에서 거의 같은 속력으로 관에 들어옵니다. 벽에서는 물이 멈춰야 하므로(비미끄럼) 느려진 유체의 <b>경계층</b>이 벽에서 안쪽으로 자랍니다. <i>Q</i>를 같게 유지하려고 중심부는 빨라집니다.</p>
      <p>경계층이 가운데서 만나는 곳부터 속도 분포는 더 이상 변하지 않습니다. 이 흐름이 <b>완전 발달</b>한 것입니다. 여기까지 걸리는 거리인 <b>입구 길이</b>는 Re에 따라 달라집니다.</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>층류의 입구 길이는 지름의 백 배를 넘을 수 있습니다. 난류는 지름의 20에서 45배이고 Re에 따라 거의 늘지 않습니다. 그 뒤로 곧은 관에서는 속도 분포와 압력 기울기가 변하지 않습니다. 다음 페이지들이 다루는 경우입니다.</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "관 입구에서 발달하는 흐름",
  },
  {
    kicker: '6.4', title: "층류 관 유동", sub: "하겐–푸아죄유",
    body: `
      <p class="lede">완전 발달한 층류에서는 모든 층이 각자의 일정한 속력으로 미끄러집니다. 유체 원기둥에 작용하는 압력과 옆면의 전단력을 평형시키면 속도 분포는 포물선입니다.</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>중심의 속력은 평균 속력의 두 배입니다. 적분하면 유량인 <b>하겐–푸아죄유</b> 법칙이 나오고, 이어서 마찰 계수도 구해집니다.</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i>는 <i>D</i>⁴에 비례합니다. 관의 지름을 절반으로 줄이면 같은 압력 강하에서 흐르는 양은 16분의 1이 됩니다. 좁아진 동맥이 그토록 중요한 이유입니다.</p>
      <p>SAE 30 오일이 길이 ${P.L} m, 지름 ${f(P.D * 100, 0)} cm의 관을 ${P.V} m/s로 흐릅니다. Re = ${f(M.poiRe(), 1)}이므로 층류입니다. 그러면 <i>f</i> = 64/Re = ${f(M.poiF(), 3)}이고 Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa이며, 수두 손실로는 오일 ${f(M.poiHL(), 1)} m입니다.</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "관 속의 층류",
  },
  {
    kicker: '6.5', title: "난류 관 유동", sub: "다르시–바이스바흐 식",
    body: `
      <p class="lede">난류에서는 소용돌이가 빠른 유체를 벽 쪽으로, 느린 유체를 벽에서 멀리 나릅니다. 시간 평균한 속도 분포는 포물선보다 훨씬 평평하고, 벽의 얇은 층에서 급격히 떨어집니다. 잘 맞는 근사는 7분의 1 거듭제곱 법칙 <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>이며, 중심 속력은 겨우 ${f(M.uTurb(0), 2)} <i>V</i>입니다.</p>
      <p>벽에서의 급한 기울기는 큰 전단과 큰 손실을 뜻합니다. 유동 영역과 관계없이 곧은 관의 수두 손실은 <b>다르시 마찰 계수</b> <i>f</i>로 씁니다.</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>지름 ${f(T.D * 100, 0)} cm의 상용 강관(ε = ${f(T.eps * 1000, 3)} mm)에 물이 ${T.V} m/s로 흐릅니다. Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}이고 콜브룩 식(다음 페이지)에서 <i>f</i> = ${f(M.turbF(), 4)}입니다. ${T.L} m에 걸쳐</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>이며 압력 강하는 ${f(M.turbDp() / 1000, 1)} kPa입니다. 난류에서 <i>h<sub>L</sub></i>은 거의 <i>V</i>²에 비례해 커지고, 층류에서는 <i>V</i>에만 비례합니다.</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "관 속의 난류",
  },
  {
    kicker: '6.6', title: "무디 선도", sub: "Re와 거칠기로 구하는 마찰 계수",
    body: `
      <p class="lede">난류에서 <i>f</i>를 구하는 정확한 식은 없습니다. 실험에 대한 표준적인 근사는 콜브룩(1939)의 식입니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>양변에 <i>f</i>가 있으므로 반복 계산으로 풀거나 그 그래프인 <b>무디 선도</b>(1944)에서 읽습니다. 하알란드 식은 약 2% 이내에서 <i>f</i>를 바로 줍니다. 6.5의 강관에서는 ${f(M.turbF(), 4)} 대신 ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)}이 나옵니다.</p>
      <p>선도는 세 가지를 보여 줍니다. Re가 낮을 때는 층류선 <i>f</i> = 64/Re입니다. 난류에서는 벽의 돌기가 얇은 점성 층에 묻혀 있는 동안 모든 곡선이 Re에 따라 내려갑니다. Re가 높아지면 그 층이 돌기보다 얇아지고 <i>f</i>는 ε/<i>D</i>만으로 정해지는 상수로 평평해집니다. 이것이 <b>완전 조면</b> 유동입니다.</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "무디 선도",
  },
  {
    kicker: '6.7', title: "부차 손실", sub: "입구, 굽은 관, 밸브, 출구",
    body: `
      <p class="lede">모든 부속품은 흐름을 휘저어 에너지를 낭비하며, 이는 속도 수두에 <b>손실 계수</b> <i>K</i>를 곱한 값으로 씁니다.</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>출구에서는 속도 수두 전체가 손실됩니다. 제트의 운동 에너지가 탱크 속에서 휘저어져 사라집니다. 물이 ${N.V} m/s(<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m)로 길이 ${N.L} m, 지름 ${f(N.D * 100, 0)} cm의 강관(<i>f</i> = ${f(M.minorF(), 4)})을 지나면</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>부속품에서 ${f(M.minorMinor(), 2)} m, 곧 전체의 ${f(M.minorMinor() / M.minorTotal() * 100, 0)}%를 잃습니다. "부차" 손실은 긴 관에서만 부차적이며, 건물처럼 부속품이 가득한 짧은 배관에서는 지배적일 수 있습니다. 여기서 중력만으로 ${f(M.minorQ() * 1000, 1)} L/s를 흘리려면 위쪽 탱크의 수면이 아래쪽보다 ${f(M.minorTotal(), 2)} m 높아야 합니다.</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "두 탱크 사이의 관",
  },
];

export const PLATES = {
  glass: { text: "레이놀즈의 장치: 정지한 탱크에서 유리관으로 물이 흐르고, 속력은 하류의 밸브로 정한다.", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (물, 20 °C)", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "염료 줄기가 유동 영역을 보여 준다. 층류에서는 곧은 실, 천이에서는 흔들리는 줄기, 난류에서는 구름 모양이다.", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "압력 강하가 의존할 수 있는 모든 것: 관의 D, ℓ, ε, 흐름의 V, 유체의 ρ와 μ.", facts: () => [["변수(Δp 포함)", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T`], ["파이 군", `${M.piGroups()}`]] },
  taps: { text: "ℓ만큼 떨어진 두 피에조미터: 두 수위의 차이가 그 사이에서 잃은 수두이다.", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `실물 크기의 배, 1:${f(S.L / 2.4, 0)}으로 그림.`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "배의 그림과 맞추려고 1:2로 그린 모형. 같은 Fr, 같은 파도. 이 그림에서는 모형의 물도 √20배 빠르게 지나가므로, 모형을 촬영한 영상은 제대로 보이도록 √20배 느리게 해야 한다.", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["속력(Fr 일치)", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["같은 Re를 위한 속력", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "탱크에서 공급받는 관: 흐름은 평평한 속도 분포로 들어와 관을 따라 발달한다.", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "경계층의 가장자리(빨강): 그 안쪽은 벽의 저항으로 흐름이 느려진 곳이다. 둘은 입구 길이에서 만난다.", facts: () => [["층류 ℓ_e/D", "0.06 Re"], ["난류 ℓ_e/D", "4.4 Re^(1/6)"]] },
  profiles: { text: "관을 따른 속도 분포(개략도): 입구에서는 평평하고, 이후 벽 근처에서 느린 층이 자라나, 마지막에 포물선이 된다.", facts: () => [["입구에서", 'flat'], ["완전 발달", "u_max = 2V"]] },
  lpipe: { text: "지름 2 cm의 관 속 SAE 30 오일: 층류를 유지할 만큼 점성이 크다.", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["10 m에 걸친 Δp", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "포물선: 벽에서는 0, 중심에서는 평균의 두 배.", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "포물선 속도 분포가 나르는 평평한 염료 막: 중심은 앞서 나가고 가장자리는 제자리에 머문다.", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `오일 ${f(M.poiHL(), 1)} m`]] },
  tpipe: { text: "지름 10 cm의 상용 강관 속 2 m/s의 물: 확실한 난류.", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "시간 평균한 난류 속도 분포(파랑)는 평균 속력이 같은 층류 포물선(회색)보다 평평하다.", facts: () => [["u_max / V (1/7 법칙)", f(M.uTurb(0), 3)], ["u_max / V (층류)", '2']] },
  ghost: { text: "비교를 위한, 평균 속력이 같은 층류 포물선.", facts: () => [["u_max / V", '2']] },
  tdye: { text: "난류 속의 염료 막: 거의 평평하게 실려 가지만, 관 전체로 섞어 대는 소용돌이에 가장자리가 갈가리 찢긴다.", facts: () => [["100 m에 걸친 h_L", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "매끄러운 관과 ε/D가 0.0001에서 0.05인 관에 대한 f와 Re의 관계(로그 눈금), 콜브룩 식 기준. 왼쪽은 층류선.", facts: () => [["매끄러운 관, Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, 완전 조면", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "ε/D = 0.001인 관: 처음에는 층류, 이후 난류가 되어 흐름이 완전 조면이 될 때까지 f가 내려간다.", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "두 수면의 높이 차이가 둘 사이에서 잃은 전수두이다.", facts: () => [["Δz", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "날카로운 입구(K = 0.5), 굽은 관 두 개(각 0.3), 열린 게이트 밸브(0.15), 출구(1.0).", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["부차 손실", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL은 부속품마다 계단식으로 내려가고, 관을 따라서는 마찰 때문에 기울어 내려간다(0.6 축척으로 그림).", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
