// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "11장", title: "연료에서 얻는 에너지", sub: "화학 에너지를 태우고, 저장하고, 변환하기",
    body: `
      <p class="lede">연료는 보통 산소와 반응하며 쓸모 있는 에너지를 내놓는 물질입니다. 세계의 에너지 대부분은 여전히 탄소 화합물을 태워서 얻습니다.</p>
      <p>그림에서는 천연가스의 주성분인 메테인이 탑니다. 산소가 충분하면 모든 탄소 원자가 이산화 탄소가 되고 메테인 1 mol당 ${f(-CH4.dHc, 0)} kJ이 방출됩니다. 산소가 너무 적으면 일부 탄소가 일산화 탄소에서 멈추고 나오는 에너지가 줄어듭니다.</p>
      <p>IB 화학을 위한 이 단원은 완전 연소와 불완전 연소, 화석 연료, 비에너지와 에너지 밀도로 연료를 비교하는 방법, 연료가 내놓는 이산화 탄소, 광합성으로 만든 바이오 연료, 그리고 연료를 태우지 않고 에너지를 전기로 바꾸는 연료 전지를 다룹니다.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "메테인의 연소",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "완전 연소와 불완전 연소", sub: "탄소가 가는 곳",
    body: `
      <p class="lede">연소는 연료가 산소와 반응하는 발열 반응입니다. 탄소 화합물이 충분한 산소에서 타면 연소는 <b>완전</b>하며 생성물은 이산화 탄소와 물입니다.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>산소 공급이 제한되면 연소는 <b>불완전</b>합니다. 수소는 여전히 물이 되지만 일부 탄소는 일산화 탄소 CO로, 또는 그을음으로 보이는 탄소 C 자체로 남습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>불완전 연소는 탄소가 완전히 산화되지 않기 때문에 연료 1 mol당 내놓는 에너지가 적습니다. <b>예.</b> CO는 ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>로 계속 타서 CO<sub>2</sub>가 되므로, CO에서 멈추면 그만큼을 포기합니다.</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>이는 에너지의 ${f(100 * M.Q_CO / -CH4.dHc, 0)}%입니다. 그을음에서 멈추면(C는 ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>로 탐) ${f(M.Q_SOOT, 0)} kJ만 남습니다.</p>
      <p>생성물도 중요합니다. 일산화 탄소는 독성이 있습니다. 산소보다 헤모글로빈에 더 세게 결합하여 혈액의 산소 공급을 줄입니다. 색도 냄새도 없습니다. 그을음 입자는 폐를 해치고 표면을 검게 만듭니다. 둘 다 불꽃에 공기가 더 필요하다는 신호입니다.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "산소가 충분할 때와 부족할 때",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "산소의 양", sub: "연소 반응식 맞추기",
    body: `
      <p class="lede">연소 반응식을 맞추려면 탄소, 수소를 맞춘 다음 O<sub>2</sub>가 홀로 나오므로 산소를 마지막에 맞춥니다. O<sub>2</sub>에는 분수를 쓸 수 있고, 식 전체를 두 배로 할 수도 있습니다.</p>
      <p><b>예.</b> 휘발유의 모형인 옥테인 C<sub>8</sub>H<sub>18</sub>입니다. 탄소 여덟 개는 8CO<sub>2</sub>를, 수소 열여덟 개는 9H<sub>2</sub>O를 줍니다. 생성물에는 산소 원자가 16 + 9 = 25개 있으므로 12½ O<sub>2</sub>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>그림은 산소 공급이 제한된 불꽃의 간단한 모형을 따릅니다. 산소는 먼저 수소에 가고, 다음에 탄소를 CO로 만들고, 그다음에야 CO를 CO<sub>2</sub>로 만듭니다. 옥테인 1 mol당 O<sub>2</sub>가 ${M.OCT_CO} mol 아래이면 일부 탄소가 그을음으로 남고, ${M.OCT_CO}와 ${M.OXY.hi} 사이에서는 CO와 CO<sub>2</sub>가 탄소를 나누어 가지며, ${M.OXY.hi}에서는 연소가 완전합니다.</p>
      <p>실제 불꽃은 세 생성물이 모두 섞여 있지만 경향은 같습니다. 산소가 적을수록 CO와 그을음이 많아집니다. 그래서 엔진과 난방기는 공기가 남도록 태우게 조정됩니다.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "공급된 산소량에 따른 생성물",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "화석 연료", sub: "석탄, 원유, 천연가스",
    body: `
      <p class="lede">석탄, 원유, 천연가스는 <b>화석 연료</b>입니다. 수백만 년 전에 묻힌 생물의 잔해가 공기 없이 열과 압력을 받아 변한 것입니다. 오래전 광합성이 햇빛에서 붙잡아 둔 에너지를 저장하고 있습니다.</p>
      <ul><li><b>석탄</b>은 늪의 육상 식물에서 만들어졌습니다. 대부분 탄소이고 수소, 산소, 황, 질소가 조금 들어 있습니다.</li>
      <li><b>원유</b>는 바다의 플랑크톤에서 만들어졌습니다. 탄화수소의 혼합물이며, 분별 증류로 휘발유, 등유, 경유 같은 연료로 분리합니다.</li>
      <li><b>천연가스</b>는 석유와 같은 방식으로 만들어졌고 석유와 함께 발견됩니다. 대부분 메테인입니다.</li></ul>
      <p>이들은 <b>재생 불가능</b>합니다. 우리가 쓰는 속도보다 만들어지는 속도가 훨씬 느리기 때문입니다. 장점은 높은 비에너지, 운반이 쉬움(석유, 가스), 기존 기반 시설입니다. 단점은 배출되는 CO<sub>2</sub>, 석탄의 황에서 나오는 SO<sub>2</sub>와 불완전 연소로 생기는 CO 같은 오염, 채굴 과정의 환경 파괴입니다.</p>
      <p>석탄에서 석유, 가스로 갈수록 탄소 원자에 대한 수소 원자의 비가 커집니다. 그러면 에너지의 더 많은 부분이 CO<sub>2</sub>가 아니라 물을 만드는 데서 나오므로, 천연가스가 메가줄당 이산화 탄소를 가장 적게 내놓습니다(다음 페이지).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "세 가지 화석 연료",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "비에너지와 에너지 밀도", sub: "질량 1 kg당, 부피 1 L당",
    body: `
      <p class="lede">연료를 비교하는 데는 두 수치가 쓰입니다. <b>비에너지</b>는 단위 질량당 방출되는 에너지이고, <b>에너지 밀도</b>는 단위 부피당 방출되는 에너지입니다.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>예.</b> 옥테인: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, 밀도 ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>연료</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>수소는 비에너지가 ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>로 단연 가장 높지만, −253 °C로 액화해도 너무 가벼워서(${H2.rho} g cm<sup>−3</sup>) 에너지 밀도는 ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>에 불과하며 옥테인의 3분의 1에도 못 미칩니다. 여기서 메테인은 액화 천연가스로 계산했습니다. 기체 상태라면 둘 다 리터당 수백 배 낮아집니다.</p>
      <p>비에너지는 항공기와 로켓처럼 질량이 비싼 곳에서 중요하고, 에너지 밀도는 자동차 연료 탱크처럼 공간이 제한된 곳에서 중요합니다. 에탄올과 메탄올은 이미 산소를 포함하고 있어서 탄화수소보다 그램당 내놓는 에너지가 적습니다.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "질량당과 부피당 비교",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "이산화 탄소와 기후", sub: "모든 연료의 탄소는 어딘가로 갑니다",
    body: `
      <p class="lede">완전히 타는 연료의 탄소 원자는 모두 CO<sub>2</sub> 분자가 됩니다. 화석 연료를 태우면 수백만 년 동안 묻혀 있던 탄소가 수십 년 만에 대기로 돌아옵니다.</p>
      <p><b>예.</b> 메테인 1.00 kg을 태우면:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>따라서 메테인 1 kg당 CO<sub>2</sub>가 ${f(CO2KG, 2)} kg 생깁니다. 산소가 공기에서 오기 때문에 자기 질량보다 더 많습니다. 옥테인 1 L(${f(OCT_L, 2)} mol)는 ${f(OCT_CO2, 2)} kg을 만듭니다.</p>
      <p>연료를 공정하게 비교하려면 방출되는 에너지로 나눕니다. 그림은 메가줄당 CO<sub>2</sub>의 그램 수를 보여 줍니다. 석탄(탄소로 간주) ${f(M.co2PerMJ('c'), 0)}, 석유(옥테인으로 간주) ${f(M.co2PerMJ('oct'), 0)}, 천연가스(메테인) ${f(M.co2PerMJ('ch4'), 0)}. 탄소당 수소가 많을수록 에너지 단위당 CO<sub>2</sub>가 적습니다.</p>
      <p>CO<sub>2</sub>는 온실 기체입니다. 지구 표면이 내놓는 적외선을 흡수합니다. 그 농도는 산업화 이전 약 ${M.CO2_PRE} ppm에서 ${f(M.CO2_2023, 0)} ppm(2023년)으로 올랐고, 주로 화석 연료 연소 때문이며, 늘어난 흡수가 기후를 데우고 있습니다. 가스 시추공과 송유관 누출로 나오는 메테인은 분자당으로 보면 CO<sub>2</sub>보다 강력한 온실 기체입니다.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "메가줄당 이산화 탄소",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "바이오 연료", sub: "올해의 햇빛으로 만든 연료",
    body: `
      <p class="lede"><b>바이오 연료</b>는 작물, 목재, 폐기물 같은 살아 있는 물질로 만든 연료입니다. 그 에너지는 수백만 년 전이 아니라 최근에 광합성을 통해 햇빛에서 왔습니다.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>엽록소가 빛을 흡수하고, 에너지는 포도당에 저장됩니다. 그다음 효모가 산소 없이 포도당을 발효시켜 에탄올을 만듭니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>그림에서 탄소를 따라가 보세요. CO<sub>2</sub> 분자 여섯 개가 포도당 하나로 들어가고, 발효가 둘을 돌려주며, 에탄올 분자 둘을 태우면 넷이 돌아옵니다. 원칙적으로 이 연료는 <b>탄소 중립</b>입니다. 식물이 가져간 만큼을 돌려줍니다.</p>
      <p>실제로는 재배, 수확, 비료 주기, 발효, 증류에 모두 에너지가 들고 그 에너지가 화석 연료에서 오는 경우가 많아서, 절감 효과는 더 작습니다. 바이오 연료 작물은 토지와 물을 두고 식량 작물과도 경쟁합니다. 바이오디젤과 바이오가스(부패하는 폐기물에서 나오는 메테인)도 바이오 연료입니다. 에탄올의 비에너지 ${f(M.specE('eth'))} MJ kg<sup>−1</sup>는 휘발유보다 낮아서 휘발유에 섞어 쓰는 경우가 많습니다.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "공기 중에서 와서 다시 공기 중으로",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "연료 전지", sub: "불꽃 없이 연료에서 얻는 전기",
    body: `
      <p class="lede"><b>연료 전지</b>는 연료의 화학 에너지를 전기 에너지로 직접 바꿉니다. 연료와 산화제가 계속 공급되어 서로 다른 전극에서 반응하므로 타지 않습니다.</p>
      <p>산성 전해질(양성자 교환막)을 쓰는 수소 연료 전지에서는 수소가 <b>산화 전극</b>(음극)에서 산화되고 산소가 <b>환원 전극</b>(양극)에서 환원됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>전자는 외부 회로를 따라 이동하며 전등에서 일을 하고, H<sup>+</sup> 이온은 막을 통해 이동합니다. 알칼리성 전해질에서는 OH<sup>−</sup> 이온이 대신 전하를 나릅니다. H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup>, O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>생성물은 물뿐이며, 수소 1 kg당 ${f(M.H2O_PER_KG_H2, 2)} kg입니다. 연료 전지는 에너지의 많은 부분을 폐열로 바꾸는 엔진에서 연료를 태우는 것보다 효율이 높습니다. 하지만 수소는 대부분 아직도 천연가스로 만들고, 에너지 밀도에서 보듯 저장하기도 어렵습니다.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "수소 연료 전지",
  },
  {
    kicker: "반응성 1.3 · IB 화학", title: "메탄올 연료 전지", sub: "분자당 전자 여섯 개를 내놓는 액체 연료",
    body: `
      <p class="lede">직접 메탄올 연료 전지는 액체 연료를 씁니다. 수소보다 저장하고 운반하기 쉽습니다. 메탄올은 산화 전극에서 물과 반응합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>산화 전극 반쪽 반응식을 쓰려면 탄소의 수를 맞추고, 물을 더해 산소를 맞추고, H<sup>+</sup>를 더해 수소를 맞춘 다음, 전자를 더해 전하를 맞춥니다. 탄소의 산화수는 메탄올에서 −2이고 CO<sub>2</sub>에서 +4이므로, 분자당 전자 여섯 개입니다. H<sub>2</sub>는 둘입니다.</p>
      <p><b>예.</b> 메탄올 1.00 mol은 전자 ${M.E_PER.meoh} mol를 회로에 흘리며, 전하량은 ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C입니다.</p>
      <p>수소 전지와 달리 메탄올 전지는 CO<sub>2</sub>를 내놓습니다. 전체 반응은 메탄올을 태우는 것과 같아서 최대 몰당 ${f(-MEOH.dHc, 0)} kJ을 내놓으며, 전지에서는 그 많은 부분이 열이 아니라 전기 에너지가 됩니다.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "메탄올 연료 전지",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "메테인 분자 하나와 산소 분자 둘: 결합이 끊어지고 원자가 다시 결합해 이산화 탄소와 물 분자 둘이 됩니다.", facts: () => [['ΔH', `CH₄ 1 mol당 ${f(CH4.dHc, 0)} kJ`], ["탄소의 종착지", 'CO₂']] },
  incomplete: { text: "메테인 분자 둘과 산소 분자 셋뿐: 탄소가 일산화 탄소에서 멈춥니다.", facts: () => [['released', `CH₄ 1 mol당 ${f(M.Q_CO, 0)} kJ`], ["탄소의 종착지", 'CO']] },
  heatOut: { text: "메테인 1 mol을 태울 때 나오는 에너지를 그린 것: 불완전 연소에서는 더 짧습니다.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["CO로", `${f(M.Q_CO, 0)} kJ`], ["그을음으로", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "옥테인 1 mol당 그을음으로 남는 탄소의 몰수: O₂ 4½ mol에서는 8 전부, 8½부터는 0.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "일산화 탄소의 몰수: O₂ 8½ mol이 공급될 때 8로 최대.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "이산화 탄소의 몰수: O₂ 8½ mol에서 늘기 시작해 12½에서 8, 완전 연소.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "옥테인 1 mol당 공급되는 산소: 4½에서 12½까지 갔다가 되돌아옵니다.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "석탄: 늪에 묻힌 식물에서 만들어졌으며 대부분 탄소.", facts: () => [["다음으로 간주", "탄소, ΔHc −394 kJ/mol"], ["비에너지", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "원유: 바다의 플랑크톤에서 온 탄화수소의 혼합물이며 분별 증류로 분리.", facts: () => [["다음으로 간주", "옥테인, C₈H₁₈"], ["비에너지", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "천연가스: 대부분 메테인이며 석유와 함께 발견되는 경우가 많습니다.", facts: () => [["다음으로 간주", "메테인, CH₄"], ["비에너지", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "열 1 MJ당 방출되는 CO₂의 그램 수: 연료 1 mol의 탄소 × 44.01 g을 방출되는 에너지로 나눈 값.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "연료 다섯 가지를 비에너지(가로)와 에너지 밀도(세로)로 놓았습니다(액체 기준).", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "원점과 연료를 지나는 직선: MJ/L = MJ/kg × kg/L이므로 기울기가 연료의 밀도입니다.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "표시가 지금 놓여 있는 연료.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["비에너지", `${f(M.specE(k))} MJ/kg`], ["에너지 밀도", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "광합성: CO₂와 물로 만든 포도당에 빛에너지가 저장됩니다.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "효모의 발효, 산소 없이: 포도당에서 에탄올로, 탄소 여섯 개 중 둘이 CO₂로 나옵니다.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "에탄올을 태우면 나머지 탄소 넷이 CO₂로 돌아옵니다.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "순환을 따라 도는 탄소 원자 여섯 개. 빨간 산소는 탄소가 CO₂에 있을 때 나타납니다.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["흡수하고, 되돌려 줍니다", '6, 2 + 4']] },
  h2Cell: { text: "수소 연료 전지: 막 양쪽에 전극 둘.", facts: () => [["산화 전극(−)", "H₂ → 2H⁺ + 2e⁻"], ["환원 전극(+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "직접 메탄올 연료 전지: 메탄올과 물이 산화 전극으로 들어가고 CO₂가 나옵니다.", facts: () => [["산화 전극(−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["환원 전극(+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "산화 전극에서 나온 전자는 외부 회로를 따라 흘러 전등을 켜고 환원 전극으로 갑니다.", facts: () => [["H₂당", `${M.E_PER.h2} e⁻`], ["CH₃OH당", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "전해질: H⁺ 이온을 산화 전극에서 환원 전극으로 나르고 전자는 막아서, 전자는 회로를 돌아가야 합니다.", facts: () => [['carries', "H⁺(산성), 또는 반대로 OH⁻(알칼리성)"]] },
  fuelIn: { text: "전지가 작동하는 동안 연료는 산화 전극으로, 산소는 환원 전극으로 계속 들어옵니다.", facts: () => [] },
  products: { text: "물은 환원 전극에서 나가고, 메탄올 전지는 산화 전극에서 CO₂도 내놓습니다.", facts: () => [["H₂ 1 kg당 물", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
