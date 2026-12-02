// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "突变与修复", sub: "DNA 如何改变,细胞如何修复",
    body: `
      <p class="lede">DNA 复制时出错极少,但不是没有;而且它每天都会受到化学物质、辐射以及自身不稳定性的损伤。序列中被传递下去的改变称为<b>突变</b>。</p>
      <p>突变是进化的原材料,也是遗传病和癌症的原因。本章按大小对突变分类,从一个碱基到整套染色体;说明遗传学家如何证明突变是随机发生的,如何检测化学物质是否致突变;并介绍把错误率维持在十亿分之一左右的修复系统。</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "一个密码子,四种突变",
  },
  {
    kicker: '6.1', title: "点突变", sub: "一个碱基被替换、增加或缺失",
    body: `
      <p class="lede">图中显示的是人类 β-珠蛋白 mRNA 的起始部分 ${codons(M.HBB)},以及它编码的蛋白质。第一个甲硫氨酸会被切除,所以第六个氨基酸是由 GAG 编码的谷氨酸。</p>
      <table class="data">
        <tr><th>突变</th><th>第 6 密码子</th><th>由此往后的蛋白质</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p><b>沉默</b>(同义)突变把一个密码子改为编码同一氨基酸的另一个密码子,最常发生在第三位碱基。<b>错义</b>突变改变氨基酸。GAG → GUG,即谷氨酸变为缬氨酸,就是镰状细胞突变:缬氨酸使脱氧血红蛋白黏在一起,形成长纤维,把红细胞撑成镰刀状。<b>无义</b>突变产生终止密码子,使蛋白质被截短。插入或缺失的碱基数不是 3 的倍数,就是<b>移码</b>:其后的每个密码子都在错误的阅读框中被读取,通常一直到出现终止密码子为止。</p>
      <p>碱基替换有两类。<b>转换</b>是嘌呤换成嘌呤(A ↔ G),或嘧啶换成嘧啶(C ↔ T)。<b>颠换</b>是嘌呤换成嘧啶,或反过来。在 ${M.SUBS.length} 种可能的改变中,${M.N_TRANSITIONS} 种是转换,${M.N_TRANSVERSIONS} 种是颠换,然而在真实的基因组中转换更常见:导致转换的错配更适合螺旋的结构。</p>
      <p><b>正向</b>突变改变野生型;<b>回复</b>突变(回复突变体)使其恢复。别处的<b>抑制子</b>突变掩盖第一个突变的效应,但并不消除它。</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "沉默、错义、无义、移码",
  },
  {
    kicker: '6.2', title: "突变是随机的", sub: "波动试验",
    body: `
      <p class="lede">暴露于病毒的细菌中很快就会出现抗性细胞。是病毒引起了抗性,还是抗性突变体本来就存在?1943 年,萨尔瓦多·卢里亚和马克斯·德尔布吕克用一项方差检验回答了这个问题。</p>
      <p>如果病毒诱导抗性,那么大小相同的每个培养物都应产生大致相同数量的抗性菌落,只因偶然而有差异,所以方差应接近平均数。如果突变在生长过程中随机发生,那么某个培养物中如果有一个突变较早出现,就会充满抗性后代(称为<b>大奖</b>),而大多数培养物中一个也没有:方差远高于平均数。</p>
      <p>图中使用的是按他们所得规律假设的计数。二十个分开的培养物,每个都涂布噬菌体:平均数 ${M.mean(M.CULTURES)},方差 ${Math.round(M.variance(M.CULTURES))}。从一大瓶培养物中取二十个样品:平均数 ${M.mean(M.SAMPLES)},方差 ${M.variance(M.SAMPLES).toFixed(1)},与仅由抽样产生的预期相符。突变在病毒出现之前就已存在。1952 年,约书亚·莱德伯格和埃丝特·莱德伯格用影印平板法证明了同样的结论:抗性菌落在从未接触过选择条件的平板副本上出现在同样的位置。</p>
      <p>这些培养物还能给出<b>突变率</b>。突变随机发生,所以每个培养物中的突变数服从泊松分布,没有突变的培养物所占的比例为 P₀ = e<sup>−m</sup>。这里 P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length},所以 m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} 次突变每培养物。除以每个培养物长到的 ${sci(M.FLUCT.cells)} 个细胞,突变率约为每次细胞分裂 ${sci(M.MU)}。</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "大奖与抽样噪声",
  },
  {
    kicker: '6.3', title: "诱变剂", sub: "与 Ames 试验",
    body: `
      <p class="lede">没有外部原因而产生的突变是<b>自发</b>突变:复制中的错误、碱基的罕见形式,以及碱基丢失或 C 脱氨成 U 之类的损伤。<b>诱变剂</b>会提高突变率。</p>
      <table class="data">
        <tr><th>类型</th><th>实例</th><th>作用</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>大多数致癌物都是诱变剂,布鲁斯·埃姆斯(Bruce Ames)据此建立了一种快速检测法。<i>his</i> 基因发生突变的<i>沙门氏菌</i>菌株不能合成组氨酸,没有组氨酸就不能生长。把它们涂在只含微量组氨酸的培养基上,只有细胞回复突变为 <i>his</i><sup>+</sup> 时才会形成菌落。有些菌株通过碱基替换回复,有些通过移码回复,所以这项试验能显示化学物质造成的是哪一类。</p>
      <p>许多化学物质要经肝脏酶处理后才成为诱变剂,所以要加入大鼠肝脏提取物(S9)。在图中假设的平板上,对照有 ${M.AMES.control} 个回复突变菌落,受试化学物质有 ${M.AMES.test} 个,是对照的 ${M.FOLD.toFixed(2)} 倍。一条常用的规则是:达到对照的 ${M.AMES.rule} 倍或更多,并随剂量增加而升高,即判为阳性。</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "回复突变体:对照与试验",
  },
  {
    kicker: '6.4', title: "DNA 修复", sub: "校对、错配修复、切除",
    body: `
      <p class="lede">聚合酶大多数时候能选对碱基;之后的几套系统会纠正它遗漏的大部分错误。</p>
      <table class="data">
        <tr><th>步骤</th><th>每个碱基的错误率</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>约 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>校对:</b>聚合酶的 3′→5′ 外切酶活性可以切除刚加上的错误碱基。<b>错配修复</b>纠正复制后留下的错配。在<i>大肠杆菌</i>中,MutS 找到错配处,而新链因在 GATC 位点尚未甲基化而被识别,于是保留旧链上的碱基。</p>
      <p><b>直接逆转</b>就地消除损伤:光解酶利用光使胸腺嘧啶二聚体分开,甲基转移酶则把 O⁶-甲基鸟嘌呤上的烷基取下。<b>碱基切除修复</b>从一种糖基化酶开始,它切除一个受损的碱基,如尿嘧啶。图中的<b>核苷酸切除修复</b>处理使螺旋变形的大块损伤,如紫外线造成的<b>胸腺嘧啶二聚体</b>。在<i>大肠杆菌</i>中,UvrABC 蛋白在损伤链的两侧切断,两处相距 ${M.NER.cut[1] - M.NER.cut[0]} 个核苷酸;解旋酶移除这一段,DNA 聚合酶 I 以另一条链为模板填补缺口,连接酶将其封闭。人类用其他蛋白质切除 24 到 32 个核苷酸;缺少其中一种蛋白质的人患<b>着色性干皮病</b>,对阳光极为敏感,并易患皮肤癌。</p>
      <p>双链断裂可通过<b>非同源末端连接</b>(可能丢失几个碱基)或<b>同源重组</b>(复制姊妹染色单体)来连接。错配修复的遗传缺陷导致林奇综合征;重组修复(BRCA1、BRCA2)的缺陷导致乳腺癌和卵巢癌。</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "核苷酸切除修复",
  },
  {
    kicker: '6.5', title: "染色体重排", sub: "缺失、重复、倒位、易位",
    body: `
      <p class="lede">较大的突变会改变染色体的结构。图中把染色体的各片段标为 A 到 G,着丝粒位于 D 与 E 之间。</p>
      <table class="data">
        <tr><th>重排</th><th>新的顺序</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>缺失</b>丢失一个片段;较大的缺失在杂合子中通常也有害,因为对某些基因来说一个拷贝的剂量不够。猫叫综合征是 5 号染色体短臂的缺失。<b>重复</b>使一个片段重复出现。重复的基因可以自由地发生变化,珠蛋白等基因家族就是这样产生的。</p>
      <p><b>倒位</b>使一个片段颠倒方向(表中以粗体表示)。<b>臂内</b>倒位位于一条臂之内;<b>臂间</b>倒位包含着丝粒,可以改变两臂的长度。倒位不丢失任何东西,但在杂合子中,环内发生的交换会产生缺少或多出片段的配子,所以重组后代丢失,倒位内的基因一起遗传。</p>
      <p><b>易位</b>把一个片段移到另一条染色体上。在相互易位中,两条染色体交换末端。费城染色体是 9 号与 22 号染色体之间的交换,使 <i>BCR</i> 与 <i>ABL</i> 融合,引起慢性粒细胞白血病。罗伯逊易位使两条近端着丝粒染色体在着丝粒处融合;它是百分之几的唐氏综合征的原因。</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "同一条染色体的五种排列",
  },
  {
    kicker: '6.6', title: "非整倍性与多倍性", sub: "染色体数目的改变",
    body: `
      <p class="lede">图中的生物有 ${M.PLOIDY.n} 种染色体。正常的二倍体每种有两条,2<i>n</i> = ${M.count(0)}。</p>
      <table class="data">
        <tr><th>核型</th><th>染色体</th><th>数目</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>非整倍性</b>是单条染色体的增加或丢失,通常由<b>不分离</b>引起,即减数分裂中同源染色体或姊妹染色单体没有分开。在人类中,大多数在出生前就致死。唐氏综合征是 21 三体(${M.HUMAN.trisomy21} 条染色体),患病风险随母亲年龄急剧上升。特纳综合征是 45,X(${M.HUMAN.turner} 条),是人类唯一能存活的单体。克兰费尔特综合征是 47,XXY(${M.HUMAN.klinefelter} 条)。多出或缺少的 X 染色体比常染色体更容易耐受,因为除一条 X 外其余都会失活。</p>
      <p><b>多倍性</b>是增加整套染色体。它在动物中罕见,在植物中常见:<b>同源多倍体</b>使自身的染色体组加倍;<b>异源多倍体</b>把两个物种的染色体组结合在一起。面包小麦是三个祖先物种的异源六倍体,2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}。三倍体通常不育,因为三套染色体在减数分裂中无法均等分配:这就是常见的香蕉(3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x})和无籽西瓜没有种子的原因。</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "整倍体、非整倍体、多倍体",
  },
];

export const PLATES = {
  mrnaMut: { text: "β-珠蛋白 mRNA 的前九个密码子。改变了的碱基画得更粗。", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["第 6 密码子", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "mRNA 编码的氨基酸,每个一颗珠子;突变改变了的以红色表示。", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "来自 20 个分开培养物的抗性菌落(假设):大多没有,少数是大奖。", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["没有抗性菌落的培养物", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "来自同一培养物的 20 个样品的抗性菌落(假设):只有抽样噪声。", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "对照平板:未加任何化学物质的 his⁻ 沙门氏菌。每个菌落都是一个自发回复突变体。", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "加有受试化学物质和肝脏提取物的平板。", facts: () => [['colonies', `${M.AMES.test}`], ["是对照的倍数", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "正在修复的 DNA:上方是受损的链,下方是完整的模板。", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "紫外线使两个相邻的胸腺嘧啶连成环丁烷二聚体。它使螺旋弯曲,并阻碍复制。", facts: () => [["产生于", "紫外线"]] },
  excised: { text: "围绕二聚体切下并被解旋酶移除的片段。", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} 个核苷酸(E. coli)`]] },
  patch: { text: "DNA 聚合酶 I 以完整的链为模板合成的新 DNA(红色),随后由连接酶封闭。", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "染色体的各片段,A 到 G,着丝粒(墨色)位于 D 与 E 之间。", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "重排所改变的片段:加倍、颠倒,或紧邻缺口。", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["包含着丝粒", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "细胞的染色体按种类排列:三种,以及每种有多少条。", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "三体多出的染色体:2 号染色体的三个拷贝,由不分离造成。", facts: () => [["人类实例", `21 三体,${M.HUMAN.trisomy21} 条染色体`]] },
};
