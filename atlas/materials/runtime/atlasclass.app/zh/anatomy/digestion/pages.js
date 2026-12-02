// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "第8章", title: "消化与代谢", sub: "消化道、化学消化、吸收,以及细胞如何从食物中获得能量",
    body: `
      <p class="lede">食物由大分子构成,不能穿过细胞膜。消化把它们分解成能被吸收进血液的小分子;代谢再把小分子转变成能量和构建材料。</p>
      <p><b>消化管</b>是从口到肛门的一条长管;<b>辅助器官</b>(牙齿、舌、唾液腺、肝、胆囊、胰)起帮助作用,但食物从不经过它们。这张图依次点亮它们:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>一路上,这个系统完成六个过程:<b>摄食</b>、<b>推进</b>(吞咽、蠕动)、<b>机械消化</b>(咀嚼、搅拌)、<b>化学消化</b>(酶)、<b>吸收</b>和<b>排便</b>。在大肠中,水被吸收,数以万亿计的细菌发酵剩下的纤维,并合成一些维生素(维生素 K 和一些 B 族维生素)。</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "消化系统",
  },
  {
    kicker: '8.1', title: "口腔、食管和胃", sub: "咀嚼、吞咽、蠕动、胃酸",
    body: `
      <p class="lede">在口腔中,咀嚼把食物撕碎,唾液使它湿润并开始消化淀粉,形成柔软的一团,叫<b>食团</b>。</p>
      <p>吞咽把食团推入咽;会厌折下来盖住喉,所以食物进入<b>食管</b>,而不进入气道。然后由<b>蠕动</b>接手:食团后面的一圈肌肉收缩,前面的肌肉舒张,这个波向下传播。因为这是挤压,而不是下落,所以你躺着甚至倒立也能吞咽。这张图演示了一个蠕动波。</p>
      <p><b>胃</b>储存食物,并用胃液搅拌它:</p>
      <ul>
        <li><b>盐酸</b>使胃内容物呈强酸性,pH ${M.PH[0]}–${M.PH[1]}:它杀死大多数微生物,并使蛋白质变性展开。</li>
        <li><b>胃蛋白酶</b>以无活性的胃蛋白酶原形式合成,被酸激活,开始消化蛋白质。</li>
        <li>一层厚厚的<b>黏液</b>保护胃壁不被自身的酸侵蚀;黏液失效时,就会形成溃疡(常与幽门螺杆菌 <i>H. pylori</i> 有关)。</li>
      </ul>
      <p>结果是稀糊状的<b>食糜</b>,它通过幽门括约肌,一点一点地被放入小肠。</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "蠕动",
  },
  {
    kicker: '8.2', title: "化学消化", sub: "酶把聚合物分解成单体",
    body: `
      <p class="lede">每种营养物质都是聚合物,即由较小单元连成的链。消化酶切断单元之间的化学键,每次加上一个水分子:这就是<b>水解</b>。</p>
      ${tbl(['nutrient', "被分解为", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>每种酶只适合一种键,就像一把钥匙只配一把锁,所以消化一顿饭需要多种酶,在多个部位起作用。这张图依次切断每种聚合物。</p>
      <p>脂肪很特别:它不与水混合,所以会聚成团。肝产生的<b>胆汁</b>把它分散成微小的液滴(<b>乳化</b>),使脂肪酶有大得多的作用表面。胆汁不含酶;它的作用像洗洁精。</p>
      <p>糖类和蛋白质消化的最后几步,就发生在小肠表面,由小肠细胞上的<b>刷状缘酶</b>完成。乳糖不耐受的人,这类酶中的一种(乳糖酶)合成得太少。</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "切断长链",
  },
  {
    kicker: '8.3', title: "小肠中的吸收", sub: "皱襞、绒毛和微绒毛",
    body: `
      <p class="lede">几乎所有的吸收都发生在小肠,活人的小肠约长 ${M.SI.m} m(${M.SI.ft} ft)。最重要的是它的表面积。</p>
      <p>三层折叠使表面积成倍增加:</p>
      <ul>
        <li>肠壁本身的<b>环形皱襞</b>。</li>
        <li><b>绒毛</b>,约一毫米高的指状突起,覆盖在皱襞上。</li>
        <li><b>微绒毛</b>,即“刷状缘”,位于每个吸收细胞上。</li>
      </ul>
      <p>它们合在一起,使吸收面积增加了 ${M.SI.fold} 倍以上,达到约 ${M.SI.area} m²。</p>
      <p>每个绒毛里有一个毛细血管网和一条位于中央的毛细淋巴管,即<b>乳糜管</b>。糖、氨基酸、水和矿物质进入毛细血管,通过<b>肝门静脉</b>先到达肝,由肝加工和储存。脂肪被包装成<b>乳糜微粒</b>进入乳糜管,之后经淋巴系统到达血液。这张图展示了两条路径。</p>
      <p>在<b>乳糜泻</b>中,对麸质的免疫反应使绒毛变平,吸收急剧下降。</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "绒毛之林",
  },
  {
    kicker: '8.4', title: "肝、胆囊和胰", sub: "汇入十二指肠的物质",
    body: `
      <p class="lede">小肠的第一段是<b>十二指肠</b>,它同时接收三样东西:来自胃的酸性食糜、胆汁和胰液。</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>胰分泌的碳酸氢盐与它的酶同样重要:肠道中的酶在接近中性的 pH 下作用最好,而十二指肠的内壁没有胃那样抵抗酸的保护。</p>
      <p><b>肝</b>的功能远不止制造胆汁。它是身体的化工厂:储存糖原、维生素和铁;合成白蛋白和纤维蛋白原等血浆蛋白;把蛋白质分解产生的氨转变成<b>尿素</b>;并使药物和酒精解毒。富含营养物质的血液从肠道经肝门静脉最先到达肝。</p>
      <p>当胆汁(蓝色)、胰液(红色)和食糜(深色)流入十二指肠时,这张图依次点亮每个来源。</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "进入十二指肠",
  },
  {
    kicker: '8.5', title: "细胞呼吸", sub: "把葡萄糖转变成 ATP",
    body: `
      <p class="lede">被吸收的葡萄糖是细胞的主要燃料。细胞呼吸一步一步地释放它的能量,并把能量储存在细胞的能量货币 <b>ATP</b> 中。</p>
      <p class="eq">葡萄糖 + 6 O₂ → 6 CO₂ + 6 H₂O + ATP(和热量)</p>
      ${tbl(['stage', 'where', "每个葡萄糖产生的 ATP", "需要 O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>总计,有氧呼吸每个葡萄糖净生成约 ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} 个 ATP,几乎全部来自需要 O₂ 的电子传递链。没有 O₂ 时,细胞只能依靠糖酵解,每个葡萄糖生成 ${at('glyc').n} 个 ATP,并把丙酮酸转变成乳酸;肌肉在冲刺时就是这样迅速产生一阵 ATP 的。</p>
      <p>脂肪和蛋白质也进入同一条途径:脂肪酸被切成两个碳的小片段进入三羧酸循环,氨基酸在脱去氮(转变成尿素)之后,从几个不同的位置进入。这张图逐阶段填满 ATP。</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "一个葡萄糖产生的 ATP",
  },
  {
    kicker: '8.6', title: "能量与营养", sub: "卡路里、代谢率与平衡",
    body: `
      <p class="lede">食物的能量用千卡(kcal)衡量,也就是食品标签上的“卡路里”。糖类和蛋白质每克提供约 ${kc.carb} kcal;脂肪每克提供约 ${kc.fat} kcal,是前者的两倍多。</p>
      <p>以一顿示例餐为例,含 ${mk.carb} g 糖类、${mk.prot} g 蛋白质和 ${mk.fat} g 脂肪(假设的):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>这张图搭出了这个总量。身体以三种方式消耗能量:<b>基础代谢率</b>(静息时维持细胞存活:对大多数人来说占最大份额)、体力活动和消化食物。当摄入量与消耗量相当时,体重保持稳定;多出来的被储存起来,主要是以脂肪的形式,脂肪每克储存的能量最多。</p>
      <p>除了能量,食物还提供身体自己不能合成的物质:必需氨基酸和必需脂肪酸、<b>维生素</b>(脂溶性的 A、D、E、K,储存在体内;水溶性的 B 和 C,不储存)以及钙、铁、碘等<b>矿物质</b>。</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "计算能量",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["属于", org(k).tract ? "消化管" : "辅助器官"], ["当前点亮", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name},来自${dc(k).from}。`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name},位于${at(k).where}。`, facts: () => [['ATP', `每个葡萄糖 ${at(k).n}`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "身体,透明显示。", facts: () => [["小肠", `约长 ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "食管,有环形肌圈。", facts: () => [["推动食物的方式", 'peristalsis']] },
  stomachE: { text: "胃。", facts: () => [["内容物的 pH", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "食团后面收缩的肌肉环。", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "食团:嚼碎并与唾液混合的食物。", facts: s => [['position', `已走完 ${Math.round(100 * M.U(s, 'esoph'))}% 的路程`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "一种消化酶,通过水解切断化学键。", facts: () => [['adds', "每个键一个水分子"]] },
  wall: { text: "小肠的壁。", facts: () => [["吸收面积", `约 ${M.SI.area} m²`]] },
  villus: { text: "绒毛,每个都有一个毛细血管网和一条乳糜管。", facts: () => [["使面积增大", `加上皱襞和微绒毛,增大 ${M.SI.fold} 倍以上`]] },
  capV: { text: "绒毛中的毛细血管。", facts: () => [["吸收", "糖、氨基酸、水、矿物质"], ["最先到达", "肝"]] },
  lacteal: { text: "乳糜管:毛细淋巴管。", facts: () => [["吸收", "脂肪,以乳糜微粒的形式"]] },
  nutrients: { text: "被吸收的营养物质。", facts: () => [['dark', "进入血液"], ['blue', "进入淋巴"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "胆汁、胰液和食糜在十二指肠中相遇。", facts: () => [['bicarbonate', "中和酸"]] },
  glucoseA: { text: "葡萄糖,分裂成两个丙酮酸。", facts: () => [['glycolysis', `${at('glyc').n} 个 ATP,不需要 O₂`]] },
  mito: { text: "一个线粒体。", facts: () => [['makes', `${M.ATP_TOTAL} 个 ATP 中约有 ${at('krebs').n + at('etc').n} 个`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "每克各种营养物质的能量。", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "一顿示例餐的能量,逐种营养物质计算(假设的)。", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
