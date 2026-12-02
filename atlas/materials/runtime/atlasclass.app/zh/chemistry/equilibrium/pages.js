// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "第 7 章", title: "平衡位置", sub: "正反应与逆反应达到平衡",
    body: `
      <p class="lede">许多反应并不会进行到底。它们同时向两个方向进行,最终在两个方向速率相等处稳定下来:这就是<b>化学平衡</b>。</p>
      <p>方框中有 ${AB.N} 个分子,起初都是 A(蓝色)。A 变成 B(红色),B 又变回 A:A ⇌ B。一开始只能发生正反应。随着 B 增多,逆反应加快,直到 A 变成 B 的次数与 B 变成 A 的次数恰好相等。</p>
      <p>此后数量几乎不再变化,约为 ${AB.N * AE} 个 A 对 ${AB.N * BE} 个 B,但单个分子仍在不断转变。从外面看不出任何差别,但反应并没有停止。</p>
      <p>本章先描述平衡,再用 <i>Q</i> 和 <i>K</i> 来衡量它,计算平衡时各物质的量,预测平衡如何响应外界干扰,并把同样的思路用于盐在水中的溶解。</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "密闭容器中的 A ⇌ B",
  },
  {
    kicker: '7.1', title: "平衡是动态的", sub: "速率相等,各物质的量不变",
    body: `
      <p class="lede">当一个可逆过程的正反应速率与逆反应速率相等时,就达到了<b>平衡</b>。此时各物质的量保持不变,但两个过程仍在进行。</p>
      <p>密封瓶中的水会蒸发和凝结;饱和溶液中的盐会溶解和析出;液体上方的气体会溶入和逸出。只有在封闭体系(物质无法离开)中,才会达到稳定状态。</p>
      <p>在图中,A ⇌ B 的正反应速率为 <i>k</i><sub>f</sub>[A],逆反应速率为 <i>k</i><sub>r</sub>[B],其中</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>在 <i>t</i> = 0 时,[A] = ${AB.total.toFixed(2)} M,[B] = 0:正反应速率为 ${f(M.rateF(AB.total), 3)} M/s,逆反应速率为 0。随着 A 被消耗,正反应速率下降;随着 B 增多,逆反应速率上升。两者在 ${f(M.RATE_EQ, 3)} M/s 处相等,此时 [A] = ${f(AE)} M,[B] = ${f(BE)} M。</p>
      <p>相等的是<i>速率</i>,而不是<i>浓度</i>:这里 B 是 A 的三倍。平衡时每种反应物和生成物都存在,可观测的性质(颜色、压强、固体质量)不再变化。</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "速率相遇,浓度持平",
  },
  {
    kicker: '7.2', title: "反应朝哪个方向进行", sub: "速率较大的方向占优,直到两个速率相等",
    body: `
      <p class="lede">如果正反应速率大于逆反应速率,总体上反应物转化为生成物。如果逆反应速率更大,生成物转化为反应物。如果两者相等,就没有净变化:体系处于平衡。</p>
      <p>图中从相反的两侧出发,把同一个反应运行了两次:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>正反应速率</th><th>逆反应速率</th><th>净变化</th></tr>
        <tr><td>第 1 次</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>第 2 次</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>速率的单位为 M/s。第 1 次生成 B,第 2 次生成 A,两次最终都达到 [A] = ${f(AE)} M 和 [B] = ${f(BE)} M。只要原子种类相同、体积相同、温度相同,从哪个方向出发都会到达同一个平衡。</p>
      <p>在浓度–时间图上,平衡就是所有曲线都变平的地方。曲线不一定相交:交点只表示两种浓度恰好相等的那一刻。</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "两次反应,同一平衡",
  },
  {
    kicker: '7.3', title: "反应商与 K", sub: "混合物现在在哪里,又将走向哪里",
    body: `
      <p class="lede">对于反应 <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D,<b>反应商</b>等于生成物浓度除以反应物浓度,每项都取其系数次幂:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> 在任何时刻都可以算出。平衡时它取一个固定的值,即<b>平衡常数</b> <i>K</i>,它只取决于反应和温度。对于气体,用分压得到 <i>Q</i><sub>p</sub> 和 <i>K</i><sub>p</sub>。</p>
      <p><b>纯固体和纯液体不写入表达式</b>,作溶剂的水也不写入,因为它们的浓度不变。对于 CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g),<i>K</i><sub>c</sub> = [CO<sub>2</sub>],<i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>。</p>
      <p>比较 <i>Q</i> 与 <i>K</i>,可以判断混合物的反应方向:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>生成物太少:净正向进行</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>生成物太多:净逆向进行</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>处于平衡:没有净变化</td></tr>
      </table>
      <p>在图中(对数坐标),第 1 次从 <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} 开始并上升;第 2 次从 ${f(M.Qab(S2), 0)} 开始并下降。两者都停在 <i>K</i> = [B]/[A] = ${M.K_AB}。<i>K</i> 的值不写单位。</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q 趋向 K",
  },
  {
    kicker: '7.4', title: "计算 K", sub: "由平衡时测得的物质的量得出",
    body: `
      <p class="lede">在系统达到平衡后,测出每种浓度(或分压),代入表达式,结果就是 <i>K</i>。</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g),430 °C,三组起始条件不同的实验(M):</p>
      <table class="data">
        <tr><th></th><th>起始 [${H2}]、[${I2}]、[HI]</th><th>平衡 [${H2}]、[${I2}]、[HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>对于实验 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>无论起始量是多少,甚至只从 HI 开始,每组实验在数据精度范围内都给出相同的 <i>K</i>。图中的柱会稳定到这些值。</p>
      <p><b>由压强求 K。</b>平衡时,装有 ${N2O4} 和 ${NO2} 的烧瓶中 <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm,<i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm,所以 <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}。</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "三种起始状态,同一个 K",
  },
  {
    kicker: '7.5', title: "K 的大小", sub: "哪一侧更有利",
    body: `
      <p class="lede"><i>K</i> 大,说明平衡时偏向生成物;<i>K</i> 小,说明偏向反应物。</p>
      <p>对于 A ⇌ B,<i>K</i> = [B]/[A] 就是平衡时分子数目之比。每个方框中有 ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>分子不断互换身份,一个 A 变成一个 B,所以这个比值保持不变。实际的 <i>K</i> 值跨度要大得多:</p>
      <table class="data">
        <tr><th>反应,25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>当 <i>K</i> ≫ 1 时,反应基本进行到底;当 <i>K</i> ≪ 1 时,几乎不生成产物。</p>
      <p><i>K</i> 不能说明反应的快慢。氢气和氧气混合后可以放上多年;<i>K</i> 只告诉你它们最终会到达哪里。</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9、1 和 1/9",
  },
  {
    kicker: '7.6', title: "平衡的组合", sub: "反写、相乘、相加",
    body: `
      <p class="lede">当反应被颠倒、放大或相加时,平衡常数按三条规则变化:</p>
      <table class="data">
        <tr><th>对方程式的改变</th><th>新的 <i>K</i></th></tr>
        <tr><td>颠倒方程式</td><td>1/<i>K</i></td></tr>
        <tr><td>所有系数乘以 <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>两个方程式相加</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>每一条都可由表达式得出。颠倒方程式,分式上下颠倒。系数加倍,每一项都平方。相加时两个分式合在一起,共有的物质约去。</p>
      <p><b>例。</b>(1) A ⇌ B,<i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)};(2) B ⇌ C,<i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}。</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>在图中的对数坐标上,反应相加就是箭头相加,颠倒就是箭头翻转,系数加倍就是叠上一份相同的箭头。</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K 的对数坐标",
  },
  {
    kicker: '7.7', title: "平衡浓度", sub: "ICE 表",
    body: `
      <p class="lede">已知 <i>K</i> 和起始量,用 <b>ICE 表</b>(起始、变化、平衡)就能求出平衡时的各物质的量。</p>
      <p>7.4 的实验 1 以各 ${HX[0][0].toFixed(3)} M 的 ${H2} 和 ${I2} 开始。设有 <i>x</i> M 的 ${H2} 发生反应;各物质的变化量由化学计量数决定:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>所以 [${H2}] = [${I2}] = ${p3(eh)} M,[HI] = ${p3(ec)} M,与 7.4 中测得的值一致。</p>
      <p><b><i>K</i> 很小时。</b>${N2O4}(g) ⇌ 2${NO2}(g),<i>K</i><sub>c</sub> = ${sci(M.SMALL.K)},起始为 ${M.SMALL.n0.toFixed(2)} M ${N2O4}:4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>。反应的量很少,所以取 ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}:<i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}。这只占 ${M.SMALL.n0.toFixed(2)} 的 ${f(M.SMALL.pct, 1)}%,小到可以放心近似(精确解为 ${f(M.SMALL.xExact, 4)})。</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "起始、变化、平衡",
  },
  {
    kicker: '7.8', title: "平衡的微观图像", sub: "数粒子",
    body: `
      <p class="lede">封闭容器的粒子示意图可以像数据一样读:数出每种粒子的个数,再计算 <i>Q</i>。</p>
      <p>对于 A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g),<i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>])。每个浓度都是粒子数除以体积。方程式两边的分子数相同,体积会约去,所以可以直接代入粒子数:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "另一种混合物"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>中间的容器处于平衡:${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>。每个容器都含有相同的 ${2 * M.PART.boxes[0][0]} 个 A 原子和 ${2 * M.PART.boxes[0][1]} 个 B 原子,只是排列不同。</p>
      <p>左边的容器(<i>Q</i> = 0 &lt; <i>K</i>)会生成 AB。右边的容器(<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>)会使 AB 变回 A<sub>2</sub> 和 B<sub>2</sub>,每次减少一对 AB,直到与中间的容器相同。</p>
      <p>处于平衡的示意图中,既有反应物粒子,也有生成物粒子;二者各有多少,反映了 <i>K</i> 的大小。</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB,粒子计数",
  },
  {
    kicker: '7.9', title: "勒夏特列原理", sub: "平衡会产生反向调节",
    body: `
      <p class="lede"><b>勒夏特列原理</b>:如果对处于平衡的体系施加扰动,体系会向部分抵消该扰动的方向移动。</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) 的 Δ<i>H</i>° = +57.2 kJ/mol:正反应是吸热反应。${NO2} 是棕色的,${N2O4} 是无色的,所以每次移动都表现为颜色变化。图中施加了三种扰动(M):</p>
      <table class="data">
        <tr><th>扰动</th><th>移动方向</th><th>新的 [${N2O4}]、[${NO2}]</th></tr>
        <tr><td>加入 ${NO2}</td><td>向 ${N2O4} 方向</td><td>${f(NS.s1[0], 3)}、${f(NS.s1[1], 3)}</td></tr>
        <tr><td>体积减半</td><td>向气体分子数较少的方向:${N2O4}</td><td>${f(NS.s2[0], 3)}、${f(NS.s2[1], 3)}</td></tr>
        <tr><td>升高温度</td><td>向吸热方向:${NO2}</td><td>${f(NS.s3[0], 3)}、${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>加入的 ${NO2} 只被部分消耗:[${NO2}] 最终稳定在高于起始的值。体积减半使两个浓度都加倍,随后的移动会消除一部分多出来的拥挤。</p>
      <p>其他扰动:</p>
      <table class="data">
        <tr><td>移走生成物,或加入反应物</td><td>向生成物方向移动</td></tr>
        <tr><td>降低温度</td><td>向放热方向移动</td></tr>
        <tr><td>加入催化剂</td><td>不移动;更快达到平衡</td></tr>
        <tr><td>恒容下加入惰性气体</td><td>不移动;各浓度都不变</td></tr>
        <tr><td>两边气体的物质的量相等时改变体积</td><td>不移动</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "三种扰动,三种移动",
  },
  {
    kicker: '7.10', title: "用 Q 理解勒夏特列原理", sub: "扰动改变 Q 或 K,体系随之移动",
    body: `
      <p class="lede">7.9 中的每一次移动都遵循 7.3 的规律:扰动使 <i>Q</i> ≠ <i>K</i>,反应持续进行,直到二者再次相等。</p>
      <p>对于 ${N2O4} ⇌ 2${NO2},<i>Q</i> = [${NO2}]²/[${N2O4}],起始温度下 <i>K</i> = ${M.NO.K1.toFixed(2)}。</p>
      <table class="data">
        <tr><th>扰动</th><th>刚施加后的 <i>Q</i></th><th><i>K</i></th><th>结论</th></tr>
        <tr><td>加入 ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>:逆向</td></tr>
        <tr><td>体积减半</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>:逆向</td></tr>
        <tr><td>加热</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>:正向</td></tr>
      </table>
      <p>体积减半使每个浓度加倍。分子上是平方,分母上不是,所以 <i>Q</i> 加倍:(2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>。</p>
      <p>改变浓度或体积会改变 <i>Q</i>,但不改变 <i>K</i>。只有改变温度才会改变 <i>K</i>。这里加热使 <i>K</i> 增大,因为正反应是吸热反应。对放热反应,加热会使 <i>K</i> 减小。</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q 偏离 K,又回到 K",
  },
  {
    kicker: '7.11', title: "溶解平衡", sub: "溶度积 Ksp",
    body: `
      <p class="lede">在<b>饱和溶液</b>中,固体溶解的速率等于离子在其表面重新结合的速率。这时的平衡常数称为<b>溶度积</b>,<i>K</i><sub>sp</sub>。</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)。固体不写入表达式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>摩尔溶解度</b> <i>s</i> 是每升溶液中溶解的固体的物质的量。每 1 mol AgCl 产生 1 mol ${AG} 和 1 mol ${CL},所以 <i>s</i>² = <i>K</i><sub>sp</sub>,<i>s</i> = ${sci(M.S_AGCL, 3)} M。</p>
      <p><b>离子比不同时。</b>Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq),<i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}。设 [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>,[${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> 的 <i>K</i><sub>sp</sub> 较小,但溶解得更多。只有离子比相同的盐,才能直接按 <i>K</i><sub>sp</sub> 比较溶解度大小;否则要比较 <i>s</i>。</p>
      <p>反过来也可以:由测得的溶解度可求出 <i>K</i><sub>sp</sub>。</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "饱和 AgCl",
  },
  {
    kicker: '7.12', title: "同离子效应", sub: "已有的离子会降低溶解度",
    body: `
      <p class="lede">盐在已含有其某种离子的溶液中溶解度更小。</p>
      <p>把 AgCl 溶于 ${M.KSP.NaCl.toFixed(2)} M 的 NaCl 溶液,而不是水中。NaCl 提供的 ${CL} 使 AgCl(s) ⇌ ${AG} + ${CL} 向固体方向移动,正如勒夏特列原理所预测的。<i>K</i><sub>sp</sub> 不变;溶解度却变了:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> 非常小,所以 ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}。在水中 <i>s</i> = ${sci(M.S_AGCL, 2)} M,因此同离子效应使溶解度降低到约 1/${Math.round(M.COMMON_RATIO / 100) * 100}。</p>
      <p>图中右边的烧杯里挤满了 ${CL} 和 Na<sup>+</sup>,从晶体中离开的 ${AG} 很快又被捕获。</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl 在水中和在 NaCl 溶液中",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["正反应 − 逆反应", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `封闭容器:没有物质进出,所以 ${AB.N} 分子只能相互转化。封闭体系才能让可逆反应达到平衡。`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "A 分子,即反应物。每个分子随机变成 B,概率与 kf 成正比;A 越多,B 生成得越快。", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["正反应速率 kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "B 分子,即生成物。每个分子以与 kr 成正比的概率变回 A。刚发生转变的分子会暂时变大。", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["逆反应速率 kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] 下降,[B] 上升,直到二者都稳定在虚线处。平衡时它们保持不变,但并不相等。", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["平衡时", `${f(AE)} M,${f(BE)} M`]]; } },
  rates: { text: "正反应速率 kf[A] 随 A 被消耗而下降;逆反应速率 kr[B] 随 B 的积累而上升。二者相等时,不再有净变化:达到平衡。", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["平衡时", `各 ${f(M.RATE_EQ, 3)} M/s`]]; } },
  run1: { text: "运行 1 以大量 A 开始。正反应速率较大,所以生成 B,直到两个速率相等。", facts: s => dirQ(s.c, 0) },
  run2: { text: "运行 2 以大量 B 开始。逆反应速率较大,所以生成 A。它最终到达与运行 1 相同的状态。", facts: s => dirQ(s.c, 1) },
  kline: { text: `K,即平衡时 Q 的值:在此温度下,这个反应的 K 为 ${M.K_AB}。线下方 Q < K,反应正向进行;线上方则逆向进行。`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["平衡时的 [B]/[A]", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "实验 1:H₂ 和 I₂ 的量相等,没有 HI。HI 不断生成,直到 Q 达到 K。", facts: hiF(0) },
  exp2: { text: "实验 2:H₂ 是 I₂ 的两倍。I₂ 几乎被用完,但得到的 K 相同。", facts: hiF(1) },
  exp3: { text: "实验 3:只有 HI。Q 起始为无穷大,反应逆向进行,最终得到相同的 K。", facts: hiF(2) },
  ice: { text: "实验 1 随时间的变化。H₂ 和 I₂ 同步下降(起始量相等,化学计量数相等);HI 的上升速度是它们的两倍。", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "ICE 表的 C 行:按化学计量数 1 : 1 : 2,H₂ 和 I₂ 各减少 x,HI 增加 2x。", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["平衡时的 [H₂]", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9:平衡时 B 是 A 的九倍。有利于生成物。", facts: magF(0) },
  oneK: { text: "K = 1:平衡时 A 和 B 的量相等。", facts: magF(1) },
  smallK: { text: "K = 1/9:A 是 B 的九倍。有利于反应物,但总会有一些生成物。", facts: magF(2) },
  step1: { text: "反应 (1),A ⇌ B。它的箭头是 log K₁:反应反向则符号翻转,反应加倍则数值加倍。", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "反应 (2),B ⇌ C,或反应 (1) 的第二份。接在反应 (1) 之后相加。", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "总反应。在对数坐标上,它的 K 等于上面各箭头之和:反应相加,K 相乘。", facts: s => [['now', ["A ⇌ C:K₁K₂", "B ⇌ A:1/K₁", "2A ⇌ 2B:K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "只有 A₂ 和 B₂:Q = 0,小于 K,所以会生成 AB。", facts: partF(0) },
  equil: { text: "平衡时:各物质的数目使 Q = K。分子仍在反应,但 AB 生成的速率等于它分解的速率。", facts: partF(1) },
  other: { text: "原子相同,但 AB 比平衡时更多:Q > K,所以 AB 会分解为 A₂ 和 B₂。", facts: partF(2) },
  n2o4: { text: "N₂O₄,无色。加入 NO₂ 或体积减半时它增多;加热时它减少。", facts: noF },
  no2: { text: "NO₂,棕色。每个 N₂O₄ 生成两个 NO₂,同时吸热。每种改变都会使它变化,而体系会部分抵消这种改变。", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]。加入 NO₂ 或体积减半会使 Q 大于 K;反应随后逆向进行,直到 Q = K。", facts: noF },
  kno: { text: "浓度和体积改变时,K 保持不变。加热使 K 增大,因为正反应是吸热反应;这时 Q 小于 K,会生成更多 NO₂。", facts: () => [["加热前的 K", f(M.NO.K1)], ["加热后的 K", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "纯水中的饱和 AgCl:固体沉在底部,离子在溶液中,溶解与沉淀的速率相同。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["摩尔溶解度", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "固体 AgCl,离子晶格。它的“浓度”不变,所以不写入 Ksp;只要有固体存在,量多少都可以。", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "溶液中的 Ag⁺(蓝)和 Cl⁻(红)。离子离开晶体,另一些离子落回晶体;在饱和溶液中,两种速率相等。", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "0.10 M NaCl 中的饱和 AgCl。Ksp 相同,但溶解的 AgCl 少得多。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "NaCl 溶液中的固体 AgCl。离开的离子更少,因为任何离开的 Ag⁺ 很快就会遇到 Cl⁻。", facts: () => [["此处的溶解度", `${sciP(M.S_COMMON)} M`], ["在水中", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "为数不多的 Ag⁺ 离子。NaCl 使 [Cl⁻] 固定在约 0.10 M,所以 [Ag⁺] 必为 Ksp/0.10。", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "溶解的 NaCl 产生的 Na⁺(灰)和 Cl⁻。Cl⁻ 是同离子;Na⁺ 不参与。", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["溶解度下降", `约 ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
