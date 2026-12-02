// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "7장", title: "기후와 탄소 순환", sub: "지구의 온도를 정하는 것과 바꾸는 것",
    body: `
      <p class="lede">지구의 기후는 균형으로 정해집니다. 햇빛으로 들어오는 에너지와 열로 나가는 에너지의 균형입니다. 지구 공전 궤도의 모양에서 대기 중 기체에 이르기까지, 이 균형을 바꾸는 것은 무엇이든 기후를 바꿉니다.</p>
      <p>그림은 이 균형을 보여 줍니다. 햇빛이 들어오고, 그중 약 ${pc(M.ALBEDO)}는 곧바로 반사됩니다. 나머지는 지표를 데우고, 지표는 열을 적외선으로 방출합니다. 대기 중 기체가 그 적외선의 많은 부분을 흡수해 일부를 아래로 되돌려 보내므로, 지표는 그렇지 않을 때보다 훨씬 따뜻하게 유지됩니다.</p>
      <p>이 단원에서는 에너지 수지를 계산하고, 탄소가 대기, 해양, 식물, 암석을 거쳐 이동하는 과정을 따라가며, 과거에 기후를 바꾼 요인을 살펴봅니다. 또 1959년 이후의 이산화 탄소 기록을 읽고, 과학자들이 2100년까지의 기후를 어떻게 예측하는지로 마무리합니다.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "지구의 에너지 수지",
  },
  {
    kicker: '7.1', title: "지구의 에너지 수지", sub: "들어오는 햇빛, 나가는 열, 그리고 온실 효과",
    body: `
      <p class="lede">지구의 거리에서 햇빛은 태양을 향한 면에 ${k(M.SOLAR)} W/m²의 에너지를 실어 옵니다. 지구는 이를 넓이가 πR²인 원판으로 받지만, 자전하는 넓이 4πR²의 구 전체에 퍼뜨리므로 지표 전체의 평균은 4분의 1이 됩니다.</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>반사.</b> 구름, 얼음, 눈, 밝은 지면이 그중 약 ${pc(M.ALBEDO)}를 반사합니다 (지구의 <b>알베도</b>). 나머지는 흡수됩니다.</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>복사.</b> 따뜻한 물체는 σT⁴만큼의 에너지를 복사합니다 (스테판–볼츠만 법칙). 지구에 대기가 없다면, 흡수한 만큼을 정확히 복사할 때까지 온도가 오를 것입니다.</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>온실 효과.</b> 지구의 평균 지표 온도는 약 ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)로, 약 ${k(M.GREENHOUSE)} °C 더 따뜻합니다. 햇빛은 대기를 통과하지만, 지면이 내보내는 적외선은 <b>온실 기체</b>(수증기, 이산화 탄소, 메테인, 아산화 질소)가 흡수하고, 이 기체들이 그 일부를 아래로 다시 방출합니다 (파란 화살표). 우주로 빠져나가는 열이 흡수한 햇빛과 다시 같아질 때까지 지표는 따뜻해집니다.</p>
      <p><b>균형이 깨지다.</b> 온실 기체가 늘어나면 열이 조금 더 갇히므로, 지구는 이제 방출하는 것보다 평균 1 W/m² 가까이 더 많이 흡수합니다. 이 추가 에너지의 약 90%는 해양으로 들어갑니다.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "지구의 에너지 수지",
  },
  {
    kicker: '7.2', title: "탄소 순환", sub: "탄소가 저장되는 곳과 이동하는 방식",
    body: `
      <p class="lede">탄소는 <b>대기권</b>, <b>생물권</b>, <b>수권</b>, <b>지권</b> 사이를 이동합니다. 그림은 각 저장고를 그 안의 탄소량에 비례하는 부피의 정육면체로 나타냅니다 (탄소 10억 톤 단위, GtC. IPCC AR6, 반올림).</p>
      <table class="data">
        <tr><th>저장고</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>자연적인 흐름은 크지만 균형을 이룹니다.</b> 식물은 광합성으로 해마다 약 ${M.NATURAL.photosynthesis} GtC를 흡수하고, 호흡과 분해로 거의 같은 양이 돌아갑니다. 해양은 해마다 대략 ${M.NATURAL.oceanSwap} GtC를 흡수하고 내놓습니다. 수백만 년에 걸쳐 암석의 풍화와 탄산염 껍데기의 매몰이 탄소를 지권으로 옮기고, 화산이 이를 되돌려 놓습니다.</p>
      <p><b>인간은 한 방향의 흐름을 더합니다.</b> 2023년에 화석 연료 연소로 ${M.HUMAN.fossil} GtC (CO₂ 약 ${k(M.HUMAN.fossil * M.CO2_GTC)}십억 톤)가 배출되었고, 토지 개간으로 ${M.HUMAN.landUse} GtC가 더 배출되었습니다 (Global Carbon Budget 2024). 그 ${F(M.EMITTED)} GtC는 어디로 갔을까요?</p>
      <table class="data">
        <tr><th>흡수원</th><th>GtC</th><th>비율</th></tr>
        <tr><td>대기에 남음</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>해양으로 들어감</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>육상 식물과 토양으로 들어감</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>대기 중 CO₂ 1 ppm은 약 ${M.PPM_GTC} GtC에 해당하므로, 남아 있던 ${M.SINKS.air} GtC는 농도를 다음만큼 높였습니다.</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>해양이 흡수한 탄소는 탄산을 만듭니다. 표층 해수는 산업화 이전보다 pH가 약 0.1 낮아져 더 산성이 되었고, 이 때문에 산호와 조개류가 껍데기를 만들기가 더 어려워집니다.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "규모에 맞춘 탄소 저장고",
  },
  {
    kicker: '7.3', title: "기후는 왜 변하는가", sub: "궤도, 태양, 화산, 온실 기체",
    body: `
      <p class="lede">지구가 흡수하는 햇빛의 양이나 빠져나가는 열의 양을 바꾸는 것은 무엇이든 기후를 바꿉니다. 그 원인들은 작용하는 시간 규모가 매우 다릅니다.</p>
      <p><b>지구의 궤도</b> (수만~수십만 년). 세 가지 느린 주기인 <b>밀란코비치 주기</b>가 계절과 위도에 따른 햇빛의 분포를 바꿉니다 (그림은 과장해서 그렸습니다).</p>
      <table class="data">
        <tr><th>주기</th><th>달라지는 것</th><th>범위</th><th>약 몇 년마다</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')}년</td></tr>`).join('')}
      </table>
      <p>이 주기들이 빙하기의 박자를 맞췄습니다. 약 ${k(M.LGM.kyr * 1000)}년 전 마지막 최대 빙하기에 지구는 평균 약 ${M.LGM.colder} °C 더 추웠고 해수면은 약 ${M.LGM.sea} m 낮았습니다. 남극 얼음에 갇힌 공기를 보면 CO₂가 ${k(M.ICE_CORE.kyr * 1000)}년에 걸쳐 빙하기에는 약 ${M.ICE_CORE.lo} ppm, 따뜻한 시기에는 ${M.ICE_CORE.hi} ppm 사이를 오르내렸습니다. 변화는 궤도가 시작했고 CO₂가 이를 증폭했습니다. 바로 되먹임입니다.</p>
      <p><b>태양</b> (수 년~수십억 년). 태양의 출력은 11년 주기의 흑점 주기 동안 약 0.1% 변합니다. 수십억 년에 걸쳐서는 약 30% 밝아졌습니다.</p>
      <p><b>화산</b> (한두 해). 큰 분화는 햇빛을 반사하는 황 방울을 성층권에 올려 보냅니다. 1991년 피나투보 화산 이후 지구는 1년쯤 약 0.5 °C 식었습니다.</p>
      <p><b>판과 생명</b> (수백만 년 이상). 대륙의 이동은 해류와 얼음이 쌓일 수 있는 곳을 바꿉니다. 조산 운동은 풍화를 빠르게 하여 CO₂를 줄입니다.</p>
      <p><b>온실 기체</b> (수십 년~수천 년). 1800년대 이후 인간 활동에 의한 CO₂와 그 밖의 기체의 증가가 변화의 주된 원인이 되었습니다.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "천천히 변하는 지구의 궤도와 자전축",
  },
  {
    kicker: '7.4', title: "이산화 탄소의 기록", sub: "킬링 곡선, 1959년부터 현재까지",
    body: `
      <p class="lede">1958년 찰스 데이비드 킬링은 도시와 숲에서 멀리 떨어진 하와이의 화산 마우나로아에서 이산화 탄소를 측정하기 시작했습니다. 측정은 오늘날(NOAA)까지 이어지고 있습니다. 그림이 그 측정값을 그립니다.</p>
      <table class="data">
        <tr><th>연도</th><th>CO₂ (ppm, 연평균)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>증가하고 있고, 점점 빨라집니다.</b> CO₂는 ${M.MLO[0][0]}년부터 ${M.MLO[2][0]}년까지 ${F(M.RISE)} ppm 증가했습니다.</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>산업화 이전에는 약 ${M.PRE} ppm이었습니다 (빙하 코어 기준). 따라서 지금 대기에는 CO₂가 약 ${pc(M.MLO[2][1] / M.PRE - 1)} 더 들어 있으며, 이는 ${k(M.ICE_CORE.kyr * 1000)}년에 걸친 빙하 코어 기록 중 어느 때보다 많습니다.</p>
      <p><b>해마다 되풀이되는 톱니 모양.</b> 봄과 여름에는 북반구의 숲이 자라며 CO₂를 줄이고, 가을과 겨울에는 분해 작용이 CO₂를 내놓습니다. 농도는 5월쯤 최고, 9월쯤 최저가 되며 약 ${2 * M.SEASON} ppm 오르내립니다. 지구가 숨 쉬는 모습입니다.</p>
      <p><b>화석 연료가 원인임을 아는 방법.</b> 화석 탄소는 수백만 년 된 것이라 방사성 탄소-14가 모두 사라졌고, 식물은 이것을 만들 때 가벼운 탄소-12를 더 선호했습니다. CO₂가 늘어나면서 대기 중 탄소-14와 탄소-13의 비율이 모두 줄었는데, 화석 탄소를 태울 때 예상되는 결과와 같습니다. 연소가 산소를 쓰기 때문에 대기 중 산소도 조금씩 줄고 있습니다.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "킬링 곡선",
  },
  {
    kicker: '7.5', title: "기후 예측", sub: "모형, 시나리오, 그리고 예상 결과",
    body: `
      <p class="lede"><b>기후 모형</b>은 대기, 해양, 얼음, 육지를 3차원 격자로 나누고 에너지, 운동, 물, 탄소에 관한 물리 법칙을 시간에 따라 계산해 나갑니다. 과학자들은 모형으로 과거를 재현해 실제 측정값과 비교하며 검증합니다.</p>
      <p><b>지금까지 일어난 일.</b> ${M.OBS.span}년에 지구 표면은 1850–1900년보다 약 ${M.OBS.warm} °C 더 따뜻했고, 해수면은 1901년부터 2018년까지 약 ${M.OBS.sea} m 상승했습니다. 해수가 팽창하고 빙하와 빙상이 녹았기 때문입니다 (IPCC AR6).</p>
      <p><b>앞으로 일어날 수 있는 일.</b> 미래는 무엇보다 CO₂가 얼마나 더 배출되느냐에 달려 있으므로, 모형은 <b>시나리오</b>별로 실행합니다. 2081–2100년의 온난화에 대한 최선의 추정값은 다음과 같습니다 (그림, 곡선은 개략도).</p>
      <table class="data">
        <tr><th>시나리오</th><th>배출량</th><th>온난화 (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>추정값에는 모두 범위가 있는데, 주로 구름과 그 밖의 되먹임이 얼마나 강하게 반응할지 불확실하기 때문입니다. 어떤 시나리오에서든 심해가 서서히 따뜻해지고 빙상이 반응하므로 해수면은 수백 년 동안 계속 상승합니다.</p>
      <p><b>예측의 활용.</b> 예측은 지역 사회가 계획을 세우는 데 도움이 됩니다. 더 높은 방파제, 더 더운 여름에 맞는 작물, 더 긴 가뭄에 대비한 물 저장 같은 것입니다. 2015년 파리 협정은 온난화를 2 °C보다 훨씬 낮게 유지하고 1.5 °C로 제한하도록 노력한다는 목표를 세웠습니다 (점선).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "세 가지 미래에서 2100년까지의 온난화",
  },
];

const B = () => [["들어오는 양, 평균", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "지구는 햇빛을 흡수하고 같은 양의 에너지를 적외선으로 내보냅니다.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "대기는 햇빛은 거의 투과시키지만, 그 속의 온실 기체는 적외선을 흡수합니다.", facts: () => [["그로 인한 온난화", `약 ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "햇빛은 넓이가 πR²인 지구의 단면인 원판에 닿지만, 구 전체인 4πR²에 퍼집니다.", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "지구에 도달하는 햇빛.", facts: () => [["지구에서", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "곧바로 우주로 반사되는 햇빛의 비율, 곧 지구의 알베도.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "따뜻한 지표가 복사하는 적외선. 균형 상태에서는 지구가 흡수하는 만큼의 에너지를 내보냅니다.", facts: () => [["대기가 없을 때", `${k(M.T_BARE)} K`]] },
  backrad: { text: "온실 기체가 흡수해 아래로 다시 방출하는 적외선. 지표를 더 따뜻하게 유지합니다.", facts: () => [["온실 효과에 의한 온난화", `약 ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: 탄소의 저장고.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "자연적인 교환: 광합성과 호흡, 그리고 해양이 CO₂를 흡수하고 내놓는 일. 각각은 대체로 균형을 이룹니다.", facts: () => [['photosynthesis', `연간 약 ${M.NATURAL.photosynthesis} GtC`], ["해양 ⇄ 대기", `연간 약 ${M.NATURAL.oceanSwap} GtC`]] },
  human: { text: "화석 연료와 토지 개간에서 나온 탄소. 약 절반은 대기에 남고, 나머지는 해양과 육지가 흡수합니다.", facts: () => [["배출량 (2023년)", `${F(M.EMITTED)} GtC`], ["대기에 남은 양", pc(M.AIRBORNE)], ["CO₂ 증가", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "지구의 타원 궤도의 한 초점에 있는 태양.", facts: () => [] },
  ecc: { text: "이심률: 궤도가 얼마나 길쭉한가. 실제보다 훨씬 길쭉하게 그렸습니다.", facts: () => [['range', M.MILANK[0].range], ['cycle', `약 ${M.MILANK[0].period.toLocaleString('en-US')}년`]] },
  earth3: { text: "지구. 지구의 계절은 태양과의 거리가 아니라 자전축의 기울기에서 비롯됩니다.", facts: () => [] },
  tilt: { text: "자전축 기울기: 지구 자전축의 기울어진 정도. 기울기가 클수록 여름은 더 덥고 겨울은 더 춥습니다. 실제 변화보다 5배 가파르게 그렸습니다.", facts: s => [["현재 기울기 (그림)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "세차 운동: 자전축이 원을 그리며 천천히 흔들려, 지구가 태양에 가장 가까울 때가 어느 계절인지를 바꿉니다.", facts: () => [['cycle', `약 ${M.MILANK[2].period.toLocaleString('en-US')}년`]] },
  // 7.4
  trend: { text: "마우나로아의 연평균(NOAA)을 연평균 세 개를 지나는 매끄러운 곡선으로 나타낸 것.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "계절에 따른 CO₂: 겨울에는 올라가고 여름에는 내려가며 해마다 늘어납니다 (계절 변동은 개략도).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "1850–1900년 이후 관측된 온난화 (평활화, 개략적인 모양).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["2081–2100년의 온난화", `${s.warm} °C`]] }])),
  paris: { text: "파리 협정의 목표: 2 °C보다 훨씬 낮게, 1.5 °C를 지향.", facts: () => [] },
};
