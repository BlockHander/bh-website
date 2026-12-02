// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "第8章", title: "水体与陆地污染", sub: "我们排放了什么,它去了哪里,它有什么作用",
    body: `
      <p class="lede">污染是指人类释放的、危害生物或其居住地的任何物质或能量。本章追踪它进入水体和陆地,然后进入食物网,再进入我们自身。</p>
      <p>图中的金字塔是湖中一条模型食物链。浮游植物含有 ${ppm(0)} ppm(百万分之一)的持久性毒素。上面每一级所含的活体质量是下一级的十分之一,却保留了几乎全部所摄入的毒素。在这个模型中,浓度每上一级就增加到 ${M.FACTOR} 倍,到顶端食鱼鸟体内达到 ${ppm(3)} ppm。</p>
      <p>本章先讲污染从何而来,以及它对河流、湿地、湖泊和海岸有什么影响。然后转向起激素作用、能存留数十年或沿食物链浓缩的化学物质。接着是我们产生的废物以及如何处理:填埋场、回收、污水处理厂。最后讲如何衡量毒性,以及污染和病原体如何影响人体健康。</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "食物链上的毒素",
  },
  {
    kicker: '8.1', title: "污染的来源", sub: "点源与非点源",
    body: `
      <p class="lede">污染物进入水体或土地，要么来自一个可以指出的地点，要么来自分散在整个地貌中的许多地点。</p>
      <p><b>点源</b>是单一的、可确定的来源：工厂的排放管、污水处理厂的排污口、烟囱。图中它是红色的烟羽，全部从一根管道排出。</p>
      <p><b>非点源</b>是分散的：污染来自很大的区域，没有单一的进入地点。雨水把化肥、粪肥和农药从农田冲走，把油、融雪盐、宠物粪便和垃圾从街道和草坪冲走。建筑工地上裸露的土壤作为泥沙被冲走。图中，蓝色的径流沿着农田一路渗入。</p>
      <p><b>为什么重要。</b>点源容易找到、测量和监管。根据美国《清洁水法》(1972)，任何从点源向地表水排放的单位都需要许可证，限制它可以排放的物质。非点源污染更难追踪和控制，所以它现在是美国河流和湖泊受污染的更大原因。减少它要靠改变土地利用：沿溪流设置植被缓冲带、少施化肥、种植覆盖作物，以及使用透水铺装。</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "点源和非点源",
  },
  {
    kicker: '8.2', title: "人类对生态系统的影响", sub: "耐受性、石油、泥沙、金属和氧垂",
    body: `
      <p class="lede">每种生物对一种污染物都有一个<b>耐受范围</b>。在其最适范围之外，它受到胁迫：生长减少，繁殖减少，超出其限度就会死亡。</p>
      <p><b>氧垂曲线</b>绘出溶解氧 (DO) 随有机废物来源（如污水排放口）下游距离的变化。分解废物的微生物消耗氧气；其<b>生化需氧量</b> (BOD) 就是它们将要消耗的氧气量。在排放口下游，氧气的消耗比空气补充得快，DO 下垂。随着废物被用尽，从空气中溶入的氧气重新占优，河流得以恢复。</p>
      <p><b>图中</b>是一条模型河流。在排放口，BOD 跃升到 ${S.L0} mg/L。氧气在下游约 ${Math.round(M.SAG_XC)} km 处降到最低的 ${F(M.SAG_MIN)} mg/L，并从约 ${Math.round(M.SAG_LOW[0])} km 到 ${Math.round(M.SAG_LOW[1])} km 一直低于许多鱼类受到胁迫的 ${M.FISH_MIN} mg/L。鱼类在这一河段离开或死亡；耐受的蠕虫和细菌则繁盛。</p>
      <p><b>其他影响。</b></p>
      <ul>
        <li><b>珊瑚礁</b>受到海洋变暖、泥沙径流和破坏性捕鱼方式的损害。</li>
        <li><b>石油泄漏</b>，如深水地平线事故（墨西哥湾，2010 年），用有毒的烃类杀死海洋生物，并包裹鸟类的羽毛和哺乳动物的毛皮。冲上岸的石油损害渔业和旅游业。</li>
        <li><b>死区</b>是由营养物质污染造成的海洋低氧区域 (8.5)。</li>
        <li>来自采矿、工业和燃烧化石燃料的<b>重金属</b>可能进入地下水和饮用水。燃煤会释放<b>汞</b>，汞沉降到水中。</li>
        <li>水中的<b>垃圾</b>会噎住并堵塞动物的消化道，并把有毒物质带入食物链。</li>
        <li><b>泥沙</b>使水变浑浊，减少到达生产者的光，并使依靠视觉捕猎的捕食者看不见猎物。沉降后，它可能掩埋鱼卵。</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "氧垂曲线",
  },
  {
    kicker: '8.3', title: "内分泌干扰物", sub: "冒充激素的化学物质",
    body: `
      <p class="lede">内分泌系统通过激素控制生长、发育和繁殖：激素是作用于具有匹配受体的细胞的化学信号。<b>内分泌干扰物</b>是干扰该系统的化学物质。</p>
      <p><b>图中。</b>只有当激素（蓝色）与细胞的某个受体结合时，细胞才会对它做出反应；结合了的受体会启动基因。<b>类似物</b>（红色）的形状与激素足够接近，能与同一个受体结合，所以在身体并未发出信号时就启动了反应。其他干扰物<b>阻断</b>受体，使真正的激素无法起作用，或者改变身体产生或分解的激素量。</p>
      <p><b>影响。</b>由于激素引导发育，在错误的时间摄入小剂量也可能产生很大影响。内分泌干扰物与出生缺陷、发育障碍以及鱼类和其他野生动物的性别失衡有关：在污水排放口和农田径流下游，已发现睾丸中含有卵细胞的雄鱼。</p>
      <p><b>例子</b>包括除草剂阿特拉津、杀虫剂 DDT、多氯联苯 (PCB)、某些塑料中的双酚 A (BPA)、使塑料变软的邻苯二甲酸盐，以及来自避孕药的合成雌激素，它能通过污水处理进入河流。</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "一种激素及其类似物",
  },
  {
    kicker: '8.4', title: "人类对湿地和红树林的影响", sub: "我们排干的服务功能",
    body: `
      <p class="lede">湿地是一年中至少一部分时间被水浸透的土地：沼泽、泥沼、泥炭沼泽。红树林是耐盐的树木，沿热带海岸形成森林。</p>
      <p><b>生态系统服务。</b>湿地净化水：植物和沉积物截留污染物和营养物质，并使水流减慢，让泥沙沉降。它们储存洪水并缓慢释放，补给地下水，并为鱼类、鸟类和无脊椎动物提供栖息地和育幼场所。红树林保护海岸免受风暴潮和侵蚀，其盘根错节的根系为幼鱼提供庇护。</p>
      <p><b>图中。</b>一个风暴浪穿过 ${M.WAVE.belt} m 的红树林。支柱根拖曳流动的水，在这个模型中，海浪到达岸边时只剩下 ${pct(M.WAVE.keep)} 的高度。在 ${M.WAVE.belt} m 红树林上测得的削减幅度大约在 13% 到 66% 之间。</p>
      <p><b>威胁。</b>湿地和红树林被排干填平，用于商业开发和农场，被清除用来建虾塘，被大坝淹没或断水，并因过度捕捞以及农业径流和工业带来的污染物而退化。</p>
      <p><b>损失。</b>美国本土 48 州在 1780 年代约有 ${W.before} million 英亩湿地，到 1980 年代约有 ${W.after} million 英亩：</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "红树林消减风暴浪",
  },
  {
    kicker: '8.5', title: "富营养化", sub: "水中的食物太多",
    body: `
      <p class="lede">富营养化是水体被营养物质（主要是氮和磷）富集，导致藻类失控生长，然后使水体缺氧。</p>
      <p><b>过程</b>，如图中一年的演变：</p>
      <ol>
        <li>径流把化肥、粪肥（包括来自饲养场的）和污水中的硝酸盐和磷酸盐带入水中。</li>
        <li>藻类不再受营养物质限制，大量繁殖。藻华遮蔽了扎根在下方的植物，它们死亡。</li>
        <li>藻类死亡并下沉。细菌通过有氧呼吸分解它们，耗尽溶解氧。</li>
        <li>深层水变得<b>缺氧</b>（氧气低于 ${M.EUTRO.hypoxic} mg/L）。鱼类离开或死亡；蛤等不能移动的动物死亡。在模型中，底层水的氧气从 ${M.EUTRO.DOtop} 降到 ${F(M.EUTRO.DOlow)} mg/L。</li>
        <li>秋季，降温和风暴使水混合，氧气恢复，直到下一个春天。</li>
      </ol>
      <p><b>贫营养</b>水体营养物质少而氧气多，常常清澈而深。<b>富营养</b>水体营养物质丰富，因藻类而浑浊，深处氧气少。湖泊在数百年里自然地变得富营养；人类的营养物质污染（<b>人为富营养化</b>）则在数年里就能做到。</p>
      <p><b>死区。</b>沿密西西比河向下游携带的营养物质，每年夏天都在墨西哥湾形成一个死区。2017 年它的面积为 ${k(G.y2017)} 平方英里，约 ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km²，是有记录以来最大的；联邦和州工作组设定的目标是 ${k(G.goal)} 平方英里。</p>
      <p><b>解决办法：</b>少施化肥并选好施肥时间，设置缓冲带和恢复湿地以截留营养物质，管理粪肥，以及用污水处理厂去除氮和磷 (8.11)。</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "一年中的一个湖泊",
  },
  {
    kicker: '8.6', title: "热污染", sub: "作为污染物的热",
    body: `
      <p class="lede">热污染是释放到水中的热量，使水温升高到足以伤害水中生物。</p>
      <p>发电厂和工厂从河流、湖泊和海洋取水来冷却设备，然后以更高的温度排回。去除溪流沿岸的遮阴树和来自炽热路面的径流也会使水变暖。</p>
      <p><b>温水能溶解的氧气更少。</b>图中绘出了淡水在每个温度下所能溶解的最大氧气量：</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>发电厂上游 ${M.THERMAL.up} °C 的水可溶解 ${F(M.doSat(M.THERMAL.up))} mg/L；排放口下游 ${M.THERMAL.out} °C 的水只能溶解 ${F(M.doSat(M.THERMAL.out))} mg/L，少了 ${F(M.DROP)} mg/L。</p>
      <p>同时，较暖的水提高了鱼类和其他变温动物的代谢率，所以它们在可用氧气变少的时候需要更多氧气。温度的突然变化可以直接致死：<b>热休克</b>。</p>
      <p><b>解决办法。</b>冷却塔和冷却池让水在排回之前向空气散热。</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "氧气溶解度与温度",
  },
  {
    kicker: '8.7', title: "持久性有机污染物", sub: "POP：生来持久，也确实持久",
    body: `
      <p class="lede">持久性有机污染物 (POP) 是合成的含碳化学物质，在环境中不易分解。</p>
      <p><b>什么构成了 POP。</b></p>
      <ul>
        <li><b>持久：</b>它们抵抗光、化学反应和微生物的分解，可持续数年或数十年。</li>
        <li><b>脂溶性：</b>它们溶于脂肪和油而不是水，所以储存在动物的脂肪组织中而不是被排出，并在食物网中积累 (8.8)。</li>
        <li><b>可迁移：</b>它们随风和水远距离传播。</li>
      </ul>
      <p><b>图中。</b>一些 POP 在温暖的地方蒸发，被风带走，在较冷的地方凝结。它们再次蒸发，再次迁移，最后到达不再蒸发的寒冷地区。这就是为什么 POP 积累在北极，远离它们曾经使用的地方，积累在海豹、鲸和北极熊的脂肪中，以及吃它们的人体内。</p>
      <p><b>例子：</b>杀虫剂 DDT；曾用于电气设备的 PCB；以及焚烧某些废物产生的副产品二噁英。POP 与癌症、神经系统和免疫系统损伤以及内分泌干扰有关 (8.3)。</p>
      <p>《<b>斯德哥尔摩公约</b>》（${M.STOCKHOLM.signed} 年，${M.STOCKHOLM.force} 年生效）在全球范围内禁止或限制 POP。它起初有 ${M.STOCKHOLM.first}，此后又增加了更多。在别无他法的地方，DDT 仍被允许用于室内喷洒以对付疟疾蚊子。</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "持久性污染物跳跃到北极",
  },
  {
    kicker: '8.8', title: "生物累积与生物放大", sub: "沿食物链成倍增加的浓度",
    body: `
      <p class="lede"><b>生物累积</b>是一种物质在一个生物体内一生中的积累，此时它摄入该物质的速度比排出的速度快。<b>生物放大</b>是浓度从一个营养级到下一个营养级的上升。</p>
      <p>两者都需要持久且脂溶性的物质，就像 8.7 中的 POP 和甲基汞。生物体将其储存在脂肪中。捕食者一生要吃许多猎物，并保留所有猎物中的毒素，但食物中的大部分能量以热的形式损失（10% 法则）。所以毒素最终分布在少得多的身体质量中，浓度也随之上升。</p>
      <p><b>图中</b>（假设数字）。每个立方体的体积是下一个的十分之一，但含有相同量的毒素（红色），所以浓度在每一级都乘以 ${M.FACTOR}：</p>
      <table class="data">
        <tr><th>营养级</th><th>毒素 (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>真实数据。</b>1960 年代，在长岛的一个河口，水中的 DDT 约为 ${M.WOODWELL.water} ppm，浮游生物中为 ${M.WOODWELL.plankton} ppm，在鸬鹚和秋沙鸭等食鱼鸟类中达到数十 ppm。</p>
      <p><b>影响。</b>DDT 使白头海雕、鱼鹰、游隼和褐鹈鹕的蛋壳变得很薄，在亲鸟身下破裂，它们的种群数量骤减。1972 年美国禁用 DDT 后，它们得以恢复。汞也会生物放大，所以剑鱼、鲨鱼和王鲭等大型、长寿的捕食性鱼类体内含量最高，建议孕妇避免食用。</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "生物放大金字塔",
  },
  {
    kicker: '8.9', title: "固体废物处理", sub: "垃圾填埋场、焚化炉，以及它们泄漏的东西",
    body: `
      <p class="lede">城市固体废物 (MSW) 是来自家庭、学校和企业的垃圾：纸张、食物、庭院修剪物、塑料、金属、玻璃。2018 年，美国产生了 ${M.MSW_TOTAL} million 吨，平均每人每天约 ${F(M.LB_PER_DAY)} 磅，其中 ${pct(mst("填埋") / M.MSW_TOTAL)} 进入了垃圾填埋场。</p>
      <p><b>卫生填埋场</b>（图中）的建造是为了让废物远离水和空气：</p>
      <ul>
        <li>由压实的黏土和塑料薄膜构成的底部<b>衬层</b>，使液体无法到达地下水；</li>
        <li>由砾石中的管道组成的<b>渗滤液收集系统</b>。<b>渗滤液</b>是渗过废物并带走其污染物的雨水和液体。它被抽出并加以处理；</li>
        <li>压实废物的<b>单元</b>，每天用土覆盖，以防异味、害虫和垃圾被风吹散；</li>
        <li>收集<b>甲烷</b>的<b>气井</b>，甲烷由细菌在无氧条件下分解废物产生。甲烷是强温室气体，并且可能爆炸；被收集后，它被燃烧或用来发电；</li>
        <li>填埋场填满后用黏土和土壤做成的<b>封盖</b>。</li>
      </ul>
      <p><b>问题。</b>衬层可能泄漏，使渗滤液进入地下水。被掩埋的废物因干燥缺氧而分解得很慢：从旧填埋场挖出的报纸仍然可以阅读。垃圾填埋场常常设在低收入社区附近。</p>
      <p><b>焚烧</b>燃烧废物，使其体积减少约 80% 到 90%，并产生可用于发电的热量。它会释放空气污染物，并留下有毒的灰烬，这些灰烬本身还要填埋。</p>
      <p><b>电子垃圾</b>（旧手机和电脑）含有铅、镉和汞，可能在垃圾填埋场中渗出。进入海洋的塑料聚集在海洋环流中，如大太平洋垃圾带。</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "卫生填埋场剖面",
  },
  {
    kicker: '8.10', title: "减少废物的方法", sub: "减量、再利用、回收、堆肥",
    body: `
      <p class="lede">最好的废物是从未产生的废物。优先顺序是先<b>减量</b>，再<b>再利用</b>，最后<b>回收</b>。</p>
      <p><b>减量</b>意味着少用：更少的包装、更耐用的产品、只买需要的东西。<b>再利用</b>意味着原样再次使用某物，如可重复灌装的瓶子。两者都节省了制造新产品的能源和材料。</p>
      <p><b>回收</b>把废物变成新产品的原料。它节约资源和能源：回收的铝比用矿石制造的铝少用约 ${pct(M.ALUMINUM_SAVED)} 的能源。但收集、分拣和再加工也要用能源，回收材料的质量往往较低，而且回收只有在该材料有市场的地方才行得通。</p>
      <p><b>堆肥</b>让微生物在有氧条件下将食物和庭院废物分解成土壤改良剂，而不是垃圾填埋场的甲烷。食物和庭院废物合计约占美国 MSW 的三分之一。</p>
      <p><b>电子垃圾</b>可以拆解，以回收金、铜和其他金属，并使重金属不进入垃圾填埋场。</p>
      <p><b>图中。</b>2018 年美国 MSW 的去向（million 吨）：</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>总计</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>减缓填埋场的影响。</b>填埋场的甲烷可以被收集并燃烧发电，关闭的填埋场在封盖后可以变成公园和高尔夫球场。</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "2018 年美国废物的去向",
  },
  {
    kicker: '8.11', title: "污水处理", sub: "一级、二级、三级",
    body: `
      <p class="lede">污水处理在废水排回河流、湖泊或海洋之前，去除其中的固体、有机物、营养物质和病原体。</p>
      <ol>
        <li><b>一级处理</b>是物理的。格栅截住大的物体；然后水在池中静置，固体沉降为<b>污泥</b>，油脂浮起被撇去。</li>
        <li><b>二级处理</b>是生物的。空气被泵入水中，好氧细菌吃掉溶解的有机物。然后细菌在第二个池中沉降。</li>
        <li><b>三级处理</b>使用生态或化学过程，如人工湿地或化学药剂，去除剩下的物质，特别是会导致富营养化的氮和磷。</li>
        <li>用氯、紫外线或臭氧进行<b>消毒</b>，在水排放之前杀死病原体。</li>
      </ol>
      <p><b>图中</b>追踪水在一座典型处理厂中的 BOD (8.2)：原水 ${M.RAW_BOD} mg/L，一级沉降后 ${st('primary')} mg/L，二级处理后 ${st('secondary')} mg/L。去除率为</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>美国的处理厂必须至少达到二级处理：月平均 BOD 不超过 ${M.SEC_STD.bod} mg/L，且去除率至少 ${pct(M.SEC_STD.removal)}。</p>
      <p><b>污泥</b>由细菌消化，产生可作处理厂燃料的甲烷。然后被填埋、焚烧，或者如果足够干净，就作为肥料施到农田里。<b>问题：</b>大雨时，下水道同时输送雨水的老城市会发生溢流，把未经处理的污水排入河流。处理并不能去除所有药物和其他化学物质。</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "一座污水处理厂",
  },
  {
    kicker: '8.12', title: "致死剂量 50% (LD50)", sub: "杀死一半个体的剂量",
    body: `
      <p class="lede">LD50 是杀死一个试验群体中 50% 个体的化学品剂量。它是衡量一种物质急性毒性的标准指标。</p>
      <p>它按每千克体重给出，通常以毫克每千克 (mg/kg) 为单位，这样就可以在不同大小的动物之间比较。<b>LD50 越低，化学品毒性越强</b>：杀死所需的量越少。</p>
      <p><b>图中</b>（一种假设的农药）。五组、每组 ${T.n} 只大鼠被给予从 ${T.doses[0]} 到 ${k(T.doses[T.doses.length - 1])} mg/kg 的剂量，14 天后统计死亡数：</p>
      <table class="data">
        <tr><th>剂量 (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>死亡数</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>死亡百分比</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>一半的大鼠在 ${M.LD50_TEST} mg/kg 时死亡：这就是 LD50。</p>
      <p><b>大鼠的一些经口 LD50：</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>换算。</b>对于敏感性相同的 70 kg 动物，咖啡因的 LD50 将是</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>把动物实验结果应用到人身上是不确定的，因为不同物种吸收和分解化学物质的方式不同。伦理禁止对人进行这类试验，所以毒理学家依靠动物试验、细胞培养和意外接触的数据。</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "一次 LD50 试验",
  },
  {
    kicker: '8.13', title: "剂量-反应曲线", sub: "效应如何随剂量增长",
    body: `
      <p class="lede">剂量-反应曲线描述的是随剂量上升，化学品对生物体的效应，或一个群体中的死亡率。</p>
      <p>以剂量的对数作图时，曲线呈 S 形。低剂量时测不到效应；效应首次出现的剂量就是<b>阈值</b>。然后反应急剧上升，在几乎所有个体都有反应时趋于平缓。</p>
      <p><b>读图</b>（一种假设的药物）：</p>
      <ul>
        <li><b>ED50</b>（有效剂量 50%）是群体中一半个体表现出预期效应的剂量：${D.ED50} mg/kg（蓝色）；</li>
        <li><b>LD50</b> 是一半个体死亡的剂量：${D.LD50} mg/kg（红色）；</li>
        <li>低于约 ${Math.round(M.LETHAL_1)} mg/kg 时，死亡的不到 1%：这是致死阈值。</li>
      </ul>
      <p>两条曲线之间的差距越宽，药物越安全。一种度量是治疗指数：</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>LD50 衡量的是一次大剂量造成的<b>急性</b>毒性。<b>慢性</b>效应，即长期小剂量造成的效应，如癌症或器官损伤，需要其他研究。</p>
      <p>剂量-反应数据还用来设定安全限值。监管者找出动物实验中未观察到效应的最高剂量，并除以安全系数（常为 100），以考虑物种之间和人与人之间的差异。</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "剂量-反应曲线",
  },
  {
    kicker: '8.14', title: "污染与人类健康", sub: "暴露、因果关系",
    body: `
      <p class="lede">要确立一种污染物与人类健康问题之间的因果关系可能很困难，因为人们同时接触许多化学物质和污染物。</p>
      <p><b>为什么困难。</b>效应可能在接触几十年后才出现。饮食、吸烟、基因和收入也会影响健康。两种化学物质一起造成的伤害可能超过各自单独伤害之和（<b>协同作用</b>）。而且故意让人暴露的实验是不道德的，所以科学家依靠<b>流行病学</b>：比较暴露多和暴露少的人群的健康状况。</p>
      <p><b>暴露途径</b>（图中）：吸入（红色）、随水和食物吞咽（蓝色）和经皮肤吸收（灰色）。</p>
      <ul>
        <li><b>痢疾</b>是一种引起严重腹泻的肠道感染，由溪流和河流中未经处理的污水引起。</li>
        <li><b>间皮瘤</b>是肺和胸腔内膜的一种癌症，主要由吸入<b>石棉</b>纤维引起，石棉曾用于隔热和建筑材料。</li>
        <li>来自光化学烟雾的<b>对流层臭氧</b>刺激气道，降低肺功能，并加重哮喘。</li>
        <li><b>铅</b>损害神经系统，对儿童尤甚。在密歇根州弗林特，2014 年水源的变更腐蚀了旧的铅管。</li>
        <li>1950 年代，来自一家化工厂的<b>汞</b>使日本水俣湾吃该湾鱼类的人中毒。</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "暴露途径",
  },
  {
    kicker: '8.15', title: "病原体和传染病", sub: "生物性病因及其传播方式",
    body: `
      <p class="lede">病原体是引起疾病的生物或病毒。病原体会适应新的机会，在人类群体中感染和传播。</p>
      <p><b>在哪里传播。</b>无论卫生条件看起来如何，特定的病原体都可以出现在许多环境中。贫穷、低收入的地区往往缺乏安全的废物处理，饮用水受到污染，这有助于传染病传播。随着气候变化使温暖的热带型气候带向北和向南扩展，由蚊子等<b>媒介</b>携带的疾病也随之扩散。</p>
      <p><b>图中。</b>疟疾由一种寄生虫，即<i>疟原虫</i>引起，由<i>按蚊</i>在人与人之间传播。蚊子叮咬感染者时吸入寄生虫，并在下一次叮咬时将其传出。2022 年有约 ${Math.round(M.MALARIA.cases / 1e6)} million 例病例和 ${k(M.MALARIA.deaths)} 例死亡，其中 ${pct(M.MALARIA.africa)} 的病例在非洲，大多在撒哈拉以南非洲。</p>
      <table class="data">
        <tr><th>疾病</th><th>病因</th><th>如何传播</th></tr>
        <tr><td>鼠疫</td><td>细菌</td><td>被感染的跳蚤叮咬；接触被感染的体液或组织</td></tr>
        <tr><td>肺结核</td><td>细菌</td><td>咳到空气中；攻击肺部</td></tr>
        <tr><td>疟疾</td><td>寄生虫</td><td>被感染的蚊子叮咬</td></tr>
        <tr><td>西尼罗病毒</td><td>病毒</td><td>被感染的蚊子叮咬</td></tr>
        <tr><td>SARS</td><td>病毒</td><td>吸入空气传播的飞沫；一种肺炎</td></tr>
        <tr><td>MERS</td><td>病毒</td><td>从动物（骆驼）传给人；呼吸道疾病</td></tr>
        <tr><td>寨卡</td><td>病毒</td><td>被感染的蚊子叮咬；也可通过性接触</td></tr>
        <tr><td>霍乱</td><td>细菌</td><td>被污水污染的水</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "携带疟疾的蚊子",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "河流会把进入其中的东西带向下游，所以一个地方的污染会影响它下方的每一个地方。", facts: () => [] },
  banks: { text: "河两岸的土地：对岸是一座工厂，近岸是农田。", facts: () => [] },
  factory: { text: "一座在生产过程中用水的工厂。它排出的东西通过一根管道流出。", facts: () => [] },
  pipe: { text: "点源：污染进入的一个可确定的地点。容易采样，根据《清洁水法》，它需要许可证来限制其排放物。", facts: () => [] },
  fields: { text: "化肥、粪肥和农药撒在整片农田上。没有单一的地点把它们带入河中。", facts: () => [] },
  plume: { text: "管道排出的废水，随着向下游流动而扩散并被稀释。", facts: () => [] },
  runoff: { text: "非点源：雨水把污染物从很大的区域冲下来，沿着整个河岸进入河流。", facts: () => [] },
  // 8.2
  docurve: { text: "排放口下游的溶解氧。在微生物消耗氧气快于氧气从空气中溶入的地方，它下垂，然后恢复。", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${Math.round(M.SAG_XC)} km 处 ${F(M.SAG_MIN)} mg/L`]]; } },
  bodcurve: { text: "生化需氧量：微生物分解废物将要消耗的氧气量。它在排放口处最高，随着废物被消耗而下降。", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "污水排放口，一个点源。上游的河水是干净的；其下游 BOD 跃升。", facts: () => [["上游的 BOD", `${S.Lup} mg/L`], ["混合后的 BOD", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L：低于大约这个值，许多鱼类就受到胁迫。氧垂使河流在数十千米内都低于这个值。`, facts: () => [["线以下", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "一个靶细胞。只有具有某种激素受体的细胞才会对它做出反应。", facts: s => [['receptors', `${M.ENDO.receptors}`], ["现已结合", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "握着其激素的受体在这里启动或关闭特定的基因。", facts: () => [] },
  receptors: { text: "每个受体只适合一种形状的分子。形状足够像激素的类似物也能结合。", facts: s => [["结合了激素", `${bn(s).hormone}`], ["结合了类似物", `${bn(s).mimic}`]] },
  hormone: { text: "天然激素，由身体在正确的时间以正确的量产生。", facts: () => [] },
  mimic: { text: "充当类似物的内分泌干扰物：它与受体结合，在身体并未发出信号时就启动了反应。", facts: s => [["现已结合", `${bn(s).mimic}`]] },
  signal: { text: "反应：基因被启动。激素引导生长、发育和繁殖，所以在错误的时间出现的错误信号会造成出生缺陷或改变性发育。", facts: () => [] },
  // 8.4
  shore: { text: "海岸后面的住宅和农场，受红树林保护，免受风暴浪和侵蚀。", facts: () => [] },
  sea: { text: "沿海浅水。", facts: () => [] },
  mangroves: { text: "红树林：耐盐的树木。除了保护海岸，它们还截留泥沙、过滤污染物，并为幼鱼提供庇护。", facts: () => [["森林宽度", `${M.WAVE.belt} m`]] },
  roots: { text: "支柱根弓形向下扎入泥中。它们盘根错节，拖曳流动的水，从波浪中带走能量。", facts: () => [] },
  wave: { text: `一个风暴浪。在这个模型中，它在森林中稳步降低高度，经过 ${M.WAVE.belt} m 后只剩下 ${pct(M.WAVE.keep)} 的高度。`, facts: s => { const w = wv(s); return [["进入森林", w.d < 0 ? "仍在海上" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "一个湖泊：上层是有光照的表层水，下层是冷的深层水，只通过混合获得氧气。", facts: s => [["底层氧气", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "施了肥的农田。春雨把硝酸盐和磷酸盐冲入湖中。", facts: () => [] },
  nutrients: { text: "硝酸盐和磷酸盐。它们在水中通常稀少，限制着藻类的生长量；加入后，藻类就会大量繁殖。", facts: () => [] },
  algae: { text: "藻华。它遮蔽下方的植物，死亡后，它养育消耗氧气的分解者。", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "死去的藻类下沉。分解它们的细菌在有氧呼吸中消耗氧气，在深水中比混合补充氧气的速度更快。", facts: () => [] },
  oxygen: { text: `溶解氧。低于 ${M.EUTRO.hypoxic} mg/L 时水体缺氧，大多数动物无法在其中生存。`, facts: s => [["底层水", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "鱼类如果可以，就游向上层，离开缺氧的水；被困住的就会死亡，造成鱼类死亡事件。", facts: () => [] },
  // 8.6
  sat: { text: "海平面处淡水所能溶解的最大氧气量与温度的关系。温度越高，溶解越少。", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "被发电厂冷却水加热的河水。", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["可溶解", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "变暖还加快了鱼的代谢，所以在水中溶解氧减少的时候，它们需要更多氧气。", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "地球表面，从温暖的热带到寒冷的北极。", facts: () => [] },
  ice: { text: "北极：太冷，化学物质无法再次蒸发，所以它们留在那里并进入食物网。", facts: () => [] },
  wind: { text: "风把蒸发的化学物质带到远离其使用地点的地方。", facts: () => [] },
  popmol: { text: "一种持久性有机污染物。它抵抗分解，溶于脂肪，并随风和水传播。", facts: () => [["斯德哥尔摩公约", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "毒素：持久且脂溶性，所以被储存而不是排出，并随食物向上传递。", facts: () => [["每一级的倍数", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `是下一级生物量的十分之一，含有它所吃的一切东西中的毒素。` : "生产者，从水中吸收毒素。"}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× 生产者的", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "每一级都吃下一级。食物约 90% 的能量以热的形式损失，但几乎所有的毒素都被保留。", facts: () => [] },
  // 8.9
  groundwater: { text: "垃圾填埋场下面的含水层。不让渗滤液进入其中是衬层的任务。", facts: () => [] },
  clayliner: { text: "压实的黏土：水通过它的速度非常慢。", facts: () => [] },
  plastic: { text: "黏土上的塑料衬层。两者共同构成屏障；如果撕裂，渗滤液就可能到达地下水。", facts: () => [] },
  leachpipes: { text: "砾石中的穿孔管道收集垃圾填埋场底部的渗滤液，以便抽出并处理。", facts: () => [] },
  cells: { text: "废物被摊开、压实，每天用土覆盖，形成一个个单元。", facts: () => [["填埋,美国 2018 年", `${mst("填埋")} 百万吨`]] },
  cap: { text: "垃圾填埋场填满后,用黏土盖层、衬层和土壤封住,防止雨水渗入,并在上面种草。", facts: () => [] },
  wells: { text: "气体井抽取填埋气(约一半是甲烷),用于火炬燃烧或发电。", facts: () => [] },
  methane: { text: "甲烷,由细菌在无氧条件下分解废物产生。它是温室气体,而且易爆。", facts: () => [] },
  leachate: { text: "渗滤液:渗过废物的雨水和液体,一路带上污染物。", facts: () => [] },
  // 8.10
  landfillbar: { text: "填埋:占 2018 年美国全部城市固体废物的一半。", facts: () => [['tons', `${mst("填埋")} million`], ['share', `${F(100 * mst("填埋") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "未进入垃圾填埋场:被回收、带能量回收地焚烧、堆肥,或以喂养动物等其他方式处理。", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} 百万吨`]) },
  // 8.11
  sewer: { text: "来自家庭和企业的原污水:携带人类排泄物、食物残渣、肥皂和沙砾的水。", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "格栅拦截破布、塑料和木棍。接着沙砾沉降下来。", facts: () => [] },
  primary: { text: "一级处理:缓慢流动的水让固体沉为污泥,油脂则浮起被撇除。", facts: () => [["处理后的 BOD", `${st('primary')} mg/L`]] },
  aeration: { text: "二级处理:向水中通入空气,供给好氧细菌,它们分解溶解的有机物。", facts: () => [["处理后的 BOD", `${st('aeration')} mg/L`]] },
  secondary: { text: "细菌沉淀为污泥;一部分回到曝气池,保持池中菌量。", facts: () => [["处理后的 BOD", `${st('secondary')} mg/L`]] },
  disinfect: { text: "三级处理去除氮和磷;随后用氯、紫外线或臭氧杀灭病原体。", facts: () => [] },
  effluent: { text: "处理后的水回到河流。", facts: () => [["已去除的 BOD", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "水中的有机物,按其 BOD 绘制:沉淀时略有减少,然后大部分被细菌分解。", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "固体沉为污泥,经消化后被填埋、焚烧或施于农田。", facts: () => [] },
  air: { text: "泵入的空气:为好氧细菌提供氧气。", facts: () => [] },
  // 8.12
  rats: { text: `五组,每组 ${T.n} 只大鼠,每组一个剂量。`, facts: () => [['groups', `${T.doses.length}`], ["每组大鼠数", `${T.n}`]] },
  deaths: { text: "每组的死亡数,14 天后统计。", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "每组的死亡百分比。", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "穿过各数据点拟合的一条平滑 S 形曲线。相对于剂量的对数,它关于 LD50 对称。", facts: () => [] },
  ldmark: { text: "从 50% 横向读到曲线,再向下读到剂量:即 LD50。", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "出现预期效应的人群所占比例,随剂量变化。", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "被致死的人群所占比例,随剂量变化。", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "致死阈值:低于这个剂量,死亡数太少,无法测量。", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "一个同时暴露于多种物质的人,这就是单一原因难以证明的原因。", facts: () => [] },
  lungs: { text: "细颗粒物、臭氧和石棉纤维能深入肺部。", facts: () => [] },
  gut: { text: "吞下的水和食物把病原体、铅和汞带入体内。", facts: () => [] },
  inhaled: { text: "吸入:颗粒物、对流层臭氧、石棉纤维、氡。", facts: () => [] },
  swallowed: { text: "吞下:被污水污染的水中的病原体(痢疾、霍乱)、旧水管中的铅、鱼体内的汞。", facts: () => [] },
  dermal: { text: "经皮肤吸收:一些溶剂和农药。", facts: () => [] },
  // 8.15
  personA: { text: "甲。感染时,寄生虫在血液中繁殖。", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "乙,被蚊子的下一次叮咬所感染。", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "疟原虫,疟疾的病原寄生虫。它需要两种宿主:在蚊子体内发育,在人的血液中繁殖。", facts: () => [["病例数,2022 年", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["死亡数,2022 年", k(M.MALARIA.deaths)]] },
  mosquito: { text: "按蚊:传播媒介。气候变暖使这类蚊子能生活在距赤道更远、海拔更高的地方。", facts: () => [] },
};
