// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "第 3 章", title: "细胞能量学", sub: "酶、光和呼吸作用",
    body: `
      <p class="lede">细胞是一个高度有序的系统，而维持秩序需要能量。每个生物都需要稳定的能量供应，并通过酶催化的反应获得能量。</p>
      <p>左边，<b>叶绿体</b>捕获光能并把它储存在葡萄糖中，同时释放 O<sub>2</sub>。右边，<b>线粒体</b>用这些 O<sub>2</sub> 把葡萄糖分解，重新变回 CO<sub>2</sub> 和 H<sub>2</sub>O，并把释放的能量储存在 <b>ATP</b> 中，这是细胞用来“花”的分子。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>光合作用在光的驱动下，把这个方程反过来进行。物质在循环中周而复始，能量却不会：它以光的形式进入，以热的形式离开。</p>
      <p>本章拆解让每一步变快的酶、让 ATP 为做功“买单”的偶联，以及两条途径：光合作用和细胞呼吸。</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "物质循环,能量流动",
  },
  {
    kicker: '3.1', title: "酶", sub: "为某一种底物而生的口袋",
    body: `
      <p class="lede"><b>酶</b>是一种催化剂,几乎都是蛋白质,能加快某个反应的速率,而自身不被消耗。</p>
      <p>酶作用的分子称为<b>底物</b>。底物结合在<b>活性位点</b>上,这是折叠蛋白质中由氨基酸侧链围成的口袋。反应要发生,底物的<b>形状和电荷</b>必须与活性位点相匹配:带正电的侧链吸引底物带负电的区域,非极性区域则容纳非极性部分。</p>
      <p>这就是酶具有<b>专一性</b>的原因。图中蓝色分子的形状不对,它从旁边漂过,什么也不会发生。</p>
      <p>底物结合时,酶的形状会略微改变并包住底物:这就是<b>诱导契合</b>。酶–底物复合物使要断裂的化学键受到张力,产物被释放,酶则保持不变,可以再结合下一个底物。</p>
      <p>活性位点的形状来自蛋白质的 3-D 折叠,所以任何改变折叠的因素都会改变酶的功能(3.2)。</p>
`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "结合、契合、反应、释放",
  },
  {
    kicker: '3.1', title: "降低能垒", sub: "活化能",
    body: `
      <p class="lede">即使是释放能量的反应,也必须先被推过一座“山”。这座山的高度就是<b>活化能</b><i>E</i><sub>a</sub>。</p>
      <p>图中画出了沿反应进程的自由能 <i>G</i>。没有酶时(黑线),<i>E</i><sub>a</sub> = ${P.Ea} kJ/mol;只有少数分子的能量足以越过,所以反应很慢。酶(红线)提供了一条 <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol 的路径,能越过的分子多得多。</p>
      <table class="data">
        <tr><th></th><th>无酶</th><th>有酶</th></tr>
        <tr><td>活化能 (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>反应的 Δ<i>G</i> (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>在这样的能垒下,体温时催化的反应大约快 ${sci(M.SPEEDUP)} 倍。</p>
      <p>酶<b>不会</b>改变的是:反应物和产物的能量(所以 Δ<i>G</i> 相同),以及反应进行的方向。酶只是加快本来就会发生的反应;它不能让需要吸收能量的反应自发进行。</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "同一个反应,更低的能垒",
  },
  {
    kicker: '3.2', title: "温度与 pH", sub: "每种酶都有各自的最适条件",
    body: `
      <p class="lede">酶在<b>最适</b>温度和 pH 下工作得最快。偏离最适条件,速率就会下降。</p>
      <p><b>温度。</b>升温使分子运动加快,碰撞更频繁、能量更高:低于最适温度时速率上升,通常每升高 10 °C 约增大到 ${M.TEMP.q10} 倍。高于最适温度时,热会破坏维持蛋白质形状的氢键和其他弱相互作用,活性位点失去原有形状,速率急剧下降。这就是<b>变性</b>。图中的最适温度约为 ${Math.round(M.T_OPT)} °C,是人体酶的典型值。</p>
      <p><b>Q<sub>10</sub>。</b>速率在 10 °C 温差内变化的倍数。如果某反应在 ${Q.T1} °C 时速率为 ${Q.r1} μmol/min,在 ${Q.T2} °C 时为 ${Q.r2} μmol/min:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH。</b>H<sup>+</sup> 浓度会改变侧链上的电荷,进而改变蛋白质的折叠和活性位点中的电荷。胃蛋白酶在胃中起作用(最适 pH ${M.PH.pepsin});胰蛋白酶在小肠中起作用(最适 pH ${M.PH.trypsin})。</p>
      <p>变性有时是可逆的:如果条件恢复时形状也恢复,活性也随之恢复。</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "反应速率与温度、pH 的关系",
  },
  {
    kicker: '3.2', title: "浓度与抑制剂", sub: "占据活性位点的是什么",
    body: `
      <p class="lede">底物越多,任一时刻被占据的活性位点就越多,所以反应速率上升,直到几乎所有位点都被占满,速率趋于平稳,达到 <b>V<sub>max</sub></b>(此处为 ${M.MM.Vmax} μmol/min)。</p>
      <p>此时只有增加<b>酶</b>才能加快反应:底物过量时,反应速率与酶浓度成正比。产物积累也会减慢净反应。</p>
      <p><b>抑制剂</b>会降低反应速率。</p>
      <table class="data">
        <tr><th></th><th>结合部位</th><th>增加底物</th></tr>
        <tr><td>竞争性</td><td>活性位点</td><td>底物胜出:V<sub>max</sub> 不变</td></tr>
        <tr><td>非竞争性</td><td>另一位点(别构位点)</td><td>无帮助:V<sub>max</sub> 降低</td></tr>
      </table>
      <p><b>竞争性抑制剂</b>与底物结构相似,占据活性位点;[S] 很高时,底物赢得大多数位点,所以蓝色曲线仍会向 ${M.MM.Vmax} 上升。<b>非竞争性抑制剂</b>结合<b>别构位点</b>,改变酶的形状,使活性位点不再起作用;无论加入多少底物,红色曲线最高只能到 ${M.MM.VmaxNon}。</p>
      <p>细胞会利用这一点:代谢途径的终产物常常别构抑制该途径的第一个酶(<b>反馈抑制</b>)。许多酶还需要<b>辅因子</b>(金属离子,如 Mg<sup>2+</sup>)或<b>辅酶</b>(有机分子,常来自维生素)才能形成有活性的形状。</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "反应速率与 [S] 的关系,以及两种抑制剂",
  },
  {
    kicker: '3.3', title: "细胞能量", sub: "ATP 为无法自发进行的反应供能",
    body: `
      <p class="lede">生命是有序的,而有序不会自行维持。生命系统需要<b>持续的能量输入</b>;能量沿着一系列途径逐步传递,每一步都有一部分以热的形式损失。</p>
      <p>这并不违背热力学第二定律:细胞变得更有序,而周围环境变得更无序,释放出热和较简单的分子(CO<sub>2</sub>、H<sub>2</sub>O)。能量输入一旦停止,有序性就会丧失,生物体随之死亡。</p>
      <p>Δ<i>G</i> &lt; 0 的反应释放能量(<b>放能反应</b>),可以自发进行。Δ<i>G</i> &gt; 0 的反应需要能量(<b>吸能反应</b>)。细胞通过把吸能反应与放能反应<b>偶联</b>来推动它,通常偶联的是 <b>ATP</b> 的水解。</p>
      <p><b>例子。</b>由谷氨酸和氨合成谷氨酰胺:</p>
      <table class="data">
        <tr><th>反应</th><th>Δ<i>G</i>(kJ/mol)</th></tr>
        <tr><td>谷氨酸 + NH<sub>3</sub> → 谷氨酰胺</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>偶联后</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>这种偶联是化学上的:ATP 把最后一个磷酸基团交给谷氨酸,磷酸化的谷氨酸不够稳定,与 NH<sub>3</sub> 反应,磷酸基团随之离开。这一组反应的 Δ<i>G</i> &lt; 0,所以能够进行。</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "偶联:ATP 驱动谷氨酰胺的合成",
  },
  {
    kicker: '3.4', title: "光反应", sub: "光、电子传递链与质子梯度",
    body: `
      <p class="lede">在叶绿体的类囊体膜上，光能被转化为 ATP 和 NADPH 的化学能。</p>
      <p><b>捕获光。</b><b>光系统 II</b> 和<b>光系统 I</b> 中的叶绿素吸收光，使电子跃迁到更高的能级。其他色素（叶绿素 <i>b</i>、类胡萝卜素）吸收其他波长的光并把能量传递出去；这种分子的多样性拓宽了植物可利用的光的范围。</p>
      <p><b>电子传递链。</b>被激发的电子离开 PS II，沿着载体传到 PS I，PS I 再次激发它们，然后传给 NADP<sup>+</sup>，生成 <b>NADPH</b>。PS II 通过裂解水来补充电子：2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>。O<sub>2</sub> 就是这样来的。</p>
      <p><b>化学渗透。</b>电子的能量把 H<sup>+</sup> 泵入类囊体腔，水的裂解又向其中增加更多。类囊体腔的 pH 约为 ${M.PH_THY.lumen}，基质约为 pH ${M.PH_THY.stroma}：内侧的 H<sup>+</sup> 多出 ${M.PH_FOLD.toLocaleString('en')} 倍。H<sup>+</sup> 只能通过 <b>ATP 合酶</b>流回外面；水流推动它的转子旋转，旋转在基质一侧由 ADP 和 P<sub>i</sub> 合成 ATP。</p>
      <p>光合作用最早在原核生物（蓝细菌）中演化出来，它们释放的 O<sub>2</sub> 改变了地球的大气；叶绿体就是由这样的细胞演化而来。</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "类囊体膜",
  },
  {
    kicker: '3.4', title: "卡尔文循环", sub: "固定为糖的碳",
    body: `
      <p class="lede">在基质中,光反应产生的 ATP 和 NADPH 为<b>卡尔文循环</b>提供动力,该循环利用 CO<sub>2</sub> 合成糖。</p>
      <p><b>固定。</b>rubisco 酶把每个 CO<sub>2</sub> 连接到一个 5 碳受体(RuBP)上;产物分裂成两个 3 碳分子。</p>
      <p><b>还原。</b>ATP 和 NADPH 的电子把它们转变为 3 碳糖 <b>G3P</b>。</p>
      <p><b>再生。</b>大部分 G3P 借助更多的 ATP 重新排列,变回受体,使循环得以继续。其余的离开循环,用来合成葡萄糖和其他分子。</p>
      <p><b>计数。</b>碳是守恒的,所以每输出一个 3 碳的 G3P,循环必须固定 ${Cv.co2} 个 CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>每个 G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>每个葡萄糖(2 个 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>光反应和卡尔文循环相互依赖:循环把 ADP 和 NADP<sup>+</sup> 送回,供膜上重新“充电”。在黑暗中,ATP 和 NADPH 耗尽,循环就会停止。这里给出中间产物的名称只是为了追踪碳的去向;考试不要求掌握。</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "卡尔文循环中的碳",
  },
  {
    kicker: '3.5', title: "糖酵解与克雷布斯循环", sub: "拆解葡萄糖",
    body: `
      <p class="lede">细胞呼吸逐步释放葡萄糖中的能量。最初的几个阶段把其中的碳以 CO<sub>2</sub> 的形式剥离,并把电子装载到载体上。</p>
      <p><b>糖酵解</b>在细胞质基质中进行,把葡萄糖分解为两个 3 碳的<b>丙酮酸</b>。它消耗 ${G.atpIn} 个 ATP,生成 ${G.atpOut} 个,净得 ${G.atpOut - G.atpIn} 个 ATP,并把 ${G.nadh} 个 NAD<sup>+</sup> 还原为 NADH。这一过程不需要 O<sub>2</sub>。</p>
      <p><b>丙酮酸氧化。</b>丙酮酸被运入线粒体基质,转化为<b>乙酰辅酶 A</b>,释放一个 CO<sub>2</sub>,并生成一个 NADH。</p>
      <p><b>克雷布斯循环</b>在基质中进行,把乙酰基氧化为 2 个 CO<sub>2</sub>,生成 ATP、NADH 和 FADH<sub>2</sub>。每个葡萄糖对应转两圈。</p>
      <table class="data">
        <tr><th>每个葡萄糖</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>糖酵解</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>丙酮酸氧化</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>克雷布斯循环</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>合计</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>葡萄糖的六个碳全部以总反应式中的 6 个 CO<sub>2</sub> 离开。到目前为止只生成了 ${M.SUBSTRATE_ATP} 个 ATP;大部分能量储存在 ${M.NADH_TOTAL + M.FADH2_TOTAL} 个已装载的载体中。</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "每个葡萄糖分子转化为 CO₂",
  },
  {
    kicker: '3.5', title: "氧化磷酸化", sub: "电子传递链、质子梯度与 ATP 合酶",
    body: `
      <p class="lede">NADH 和 FADH<sub>2</sub> 把电子交给线粒体内膜上的<b>电子传递链</b>。在原核生物中,电子传递链位于质膜上。</p>
      <p>电子从一个载体传到下一个载体,每个载体对电子的束缚都更紧,电子释放的能量把 H<sup>+</sup> 从基质泵入膜间隙。在链的末端,<b>O<sub>2</sub> 是最终电子受体</b>:它接受电子和 H<sup>+</sup>,变成水。有些原核生物使用其他最终受体,如硫酸盐或硝酸盐。</p>
      <p>梯度驱动 H<sup>+</sup> 通过 ATP 合酶流回,使其转动并合成 ATP:这就是<b>化学渗透</b>,与叶绿体中的相同。内膜折叠形成<b>嵴</b>,为许多电子传递链提供了空间。</p>
      <p><b>产量。</b>每个 NADH 约产生 ${M.RESP.perNADH} 个 ATP,每个 FADH<sub>2</sub> 约产生 ${M.RESP.perFADH2} 个:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>也就是说,葡萄糖的 ${M.GLUCOSE_KJ} kJ/mol 中约有 ${Math.round(M.EFFICIENCY * 100)}% 以 ATP 的形式保存下来(${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol);其余以热的形式散失。没有 O<sub>2</sub>,电子传递链就会堵塞并停止。</p>
      <p><b>解偶联。</b>如果 H<sup>+</sup> 不经过 ATP 合酶而漏回膜的另一侧,电子传递仍会继续,但梯度的能量会以热的形式释放。棕色脂肪就是有意这样做,以使恒温动物保持体温。</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "线粒体内膜",
  },
  {
    kicker: '3.5', title: "发酵", sub: "无氧条件下产生 ATP",
    body: `      <p class="lede">没有 O<sub>2</sub> 时,只要有 NAD<sup>+</sup>,糖酵解仍然可以为每个葡萄糖生成 ${M.FERM.atp} 个 ATP。</p>
      <p>糖酵解把 NAD<sup>+</sup> 变成 NADH。没有 O<sub>2</sub> 来清空电子传递链,NADH 就无法在那里卸下电子,细胞很快就会耗尽 NAD<sup>+</sup>。<b>发酵</b>可以使它再生:丙酮酸(或其产物)接收 NADH 的电子。</p>
      <table class="data">
        <tr><th></th><th>丙酮酸变成</th><th>发生在</th></tr>
        <tr><td>乳酸发酵</td><td>乳酸</td><td>肌肉细胞、某些细菌</td></tr>
        <tr><td>酒精发酵</td><td>乙醇 + CO<sub>2</sub></td><td>酵母、某些细菌</td></tr>
      </table>
      <p>发酵本身不产生 ATP,它只是让糖酵解持续进行。有 O<sub>2</sub> 时,同样的葡萄糖约产生 ${M.ATP_TOTAL} 个 ATP,是前者的 ${M.AEROBIC_FOLD} 倍。进行发酵的细胞要得到同样多的 ATP,必须快得多地消耗葡萄糖。</p>
      <p>几乎所有生物都有糖酵解,它既不需要 O<sub>2</sub>,也不需要膜包被的细胞器,这说明它很早就出现了,早于大气中出现 O<sub>2</sub> 的时期。</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "再生 NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["转子转动圈数", (s.c / M.SYN.turn).toFixed(1)], ["生成的 ATP", `${M.atpMade(s.c)}`], ["每转一圈产生的 ATP", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "植物和藻类进行光合作用的细胞器。在它的双层膜包被内,成叠的类囊体进行光反应;周围的液体,即基质,进行卡尔文循环。", facts: () => [['makes', "葡萄糖、O₂"], ['uses', "光、CO₂、H₂O"]] },
  mitochondrion: { text: "进行有氧呼吸的细胞器。克雷布斯循环在基质中进行;电子传递链和 ATP 合酶位于折叠的内膜上。", facts: () => [['makes', "ATP、CO₂、H₂O"], ['uses', "葡萄糖、O₂"], ["每个葡萄糖产生的 ATP", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "光是能量的输入。它不会被循环利用:能量最终变成热,所以这个循环需要持续的光照。", facts: () => [] },
  fuel: { text: "光合作用的产物是呼吸作用的反应物。", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "呼吸作用的产物是光合作用的反应物。碳原子在这个循环中周转。", facts: () => [] },
  atpOpen: { text: "呼吸作用把葡萄糖的一部分能量保存在 ATP 中,细胞用它来做功:合成分子、泵出离子、运动。", facts: () => [["以 ATP 形式保留", `约 ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "一种折叠成带有口袋形状的蛋白质。它不会被消耗:每次反应后,它又会结合另一个底物。", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["催化的反应数", `${M.turnovers(s.c)}`]] },
  site: { text: "活性位点:一个口袋,其形状和侧链电荷与底物相匹配。结合时,它会围绕底物稍微收拢(诱导契合)。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "底物结合后受到张力,分裂成两个产物,离开活性位点。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "形状和电荷不合的分子无法结合,所以酶对它不起作用。这就是特异性。", facts: () => [] },
  uncat: { text: "没有酶时,分子必须越过很高的能垒;每次只有少数分子具有足够的能量,所以反应很慢。", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "有酶时,能垒降低,每秒越过能垒的分子多得多。起点和终点不变。", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["加快了", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "从反应物到产物的自由能变化。为负值:反应释放能量。酶不会改变它。", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "低于最适温度时,温度越高,碰撞越快;高于最适温度时,酶变性,反应速率骤降。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `最大值的 ${M.rateT(T).toFixed(2)}`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "热会破坏维持蛋白质折叠的弱键。活性位点失去形状,不能再结合底物。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "胃中的一种蛋白质消化酶,胃内 pH 约为 2。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "小肠中的一种蛋白质消化酶,小肠内 pH 约为 8。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "没有抑制剂时,反应速率随 [S] 升高而增大,随着活性位点被占满而趋于平缓。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "竞争性抑制剂:[S] 低时速率较慢,但 [S] 高时底物抢占位点,速率趋近于相同的 Vmax。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "非竞争性抑制剂:无论 [S] 为多少,都有一部分酶失活,所以最高速率较低。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "抑制剂与底物相似,占据活性位点。它离开后,底物才能进入:二者相互竞争。", facts: () => [] },
  nonEnz: { text: "抑制剂结合在远离活性位点的别构位点上,使酶改变形状。底物不再能与之契合。", facts: () => [] },
  atp: { text: "腺苷三磷酸。它的三个磷酸基团相互排斥;把最后一个转移到另一个分子上会释放能量。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "谷氨酸接收 ATP 的磷酸基团;随后氨取代它,生成谷氨酰胺。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "这个反应单独进行需要能量(ΔG > 0),不能自发进行。", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "ATP 水解释放能量(ΔG < 0)。", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "偶联后,各个 ΔG 相加。总和为负,所以偶联反应可以进行。", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "类囊体膜:一层 H⁺ 无法穿过的磷脂双分子层,只有通过 ATP 合酶才能通过。这使得梯度得以建立。", facts: () => [["类囊体腔 pH", `≈ ${M.PH_THY.lumen}`], ["基质 pH", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "光系统 II:色素吸收光并激发电子,电子离开进入电子传递链。它从水中夺回电子,同时向类囊体腔释放 O₂ 和 H⁺。", facts: () => [['gives', "激发态电子、O₂、H⁺"]] },
  cyt: { text: "细胞色素复合体把电子从 PS II 传向 PS I,并利用电子的能量把 H⁺ 泵入类囊体腔。", facts: () => [] },
  psi: { text: "光系统 I 再次吸收光,重新激发电子,使其足以还原 NADP⁺。", facts: () => [] },
  ndpr: { text: "NADP⁺ 还原酶把两个电子和一个 H⁺ 加到 NADP⁺ 上,在基质一侧生成 NADPH。", facts: () => [] },
  synthT: { text: "ATP 合酶:H⁺ 顺着梯度从类囊体腔流向基质,带动转子转动;转动的柄在头部合成 ATP。", facts: syn },
  eT: { text: "来自水的电子:在 PS II 被光激发,沿电子传递链传递,在 PS I 再次被激发,最后传给 NADP⁺。", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ 在类囊体腔中积累,来自细胞色素泵和水的光解。它们只能通过 ATP 合酶返回。", facts: () => [["类囊体腔中 H⁺ 更多", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "光被叶绿素和辅助色素吸收。", facts: () => [] },
  waterT: { text: "PS II 分解水来补充失去的电子。光合作用释放的 O₂ 来自水,而不是 CO₂。", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "NADPH 是还原态的电子载体,它与 ATP 一起进入卡尔文循环。", facts: () => [] },
  cycle: { text: "基质中的卡尔文循环。碳骨架循环往复:5 碳受体结合 CO₂,变成 3 碳糖,再重新生成。", facts: () => [["每个 G3P", `${Cv.co2} 个 CO₂、${M.CALVIN_ATP} 个 ATP、${Cv.nadph} 个 NADPH`]] },
  rubisco: { text: "Rubisco 固定 CO₂:把它连接到 5 碳受体上。它很可能是地球上含量最丰富的蛋白质。", facts: () => [] },
  co2in: { text: "空气中的 CO₂ 通过气孔进入基质。", facts: () => [["每个葡萄糖", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "光反应产生的 ATP 和 NADPH 为还原和再生提供能量。", facts: () => [["每个葡萄糖产生的 ATP", `${M.PER_GLUCOSE.atp}`], ["每个葡萄糖消耗的 NADPH", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P:循环输出的三碳糖。两个 G3P 合成一个葡萄糖;它还可以合成蔗糖、淀粉、氨基酸和脂质。", facts: () => [] },
  membK: { text: "线粒体的外膜和内膜。丙酮酸穿过两层膜被转运到基质中。", facts: () => [] },
  glycolysis: { text: "糖酵解在细胞质基质中把葡萄糖(6 C)分解为两个丙酮酸(各 3 C):消耗 2 个 ATP,生成 4 个,另生成 2 个 NADH。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["目前净得 ATP", `${v.atp}`], ["目前产生的 NADH", `${v.nadh}`]]; } },
  oxid: { text: "每个丙酮酸失去一个碳,以 CO₂ 形式释放,剩下的 2 碳乙酰基以乙酰辅酶 A 的形式进入克雷布斯循环。", facts: () => [["每个葡萄糖", "2 CO₂、2 NADH"]] },
  krebs: { text: "乙酰基与一个 4 碳受体结合;循环一周,两个碳以 CO₂ 形式离开,受体得以重新生成。每个乙酰辅酶 A 一次,每个葡萄糖两次。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["目前产生的 ATP", `${v.atp}`], ["目前产生的 NADH", `${v.nadh}`], ["目前产生的 FADH₂", `${v.fadh2}`], ["目前释放的 CO₂", `${v.co2}`]]; } },
  membM: { text: "线粒体内膜,除通过 ATP 合酶外,H⁺ 不能透过。", facts: () => [] },
  cI: { text: "复合体 I 从 NADH 接收两个电子,并把 H⁺ 泵出基质。", facts: () => [] },
  cII: { text: "复合体 II 从 FADH₂ 接收电子,但不泵出 H⁺,所以 FADH₂ 产生的 ATP 比 NADH 少。", facts: () => [["每个 FADH₂ 产生的 ATP", `≈ ${M.RESP.perFADH2}`], ["每个 NADH 产生的 ATP", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "复合体 III 传递电子并泵出 H⁺。", facts: () => [] },
  cIV: { text: "复合体 IV 把电子传给 O₂,O₂ 与 H⁺ 结合生成水,同时泵出 H⁺。氰化物会阻断它,整个电子传递链随之停止。", facts: () => [] },
  synthM: { text: "ATP 合酶:H⁺ 流回基质,带动转子转动,头部利用 ADP 和 Pᵢ 合成 ATP。", facts: syn },
  eM: { text: "来自 NADH(在复合体 I)和 FADH₂(在复合体 II)的电子,沿电子传递链传向 O₂。", facts: () => [] },
  hM: { text: "H⁺ 被泵入膜间隙。它们通过 ATP 合酶返回时,合成了细胞中大部分的 ATP。", facts: () => [] },
  oxygen: { text: "O₂ 是最终电子受体。没有它,电子无处可去,电子传递链堵塞,泵出 H⁺ 也随之停止。", facts: () => [] },
  nadhM: { text: "来自糖酵解、丙酮酸氧化和克雷布斯循环的已载电子的载体。", facts: () => [["每个葡萄糖产生的 NADH", `${M.NADH_TOTAL}`], ["每个葡萄糖产生的 FADH₂", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "上方的膜只是一个嵴的一小块区域。", facts: () => [] },
  fermGly: { text: "没有 O₂ 时,只要有 NAD⁺,糖酵解仍然能进行,每个葡萄糖产生 2 个 ATP。", facts: () => [["每个葡萄糖产生的 ATP", `${M.FERM.atp}`]] },
  fermStation: { text: "发酵:丙酮酸接收 NADH 的电子,变成乳酸(在酵母中则变成乙醇和 CO₂)。", facts: () => [["在此生成的 ATP", '0']] },
  nadLoop: { text: "同样的 NAD⁺ 分子循环使用:在糖酵解中被还原,在发酵中被氧化。没有这个循环,糖酵解就会停止。", facts: () => [] },
  yieldBars: { text: "每个葡萄糖产生的 ATP:发酵与有氧呼吸的比较。", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
