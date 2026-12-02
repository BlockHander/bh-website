// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "1장", title: "유체의 성질", sub: "유체를 유체이게 하는 것",
    body: `
      <p class="lede">젤 덩어리의 윗면을 옆으로 밀면 어느 각도까지 기울다가 멈춥니다. 물의 층을 같은 방향으로 밀면 멈추지 않습니다. 미는 동안 계속 변형됩니다. 이것이 정의입니다. <b>유체</b>는 아무리 작더라도 전단 응력을 받으면 연속적으로 변형되는 물질입니다.</p>
      <p>액체와 기체는 모두 유체입니다. 액체는 부피를 유지하고 자유 표면을 만들며, 기체는 팽창해 용기를 가득 채웁니다. 둘 다 가만히 있는 채로는 전단에 저항하지 못하므로, 정지한 유체 안에는 전단 응력이 전혀 없고 압력만 있습니다.</p>
      <p>유체역학은 유체를 <b>연속체</b>로 다룹니다. 유체가 분자로 이루어져 있더라도, 밀도, 압력, 속도가 모든 점에서 정의되는 매끄러운 장으로 봅니다. 공기 1 세제곱마이크로미터에는 분자가 약 2.5 × 10<sup>7</sup>개 있으므로, 엔지니어가 관심 갖는 어떤 규모에서도 평균은 안정적입니다.</p>
      <p>이 장은 유체의 자료표입니다. 얼마나 무거운지(밀도), 얼마나 전단하기 어려운지(점성), 얼마나 압축하기 어려운지(체적 탄성 계수), 표면이 어떻게 당기는지(표면 장력), 언제 끓는지(증기압)를 다룹니다.</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "고체와 유체에 같은 전단 주기",
  },
  {
    kicker: '1.1', title: "밀도와 비중량", sub: "부피당 질량과 무게",
    body: `
      <p class="lede">유체의 <b>밀도</b>는 부피당 질량 ρ = <i>m</i>/<i>V</i>입니다. <b>비중량</b>은 부피당 무게이고, <b>비중</b>은 4 °C 물의 밀도와 비교한 밀도입니다.</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>수은 한 리터의 질량은 ${f(M.fluid('mercury').mass, 2)} kg이고, 공기 한 리터는 ${f(M.fluid('air').mass * 1000, 2)} g입니다. 액체는 압력에 따라 밀도가 거의 변하지 않으므로, 대부분의 액체 문제에서 ρ는 상수입니다. 기체의 밀도는 이상 기체 법칙 ρ = <i>p</i>/(<i>RT</i>)을 따르며, 공기의 <i>R</i> = ${M.R_AIR} J/(kg·K)입니다.</p>
      <p>비중량은 정수역학이 쓰는 값입니다. 유체 기둥 아래의 압력은 깊이 1 m마다 γ씩 커집니다.</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "여섯 가지 유체 각 한 리터",
  },
  {
    kicker: '1.2', title: "점성", sub: "전단에 대한 저항",
    body: `
      <p class="lede">오일이 고정된 판과 <i>U</i> = ${f(C.U, 1)} m/s로 끌리는 판 사이의 ${f(C.h * 1000, 0)} mm 틈을 채우고 있습니다. 각 판에 닿은 오일은 판과 함께 움직이고(<b>비미끄럼 조건</b>), 그 사이에서는 속력이 직선으로 커집니다. <i>u</i> = <i>Uy</i>/<i>h</i>입니다.</p>
      <p>필요한 힘은 오일이 전단되는 비율 <i>du</i>/<i>dy</i>에 비례합니다. 그 비례 상수가 <b>동점성 계수</b> μ(Pa·s)입니다.</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>20 °C의 SAE 30 오일에서 μ = ${f(C.mu, 2)} Pa·s이므로 τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa입니다. 넓이 ${f(C.A, 1)} m²의 판에서는 힘이 ${f(M.couetteF(), 1)} N이고, ${f(C.U, 1)} m/s로 끌면 오일 속에서 ${f(M.couettePower(), 0)} W가 열로 바뀝니다.</p>
      <p>틈을 가로질러 곧게 그은 빨간 염료선은 기울어지고, 계속 기웁니다. 오일의 각도는 매초 <i>U</i>/<i>h</i>씩 커집니다. 점성은 변형의 양이 아니라 변형의 속도에 대한 응력을 정합니다.</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "두 판 사이에서 전단되는 오일",
  },
  {
    kicker: '1.3', title: "점성과 온도", sub: "액체는 묽어지고 기체는 되직해진다",
    body: `
      <p class="lede">물을 0에서 100 °C까지 데우면 점성은 ${f(M.muWater(0) / M.muWater(100), 1)}분의 1로 줄어듭니다. 공기를 같게 데우면 점성은 ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}% 커집니다. 둘의 원인은 다릅니다.</p>
      <p>액체에서는 분자가 촘촘히 붙어 있고 분자 사이의 응집력이 미끄러짐에 저항하는데, 열이 이를 느슨하게 합니다. 기체에서는 분자가 한 층에서 다음 층으로 운동량을 나르면서 저항이 생기는데, 열이 분자를 더 빨리 움직이게 해 더 많이 나르게 합니다.</p>
      ${rows(["T (°C)", "물의 μ (Pa·s)", "공기의 μ (Pa·s)", "물의 ν (m²/s)", "공기의 ν (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>μ/ρ는 너무 자주 나와서 이름이 따로 있으며, <b>동점도</b> ν(m²/s)라고 합니다. 공기의 μ는 물의 약 55분의 1이지만 밀도는 약 830분의 1이므로, 공기의 ν는 약 15배 <i>더 큽니다</i>.</p>
      <p class="hintline">물은 보겔 식, 공기는 서덜랜드 법칙으로 구했으며, 둘 다 표 값과 약 2% 이내로 맞습니다.</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "온도에 따른 μ, 20 °C 값을 기준으로 환산",
  },
  {
    kicker: '1.4', title: "뉴턴 유체와 비뉴턴 유체", sub: "점성이 상수가 아닐 때",
    body: `
      <p class="lede"><b>뉴턴 유체</b>는 점성이 하나뿐입니다. 전단 속도를 두 배로 하면 응력도 두 배가 됩니다. 물, 공기, 휘발유, 기름은 뉴턴 유체이며, 이 책의 모든 결과는 이를 가정합니다.</p>
      <p>일상의 많은 유체는 그렇지 않습니다. τ를 <i>du</i>/<i>dy</i>로 나눈 <b>겉보기 점성</b>(원점에서 빨간 선까지의 기울기)이 속도에 따라 달라집니다.</p>
      <ul>
        <li><b>전단 묽어짐</b>: 빨리 전단할수록 묽어집니다. 페인트, 케첩, 혈액.</li>
        <li><b>전단 되직해짐</b>: 빨리 전단할수록 되직해집니다. 물에 푼 옥수수 전분.</li>
        <li><b>빙햄 소성 유체</b>: 응력이 항복 응력 τ<sub>y</sub>를 넘기 전에는 전혀 흐르지 않고, 넘으면 뉴턴 유체처럼 흐릅니다. 치약, 마요네즈.</li>
      </ul>
      <p>앞의 두 가지에 흔히 쓰는 모형은 거듭제곱 법칙 τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>입니다. <i>n</i> &lt; 1이면 묽어지고, <i>n</i> &gt; 1이면 되직해지며, <i>n</i> = 1이면 μ = <i>K</i>인 뉴턴 유체입니다.</p>
      <p class="hintline">네 곡선은 가상의 것이며 상수는 딱 떨어지는 값을 썼습니다.</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "전단 속도에 따른 전단 응력",
  },
  {
    kicker: '1.5', title: "압축성", sub: "얼마나 압축하기 어려운가",
    body: `
      <p class="lede">유체 기둥을 추가 압력 <i>dp</i>로 누르면 부피가 <i>dV</i>만큼 줄어듭니다. <b>체적 탄성 계수</b>는 부피의 변화율당 필요한 압력입니다.</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>물의 값은 ${f(M.EV_WATER / 1e9, 1)} GPa입니다. 기압 하나(${f(M.BULK.dp / 1000, 1)} kPa)를 더하면 백만분율로 ${f(M.waterStrain() * 1e6, 0)}만큼 줄어듭니다. 같은 힘으로 공기를 누르면(온도 일정) 부피가 절반이 됩니다. 온도가 일정한 이상 기체에서는 <i>E<sub>v</sub></i> = <i>p</i>이기 때문입니다.</p>
      <p>그래서 액체는 <b>비압축성</b>으로 다룹니다. 기체도 소리에 비해 느리게 움직이는 한 그렇게 볼 수 있습니다. 마하 수가 약 0.3보다 작으면 밀도 변화는 약 5%보다 작습니다.</p>
      <p>체적 탄성 계수는 음속도 정합니다, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}. 물에서는 ${f(M.cWater(), 0)} m/s입니다. 이상 기체에서는 ${tex.inline(String.raw`c = \sqrt{kRT}`)}이고, 20 °C의 공기에서 ${f(M.cAir(20), 0)} m/s입니다(<i>k</i> = ${M.K_AIR}).</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "물과 공기를 같은 힘으로 누르기",
  },
  {
    kicker: '1.6', title: "표면 장력", sub: "액체 표면을 따라 당기는 힘",
    body: `
      <p class="lede">액체 표면의 분자는 한쪽에만 이웃이 있으므로 표면은 팽팽한 막처럼 행동합니다. 표면을 따라 가장자리 길이당 당기는 힘이 <b>표면 장력</b> σ(N/m)이며, 20 °C에서 공기와 맞닿은 물은 ${M.SIGMA_W} N/m입니다.</p>
      <p>표면 장력은 물방울 안의 압력을 Δ<i>p</i> = 2σ/<i>R</i>만큼 높이고(1 mm 빗방울에서 ${f(M.dropDp(0.001), 0)} Pa), 가는 유리관 속의 물을 끌어올립니다. 가장자리를 따라 당기는 표면의 힘 2π<i>R</i>σ cos θ를 올라간 물기둥의 무게 γπ<i>R</i>²<i>h</i>와 평형시키면</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["관의 반지름", "0.5 mm", "1 mm", "2 mm"], [["물이 올라간다", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>반지름이 절반이면 올라가는 높이는 두 배입니다. 물은 깨끗한 유리를 적십니다(접촉각 θ ≈ 0°). 수은은 그렇지 않으므로(θ ≈ ${M.THETA_HG}°) cos θ가 음수이고, 1 mm 관에서 수은은 ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>내려</i> 갑니다.</p>
      <p class="hintline">축척은 맞지 않습니다. 반지름은 60배, 높이는 40배로 그렸습니다.</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "세 관에서의 모세관 상승",
  },
  {
    kicker: '1.7', title: "증기압", sub: "끓음과 캐비테이션",
    body: `
      <p class="lede">분자는 액체 표면에서 빠져나가고, 위의 증기가 빠져나가는 만큼 세게 되밀 때까지 계속됩니다. 이 압력이 <b>증기압</b> <i>p<sub>v</sub></i>이며 온도에 따라 가파르게 올라갑니다. 물은 20 °C에서 ${f(M.pVap(20) / 1000, 2)} kPa, 60 °C에서 ${f(M.pVap(60) / 1000, 1)} kPa, 100 °C에서 ${f(M.pVap(100) / 1000, 1)} kPa입니다.</p>
      <p>액체는 누르는 압력이 증기압까지 내려가면 <b>끓습니다</b>. 해수면에서는 100 °C입니다. 약 1600 m에서는 기압이 약 ${f(M.DENVER / 1000, 0)} kPa이므로 물이 ${f(M.boilAt(M.DENVER), 0)} °C에서 끓습니다.</p>
      <p>끓는 데는 열이 아니라 낮은 압력이 필요합니다. 빠른 흐름에서는 압력이 <i>p<sub>v</sub></i> 아래로 내려갈 수 있고(4장이 그 이유를 보여 줍니다), 찬물에서도 증기 기포가 생겼다가 압력이 회복되는 곳에서 격렬하게 붕괴합니다. 이것이 <b>캐비테이션</b>입니다. 배의 프로펠러와 펌프의 임펠러를 움푹 패게 하며, 액체 흐름에서 압력이 얼마나 낮아질 수 있는지의 한계를 정합니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa), 로그 눈금", label: "온도에 따른 물의 증기압을 로그 눈금으로 그린 그래프: 거의 직선", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">물에 대한 앤트완 식으로 구했으며, 1에서 100 °C 사이에서 증기표와 약 0.5% 이내로 맞습니다.</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "온도에 따른 물의 증기압",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "두 판에 붙은 부드러운 젤 블록. 전단 응력 τ가 이를 γ = τ/G의 각도로 기울이고(G는 전단 탄성 계수), 그 각도에서 멈춘다. 힘을 없애면 되돌아간다.", facts: () => [["전단 응력 τ", `${M.SHEAR.tau} Pa`], ["전단 탄성 계수 G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, 유지됨`]] },
  fluid: { text: "같은 응력을 받는 유체층. 판은 계속 움직이고 염료선은 계속 기운다. 유체는 일정한 양이 아니라 일정한 속도로 변형된다. 힘을 없애면 염료는 도달한 자리에 그대로 남는다.", facts: s => { const t = M.shearTime(ph('shear', s)); return [["전단된 시간", `${f(t, 1)} s`], ["위쪽이 움직인 거리", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, 커지는 중`]]; } },
  cubes: { text: "각 정육면체는 한 변이 10 cm인 1 L짜리다. kg 단위의 질량은 kg/m³ 단위의 밀도를 1000으로 나눈 값이고, 무게는 γ × 0.001 m³이다.", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "판. 각 판은 오일을 끌고, 오일도 τ = μU/h로 판을 되끈다. 위 판을 당기는 힘 F가 이 저항과 평형을 이루므로 판은 일정한 속력으로 움직인다.", facts: () => [['U', `${f(C.U, 1)} m/s`], ["틈 h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "오일. 어느 판에서도 미끄러짐이 없으므로 속력은 아래의 0에서 위의 U까지 직선으로 변한다. 모든 층이 같은 속도 du/dy = U/h로 전단된다.", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C)", `${C.mu} Pa·s`], ["틈 가운데에서의 u", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "물의 점성은 실온 근처에서 1도마다 약 2%씩 줄고, 어는점에서 끓는점까지는 여섯 배 줄어든다.", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "공기의 점성은 온도와 함께 커지며, 고온에서는 절대 온도의 제곱근에 거의 비례한다(서덜랜드 법칙).", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "뉴턴 유체: 원점을 지나는 직선. 기울기가 점성이며, 어떤 전단 속도에서도 같다.", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "비뉴턴 곡선. 원점에서 전단 묽어짐 지점까지 그은 빨간 선의 기울기가 겉보기 점성이며, 속도가 커질수록 작아지는 것을 볼 수 있다.", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["묽어짐: τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["되직해짐: τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["빙햄 항복 응력 τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "물 1 m. 추가 압력은 ΔV/V = Δp/E_v만큼 줄이며, 이는 밀리미터의 수백분의 몇에 불과해 눈에 보이지 않는다.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["추가 압력", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["줄어든 길이", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "1 atm의 공기 1 m. 온도가 일정하면 pV가 일정하므로, 압력을 두 배로 하면 부피는 절반이 된다.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["추가 압력", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "물속의 깨끗한 유리관 세 개. 표면은 가장자리를 따라 2πRσ로 끌어올리고, 물기둥은 무게 γπR²h가 이 힘과 같아지는 곳에서 멈추므로 h ∝ 1/R이다.", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `1 mm 유리관 속의 수은. 접촉각이 약 ${M.THETA_HG}°이므로 표면이 아래로 끌어당겨, 수은 기둥은 바깥 수면보다 낮다.`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "곡선은 물과 수증기가 공존하는 곳이다. 그 아래쪽(더 높은 압력)에서는 물이 액체로 남고, 압력을 곡선까지 낮추면 끓는다.", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["84 kPa에서 끓음", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
