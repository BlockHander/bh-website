// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "细胞周期、细胞死亡与癌症", sub: "周期蛋白、检查点、有丝分裂与细胞凋亡",
    body: `
      <p class="lede">成年人每秒钟要产生数百万个新细胞,同时也要失去同样多的细胞。这两者都受到严格控制,而癌症就是细胞产生的控制失灵时出现的结果。</p>
      <p>本章先跟随一次分裂的全过程:它的各个时期、驱动它的周期蛋白–Cdk 引擎、能够让它停下来的检查点,以及有丝分裂本身。然后讲细胞如何有意地自我了断,以及解除周期限制的突变如何累积成癌症。</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "像时钟一样的细胞周期",
  },
  {
    kicker: '6.1', title: "细胞周期的各个时期", sub: "G1、S、G2、M",
    body: `
      <p class="lede">分裂中的细胞有两项任务:把 DNA 精确地复制一次,然后把拷贝平均分配。这两件事发生在不同的时期,中间有间隙。</p>
      <table class="data">
        <tr><th>时期</th><th>小时数(典型的培养人类细胞)</th><th>发生什么</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>生长;决定是否分裂</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>DNA 复制</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>生长;检查复制的结果</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>有丝分裂和胞质分裂</td></tr>
      </table>
      <p>G1、S 和 G2 合起来称为<b>间期</b>:占 ${M.HOURS} 小时中的 ${M.HOURS - M.PHASES[3][1]} 小时。图中画出了每个细胞的 DNA 含量,以单倍体含量 C 为单位:G1 期为 2C,S 期中逐渐上升,G2 期和 M 期为 4C,在每个子细胞中回到 2C。流式细胞术用结合 DNA 的染料,逐个细胞地测量的正是这个量。</p>
      <p>在生长的细胞群体中,处于某一时期的细胞所占比例,大致等于该时期占整个周期的份额。<b>有丝分裂指数</b>,即处于 M 期的细胞所占比例,约为</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>停止分裂的细胞会离开 G1,进入静息状态 <b>G0</b>:神经元和心肌细胞永远如此,肝细胞则要到肝脏受损时才重新分裂。早期胚胎会跳过间隙期,一个周期不到 1 小时。</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "各个时期与每个细胞的 DNA",
  },
  {
    kicker: '6.2', title: "周期蛋白与 Cdk", sub: "细胞周期的引擎",
    body: `
      <p class="lede">细胞周期由<b>周期蛋白依赖性激酶</b>(Cdk)驱动,这类酶能使靶蛋白磷酸化。Cdk 始终存在,但单独存在时没有活性;只有与<b>周期蛋白</b>结合后它才起作用,而周期蛋白的含量时升时降。</p>
      <table class="data">
        <tr><th>周期蛋白</th><th>搭档</th><th>触发</th></tr>
        <tr><td>G1/S 周期蛋白(cyclin E)</td><td>Cdk2</td><td>决定分裂;S 期的开始</td></tr>
        <tr><td>S 周期蛋白(cyclin A)</td><td>Cdk2、Cdk1</td><td>DNA 复制,且只复制一次</td></tr>
        <tr><td>M 周期蛋白(cyclin B)</td><td>Cdk1</td><td>有丝分裂:凝缩、核膜解体、纺锤体</td></tr>
      </table>
      <p>每种周期蛋白都是先合成、积累,然后通过泛素化和蛋白酶体被突然降解。M 周期蛋白的降解最为陡峭:<b>后期促进复合物</b>(APC/C)在中期结束时给它打上标记,Cdk1 的活性随之骤降,细胞离开有丝分裂。这个过程不能倒退,因为周期蛋白已经没有了。</p>
      <p>Cdk 的活性还受磷酸基团的调节。激活激酶(CAK)加上一个磷酸基团;Wee1 加上一个抑制性的磷酸基团,而 Cdc25 会把它去掉。由于活化的 Cdk1 会激活 Cdc25 并抑制 Wee1,M-Cdk 会像开关一样一下子全部打开。p21 和 p27 等抑制蛋白会结合并阻断周期蛋白–Cdk。</p>
      <p>利兰·哈特韦尔(酵母 <i>cdc</i> 基因)、保罗·纳斯(Cdk1,裂殖酵母中的 cdc2)和蒂姆·亨特(周期蛋白,在海胆卵中观察到其升降)共同获得了 2001 年诺贝尔生理学或医学奖。</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "一个周期中周期蛋白的水平",
  },
  {
    kicker: '6.3', title: "有丝分裂与检查点", sub: "精确地分裂",
    body: `
      <p class="lede">有丝分裂把每条染色体的两份拷贝分开。在每个不可逆的步骤之前,细胞都要先检查,如果有问题就等待。</p>
      <table class="data">
        <tr><th>阶段</th><th>发生什么</th></tr>
        <tr><td>前期</td><td>染色体凝缩;两个中心体分开并长出纺锤体</td></tr>
        <tr><td>前中期</td><td>核膜解体;微管捕获动粒</td></tr>
        <tr><td>中期</td><td>每一对姐妹染色单体都被从两极拉住,排列在赤道面上</td></tr>
        <tr><td>后期</td><td>黏连蛋白被切断;姐妹染色单体移向相反的两极</td></tr>
        <tr><td>末期、胞质分裂</td><td>细胞核重新形成;肌动蛋白–肌球蛋白环把细胞缢成两个</td></tr>
      </table>
      <p>最重要的有三个<b>检查点</b>:</p>
      <table class="data">
        <tr><th>检查点</th><th>检查什么</th><th>如何让周期停下</th></tr>
        <tr><td>G1(起始点、限制点)</td><td>有生长信号吗?DNA 完整吗?</td><td>Rb 把 E2F 挡在 S 期基因之外,直到 G1-Cdk 使它磷酸化</td></tr>
        <tr><td>G2/M 以及 G1</td><td>DNA 受损了吗?</td><td>p53 趋于稳定并产生 p21,后者阻断周期蛋白–Cdk</td></tr>
        <tr><td>纺锤体组装</td><td>每个动粒都附着了吗?</td><td>任何未附着动粒上的 Mad2 都会抑制 APC/C</td></tr>
      </table>
      <p>在图中,有一对染色单体被较晚捕获。在它的第二个动粒附着之前,纺锤体检查点让 APC/C 保持关闭,所以黏连蛋白保持完整,姐妹染色单体不会分开。只要有一个动粒未附着就足够了。等全部附着后,APC/C 降解 securin,释放出<b>分离酶</b>去切断黏连蛋白,所有染色体对同时进入后期。</p>
      <p>检查点失灵时,子细胞得到的染色体数目会出错(非整倍体),这在癌细胞中很常见。</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "有丝分裂要等最后一条染色体",
  },
  {
    kicker: '6.4', title: "细胞凋亡", sub: "程序性细胞死亡",
    body: `
      <p class="lede">细胞也会有条不紊地主动死亡。在<b>凋亡</b>中,细胞收缩,染色质凝缩,DNA 被切成片段,细胞裂解成被膜包裹的碎片,在任何内容物漏出之前就被吞噬掉。这不会引起炎症,而<b>坏死</b>则不同,受伤的细胞会肿胀并破裂。</p>
      <p>据估计,成年人每天通过这种方式失去 ${M.APO.perDay} 个细胞。在发育过程中,凋亡把桨状的手雕琢出手指,并清除最初产生的大部分神经元。在线虫<i>秀丽隐杆线虫</i>中,雌雄同体所产生的 ${big(M.APO.worm.made)} 个体细胞中恰好有 ${M.APO.worm.die} 个死亡,剩下 ${M.WORM_LEFT} 个;悉尼·布伦纳、罗伯特·霍维茨和约翰·萨尔斯顿因追踪这些细胞并找到相关基因而共同获得 2002 年诺贝尔奖。</p>
      <p>执行者是<b>半胱天冬酶</b>(caspase),这是一类以无活性的前体形式合成的蛋白酶。起始 caspase 激活执行 caspase(caspase-3、-7),后者切断数百种蛋白质:核纤层蛋白,于是细胞核解体;还有一种抑制物,它被切断后会释放出 DNA 酶。每个活化的 caspase 又会激活更多的 caspase,所以决定一旦做出,就迅速而彻底。</p>
      <table class="data">
        <tr><th>途径</th><th>触发</th><th>起始 caspase</th></tr>
        <tr><td>内源性</td><td>DNA 损伤、应激:Bax 和 Bak 打开线粒体外膜;细胞色素 c 与 Apaf1 组装成凋亡体</td><td>caspase-9</td></tr>
        <tr><td>外源性</td><td>死亡信号(如 Fas 配体)结合表面的死亡受体</td><td>caspase-8</td></tr>
      </table>
      <p>Bcl-2 是在淋巴瘤中发现的第一个这类基因,它阻断 Bax 和 Bak,因而让受损细胞继续存活。垂死的细胞会把<b>磷脂酰丝氨酸</b>翻转到外层小叶,成为巨噬细胞的“吃掉我”信号。</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "一个细胞干净利落地死去",
  },
  {
    kicker: '6.5', title: "癌症", sub: "一个细胞系积累多次突变",
    body: `
      <p class="lede">癌症是一个细胞克隆,它摆脱了对分裂和死亡的控制。单个突变不足以做到这一点:需要好几个突变,在同一个细胞系中相继积累。</p>
      <p>发生突变的基因分为两类。<b>原癌基因</b>推动周期前进(Ras、Myc、cyclin D、生长因子受体);使其过度活跃的突变会形成<b>癌基因</b>,表现为显性的功能获得。<b>抑癌基因</b>抑制周期或修复损伤(Rb、p53、BRCA1);两个拷贝都必须丢失。</p>
      <p>突变的步数体现在统计数据中。如果需要 <i>k</i> 次相互独立的突变,每次都以很小的恒定速率发生,那么一个细胞到年龄 <i>t</i> 时已经集齐全部 <i>k</i> 次突变的概率按 <i>t</i><sup><i>k</i></sup> 增长,因此新病例的发生率按 <i>t</i><sup><i>k</i>−1</sup> 增长(阿米蒂奇和多尔,1954)。在双对数坐标上,这是一条斜率为 <i>k</i> − 1 的直线。许多常见癌症的发病率大约随年龄的五到六次方上升,仿佛需要五到七次突变。取 <i>k</i> = ${M.HITS.k},从 30 岁到 60 岁:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>1971 年,阿尔弗雷德·克努森用同样的推理研究了<b>视网膜母细胞瘤</b>。遗传了一个有缺陷的 <i>RB</i> 基因拷贝的儿童(约占病例的 ${f(M.RB.heritable * 100, 0)}%)只需要在视网膜细胞中再发生一次突变,因此肿瘤出现得早,常常双眼都有;其余病例中,两次突变必须发生在同一个细胞里,肿瘤是单个的,出现得也较晚。这就是<b>二次打击假说</b>,也是抑癌基因在细胞水平上表现为隐性、而作为家族风险却表现为显性遗传的原因。</p>
      <p>每个驱动突变都让它的细胞比邻近细胞长得更快,所以肿瘤在体内通过自然选择而演化:这就是癌症随时间推移变得更加多样、对治疗更加耐受的原因。</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "发病率与年龄",
  },
];

export const PLATES = {
  cycle: { text: "一个培养的人类细胞的一个周期,画成 24 小时的时钟,指针每秒走 1 小时。", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "每个细胞的 DNA:G1 期为 2C,S 期中加倍,到分裂前为 4C。", facts: s => [["当前的 DNA", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["有丝分裂指数", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "G1/S 周期蛋白在 G1 末期上升,使细胞下定决心分裂;它在 S 期早期就消失了。", facts: s => [["当前能级", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "S 周期蛋白在 S 期开始时上升,并保持到 G2 期;它启动复制,并防止复制被重复。", facts: s => [["当前能级", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "M 周期蛋白在 S 期和 G2 期中不断积累,触发有丝分裂,并在后期被 APC/C 降解。", facts: s => [["当前能级", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "周期中的小时数,指针扫过。", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "细胞在后期被拉长,并被肌动蛋白和肌球蛋白 II 组成的收缩环缢成两个。", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "两个纺锤体极,每一极由一个中心体组织。", facts: () => [['centrosomes', "2 个,在 S 期复制"]] },
  chromosomes: { text: "成对的姐妹染色单体(红色和蓝色)由黏连蛋白固定,排列整齐,然后被拉开。", facts: s => [['stage', M.mitStep(s.c)], ["显示的对数", `${M.MIT.pairs}`]] },
  fibers: { text: "来自相反两极的微管附着在两条姐妹染色单体的动粒上:张力表明附着正确。", facts: () => [["附着于", 'kinetochores']] },
  checkpoint: { text: "黑点表示一个未附着的动粒:它产生 Mad2 信号,阻止 APC/C。", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "细胞收缩、起泡,裂解成凋亡小体,膜始终保持完整。", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "线粒体:在内源性途径中,Bax 和 Bak 在外膜上形成孔道。", facts: () => [["被谁阻断", 'Bcl-2']] },
  cytc: { text: "细胞色素 c(蓝色)通常在复合物 III 和 IV 之间传递电子;进入细胞质后,它触发死亡。", facts: () => [['builds', "与 Apaf1 形成的凋亡体"], ['activates', 'caspase-9']] },
  macrophage: { text: "巨噬细胞识别碎片上的磷脂酰丝氨酸并把它们吞入。", facts: () => [['signal', "磷脂酰丝氨酸暴露在外"]] },
  sixHits: { text: "如果需要六次突变,发生率按年龄的五次方上升:在双对数坐标上斜率为 5。", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["发生率与 50 岁时之比", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "如果只还需要一次突变(另一次是遗传的),发生率上升得平缓得多:两次突变时斜率为 1。", facts: () => [['example', "遗传性视网膜母细胞瘤"]] },
  hitCell: { text: "一个细胞系随着岁月流逝积累驱动突变。", facts: s => [["目前的突变次数", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
