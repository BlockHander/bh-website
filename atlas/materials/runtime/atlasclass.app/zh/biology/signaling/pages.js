// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "第 4 章", title: "细胞通讯与细胞周期", sub: "信号,以及它们触发的细胞分裂",
    body: `
      <p class="lede">细胞之间靠分子相互交流。信号到达,受体捕获它,细胞内的一连串蛋白质再把它传递下去,直到发生某种变化:基因开启、酶开始工作、细胞分裂。</p>
      <p>在右侧,一个肾上腺素分子与肝细胞上的受体结合。在细胞内,每个蛋白质都会激活下一级的多个蛋白质,所以表面上的一个信号,最终会变成成千上万个分解糖原的活化酶。</p>
      <p>本章跟随这样的信号:它们能传多远,受体如何把它们转化为反应,通路被破坏时会怎样,以及反馈如何让身体保持稳定。接着讲对生长和修复最重要的反应——细胞周期,以及控制它的信号和检查点。这些控制失灵时,就会导致癌症。</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "一种信号,多种响应",
  },
  {
    kicker: '4.1', title: "细胞通讯", sub: "通过接触、局部和远距离",
    body: `
      <p class="lede">信号是一个细胞释放、另一个细胞检测的分子(<b>配体</b>)。按信号必须传递的距离,信号传导分为三类。</p>
      <p><b>直接接触。</b>动物细胞通过<b>间隙连接</b>相连,植物细胞通过<b>胞间连丝</b>相连,它们共享细胞质:离子和小分子可以直接通过。细胞也可以通过接触来传递信号,即一个细胞表面的蛋白质与另一个细胞的受体结合。呈递抗原的免疫细胞就是这样激活辅助性 T 细胞的。</p>
      <p><b>局部信号传导。</b>细胞分泌局部调节因子,扩散到附近的细胞(旁分泌信号传导)。生长因子就是这样起作用的,胚胎中的形态发生素则告诉细胞自己所处的位置。在突触处,神经元把神经递质释放到狭窄的间隙中,传给一个靶细胞。细菌也会释放信号:当细胞数量足够多时,信号达到阈值,整个种群便一起作出反应(<b>群体感应</b>)。</p>
      <p><b>长距离信号传导。</b>内分泌细胞把<b>激素</b>释放到血液中,由血液带到全身:胰岛素、人生长激素、甲状腺激素、睾酮和雌激素。植物通过维管组织输送激素,或者像乙烯那样通过空气传播。</p>
      <p>信号会到达许多细胞,但只有带有相应<b>受体</b>的细胞才会作出反应。在图中,激素经过没有受体的细胞,而作用于有受体的细胞。</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "三种距离",
  },
  {
    kicker: '4.2', title: "信号转导简介", sub: "受体接收、信号转导、细胞响应",
    body: `
      <p class="lede">每条信号通路都有三个阶段。<b>接收</b>:配体与受体结合。<b>转导</b>:受体改变形状,并通过一系列分子传递信号。<b>反应</b>:细胞作出相应的行为。</p>
      <p>受体是一种蛋白质,它的结合位点与配体的形状和电荷相匹配,就像酶的活性位点与底物相匹配一样。这就是信号只作用于带有相应受体的细胞的原因,也是形状相似的分子可以阻断或模拟它的原因。</p>
      <p>受体位于何处,取决于配体:</p>
      <table class="data">
        <tr><th>配体</th><th>例子</th><th>受体</th></tr>
        <tr><td>极性或大分子</td><td>肾上腺素、胰岛素、大多数肽类</td><td>位于质膜中,结合位点朝向外侧</td></tr>
        <tr><td>小分子、非极性</td><td>类固醇激素(睾酮、雌激素)、甲状腺激素</td><td>位于细胞质或细胞核中</td></tr>
      </table>
      <p>在左侧,水溶性配体无法穿过双分子层;它与膜受体结合,受体的形状变化传递到内部的中继蛋白。在右侧,类固醇扩散穿过双分子层,与细胞质中的受体结合,这一复合物作为<b>转录因子</b>进入细胞核,开启某个基因。</p>
      <p>反应包括基因表达、酶活性、细胞骨架的变化,以及细胞分裂和细胞死亡。许多通路通过<b>蛋白质修饰</b>来实现,最常见的是一个接一个地给蛋白质添加磷酸基团。</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "受体的两种位置",
  },
  {
    kicker: '4.3', title: "信号转导通路", sub: "第二信使、激酶与信号放大",
    body: `
      <p class="lede">肾上腺素告诉肝细胞释放葡萄糖。它从不进入细胞;由一连串蛋白质把它的信息传到细胞内。</p>
      <p>肾上腺素与<b>G 蛋白偶联受体</b>(GPCR)结合,这种受体七次穿过细胞膜。受体改变形状并激活<b>G 蛋白</b>,G 蛋白用 GTP 换下 GDP,并开启<b>腺苷酸环化酶</b>。该酶把 ATP 转变为环腺苷酸(<b>cAMP</b>),这是一种<b>第二信使</b>:分子小、生成快,并在细胞质中扩散。(Ca<sup>2+</sup> 和 IP<sub>3</sub> 是其他通路中的第二信使。)</p>
      <p>cAMP 激活<b>蛋白激酶 A</b>。<b>激酶</b>把 ATP 上的磷酸基团转移到另一个蛋白质上,改变其形状和活性。激酶使激酶磷酸化,这就是<b>磷酸化级联</b>,直到最后一个激酶激活糖原磷酸化酶,后者从糖原上切下葡萄糖。<b>磷酸酶</b>会除去磷酸基团,所以信号停止时通路随之关闭。</p>
      <p><b>信号放大。</b>每一步都会激活多个下一级的分子。每一步的数量如下:</p>
      <table class="data">
        <tr><th>一个肾上腺素分子产生</th><th>分子数</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>各级的增益相乘:${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}。包含多个步骤的级联还提供了更多调节信号的位点,并使一个信号可以分支出多种反应。</p>
      <p>其他受体的工作方式不同。<b>受体酪氨酸激酶</b>在配体结合时两两配对,并使自身磷酸化,同时启动多条通路。<b>配体门控离子通道</b>则会打开,让离子通过。</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "肾上腺素级联反应",
  },
  {
    kicker: '4.3', title: "信号转导通路的改变", sub: "突变、药物和毒素",
    body: `
      <p class="lede">反应的好坏取决于通路中的每一个环节。无论是突变还是化学物质,只要改变任何一个组分,反应也会随之改变。</p>
      <p>在右侧,同一通路的三个副本接收同样的配体脉冲(灰色曲线):</p>
      <table class="data">
        <tr><th>通路</th><th>改变了什么</th><th>反应</th></tr>
        <tr><td>正常</td><td>无</td><td>配体结合时开启,之后关闭</td></tr>
        <tr><td>受体被阻断</td><td>拮抗剂占据了结合位点</td><td>无论配体多少都没有反应</td></tr>
        <tr><td>中继持续激活</td><td>突变使中继蛋白一直处于活化状态</td><td>无论有无配体都一直开启</td></tr>
      </table>
      <p><b>突变。</b>受体结合结构域的改变可能使它无法结合配体;其他部位的改变则可能使它在没有配体时也持续发出信号。无法再关闭的中继蛋白会不断告诉细胞分裂;这类突变的 Ras 蛋白见于许多癌症。</p>
      <p><b>化学物质。</b><b>拮抗剂</b>与受体结合但不激活它:β受体阻滞剂占据心脏上的肾上腺素受体,从而降低血压;抗组胺药则阻断组胺受体。<b>激动剂</b>则模拟配体。霍乱毒素改变肠道细胞中的一种 G 蛋白,使其一直处于活化状态;cAMP 维持高水平,细胞向外排出 Cl<sup>−</sup>,水随之流出,导致严重腹泻。</p>
      <p>疾病也遵循同样的逻辑:在2型糖尿病中,靶细胞对胰岛素反应微弱,信号已经发出,但反应不足。</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "一条通路,三种方式",
  },
  {
    kicker: '4.4', title: "负反馈", sub: "变化触发自身的纠正",
    body: `      <p class="lede">在<b>负反馈</b>中,反应会抵消引起它的变化,使系统回到其<b>设定值</b>。身体正是靠它让血糖、体温和水平衡保持基本稳定:这就是<b>稳态</b>。</p>
      <p>饭后,血糖升高。胰腺中的 β 细胞检测到后释放<b>胰岛素</b>。胰岛素向肝、肌肉和脂肪细胞发出信号,促使它们摄取葡萄糖,并使肝把葡萄糖储存为糖原,于是血糖回落。当血糖降到设定值以下时,α 细胞释放<b>胰高血糖素</b>,肝分解糖原,血糖又随之上升。</p>
      <table class="data">
        <tr><th>饭后时间(分钟)</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>血糖(mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>胰岛素(µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>血糖在饭后约 ${Math.round(M.GLU_PEAK_T)} 分钟达到峰值,到 ${G.ts[4]} 分钟时又接近 ${G.set} mg/dL。胰岛素随血糖升高而升高,血糖恢复后便下降:这种调节会自行关闭。</p>
      <p><b>当调节回路出错时。</b>在 1 型糖尿病中,β 细胞被破坏,不能产生胰岛素(灰色曲线):血糖一开始就高,并一直居高不下。在格雷夫斯病中,抗体像甲状腺自身的调节激素一样刺激甲状腺;甲状腺分泌的激素越来越多,却再也无法关闭对它的刺激。</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "餐后血糖",
  },
  {
    kicker: '4.4', title: "正反馈", sub: "变化使自身进一步加剧",
    body: `      <p class="lede">在<b>正反馈</b>中,反应会放大引起它的变化,使系统离起始状态越来越远。它用于必须迅速完成的事件,并且需要回路之外的某种因素来终止它。</p>
      <p><b>分娩。</b>胎儿的头部牵拉子宫颈。神经向大脑传递信号,垂体后叶释放<b>催产素</b>。催产素使子宫收缩更强,从而更加牵拉子宫颈,进而释放更多催产素。图中每次宫缩是上一次的 ${M.POS.gain} 倍。胎儿娩出后牵拉消失,回路随之停止。</p>
      <p><b>泌乳。</b>婴儿吮吸会触发使乳汁排出的激素,于是婴儿吮吸得更多;断奶则使其结束。<b>果实成熟。</b>成熟的果实产生乙烯气体,乙烯会加速自身及邻近果实的成熟。<b>血液凝固。</b>伤口处的血小板释放化学物质,吸引更多血小板,直到伤口被封住。</p>
      <table class="data">
        <tr><th></th><th>负反馈</th><th>正反馈</th></tr>
        <tr><td>反应</td><td>抵消变化</td><td>加强变化</td></tr>
        <tr><td>结果</td><td>围绕设定值保持稳定</td><td>快速完成的变化</td></tr>
        <tr><td>实例</td><td>血糖、体温</td><td>分娩、泌乳、果实成熟</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "拉伸、催产素、收缩",
  },
  {
    kicker: '4.5', title: "细胞周期", sub: "间期,然后分裂",
    body: `      <p class="lede"><b>细胞周期</b>是细胞从一次分裂到下一次分裂的生命历程。其中大部分是<b>间期</b>,此时细胞生长并复制 DNA;短暂的<b>分裂期(M 期)</b>使细胞一分为二。</p>
      <table class="data">
        <tr><th>时期</th><th>发生的事</th><th>小时</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>对于培养中的人体细胞,整个周期约需 ${M.CYCLE_H} 小时,其中间期占 ${g1.h + sp.h + g2.h}。在图上,每个细胞的 DNA 含量在 S 期从 2C 加倍到 4C,在 G<sub>2</sub> 期和有丝分裂期间保持 4C,当一个细胞变为两个时减半。</p>
      <p>S 期之后,人体细胞的 ${M.HUMAN.n2} 条染色体中,每一条都由着丝粒相连的两条相同的<b>姐妹染色单体</b>组成:${M.HUMAN.n2} 条染色体,${2 * M.HUMAN.n2} 条染色单体。有丝分裂把每对中的一条分给每个子细胞,因此两个子细胞都得到 ${M.HUMAN.n2},并且在遗传上与亲代细胞相同。有丝分裂使身体生长、修复组织,也是许多生物进行无性生殖的方式。</p>
      <p><b>G<sub>0</sub> 期。</b>特化的细胞常常离开细胞周期,不再分裂。大多数成熟的神经细胞和肌细胞停留在 G<sub>0</sub> 期;肝细胞在肝受伤时可以重新进入细胞周期。</p>
      <p><b>由快照推算时间。</b>在一份分裂中的细胞样本里,处于各时期的细胞比例就是周期中花在该时期的时间比例。如果 ${M.MI.cells} 个细胞中有 ${M.MI.inM} 个处于有丝分裂期,则 M 期持续 ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h。</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "细胞周期与每个细胞的 DNA 含量",
  },
  {
    kicker: '4.5', title: "有丝分裂", sub: "复制、排列、分离",
    body: `      <p class="lede">有丝分裂把基因组的一份完整拷贝分给每个子细胞。它按顺序进行:在 S 期已经<b>复制</b>的染色体先凝缩,再在细胞中部<b>排列</b>,然后<b>分离</b>到相反的两端。</p>
      <p>右侧的细胞有 2<i>n</i> = ${M.MIT.n2}:两对同源染色体,红色来自一方亲本,蓝色来自另一方亲本。这是一个连续的过程;通常的名称只是标记各个阶段。</p>
      <p><b>前期。</b>染色质凝缩成紧密的染色体,每条含两条姐妹染色单体。核膜解体,两个中心体相互分开,在二者之间形成由微管组成的<b>纺锤体</b>。</p>
      <p><b>中期。</b>来自两极的微管附着在每条染色体的着丝粒上,每条姐妹染色单体各连一根,染色体排列在<b>赤道板</b>上。</p>
      <p><b>后期。</b>姐妹染色单体分离,被拉向相反的两极。此时每条染色单体都成为独立的染色体:这一刻细胞中含有 ${2 * M.MIT.n2}。</p>
      <p><b>末期与胞质分裂。</b>每组染色体周围形成核膜,染色体松开。<b>胞质分裂</b>使细胞质分开:动物细胞在分裂沟处缢裂成两个;植物细胞在中部形成细胞板。</p>
      <table class="data">
        <tr><th></th><th>染色体</th><th>染色单体(DNA 分子)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> 至中期</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>后期</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>每个子细胞</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>AP 考试考查这些事件的顺序(复制、排列、分离)以及每一步的作用,而不是各时期的名称。</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "有丝分裂,2n = 4",
  },
  {
    kicker: '4.6', title: "细胞周期的调控", sub: "检查点、细胞周期蛋白和 CDK",
    body: `      <p class="lede">细胞只在应该分裂时才分裂。在<b>检查点</b>,细胞周期会暂停,直到条件合适。</p>
      <table class="data">
        <tr><th>检查点</th><th>检查的问题</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>未通过 G<sub>1</sub> 检查点的细胞不会进入 S 期;它可能进入 G<sub>0</sub> 期。未通过 M 检查点的细胞会停在中期,因此不会丢失任何染色体。</p>
      <p><b>周期蛋白与 CDK。</b><b>周期蛋白依赖性激酶</b>(CDK)存在于整个细胞周期中,但只有与<b>周期蛋白</b>结合时才有活性。周期蛋白在整个间期持续合成(红色曲线),在有丝分裂中被降解。一旦积累了足够的周期蛋白,周期蛋白–CDK 复合物就会使相关蛋白磷酸化,推动细胞进入下一阶段。触发有丝分裂的复合物是 <b>MPF</b>(蓝色)。当周期蛋白在后期被降解时,MPF 失活,细胞便可以完成分裂。</p>
      <p>来自外部的信号也在此起作用。<b>生长因子</b>,例如伤口处的血小板衍生生长因子,与受体结合并启动一条信号通路,使周期蛋白水平升高,推动细胞通过 G<sub>1</sub> 检查点。</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "两个周期中的细胞周期蛋白、CDK 和 MPF",
  },
  {
    kicker: '4.6', title: "癌症与细胞凋亡", sub: "调控失效时",
    body: `      <p class="lede">细胞周期被破坏,可能有两种结局:细胞在不该分裂时分裂,或者细胞被促使死亡。</p>
      <p><b>癌症</b>是不受控制的细胞分裂,由调控细胞周期的基因发生突变引起。培养皿中的正常细胞相互接触时会停止分裂(<b>密度依赖性抑制</b>),并且只有附着在表面上才会分裂(<b>贴壁依赖性</b>)。癌细胞对这两者都不理会,堆积成肿瘤。</p>
      <p>这里涉及两类基因。<b>原癌基因</b>编码促进分裂的蛋白质,例如生长因子受体和信号传递蛋白;使其过度活跃的突变会产生<b>癌基因</b>,就像一直踩下的油门。<b>抑癌基因</b>编码刹车。最著名的 <b>p53</b> 在 DNA 受损时使细胞周期停止,如果损伤无法修复,则启动细胞凋亡。癌症通常需要同一细胞系中出现多个这样的突变。</p>
      <p><b>细胞凋亡</b>是程序性细胞死亡。细胞皱缩,DNA 被切断,并裂解成由膜包裹的碎片,被其他细胞吞噬,内容物不会泄漏到组织中。它清除受损细胞,也塑造身体:在人类胚胎中,它清除手指之间的组织。</p>
      <p><b>倍增。</b>一个癌细胞培养物每 ${M.GROW.td} 小时倍增一次,起始为 ${big(M.GROW.n0)} 个细胞:</p>
      <table class="data">
        <tr><th>小时</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>细胞数</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}:经过 ${M.GROW.hours[4]} h,倍增 ${M.GROW.hours[4] / M.GROW.td} 次,细胞数是原来的 ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} 倍。</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "一个肿瘤,和一个死亡的细胞",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "间隙连接是连接两个动物细胞细胞质的蛋白质通道;胞间连丝在植物细胞之间起同样的作用。离子和小分子可以直接通过。", facts: () => [['distance', "相邻细胞"], ['example', "心肌细胞同步收缩"]] },
  touch: { text: "无需通道的接触式信号传递:一个细胞表面的分子与另一个细胞的受体结合。抗原呈递细胞就是这样激活辅助性 T 细胞的。", facts: () => [['distance', "相互接触的细胞"], ['example', "免疫细胞"]] },
  local: { text: "细胞分泌局部调节因子,它扩散到附近带有相应受体的细胞。它很快被吸收或分解,因此只在近处起作用。", facts: () => [['distance', 'micrometres'], ['examples', "生长因子、神经递质、形态发生素"]] },
  endocrine: { text: "内分泌细胞把激素释放到血液中,血液将它运往全身;只有带有相应受体的细胞才会作出反应。", facts: () => [['distance', "全身"], ['examples', "胰岛素、生长激素、甲状腺激素、睾酮、雌激素"]] },
  membrane: { text: "磷脂双分子层:极性头部在外,非极性尾部在内。极性分子和大的信号分子不能穿过它,所以它们的受体位于膜中。", facts: () => [] },
  receptor: { text: "膜受体在细胞外结合配体并改变形状。这一变化传到细胞内,激活第一个传递蛋白。", facts: s => [["配体已结合", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "信号分子。它的形状和电荷与受体的结合位点相契合,就像底物与酶契合一样。它可逆地结合,之后离开。", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "类固醇激素分子小且非极性,因此能扩散穿过双分子层。睾酮和雌激素就是这样起作用的。", facts: () => [['receptor', "细胞内部"]] },
  intracellular: { text: "胞内受体在细胞质或细胞核中与激素结合。二者一起充当转录因子,开启或关闭基因。", facts: () => [['response', "基因表达的改变"]] },
  dna: { text: "激素–受体复合物结合在基因附近的 DNA 上,增强该基因的转录:产生更多 mRNA(红色),随后产生更多蛋白质。", facts: () => [] },
  pmem: { text: "肝细胞的质膜,受体、G 蛋白和腺苷酸环化酶位于膜中或膜的内侧面。", facts: () => [] },
  gpcr: { text: "G 蛋白偶联受体:一条蛋白质七次穿过细胞膜。结合肾上腺素后它改变形状,并激活细胞内的 G 蛋白。", facts: s => [["配体已结合", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "肾上腺素,即第一信使。它是极性分子,因此留在细胞外,通过受体起作用。", facts: () => [["产生于", "肾上腺"], ["对肝脏的作用", "释放葡萄糖"]] },
  gprotein: { text: "G 蛋白:释放 GDP 并结合 GTP 时被开启,水解 GTP 时被关闭。它的 α 亚基沿膜滑向腺苷酸环化酶。", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "活化(GTP)" : "失活(GDP)"]]; } },
  ac: { text: "腺苷酸环化酶,膜中的一种酶。被 G 蛋白开启后,它把 ATP 转化为许多个 cAMP 分子。", facts: () => [['makes', "由 ATP 生成的 cAMP"], [`每个酶生成的 cAMP(模型)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "环腺苷酸,一种第二信使:分子小,生成快、数量大,在细胞质中扩散并激活蛋白激酶 A。信号停止时,磷酸二酯酶会将它分解。", facts: s => [['level', `峰值的 ${Math.round(100 * M.campOn(M.local(s, M.PATH)))}%`]] },
  k1: { text: "蛋白激酶 A,由 cAMP 使其释放。激酶把磷酸基团从 ATP 转移到另一种蛋白质上,使其被激活。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} / 1`]] },
  k2: { text: "后续的激酶,各自被上一级激酶磷酸化(黑色小球)。图中每个激酶激活三个激酶。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} / 3`]] },
  k3: { text: "第三级:顶端的一个激酶产生九个激酶。磷酸酶去除磷酸基团,所以信号结束时级联反应复位。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} / 9`]] },
  targets: { text: "靶标:糖原磷酸化酶,它从糖原上切下葡萄糖单元。表面的一个信号,引起许多酶工作:这就是信号放大。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} / 27`], ["图中的增益", '3 × 3 × 3 = 27']] },
  normal: { text: "正常的信号通路:只有配体结合时传递才处于活跃状态,反应随信号的升降而升降。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "拮抗剂占据结合位点。配体无法结合,因此没有反应,就像 β 受体阻滞剂占据肾上腺素受体那样。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "一种无法自行关闭的突变传递蛋白。无论有没有信号,反应始终处于开启状态。许多癌症中的突变 Ras 蛋白就是如此。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `正常的空腹血糖范围,约 ${G.lo}–${G.hi} mg/dL,设定点为 ${G.set} mg/dL。`, facts: () => [["设定点", `${G.set} mg/dL`]] },
  glucose: { text: "餐后血糖:糖被吸收后升高,随后胰岛素使它回到设定点。这是负反馈。", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "胰岛素,由胰腺的 β 细胞分泌。它随血糖升高而升高,并通知肝、肌肉和脂肪细胞摄取葡萄糖;血糖恢复后它就下降。", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "没有胰岛素时(1 型糖尿病),没有信号通知细胞摄取葡萄糖:血糖起点就高,餐后继续上升并保持高位。", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "正反馈回路:每一步都更强烈地推动下一步,信号每循环一次就增强一次,直到分娩打破这个回路。", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `第一次的 ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} 倍`]] : [['loop', "已停止:分娩"]]; } },
  contractions: { text: `子宫收缩,图中每次收缩的强度是上一次的 ${M.POS.gain} 倍。`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "催产素,宫颈被拉伸时由垂体后叶释放。它增强收缩,而收缩又使宫颈被拉伸得更多。", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1 期:细胞生长,合成蛋白质和细胞器,并执行自己的功能。这里约 ${g1.h} h。G1 末的检查点决定细胞是否分裂。`, facts: () => [['DNA', '2C']] },
  s: { text: `S 期:每条染色体都被复制,因此每个细胞的 DNA 含量从 2C 加倍到 4C。这里约 ${sp.h} h。`, facts: s => { const h = M.cycleH(s); return [["当前的 DNA", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2 期:继续生长,并合成分裂所需的蛋白质。约 ${g2.h} h。DNA 保持 4C。`, facts: () => [['DNA', '4C']] },
  m: { text: `M 期:有丝分裂使细胞核分裂,胞质分裂使细胞质分裂。约 ${mp.h} h,是最短的时期。`, facts: () => [['DNA', "4C,然后每个子细胞 2C"]] },
  g0: { text: "G0 期:位于细胞周期之外的不分裂状态。大多数成熟的神经细胞和肌细胞处于此期;有些细胞(如肝细胞)收到信号后会回到 G1 期。", facts: () => [] },
  hand: { text: "一个细胞走完它的周期。", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "每个细胞的 DNA 含量:G1 期为 2C,S 期随 DNA 复制而上升,G2 期和有丝分裂期为 4C,每个子细胞为 2C。", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "质膜。在动物细胞中,一圈肌动蛋白丝在分裂沟处将它向内收紧,直到分成两个细胞。", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "两对同源染色体:每个亲本各提供一条长染色体和一条短染色体(红色、蓝色)。每条染色体在后期之前都由两条姐妹染色单体组成。", facts: s => { const c = M.counts(M.mitT(s)); return [["细胞中的染色体", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "微管从两个中心体长出。它们从两侧附着在每条染色体的着丝粒上,使染色体排列整齐,然后缩短,把姐妹染色单体拉开。", facts: () => [] },
  envelope: { text: "有丝分裂开始时核膜破裂成碎片,使纺锤体能够接触染色体;末期在每组染色体周围重新形成。", facts: () => [] },
  plate: { text: "赤道板:两极之间正中的平面,染色体在此排列,每条染色体的一条姐妹染色单体朝向一极。", facts: () => [] },
  cyclin: { text: "周期蛋白在间期持续合成,在有丝分裂期间被降解,因此它的水平每个周期升降一次。", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "周期蛋白依赖性激酶:它的水平保持不变,但只有与周期蛋白结合时才有活性。", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF,即触发有丝分裂的周期蛋白–CDK 复合物。只有周期蛋白水平高时才有活性;它使促进染色体凝集和核膜解体的蛋白质磷酸化。", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "检查点位于 G1 末、G2 末和中期。只有每个检查点都通过,细胞周期才会继续。", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "正常细胞形成单层,与相邻细胞接触时就停止分裂(密度依赖性抑制)。", facts: () => [] },
  clone: { text: "细胞周期调控发生突变的细胞会一再分裂,无视相邻的细胞,其后代堆积形成肿瘤。", facts: s => [["克隆中的细胞", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "细胞凋亡:受损的细胞缩小并裂解成由膜包裹的碎片,被邻近细胞吞噬。细胞内容物不会外泄。", facts: () => [] },
};
