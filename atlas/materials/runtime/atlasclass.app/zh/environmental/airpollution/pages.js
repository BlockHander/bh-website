// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "第 7 章", title: "大气污染", sub: "烟雾、逆温与酸雨",
    body: `
      <p class="lede">空气污染是指空气中任何浓度高到足以危害人类、其他生物或材料的物质。其中大部分来自燃料的燃烧：发电厂的煤炭，车辆中的汽油和柴油。</p>
      <p>图中，一座燃煤发电厂和一辆汽车释放出气体和颗粒物。有些在离开烟囱或排气管时就有害。另一些在空气中发生变化：在下风向，在阳光和潮湿空气中，二氧化硫变成硫酸液滴，二氧化氮则帮助生成臭氧（红色）。</p>
      <p>本章追踪这些污染物。它把污染物分为一次污染物和二次污染物，说明阳光如何形成光化学烟雾，一层暖空气如何把它困住，以及颗粒物和氡等室内污染物如何损害健康。然后讲到减少排放的装置和法律、酸雨和噪声。</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "来自发电厂和汽车的污染物",
  },
  {
    kicker: '7.1', title: "空气污染简介", sub: "一次污染物和二次污染物，以及《清洁空气法》",
    body: `
      <p class="lede"><b>一次污染物</b>是由自然或人为来源直接释放到空气中的污染物。<b>二次污染物</b>是一次污染物彼此反应，或与空气中的其他物质（如水、氧气或阳光）反应而形成的。</p>
      <p><b>燃烧化石燃料。</b>燃煤会释放二氧化碳、二氧化硫、汞等有毒金属以及颗粒物。燃烧任何化石燃料都会释放氮氧化物 (NO<sub>x</sub>)、一氧化碳、碳氢化合物和颗粒物。二氧化硫来自燃料中的硫：首先是煤，其次是柴油。</p>
      <p>氮氧化物导致臭氧和光化学烟雾，并在大气中转化为硝酸，造成酸雨。图中，NO<sub>2</sub> 在下风向变成臭氧 (O<sub>3</sub>)，SO<sub>2</sub> 变成硫酸 (H<sub>2</sub>SO<sub>4</sub>)：两者都是二次污染物。</p>
      <table class="data">
        <tr><th>污染物</th><th>类别</th><th>主要来源</th></tr>
        <tr><td>CO<sub>2</sub>、CO</td><td>一次</td><td>化石燃料和木材的燃烧</td></tr>
        <tr><td>SO<sub>2</sub></td><td>一次</td><td>煤、柴油；火山</td></tr>
        <tr><td>NO<sub>x</sub></td><td>一次</td><td>车辆、发电厂；闪电</td></tr>
        <tr><td>颗粒物</td><td>一次</td><td>燃烧、扬尘；野火</td></tr>
        <tr><td>近地面的 O<sub>3</sub></td><td>二次</td><td>阳光下的 NO<sub>x</sub> 和 VOC</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>、HNO<sub>3</sub></td><td>二次</td><td>SO<sub>2</sub> 和 NO<sub>x</sub> 与水和氧气</td></tr>
      </table>
      <p><b>《清洁空气法》</b>（${M.CAA_YEAR}）授权美国环境保护署 (EPA) 为六种<b>基准污染物</b>制定空气质量标准：${M.CRITERIA.join(', ')}。根据该法，EPA 逐步停止了汽油中的铅，1980 年至 2023 年间，美国空气中的铅下降了约 ${pct(M.LEAD_DROP)}。</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "一次污染物和二次污染物",
  },
  {
    kicker: '7.2', title: "光化学烟雾", sub: "氮氧化物、VOC 和阳光生成臭氧",
    body: `
      <p class="lede"><b>光化学烟雾</b>是氮氧化物和挥发性有机化合物在高温和阳光下反应形成的。它的主要产物是近地面的臭氧，以及过氧乙酰硝酸酯 (PAN) 等其他刺激性物质。</p>
      <p><b>挥发性有机化合物</b> (VOC) 是在室温下挥发的含碳化合物：汽油、甲醛、油漆溶剂。树木是天然来源。</p>
      <p><b>反应过程。</b>阳光（波长小于约 ${M.WAVE.NO2} nm）使二氧化氮分裂，游离的氧原子与一个 O<sub>2</sub> 分子结合：</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>仅凭这一步，生成的臭氧很少，因为 NO 破坏臭氧的速度与臭氧生成的速度一样快（上方通道）：</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>有 VOC 时，阳光产生 VOC 自由基 (RO<sub>2</sub>)，它们在不消耗臭氧的情况下把 NO 转回 NO<sub>2</sub>（下方通道）。循环每转一圈，现在都会留下一个臭氧分子，于是臭氧不断累积。</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>地点和时间。</b>烟雾在车辆众多的城市中最严重，出现在炎热、晴朗、无风的日子。它会引起呼吸系统问题，加重哮喘，刺激眼睛，并损害植物叶片，降低作物产量。减少氮氧化物和 VOC 的排放可以减轻烟雾。</p>
      <p>平流层高处的臭氧保护生命免受紫外线伤害（第 9 单元）。在近地面，同一种分子却是污染物。</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "臭氧的生成与消解",
  },
  {
    kicker: '7.2', title: "烟雾弥漫的一天", sub: "早晨是 NO，下午是臭氧",
    body: `
      <p class="lede">在晴朗的日子里，城市中光化学烟雾的各种污染物先后达到峰值。</p>
      <p>该图是一个具有典型形状的假设夏日。来自排气管的<b>一氧化氮</b> (NO) 在早高峰时达到峰值，大约在 ${hr(M.PEAK.NO)}。随着它与空气中的氧气反应，<b>二氧化氮</b>在几小时后达到峰值，大约在 ${hr(M.PEAK.NO2)}。随着阳光增强和 NO<sub>2</sub> 的累积，<b>臭氧</b>不断增加，在午后达到峰值，大约在 ${hr(M.PEAK.O3)}，这里为 ${M.O3_PEAK} ppb，高于 EPA 的标准 ${M.O3_STD} ppb。</p>
      <p>日落后不再生成臭氧，傍晚的 NO 会破坏剩下的臭氧 (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>)，所以臭氧在夜间下降。</p>
      <p>夏季的臭氧水平高于冬季，因为有更多的阳光和热量来驱动反应。</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "一天中的烟雾",
  },
  {
    kicker: '7.3', title: "逆温", sub: "暖空气覆盖冷空气，困住污染物",
    body: `
      <p class="lede">通常，空气随高度降温，平均每千米约 ${I.lapse} °C。地面受热的空气上升，把污染物带上去并分散开。</p>
      <p>在<b>逆温</b>中，近地面的这一梯度反转：地表的空气比其上方的空气更冷。冷空气比暖空气密度大，所以无法穿过暖空气层上升，暖空气层就像一个盖子。烟雾和颗粒物被困在近地面，人们就在那里呼吸它们。</p>
      <p>在图中的假设剖面里，当地面为 ${F(M.T_SURF, 0)} °C、${I.top} m 高处的空气为 ${F(M.T_TOP)} °C 时，逆温最强：上方更暖。烟升到逆温层顶部就不再升高。当逆温减弱，剖面倾斜回去，烟就能自由上升。</p>
      <p><b>成因。</b>在晴朗无风的夜晚，地面迅速散热，使与它接触的空气变冷。冷空气还会流入山谷。位于山谷或群山环绕的盆地中的城市，如洛杉矶、墨西哥城和盐湖城，经常出现逆温。阳光使地面变暖，或者风，会把逆温破坏。</p>
      <p><b>影响。</b>被困住的污染会引起呼吸系统问题。${M.LONDON.year} 年 12 月，伦敦的一次逆温使煤烟滞留在城市上空 ${M.LONDON.days} 天，约有 ${k(M.LONDON.deaths)} 人死亡。</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "逆温",
  },
  {
    kicker: '7.4', title: "大气中的 CO₂ 与颗粒物", sub: "天然来源、PM₁₀ 和 PM₂.₅，以及霾",
    body: `
      <p class="lede">二氧化碳和颗粒物既通过自然途径也通过人类活动进入空气。</p>
      <p><b>二氧化碳</b>天然来自细胞呼吸、分解作用和火山喷发；人类则通过燃烧化石燃料和森林来增加它。在冒纳罗亚，${M.CO2PPM.year} 年的平均值为 ${M.CO2PPM.now} ppm，而工业革命前约为 ${M.CO2PPM.pre} ppm。</p>
      <p><b>颗粒物</b> (PM) 是悬浮在空气中的固体或液体颗粒。天然来源包括尘土、海盐、花粉、火山灰和野火烟雾；人为来源包括燃烧煤、柴油和木材，建筑施工和农业。</p>
      <p>颗粒物按直径分组。<b>PM<sub>10</sub></b> 为 ${M.PM.pm10} µm 或更小，会滞留在鼻、喉和上呼吸道。<b>PM<sub>2.5</sub></b> 为 ${M.PM.pm25} µm 或更小，能深入肺部甚至血液，引起呼吸系统疾病和心脏病。</p>
      <p>图中将它们与一根人类头发按比例并排绘出，头发的直径约为 ${M.PM.hair} µm。头发的横截面面积是 PM<sub>2.5</sub> 颗粒的 ${M.HAIR_PM25} 倍，而一个 PM<sub>10</sub> 颗粒的体积是 PM<sub>2.5</sub> 颗粒的 ${M.PM10_PM25_VOL} 倍。</p>
      <p><b>霾。</b>颗粒物吸收并散射阳光，所以充满颗粒物的空气看起来灰蒙蒙的，能见度下降。到达地面和地面植物的光也变少。</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "按比例的颗粒物与霾",
  },
  {
    kicker: '7.5', title: "室内空气污染物", sub: "氡、一氧化碳、VOC、铅和石棉",
    body: `
      <p class="lede">室内空气可能比室外空气污染更严重：人们大部分时间待在室内，污染物在空气不流通的地方积聚。</p>
      <p><b>天然来源</b>包括氡、霉菌和灰尘。<b>人为来源</b>包括隔热材料（旧建筑中的石棉）、家具、镶板、地毯和胶水中的甲醛等 VOC，以及旧油漆（${M.LEAD_PAINT} 年在美国住宅中被禁用）和旧水管中的铅。</p>
      <p>来自炉灶、炉子和室内燃烧的<b>一氧化碳</b>是一种<b>窒息性气体</b>：它与血红蛋白的结合比氧气更牢固，所以血液携带的氧气减少。它没有颜色也没有气味；可以用探测器报警。</p>
      <p>在发展中国家，许多家庭在通风不良的室内用木柴、木炭、粪便或煤炭做饭和取暖，使空气中充满一氧化碳和颗粒物。世界卫生组织估计，${M.WHO_HH.year} 年这种家庭空气污染造成了每年约 ${M.WHO_HH.deaths} million 人死亡。</p>
      <p><b>氡-222</b> 是一种放射性气体，由某些岩石和土壤中的铀衰变产生。它穿过土壤向上移动，通过地基和墙壁的裂缝、管道周围的缝隙，或溶解在井水中进入住宅。吸入它会导致肺癌：在美国，氡是仅次于吸烟的第二大肺癌诱因，每年约有 ${k(R.deaths)} 人死亡。EPA 建议在达到 ${R.action} pCi/L 或更高时对住宅进行整治；室内平均水平为 ${R.indoor} pCi/L。</p>
      <p>图中，氡在地下室中积累到假设的 ${R.high} pCi/L，是行动水平的 ${R.high / R.action} 倍。然后一台风扇把楼板下的土壤气体抽出，从屋顶上方排出，水平降至 ${R.low} pCi/L。封堵裂缝和通风也有帮助。</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "地下室中的氡",
  },
  {
    kicker: '7.6', title: "空气污染物的减少", sub: "法律、节约、更清洁的燃料与催化转化器",
    body: `
      <p class="lede">减少空气污染的办法有：监管（排放限值和标准）、节约（少用燃料）、替代燃料，以及在废气离开排气管或烟囱之前就将其净化的装置。</p>
      <p><b>监管。</b>《清洁空气法》为基准污染物制定了标准。其 ${M.CAA_1990} 年修正案对发电厂的二氧化硫排放设定了上限，并允许它们交易配额（总量控制与交易）。<b>节约</b>：公共交通、拼车、高效的车辆和建筑。<b>替代燃料</b>：天然气、低硫燃料、可再生电力。</p>
      <p>加油枪上的<b>油气回收喷嘴</b>可以捕获给汽车加油时从油箱中逸出的油气，即 VOC。</p>
      <p><b>催化转化器</b>安装在车辆的排气管中。铂、钯和铑涂在表面积巨大的陶瓷蜂窝体上。在这个表面上，一氧化碳、氮氧化物和未燃烧的碳氢化合物转化为二氧化碳、氮气、氧气和水：</p>
      <table class="data">
        <tr><th>进入的污染物</th><th>催化剂上的反应</th></tr>
        <tr><td>一氧化碳</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>一氧化氮</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>碳氢化合物（这里是甲烷）</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>催化剂加快反应而自身不被消耗。铅会包覆并损坏它，所以从 ${M.UNLEADED} 年起，美国装有催化转化器的汽车需要使用无铅汽油。</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "催化转化器",
  },
  {
    kicker: '7.6', title: "净化烟囱排放", sub: "静电除尘器和洗涤塔",
    body: `
      <p class="lede">燃煤发电厂的烟道气在离开烟囱之前，要分阶段净化。</p>
      <p><b>静电除尘器</b>利用电荷去除颗粒物。导线使气体中的颗粒带电；带相反电荷的板吸引它们。板子被不时敲击，灰烬落入料斗。除尘器能去除 ${pct(M.ESP.eff)} 或更多的颗粒物，但不能去除气体。</p>
      <p><b>洗涤塔</b>从废气流中去除颗粒物或气体。在<b>湿式洗涤塔</b>中，石灰石浆液喷雾吸收二氧化硫：</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>亚硫酸钙被氧化成石膏，可以出售用于制造石膏板。湿式石灰石洗涤塔可捕获 ${pct(M.ESP.scrub)} 或更多的 SO<sub>2</sub>；图中每 ${M.ESP.gas} 个分子中有 ${M.ESP.gas - 1} 个被捕获。<b>干式洗涤塔</b>则喷入干燥的石灰或石灰石粉末。</p>
      <p>也可以在燃烧前降低硫含量，办法是选用低硫煤或对煤进行洗选。降低燃料的燃烧温度可以减少氮氧化物。</p>
      <p>这些装置都不能去除二氧化碳：CO<sub>2</sub> 是碳燃烧的主要产物，而不是杂质。</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "除尘器与洗涤塔",
  },
  {
    kicker: '7.7', title: "酸雨", sub: "硫氧化物和氮氧化物以酸的形式落回地面",
    body: `
      <p class="lede">酸雨和酸沉降来自大气中的氮氧化物和硫氧化物，来源有人为的，也有自然的。</p>
      <p>氮氧化物来自机动车和燃煤发电厂；二氧化硫主要来自燃煤发电厂。火山和闪电也有少量贡献。在空气中，它们与水和氧气反应，形成硫酸 (H<sub>2</sub>SO<sub>4</sub>) 和硝酸 (HNO<sub>3</sub>)，以雨、雪和雾的形式落下，或以干颗粒的形式沉降。高烟囱和风会把它们带到很远的地方，所以酸沉降主要影响燃煤发电厂的下风向地区。</p>
      <p><b>酸性有多强。</b>洁净的雨水略呈酸性，pH 约为 ${A.clean}，因为 CO<sub>2</sub> 溶解形成碳酸。pH 低于 ${A.clean} 的雨是酸雨。pH 是对数标度：pH 为 ${A.rain} 的雨，其氢离子浓度是洁净雨水的 10<sup>${F(A.clean - A.rain)}</sup>，约 ${Math.round(M.H_RATIO)} 倍。</p>
      <p><b>影响。</b>酸沉降使土壤和湖泊酸化。它把钙和镁从土壤中淋溶出去，并释放出损害鱼鳃和植物根系的铝。许多物种无法在酸化的湖泊中生存：在 pH 为 ${A.eggs} 时，大多数鱼卵无法孵化。酸还会腐蚀建筑物、雕像（尤其是石灰岩和大理石）和金属。</p>
      <p><b>基岩很重要。</b>石灰岩（碳酸钙）能中和酸，所以位于石灰岩之上的湖泊保持接近中性：</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>花岗岩之上的湖泊没有这样的缓冲。在图中的假设风暴里，石灰岩湖的 pH 从 ${F(A.limeA)} 降到 ${F(A.limeA - A.dropA)}，而花岗岩湖则从 ${F(A.graniteB)} 降到 ${F(A.graniteB - A.dropB)}，鱼类消失。洗涤塔、低硫燃料和对 SO<sub>2</sub> 的 ${M.CAA_1990} 上限可以减少酸雨；向湖中加石灰只是治标。</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "两个湖泊上的酸雨",
  },
  {
    kicker: '7.8', title: "噪声污染", sub: "分贝、听力与野生动物",
    body: `
      <p class="lede"><b>噪声污染</b>是指高到足以造成生理压力和听力损失的声音。</p>
      <p><b>来源。</b>在城市中：交通运输（车辆、飞机、火车）、建筑施工，以及家庭和工业活动。</p>
      <p><b>分贝。</b>声级以分贝 (dB) 为单位，采用对数标度：每增加 10 dB，声强就是原来的十倍，大约增加 3 dB 就是原来的两倍。NIOSH 建议在 ${N.hours} 小时内平均不超过 ${N.limit} dBA，且高于此值每增加 ${N.ex} dB，时间减半。</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>距离。</b>小声源发出的声音在不断扩大的球面上扩散，所以距离每增加一倍，声级下降约 ${F(M.PER_DOUBLE, 0)} dB。图中，一台风镐在 ${N.r0} m 处为 ${N.L0} dB（假设数据）：每天只有 ${Math.round(M.safeHours(N.L0) * 60)} 分钟是安全的。它在 ${F(M.R_LIMIT)} m 处降到 ${N.limit} dB，在 ${N.rMax} m 处降到 ${F(M.level(N.rMax), 0)} dB。</p>
      <p><b>对野生动物的影响。</b>噪声使动物承受压力，掩盖它们用来交流或捕猎的声音（鸟的鸣唱、蝙蝠的回声定位、鲸的叫声），损害听力，并可能改变迁徙路线。沿公路设置屏障、使用更安静的发动机以及分区规划可以减轻噪声。</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "声级与距离",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "燃煤会释放 CO₂、二氧化硫、氮氧化物、颗粒物以及汞等有毒金属。", facts: () => [['from', "煤的燃烧"]] },
  car: { text: "燃烧汽油或柴油会释放氮氧化物、一氧化碳、碳氢化合物和颗粒物。", facts: () => [['from', "燃料的燃烧"]] },
  sun1: { text: "阳光驱动将 NO₂ 转化为臭氧的反应,臭氧在下风向形成:臭氧是二次污染物。", facts: () => [] },
  co2: { text: "二氧化碳:燃烧任何含碳燃料的主要产物。既是一次污染物,也是温室气体。", facts: () => [['kind', 'primary']] },
  so2: { text: "二氧化硫,来自煤和柴油中的硫。在下风向被氧化成硫酸。", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "氮氧化物,由空气中的氮在燃烧温度下与氧结合而成。在阳光下会生成臭氧。", facts: () => [['kind', 'primary'], ['becomes', "O₃、HNO₃"]] },
  co: { text: "一氧化碳,来自不完全燃烧。它仍是一氧化碳:一次污染物。", facts: () => [['kind', 'primary']] },
  pm: { text: "颗粒物:直接排放的烟尘、灰分和液滴。", facts: () => [['kind', 'primary']] },
  sulf: { text: "硫酸液滴:SO₂ 在潮湿空气中被氧化而成。不是直接排放的,所以是二次污染物。", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "近地面臭氧:由 NO₂、氧气和阳光生成。二次污染物。", facts: () => [['kind', 'secondary'], ['from', "NOₓ、VOCs、阳光"]] },
  light: { text: `波长短于约 ${M.WAVE.NO2} nm 的阳光,能量足以把 NO₂ 分解为 NO 和一个氧原子。`, facts: () => [] },
  voc: { text: "由挥发性有机化合物产生的自由基。它把一个氧原子交给 NO,生成 NO₂,而不消耗臭氧。", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "没有 VOCs:NO₂ 分解,O 原子生成臭氧,NO 又把臭氧消耗掉。循环回到起点,没有净增臭氧。", facts: () => [["臭氧净增量", '0']] },
  laneB: { text: "有 VOCs:是自由基而不是臭氧把 NO 变回 NO₂,所以循环每转一圈就留下一个臭氧分子。", facts: () => [["臭氧净增量", "每个循环 +1"]] },
  dNO: { text: "汽车尾气中的一氧化氮:早高峰时最高。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "二氧化氮,由 NO 与氧气反应生成:在 NO 之后几小时达到峰值。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "臭氧:由 NO₂ 在阳光下生成,午后达到峰值,天黑后下降。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `美国环境保护署(EPA)的臭氧标准:8 小时平均 ${M.O3_STD} ppb。`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "阳光驱动臭氧的形成,所以臭氧白天上升,日落后下降。", facts: () => [] },
  normal: { text: `正常的温度分布:每升高一千米,气温下降约 ${I.lapse} °C。`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "当前的温度。曲线随高度增加向右倾斜的地方,空气向上变暖:这就是逆温。", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "山谷中的城镇:山丘阻止冷空气流走,所以逆温很常见。", facts: () => [] },
  warm: { text: "冷空气之上的暖层:像一个盖子,下方更冷更密的空气无法穿过它上升。", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "地面附近冷而密的空气,在晴朗无风的夜晚被地面冷却。", facts: () => [] },
  smoke: { text: "烟只有比周围空气暖时才会上升;在盖子之下,它向两侧扩散并滞留。", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "一根人的头发,与颗粒物按相同比例绘制。", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀:直径不超过 10 µm 的可吸入颗粒物,如灰尘和花粉。它们滞留在鼻、喉和上呼吸道。", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅:直径不超过 2.5 µm 的细颗粒物,主要来自燃烧。它们能到达肺的最深处。", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["头发的面积是这个的几倍", `${M.HAIR_PM25}`]] },
  haze: { text: "悬浮在空气中的颗粒物(未按比例)。它们吸收和散射光,我们看到的就是雾霾。", facts: () => [] },
  beam: { text: "阳光。遇到颗粒物的光线被散射到新的方向。", facts: () => [] },
  rock: { text: "花岗岩和一些页岩含有微量的铀,铀衰变产生镭,再产生氡。", facts: () => [["氡的半衰期", `${R.half} days`]] },
  soil: { text: "氡是气体,所以会沿着土壤孔隙向上移动。", facts: () => [] },
  house: { text: "房屋内的气压通常比土壤中略低,所以土壤气体被吸入室内。", facts: () => [] },
  crack: { text: "地板和墙壁的裂缝以及管道周围的缝隙,让氡进入地下室。", facts: () => [] },
  stove: { text: "炉灶、锅炉和取暖器中不完全燃烧产生的一氧化碳:一种窒息性气体。", facts: () => [] },
  sofa: { text: "甲醛和其他 VOCs 从胶水、压合板、软垫家具和地毯中挥发出来。", facts: () => [] },
  paint: { text: "旧油漆和旧水管中的铅会损害神经系统,对儿童尤其如此。", facts: () => [["美国住宅中已禁用", `${M.LEAD_PAINT}`]] },
  insul: { text: "旧隔热材料和瓷砖中的石棉纤维被吸入后,会引起石棉肺和肺癌。", facts: () => [] },
  fan: { text: "底板下减压:用一根管子和风扇把板下的土壤气体抽出,从屋顶上方排走。", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "氡-222:无色、无味、有放射性。吸入后,它的衰变会损伤肺组织。", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["行动水平", `${R.action} pCi/L`]] },
  conv: { text: "催化转化器:位于发动机和排气管之间,催化剂外面是一层钢壳。", facts: () => [] },
  honey: { text: "涂有铂、钯和铑的陶瓷蜂窝。它的许多通道为尾气提供了巨大的反应表面。", facts: () => [['catalysts', "Pt、Pd、Rh"]] },
  catIn: { text: "来自发动机:一氧化碳、一氧化氮和未燃烧的碳氢化合物。", facts: () => [] },
  catOut: { text: "排向排气管:二氧化碳、氮气、氧气和水蒸气。", facts: () => [] },
  esp: { text: "静电除尘器:导线使颗粒物带电,带相反电荷的极板把它们收集起来。", facts: () => [["已去除的颗粒物", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "集尘板吸引带电颗粒物。振打使灰层落入灰斗。", facts: () => [] },
  dust: { text: "飞灰:燃煤烟气中的颗粒物。", facts: () => [] },
  scrubber: { text: "湿式洗涤器:气体穿过石灰石浆液喷雾上升,浆液吸收 SO₂。", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "含有石灰石粉末(碳酸钙)的水滴。", facts: () => [] },
  so2s: { text: "来自煤中硫的二氧化硫。大部分被捕获,少量漏过。", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "烟囱排出剩下的气体:主要是 CO₂、水蒸气和氮气。", facts: () => [] },
  plantA: { text: "燃煤发电厂:SO₂ 的主要来源,也是 NOₓ 的重要来源。", facts: () => [] },
  cloud: { text: "在云中,SO₂ 和 NO₂ 与水和氧气反应,生成硫酸和硝酸。", facts: () => [] },
  rain: { text: "酸雨:pH 低于 5.6,即与 CO₂ 平衡时雨水的 pH。", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] 是洁净雨水的几倍", `约 ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "石灰岩上的湖:溶解的碳酸钙中和了酸。", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "花岗岩上的湖:缓冲能力很弱,所以酸会降低它的 pH。", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "石灰岩基岩:含碳酸钙,能与酸反应并中和酸。", facts: () => [] },
  granite: { text: "花岗岩基岩:风化缓慢,几乎不释放可缓冲酸的碳酸盐。", facts: () => [] },
  fishA: { text: "石灰岩湖中的鱼:水保持接近中性。", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "花岗岩湖中的鱼:随着 pH 下降,物种消失,pH 低于约 5 时,大多数鱼卵无法孵化。", facts: s => [['pH', ph(M.lakeB(s.c))], ["剩余的鱼", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `强噪声源:此例中在 ${N.r0} m 处为 ${N.L0} dB。`, facts: () => [["安全暴露时间", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "从声源向外扩散的波前。同样的声能随传播覆盖更大的面积,所以越远越安静。", facts: () => [["每增加一倍距离", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "声级与距离的关系,每一步距离加倍:一条直线,每步下降约 6 dB。", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `NIOSH 的建议限值:${N.hours} 小时 ${N.limit} dBA。红色区域内的声级高于该限值。`, facts: () => [["达到限值于", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "一位远离声源的听者。", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["安全时长", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} h 或更长`]]; } },
  bird: { text: "一只鸣禽:交通和机器噪声掩盖了它的歌声,配偶和对手更难听清。", facts: () => [['distance', `${N.bird} m`], ["那里的噪声", `${F(M.level(N.bird), 0)} dB`]] },
};
