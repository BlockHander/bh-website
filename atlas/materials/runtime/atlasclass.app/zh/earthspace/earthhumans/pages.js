// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "第8章", title: "地球与人类活动", sub: "资源、灾害与可持续的生活",
    body: `
      <p class="lede">人们依赖地球提供水、土壤、燃料和金属,与它的地震、洪水和风暴共处,同时也反过来改变着它。${M.POP[2][0]} 年,世界人口超过了 ${M.POP[2][1]} 十亿。</p>
      <p>图中剖开了一幅景观,显示是什么把人们吸引到一个地方:提供用水和交通的河流、河漫滩上肥沃的土壤、地下的地下水,以及岩石中的煤和金属矿石。</p>
      <p>本章讲资源和灾害如何决定人们住在哪里,如何权衡不同的能源,如何建模判断对某种资源的利用能否持续,以及人们如何减小对地球各系统的影响。</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "人们聚居在哪里附近",
  },
  {
    kicker: '8.1', title: "资源决定我们住在哪里", sub: "水、土壤、能源和矿物",
    body: `
      <p class="lede"><b>自然资源</b>是人们从地球获取的物质。有些在人类的时间尺度上是<b>可再生的</b>(淡水、土壤、木材、鱼、阳光、风);另一些是<b>不可再生的</b>,要经过数百万年才能形成(煤、石油、天然气、金属矿石)。</p>
      <p><b>首先是水和土壤。</b>最早的城市都沿河发展起来:尼罗河、底格里斯河和幼发拉底河、印度河、黄河。河流提供淡水和交通,河水泛滥又沉积下肥沃的土壤(图中的深色层)。火山土壤同样肥沃,这就是活火山的山坡上挤满农场的原因。</p>
      <p><b>资源分布不均</b>,因为形成它们的地质条件分布不均。煤由被埋在特定地点和年代的沼泽植物形成;石油和天然气由被埋在沉积盆地中的海洋浮游生物形成。许多金属矿石,如铜和金,是由板块边界处岩浆周围的热流体富集而成的,所以矿业城镇集中在山脉带。地下水聚集在称为<b>含水层</b>的多孔岩层中。</p>
      <p><b>利用资源会改变土地。</b>抽取含水层中水的速度超过降雨补给的速度,会降低地下水位,并可能使地面下沉。采矿留下矿坑和废石;在河上修坝则截留了曾经使河漫滩得到更新的沉积物。</p>
      <p><b>与灾害共处。</b>吸引人们的那些地方也可能很危险:肥沃的河漫滩会被洪水淹没,海岸面临风暴和海平面上升,火山的山坡会喷发。人们在哪里定居,是在资源与风险之间的权衡(第 8.2 页)。</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "人们聚居在哪里附近",
  },
  {
    kicker: '8.2', title: "自然灾害", sub: "地震、火山喷发、洪水和风暴",
    body: `
      <p class="lede">当一种<b>自然灾害</b>袭击人类居住的地方时,它就成了灾难。灾害无法阻止,但可以通过人们在哪里建造、怎样建造来降低风险。</p>
      <p><b>测量地震。</b>地震<b>震级</b>是一种对数标度。每升高一整级,地震图上的地面运动大约增大为 ${M.AMP_STEP}×,释放的能量大约增大为 ${k(M.ENERGY_STEP)}×(图中的立方体,每个的体积约为前一个的 ${k(M.ENERGY_STEP)} 倍):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>图中的地震图显示了这一点:在 8 级地震摆动得冲出图外的标度上,6 级地震几乎只是微微晃动。全世界每年大约有 ${M.PER_YEAR.m7} 次 7 级或以上的地震,约有 ${M.PER_YEAR.m8} 次 8 级或以上的地震。有记录以来最大的一次是 ${M.QUAKES[0].name} 年(震级 ${M.QUAKES[0].m});${M.QUAKES[1].name} 年的地震(震级 ${M.QUAKES[1].m})引发了海啸,造成约 18,000 人死亡。</p>
      <p><b>灾害在哪里发生</b>取决于地球的各个系统。大多数地震和火山位于板块边界上(第 5 章)。飓风在温暖的热带海洋上形成。洪水则随着河谷里的大雨和融雪而来。</p>
      <p><b>降低风险。</b>建筑规范和基础隔震装置使建筑物在地震中屹立不倒。灾害地图使住宅远离河漫滩和断层线。预警系统(地震仪、海啸浮标、卫星风暴追踪)为撤离争取时间。</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "6 级、7 级和 8 级的地震",
  },
  {
    kicker: '8.3', title: "权衡能源的选择", sub: "成本、收益与风险",
    body: `
      <p class="lede">每一种发电方式都有成本、收益和风险。要公平地比较它们,就要把每种能源的整个生命周期都算进去:开采或种植燃料、建造电厂、运行电厂,以及事后的清理。</p>
      <p><b>整个生命周期的温室气体</b>(IPCC AR5,每千瓦时电的二氧化碳当量中位数,单位为克;见图):</p>
      <table class="data">
        <tr><th>来源</th><th>每 kWh 的 g CO₂e</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>对于一个假想每年用电 ${k(M.HOME_KWH)} kWh 的家庭,用煤发电会向空气中排放约 ${F(M.homeTonnes(L.coal.g))} 吨二氧化碳当量,而用风电约为 ${F(M.homeTonnes(L.wind.g), 2)} 吨:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>其他需要权衡的事情。</b>燃煤还会释放损害健康的硫、烟尘和汞。天然气燃烧得更清洁,但会泄漏甲烷。太阳能和风能是清洁的,但随天气变化,所以需要储能或备用电源。水电会淹没山谷并阻断鱼类。核电稳定运行,碳排放很少,但会留下必须储存数千年的放射性废物。无论哪种能源,开采金属和燃料都会扰动土地。</p>
      <p><b>好的设计方案</b>会说明它的标准(成本、可靠性、安全性、环境影响)和限制条件,并对照所有这些来比较各种选项,而不是只看其中一项。</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "发电的全生命周期排放",
  },
  {
    kicker: '8.4', title: "为可持续性建模", sub: "对这种资源的利用能持续下去吗?",
    body: `
      <p class="lede">如果对资源的一种利用方式可以无限期地持续下去而不耗尽资源,它就是<b>可持续的</b>。在资源耗尽之前,可以用计算机模型来检验这一点。</p>
      <p><b>图中是一个模拟</b>,模拟一个渔场,数字是虚构的。海洋最多能容纳 ${M.FISH.K} 千吨鱼。每年鱼的存量增长</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>鱼少、能繁殖的少时,增长很小;海洋快满时,增长又变小。在一半满的时候增长最大,此时鱼补充的量为</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>这就是年复一年能够捕捞的最大数量。模型每年减去当年的捕捞量,一年一年地向前推进:</p>
      <ul>
        <li><b>每年捕捞 ${M.FISH.low}</b>(蓝色):存量下降,直到它的增长与捕捞量相当,然后在约 ${k(M.settle(M.FISH.low))} 千吨处趋于平稳。可持续。</li>
        <li><b>每年捕捞 ${M.FISH.high}</b>(红色):捕捞量始终多于鱼能补充的量,所以存量越缩越快,在第 ${M.collapseYear} 年耗尽。</li>
      </ul>
      <p>这是真实发生过的事:纽芬兰外海的大浅滩鳕鱼渔场崩溃,并在 1992 年关闭。同样的推理也适用于地下水、土壤和森林。人口增长提高了需求:${M.POP[0][0]} 年前后有 ${M.POP[0][1]} 十亿人,${M.POP[1][0]} 年有 ${M.POP[1][1]} 十亿人,${M.POP[2][0]} 年有 ${M.POP[2][1]} 十亿人(联合国)。</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "模拟的渔场",
  },
  {
    kicker: '8.5', title: "减小我们的影响", sub: "臭氧层如何在愈合",
    body: `
      <p class="lede">人类活动改变着地球的各个系统,而人们可以改变方向。臭氧层是最明显的成功例子。</p>
      <p><b>问题。</b>平流层高处的臭氧吸收了太阳有害紫外线的大部分。称为<b>氯氟烃</b>(CFCs)的化学品用于冰箱和喷雾罐,会飘到那里,被阳光分解并释放出氯。每个氯原子能破坏数千个臭氧分子。1985 年,科学家报告了南极上空存在一个深深的季节性臭氧“空洞”。</p>
      <p><b>解决办法。</b>${M.MONTREAL} 年,<b>《蒙特利尔议定书》</b>开始逐步淘汰氯氟烃,此后世界上每个国家都签署了它。平流层中的氯在 1990 年代末达到峰值,现在正在缓慢下降,因为氯氟烃在空气中能存留数十年(见图;示意)。预计臭氧层在世界大部分地区将在 ${M.RECOVER.rest} 年前后恢复到 1980 年的状态,北极上空为 ${M.RECOVER.arctic} 年,南极上空为 ${M.RECOVER.antarctic} 年(WMO/UNEP,2022)。</p>
      <p><b>其他成功的例子。</b>发电厂的脱硫装置和对硫排放的限制,减少了北美和欧洲的酸雨。去除汽油中的铅,降低了儿童血液中的铅含量。植树造林、更清洁的发动机和回收利用也能减小影响。</p>
      <p><b>各个系统是相互联系的</b>。一个系统的变化会波及其他系统:氯氟烃(由人制造)使大气中的臭氧变薄,让更多紫外线到达生物圈中的生物。燃烧化石燃料产生的二氧化碳使大气变暖,使水圈酸化,并改变动植物能生存的地方。对这些联系的模型和测量表明哪些解决办法会奏效。</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "臭氧空洞张开又闭合",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "一幅被剖开的景观:山脉、河谷和海岸。", facts: () => [] },
  soil: { text: "河漫滩土壤,每次洪水都使它更新:适合农场的肥沃土地。", facts: () => [] },
  aquifer: { text: "含水层:孔隙中含有地下水的多孔岩石。", facts: () => [] },
  seam: { text: "煤:沼泽植物的遗体,经数百万年被掩埋、压实而成。不可再生。", facts: () => [] },
  ore: { text: "金属矿石,由古老岩浆周围的热流体富集而成。不可再生。", facts: () => [] },
  ocean: { text: "海岸:渔业、港口和贸易,也有风暴和海平面上升。", facts: () => [] },
  town: { text: "资源汇集的城镇:淡水、肥沃的土壤、通往大海的通道。", facts: () => [] },
  river: { text: "一条河:水、交通、动力和肥沃的洪水,也有洪水的危险。", facts: () => [] },
  well: { text: "一口抽取地下水的井。抽水速度超过降雨补给含水层的速度,会降低地下水位。", facts: () => [] },
  // 8.2
  seismo: { text: "同一台地震仪记录 6 级、7 级和 8 级的地震:每升一级,摆动宽 10 倍。", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `${m} 级地震释放的能量,画成体积。`, facts: () => [["与 6 级相比", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}:全生命周期温室气体排放,从建造电厂、获取燃料,到运行和拆除。`, facts: () => [["每 kWh 的 g CO₂e", `${l.g}`], ["假想的家庭", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "全生命周期排放的中位数(IPCC AR5 WG3,附件 III)。", facts: () => [] },
  // 8.4
  capacity: { text: "海洋最多能支撑的鱼量(虚构的数字)。", facts: () => [['capacity', `${M.FISH.K} 千吨`]] },
  gentle: { text: "捕捞量少于存量能补充的量:存量趋于平稳。", facts: s => [['catch', `每年 ${M.FISH.low}`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "捕捞量多于存量所能补充的量:存量崩溃。", facts: s => [['catch', `每年 ${M.FISH.high}`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["耗尽于第", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "平流层中来自氯氟烃的氯(形状为示意):它一直上升到 1990 年代末,现在正在缓慢下降。", facts: () => [['peak', "1990 年代末"]] },
  protocol: { text: "1987 年签署的《蒙特利尔议定书》在全世界范围内逐步淘汰了氯氟烃。", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "南极上空平流层中的臭氧,它吸收有害的紫外线。", facts: () => [] },
  hole: { text: "每年南极春季张开的臭氧空洞(大小为示意)。", facts: () => [["回到 1980 年的水平", `about ${M.RECOVER.antarctic}`]] },
};
