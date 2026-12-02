// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "第 9 章", title: "全球变化", sub: "臭氧、温室效应与生物多样性丧失",
    body: `
      <p class="lede">人类现在正在改变整个地球：空气中的气体、海洋的温度、哪些物种生活在哪里，以及哪些物种能够存活。</p>
      <p>图中展示了本单元核心的变化。阳光（蓝色）穿过空气，使地面变暖。温暖的地面辐射出红外线（红色）。氮气和氧气让它通过，但少数几种气体，即二氧化碳、水蒸气、甲烷、一氧化二氮，会吸收它并把其中一部分送回地面。加入更多这样的气体，就会把更多的热留在近地面。</p>
      <p>本单元分为三部分。首先是臭氧层：CFC 中的氯如何使它变薄，以及一项条约如何让它愈合。然后是温室效应，以及更多温室气体带来的气候变化，包括它对海洋造成的影响：变暖和酸化。最后是生物多样性的丧失：入侵物种、濒危物种以及造成这两者的人类压力。</p>
      <p>全球变化是 AP 考试中分量最重的单元，占选择题权重的 15–20%，而且常常为一道自由回答题提供数据。</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "温室效应",
  },
  {
    kicker: '9.1', title: "平流层臭氧损耗", sub: "一个氯原子如何破坏数千个臭氧分子",
    body: `
      <p class="lede">平流层中约 ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km 高处的臭氧 (O<sub>3</sub>) 吸收了太阳的大部分紫外线，使其无法到达地面。</p>
      <p><b>为什么重要。</b>UV-B 损伤 DNA。更多的 UV-B 到达地表，意味着人类更多的皮肤癌和白内障，也会损害作物和海洋食物网基础的浮游植物。（近地面的臭氧则不同：在那里它是光化学烟雾中的污染物。）</p>
      <p><b>原因。</b>氯氟烃 (CFC) 曾被用作制冷剂、气溶胶喷射剂和制造泡沫的材料。它们非常稳定，在低层空气中可以持续数十年，并飘升到平流层。在那里，强紫外线使 C–Cl 键断裂，释放出一个氯原子。</p>
      <p><b>图中。</b>游离的氯（红色）从一个臭氧分子上夺走一个氧原子，留下 O<sub>2</sub>。然后一氧化氯遇到一个游离的氧原子；两个氧原子一起以 O<sub>2</sub> 的形式离开，氯又游离出来：</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>把这两步相加，氯就被抵消了：净反应为 O<sub>3</sub> + O → 2O<sub>2</sub>。氯是<b>催化剂</b>，被用掉又被返还，所以一个原子在被锁定之前可以破坏超过 ${k(M.OZONE.perCl)} 个臭氧分子。溴（来自哈龙和溴甲烷）的作用相同。</p>
      <p><b>臭氧空洞。</b>每年春季（9–10 月），南极上空的臭氧变薄最严重。在极地冬季，极地平流层云形成，其冰晶表面上的反应释放出氯；春季阳光返回时，这个循环就会迅速进行。</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "氯催化循环",
  },
  {
    kicker: '9.2', title: "减少臭氧损耗", sub: "《蒙特利尔议定书》与 CFC 的替代品",
    body: `
      <p class="lede">用不含氯或溴的化学品取代造成臭氧损耗的化学品，正在扭转臭氧损耗。</p>
      <p><b>《蒙特利尔议定书》</b>（${M.MONTREAL}）逐步淘汰了 CFC、哈龙、四氯化碳和其他消耗臭氧层物质的生产。联合国的每个国家都已批准它。由于 CFC 在空气中可持续数十年，臭氧层愈合缓慢：2022 年 WMO/UNEP 评估预测，世界大部分地区将在 ${M.RECOVER.rest} 年前后恢复到 1980 年的水平，北极上空为 ${M.RECOVER.arctic} 年，南极上空为 ${M.RECOVER.antarctic} 年。</p>
      <p><b>图中。</b>同样的紫外线照射两种制冷剂。CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) 放出一个氯原子，可以引发 9.1 中的循环。它的替代品 HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>) 根本不含氯，所以不能破坏臭氧。</p>
      <p><b>问题所在。</b>氢氟碳化物 (HFC) 是强温室气体。在 100 年里，1 千克 HFC-134a 截留的热量是 1 千克 CO<sub>2</sub> 的 ${k(M.gwp('hfc'))} 倍（CFC-12：${k(M.gwp('cfc12'))} 倍）。《蒙特利尔议定书》的《基加利修正案》（${M.KIGALI}）转而逐步减少 HFC，改用低升温潜势的制冷剂。</p>
      <p>其他办法：回收旧冰箱和空调中的制冷剂，而不是排放；使用不需要卤代烃的喷射剂和泡沫。</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "一种 CFC 及其替代品",
  },
  {
    kicker: '9.3', title: "温室效应", sub: "地球为什么暖到足以孕育生命",
    body: `
      <p class="lede">温室气体吸收地球表面发出的红外辐射，并向各个方向再发射，其中一部分返回地面，所以地表比没有它们时更温暖。</p>
      <p><b>能量流动。</b>阳光主要是可见光，可以穿过空气。平均有 ${BU.incoming} W/m² 到达大气层顶部；其中 ${BU.reflected} 被云、冰和地面反射，${BU.absAtm} 被空气吸收，${BU.absSurface} 被地表吸收。温暖的地表辐射出 ${BU.surfaceIR} W/m² 的红外线。其中大部分被温室气体和云吸收，它们向下送回 ${BU.backIR} W/m²（Trenberth、Fasullo 和 Kiehl，2009 年）。</p>
      <p><b>没有温室效应时</b>，一颗吸收 ${pct(1 - M.ALBEDO)} 阳光的行星，会在辐射量等于吸收量处达到平衡：</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>即 ${F(M.T_BARE_C, 0)} °C，其中 <i>S</i><sub>0</sub> = ${M.S0} W/m² 是到达地球所在距离处的阳光，<i>α</i> = ${F(M.ALBEDO, 1)} 是被反射的份额，<i>σ</i> 是斯特藩–玻尔兹曼常量。</p>
      <p>地球实际的平均表面温度约为 ${M.T_MEAN_C} °C。天然温室效应使它大约暖了 ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C：暖到足以有液态水和生命。</p>
      <p><b>气体。</b>主要的温室气体有二氧化碳、甲烷、水蒸气、一氧化二氮和 CFC。水蒸气含量最多，但它在空气中只停留约九天，其含量随温度而变，所以它放大变暖，而不是引发变暖。</p>
      <p><b>全球变暖潜势</b> (GWP) 比较的是 1 千克某种气体在 100 年里截留的热量与 1 千克 CO<sub>2</sub> 的比值。它取决于该气体吸收红外线的强弱及其持续时间。</p>
      <table class="data">
        <tr><th>气体</th><th>GWP (100 年)</th><th>寿命</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>（IPCC，2013 年。较早的资料给出甲烷为 25，一氧化二氮为 298。）CO<sub>2</sub> 的 GWP 最低，但人类排放的量极大，所以它造成了大部分新增的变暖。</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "温室气体与红外线",
  },
  {
    kicker: '9.4', title: "温室气体的增加", sub: "基林曲线与气体的来源",
    body: `
      <p class="lede">自工业革命以来，燃烧化石燃料、砍伐森林和农业活动已使每一种主要温室气体的浓度升高。</p>
      <p><b>基林曲线。</b>查尔斯·大卫·基林于 1958 年开始在夏威夷冒纳罗亚测量 CO<sub>2</sub>。年平均值从 ${M.CO2_Y0} 年的 ${M.co2Year(M.CO2_Y0)} ppm 上升到 ${M.CO2_Y1} 年的 ${M.co2Year(M.CO2_Y1)} ppm（NOAA），百分比变化为</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>上升正在加速：1960 年代为每年 ${F(M.RATE_FIRST)} ppm，从 ${M.CO2_Y1 - 10} 年到 ${M.CO2_Y1} 年为每年 ${F(M.RATE_LAST)} ppm。</p>
      <p><b>每年的锯齿。</b>曲线每年在 5 月达到峰值，在 9 月降到谷底，波动幅度约为 ${F(M.SEASON_SWING, 0)} ppm（2015–2024 年平均）。大部分陆地及其森林位于北半球：在北半球的夏季，光合作用从空气中移走 CO<sub>2</sub> 的速度比呼吸和腐烂送回的速度更快；冬季则相反。</p>
      <table class="data">
        <tr><th>气体</th><th>1750</th><th>${M.CO2_Y1}</th><th>主要人为来源</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>（1750 年：IPCC，2021 年。${M.CO2_Y1} 年：NOAA，除 CO<sub>2</sub> 为冒纳罗亚数据外，均为全球平均值。）自 1750 年以来，CO<sub>2</sub> 上升了 ${pct(G[0].now / G[0].pre - 1)}，甲烷上升了 ${pct(G[1].now / G[1].pre - 1)}，一氧化二氮上升了 ${pct(G[2].now / G[2].pre - 1)}。</p>
      <p><b>天然来源</b>也存在：火山和呼吸作用（CO<sub>2</sub>），湿地和白蚁（甲烷），以及土壤细菌（N<sub>2</sub>O）。冰芯显示，在工业时代之前的 800,000 年里，CO<sub>2</sub> 一直保持在约 180 至 300 ppm 之间。</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "基林曲线",
  },
  {
    kicker: '9.5', title: "全球气候变化", sub: "一个正在变暖的星球及其后果",
    body: `
      <p class="lede">地球的气候在其历史上一直在变化，但 1800 年代后期以来的变暖速度远比过去的自然变化快得多，并且与温室气体的增加同步。</p>
      <p><b>记录。</b>这些条形是 NASA 的全球平均温度，每年与 1951–1980 年的平均值相比。有记录以来最暖的一年是 ${M.WARMEST} 年，为 ${sgn(M.tempYear(M.WARMEST))} °C；与 1880–1900 年相比，约暖了 ${F(M.WARM_VS_EARLY, 1)} °C。单个年份会有起伏（厄尔尼诺年偏暖），但自 1970 年代以来，每个十年都比前一个十年更暖。</p>
      <p><b>影响。</b></p>
      <p>• <b>海平面上升</b>，因为海水受热膨胀，冰川和冰盖融化，淹没沿海湿地并迫使沿海人口迁移。</p>
      <p>• <b>天气变得更极端：</b>更多热浪、更强烈的干旱和更猛烈的暴雨；更强的风暴。</p>
      <p>• <b>物种迁移</b>，向两极和高山上方移动，季节性时间（开花、迁徙）发生改变。蚊子等疾病媒介扩散到新的地方。</p>
      <p>• <b>两极变暖最快。</b>海冰融化使深色的海洋暴露出来，海洋吸收更多阳光并进一步变暖：这是一个<b>正反馈回路</b>。永久冻土融化释放 CO<sub>2</sub> 和甲烷，是另一个正反馈。</p>
      <p>• <b>海洋环流</b>可能减慢，因为淡水融水稀释了下沉的冷而咸的水，而这些水推动着温盐环流。</p>
      <p><b>古气候的证据</b>来自冰芯（气泡中保存着古代大气；氧同位素记录着温度）、树木年轮和沉积物。</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "全球温度记录",
  },
  {
    kicker: '9.6', title: "海洋变暖", sub: "大部分额外的热量去了哪里",
    body: `
      <p class="lede">自 1971 年以来，海洋吸收了温室气体所截留额外热量的约 ${pct(M.OCEAN_HEAT)}（IPCC，2021 年）。</p>
      <p><b>珊瑚白化。</b>造礁珊瑚是动物，与生活在其组织中的藻类，即<b>虫黄藻</b>，建立伙伴关系。藻类进行光合作用，为珊瑚提供糖；珊瑚给它们提供庇护和营养物质（互利共生）。当水温持续比最暖的常年月份高出约 1 °C 时，受到胁迫的珊瑚会排出藻类并变白。如果高温很快过去，藻类可以在几周到几个月内回来；如果持续，珊瑚就会饿死，珊瑚礁上的许多物种也失去了栖息地。</p>
      <p><b>图中。</b>一个假设珊瑚礁上的一只珊瑚虫，该礁最暖月份的平均水温为 ${M.REEF.mmm} °C。当水温超过 ${M.BLEACH_AT} °C 时，藻类（蓝色）离开，珊瑚虫变白；水温下降后它们又回来。</p>
      <p><b>水温升高的其他影响。</b></p>
      <p>• 温水溶解的氧气更少，所以鱼类和其他动物可呼吸的氧气更少。</p>
      <p>• 物种向两极或更深的水域移动；无法移动或猎物移走的物种数量下降。</p>
      <p>• 水受热膨胀，使海平面上升。</p>
      <p>• 海冰缩小，使在其上捕猎或繁殖的物种（如北极熊和海豹）失去栖息地。</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "珊瑚白化",
  },
  {
    kicker: '9.7', title: "海洋酸化", sub: "CO₂ 溶解到海水中",
    body: `
      <p class="lede">海洋吸收了人类排放的 CO<sub>2</sub> 的约四分之一。这减缓了变暖，但使海水酸性增强。</p>
      <p><b>化学原理。</b>CO<sub>2</sub> 溶解并与水反应，形成碳酸，碳酸释放出一个氢离子：</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>H<sup>+</sup> 越多，pH 越低。表层海水的 pH 已从工业化之前的约 ${M.PH.pre} 降到今天的约 ${M.PH.now}（IPCC，2021 年）。pH 标度是对数的，所以</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>氢离子约增加了 ${pct(M.H_FACTOR - 1)}（常四舍五入为 30%）。</p>
      <p><b>为什么贝壳受影响。</b>图中，氢离子（红色）与一个碳酸根离子结合，把它变成碳酸氢根：</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>珊瑚、蛤、牡蛎、海胆和一些浮游生物用 Ca<sup>2+</sup> 和 CO<sub>3</sub><sup>2−</sup> 以碳酸钙 CaCO<sub>3</sub> 构建它们的壳和骨骼。水中的碳酸根减少，建造贝壳需要消耗更多能量；在酸性足够强的水中，已有的贝壳会溶解。由于这些动物支撑着许多海洋食物网，而珊瑚礁庇护着约四分之一的海洋物种，这种损失会蔓延开来。</p>
      <p>酸化是由空气中增多的 CO<sub>2</sub> 造成的，主要来自燃烧化石燃料；唯一持久的办法是减少排放。</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "碳酸与碳酸根",
  },
  {
    kicker: '9.8', title: "入侵物种", sub: "被引入后扩散并占据优势的物种",
    body: `
      <p class="lede">入侵物种是指被人类有意或无意地迁移到某个地方，并在那里迅速扩散，危害本地物种、生态系统或经济的物种。</p>
      <p><b>它们为什么成功。</b>入侵者往往是<b>广适种</b>，并且是 <b>r 选择</b>的：它们吃很多东西，耐受很多条件，繁殖早而频繁。在新的地方，它们摆脱了在原产地抑制它们的捕食者、寄生虫和竞争者。它们在竞争中胜过本地物种或捕食它们，并能改变栖息地本身。</p>
      <p><b>图中</b>（假设）：一个入侵者到达港口，一块斑块接着一块斑块地向外扩散。它的扩散遵循一条 S 形曲线：起初个体少、定居缓慢，然后迅速扩散，最后在占满可用栖息地后趋于平缓。这就是为什么<b>早期发现和快速反应</b>最重要：种群小的时候，控制的成本最低。</p>
      <table class="data">
        <tr><th>入侵者</th><th>如何到达</th><th>危害</th></tr>
        <tr><td>斑马贻贝</td><td>船舶压舱水，五大湖，1980 年代</td><td>滤除浮游生物，堵塞进水管道，窒息本地贻贝</td></tr>
        <tr><td>葛藤</td><td>在美国南部种植以控制侵蚀</td><td>爬满并遮蔽本地树木</td></tr>
        <tr><td>亚洲鲤</td><td>被引入以清洁水产养殖池塘</td><td>与本地鱼类争夺浮游生物</td></tr>
        <tr><td>白蜡窄吉丁</td><td>随木质包装材料传入</td><td>已使数亿棵白蜡树死亡</td></tr>
        <tr><td>蔗蟾蜍</td><td>被释放到澳大利亚以控制甲虫</td><td>毒死吃它的本地捕食者</td></tr>
      </table>
      <p><b>控制。</b>检查并清洁压舱水、船只和货物；用手工清除、诱捕或除草剂清除入侵者；在谨慎的前提下引入天敌（生物防治），而这种天敌本身也可能成为入侵者，蔗蟾蜍就是这样。</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "一种正在扩散的入侵者",
  },
  {
    kicker: '9.9', title: "濒危物种", sub: "哪些物种面临风险，以及如何保护它们",
    body: `
      <p class="lede">当一个物种在其全部或大部分分布区内面临灭绝风险时，它就是濒危的；如果很可能变成濒危，则是受威胁的。</p>
      <p><b>谁面临风险。</b>食物或栖息地特化、分布范围小、繁殖率低（K 选择物种，如大型哺乳动物和鸟类）或需要大领地的物种受打击最重。被人类视为食物、战利品或药物的物种也是如此。</p>
      <p><b>原因</b>主要是栖息地丧失，其次是入侵物种、过度捕获（包括偷猎）、污染和气候变化。</p>
      <p><b>保护。</b></p>
      <p>• 《<b>濒危物种法</b>》（美国，1973 年）列出濒危和受威胁的物种，禁止伤害它们，并保护它们的关键栖息地。</p>
      <p>• <b>CITES</b>（1973 年，国际公约）管制濒危物种及其制品（如象牙）的贸易。</p>
      <p>• 保护区、人工繁育和重新引入，以及栖息地恢复。</p>
      <p><b>图中：白头海雕。</b>喷洒在作物上的 DDT 沿食物链生物放大，体内含量高的海雕产下的蛋壳很薄，容易破裂。到 ${M.EAGLE[0][0]} 年，美国本土 48 州只知道有 ${k(M.EAGLE[0][1])} 对筑巢的海雕。1972 年美国禁用 DDT，海雕又受《濒危物种法》保护，数量得以恢复：到 ${M.EAGLE[1][0]} 年有 ${k(M.EAGLE[1][1])} 对，是原来的 ${Math.round(M.EAGLE_X)} 倍，那时它被从名录中移除（美国鱼类及野生动物管理局）。${M.EAGLE[2][0]} 年的一次空中调查估计有 ${k(M.EAGLE[2][1])} 对。这些条形采用对数标度：每条网格线是其下一条的十倍。</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "白头海雕的恢复",
  },
  {
    kicker: '9.10', title: "人类对生物多样性的影响", sub: "栖息地丧失、破碎化以及如何减缓它们",
    body: `
      <p class="lede">生物多样性面临的主要威胁概括为 <b>HIPPCO</b>：栖息地破坏 (Habitat destruction)、入侵物种 (Invasive species)、人口增长 (Population growth)、污染 (Pollution)、气候变化 (Climate change) 和过度开发 (Overexploitation)。</p>
      <p><b>栖息地破碎化。</b>道路、农场、采伐和城市把大片栖息地分割成小而孤立的斑块。每一次切割都增加边缘。靠近边缘的地方光照、风和干燥更强，捕食者、寄生虫和入侵物种也更多；需要森林深处内部环境的物种无法在那里生存。</p>
      <p><b>图中</b>（假设）：一片 ${Fr.L} km × ${Fr.L} km 的森林，面积为 ${M.AREA} km²，其边缘效应深入 ${Fr.d} km。完整时，它的内部面积为 (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km²。两条道路把它切成四个 ${Fr.L / 2} km 见方的方块，每块的内部面积为 (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²：</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>这两条道路几乎不占面积，但内部栖息地却损失了 ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}%。小而孤立的斑块只能容纳小种群，它们会失去遗传多样性，并容易被全部消灭（岛屿生物地理学，2.3）。</p>
      <p><b>其他压力。</b>过度开发（过度捕鱼、偷猎、宠物贸易）；污染；气候变化使栖息地移动的速度超过物种跟随的速度；以及驯化和单一作物种植使作物和家畜的遗传多样性变窄。</p>
      <p><b>减缓损失的方法。</b>保护大型保护区；用<b>栖息地廊道</b>连接斑块，使动物能够移动、种群得以混合；在道路上方和下方设置野生动物通道；恢复已丧失的栖息地；以及可持续的土地利用，例如选择性采伐而不是皆伐。</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "边缘与内部栖息地",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "地表吸收阳光，并因温暖而辐射红外线。它越暖，辐射得越多。", facts: () => [["吸收的阳光", `${BU.absSurface} W/m²`], ["放出的红外线", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "氮气和氧气占干燥空气的 99%，几乎不吸收红外线。温室效应来自少数确实吸收红外线的气体。", facts: () => [["它吸收的阳光", `${BU.absAtm} W/m²`]] },
  ghg: { text: "由三个或更多原子组成的分子（CO₂、H₂O、CH₄、N₂O）吸收红外线后会振动，然后向随机方向再发射：向上到太空，或向下返回地面。", facts: () => [["甲烷的 GWP", `${M.gwp('ch4')}`], ["一氧化二氮的 GWP", `${M.gwp('n2o')}`]] },
  sun: { text: "阳光主要是可见光，空气让它通过。约 30% 被反射；其余的使空气和地面变暖。", facts: () => [["到达的平均值", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "地表辐射出红外线。一部分通过没有气体吸收的间隙逸入太空；大部分被大气截获。（图中的各条通道只是示意。）", facts: () => [["来自地表", `${BU.surfaceIR} W/m²`], ["离开进入太空", `${BU.outIR} W/m²`]] },
  back: { text: "被温室气体和云向下再发射的红外线：这就是温室效应。温室气体越多，这部分越多。", facts: () => [["返回地表", `${BU.backIR} W/m²`], ["没有温室效应时的地表", `${F(M.T_BARE_C, 0)} °C`], ["地表,有了它", `约${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11(CFCl₃),曾用于气雾罐和泡沫塑料。它在低层大气中不发生反应,所以能存活足够长的时间到达平流层。", facts: () => [["氯原子", '3']] },
  uv: { text: "强紫外线(UV-C)只存在于平流层高处,能量足以断开碳氯键。", facts: () => [] },
  cl: { text: "游离氯。它从 O₃ 夺走一个氧原子,再把它交给一个游离的 O 原子形成 O₂,然后又可以重新开始:这是一种催化剂。", facts: s => [['step', M.ozStep(s.c)], ["每个 Cl 破坏的 O₃", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "臭氧吸收 UV-B 和 UV-C,保护地面上的生命免受 DNA 损伤。", facts: () => [['layer', `上空 ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km`]] },
  oatom: { text: "当紫外线分解 O₂ 和 O₃ 时,平流层中会产生游离氧原子。ClO 遇到一个游离氧原子,就把自己的氧交给它。", facts: () => [] },
  cfc12: { text: "CFC-12(CCl₂F₂),曾是冰箱和汽车空调中常用的制冷剂。", facts: () => [["GWP(100 年)", k(M.gwp('cfc12'))], ["已被禁用,依据", `《蒙特利尔议定书》,${M.MONTREAL}`]] },
  hfc: { text: "HFC-134a 只含碳、氢和氟。没有氯,所以不会消耗臭氧;但它的保温效应很强。", facts: () => [["GWP(100 年)", k(M.gwp('hfc'))], ["逐步削减,依据", `《基加利修正案》,${M.KIGALI}`]] },
  freecl: { text: "从一个 CFC 分子中释放出的每个氯原子,可以破坏数千个臭氧分子。", facts: () => [] },
  uv2: { text: "同样的紫外线照射到两种分子上;只有含氯的分子才会释放出臭氧破坏者。", facts: () => [] },
  keel: { text: "冒纳罗亚每月的 CO₂:年平均值(NOAA,1959–2025 年),叠加了 2015–2024 年的平均季节变化。", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "年平均值。每十年上升得更快。", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "比 1951–1980 年平均值更暖的年份(NASA GISTEMP v4)。1980 年以来几乎每一年都是。", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "比 1951–1980 年平均值更冷的年份。它们几乎都出现在 1980 年之前。", facts: () => [] },
  zero: { text: "1951–1980 年的全球平均温度,即 NASA 每年测量所参照的基线。", facts: () => [] },
  skeleton: { text: "珊瑚虫用碳酸钙构建骨骼。一层又一层,经过几个世纪,形成珊瑚礁。", facts: () => [] },
  polyp: { text: "一只珊瑚虫,是一种与水母有亲缘关系的动物。它的颜色主要来自组织中的藻类;没有藻类,它是白色的。", facts: s => [["剩余的藻类", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "虫黄藻:能进行光合作用的藻类,为珊瑚提供大部分食物。受到高温胁迫时,珊瑚会把它们排出体外。", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `一个假设的珊瑚礁,最暖月份平均 ${M.REEF.mmm} °C。比这高约 1 °C 时,白化就开始了。`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "海水吸收空气中的 CO₂。空气中的 CO₂ 越多,溶解的就越多。", facts: () => [["工业化前的 pH", `about ${M.PH.pre}`], ["当前 pH", `about ${M.PH.now}`]] },
  shell: { text: "碳酸钙的壳和骨骼由 Ca²⁺ 和 CO₃²⁻ 构成。碳酸根离子减少,建造就更困难。", facts: () => [] },
  co2in: { text: "空气中的一个 CO₂ 分子。它与水结合形成碳酸 H₂CO₃。", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "水与 CO₂ 结合生成碳酸;水中的氧成为碳酸的第三个氧原子。", facts: () => [] },
  hion: { text: "碳酸释放出的氢离子。它降低 pH,并且捕获碳酸根离子。", facts: s => [['step', M.acStep(s.c)], ["工业化以来的 H⁺", `上升约 ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "一个碳酸根离子,本来在去往贝壳的路上,直到氢离子把它变成碳酸氢根,而贝壳无法利用碳酸氢根。", facts: () => [] },
  land: { text: "一片原生栖息地景观(假设的),划分成若干斑块,用来观察扩散。", facts: s => [["被入侵的斑块", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "大多数入侵始于货物和人员抵达的地方:港口、道路、花园和宠物店。", facts: () => [] },
  natives: { text: "入侵者占据了本地物种的空间、光、食物或水,本地物种便随之减少。", facts: () => [] },
  invader: { text: "入侵者:繁殖迅速,没有天敌,从抵达之处向外扩散。", facts: s => { const t = M.invT(s.c); return [["抵达后的年数", F(t, 1)], ["被入侵的比例", pct(M.invaded(t))]]; } },
  spread: { text: "被入侵的景观所占的比例:先是滞后期,然后快速扩散,待可占据的地方所剩无几时进入平台期。", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `美国本土 48 州白头海雕的营巢对数(USFWS)。${M.EAGLE[2][0]} 年的数字是航空调查的估计值,方法与早期的巢数统计不同。`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "DDT 于 1972 年在美国被禁用;1973 年的《濒危物种法》保护了白头海雕及其巢穴。它于 2007 年被从名录中除名。", facts: () => [] },
  forest: { text: `一片假设的方形森林,边长 ${Fr.L} km。`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `边缘生境:距边缘 ${Fr.d} km 以内,光、风、捕食者和入侵者都能进入。`, facts: s => [["边缘面积", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "内部生境,远离任何边缘:深林物种所需要的。它的缩小速度比森林面积快得多。", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["整片森林", `${M.INT_WHOLE} km²`], ["切成四块", `${M.INT_CUT} km²`]] },
  roads: { text: "穿过森林的两条道路。它们占用的面积很小,却使每条路两侧都增加了边缘。", facts: () => [] },
};
