// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "3장", title: "기계적 성질", sub: "응력, 변형률, 인장 시험",
    body: `
      <p class="lede">재료는 얼마나 뻣뻣하고, 영구히 휘기까지 얼마의 하중을 견디고, 부러지기까지 얼마를 견디며, 그 과정에서 얼마나 늘어날까요? 한 가지 시험이 네 가지에 모두 답합니다.</p>
      <p><b>인장 시험</b>에서는 둥근 봉의 양 끝을 잡고 일정한 속도로 잡아당기며, 기계가 힘과 늘어난 길이를 기록합니다. 그림이 시험 하나를 실행합니다. 봉이 고르게 늘어나다가 한 곳에서 가늘어지는 <b>목</b>이 생기고, 거기서 부러집니다. 그 옆에는 기록이 <b>응력–변형률 곡선</b>(빨간색)으로 그려집니다.</p>
      <p>이 단원에서는 응력과 변형률을 정의한 다음 곡선을 읽습니다. 탄성 직선과 그 계수, 푸아송 비의 옆으로 줄어드는 정도, 항복 강도와 인장 강도, 연성, 탄성 에너지 계수와 인성, 진응력, 경도, 그리고 마지막으로 설계자가 흩어진 시험 결과를 안전한 사용 응력으로 바꾸는 방법을 다룹니다.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "인장 시험",
  },
  {
    kicker: '3.1', title: "응력과 변형률", sub: "단위 면적당 하중, 단위 길이당 늘어남",
    body: `
      <p class="lede">같은 하중이면 굵은 봉이 가는 봉보다 더 많이 견디고, 긴 봉이 짧은 봉보다 더 많이 늘어납니다. 크기의 영향을 나누어 없애면 재료 자체의 성질이 나옵니다.</p>
      <p><b>공칭 응력</b>은 힘을 처음 단면적으로 나눈 것이고, <b>공칭 변형률</b>은 길이의 변화를 처음 길이로 나눈 것입니다.</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>응력의 단위는 파스칼이며, 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>입니다. 변형률은 단위가 없으며, 퍼센트로 나타내는 경우가 많습니다.</p>
      <p>그림은 정육면체에 하중을 거는 세 가지 방법을 보여 줍니다. <b>인장</b>은 늘어나게 하고, <b>압축</b>은 같은 방식으로 힘의 방향만 반대이며 응력이 음수입니다. <b>전단</b>(빨간색)에서는 힘이 면과 나란하게 작용합니다. <b>전단 응력</b>은 힘이 작용하는 면에 대해 τ = <i>F</i>/<i>A</i><sub>0</sub>이고, <b>전단 변형률</b>은 γ = tan θ, 즉 정육면체가 기울어진 각의 탄젠트입니다. 축을 비트는 것(<b>비틀림</b>)도 전단입니다.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "인장, 압축, 전단",
  },
  {
    kicker: '3.2', title: "탄성 변형", sub: "훅의 법칙과 탄성 계수",
    body: `
      <p class="lede">작은 변형률에서 대부분의 금속은 <b>훅의 법칙</b>을 따릅니다. 응력이 변형률에 비례하고, 하중을 제거하면 봉이 완전히 원래대로 돌아옵니다.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i>는 <b>탄성 계수</b>, 즉 영률로, 탄성 직선의 기울기이며 재료의 뻣뻣함을 나타냅니다. 이는 결합에서 나옵니다. <i>r</i><sub>0</sub>에서 힘–거리 곡선이 가파를수록(1장) <i>E</i>가 큽니다.</p>
      <table class="data"><tr><th>금속</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>그림은 강철, 구리, 알루미늄 봉에 똑같이 ${M.ELAST.sigma} MPa을 걸어 줍니다. 탄성 계수가 강철의 3분의 1인 알루미늄은 세 배 늘어납니다.</p>
      <p><b>예제.</b> 길이 ${E1.L0} mm의 구리 봉을 탄성 범위 안에서 ${E1.sigma} MPa까지 잡아당깁니다. 늘어난 길이는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "하나의 응력 아래 세 가지 계수",
  },
  {
    kicker: '3.3', title: "푸아송 비", sub: "길게 당기면 가늘어집니다",
    body: `
      <p class="lede">봉을 잡아당기면 가늘어집니다. 길이 방향 변형률에 대한 옆 방향 변형률의 비를 <b>푸아송 비</b>라고 합니다.</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>마이너스 부호는 ν를 양수로 만듭니다. 인장에서 ε<sub><i>x</i></sub>는 음수이기 때문입니다. 대부분의 금속에서 ν는 약 0.25에서 0.35 사이입니다. 등방성 재료에서 전단 탄성 계수는 <i>E</i>와 ν로부터 구합니다.</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>예제.</b> 지름 ${E2.d0} mm의 황동 원기둥을 축 방향으로 잡아당겨 지름이 ${f(-E2.dd * 1000, 1)} µm 줄어들었습니다. 황동: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. 힘은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>그림은 변형률을 실제의 200배로 그렸으며, 실제 크기에서는 변화가 보이지 않습니다.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "길어지고 가늘어지는 모습",
  },
  {
    kicker: '3.4', title: "소성 변형", sub: "항복 강도와 인장 강도",
    body: `
      <p class="lede">어느 지점을 넘으면 봉은 더 이상 원래대로 돌아오지 않습니다. 이 영구적인 <b>소성</b> 변형은 원자가 새로운 이웃으로 미끄러지는 것이며, 전위가 이를 전달합니다(2장).</p>
      <p>대부분의 금속에서 탄성에서 소성으로의 변화는 점진적이므로, <b>항복 강도</b> σ<sub><i>y</i></sub>는 관례로 정의합니다. ε = 0.002(<b>0.2% 오프셋</b>, 변형률의 처음 1%를 확대한 오른쪽 작은 그림의 파란색)에서 시작하는 기울기 <i>E</i>의 직선을 그리고, 그것이 곡선과 만나는 곳을 읽습니다. 이 가상의 강철에서는 σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa입니다.</p>
      <p>소성 변형률이 커지면 금속은 더 강해지고(<b>변형 경화</b>, 4장), 응력은 최댓값인 <b>인장 강도</b>까지 계속 올라갑니다. 여기서는 ε = ${f(M.EU)}에서 TS = ${f(M.SU, 0)} MPa입니다. 그 지점에서 봉에 목이 생기기 시작합니다. 이후의 늘어남은 모두 목에 집중되고, 목이 견딜 수 있는 하중은 줄어들며, ε = ${f(S.ef)}에서 부러집니다.</p>
      <p>설계에는 항복 강도를 씁니다. 항복한 부품은 이미 제 역할을 못 하게 된 것입니다. 인장 강도는 구조물이 무너지기 시작하기 전까지 견딜 수 있는 최대치입니다.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "응력–변형률 곡선 읽기",
  },
  {
    kicker: '3.5', title: "연성, 탄성 에너지 계수, 인성", sub: "얼마나 멀리, 그리고 얼마나 많은 에너지",
    body: `
      <p class="lede"><b>연성</b>은 재료가 부러지기 전에 얼마나 많은 소성 변형을 견디는가입니다. 두 가지 방법으로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>이 강철에서 %EL = ${f(M.PCT_EL, 0)}%(파단 시 소성 변형률)입니다. 지름 ${M.RA.d0} mm인 시편이 목 지름 ${f(M.RA.df, 1)} mm로 부러지면 %RA = ${f(M.PCT_RA, 0)}%입니다. 연신율이 약 5% 미만인 재료를 <b>취성</b>이라고 합니다.</p>
      <p><b>탄성 에너지 계수</b>(작은 그림의 빨간색)는 재료가 탄성적으로 흡수했다가 하중을 제거하면 돌려주는 에너지로, 탄성 구간 아래의 넓이입니다.</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>인성</b>(파란색)은 파단까지 필요한 에너지로, 곡선 아래 전체 넓이입니다. 이 강철은 ${f(M.TOUGH, 0)} MJ/m<sup>3</sup>입니다. 그 옆의 가상의 세라믹은 강도는 거의 비슷하지만 곡선 아래 넓이가 거의 없이 부러집니다. ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>입니다. 질긴 재료에는 강도와 연성이 모두 필요합니다.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "넓이로 나타낸 탄성 에너지 계수와 인성",
  },
  {
    kicker: '3.6', title: "진응력과 진변형률", sub: "실제로 존재하는 단면적에 걸리는 하중",
    body: `
      <p class="lede">공칭 응력은 처음 단면적으로 나눈 값입니다. 목이 생긴 뒤에는 실제 단면적이 훨씬 작아지므로, 곡선이 내려간다고 해서 금속이 약해지는 것은 아닙니다. 점점 더 적은 금속이 하중을 지탱하는 것입니다.</p>
      <p><b>진응력</b>은 순간 단면적 <i>A<sub>i</sub></i>를 쓰고, <b>진변형률</b>은 각각의 작은 늘어남을 그때의 길이로 나누어 더합니다. 목이 생기기 전에는 부피가 보존되므로 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>진응력 곡선(빨간색)은 파단까지 계속 올라갑니다. 목이 생기기 전까지의 소성 구간은 흔히 <b>홀로몬 식</b>으로 맞춥니다.</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>여기서 <i>n</i>은 <b>변형 경화 지수</b>입니다. 이 강철은 <i>K</i> = ${S.K} MPa, <i>n</i> = ${S.n}입니다. 목은 ε<sub><i>T</i></sub> = <i>n</i>인 곳에서 시작됩니다. 인장 강도에서 진응력은 ${f(M.SUT, 0)} MPa이고, 공칭 응력은 ${f(M.SU, 0)} MPa입니다.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "진응력과 공칭 응력",
  },
  {
    kicker: '3.7', title: "경도", sub: "작은 자국에 대한 저항",
    body: `
      <p class="lede"><b>경도</b>는 국부적인 소성 변형에 대한 저항을 나타냅니다. 단단한 압자를 정해진 하중으로 표면에 눌러서 자국의 크기나 깊이를 측정하며, 자국이 작을수록 재료가 단단합니다. 이 시험은 빠르고 값싸며 거의 파괴하지 않습니다.</p>
      <p><b>브리넬</b> 시험에서는 지름 ${H.D} mm의 강구를 누르며, 강철에는 보통 ${H.P} kg의 하중을 쓰고, 자국의 지름 <i>d</i>를 측정합니다.</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p><i>P</i>는 킬로그램, <i>D</i>와 <i>d</i>는 밀리미터 단위입니다. 자국이 ${f(H.d, 1)} mm이면 HB = ${f(M.HB_VAL, 0)}입니다.</p>
      <p><b>로크웰</b> 시험은 예비 하중과 주 하중에 따른 깊이를 여러 척도(HRB, HRC)로 읽습니다. <b>비커스</b>와 <b>누프</b> 미소 경도 시험은 다이아몬드 피라미드와 작은 하중을 써서 얇은 층이나 결정립 하나를 측정합니다.</p>
      <p>경도는 강도와 함께 움직입니다. 대부분의 강철에서 TS (MPa) ≈ ${M.TS_HB} × HB이므로, 이 강철의 인장 강도는 약 ${f(M.TS_HB * M.HB_VAL, 0)} MPa일 것입니다.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "브리넬 경도 시험",
  },
  {
    kicker: '3.8', title: "변동과 설계", sub: "흩어진 시험 결과에서 안전한 사용 응력까지",
    body: `
      <p class="lede">같은 강철을 스무 번 인장 시험해도 값 하나가 나오지 않습니다. 시편마다 미세하게 다르고, 시험 장치도 그렇습니다. 그림은 가상의 결과 스무 개를 그립니다. 평균 ${f(M.TEST_MEAN, 0)} MPa, 표준편차 ${f(M.TEST_SD, 0)} MPa입니다.</p>
      <p>설계는 이런 흩어짐, 예상보다 큰 하중, 그리고 파괴의 결과를 감안해야 합니다. 이를 위해 <b>안전율</b> <i>N</i>으로 항복 강도를 나누어 <b>사용 응력</b>을 구합니다.</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i>은 보통 1.2에서 4 사이입니다. 하중과 재료가 잘 알려져 있고 무게가 중요하면 작게, 파괴가 큰 비용이나 위험을 가져오면 크게 잡습니다.</p>
      <p><b>예제.</b> σ<sub><i>y</i></sub> = ${D.sy} MPa인 강철 봉이 <i>N</i> = ${D.N}로 ${(D.F / 1000).toFixed(0)} kN의 인장 하중을 견뎌야 합니다. 최소 지름은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "시험값의 흩어짐과 사용 응력",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "둥근 인장 시편: 그립에 물린 두꺼운 양 끝 사이의 가는 표점 구간. 늘어나도 부피는 그대로이므로 가늘어집니다.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "아직"]]; } },
  pull: { text: "두 그립을 일정한 속도로 잡아당기는 힘.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "시험의 기록: 봉이 늘어나는 동안 그려지는, 공칭 변형률에 대한 공칭 응력.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["파괴 변형률", f(S.ef)]] },
  tension: { text: "인장: 축을 따라 당기는 힘. 정육면체는 길어지고, 부피를 유지하므로 가늘어집니다.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "압축: 축을 따라 미는 힘. 응력과 변형률이 음수입니다.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "전단: 윗면과 아랫면을 따라 크기가 같고 방향이 반대인 힘. 정육면체가 각 θ만큼 기웁니다.", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${M.ELAST.sigma} MPa에서의 ${n[0].toUpperCase() + n.slice(1)}. 변형률은 응력을 탄성 계수로 나눈 값입니다.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["1 m의 늘어남", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "예제의 황동 원기둥. 흐린 모양이 원래의 형태입니다.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "당기는 방향의 길이 방향 변형률.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "옆 방향 변형률: 지름은 축 방향 변형률의 ν배만큼 줄어듭니다.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "가상의 풀림 처리한 저탄소강의 공칭 응력–변형률 곡선: 탄성, 변형 경화를 동반한 소성, 그리고 목이 생겨 파단에 이름.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "변형률의 처음 1%에서의 0.2% 오프셋 작도: ε = 0.002에서 시작하는 기울기 E의 직선이 곡선과 만나는 곳이 항복 강도입니다.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["ε에서", f(M.EY, 4)]] },
  uts: { text: "인장 강도: 가장 높은 공칭 응력. 목은 여기서 시작됩니다.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["ε에서", f(M.EU, 3)]] },
  fracture: { text: "봉이 목에서 부러집니다.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "인성: 파단까지 단위 부피당 흡수한 에너지, 곡선 아래 전체 넓이.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "탄성 에너지 계수: 단위 부피당 탄성적으로 저장되었다가 하중을 제거하면 되돌려 받는 에너지.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "가상의 취성 세라믹: 강하고 뻣뻣하며 파단까지 탄성을 유지합니다.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "공칭 응력 F/A₀: 목이 더 작은 면적으로 하중을 지탱하므로 인장 강도 뒤에 내려갑니다.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "진변형률에 대한 진응력 F/Aᵢ: 끝까지 올라갑니다. 목 이후는 홀로몬 법칙을 이어서 그렸습니다.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["목이 생길 때의 σ_T", `${r0(M.SUT)} MPa`]] },
  block: { text: "시험편: 자국을 측정할 수 있도록 표면이 평평하고 매끄러워야 합니다.", facts: () => [] },
  indenter: { text: "경화강 또는 텅스텐 카바이드 강구를 정해진 시간 동안 일정한 하중으로 눌러 줍니다.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "남은 자국을 현미경으로 가로질러 측정합니다.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "같은 강철의 항복 강도 시험 스무 개(가상의 결과)를 10 MPa 구간별로 쌓았습니다.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["표준편차", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "설계에 쓰는 항복 강도.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "치수를 정하는 봉.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "사용 응력: 항복 강도를 안전율로 나눈 값.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
