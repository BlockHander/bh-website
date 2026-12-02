// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "第1章", title: "生物界：生态系统", sub: "能量如何流动，物质如何循环",
    body: `
      <p class="lede">生态系统是一个地区内所有的生物，加上它们所依赖的非生物世界。本章追踪其中的两件事：单向流动的能量，和循环往复的物质。</p>
      <p>图中是一座能量金字塔。生产者捕获到达它们的阳光的约 ${M.SUN_CAPTURED}%，这里每年每平方米 ${k(M.pEnergy(0))} kcal。上面每一级只保留下面一级的约 ${pct(M.RULE)}；其余的以热的形式离开（红色）。这就是为什么顶端这么小。</p>
      <p>本章从物种如何相互作用以及它们生活在哪里开始：陆地和水中的生物群系，由气候、光和营养物质决定。然后追踪碳、氮、磷和水的原子在生物、空气、水和岩石之间的循环。最后追踪能量：生产者捕获了多少，它如何沿营养级向上传递，以及食物链如何交织成网。</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "生态系统中的能量",
  },
  {
    kicker: '1.1', title: "生态系统导论", sub: "物种如何相互作用，竞争如何减少",
    body: `
      <p class="lede"><b>生态系统</b>是一个地区内所有的生物，加上它们所依赖的非生物（非生物因素）部分：水、土壤、空气、阳光和温度。生物（生物因素）部分通过谁吃谁、谁与谁竞争而相互联系。</p>
      <p>在<b>捕食</b>中，捕食者吃掉另一种生物，即它的猎物。<b>共生</b>是两个物种之间密切的、长期的相互作用；它的三种类型是互利共生、偏利共生和寄生。</p>
      <table class="data">
        <tr><th>相互作用</th><th>物种 1</th><th>物种 2</th><th>例子</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>（+ 表示受益，− 表示受害，0 表示不受影响。）寄生物通常以其宿主为食，但不会很快杀死它；捕食者则杀死猎物。</p>
      <p>只要资源有限，就会发生<b>竞争</b>：食物、水、光、筑巢地点。它可以发生在同一物种的成员之间，也可以发生在不同物种之间，对双方都有害，因为每一方得到的都比单独存在时少。</p>
      <p><b>资源分割</b>减少竞争：物种通过以不同的方式、在不同的地点或在不同的时间使用资源来分割资源。</p>
      <ul>
        <li><b>时间上：</b>在不同的时间，如鹰白天捕猎，猫头鹰夜间捕猎。</li>
        <li><b>空间上：</b>在不同的地点，如图中的林莺。</li>
        <li><b>形态上：</b>凭借不同的身体特征，如喙适合不同大小种子的雀。</li>
      </ul>
      <p><b>图中。</b>几种林莺在同样的云杉林中吃昆虫。1950 年代，Robert MacArthur 观察了每一种在哪里觅食。栗胁林莺（红色）主要在树顶和外围枝梢觅食。栗胸林莺（蓝色）在中部、靠近树干处觅食。黄腰白喉林莺（黑色）在树的低处觅食。它们共用这些树，但每一种都有自己的那一部分。</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "林莺分割一棵云杉",
  },
  {
    kicker: '1.2', title: "陆地生物群系", sub: "温度和降水决定了什么能生长",
    body: `
      <p class="lede"><b>生物群系</b>是一个大区域，其中的植物和动物都适应其气候。在陆地上，最重要的两个数值是平均温度和年降水量。</p>
      <p><b>图</b>是一幅气候图。每个圆盘是一个生物群系中的一个典型地点，按其年平均温度（横向）和降水量（纵向）放置。红点依次访问每一个。真实的范围很宽，而且相互重叠：生物群系是一种格局，不是一道栅栏。</p>
      <table class="data">
        <tr><th>生物群系</th><th>°C</th><th>cm/yr</th><th>特征</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>从两个方向读这幅图。在温度固定的情况下向上，雨越多，植物越多越高：在约 10 °C 时，草原让位于季节性森林，然后是雨林。横向看，温暖决定生长季的长度：苔原和荒漠的降雨都很少，但一个是冰冻的，另一个是炎热的。</p>
      <p><b>土壤养分</b>取决于分解。在热带雨林中，温暖和降雨使死亡物质迅速分解，植物立刻重新吸收养分，所以土壤本身又薄又贫瘠。在苔原和针叶林中，寒冷减慢分解，养分一直被锁在死亡物质中。</p>
      <p>用于木材的树木、淡水和其他土地资源在哪里，取决于气候、地理、纬度、海拔、养分和土壤。生物群系并非固定不变：它们的边界在过去移动过，随着气候变暖又在移动。爬山就像走向极地：生物群系随海拔变化，就像随纬度变化一样。</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "气候图上的生物群系",
  },
  {
    kicker: '1.3', title: "水生生物群系", sub: "盐度、深度、光和营养物质",
    body: `
      <p class="lede">在水中，起决定作用的因素是<b>盐度</b>、<b>深度</b>、<b>浑浊度</b>（水的浑浊程度）、<b>营养物质</b>和<b>温度</b>。它们共同决定了鱼类和其他水生资源在哪里。</p>
      <p><b>淡水</b>生物群系有溪流、河流、池塘和湖泊；它们是饮用水的重要来源。<b>海洋</b>生物群系有大洋、珊瑚礁、盐沼和河口。</p>
      <p><b>湖泊</b>有四个区带，如图中所示。</p>
      <ul>
        <li><b>沿岸带：</b>浅水边缘，光线可以到达湖底，有扎根的植物生长。</li>
        <li><b>敞水带：</b>靠近水面的开阔水域，光照足以让浮游植物进行光合作用。</li>
        <li><b>深水带：</b>光线以下的深层开阔水域，很少或没有光合作用。</li>
        <li><b>底栖带：</b>湖底沉积物，是蠕虫、昆虫幼虫和分解者的家园。</li>
      </ul>
      <p><b>光随深度减弱。</b>每一米水吸收到达它的光的相同比例。在这个湖里（假设，清澈的水），光每 ${F(M.HALF_DEPTH)} m 减半：</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>在 ${M.LAKE.photic} m 处，只剩下表面光的 ${F(M.light(M.LAKE.photic), 0)}%。这个深度通常被视为<b>光照带</b>的底部，即光合作用可以超过呼吸作用的那一层。浑浊的水有更大的 <i>k</i>，光照带更浅。</p>
      <p><b>湿地</b>的土壤一年中的大部分时间被水浸透。它们过滤污染物，吸收洪水，补给地下水。<b>河口</b>是河流与海洋交汇处，淡水与咸水在此混合；盐沼和红树林生长在那里，河流带来的营养物质使它们极具生产力。<b>珊瑚礁</b>生长在温暖、浅而清澈的水中，由与其组织中的藻类互利共生的珊瑚建造。<b>开阔大洋</b>每平方米的营养物质贫乏，但它是如此广大，以至于其中的藻类进行了地球大约一半的光合作用，提供了空气中的大部分氧气，并吸收二氧化碳。</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "湖泊的区带",
  },
  {
    kicker: '1.4', title: "碳循环", sub: "源、汇，以及留在空气中的碳",
    body: `
      <p class="lede">碳循环是碳原子在释放碳的<b>源</b>与吸收的碳多于释放的<b>汇</b>之间的移动。</p>
      <p><b>快速交换。</b>光合作用把 CO<sub>2</sub> 从空气中取出并构建成糖：是汇。植物、动物和分解者的细胞呼吸把它送回：是源。CO<sub>2</sub> 也溶解到海洋表层水中，并重新释放出来。这些交换在数年到数百年内移动碳。</p>
      <p><b>缓慢储存。</b>有些库把碳储存数百万年。海洋生物用碳酸钙建造贝壳，贝壳沉降并成为石灰岩。在分解之前就被埋藏的死亡植物和浮游生物成为煤、石油和天然气。燃烧这些<b>化石燃料</b>，在几十年内就释放出被锁了数百万年的碳。</p>
      <table class="data">
        <tr><th>碳库</th><th>碳 (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>大气的收支</b>，2010–2019 年的平均值（《全球碳预算 2020》），单位为每年千兆吨碳：</p>
      <table class="data">
        <tr><th>源</th><th>GtC/yr</th><th>汇</th><th>GtC/yr</th></tr>
        <tr><td>化石燃料和水泥</td><td>${C.fossil}</td><td>陆地植物和土壤</td><td>${C.land}</td></tr>
        <tr><td>土地利用变化</td><td>${C.landUse}</td><td>海洋</td><td>${C.ocean}</td></tr>
        <tr><th>总计</th><th>${F(M.C_SOURCES)}</th><th>总计</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>汇没有吸收的部分留在空气中：${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = 每年 ${F(M.C_GROWTH)} GtC，约为排放量的 ${pct(M.C_GROWTH / M.C_SOURCES)}。大气中每 1 ppm 的 CO<sub>2</sub> 是 ${M.GTC_PER_PPM} GtC，所以：</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>图中。</b>每个球是 ${M.C_TOKEN} GtC。一年里有 ${Math.round(M.C_SOURCES / M.C_TOKEN)} 个涌入空气（红色），有 ${Math.round(M.C_SINKS / M.C_TOKEN)} 个离开空气，去往植物（黑色）和海洋（蓝色）。红色层是剩下的部分：这一年大气 CO<sub>2</sub> 的上升量。</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "大气的碳收支",
  },
  {
    kicker: '1.5', title: "氮循环", sub: "固氮、同化、氨化、硝化、反硝化",
    body: `
      <p class="lede">氮循环是含氮的原子和分子在源与汇之间的移动。土壤中的微生物完成了其中的大部分步骤。</p>
      <p>每一种蛋白质和核酸中都有氮。<b>大气</b>含 ${M.AIR_N2}% 的 N<sub>2</sub>，是迄今为止最大的库，但 N<sub>2</sub> 的三键非常牢固，植物和动物无法利用。土壤、水和生物中的其他库，把含氮化合物保存的时间相对较短。</p>
      <p><b>图</b>追踪一个氮原子（红色）经历全部五个步骤。</p>
      <ol>
        <li><b>固氮作用。</b>某些土壤细菌把大气中的 N<sub>2</sub> 转化为氨 (NH<sub>3</sub>)。有些自由生活在土壤中；另一些生活在豆科植物（如豆类和三叶草）的根瘤中，形成互利共生。在土壤中，氨很快变成铵 (NH<sub>4</sub><sup>+</sup>)，可被生物利用。</li>
        <li><b>同化作用。</b>植物通过根吸收铵或硝酸盐，并将氮构建成蛋白质和 DNA。动物通过吃植物或其他动物来同化它。</li>
        <li><b>氨化作用。</b>当生物死亡或排泄废物时，分解者分解含氮化合物，向土壤中释放铵。</li>
        <li><b>硝化作用。</b>另一些土壤细菌把铵转化为亚硝酸盐 (NO<sub>2</sub><sup>−</sup>)，然后转化为硝酸盐 (NO<sub>3</sub><sup>−</sup>)，植物也很容易吸收硝酸盐。</li>
        <li><b>反硝化作用。</b>在积水、缺氧的土壤中，细菌把硝酸盐转化回 N<sub>2</sub>（以及一些 N<sub>2</sub>O），回到大气中。</li>
      </ol>
      <p><b>为什么氮限制生长。</b>土壤含有多少可利用的氮，受固氮速度的限制。在许多生态系统中，这使氮成为限制初级生产的因素：加入氮，植物就生长得更多。</p>
      <p><b>人类的改变。</b>工业现在大规模固定 N<sub>2</sub> 来制造化肥（哈伯-博施法），燃烧燃料则释放氮氧化物。从农田流失的化肥把硝酸盐带入河流和湖泊，促成藻华（富营养化）；在大量施肥的土壤中，反硝化作用释放更多 N<sub>2</sub>O，这是一种温室气体。</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "一个氮原子的循环之旅",
  },
  {
    kicker: '1.6', title: "磷循环", sub: "穿过岩石的缓慢循环，没有气态",
    body: `
      <p class="lede">磷循环是含磷的原子和分子在源与汇之间的移动。与碳和氮不同，它没有重要的大气部分：磷只在岩石、土壤、水和生物之间移动。</p>
      <p>生物需要磷来构成 DNA 和 RNA、ATP，以及每一层细胞膜的磷脂，脊椎动物还需要磷构成骨骼和牙齿。</p>
      <p><b>图</b>追踪一个磷原子（红色）：</p>
      <table class="data">
        <tr><th>所在位置</th><th>典型停留时间</th><th>如何离开</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>主要的库是含磷矿物的<b>岩石</b>和<b>海洋沉积物</b>。雨水和根使岩石风化，释放出被生产者吸收的磷酸盐 (PO<sub>4</sub><sup>3−</sup>)。消费者通过进食获得它；废物和分解使其返还土壤。径流把磷酸盐带到湖泊和海洋，在那里沉降成沉积物。经过数百万年，沉积物变成岩石，构造抬升使其再次升高。</p>
      <p><b>为什么磷限制生长。</b>岩石风化缓慢，所以磷在生态系统中相对稀缺。它常常是生产者的限制性营养物质，特别是在淡水和一些陆地生态系统中。</p>
      <p><b>人类的改变。</b>磷矿石被开采来制造化肥，磷酸盐长期被添加到洗涤剂中。农田径流和污水把磷带入湖泊，磷在那里是限制性营养物质：藻类大量繁殖，然后死亡，它们的分解耗尽了溶解氧（富营养化）。</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "一个磷原子的循环之旅",
  },
  {
    kicker: '1.7', title: "水文（水）循环", sub: "由太阳驱动",
    body: `
      <p class="lede">水文循环是水以固态、液态和气态在源与汇之间的移动。太阳的能量驱动它。</p>
      <p>太阳加热海洋，水<b>蒸发</b>。植物从土壤中吸水并通过叶片释放（<b>蒸腾</b>；与陆地蒸发合称<b>蒸散</b>）。水汽上升、冷却，<b>凝结</b>成云，并以<b>降水</b>的形式落下。在陆地上，水要么渗入地下（<b>下渗</b>），补给含水层中的地下水，要么在地表以<b>径流</b>的形式流入河流、湖泊和海洋。</p>
      <p><b>水在哪里</b>（Shiklomanov，1993 年）：</p>
      <table class="data">
        <tr><th>水库</th><th>占地球水的 %</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>海洋是主要的水库。所有水中只有 ${M.FRESH}% 是淡水，其中 ${M.ICE_OF_FRESH}% 冻结在冰盖和冰川中，其余的大部分在地下。冰盖和地下水是其次最大的水库，但比海洋小得多。</p>
      <p><b>每年的通量</b>（Trenberth 等，2007 年），单位为千 km³：</p>
      <table class="data">
        <tr><th></th><th>海洋</th><th>陆地</th></tr>
        <tr><td>蒸发，蒸散</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>降水</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>海洋损失的水比降回其上的雨多 ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT}；这些水汽被吹向陆地。陆地得到的比送回空中的多 ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF}，并以径流和地下水的形式把它还给大海。循环保持平衡。</p>
      <p><b>图中。</b>每个水滴是 ${M.W_TOKEN} 千 km³。太阳从海洋抬升的水，大部分直接落回海洋；一小部分被带到内陆，降在陆地上。</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "水循环",
  },
  {
    kicker: '1.8', title: "初级生产力", sub: "总的、净的，以及什么限制它",
    body: `
      <p class="lede"><b>初级生产力</b>是生产者通过光合作用把太阳能转化为有机化合物的速率。它以单位面积、单位时间的能量（或质量）来衡量，如 kcal/m²/yr。</p>
      <p><b>总初级生产力</b> (GPP) 是一个地区光合作用的总速率。生产者通过自己的细胞呼吸 (R) 燃烧掉它们制造的一部分。剩下的以新的植物体的形式储存，可供消费者利用，就是<b>净初级生产力</b>：</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>例子</b>（假设）。一片森林一年里每 m² 固定了 ${k(M.FOREST.gpp)} g 植物体，并呼吸消耗了其中的 ${k(M.FOREST.r)} g。NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/yr，是 GPP 的 ${pct(M.FOREST_NPP / M.FOREST.gpp)}。这就是图表下方的堆叠条。</p>
      <p><b>图</b>按生态系统对平均 NPP 排序（Whittaker，1975 年）：</p>
      <table class="data">
        <tr><th>生态系统</th><th>NPP (g/m²/yr)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>在光、水、温暖和营养物质都充足的地方，生产力最高：珊瑚礁、热带雨林、沼泽和河口，那里河流带来营养物质。荒漠受水限制，苔原受寒冷限制，开阔大洋受稀少的营养物质限制。即便如此，开阔大洋覆盖了地球的很大部分，所以它的总产量也十分巨大。</p>
      <p><b>水中的光。</b>水对不同颜色的阳光吸收不均。红光在最上面几米内就被吸收，而蓝光穿透最深，在清澈的海水中超过 100 m，所以大多数水生生产者生活在靠近表层的地方。</p>
      <p><b>效率。</b>生产者只捕获到达它们的阳光的大约 ${M.SUN_CAPTURED}%；其余的被反射、穿过，或使叶片变暖。</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "各生态系统的净初级生产力",
  },
  {
    kicker: '1.9', title: "营养级", sub: "食物链中的热力学定律",
    body: `
      <p class="lede">所有生态系统都依赖持续的能量供应，几乎总是来自太阳。能量以光的形式进入，作为食物在生物之间传递，并以热的形式离开。</p>
      <p>每一个取食步骤是一个<b>营养级</b>：</p>
      <table class="data">
        <tr><th>营养级</th><th>吃什么</th><th>例子</th></tr>
        <tr><td>生产者（自养生物）</td><td>通过光合作用制造食物</td><td>草、树、藻类</td></tr>
        <tr><td>初级消费者</td><td>生产者</td><td>食草动物：蝗虫、鹿</td></tr>
        <tr><td>次级消费者</td><td>初级消费者</td><td>食肉动物和杂食动物：蛙、小鼠</td></tr>
        <tr><td>三级消费者</td><td>次级消费者</td><td>食肉动物：蛇、鹰</td></tr>
      </table>
      <p><b>分解者</b>（细菌和真菌）和<b>碎屑食者</b>（蚯蚓、马陆、蜣螂）以来自每一级的死亡物质和废物为食。</p>
      <p><b>热力学第一定律：</b>能量既不会被创造也不会被消灭，只会改变形式。一只动物的能量收支必须平衡。<b>第二定律：</b>每次能量转化都把一部分能量变成热，而没有生物能用热来做功。所以能量在生态系统中是单向流动的；它不循环。</p>
      <p><b>图</b>追踪一只蝗虫的一天（假设）：</p>
      <table class="data">
        <tr><th>能量</th><th>J</th></tr>
        <tr><td>摄入</td><td>${H.eaten}</td></tr>
        <tr><td>作为废物排出（给分解者）</td><td>${H.waste}</td></tr>
        <tr><td>用于呼吸，以热的形式损失</td><td>${H.resp}</td></tr>
        <tr><td>以生长形式储存</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>第一定律得到验证：${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J。只有 ${M.HOPPER_GROWTH} J 的生长，即所摄入能量的 ${pct(M.HOPPER_GROWTH / H.eaten)}，留给吃这只蝗虫的鸟。热量永远散失了，废物则养育分解者。</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "一只蝗虫的能量收支",
  },
  {
    kicker: '1.10', title: "能量流动与 10% 法则", sub: "为什么顶级捕食者很少",
    body: `
      <p class="lede"><b>10% 法则</b>近似地认为,一个营养级的能量中只有约 10% 传递到下一级。其余 90% 被呼吸消耗并以热的形式损失,或从未被捕食,或作为废物排出。</p>
      <p><b>图中。</b>某地区每年每 m² 接收 ${k(M.SUN)} kcal 的阳光(假设值)。生产者捕获约 ${M.SUN_CAPTURED}%,上面每一级保留下面一级的 ${pct(M.RULE)}。每一级带有它的一些生物:许多草,较少的蝗虫,更少的鼩鼱,一只猫头鹰。到达某一级的每十份能量中,有九份离开,大部分以热的形式(红色),有一份升到上一级(蓝色):</p>
      <table class="data">
        <tr><th>营养级</th><th>能量 (kcal/m²/yr)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>最高营养级得到生产者所储存能量的 ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}%,以及阳光的 ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}%。所以食物链很少超过四五个营养级,顶级捕食者数量少、活动范围大,而且下一级数量减少时它们最先受到影响。</p>
      <p><b>金字塔。</b>能量金字塔总是向上变窄。数量金字塔或生物量金字塔通常也是如此,但并非总是:在开阔的海洋中,浮游植物的现存生物量可能比捕食它们的浮游动物还小,因为浮游植物繁殖得非常快。</p>
      <p><b>吃食物链低处的东西。</b>喂给牛的谷物在变成牛肉到达人手中之前,大约损失 90% 的能量。同样的耕地,如果人直接吃谷物,可以养活大约十倍的人。</p>
      <p>10% 只是经验法则:实际的传递率从百分之几到约 20% 不等。</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "能量金字塔",
  },
  {
    kicker: '1.11', title: "食物链和食物网", sub: "交织的能量和物质路径",
    body: `
      <p class="lede"><b>食物链</b>显示了能量和物质从生产者（自养生物）到初级消费者（食草动物），再到次级和三级消费者（杂食动物和食肉动物）的流动。</p>
      <p><b>食物网</b>是交织的食物链的模型：它显示能量和物质通过其中两条或更多条食物链的流动。每个箭头由被吃者指向吃者，即能量流动的方向。</p>
      <p><b>图</b>是一个林地食物网。红色路径是一条食物链；图中依次追踪了其中的 ${M.CHAINS.length} 条，但这个小小的食物网一共包含 ${M.allChains().length} 条，从草或栎树一直到这里没有生物吃它的消费者。许多生物处在不止一个营养级：小鼠吃种子和橡子时是初级消费者，吃蝗虫时是次级消费者。</p>
      <p><b>分解者和碎屑食者</b>起着至关重要的作用。真菌和细菌（分解者）以及蚯蚓、马陆和其他碎屑食者，分解来自每一级的死亡生物和废物，并把氮和磷等养分返还土壤（蓝色），生产者再从那里吸收它们。能量只流过食物网一次；物质则循环往复。</p>
      <p><b>网比链更稳固。</b>有几种食物来源的消费者可以在一种减少时转换。但移除一个物种的影响仍会扩散：如果这个食物网中的蛇消失了，小鼠可能增殖，吃掉更多的草和蝗虫，而鹰将更加依赖小鼠。像这样沿营养级向下传递的效应是<b>营养级联</b>。</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "一个林地食物网",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "一棵白云杉：昆虫生活在它的各个部位，从上层枝条的末梢到低处阴暗的内侧细枝。一棵树提供了几个不同的觅食地点。", facts: () => [["高度（模型）", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "在树顶，外围枝梢上", baybreast: "在树的中部，靠近树干", yellowrump: "在树的低处和地面上" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["觅食区", `高度的 ${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}%`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["平均温度", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "气候图上的一个位置。它的年平均温度和降水量预示着那里生长哪种生物群系。", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "沿岸带：靠近岸边的浅水，光线可到达湖底。香蒲等扎根植物生长在这里，为昆虫、蛙和幼鱼提供庇护。", facts: () => [] },
  limnetic: { text: "敞水带：光照足以进行光合作用的开阔水域。这里的浮游植物是湖泊食物网的基础。", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "深水带：太暗而无法进行光合作用的深层开阔水域。它的氧气来自上方，分解作用可能将其耗尽。", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "底栖带：湖底。死亡物质像雨一样落在它上面，养育蠕虫、昆虫幼虫和分解者。", facts: () => [] },
  light: { text: `进入湖中的阳光。每一米吸收相同的比例，所以光呈指数下降：每 ${F(M.HALF_DEPTH)} m 减少一半，在 ${M.LAKE.photic} m 处剩下 1%。`, facts: s => { const d = M.probeZ(s.c); return [["深度（米）", `${F(d)} m`], ["剩余的光", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "大气以 CO₂ 的形式储存碳。它是较小的库之一，所以每年加入其中的碳会使其浓度明显上升。", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "汇没有吸收的碳：它留在空气中，使 CO₂ 浓度上升。", facts: s => { const u = M.cYear(s.c); return [["今年迄今", `${F(M.C_GROWTH * u)} GtC`], ["每年", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "煤、石油和天然气：数百万年前被埋藏的生物遗体。燃烧它们（以及制造水泥）是空气中新增碳的最大来源。", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "为农场和城镇砍伐森林，通过燃烧或腐烂，释放出储存在树木和土壤中的碳。", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "陆地植物通过光合作用吸收的 CO₂ 多于植物、动物和分解者通过呼吸送回的：总体上是一个汇。", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "CO₂ 溶解在海水中，空气中的 CO₂ 越多，溶解的就越多。海洋是最大的活跃碳库；多出来的 CO₂ 也使它酸性更强。", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "碳酸钙的贝壳沉降到海底，经过数百万年变成石灰岩，这是所有碳库中最大的，交换也最慢。", facts: () => [] },
  // 1.5
  atmN: { text: `大气含 ${M.AIR_N2}% 的 N₂，是最大的氮库。它的三键使大多数生物无法利用它，直到它被固定。`, facts: () => [] },
  soilN: { text: "土壤:这里的微生物进行固氮、氨化、硝化和反硝化。氮化合物在其中停留的时间很短。", facts: () => [] },
  legume: { text: "一种豆科植物。固氮细菌生活在它的根瘤中:植物给它们提供糖,它们给植物提供铵。这是一种互利共生。", facts: () => [] },
  compounds: { text: "氮的各种形态:N₂ 气体、氨 NH₃、铵 NH₄⁺、蛋白质的氨基、亚硝酸盐 NO₂⁻ 和硝酸盐 NO₃⁻。植物只能利用铵和硝酸盐。", facts: s => [["原子所在的位置", nowN(s).name]] },
  fixation: { text: "固氮作用:某些土壤细菌把 N₂ 转化为氨 NH₃,氨在土壤中很快变成铵 NH₄⁺。它的速率限制了土壤中可用氮的含量。", facts: () => [] },
  assimilation: { text: "同化作用:植物吸收铵或硝酸盐,把氮构建成蛋白质和核酸;动物通过进食来同化氮。", facts: () => [] },
  ammonification: { text: "氨化作用:分解者分解死亡的生物和废物,并把其中的氮以铵的形式释放出来。", facts: () => [] },
  nitrification: { text: "硝化作用:细菌把铵转化为亚硝酸盐 NO₂⁻,再转化为硝酸盐 NO₃⁻。", facts: () => [] },
  denitrification: { text: "反硝化作用:在积水、缺氧的土壤中,细菌把硝酸盐转化回 N₂(以及一些 N₂O),使氮回到空气中。", facts: () => [] },
  atomN: { text: "一个氮原子,沿着整个循环走一遍,最后回到空气中。", facts: s => [['now', nowN(s).name], ["下一步", nowN(s).step]] },
  // 1.6
  atmP: { text: "大气在磷循环中不起显著作用:磷不形成常见的气体。", facts: () => [] },
  rock: { text: "磷酸盐岩石:如磷灰石等矿物。连同海洋沉积物,是主要的库。它风化缓慢,所以磷酸盐释放缓慢。", facts: () => [] },
  soilP: { text: "土壤储存着风化和分解释放出的磷酸盐,其中很多紧紧结合在土壤颗粒上。", facts: () => [] },
  plantP: { text: "生产者通过根吸收磷酸盐,并把它用于 DNA、ATP 和磷脂。", facts: () => [] },
  animalP: { text: "消费者通过吃生产者或其他消费者获得磷,并通过排泄物以及死亡后经由分解者把磷归还。", facts: () => [] },
  waterP: { text: "径流把磷酸盐带入湖泊和海洋。在淡水中它常常是限制性养分,所以稍微多一点就会引起水华。", facts: () => [] },
  sedP: { text: "磷酸盐作为沉积物沉到底部,经过数百万年变成沉积岩。", facts: () => [] },
  phosphate: { text: "磷酸根离子 PO₄³⁻:一个磷原子与四个氧原子键合,这是磷溶解和被吸收的形式。", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "风化:雨水、冰冻和根系缓慢地分解磷酸盐岩石,把磷酸盐释放到土壤中。", uptake: "吸收:生产者通过根吸收溶解的磷酸盐。", feeding: "取食:消费者通过食物摄入磷。", decay: "排泄与分解:分解者把排泄物和死亡物质中的磷酸盐释放回土壤。", washoff: "径流:雨水把磷酸盐从土壤冲入溪流、湖泊和海洋。", sedimentation: "沉积:磷酸盐从水中沉降到底部。", burial: "埋藏:沉积物层在地质时间尺度上被压实成沉积岩。", uplift: "抬升:构造力把沉积岩重新抬升到地表,在那里它可以再次风化。" }[key], facts: () => [['from', M.PSTOPS[i].name], ["那里的时间尺度", M.PSTOPS[i].time]] }])),
  atomP: { text: "一个磷原子,从岩石出发,经过土壤、生命和水,再回到岩石中。它从不进入空气。", facts: s => [['now', nowP(s).name], ["典型停留时间", nowP(s).time], ["下一步", nowP(s).step]] },
  // 1.7
  oceanW: { text: `海洋拥有地球上 ${M.WSTORE[0][1]}% 的水:它是最主要的库,也是蒸发的主要来源。`, facts: () => [['evaporation', `${WF.oceanEvap} 千 km³/年`]] },
  landW: { text: "落在陆地上的雨水渗入土壤(下渗)或在其表面流走(径流)。铺装的地面和板结的土壤意味着下渗更少、径流更多。", facts: () => [["陆地降水", `${WF.landPrecip} 千 km³/年`]] },
  ice: { text: `冰盖、冰川和永久积雪:占全部水的 ${M.WSTORE[1][1]}%,但占淡水的 ${M.ICE_OF_FRESH}%。`, facts: () => [] },
  aquifer: { text: "地下水充满含水层中岩石和沉积物的孔隙。下渗补给它;它缓慢地渗向河流和海洋。", facts: () => [["占全部水的比例", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "植物从土壤中吸水,并通过叶片以水汽的形式释放出来:蒸腾作用。", facts: () => [] },
  clouds: { text: "水汽在上升时冷却,凝结成云,然后以雨或雪的形式降落。", facts: () => [] },
  sunW: { text: "阳光加热海洋表面并使水蒸发:这是驱动整个循环的能量。", facts: () => [] },
  evap: { text: "海洋的蒸发,由太阳驱动。", facts: () => [["每年", `${WF.oceanEvap} 千 km³`]] },
  precip: { text: "降水:海洋蒸发的水大部分直接落回海洋。", facts: () => [["海洋上", `${WF.oceanPrecip} 千 km³/年`], ["在陆地上", `${WF.landPrecip} 千 km³/年`]] },
  transport: { text: "海洋损失的水汽中,超出降落回海洋的那一部分被风吹向陆地。", facts: () => [["每年", `${M.W_TRANSPORT} 千 km³`]] },
  et: { text: "蒸散:来自土壤和湖泊的蒸发加上植物的蒸腾。", facts: () => [["每年", `${WF.et} 千 km³`]] },
  runoffW: { text: "地表径流和地下水流把陆地所获得的、超出它送回空中的那部分水送回海洋。", facts: () => [["每年", `${M.W_RUNOFF} 千 km³`]] },
  // 1.8
  bars: { text: "各生态系统的平均净初级生产力:每年每平方米增加的植物物质,已扣除生产者自身的呼吸消耗。", facts: () => [] },
  nppNow: { text: "当前高亮显示的生态系统。", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "一片假想森林的一年:光合作用固定的全部物质(GPP)中,扣除呼吸后剩下的是 NPP。", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "生产者自身的细胞呼吸:用于维持生命的能量,消费者永远无法获得。", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "草,一种生产者:它捕获了来自阳光的能量。", facts: () => [] },
  hopperB: { text: "一只蚱蜢,初级消费者。它的能量收支是平衡的:它吃进的能量等于它以废物和热量形式损失的能量加上它储存的能量。", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "蚱蜢所吃的草中含有的能量。", facts: () => [["每天", `${H.eaten} J`]] },
  heatB: { text: "细胞呼吸中用于运动、消化和维持身体运转的能量,最终变成热量。根据热力学第二定律,它不能再被利用。", facts: () => [["每天", `${H.resp} J`], ["占食物的比例", pct(H.resp / H.eaten)]] },
  waste: { text: "被吃进但没有被吸收的能量,以粪便形式排出。它供养分解者和碎屑食性动物,而不是下一个营养级。", facts: () => [["每天", `${H.waste} J`]] },
  growth: { text: "储存为新的身体组织的能量:这是吃蚱蜢的捕食者唯一能获得的部分。", facts: () => [["每天", `${M.HOPPER_GROWTH} J`], ["占食物的比例", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `它们获得的能量约为低一营养级能量的 ${pct(M.RULE)}。` : `它们固定到达它们的阳光的约 ${M.SUN_CAPTURED}%。`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "每个营养级约 90% 的能量不会传到下一级:它们被呼吸消耗并以热量形式损失,或者从未被吃掉,或者作为废物交给了分解者。", facts: () => [["每一级损失", pct(1 - M.RULE)]] },
  passedP: { text: "每一营养级约 10% 的能量转化为上一级的生物量。", facts: () => [["每一级传递", pct(M.RULE)]] },
  sunP: { text: "到达该区域的阳光。生产者只捕获其中很小的一部分。", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "草:生产者,被蚱蜢、老鼠和鹿所吃。", oak: "橡树:生产者;它的橡子和叶片供养老鼠和鹿。",
    hopper: "蚱蜢:初级消费者(食草动物)。", mouse: "老鼠:杂食动物。吃种子时它是初级消费者;吃蚱蜢时是次级消费者。",
    deer: "鹿:初级消费者。这个食物网中没有任何动物吃它,所以经过它的食物链到它为止。", snake: "蛇:吃老鼠和蚱蜢;是次级或三级消费者。",
    fox: "狐狸:吃老鼠和昆虫的杂食动物。", hawk: "鹰:顶级食肉动物,位于最长食物链的末端。",
    decomp: "真菌、细菌(分解者)、蚯蚓和马陆(碎屑食性动物):它们分解来自每个营养级的死亡生物和废物。",
    soil: "土壤中的养分,如氮和磷,由分解者归还,又被生产者再次吸收。",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "每个箭头从被吃者指向吃者:即能量和物质流动的方向。", facts: () => [["取食关系", `${M.EATS.length}`]] },
  chain: { text: "一条食物链:在食物网中从生产者到顶级消费者的一条单一路径。", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["营养级", `${chain(s).length}`]] },
  nutrients: { text: "分解者和碎屑食性动物把死亡物质和废物中的养分归还土壤,生产者再把它们吸收:物质循环。", facts: () => [] },
};
