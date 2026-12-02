// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "地球系统与资源", sub: "决定生命能在哪里生存的岩石、土壤、空气和水",
    body: `
      
      <p class="lede">地球表面由搬运物质和能量的各个系统塑造:载着大陆移动的板块、不断形成又被冲走的土壤、在大环流圈中流转的空气、流经流域的水,以及以变化的角度到达地球的阳光。</p>
      <p>图中的地球仪展示了其中一个。阳光对赤道的加热最强,所以那里的暖空气上升,在高空流向两极,并在 30° 附近下沉;自转的地球把沿地表返回的空气转向,形成信风(蓝色)。每个半球有三个这样的环流圈,决定了哪里下雨、哪里有沙漠。</p>
      <p>本章从固体地球开始,讲板块构造和在其上形成的土壤,再上升到大气的各层及其风,接着跟随水流经流域,最后讲这些系统产生的气候格局:四季、雨影区,以及厄尔尼诺和拉尼娜的摆动。</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "地球的环流圈",
  },
  {
    kicker: '4.1', title: "板块构造", sub: "板块相遇之处:洋中脊、海沟、断层",
    body: `
      
      <p class="lede">地球坚硬的外壳,即<b>岩石圈</b>,破裂成若干板块,它们在下面炽热而缓缓流动的<b>软流圈</b>上每年移动几厘米,动力来自地幔对流和下沉板块的拉力。</p>
      <p>板块边界上发生什么,取决于两个板块如何运动。</p>
      <table class="data">
        <tr><th>边界</th><th>运动</th><th>形成什么</th></tr>
        <tr><td>离散边界</td><td>分离</td><td>洋中脊和海底扩张、裂谷;火山、地震</td></tr>
        <tr><td>汇聚边界</td><td>靠拢</td><td>带有海沟和火山的俯冲带、岛弧或山脉</td></tr>
        <tr><td>转换边界</td><td>相互错动</td><td>断层和地震,如圣安德烈亚斯断层</td></tr>
      </table>
      <p><b>图中。</b>在<b>洋中脊</b>(左侧),板块相互拉开,岩浆(红色)上升填补空隙,形成新的海底。岩石冷却时记录下地球的磁场,而磁场曾多次反转,所以海底在洋中脊两侧带有对称的<b>磁条带</b>。在右侧,致密的大洋板块遇到厚而轻的大陆并沉到它下面:这就是<b>俯冲</b>。深海<b>海沟</b>标示出它下沉的位置,沿着下沉的板片,地震发生的深度越来越深,从中被挤出的水使上方的地幔熔融,为安第斯山脉那样的一串火山提供岩浆。</p>
      <p>两个大洋板块汇聚时,俯冲形成火山<b>岛弧</b>(日本、阿留申群岛)。两个大陆碰撞时,哪一个都不下沉,地壳褶皱隆起成山脉(喜马拉雅山脉)。<b>热点</b>,即板块中部下方的热地幔柱,形成夏威夷那样的火山岛链。世界上大多数火山和大地震沿太平洋的俯冲带分布成环:<b>环太平洋火山地震带</b>(火环)。</p>
      <p><b>多快?</b>大西洋在大西洋中脊处每年扩张约 ${M.SPREAD.rate} cm。距洋中脊 ${k(M.AGE_EX.km)} km 的海底,以每年 ${M.SPREAD.rate} cm 的速度被带离,其年龄为</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>图中海沟距洋中脊 ${k(M.RIDGE_KM)} km,所以在那里下沉的海底大约有 ${M.TRENCH_AGE} 百万年的历史。</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "一条洋中脊和一个俯冲带",
  },
  {
    kicker: '4.2', title: "土壤的形成与侵蚀", sub: "土层形成缓慢,流失却很快",
    body: `
      
      <p class="lede">土壤是风化岩石、有机质、水和空气的混合物。它形成于<b>母质</b>(下方的基岩或沉积物)被风化、生物为其添加有机质的地方。</p>
      <p><b>风化</b>使岩石破碎。它可以是物理的(冰在裂缝中膨胀、树根撬动)、化学的(酸雨、碳酸溶解石灰岩、氧化)或生物的(地衣、穴居动物)。五个因素决定形成什么样的土壤:母质、气候、生物、<b>地形</b>(坡度)和时间。</p>
      <p><b>图</b>是一个典型的土壤剖面。它的各层,即<b>土层</b>,是随着水带着物质向下移动而形成的:</p>
      <table class="data">
        <tr><th>土层</th><th>深度(cm)</th><th>是什么</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>土壤形成缓慢:形成 ${M.FORM.cm} cm 厚的表土可能需要长达 ${k(M.FORM.years)} 年。而它的流失可以快得多。</p>
      <p><b>侵蚀</b>是水和风把土壤移走,并把它沉积到别处,常常成为溪流中的沉积物。在图中长草的那一半,雨水渗入(蓝色),根系固住土壤;在裸露的那一半,雨水形成径流,并把表土(红色)带入溪流。耕作、过度放牧、森林砍伐和建设都会使土壤裸露。防风林、等高耕作、梯田、免耕农业和保持覆盖作物都能减缓侵蚀。</p>
      <p><b>例子</b>(假设的速率)。一公顷、1 cm 深的表土,容重为 ${M.EROSION.density} g/cm³,质量为</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>裸露的地面每年流失 ${M.EROSION.bare} t/ha,那一厘米在 ${M.YEARS_PER_CM.bare} 年内就会流失;有草皮覆盖时,每年流失 ${M.EROSION.grass} t/ha,则需要 ${M.YEARS_PER_CM.grass} 年。</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "土壤剖面",
  },
  {
    kicker: '4.3', title: "土壤的组成与性质", sub: "质地三角形、水分与肥力",
    body: `
      
      <p class="lede">土壤的矿物部分由三种大小的颗粒混合而成。它们的比例,即土壤的<b>质地</b>,决定土壤能保持多少水、水从中排走有多快,以及对植物的供养有多好。</p>
      <table class="data">
        <tr><th>颗粒</th><th>直径(mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>土壤质地三角形</b>让你根据黏粒、粉粒和砂粒的百分比识别并比较土壤类型。一种土壤是一个点:黏粒从该点水平读到左侧,粉粒沿平行于左侧的线向上读到右侧,砂粒沿平行于右侧的线向下读到底边。三者之和总是 100%。图中的点在三角形里游走;旁边的罐子显示同一个样品在水中沉降,砂粒在底部(最先沉下),然后是粉粒,再是黏粒。</p>
      <p>含 ${M.TOUR[0][0]}% 砂粒、${M.TOUR[0][1]}% 粉粒和 ${M.TOUR[0][2]}% 黏粒的土壤属于<b>${M.texture(...M.TOUR[0])}</b>。<b>壤土</b>是黏粒、粉粒和砂粒的混合,能支持多种作物。</p>
      <p><b>水。</b><b>孔隙度</b>是土壤体积中孔隙空间所占的比例;<b>渗透性</b>是水在这些孔隙中移动的难易程度。砂土孔隙大:水很快渗入并排走,所以能留给植物的很少,养分也因淋溶而流失。黏土孔隙极小:排水缓慢,把水牢牢抓住,可能积水。壤土兼顾两者。有机质更多的土壤保水更多。</p>
      <p><b>肥力</b>是土壤支持植物生长的能力。黏粒和腐殖质带有负电荷,能抓住 K<sup>+</sup>、Ca<sup>2+</sup> 和 Mg<sup>2+</sup> 等养分阳离子(<b>阳离子交换</b>),所以富含黏粒和有机质的土壤往往肥沃。侵蚀、淋溶和收获作物都会消耗养分。土壤测试测量 pH、硝酸盐、磷酸盐和钾,水下渗的速度,以及土壤的持水量。</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "土壤质地三角形",
  },
  {
    kicker: '4.4', title: "地球的大气层", sub: "它的气体与分层",
    body: `
      
      <p class="lede">大气是被重力束缚的一薄层气体。按体积计,干燥空气中氮占 ${M.AIR[0][2]}%,氧占 ${M.AIR[1][2]}%,氩占 ${M.AIR[2][2]}%,二氧化碳约为百万分之 ${M.CO2_PPM}(0.04%)。水蒸气含量从几乎没有到约 4% 不等。</p>
      <p>各层按温度随高度的变化来命名(黑色曲线):</p>
      <table class="data">
        <tr><th>层</th><th>海拔(km)</th><th>温度</th><th>那里发生什么</th></tr>
        <tr><td>对流层</td><td>0–${M.LAYERS[0].hi}</td><td>随高度下降</td><td>天气;空气质量的大部分和几乎全部水蒸气</td></tr>
        <tr><td>平流层</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>随高度升高</td><td>臭氧层吸收紫外线</td></tr>
        <tr><td>中间层</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>随高度下降</td><td>最冷的一层;流星体在此烧毁</td></tr>
        <tr><td>热层</td><td>${M.LAYERS[3].lo} 以上</td><td>随高度升高</td><td>吸收 X 射线和远紫外线;极光</td></tr>
      </table>
      <p>热层之上,稀薄的<b>外逸层</b>逐渐消失在太空中。各层的界限有所不同:赤道上空的对流层比两极上空的更厚。</p>
      <p><b>为什么是锯齿形?</b>对流层从下方被地面加热,所以向上变冷,在标准大气中约每千米下降 ${M.LAPSE} °C。在平流层,臭氧(O<sub>3</sub>,${M.OZONE.lo}–${M.OZONE.hi} km,蓝色)吸收紫外线并使空气变暖,所以温度又开始上升。中间层几乎没有什么可吸收阳光,向上变冷。在热层,那里为数不多的分子吸收太阳能量最高的辐射,达到极高的温度。</p>
      <p>臭氧层保护生命免受损伤 DNA 的紫外辐射。对流层中的温室气体,水蒸气、CO<sub>2</sub>、甲烷等,使地球表面保持足以维持生命的温暖。</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "大气层中的温度",
  },
  {
    kicker: '4.5', title: "全球风带", sub: "不均匀的加热与自转的地球",
    body: `
      
      <p class="lede">全球风始于阳光。赤道处阳光最强,所以那里的空气被加热得最多,密度变小而上升;两极的空气冷而密,下沉。空气从高压流向低压,以消除差异。</p>
      <p><b>每个半球有三个环流圈。</b>在赤道,温暖潮湿的空气上升、冷却,以大雨的形式放出水分:热带雨林。它在高空流向两极,在南北纬 30° 附近作为干燥空气下沉,所以世界上许多大沙漠位于 30° 附近(撒哈拉、阿拉伯、澳大利亚)。这个环流是<b>哈得来环流</b>(红色)。在 60° 附近空气再次上升,带来降雨,而在两极它下沉:<b>极地环流</b>。两者之间,<b>费雷尔环流</b>朝相反方向转动。</p>
      <p><b>科里奥利效应。</b>地球向东自转,所以掠过地表的空气在北半球向右偏转,在南半球向左偏转。沿地表返回赤道的空气被转向,成为<b>信风</b>,从东北吹来(赤道以南则来自东南)。在 30° 和 60° 之间流向极地的空气成为<b>西风带</b>;离开两极的空气成为<b>极地东风带</b>。</p>
      <table class="data">
        <tr><th>纬度</th><th>地面风</th><th>空气</th><th>气候</th></tr>
        <tr><td>0°</td><td>无风(赤道无风带)</td><td>上升</td><td>湿润</td></tr>
        <tr><td>0–30°</td><td>信风</td><td></td><td></td></tr>
        <tr><td>30°</td><td>无风</td><td>下沉</td><td>干燥</td></tr>
        <tr><td>30–60°</td><td>西风带</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>上升</td><td>湿润</td></tr>
        <tr><td>60–90°</td><td>极地东风带</td><td></td><td></td></tr>
      </table>
      <p>这些风把热量从热带带向两极,驱动表层洋流,并决定哪里下雨,所以它们塑造了生物群系的分布格局。</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "大气环流圈",
  },
  {
    kicker: '4.6', title: "流域", sub: "汇入同一处的所有土地",
    body: `
      
      <p class="lede"><b>流域</b>(集水区)是汇入同一水体的所有土地:一条溪流、一条河、一个湖或一个海湾。它的边缘是<b>分水岭</b>,即山脊线,落在一侧的雨水流向一个出口,落在另一侧的雨水流向另一个出口。</p>
      <p><b>图中。</b>雨滴沿最陡的下坡路径流动。红色分水岭之内的每一滴雨最终都汇入溪流,并经出口处的湖流出;落在分水岭外侧的雨滴则流向相邻的流域。</p>
      <p>流域是层层嵌套的:小流域汇入大流域。切萨皮克湾的流域面积约 ${k(M.CHESAPEAKE.mi2)} 平方英里,涉及六个州和华盛顿特区。</p>
      <p><b>什么塑造了流域。</b>它的面积、长度和坡度,它的土壤和植被,决定了水多快到达溪流。陡峭、裸露或铺砌的地面使水很快以径流形式流走,并带着泥沙和污染物;森林和湿地使水变慢、对其进行过滤,并让水渗入地下补给地下水。</p>
      <p><b>流域内任何地方的人类活动都会影响它的出口。</b>农场的肥料和粪肥把氮和磷带向下游(助长海湾的藻华);为建城市而清除森林、铺砌土地,会增加泥沙,并使洪水峰值更高、来得更快;采矿和工业则带来有毒金属。</p>
      <p><b>例子</b>(假设的)。${F(M.STORM.cm)} cm 的雨落在 ${M.STORM.km2} km² 的流域上:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>如果有 ${pct(M.STORM.runoff)} 变成径流而不是渗入,就有 ${k(M.STORM_RUNOFF)} m³ 到达溪流。</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "一个流域及其分水岭",
  },
  {
    kicker: '4.7', title: "太阳辐射与地球的四季", sub: "光线的角度与地轴的倾斜",
    body: `
      
      <p class="lede"><b>日射量</b>是到达地球表面的太阳辐射。太阳高悬头顶的地方最强,向两极减弱。</p>
      <p><b>角度。</b>一束阳光垂直照射到地面,照亮的面积最小。太阳较低时,同样一束光会铺展到更大的面积上(插图),而且一路上穿过更多的大气。每平方米上的能量与太阳高度角的正弦成正比下降。在大气层顶部,正对时阳光提供约 ${k(M.SOLAR)} W/m²。</p>
      <p><b>四季。</b>地轴倾斜 ${M.TILT}°,并且在地球绕太阳公转时,在空间中始终指向同一方向(红色轴)。在夏至前后,北半球倾向太阳:正午太阳很高,白天很长,那里是夏季,南方则是冬季。六个月后,南半球倾向太阳。在春分和秋分,两个半球都不倾向,太阳直射赤道。</p>
      <p>在太阳直射纬度 <i>δ</i> 时,纬度 <i>φ</i> 处的正午太阳高度为 90° − |<i>φ</i> − <i>δ</i>|。在北纬 ${M.SUN.lat}°:</p>
      <table class="data">
        <tr><th>日期</th><th>太阳直射点</th><th>正午太阳高度</th><th>每平方米地面上的能量</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0°(赤道)"}</td><td>${F(x.e)}°</td><td>正对时的 ${pct(x.i)}</td></tr>`).join('')}
      </table>
      <p>距离并不是造成四季的原因:地球在一月初离太阳最近(约 ${M.ORBIT.peri} 百万 km),七月初最远(约 ${M.ORBIT.aph} 百万 km),分别正值北半球的冬季和夏季。</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "四季",
  },
  {
    kicker: '4.8', title: "地球的地理与气候", sub: "山脉、海洋与雨影区",
    body: `
      
      <p class="lede"><b>天气</b>是大气在数小时和数天内的状态;<b>气候</b>是其温度和降水的长期格局。气候取决于纬度、全球风、洋流、离海远近、海拔和地形。</p>
      <p><b>雨影区。</b>来自海洋的潮湿空气被推向山脉,被迫沿<b>迎风</b>坡上升。上升的空气膨胀并冷却;冷却到露点时,其中的水蒸气凝结成云,以雨或雪的形式落下。失去水分后,空气沿<b>背风</b>坡下沉,被压缩而变暖,山那边的土地就是干燥的:山脉雨影区中的沙漠,如内华达山脉以东的大盆地,或安第斯山脉以东的巴塔哥尼亚草原。</p>
      <p><b>图</b>采用了典型的速率:未饱和空气上升时每千米冷却约 ${R.dry} °C;一旦成云,凝结释放热量,每千米只冷却约 ${R.wet} °C。海平面上 ${R.T0} °C 的空气在 ${R.base} km 处到达云底:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>干燥下沉时,它每千米升温 ${R.dry} °C,一路下来:回到海平面时是 ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C,比起初更暖、更干燥得多。</p>
      <p><b>海洋。</b>水的比热容很大,约为 ${M.HEAT.water} J/(g·°C),而干燥土壤约为 ${M.HEAT.soil},所以水升温和降温都很慢:在同一纬度,沿海地区的夏季和冬季比大陆内部温和。洋流也输送热量:墨西哥湾暖流把暖水带向北方,使西欧的气候对其纬度来说很温和。</p>
      <p><b>海拔。</b>空气随高度变冷,所以山地气候比周围低地更凉。</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "雨影区",
  },
  {
    kicker: '4.9', title: "厄尔尼诺与拉尼娜", sub: "太平洋的摆动与全球天气",
    body: `
      
      <p class="lede"><b>厄尔尼诺-南方涛动</b>(ENSO)是热带太平洋的一种自然周期:每隔 2 到 7 年,它的风和表层水就从一种格局摆动到另一种,世界各地的天气也随之变化。</p>
      <p><b>正常(中性)年份。</b>信风沿赤道自东向西吹,把温暖的表层水堆积在西太平洋,靠近印度尼西亚和澳大利亚。那里温暖表层水与冰冷深层水之间的分界,即<b>温跃层</b>,位于约 ${M.WEST_M} m 深处;在南美洲沿岸只有约 ${M.EAST_M} m 深。在秘鲁沿岸,风把表层水吹离,冰冷而富含养分的水从下方<b>上升</b>,支撑着地球上一些最富饶的渔场。西部的暖水助长空气上升和大雨。</p>
      <p><b>厄尔尼诺。</b>信风减弱,甚至逆转。暖水向东扩散到整个太平洋,温跃层变平,所以南美洲沿岸的上升流只带上来暖水。渔场崩溃;秘鲁和厄瓜多尔发生洪水;印度尼西亚和澳大利亚发生干旱和野火;美国南部的冬季往往更湿润。全球平均气温会有一段时间上升。</p>
      <p><b>拉尼娜</b>则相反:信风更强,东部水更冷、上升流更多,西部降雨更大,美国南部常常发生干旱。</p>
      <p>当赤道中太平洋(尼诺 3.4 区)的海面温度至少比平均值高 ${M.ENSO.thr} °C 时,NOAA 宣布出现厄尔尼诺状态;至少比平均值低 ${M.ENSO.thr} °C 时,宣布出现拉尼娜。图中依次循环经过中性、厄尔尼诺、中性和拉尼娜。</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "赤道太平洋",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "大洋岩石圈:在洋中脊形成的玄武岩,走得越远,越古老、越冷(也越深)。到海沟处,它已足够致密,能沉入地幔。", facts: () => [["从洋中脊到海沟", `${k(M.RIDGE_KM)} km`], ["海沟处的年龄", `${M.TRENCH_AGE} 百万年`]] },
  west: { text: "洋中脊另一侧的板块,以相同速率远离。它的磁条带与近侧的互为镜像。", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "大陆地壳比大洋地壳更厚、密度更小,所以两者汇聚时,大洋板块沉到它的下面。从板片上升的熔体在大陆边缘建起火山。", facts: () => [] },
  mantle: { text: "软流圈:热到足以极缓慢流动的固态岩石。这里的对流把热量带出地球,并推动上方的板块。", facts: () => [] },
  sea: { text: "板块之上的海洋。在年轻、温暖的洋中脊上最浅,在海沟处最深。", facts: () => [] },
  ridge: { text: "离散边界。板块分离时岩浆上升进入空隙,冷却成新的海底,并记录当时的磁场。", facts: () => [['type', 'divergent']] },
  melt: { text: "从下沉板块中挤出的水降低了其上方地幔的熔点。岩浆上升,为火山供给。", facts: () => [['type', 'convergent']] },
  quakes: { text: "地震发生在板块相互摩擦错动之处,沿着下沉的板片越来越深。", facts: () => [] },
  motion: { text: "板块每年移动几厘米:很慢,但经过数百万年,足以使海洋张开和闭合。", facts: () => [['example', `${M.ageMyr(M.AGE_EX.km)} 百万年移动 ${k(M.AGE_EX.km)} km`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "植被保护土壤:叶片减弱雨滴的冲击,根系固结土壤,枯死的植物物质增加腐殖质。", facts: () => [["侵蚀,有草", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "雨水要么渗入土壤,要么沿地表流走。裸露、压实或铺砌的地面使更多雨水变成径流流走。", facts: () => [] },
  infil: { text: "向下渗透的水把溶解的矿物质和细黏粒带出上层土层(淋溶),并沉积在 B 层。", facts: () => [] },
  erosion: { text: "被裸露地面的径流带走的表土。A 层,即最肥沃的一层,最先流失。", facts: () => [["裸露地面", `${M.EROSION.bare} t/ha/yr`], ["流失 1 cm 表土用时", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "被侵蚀的土壤成为沉积物:它使水变浑浊,掩埋鱼类产卵的砾石,并带着养分和农药。", facts: () => [] },
  // 4.3
  triangle: { text: "美国农业部(USDA)土壤质地三角形。每条边代表一种粒径,从 0 到 100%;内部的每个点是三者的一种混合。", facts: () => [] },
  classes: { text: "十二种质地类别,从砂土到黏土。壤土位于中间:砂粒、粉粒和黏粒的混合。", facts: () => [] },
  sample: { text: "样品所在的点。黏粒从该点水平读到左侧,粉粒沿平行于左侧的线读,砂粒沿平行于右侧的线读。", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "罐子试验:把土壤放在水中摇匀后静置。砂粒约一分钟沉下,粉粒需要数小时,黏粒可能需要一天或更久。", facts: () => [] },
  sandL: { text: "砂粒:最大的颗粒,0.05 到 2 mm。孔隙大:水排得快,留住的养分少。", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "粉粒:0.002 到 0.05 mm,各种性质都介于砂粒和黏粒之间。", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "黏粒:小于 0.002 mm。极小的孔隙把水牢牢抓住,排水缓慢;带电的表面抓住养分阳离子。", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}:约从 ${L.lo} 到 ${L.hi} km${L.key === 'thermo' ? " 及以上" : ''};温度${L.trend}。`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["该层顶部", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "臭氧层,O₃ 集中之处。它吸收太阳的大部分紫外辐射,使平流层变暖,并保护下方的生命。", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "美国标准大气(1976)中温度随高度的变化。每次方向改变都标志着一层的边缘。", facts: () => [["海平面", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][0]} km 处 ${M.PROFILE[1][1]} °C`], ['mesopause', `${M.PROFILE[7][0]} km 处 ${M.PROFILE[7][1]} °C`]] },
  probe: { text: "某一高度处的读数,就像气球或火箭上升途中测到的那样。", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "氮,N₂:空气的大部分,化学性质不活泼。细菌把它固定成生物可以利用的形式。", facts: () => [["占干燥空气的比例", `${M.AIR[0][2]}%`]] },
  o2: { text: "氧,O₂,由光合作用产生,用于呼吸和燃烧。", facts: () => [["占干燥空气的比例", `${M.AIR[1][2]}%`]] },
  ar: { text: "氩是一种惰性气体,几乎占了其余的 1%。二氧化碳占比极小,却是强温室气体。", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `约 ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "地球,赤道处受热最强,那里的阳光几乎直射,并且向东自转。", facts: () => [] },
  hadley: { text: "哈得来环流圈:空气在赤道上升,在高空流向极地,在 30° 附近下沉,并沿地表作为信风返回。", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `北纬 ${F(p.lat, 0)}°`], ['now', p.stage]]; } },
  ferrel: { text: "费雷尔环流圈,位于 30° 和 60° 之间:由两侧的环流圈带动,在 30° 下沉,在 60° 上升。", facts: () => [] },
  polar: { text: "极地环流圈:冷而密的空气在两极上空下沉,向 60° 扩散,在那里遇到较温暖的空气而上升。", facts: () => [] },
  trades: { text: "信风:沿地表流回赤道的空气,被科里奥利效应转向西。北半球来自东北,南半球来自东南。", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "西风带:在 30° 和 60° 之间流向极地的地面空气,被转向东。它们把天气自西向东带过北美洲和欧洲。", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "极地东风带:从两极流出的冷空气,被转向西。", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "陆地表面。水总是向下坡流动,所以地形决定了每一滴水的去向。", facts: () => [] },
  streamS: { text: "溪流和出口处的湖:落在分水岭内的每一滴水都从这里经过。", facts: () => [["暴雨径流(假设的)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "分水岭:界定流域的山脊线。落在两侧的雨水流向不同的出口。", facts: () => [] },
  inside: { text: "分水岭内的雨水。它一路带上的任何东西,土壤、肥料、路上的油,最终都到达出口。", facts: () => [] },
  outside: { text: "分水岭外侧的雨水向另一个方向流,进入相邻的流域。", facts: () => [] },
  // 4.7
  sunS: { text: "太阳。它的光以近乎平行的光线到达地球。", facts: () => [["在大气层顶部", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "地球轨道近似圆形。地球在 1 月初离太阳最近,所以距离不能解释季节。", facts: () => [['closest', `${M.ORBIT.peri} 百万 km`], ['farthest', `${M.ORBIT.aph} 百万 km`]] },
  earth: { text: "标有赤道、回归线和极圈的地球。回归线标出太阳能直射到的最北和最南界限。", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `地轴倾斜 ${M.TILT}°,并始终指向同一方向。红点标出太阳直射的位置。`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["太阳直射点位于", lat(d)]]; } },
  rays: { text: "从太阳射来的阳光。", facts: () => [] },
  ground: { text: `北纬 ${M.SUN.lat}° 的平地。`, facts: s => [["正午太阳高度", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "一束宽度固定的阳光:无论日期,能量都相同。", facts: () => [] },
  patch: { text: "光束照亮的地面。它的面积是光束面积的 1/sin(太阳高度)倍,所以每平方米的能量是正对阳光时数值的 sin(太阳高度)倍。", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["光斑 / 光束", F(1 / M.intensity(e), 2)], ["每 m² 的能量", `为正对时的 ${pct(M.intensity(e))}`]]; } },
  // 4.8
  sea2: { text: "海洋,空气在这里吸收水汽。", facts: () => [] },
  range: { text: "横在盛行风方向上的山脉,迫使空气爬升越过它。", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "迎风坡获得降雨,并支撑着森林。", facts: () => [] },
  cloud: { text: "云形成于上升的空气冷却到足以使水汽凝结的地方。", facts: () => [["云底", `${R.base} km`]] },
  rainR: { text: "迎风侧的降雨:空气从海洋带来的水。", facts: () => [] },
  parcel: { text: "一团空气。上升时它膨胀并冷却;饱和之后冷却得更慢,因为凝结会释放热量。下沉时它被压缩而升温。", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["地面的高度", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "温跃层以下的冷水:密度大,并富含下沉有机物分解产生的养分。", facts: () => [] },
  warm: { text: "温暖的表层水。信风把它堆积在西边;信风减弱时,它向东扩散。", facts: s => { const e = M.enso(s.c); return [["Niño 3.4 距平(模型)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "温跃层,即温度随深度迅速下降的地方。正常年份它向东倾斜上翘,厄尔尼诺期间则变平。", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "印度尼西亚和澳大利亚北部:暖水在附近时多雨,厄尔尼诺期间干旱。", facts: () => [] },
  samerica: { text: "秘鲁和厄瓜多尔:通常干燥,近海有冷水上涌;厄尔尼诺年份发生洪水。", facts: () => [] },
  tradesE: { text: "信风,沿赤道由东向西吹。它在厄尔尼诺时减弱,在拉尼娜时增强。", facts: s => [['strength', `为正常值的 ${pct(Math.max(0, M.trades(M.enso(s.c))))}`]] },
  upwell: { text: "南美洲沿海的上升流:表层水被推向西边,冷而富含养分的水上升来补充,养育浮游生物和鳀鱼渔业。", facts: () => [] },
  storms: { text: "上升气流和暴雨位于最暖的水域之上。厄尔尼诺时它们向东移到中太平洋。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
