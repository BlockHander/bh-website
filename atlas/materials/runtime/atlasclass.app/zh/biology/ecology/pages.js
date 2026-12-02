// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "第8章", title: "生态学", sub: "群落中的能量与种群",
    body: `
      <p class="lede">生态学研究生物之间、生物与周围环境之间如何相互作用,以及能量和物质如何在它们之间流动。</p>
      <p>图中的金字塔是一个生态系统模型。生产者每年每平方米捕获 ${k(E(0))} kcal 的能量。其中只有约十分之一传到以它们为食的食草动物,食草动物的十分之一再传到食肉动物,依此类推。其余的能量以热的形式离开每个营养级(红色)。</p>
      <p>本章沿着生命的组织层次逐级向上。<b>个体</b>对环境作出反应,并平衡自身的能量收支。<b>种群</b>是一个区域内同一物种的所有个体,会不断增长,直到资源不足。<b>群落</b>是一个区域内所有的种群,其结构取决于物种之间如何捕食、竞争和互助。<b>生态系统</b>还包括非生物部分:水、土壤、空气和光。</p>
      <p>最后几页探讨:是什么使生态系统保持稳定,以及受到干扰时会发生什么。</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "生态系统中的能量",
  },
  {
    kicker: '8.1', title: "对环境的反应", sub: "对信号作出反应的行为与生理变化",
    body: `
      <p class="lede">生物能感知环境的变化,并通过行为或生理上的反应作出应答,这些反应往往有利于它们生存和繁殖。</p>
      <p>植物也会作出反应。在<b>向光性</b>中,茎向光生长;在<b>光周期现象</b>中,当夜长达到某一长度时植物开花。在动物中,<b>趋性</b>是指朝向或远离刺激的定向运动,比如飞蛾飞向灯光。<b>动性</b>只改变无定向运动的速度或转向频率。夜间活动(<b>夜行性</b>)或白天活动(<b>昼行性</b>),以及“战或逃”反应,也都是反应。</p>
      <p><b>图示。</b>在选择箱中,潮虫在干燥的纸上爬得快,路线也较直;在潮湿的纸上爬得慢,并且常常转向。它们没有一只是朝着湿处去的。每只只是在那里停留得更久,在这个模型中约占其时间的 ${pct(M.MOIST_FRACTION)},所以湿的一半就聚集起来了。这就是动性。</p>
      <p><b>检验结果。</b>10 分钟后,全班数出 ${M.COUNT.moist + M.COUNT.dry} 只潮虫中有 ${M.COUNT.moist} 只在湿的一侧。零假设(没有偏好)预测为 ${M.EXPECTED} 和 ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>两个类别的自由度为 1,在 <i>p</i> = 0.05 时的临界值为 ${M.CRIT.df1}。因为 ${F(M.CHI2, 1)} > ${M.CRIT.df1},所以拒绝零假设:潮虫不是随机分布的。</p>
      <p><b>通讯。</b>动物通过视觉、听觉、触觉、电信号和化学信号交流信息(<b>信息素</b>就是一种化学信号)。蜜蜂的摇摆舞告诉同伴食物在哪里;警报叫声则警告有捕食者。信号会改变接收者的行为。</p>
      <p><b>行为与适合度。</b>自然选择偏爱那些能提高生存和繁殖成功率的先天行为和习得行为。合作行为,例如狐獴轮流放哨,有助于种群的生存。</p>
    `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "选择箱中的等足类动物",
  },
  {
    kicker: '8.2', title: "能量收支", sub: "恒温动物、变温动物与体型",
    body: `
      <p class="lede">每个生物都需要能量来维持细胞的有序结构、生长和繁殖。长期来看,摄入的能量必须能抵得上消耗的能量。</p>
      <p><b>恒温动物</b>(鸟类和哺乳动物)靠自身代谢产生的热量维持稳定的体温。<b>变温动物</b>(大多数鱼类、两栖类、爬行类和无脊椎动物)缺乏高效的内部产热方式,要从周围环境获取热量,就像蜥蜴在岩石上晒太阳那样。体重相同时,变温动物所需的食物少得多,但天冷时行动迟缓。</p>
      <p><b>体型大小。</b>单位体重的代谢率随体重增加而下降:小动物每克身体拥有更多的表面积,散热更快,必须更快地消耗燃料来补充。这条曲线是对哺乳动物的经验拟合,全身为 ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> 瓦,因此每千克为 ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> 瓦:</p>
      <table class="data">
        <tr><th>动物</th><th>质量</th><th>全身</th><th>每千克</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>大象总共消耗的能量远多于老鼠,但每千克老鼠消耗的能量是每千克大象的 ${Math.round(M.perKg(0.02) / M.perKg(4000))} 倍。图中的红色箭头表示每千克身体散发的热量。</p>
      <p><b>净增加或净损失。</b>摄入的能量多于消耗的生物会把多余的能量储存起来,如脂肪或淀粉,并且生长。摄入较少的生物会消耗储存物而失去质量;若持续下去,就会死亡。繁殖耗费很大,所以许多生物只在能量充足的特定季节繁殖。</p>`,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "每千克的代谢率",
  },
  {
    kicker: '8.2', title: "能量在营养级间流动", sub: "约十分之一被传递,其余以热的形式损失",
    body: `
      <p class="lede">能量在大多数生态系统中以阳光的形式进入,以食物的形式在生物之间传递,最后以热的形式离开。它单向流动,不循环。</p>
      <p><b>自养生物</b>(生产者)从自然界获取能量:光合生物利用光,<b>化能合成</b>的细菌和古菌(例如深海热泉中的)利用无机化学物质。<b>异养生物</b>(消费者)通过吃其他生物获得能量。<b>分解者</b>如真菌和细菌,分解死亡的物质和废物。</p>
      <p>每一个取食环节是一个<b>营养级</b>。<b>食物链</b>沿着一条取食路径;<b>食物网</b>则显示所有路径。</p>
      <table class="data">
        <tr><th>营养级</th><th>储存的能量 (kcal/m²/yr)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>一个营养级的能量中,只有约 ${pct(M.EFF)} 变成下一级的生物量。其余的在细胞呼吸中被利用并以热的形式损失,或未被捕食,或未被消化而交给分解者。图中立方体的体积按比例绘制:每个是下面一个的十分之一。最高营养级得到生产者所储存能量的 ${E(3) / E(0) * 100}%,所以食物链很少超过四五个营养级。</p>
      <p><b>初级生产力</b>是生产者储存能量的速率。<b>总</b>初级生产力是光合作用捕获的全部能量;<b>净</b>初级生产力是扣除生产者自身呼吸之后剩下的部分,NPP = GPP − R,也是消费者能够吃到的部分。</p>
      <p><b>例题。</b>两瓶池水开始时溶解的 O<sub>2</sub> 均为 ${F(B.initial, 1)} mg/L。一天后,放在光照下的一瓶读数为 ${F(B.light, 1)} mg/L,放在黑暗中的一瓶读数为 ${F(B.dark, 1)} mg/L。在黑暗中只有呼吸:R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}。在光照下,净生产力为 ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}。所以 GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L 每天。</p>`,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "能量金字塔",
  },
  {
    kicker: '8.2', title: "物质循环", sub: "碳、氮、磷和水",
    body: `
      <p class="lede">能量流过生态系统并逐渐损失,但原子会留下来。碳、氮、磷和水在生物与非生物库之间反复循环:这就是<b>生物地球化学循环</b>。</p>
      <p><b>碳</b>存在于每一种糖类、脂质、蛋白质和核酸中。光合作用把空气中的 CO<sub>2</sub> 转变成糖(图中的黑色);消费者通过进食获得碳。生产者、消费者和分解者的细胞呼吸又把碳以 CO<sub>2</sub> 的形式释放出来。海洋溶解 CO<sub>2</sub> 并将其释放(蓝色)。燃烧化石燃料在几十年内就释放出埋藏了数百万年的碳(红色),因此大气中的 CO<sub>2</sub> 不断上升。</p>
      <p><b>氮</b>存在于蛋白质和核酸中。空气中 78% 是 N<sub>2</sub>,大多数生物无法直接利用。细菌的<b>固氮作用</b>(有些细菌生活在豆科植物的根瘤中)把 N<sub>2</sub> 转变成氨(NH<sub>3</sub>,在土壤中以 NH<sub>4</sub><sup>+</sup> 形式存在)。其他细菌的<b>硝化作用</b>把铵转变成硝酸盐(NO<sub>3</sub><sup>−</sup>)。植物吸收铵和硝酸盐;分解者从死亡的物质中释放出铵(<b>氨化作用</b>);细菌的<b>反硝化作用</b>把 N<sub>2</sub> 送回空气中。</p>
      <p><b>磷</b>存在于核酸、ATP 和磷脂中。它没有重要的气相:以岩石风化产生的磷酸盐形式进入生态系统,经过食物网,最后沉降到沉积物中,再变成岩石。这个过程很慢,所以磷常常限制生物的生长。</p>
      <p><b>水</b>从海洋和湖泊蒸发,从叶片蒸腾,凝结后以降水的形式落下,再以径流和地下水的形式回归。</p>
      <table class="data">
        <tr><th>循环</th><th>主要库</th><th>进入生物的途径</th></tr>
        <tr><td>碳</td><td>大气 CO<sub>2</sub>、海洋、岩石</td><td>光合作用</td></tr>
        <tr><td>氮</td><td>大气 N<sub>2</sub></td><td>固定,然后吸收</td></tr>
        <tr><td>磷</td><td>岩石和沉积物</td><td>吸收磷酸盐</td></tr>
        <tr><td>水</td><td>海洋</td><td>根的吸收</td></tr>
      </table>`,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "碳循环",
  },
  {
    kicker: '8.3', title: "种群增长", sub: "资源不受限,指数增长",
    body: `
      <p class="lede">种群是生活在同一区域的同一物种的所有个体。它因出生而增长,因死亡而减少(迁移在此不予考虑)。</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>其中 <i>N</i> 是种群大小,<i>B</i> 和 <i>D</i> 是单位时间内的出生数和死亡数。在食物和空间不受限制、也没有疾病的情况下,每个个体都以该物种的最高速率繁殖,这个速率称为<b>最大每员增长率</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>增长率与种群大小成正比,个体越多,新增得越快:这就是<b>指数增长</b>,曲线呈 J 形。图中红线是曲线的斜率 <i>dN</i>/<i>dt</i>,它随 <i>N</i> 增大而变陡。</p>
      <p><b>图示。</b>${X.N0} 个个体,<i>r</i><sub>max</sub> = ${X.r}(每年)。经过 ${X.tMax} 年后有 ${k(Math.round(M.expN(X.tMax)))}。右侧每个点代表十个个体。</p>
      <p><b>例题。</b>当这个种群达到 ${M.EXPO_EX.N} 时:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>资源充足时会出现指数增长:新鲜肉汤中的细菌、刚进入空栖息地的物种、数量骤减后恢复的种群。但它never不会持续下去。</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "指数增长",
  },
  {
    kicker: '8.4', title: "密度限制增长", sub: "逻辑斯谛模型与环境容纳量",
    body: `
      <p class="lede">种群增长时,每个个体得到的食物、空间和庇护所都会减少。增长变慢,最终停在<b>环境容纳量</b> <i>K</i>,即栖息地所能维持的最大种群数量。</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>因子 (<i>K</i> − <i>N</i>)/<i>K</i> 是尚未被占用的容量比例。<i>N</i> 接近 0 时,它接近 1,增长近似指数增长;<i>N</i> = <i>K</i> 时它为 0;超过 <i>K</i> 时它为负,种群缩小。曲线呈 S 形:<b>逻辑斯谛增长</b>。</p>
      <p><b>图中所示。</b>起点与 8.3 相同,${L.N0} 个个体,<i>r</i><sub>max</sub> = ${L.r},现在 <i>K</i> = ${L.K}。灰色曲线是相同 <i>r</i><sub>max</sub> 下的指数增长。</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th>每年 <i>dN</i>/<i>dt</i></th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>在 <i>N</i> = <i>K</i>/2 = ${L.K / 2} 时增长最快:${L.r} × ${L.K / 2} × ½ = 每年 ${M.MAX_RATE}。</p>
      <p><b>密度制约因素</b>随种群变密而增强:对食物和筑巢地的竞争、捕食、在宿主之间传播的疾病和寄生虫,以及废物的积累。它们使种群保持在 <i>K</i> 附近。<b>非密度制约因素</b>的影响与密度无关:寒潮、干旱、火灾、洪水。</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "逻辑斯谛增长",
  },
  {
    kicker: '8.5', title: "群落生态学", sub: "物种之间如何相互影响",
    body: `
      <p class="lede">群落是生活在同一区域的所有种群。它的结构包括所含的物种、每个物种的数量,以及它们之间的相互作用。</p>
      <table class="data">
        <tr><th>相互作用</th><th>物种 1</th><th>物种 2</th><th>例子</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ 受益,− 受害,0 不受影响。)<b>互利共生</b>中双方都受益;<b>偏利共生</b>中一方受益,另一方不受影响。捕食、植食和寄生都是一个物种以另一个物种为代价获取养分。</p>
      <p><b>竞争。</b>需要完全相同的有限资源的两个物种无法长期共存:一方会排除另一方(<b>竞争排斥</b>)。生态位重叠的物种常常划分资源,在不同高度或不同时间觅食,从而得以共存(<b>资源分割</b>)。</p>
      <p><b>捕食者与猎物。</b>猎物充足时,捕食者食物丰富,数量上升。更多的捕食者吃掉更多的猎物,猎物数量下降。食物不足时,捕食者数量下降,猎物随之恢复。图中猎物(黑色)在第 ${M.PP.period / 4} 年达到峰值;捕食者(红色)晚 ${M.PP.period / 4} 年达到峰值,落后 ${M.PP.period} 年周期的四分之一。</p>
      <p>相互作用对群落的塑造超过任何单一物种:捕食者可以抑制占优势的竞争者,从而让更多物种得以延续。</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "捕食者与猎物的周期",
  },
  {
    kicker: '8.6', title: "生物多样性", sub: "为什么物种越多,生态系统越稳固",
    body: `
      <p class="lede">生物多样性越高的生态系统通常恢复力越强:与简单的生态系统相比,它们更能抵御并从疾病、干旱或其他变化中恢复。</p>
      <p><b>衡量多样性。</b>多样性取决于物种的数量,以及个体在各物种之间分布的均匀程度。<b>辛普森多样性指数</b>同时考虑了这两点:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>其中 <i>n</i> 是某一物种的个体数,<i>N</i> 是所有物种的个体总数。它的取值从 0(只有一个物种)趋向 1(多个物种,数量均匀)。</p>
      <p><b>图示。</b>两块样地,每块都有同样 4 个物种的 20 株植物。</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>一场枯萎病杀死了红色物种。样地 A 保留了 ${pct(M.standing(Q.even, 1))} 的植株;样地 B 被那一个物种占优势,只保留了 ${pct(M.standing(Q.uneven, 1))}。同一种群内的遗传多样性也是如此:遗传上完全相同的农作物田,可能被一种疾病全部毁掉。</p>
      <p><b>关键种。</b>有些物种的影响远大于它们的数量。海獭捕食海胆,海胆啃食海带;海獭被猎杀殆尽的地方,海胆大量繁殖,啃光了海带林,生活在海带中的许多物种也随之消失。<b>关键种</b>一旦被移除,生态系统往往会崩溃。</p>
      <p>位于每个食物网底部的生产者,以及水、养分和温度等非生物因素,也决定了一个生态系统能容纳多少多样性。</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "多样性与枯萎病",
  },
  {
    kicker: '8.7', title: "生态系统的干扰", sub: "入侵物种、人类活动与自然事件",
    body: `
      <p class="lede">经过漫长时间形成的生态系统,在新物种到来或条件改变时,可能迅速发生变化。</p>
      <p><b>入侵物种。</b>被带到新地方的物种,可能找到了资源,却没有在原产地制约它的捕食者、寄生物或竞争者。它呈指数增长,占据一个生态位。斑马贻贝原产于黑海和里海地区,在 1980 年代随船舶压舱水进入五大湖。它们滤食水中的浮游植物,使留给浮游动物和本地贻贝的食物减少,还附着在本地贻贝的壳上,使其窒息。</p>
      <p><b>图中</b>展示了一个湖泊食物网模型:随着红色入侵者增多,浮游植物减少,本地贻贝几乎消失,损失沿食物网向上传到鱼类。</p>
      <p><b>人类活动</b>改变环境的速度快于许多种群的适应速度:栖息地被破坏或碎片化、过度捕捞、污染和气候变化。</p>
      <p><b>富营养化。</b>肥料和污水向湖泊和海岸带来氮和磷。藻类大量繁殖,随后死亡;分解者分解它们时耗尽溶解氧;鱼和其他动物窒息。结果形成缺氧的“死亡区”。</p>
      <p><b>生物放大。</b>DDT 或甲基汞这类难降解的毒素储存在脂肪中,而不会被排出。每个消费者吃下许多猎物,并保留其中的毒素,因此毒素浓度在每个营养级上升,在顶级捕食者体内最高。DDT 使鹰和鹈鹕的蛋壳变薄。</p>
      <p><b>自然事件</b>同样造成干扰:火山喷发、厄尔尼诺、洪水和火灾,以及在地质时间尺度上,大陆漂移和引发大灭绝的小行星撞击。每次之后,幸存的谱系都会分化,填补空出的生态位。</p>
`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "食物网中的入侵者",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "选择箱:托盘一侧放湿润的滤纸,另一侧放干燥的滤纸。小虫可以自由穿行。", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "湿润的一半。鼠妇(等足类)用鳃呼吸,鳃必须保持湿润,所以湿润的地方有助于它们生存。", facts: s => [["此处现有的虫子", `${M.onMoist(s.c)}`]] },
  bugs: { text: "每只小虫随机行走。在湿润的纸上,它走得更慢、转弯更多;在干燥的纸上,它走得更快。它在湿润处停留,大部分时间都待在那里:这是动性,不是趋性。", facts: s => [["湿润一侧", `${M.onMoist(s.c)}`], ["干燥一侧", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["每只虫在湿润一侧停留的时间", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "哺乳动物每千克的基础代谢率与体重(对数坐标)的关系。小型哺乳动物每千克消耗燃料的速度快得多。", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["每千克", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "身体随质量增大,总产热量也增大,但增长得比质量慢。", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["整个身体", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "每千克散失的热量。小型身体每千克的表面积更大,所以散热更快,必须更快地产热。", facts: s => [["每千克", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `它们获得下一营养级所储存能量的约 ${pct(M.EFF)}。` : "它们捕获光能,并把能量储存在有机分子中。"}`, facts: () => [["储存的能量", `${k(E(i))} kcal/m²/yr`], ["占生产者的比例", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "阳光。生产者只捕获到达它们的光中的一小部分;被捕获的这一部分是能量金字塔的底层。", facts: () => [] },
  heat: { text: "每一营养级约 90% 的能量没有传到下一级:它们用于呼吸并以热的形式散失,或者留在未被吃掉或未被消化的物质中,供分解者利用。", facts: () => [["每一级损失", pct(1 - M.EFF)]] },
  passed: { text: "每一营养级约 10% 的能量转化为上一级的生物量。", facts: () => [["每一级传递", pct(M.EFF)]] },
  atm: { text: "空气中的二氧化碳。光合作用把它移除;呼吸作用和燃烧把它归还。", facts: () => [] },
  soil: { text: "枯叶、木材、尸体和排泄物。分解者通过呼吸作用把其中的碳以 CO₂ 的形式送回空气。", facts: () => [] },
  ocean: { text: "海洋从空气中溶解 CO₂,也释放 CO₂;它储存的碳远多于大气。", facts: () => [] },
  fossil: { text: "煤、石油和天然气:埋藏了数百万年的生物遗体。燃烧它们向空气中释放 CO₂ 的速度,快于循环将其移除的速度。", facts: () => [] },
  plants: { text: "生产者通过光合作用把 CO₂ 固定为糖,又通过自身的细胞呼吸释放出一部分。", facts: () => [] },
  animals: { text: "消费者从食物中获取碳,通过呼吸以 CO₂ 的形式散失一部分,其余的留在排泄物中,最后留在自己的遗体里。", facts: () => [] },
  photo: { text: "碳进入生物体:通过光合作用从空气中进入,通过取食从生产者传到消费者。", facts: () => [] },
  resp: { text: "生产者、消费者和分解者的细胞呼吸把碳以 CO₂ 的形式送回空气。死亡的有机物把碳带入土壤。", facts: () => [] },
  exchange: { text: "空气中 CO₂ 较多的地方,CO₂ 溶入海水;水中 CO₂ 较多的地方,CO₂ 逸出。", facts: () => [] },
  burn: { text: "化石燃料的燃烧:储存了数百万年的碳,在几十年内回到空气中。", facts: () => [] },
  ecurve: { text: `从 ${X.N0} 个个体开始的指数增长,r_max = 每年 ${X.r}:N = ${X.N0}e^(${X.r}t)。`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "曲线的斜率 dN/dt = r_max N。增长速率与 N 成正比。", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `每年 ${Math.round(X.r * N)}`]]; } },
  epop: { text: "种群本身。每个点代表十个个体。", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "相同 r_max 下的指数增长,用于对比。只有当 N 远小于 K 时,两者才一致。", facts: () => [] },
  lK: { text: `环境容纳量 K = ${L.K}:栖息地所能维持的最大种群数量。`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "逻辑斯谛增长:起初近似指数增长,在 K/2 时最快,最后在 K 处趋于平稳。", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "增长速率 dN/dt = r_max N (K − N)/K:起初很小,在 K/2 时最大,在 K 时为零。", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `每年 ${F(M.logRate(N), 1)}`]]; } },
  lpop: { text: "种群。每个点代表十个个体。", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "被捕食者。捕食者少时它们增多,捕食者多时它们锐减。", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "捕食者。它们的数量跟随被捕食者的变化,晚四分之一个周期。", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `样方 A:四种植物共 ${Q.even.join(', ')} 株。各种数量均匀,辛普森指数就高。`, facts: s => [["辛普森指数", F(M.SDI_EVEN)], ["存活的植物", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `样方 B:${Q.uneven.join(', ')}。同样是四个物种,但有一种占优势,所以指数低。`, facts: s => [["辛普森指数", F(M.SDI_UNEVEN)], ["存活的植物", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `红色物种遭遇了只杀死它的疾病。当它是四个数量均匀的物种之一时损失不大;当它占优势时,样方的大部分都会受损。`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "浮游植物:湖中的生产者。斑马贻贝把它们从水中滤食掉。",
    zoo: "浮游动物取食浮游植物;食物减少,它们的数量也随之减少。",
    native: "本地贻贝也滤食浮游植物。它们的食物被入侵者夺走,斑马贻贝附着在它们的壳上时,还会使它们窒息。",
    zebra: "斑马贻贝:外来引入,没有捕食者、寄生物或竞争者制约,呈指数增长。",
    smallfish: "小鱼捕食浮游动物,所以损失在高一个营养级上波及它们。",
    bigfish: "梭鲈是顶级捕食者,以小鱼为食:损失最后才波及它们,而且影响最小。",
  }[n.key], facts: s => n.key === 'zebra' ? [["丰度(占峰值的比例)", pct(n0(s))]] : [["与入侵前相比的大小", rel(n.key, s)]] }])),
  links: { text: "每条连线从被捕食者指向捕食者,与能量流动的方向一致。", facts: () => [] },
};
