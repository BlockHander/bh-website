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
    kicker: "6단원", title: "물, 암석, 되먹임", sub: "물이 행성을 빚는 방법과 지구 시스템이 되받아치는 방식",
    body: `
      <p class="lede">지구 표면은 서로 작용하는 네 시스템이 빚어냅니다. <b>지권</b>의 암석, <b>수권</b>의 물, <b>기권</b>의 공기, <b>생물권</b>의 생명입니다. 물이 이들을 하나로 묶습니다.</p>
      <p>그림은 작은 한 가지 예를 보여 줍니다. 물이 암석의 틈으로 스며듭니다. 물이 얼면 팽창해서 틈을 더 벌리고, 녹으면 더 깊이 스며들었다가 다시 얼어붙습니다. 여러 겨울이 지나는 동안 이 <b>동결 쐐기 작용</b>이 큰 바위를 쪼개고 절벽 아래에 부서진 암석의 비탈을 쌓습니다.</p>
      <p>이 단원은 물을 아주 특이하게 만드는 성질에서 시작해, 물이 암석을 부수고 퇴적물을 운반하며 해양, 대기, 얼음, 땅 사이를 순환하는 과정을 따라간 다음, <b>되먹임</b>으로 마무리합니다. 한 시스템의 변화가 다른 시스템의 변화를 일으켜 처음의 변화를 증폭하거나 약화시키는 방식입니다.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "동결 쐐기 작용",
  },
  {
    kicker: '6.1', title: "물의 특이한 성질", sub: "얼음이 뜨는 이유와 해양이 기후를 안정시키는 이유",
    body: `
      <p class="lede">물 분자는 굽은 모양이며, 산소 쪽은 약하게 음전하, 수소 쪽은 약하게 양전하를 띠므로 물 분자들은 <b>수소 결합</b>으로 서로 달라붙습니다. 물의 특이한 행동은 거의 모두 여기서 비롯됩니다.</p>
      <p><b>얼음은 뜬다.</b> 대부분의 물질은 고체일 때 밀도가 가장 큽니다. 물은 4 °C의 액체일 때 밀도가 가장 큽니다 (곡선). 물이 얼면 수소 결합이 분자를 성긴 격자로 고정시켜, 같은 질량이 약 ${pc(M.EXPAND)} 더 많은 공간을 차지합니다. 얼음(${M.ICE} g/cm³)은 담수에서는 약 ${pc(M.SUNK_FRESH)}가 수면 아래에 잠겨 뜹니다 (바닷물에서는 약 ${pc(M.SUNK_SEA)}). 호수는 위에서부터 얼고 얼음이 아래의 물을 단열하므로, 생물이 겨울을 견딥니다.</p>
      <p><b>물은 열을 저장한다.</b> 물의 비열은 ${M.CP.water} J/(g·°C)로, 화강암(${M.CP.granite})의 약 ${F(M.CP_RATIO)}배입니다. 같은 햇빛이 암석은 물보다 다섯 배 더 데우므로, 해양은 천천히 데워지고 식으며 해안 지역의 기후는 내륙보다 온화합니다. 얼음이 녹으려면 ${M.LATENT.melt} J/g, 물이 증발하려면 ${k(M.LATENT.boil)} J/g이 필요하며, 이 열은 구름 속에서 수증기가 응결할 때 다시 방출되어 폭풍을 일으키고 열을 열대에서 극지방으로 옮깁니다.</p>
      <p><b>물은 녹인다.</b> 물의 전하를 띤 끝이 광물에서 이온을 끌어내므로, 강이 녹은 염류를 바다로 운반하고 물이 암석을 그토록 효과적으로 풍화시킵니다 (6.2쪽).</p>
      <p><b>물은 흐르고 표면 장력이 있다.</b> 물은 모세관 현상으로 토양과 틈에 스며들고, 퇴적물을 운반하며, 빙하로 얼어붙으면 계곡을 U자형으로 깎습니다.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "물의 밀도와 떠 있는 얼음",
  },
  {
    kicker: '6.2', title: "물은 암석을 부순다", sub: "풍화, 물리적인 것과 화학적인 것",
    body: `
      <p class="lede"><b>풍화</b>는 암석이 있는 자리에서 암석을 부수는 작용입니다. 대부분은 물이 일으킵니다.</p>
      <p><b>물리적 풍화</b>는 암석을 이루는 물질은 바꾸지 않고 더 작은 조각으로 부숩니다. <b>동결 쐐기 작용</b>(그림)에서는 물이 틈에서 얼며 약 ${pc(M.EXPAND)} 팽창하고, 얼음이 벽을 밀어 벌리며, 얼고 녹는 주기마다 틈이 조금씩 더 벌어집니다. 기온이 0 °C를 자주 넘나드는 산악 지대와 한랭 온대 기후에서 가장 빠릅니다. 물은 암석에 갈리는 알갱이를 운반하여 암석을 닳게 하기도 하고(마식), 식물의 뿌리도 틈을 벌립니다.</p>
      <p><b>화학적 풍화</b>는 광물 자체를 바꿉니다. 빗물은 이산화 탄소를 흡수해 약산인 탄산이 되고, 탄산은 석회암을 녹입니다.</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>수천 년에 걸쳐 이것이 동굴과 싱크홀을 만듭니다. 또 물은 화강암에서 가장 흔한 광물인 장석을 점토로 바꾸고, 물에 녹은 산소는 철을 함유한 광물을 붉게 녹슬게 합니다 (산화).</p>
      <p>둘은 함께 작용합니다. 물리적 풍화는 암석을 표면적이 더 큰 작은 조각으로 부수어 물이 화학적으로 공격할 수 있게 합니다. 화학적 풍화는 따뜻하고 습한 곳에서 가장 빠르며, 그래서 열대의 토양이 그토록 깊습니다.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "동결 쐐기 작용",
  },
  {
    kicker: '6.3', title: "물은 퇴적물을 옮기고 분류한다", sub: "침식, 퇴적, 암석 순환",
    body: `
      <p class="lede"><b>침식</b>은 풍화된 물질을 물, 바람, 얼음, 중력으로 운반해 가는 작용입니다. 대부분 흐르는 물이 일으키며, 얼마나 운반할 수 있는지는 흐르는 속도에 달려 있습니다.</p>
      <table class="data">
        <tr><th>퇴적물</th><th>입자 크기 (mm)</th><th>촉감</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>그림.</b> 빠르고 가파른 하천은 모든 크기의 알갱이를 운반합니다. 호수로 들어가면 속도가 느려지면서 짐을 차례로 내려놓습니다. 먼저 하구 가까이에 자갈, 그다음 모래, 더 멀리 실트, 물이 거의 정지한 곳에서야 가장 고운 점토가 내려옵니다. 이 <b>분급</b> 작용이 삼각주를 만들고 퇴적물을 크기별로 층층이 쌓습니다. 더 빨리 흐르는 홍수는 1년 중 나머지 기간에는 가만히 있는 큰 바위도 움직일 수 있습니다.</p>
      <p><b>암석 순환.</b> 더 많은 층 아래에 묻힌 퇴적물은 눌리고 굳어 <b>퇴적암</b>이 됩니다. 자갈은 역암, 모래는 사암, 진흙은 셰일이 됩니다. 땅속 깊은 곳의 열과 압력은 어떤 암석이든 <b>변성암</b>으로 바꿀 수 있고(셰일은 점판암, 석회암은 대리암), 녹았다가 다시 식은 암석은 화강암이나 현무암 같은 <b>화성암</b>이 됩니다. 융기는 이 모두를 다시 지표로 올려 다시 풍화되게 합니다. 이 순환의 깊은 쪽 절반은 판 구조가, 표면 쪽 절반은 물이 움직입니다.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "짐을 분류하는 하천",
  },
  {
    kicker: '6.4', title: "물 순환", sub: "지구의 물이 있는 곳과 이동하는 방식",
    body: `
      <p class="lede">지구에는 약 ${k(M.TOTAL / 1e6)}백만 km³의 물이 있습니다. 거의 모두 해양에 있고, 담수는 약 ${pc(M.FRESH, 1)}뿐이며 그 대부분은 얼음이거나 지하에 있습니다.</p>
      <table class="data">
        <tr><th>저장고</th><th>km³</th><th>비율</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>그림</b>은 각 저장고를 물의 양에 비례하는 부피의 정육면체로 그려서, 해양이 다른 모든 것을 압도합니다. 햇빛이 주로 해양에서 물을 증발시키고, 수증기는 올라가 식으면서 응결해 구름이 되며, 비와 눈으로 내려 강과 지하수를 통해 돌아옵니다.</p>
      <p><b>얼마나 빠를까?</b> 해마다 해양에서 약 ${k(M.FLOWS.oceanEvap * 1000)} km³, 육지와 식물에서 ${k(M.FLOWS.landEvap * 1000)} km³가 증발하는데, 대기는 한 순간에 ${k(S.air.km3)} km³만 담고 있습니다. 따라서 물 분자는 대기 중에 약 다음 시간 동안 머뭅니다.</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>같은 추론으로 물 분자가 해양에 평균적으로 머무는 시간은 약 ${k(Math.round(M.OCEAN_YEARS / 100) * 100)}년입니다. 강은 해마다 약 ${k(M.FLOWS.runoff * 1000)} km³를 육지에서 바다로 되돌리며, 육지에 더 내리는 비와 균형을 이룹니다.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "부피에 비례해 나타낸 물 순환",
  },
  {
    kicker: '6.5', title: "지구 시스템의 되먹임", sub: "스스로를 증폭하거나 약화시키는 변화",
    body: `
      <p class="lede"><b>되먹임</b>은 순환 고리입니다. 지구 시스템 한 부분의 변화가 다른 곳의 변화를 일으키고, 그 변화가 되돌아와 처음의 변화에 영향을 줍니다. <b>양의 되먹임</b>은 이를 증폭하고, <b>음의 되먹임</b>은 약화시킵니다.</p>
      <p><b>얼음–알베도 되먹임</b>(양의 되먹임), 그림에 나옵니다. <b>알베도</b>는 표면이 반사하는 햇빛의 비율로, 새로 내린 눈은 약 ${pc(M.ALBEDO.snow)}, 해빙은 ${pc(M.ALBEDO.ice)}, 트인 바다는 ${pc(M.ALBEDO.ocean)}에 불과합니다. 햇빛이 ${M.SUN_EX} W/m²라면 (가상),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>트인 바다는 ${F(M.FEED_RATIO)}배를 흡수합니다. 북극이 따뜻해져 얼음이 일부 녹으면 더 어두운 바닷물이 햇빛을 더 많이 흡수하고, 그러면 더 따뜻해져 더 많은 얼음이 녹습니다. 북극의 9월 해빙은 1979년 위성 관측이 시작된 이후 10년마다 대략 ${M.SEAICE_TREND}%씩 줄었으며, 북극은 지구 평균보다 몇 배 빠르게 따뜻해지고 있습니다.</p>
      <p><b>다른 되먹임.</b> 따뜻한 공기는 수증기를 더 많이 머금는데, 수증기도 온실 기체입니다(양). 영구 동토층이 녹으면 이산화 탄소와 메테인이 방출됩니다(양). 수십만 년에 걸쳐서는 화학적 풍화가 온도 조절 장치처럼 작용합니다(음). 더 따뜻하고 습한 기후는 암석을 더 빨리 풍화시켜 대기 중의 이산화 탄소를 줄이고 지구를 식힙니다.</p>
      <p><b>상호 작용하는 시스템.</b> 되먹임은 시스템을 넘나듭니다. 가뭄으로 식물이 사라지면(생물권) 토양이 침식에 노출되고(지권), 그러면 스며드는 비의 양이 줄어듭니다(수권). 댐을 짓거나 숲을 베거나 땅을 포장하는 일도 이와 같은 연쇄를 일으킵니다.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "얼음–알베도 되먹임",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "0 °C에서 20 °C까지 액체 물의 밀도 (CRC Handbook). 4 °C에서 최댓값까지 올랐다가 내려갑니다.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "물은 4 °C에서 밀도가 가장 큽니다. 겨울에 4 °C의 물은 호수 바닥으로 가라앉고, 더 차가운 물과 얼음은 위에 머뭅니다.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "0 °C 근처의 액체 물.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "얼음은 성긴 결정 격자 때문에 액체 물보다 밀도가 작아서 뜹니다.", facts: () => [['density', `${M.ICE} g/cm³`], ["수면 아래", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "틈을 따라 갈라진 암석: 얼 때마다 틈이 더 벌어집니다.", facts: () => [] },
  wedge: { text: "틈으로 스며드는 액체 물.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "얼음: 같은 물이 약 9% 더 많은 공간을 차지하며 벽을 밀어냅니다.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "가파른 하천. 빠른 물은 더 큰 알갱이를 들어 올리고 굴릴 수 있습니다.", facts: () => [] },
  lake: { text: "하천이 고인 물로 들어가면 느려지면서 운반하던 것을 내려놓습니다.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "가장 무거운 알갱이가 하구 가까이에서 먼저 가라앉습니다." : n === 'clay' ? "가장 고운 알갱이는 고인 물 멀리에서 마지막으로 가라앉습니다." : "더 굵은 알갱이와 더 고운 알갱이 사이에서 가라앉습니다."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "물은 증발하고, 응결하고, 비와 눈으로 내리고, 다시 바다로 흘러갑니다.", facts: () => [["해양에서의 증발", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["대기 중에 머무는 시간", `약 ${Math.round(M.AIR_DAYS)}일`]] },
  // 6.5
  ocean5: { text: "트인 바다는 어둡습니다. 닿는 햇빛의 대부분을 흡수합니다.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "해빙은 밝습니다. 햇빛의 상당 부분을 우주로 반사합니다.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "들어오는 햇빛과 각 표면이 반사하는 비율 (되돌아가는 화살표).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "흡수된 평균 에너지. 얼음이 물러나면 늘어나 물을 데우고 더 많은 얼음을 녹입니다. 양의 되먹임입니다.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
