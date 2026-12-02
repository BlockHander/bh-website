// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "天然气" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "低于煤"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "第 6 章", title: "能源资源与消费", sub: "我们的能源来自哪里，以及它的代价",
    body: `
      <p class="lede">人类所做的几乎一切都靠能量运转：家庭取暖的热、车辆的燃料、供照明和机器使用的电。本单元要问的是，这些能量来自哪里，使用它们会对环境造成什么影响。</p>
      <p>图中的这一柱是 2023 年世界的一次能源，${M.MIX_TOTAL} EJ，按比例绘制。深色的方块代表石油、煤炭和天然气，提供了其中约 ${pct(M.FOSSIL_SHARE)}。条形图显示了能源分配的不均：一个美国人的能源消费量大约是一个印度人的 ${Math.round(P[0].y1 / P[3].y1)} 倍。</p>
      <p>本章从不可再生资源与可再生资源的区别以及世界如何使用它们开始。然后依次讲述每一种能源：化石燃料及其开采和燃烧、核裂变、生物质能、太阳能、水电、地热、氢燃料电池和风能，每一种都有其利弊。最后讲到最便宜的能源：没有被使用的能量。</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "世界的能源",
  },
  {
    kicker: '6.1', title: "可再生资源与不可再生资源", sub: "固定的储量，或不断补充的流量",
    body: `
      <p class="lede">如果一种能源资源的数量固定，在人类的时间尺度上无法补充，它就是<b>不可再生</b>的。如果自然过程补充它的速度等于或接近我们使用的速度，它就是<b>可再生</b>的。</p>
      <p><b>不可再生。</b>煤、石油和天然气由埋藏了数百万年的生物形成；铀是在地球形成之前由恒星产生的。一旦被燃烧或裂变，它们所含的能量就消失了，转化为热和废物。图中，在一个循环里，煤层的 ${M.STOCK.blocks} 块煤中有 ${M.STOCK.mined} 块被开采完：煤层只会缩小。</p>
      <p><b>可再生。</b>有些可再生资源是<b>不会耗竭的</b>：阳光、风、流动的水、潮汐和地球内部的热，无论我们是否使用它们都存在。另一些是<b>可耗竭的</b>：木材和其他生物质可以再生，但前提是我们采伐的速度不快于它们再生的速度。图中的林地一次失去一棵树，并在下一棵被砍伐之前使它重新长出，所以保持稳定。如果砍伐得比再生更快，它就会像煤一样被耗尽。</p>
      <table class="data">
        <tr><th>类型</th><th>例子</th><th>限制因素</th></tr>
        <tr><td>不可再生</td><td>煤、石油、天然气、铀</td><td>地下的固定储量</td></tr>
        <tr><td>可再生，可耗竭</td><td>木材、用于制乙醇的作物、其他生物质</td><td>再生的速度</td></tr>
        <tr><td>可再生，不会耗竭</td><td>太阳能、风能、水电、潮汐能、地热</td><td>在何处、何时可以获得</td></tr>
      </table>
      <p>核能被算作不可再生，因为它的铀燃料是从固定的储量中开采出来的。</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "储量与流量",
  },
  {
    kicker: '6.2', title: "全球能源消费", sub: "谁用了多少，用的是什么",
    body: `
      <p class="lede">能源的使用并不是平均分配的。发达国家的人均能源消费量是发展中国家的许多倍，而世界上大部分能源仍然来自化石燃料。</p>
      <table class="data">
        <tr><th>人均一次能源</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>（Our World in Data，数据来自能源研究所《世界能源统计评论》。）${M.YEARS[1]} 年，一个美国人使用的能源约为一个印度人的 ${Math.round(P[0].y1 / P[3].y1)} 倍。随着经济转向服务业、效率不断提高，美国和德国的人均消费量下降了。在中国，它增长到约 ${F(P[2].y1 / P[2].y0, 1)} 倍，几乎达到德国的水平。</p>
      <p><b>发展提高需求。</b>发展中国家工业化时，会兴建工厂、电网和道路，购买汽车和家电，它们的能源使用（主要是化石燃料）随之攀升。随着世界工业化，总需求上升：2023 年世界一次能源达到创纪录的 ${M.MIX_TOTAL} EJ（艾焦，10<sup>18</sup> J），人均约 ${M.WORLD_GJ} GJ。</p>
      <table class="data">
        <tr><th>世界，2023 年</th><th>EJ</th><th>占比</th></tr>${mixRow}
      </table>
      <p>石油、煤炭和天然气合计提供了约 ${pct(M.FOSSIL_SHARE)}（能源研究所，2024 年）。</p>
      <p><b>人们的选择。</b>一个国家使用哪些能源以及如何使用，取决于<b>可获得性</b>（中国和印度的煤炭，挪威和巴西的水电）、<b>价格</b>以及<b>政府监管</b>：补贴、税收、能效标准和污染限制。</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "人均能源消费",
  },
  {
    kicker: '6.3', title: "燃料类型与用途", sub: "木材、泥炭、煤、石油和天然气",
    body: `
      <p class="lede">燃料储存着化学能，燃烧时以热的形式释放。人们使用哪种燃料，取决于有什么、价格如何以及用来做什么。</p>
      <p><b>木材</b>作为柴火或<b>木炭</b>（木材在空气很少的条件下加热，剩下的大部分是碳）燃烧。它在发展中国家被广泛使用，因为容易获得，常常可以免费拾取。</p>
      <p><b>泥炭</b>是浸水沼泽中部分分解的植物体，那里氧气太少，使它无法完全腐烂。干燥后可以燃烧。</p>
      <p><b>煤。</b>泥炭被埋在更多沉积物之下更深处，受到挤压和加热。水和其他化合物被驱走，碳得到浓缩：先是褐煤，然后是次烟煤和烟煤，最后是无烟煤。热、压力和埋藏深度决定煤的类型。煤阶越高，含碳越多，每千克释放的热量越多。</p>
      <table class="data">
        <tr><th>阶段</th><th>含碳量（EIA）</th><th></th></tr>${rankRows}
      </table>
      <p><b>天然气</b>主要是甲烷 (CH<sub>4</sub>)。它是燃烧最清洁的化石燃料：每单位能量释放的 CO<sub>2</sub> 比煤或石油少，几乎不含硫和颗粒物。</p>
      <p><b>原油</b>被炼制成用于特定用途的燃料：车辆用的汽油和柴油、喷气燃料、取暖油和沥青。它也可以从<b>焦油砂</b>中提取，焦油砂是黏土、沙、水和<b>沥青</b>（一种沉重的、像焦油一样的石油）的混合物，如加拿大的艾伯塔省；提取它需要大量能源和水，并破坏土地。</p>
      <p><b>热电联产</b>用一种燃料同时产生电和有用的热：发电厂的余热为附近的建筑物或工厂供暖，而不是被白白排掉。</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "由植物体形成煤",
  },
  {
    kicker: '6.4', title: "自然能源资源的分布", sub: "石油、天然气和煤为什么在它们所在的地方",
    body: `
      <p class="lede">煤、原油、天然气和金属矿石在地球上的分布并不均匀。它们出现在哪里，取决于各地区的<b>地质历史</b>。</p>
      <p><b>石油和天然气</b>由埋在海底泥中的浮游生物形成。经过数百万年，深处的热量把这种<b>烃源岩</b>中的有机物“烹煮”成石油和天然气。它们比水轻，穿过多孔岩石向上<b>运移</b>，直到被什么东西挡住。图中，石油（红色）从页岩中升起，进入多孔的砂岩，沿褶皱向上到达其顶部，被不透水的<b>盖层</b>挡住：这是一个<b>圈闭</b>。天然气聚集在最上面，然后是石油，再往下是水。</p>
      <p>所以只有四个条件同时具备的地方才有石油：富含生命的古海洋、深到足以将其“烹煮”的埋藏、容纳它的多孔岩石，以及上方的封盖。煤需要深埋的古沼泽。矿石形成于岩浆或循环热水使金属富集的地方。</p>
      <table class="data">
        <tr><th>已探明储量，截至 2020 年底</th><th colspan="3">占世界份额最大的</th></tr>${resTable}
      </table>
      <p>（《BP 世界能源统计年鉴》，2021 年。）仅中东一地就拥有世界已探明石油的 ${F(M.MIDEAST_OIL)}%。分布不均塑造了贸易和政治：没有储量的国家必须进口，价格随出口国发生的事件而波动。</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "一个油气圈闭",
  },
  {
    kicker: '6.5', title: "化石燃料", sub: "开采、燃烧与发电",
    body: `
      <p class="lede">燃烧化石燃料是与氧气的化学反应，释放能量并生成二氧化碳和水。以甲烷为例：</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>每燃烧 1 摩尔甲烷，释放 ${M.CH4_KJ} kJ。</p>
      <p><b>由热发电。</b>在发电厂里，燃料在锅炉下燃烧。热使水变成高压蒸汽，蒸汽推动<b>汽轮机</b>旋转，汽轮机带动<b>发电机</b>发电。然后蒸汽在冷凝器中冷却回水，再被泵回去循环。燃料的大部分能量以废热的形式离开：热耗率为 ${k(M.HEAT_RATE)} Btu 每 kWh 的发电厂，把其中 ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} 转化为电。</p>
      <p><b>开采。</b>煤从地下矿井或露天开采中挖出，后者要剥去煤层上方的土地。石油和天然气从井中抽出。</p>
      <p><b>水力压裂（fracking）</b>从页岩中释放天然气和石油，页岩的孔隙太紧密，气体无法流动。钻井先向下，再沿页岩水平钻进。约 ${M.FLUID.water}% 水、${M.FLUID.sand}% 砂和 ${M.FLUID.chem}% 化学品的液体（美国能源部）被高压泵入井下使岩石开裂；砂撑开裂缝，天然气沿井流出。一口井用水量的中位数约为 ${F(M.FLUID.gallons / 1e6)} million 加仑（EPA，2016 年）。</p>
      <p><b>它的风险。</b>水力压裂可能造成<b>地下水污染</b>：有缺陷的井套管或地表泄漏，会让甲烷、压裂液或含盐和金属的废水进入含水层。它还会从井、设备和储存在地表的返排水中向空气释放<b>挥发性有机化合物</b>（VOC），加重烟雾。它的废水注入地下深处，也曾引发小地震。</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "压裂与发电厂",
  },
  {
    kicker: '6.6', title: "核能", sub: "裂变、放射性与半衰期",
    body: `
      <p class="lede">核电站利用<b>裂变</b>的热量产生蒸汽：即铀-235 原子的分裂。</p>
      <p>燃料是堆放在<b>燃料棒</b>中的氧化铀芯块。当一个中子撞击 U-235 原子核时，原子核分裂成两个较小的原子核（裂变碎片），以热的形式释放约 ${M.FISSION.mev} MeV 的能量，并放出两三个可以使更多原子核分裂的中子：这就是<b>链式反应</b>。<b>控制棒</b>吸收中子；放下它们会使反应减慢。水带走热量产生蒸汽，蒸汽像在化石燃料发电厂中一样推动汽轮机和发电机。</p>
      <p><b>放射性。</b>不稳定的（放射性的）原子核通过发射辐射而损失能量。裂变碎片具有很强的放射性，而 U-235 本身衰变缓慢（半衰期 ${k(M.HALF.u235 / 1e6)} million 年），所以乏燃料在数千年里都很危险，必须储存并隔离；目前还没有哪个国家有投入使用的永久处置库。</p>
      <p><b>半衰期</b>是一份放射性样品衰变掉一半所需的时间。经过 <i>n</i> 个半衰期后，剩余的比例是 (½)<sup><i>n</i></sup>。铯-137 是一种裂变产物，半衰期为 ${M.HALF.cs137} 年：</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>利弊权衡。</b>核能是不可再生的（铀是开采出来的），但运行时不排放空气污染物或 CO<sub>2</sub>。它确实会造成<b>热污染</b>，即向河流排放温水，并产生有害的固体废物。2023 年，它提供了美国 ${M.US_ELEC.nuclear}% 的电力（EIA）。</p>
      <table class="data">
        <tr><th>事故</th><th>地点</th><th>年份</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>在三里岛，部分堆芯熔毁，释放了少量放射性气体。在切尔诺贝利，一座反应堆爆炸并燃烧，放射性沉降物散布到整个欧洲；周围的一片区域至今仍被封闭。在福岛，地震和海啸破坏了冷却系统，三个堆芯熔化，放射性物质进入空气和太平洋。</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "反应堆与链式反应",
  },
  {
    kicker: '6.7', title: "来自生物质的能量", sub: "木材、木炭、粪便和乙醇",
    body: `
      <p class="lede"><b>生物质</b>是来自生物或近期生物的燃料：木材、木炭、作物废料、干燥的粪便，以及用作物制成的液体燃料。</p>
      <p><b>燃烧生物质</b>以低成本提供热量，在许多发展中国家，它是做饭和取暖的主要燃料。但它会释放<b>二氧化碳、一氧化碳、氮氧化物、颗粒物和挥发性有机化合物</b>。在室内明火上燃烧，它是室内空气污染的主要原因。砍伐树木作燃料的速度超过树木再生的速度，会造成<b>森林砍伐</b>。</p>
      <p><b>乙醇</b>是通过发酵玉米或甘蔗中的糖，然后蒸馏制成的。它可以代替汽油，或与汽油混合。乙醇中的碳是作物仅在几个月前从空气中吸收的，所以燃烧它不会向大气增加新的碳：图中的碳（黑色）沿着一个封闭的循环，从空气到玉米到汽车，再回到空气。</p>
      <p>问题在于<b>能源投资回报率</b>。种植、施肥、收获和蒸馏玉米需要化石能量（红色），而这些能量确实会增加碳。一项研究发现，玉米乙醇所含的能量是制造它所用化石能量的 ${M.EROI} 倍（USDA，2002 年），净增益只有 ${Math.round(100 * (M.EROI - 1))}%。甘蔗乙醇的表现要好得多，因为甘蔗含糖更多，而且它的废料可作蒸馏厂的燃料。种植燃料作物还会占用本该用于粮食的土地、水和肥料。</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "玉米乙醇",
  },
  {
    kicker: '6.8', title: "太阳能", sub: "光伏电池、主动式与被动式太阳能",
    body: `
      
      <p class="lede">阳光可以直接转化为电能,也可以作为热量被收集。</p>
      <p><b>光伏(PV)电池</b>把光直接转化为电。电池由两层掺有不同杂质的硅(n 型和 p 型)组成。光照射到它上面,会在两层之间的结处击出电子,结把电子推向一个方向:绕过外电路,经过所供电的设备,再回到电池。一块好的组件能转换约 ${pct(M.PV.eff)} 的光:在强烈日照下为 ${k(M.PV.sun)} W/m²,也就是每平方米约 ${Math.round(M.PV.eff * M.PV.sun)} W。光伏只在太阳照射时工作,所以它的输出取决于纬度、季节、天气和时间。</p>
      <p><b>主动式太阳能</b>系统使用泵和风扇等机械或电气设备来收集和输送太阳的热量:例如加热水的屋顶集热器,或用镜面聚焦阳光产生蒸汽的<b>聚光太阳能发电</b>厂。</p>
      <p><b>被动式太阳能</b>设计不用任何设备就能获取热量。图中的房屋位于北纬 ${M.LAT}°,有朝南的大窗户、白天吸热夜间放热的致密地板(热质量)和一个挑檐。正午太阳在冬至时高出地平线 ${F(M.NOON.winter)}°,夏至时为 ${F(M.NOON.summer)}°(与天顶相差 ${M.LAT}° ∓ ${M.TILT}°):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>这个挑檐会为窗户遮挡高于 ${Math.round(M.SHADE_ELEV)}° 的任何阳光:冬季低角度的阳光能照到地板,夏季高角度的阳光则不能。</p>
      <p><b>利弊权衡。</b>太阳能在运行时不产生空气污染或 CO<sub>2</sub>,对环境影响小,但太阳能板需要花钱,开采其所需金属会造成影响,大型太阳能电站还可能破坏沙漠生态系统。</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "太阳能电池与被动式太阳能房屋",
  },
  {
    kicker: '6.9', title: "水力发电", sub: "水坝、径流式和潮汐",
    body: `
      
      <p class="lede">水力发电把流动水的能量转化为电能:水推动涡轮机旋转,涡轮机带动发电机。</p>
      <p><b>水坝。</b>横跨河流的水坝拦起一个水库。水从水库经一根管道,即<b>压力管道</b>,落到坝底的涡轮机:它的势能变成动能,再变成电能。水下落的高度称为<b>水头</b>。每立方米水(${k(D.rho)} kg)下落 ${D.h} m,释放出</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>图中的模型水坝每秒让 ${D.Q} m³ 的水通过涡轮机,效率为 ${pct(D.eff)}:${pct(D.eff)} × ${k(M.J_PER_M3)} J × 每秒 ${D.Q} ≈ ${Math.round(M.DAM_MW)} MW。中国的三峡大坝是最大的水坝,涡轮机装机容量为 ${k(M.THREE_GORGES_MW)} MW。</p>
      <p><b>径流式</b>电站把涡轮机放在河流自身的水流中,几乎不设水库。<b>潮汐</b>发电利用潮水涌入和退出海湾或河口的水流来推动涡轮机。</p>
      <p><b>利弊权衡。</b>水力发电厂运行时不产生空气污染或废物,还能通过改变流量来跟随需求。但水坝建造成本高。水库淹没土地、山谷和城镇;栖息地丧失或改变;大坝阻断鲑鱼等洄游鱼类;原本滋养下游河流的泥沙也沉积在坝后。</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "水力发电大坝",
  },
  {
    kicker: '6.10', title: "地热能", sub: "来自地球内部的热",
    body: `
      
      <p class="lede">地球内部很热,热量来自放射性元素的衰变和行星形成时留下的热。地热能就是利用这些热量。</p>
      <p><b>地热发电厂</b>通过生产井抽取被热岩加热的水。到地表后水闪蒸成蒸汽,推动涡轮机和发电机。冷却后的水经回灌井泵回地下再次加热,所以图中的回路是封闭的。热岩埋藏较浅的地方,其热量还能直接为建筑供暖。</p>
      <p><b>适用之处。</b>热岩靠近地表的地方主要在板块边界和热点:冰岛、新西兰、美国西部、肯尼亚、印度尼西亚。冰岛位于大西洋中脊上,约 ${M.ICELAND.elec}% 的电力和约 ${M.ICELAND.heat}% 的家庭供暖来自地热能(冰岛国家能源局,2020)。</p>
      <p><b>利弊权衡。</b>只要水被回灌、岩石冷却的速度不超过再加热的速度,地热能就是可再生的。地热电厂排放的 CO<sub>2</sub> 远少于化石燃料电厂,而且昼夜运行。但深层钻探成本高,世界上大多数地方的热源太深,难以低成本开采。热水还可能释放<b>硫化氢</b>(H<sub>2</sub>S),这是一种有毒气体,闻起来像臭鸡蛋。</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "地热发电厂",
  },
  {
    kicker: '6.11', title: "氢燃料电池", sub: "氢和氧变成水和电",
    body: `
      
      <p class="lede">燃料电池使氢与空气中的氧结合生成水,并以电能而不是火焰的形式释放能量。</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>工作原理。</b>在<b>阳极</b>,催化剂把每个 H<sub>2</sub> 分解成两个质子(H<sup>+</sup>)和两个电子。电极之间的<b>膜</b>只允许质子通过,所以电子必须绕过外电路,经过电动机或灯泡:这就是电流。在<b>阴极</b>,电子、质子和氧结合成水。一个电池约产生 ${M.CELL.volts} V;把它们串联成电堆,就能为汽车或建筑供电。</p>
      <p><b>利弊权衡。</b>唯一的排放物是水:使用时没有 CO<sub>2</sub> 或空气污染物。但氢不是能源,而是能量载体,制氢需要消耗能量。美国约 ${M.H2_FROM_GAS}% 的氢由天然气制取,会释放 CO<sub>2</sub>(美国能源部)。用风能或太阳能发的电分解水制得的氢是清洁的,但成本更高。燃料电池及其催化剂价格昂贵,氢也难以储存和运输。</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "氢燃料电池",
  },
  {
    kicker: '6.12', title: "风能", sub: "流动的空气推动涡轮机",
    body: `
      
      <p class="lede">风力涡轮机把流动空气的动能转化为电能。风推动叶片旋转;转子带动转轴(通常经过变速箱),<b>机舱</b>中的发电机把这种机械能转换为电能。</p>
      <p><b>功率曲线。</b>低于<b>切入</b>风速(图中 ${M.TURB.P} MW 模型涡轮机为 ${M.TURB.cutIn} m/s)时,涡轮机不发电。随后输出急剧上升,因为风中的功率与风速的立方成正比:风速加倍,功率变为 2<sup>3</sup> = 8 倍。在<b>额定</b>风速(${M.TURB.rated} m/s)时达到满功率并保持。超过<b>切出</b>风速(${M.TURB.cutOut} m/s)时,它会停机以保护自己。</p>
      <p>涡轮机安装在风力强而稳定的地方:开阔平原、山脊和近海。2023 年,风能占美国电力的 ${M.US_WIND}%(EIA)。</p>
      <p><b>利弊权衡。</b>风能可再生且清洁:无需燃料,运行时没有空气污染和 CO<sub>2</sub>,涡轮机下方的农田仍可耕种。但它具有间歇性,需要土地和输电线路,鸟类和蝙蝠飞入旋转的叶片时会被杀死。有些人反对噪声和对景观的影响。</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "风力涡轮机及其功率曲线",
  },
  {
    kicker: '6.13', title: "节约能源", sub: "最便宜的能源是没有用掉的能源",
    body: `
      
      <p class="lede">用更少的能源达到同样的效果,既能省钱,又能同时减少所有来源的污染。</p>
      <p><b>在家中。</b>房屋通过墙壁、屋顶和窗户散失热量,散热速率与室内外温差成正比。调低恒温器,尤其是在夜间或外出时,会缩小这个温差(图中的红色箭头)。在模型房屋中,室外为 ${H.out} °C,把恒温器从 ${H.day} °C 调低到 ${H.night} °C,持续 ${H.hours} 小时,可节省</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>的供暖能耗。</p>
      <p>其他措施:隔热保温和密封窗户、少用热水、节能电器,以及节能景观设计(向阳面种遮荫树,迎风面设防风林)。</p>
      <p><b>照明。</b>白炽灯泡把约 ${pct(M.INC_HEAT)} 的能量变成热。LED 只需 ${B.led} W 而不是 ${B.inc} W 就能提供同样的光。每天使用 ${B.hours} 小时,持续一年:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>按每千瓦时 $${F(B.price, 2)}(2023 年美国平均价,EIA),一个灯泡每年的电费是 $${F(incKwh * B.price, 2)} 对 $${F(ledKwh * B.price, 2)}。</p>
      <p><b>大规模措施。</b>提高车辆的燃油经济性;改用纯电动和混合动力汽车;发展公共交通;建造绿色建筑,具备良好的隔热、被动式太阳能设计、高效的供暖和制冷以及绿色屋顶。</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "节省热与光",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "煤层之上的岩石,通过矿井竖井到达。", facts: () => [] },
  seam: { text: "煤:储量固定,需要数百万年才能形成。每开采一块,剩下的就更少。", facts: s => [["剩余的煤块", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "煤正沿竖井上升,将在几十年内被烧掉。在人类的时间尺度上它不会得到补充:不可再生。", facts: s => [["本轮已开采", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "林地是可再生但可耗竭的:只有砍伐速度不超过树木再生速度,它才能持续。这里每当另一棵长回来,就砍倒一棵。", facts: s => [["已长成的树", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "阳光是不可耗竭的:太阳能板使用阳光,不会让别人或明天少用一点。", facts: () => [] },
  developed: { text: "美国和德国人均能源消耗远高于发展中国家,但自 2000 年以来有所下降。", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "中国和印度:随着工业化,人均能源消耗上升,主要来自煤。", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "2023 年的世界平均值:一次能源总量除以全世界的人口。", facts: () => [["人均", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "2023 年世界一次能源按来源划分,按比例绘制。石油、煤和天然气(深色方块)占主导。", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["化石燃料", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "死去的植物堆积在沼泽中,积水的泥浆隔绝了氧气。", peat: "泥炭:部分分解的植物物质。可以切割、晒干后燃烧。", lignite: "褐煤:柔软的棕色煤,仍含水;等级最低,每千克热量最少。", sub: "次烟煤:比褐煤含碳更多、含水更少。", bit: "烟煤:埋得更深、温度更高;世界上很大一部分电力来自它。", anth: "无烟煤:最硬的煤,含碳最多,每千克热量最高,也最稀少。" }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "还不是煤"]] }])),
  burial: { text: "埋得越深,热量越多(红色),上方岩石的重量也越大(灰色)。两者共同作用,驱出水分并使碳富集。", facts: s => [["此层", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "开采时各种煤的含碳量,按质量百分比(EIA)。各范围几乎不重叠:煤阶反映含碳量。", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "沉积物下方古老的结晶岩:其中不会生成石油。", facts: () => [] },
  source: { text: "富含埋藏浮游生物的页岩。在深处经数百万年的“烹煮”,其中的有机物变成石油和天然气。", facts: () => [] },
  reservoir: { text: "孔隙相互连通的砂岩,像海绵一样:石油和天然气能在其中移动并聚集。", facts: () => [] },
  cap: { text: "不透水层(页岩或盐),封住储层。没有它,石油会升到地表而流失。", facts: () => [] },
  over: { text: "其后沉积在上面的较新岩石,后来与下面的岩层一起褶皱成拱形:背斜。", facts: () => [] },
  pool: { text: "圈闭:石油和天然气被盖层封存在褶皱顶部,浮在水上,天然气在石油之上。", facts: () => [['oil', `世界最大探明储量:${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "钻入圈闭顶部的井能到达天然气和石油。", facts: () => [] },
  migrate: { text: "石油和天然气比岩石孔隙中的水轻,所以会上升,穿过砂岩,沿褶皱到达最高点。", facts: () => [] },
  soil5: { text: "地表的土壤和松散岩石。", facts: () => [] },
  aquifer: { text: "含水层:储存地下水的岩层,常是城镇的饮用水来源。井套管穿过它。", facts: () => [] },
  rock5: { text: "在真实的天然气田中,页岩位于数千米深处,远在含水层之下。", facts: () => [] },
  shale: { text: "页岩把天然气封存在互不相连的微小孔隙中,所以天然气无法流向普通的井。", facts: () => [] },
  frackwell: { text: "井由垂直转为水平,沿薄薄的页岩层延伸数千米。高压流体被泵入井中。", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "压力使页岩破裂;流体中的沙子把裂缝撑开,天然气得以流出。", facts: () => [['fluid', `${M.FLUID.water}% 水,${M.FLUID.sand}% 沙,${M.FLUID.chem}% 化学品`]] },
  gasflow: { text: "天然气(甲烷)沿井上升,经管道输送去燃烧。", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "套管泄漏进入含水层造成的地下水污染;挥发性有机化合物从井口和地表储存的返排液中逸出。", facts: () => [] },
  plant5: { text: "天然气在锅炉下燃烧;蒸汽推动涡轮机和发电机;蒸汽冷凝后泵回。约三分之二的燃料能量以废热形式散失。", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "钢制反应堆压力容器。流经堆芯的水带走热量产生蒸汽,并使中子减速,使它们更容易使 U-235 裂变。", facts: () => [] },
  fuel: { text: "燃料棒:成堆的氧化铀芯块,U-235 浓缩到百分之几。", facts: () => [["U-235 的半衰期", `${k(M.HALF.u235 / 1e6)} 百万年`]] },
  control: { text: "控制棒吸收中子。插入堆芯时减慢链式反应;抽出时让反应加快。", facts: () => [] },
  fission: { text: "一个中子撞击 U-235;原子核分裂成两个碎片,释放能量和中子。", facts: () => [["每次裂变的能量", `约 ${M.FISSION.mev} MeV`], ["释放的中子", "2 或 3 个"]] },
  neutrons: { text: "每次裂变释放两到三个中子。一个继续使另一个原子核裂变;其他的被吸收(这里被控制棒吸收)或逸出。", facts: () => [] },
  decay: { text: `乏燃料中的铯-137:每 ${M.HALF.cs137} 年有一半衰变。`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "玉米在生长时通过光合作用吸收 CO₂。", facts: () => [] },
  ethanol: { text: "酵母把玉米的糖发酵成乙醇;蒸馏需要大量热量,将乙醇与水分离。", facts: () => [] },
  car: { text: "燃烧乙醇的发动机把 CO₂ 还给空气,与玉米吸收的是同一批碳。", facts: () => [] },
  air7: { text: "大气:碳离开大气进入玉米,又从汽车回到大气。", facts: () => [] },
  cloop: { text: "乙醇中的碳走完一个闭合循环,所以燃烧它不会给空气增加新的碳。", facts: () => [] },
  fossil7: { text: "耕种和蒸馏所用的化石能源:柴油、用天然气制成的化肥、蒸馏器所需的热。这部分碳对空气来说是新增的。", facts: () => [["单位投入的产出能量", `${M.EROI}`]] },
  eroi: { text: "玉米乙醇的能源投资回报率(美国农业部,2002 年):很低,所以净收益很小。", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "两层硅,n 型在 p 型之上。光在两层之间的结处释放电子,结把电子推入电路。", facts: () => [['efficiency', pct(M.PV.eff)], ["强烈日照", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "以光子形式到达的阳光。每个被吸收的光子都能释放一个电子。", facts: () => [] },
  current: { text: "电子被驱动绕过电路,经过灯泡,再回到电池:直流电。", facts: () => [] },
  house8: { text: "被动式太阳能房屋:朝南的玻璃、储热的致密地板,没有泵或风扇。", facts: s => [["照在地板上的阳光", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "否,被遮挡" : 'yes']] },
  overhang: { text: "尺寸设计使夏季高角度的阳光照不到窗户,而冬季低角度的阳光能从下方照进来。", facts: () => [["遮挡高于此角度的阳光", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `北纬 ${M.LAT}° 处的正午太阳,在冬至时高出地平线 ${F(M.NOON.winter)}°,在夏至时为 ${F(M.NOON.summer)}°,在两者之间移动。`, facts: s => [["正午高度角", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "混凝土大坝拦住河流并抬高水位,使水有更大的落差。", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "水库淹没大坝后面的山谷:栖息地丧失,鱼类洄游受阻,泥沙被截留。", facts: () => [] },
  hturb: { text: "落下的水推动涡轮机旋转;涡轮机的轴带动上方的发电机。", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "压力管道把水从水库穿过大坝向下输送。它的势能变成动能。", facts: () => [["每立方米的能量", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "热区之上的地壳。", facts: () => [] },
  hot: { text: "被岩浆从下方加热的热岩,靠近板块边界或热点。", facts: () => [] },
  geowells: { text: "冷水(蓝色)沿回灌井下行,在热岩中被加热,再以蒸汽和热水(红色)的形式沿生产井上升。", facts: () => [] },
  geoplant: { text: "蒸汽推动涡轮机和发电机;随后被冷却并泵回地下。", facts: () => [["冰岛来自地热的电力", `约 ${M.ICELAND.elec}%`]] },
  h2s: { text: "来自深层水的硫化氢:有毒,闻起来像臭鸡蛋。", facts: () => [] },
  anode: { text: "在阳极,催化剂把 H₂ 分解为质子和电子。", facts: () => [] },
  cathode: { text: "在阴极,氧、质子和电子结合成水。", facts: () => [] },
  membrane: { text: "质子交换膜允许质子通过而不允许电子通过,迫使电子绕过外电路。", facts: () => [] },
  circuit: { text: "外电路:电子从阳极经负载流向阴极,这就是电。", facts: () => [["每个电池", `约 ${M.CELL.volts} V`]] },
  h2: { text: "氢气,即燃料。如今大部分由天然气制取。", facts: () => [["美国由天然气制取的氢", `约 ${M.H2_FROM_GAS}%`]] },
  o2: { text: "来自空气的氧。", facts: () => [] },
  protons: { text: "质子(H⁺)从阳极穿过膜到达阴极。", facts: () => [['product', "只有水"]] },
  tower: { text: "高塔把转子举到更快、更稳定的风中。", facts: () => [] },
  nacelle: { text: "机舱里装有增速齿轮箱(使缓慢的转子加速)和发电机(把旋转转化为电)。", facts: () => [] },
  rotor: { text: "叶片捕获风的动能并带动转子转动。", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "流动的空气。它所携带的功率与风速的三次方成正比。", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "一台 3 MW 模型涡轮机的输出功率随风速变化:低于切入风速时为零,然后随三次方陡升,在额定功率处持平,高于切出风速时停机。", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "冬天的一座房子。每漏出一瓦的热量,都必须由供暖设备补回来。", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "炉子燃烧燃料(或热泵用电)来补充损失的热量。", facts: () => [] },
  thermostat: { text: `白天设为 ${H.day} °C,夜间 ${H.hours} 小时设为 ${H.night} °C。`, facts: s => [["设为", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "热量通过墙壁、屋顶和窗户流出,其大小与室内外温差成正比。设置越低,箭头越短。", facts: s => [["与白天相比的损失", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "两只发出相同亮度的灯泡。LED 只用一小部分功率。", facts: () => [["白炽灯,一年", `${F(incKwh)} kWh`], ["LED,一年", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "白炽灯泡的大部分能量以热的形式离开,而不是光。", facts: () => [["以热的形式", `about ${pct(M.INC_HEAT)}`]] },
};
