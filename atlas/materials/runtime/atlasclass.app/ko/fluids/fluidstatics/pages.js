// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "2장", title: "압력과 유체 정역학", sub: "모든 방향으로 같은 힘",
    body: `
      <p class="lede">정지한 유체는 전단 응력을 버틸 수 없으므로(1장), 유체의 한 부분이 다른 부분에 줄 수 있는 힘은 둘 사이의 면을 곧장 누르는 힘뿐입니다. 이것이 <b>압력</b>이며, 단위 면적당 힘이고 단위는 파스칼입니다(1 Pa = 1 N/m²).</p>
      <p>정지한 물에서 아주 작은 쐐기를 잘라 냅니다. 세 면에는 압력 <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i>, <i>p<sub>s</sub></i>가 작용합니다. 무게는 부피 δ<i>x</i> δ<i>z</i>에 비례하고 압력에 의한 힘은 면적 δ<i>x</i>와 δ<i>z</i>에 비례하므로, 쐐기가 한 점으로 줄어들면 무게는 사라지고 힘의 평형에서</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>이 비스듬한 면의 어떤 각도 θ에서도 성립합니다. <b>한 점의 압력은 모든 방향에서 같습니다</b>(파스칼의 법칙). 압력은 스칼라, 곧 각 점에서 하나의 수이며, 이 장은 정지한 유체의 모든 곳에서 그 값을 구합니다.</p>
      <p class="hintline">모든 화살표의 길이가 같습니다. 각도와 관계없이 모든 면에서 압력이 같기 때문입니다.</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "정지한 물의 쐐기",
  },
  {
    kicker: '2.1', title: "압력은 깊이에 따라 커진다", sub: "유체 정역학의 기본 방정식",
    body: `
      <p class="lede">한 변이 ${f(M.ELEM.d * 100, 0)} cm인 작은 물 정육면체가 가라앉는 것을 따라가 봅시다. 정육면체는 평형을 이루므로 아래 면을 위로 미는 힘은 위 면을 아래로 누르는 힘보다 정확히 자기 무게만큼 커야 합니다.</p>
      <p>두께 <i>dz</i>, 면적 <i>A</i>인 얇은 판에 대해 <i>z</i>를 위쪽으로 하여 쓰면 <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0이므로</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>압력은 위로 갈수록 비중량과 같은 비율로 줄어듭니다. 옆으로는 전혀 변하지 않습니다. 정지한 유체에 작용하는 수평 방향의 힘은 서로 말고는 평형을 이룰 상대가 없기 때문입니다. 그래서 <b>이어진 같은 유체 속에서 같은 깊이에 있는 점들은 압력이 같습니다</b>.</p>
      ${rows(['depth', "위 면을 누르는 힘", "아래 면을 미는 힘", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>두 힘은 모두 커지지만, 모든 깊이에서 그 차이는 정육면체의 무게 ${f(M.elemForces(1).W, 2)} N입니다.</p>
      <p class="hintline">게이지압, 20 °C의 물(γ = ${big(M.GAMMA_W)} N/m³).</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "내려가는 물 정육면체",
  },
  {
    kicker: '2.2', title: "정수압", sub: "깊이만 중요하다",
    body: `
      <p class="lede">액체에서 γ는 상수이므로, 압력이 <i>p</i><sub>0</sub>인 자유 표면에서 깊이 <i>h</i>까지 <i>dp</i>/<i>dz</i> = −γ를 적분하면</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>용기에 관한 것은 전혀 나타나지 않습니다. 세 용기에 담긴 물의 양은 크게 다르지만 하나의 통로로 이어져 있으므로 물은 같은 높이에 서고, 각 용기의 바닥에서 ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m 아래의 압력도 ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} 게이지로 같습니다. 이것이 사람들을 놀라게 해서 <b>정수압의 역설</b>이라고 불렸습니다.</p>
      <p>물의 어림값은 깊이 1 m마다 약 ${f(M.GAMMA_W / 1000, 1)} kPa이며, ${f(M.P_ATM / M.GAMMA_W, 1)} m마다 1기압씩 늘어납니다.</p>
      <p>같은 원리로 <b>유압 잭</b>이 작동합니다. 작은 피스톤을 누르면 이어진 유체 전체의 압력이 올라가고, 면적이 100배인 피스톤은 100배의 힘을 받습니다.</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "용기 세 개, 높이는 하나",
  },
  {
    kicker: '2.3', title: "절대압, 게이지압, 진공", sub: "압력을 재는 기준 0",
    body: `
      <p class="lede"><b>절대압</b>은 완전한 진공에서부터 잰 압력입니다. 대부분의 압력계는 대신 주변 대기와의 차이를 읽으며, 이것이 <b>게이지압</b>입니다. 대기압보다 낮을 때 그 부족분을 흔히 <b>진공</b>이라고 합니다.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>표준 대기 ${big(M.P_ATM)} Pa에서</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (진공 ${kPa(-M.gauge(M.PT_B))})`]])}
      <p>"32 psi"의 타이어는 게이지압 32 psi이며 절대압으로는 약 47 psi입니다. 절대압은 음수가 될 수 없지만 게이지압은 음수가 될 수 있고, 해수면에서 −${f(M.P_ATM / 1000, 1)} kPa까지 내려갑니다.</p>
      <p>어느 쪽을 쓸까요? 이상 기체 법칙과 증기압에는 절대압이 필요합니다. 반대편에 공기가 있는 벽에 작용하는 힘에는 게이지압이 필요합니다. 대기가 양쪽을 밀어 상쇄되기 때문입니다.</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "하나의 압력, 두 가지 0에서 잰 값",
  },
  {
    kicker: '2.4', title: "기압계", sub: "대기의 무게 재기",
    body: `
      <p class="lede">관에 수은을 채우고 한쪽 끝을 막은 뒤, 접시에 거꾸로 세웁니다. 수은은 대기가 떠받칠 수 있는 높이만 관에 남을 때까지 내려갑니다. 그 위는 거의 진공이고 약 0.16 Pa의 수은 증기만 있습니다. 에반젤리스타 토리첼리가 1643년에 한 실험입니다.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>20 °C(γ = ${big(M.GAMMA_HG)} N/m³)에서 표준 기압은 ${f(M.baroHg() * 1000, 0)} mm를 떠받칩니다. 표준값 760 mm는 0 °C의 수은에 대한 값이며, 이 수은은 밀도가 조금 더 큽니다.</p>
      <p>물 기압계는 ${f(M.baroW(), 2)} m가 필요하고, 증기압도 더는 무시할 수 없습니다. 20 °C에서 ${f(M.PV_W / 1000, 2)} kPa이며 기둥을 ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm 줄입니다.</p>
      <p>기상 전선이 지나가면 대기압은 몇 킬로파스칼씩 오르내리고 수은도 따라 움직입니다. 수은 기둥이 내려가면 저기압이 온다는 뜻입니다.</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "수은 기압계와 물 기압계",
  },
  {
    kicker: '2.5', title: "U자관 마노미터", sub: "액체 기둥으로 재는 압력",
    body: `
      <p class="lede">무거운 액체를 담은 U자관은 움직이는 부품 없이 압력을 읽어 줍니다. 규칙은 이렇습니다. 한쪽 끝에서 시작해 <b>내려가면 γ<i>h</i>를 더하고, 올라가면 뺀</b> 뒤 다른 쪽 끝에서 끝냅니다.</p>
      <p>A의 관에서 물을 통해 수은까지 내려갔다가, 수은을 따라 대기압(게이지압 0)인 열린 끝까지 올라갑니다.</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p><i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm, <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm이면</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>약 ${kPa(PA_EX)} 게이지입니다. 수은을 쓰는 이유는 밀도가 아주 커서(물의 ${f(M.GAMMA_HG / M.GAMMA_W, 1)}배) 큰 압력이 짧은 관에 담기기 때문입니다. 작은 압력에서는 더 가벼운 액체가 더 길고 읽기 쉬운 기둥을 줍니다.</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "물 배관에 설치한 U자관 마노미터",
  },
  {
    kicker: '2.6', title: "경사 마노미터", sub: "작은 눈금을 늘려 읽기",
    body: `
      <p class="lede">공기 덕트나 저속 풍동에서 흔한 ${M.inclDp(0.5)} Pa의 압력차는 물을 겨우 ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm 올립니다. 읽기 어렵습니다. 관을 작은 각도 θ로 기울이면 같은 높이로 올라가기 위해 액체가 관을 따라 길이 ℓ만큼 움직여야 합니다.</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>θ = ${M.INCL.theta}°에서는 눈금이 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)}배로 늘어납니다. ${M.inclDp(0.5)} Pa은 관을 따라 ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm로 읽힙니다.</p>
      <p>저장조는 관보다 훨씬 넓게 만들어 자체 수위가 거의 내려가지 않으므로, 관의 눈금만 읽으면 됩니다.</p>
      <p class="hintline">관 속은 물입니다. 눈금은 실제의 10배로 그렸습니다.</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "경사관 마노미터",
  },
  {
    kicker: '2.7', title: "표준 대기", sub: "유체 자체가 압축될 때",
    body: `
      <p class="lede">공기의 밀도는 높이에 따라 줄어들므로 <i>dp</i>/<i>dz</i> = −γ의 γ는 상수가 아닙니다. 여기에 ρ = <i>p</i>/(<i>RT</i>)를 넣으면</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>미국 표준 대기</b>는 <i>T</i>(<i>z</i>)를 정해 놓았습니다. 해수면에서 ${f(M.ATM.T0 - 273.15, 0)} °C와 ${big(M.P_ATM)} Pa이고, 대류권에서 11 km까지 1 km당 ${M.ATM.beta * 1000} K씩 식습니다. 적분하면</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>공기를 해수면 밀도의 비압축성 유체로 다루면 대기는 ${f(M.ZTOP / 1000, 1)} km에서 끝납니다. 그러나 몇백 미터 범위에서는 밀도가 거의 변하지 않으므로, 건물이나 풍선에는 상수 γ를 써도 충분합니다.</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "고도에 따른 압력",
  },
];

export const PLATES = {
  wedge: { text: "깊이 1 m당 쐐기에 작용하는 힘. 수평 방향으로는 p_x δz가 비스듬한 면의 몫 p_s δs sin θ와 평형을 이루고, 수직 방향으로는 p_z δx가 p_s δs cos θ와 평형을 이룬다. δz = δs sin θ, δx = δs cos θ이므로 압력은 같다.", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "평형을 이루는 정육면체: 아래에서 미는 힘이 위에서 누르는 힘보다 모든 깊이에서 정확히 자기 무게만큼 크다.", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["깊이(중심)", `${f(h, 2)} m`], ["위에서", `${f(F.top, 1)} N`], ["아래에서", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "정육면체의 윗면 위에 있는 물기둥. 이 물의 무게에 맨 위의 대기를 더한 것이 그 면을 누르는 힘이다.", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["m²당 무게", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["게이지압 p", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "용기들은 하나의 물로 이어져 있으므로 자유 표면은 같은 높이에 있고, 용기에 담긴 양과 관계없이 각 바닥의 압력은 γh이다.", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["깊이 h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "절대압은 완전한 진공인 0에서부터 센다. 그 지역의 대기압은 이 눈금 위의 한 점이다.", facts: () => [["표준 대기", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "게이지압은 대기에서부터 센다. 대기보다 높으면 양수, 낮으면 진공이다.", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["읽은 값, 절대압", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "수은 기둥. 단위 면적당 무게는 대기가 접시를 누르는 힘이며, 날씨에 따라 오르내린다.", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "물, 높이를 십분의 일로 줄여 그렸다. 증기압이 윗부분을 채우며 기둥을 약 24 cm 줄인다.", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["20 °C에서의 p_v", `${M.PV_W} Pa`]]; } },
  utube: { text: "관을 따라 돌아보자. A에서 경계면까지 내려가며 γ_w h₁을 더하고, 열린 표면까지 올라가며 γ_Hg h₂를 빼면 합은 게이지압 0이다.", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "물 배관. A의 압력이 왼쪽 관의 물을 아래로 밀어, 수은의 추가된 높이가 이를 상쇄할 때까지 내려간다.", facts: s => [["게이지 p_A", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "10°로 기울인 관. 액체는 높이 Δh = Δp/γ만큼 올라가지만, 관을 따라서는 길이 ℓ = Δh/sin θ만큼 움직이며 이것이 읽는 값이다.", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "표준 대기: 평균적인 대기의 모형으로, 항공기의 성능 평가와 고도계 보정에 쓰인다.", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "비교를 위한 더 단순한 두 대기. 밀도가 일정하면 압력은 직선으로 줄고, 온도가 일정하면 p = p₀e^(−gz/RT)로 지수적으로 줄어든다.", facts: () => [["밀도 일정: 여기서 끝난다", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C 일정: 11 km에서의 p", kPa(M.pIsoT(11000))], ["표준: 11 km에서의 p", kPa(M.pStd(11000))]] },
};
