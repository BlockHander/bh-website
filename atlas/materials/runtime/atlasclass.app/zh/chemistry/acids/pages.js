// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "第8章", title: "酸和碱", sub: "质子的给出与接受",
    body: `
      <p class="lede">酸给出一个质子,即 H<sup>+</sup> 离子。碱接受一个质子。本章的每个反应都是这一步。</p>
      <p>在图中,氢氧化钠从滴定管滴入乙酸。每个 OH<sup>−</sup> 从一个 ${HA} 分子上夺走一个质子,图线记录加入碱时 pH 的变化:起初缓慢,酸用完时突然上升,随后又趋于缓慢。</p>
      <p>本章从水开始,水分子之间会传递质子,然后讲 pH 标度。接着是强酸和弱酸、结构如何决定酸的强弱、滴定,以及缓冲溶液:加入酸或碱时能使 pH 保持稳定的混合物。最后讲 pH 如何改变物质的溶解。</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "滴定过程实录",
  },
  {
    kicker: '8.1', title: "水、pH 和 pOH", sub: "水分子之间传递质子",
    body: `
      <p class="lede">在纯水中,偶尔会有一个分子把质子交给另一个分子:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>其平衡常数就是<b>水的离子积常数</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>在纯水中,离子成对出现,所以 [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M。两者相等时溶液呈<b>中性</b>,[${H3O}] 较大时呈<b>酸性</b>,[${OH}] 较大时呈<b>碱性</b>。每一种水溶液都同时含有这两种离子,它们的乘积始终等于 <i>K</i><sub>w</sub>。</p>
      <p>这么小的浓度用对数表示:<b>pH</b> = −log[${H3O}],<b>pOH</b> = −log[${OH}]。对 <i>K</i><sub>w</sub> 取 −log,得到 25 °C 时 pH + pOH = 14.00:图中红色和蓝色的条之和始终为 14。pH 每变化一个单位,[${H3O}] 变化为 10 倍。</p>
      <p><b>例题。</b>[${H3O}] = ${sci(x1)} M:pH = ${f(M.p(x1))},pOH = ${f(14 - M.p(x1))},[${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M。pH 的小数位数与浓度的有效数字位数相同。</p>
      <table class="data">
        <tr><th>温度</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>纯水的 pH</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>电离过程吸热,所以 <i>K</i><sub>w</sub> 随温度升高而增大。50 °C 的水 pH 为 ${f(M.neutralPH(M.KW_T[2][1]))},但仍是中性的,因为 [${H3O}] 仍等于 [${OH}]。只有在 25 °C 时,pH 7 才表示中性。</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "自耦电离与 pH 标度",
  },
  {
    kicker: '8.2', title: "强酸和强碱", sub: "完全电离",
    body: `
      <p class="lede"><b>强酸</b>在水中完全电离。不剩下酸分子,只有离子:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>所以 [${H3O}] 就等于酸的浓度。左边的瓶中是 ${M.ION.c.toFixed(2)} M HCl:它的 ${M.ION.n} 个化学式单元全部变成了 ${H3O} 和 Cl<sup>−</sup>,pH 为 −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}。</p>
      <p>需要记住的强酸:HCl、HBr、HI、HNO<sub>3</sub>、HClO<sub>4</sub> 和 H<sub>2</sub>SO<sub>4</sub>(第一步电离)。强碱:第 1 族的氢氧化物(LiOH、NaOH、KOH……)以及 Ca、Sr、Ba 的氢氧化物。它们完全解离,每个 Ba(OH)<sub>2</sub> 给出两个 OH<sup>−</sup>。</p>
      <table class="data">
        <tr><th>溶液</th><th>[${H3O}] 或 [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>对于碱,先求 [${OH}],再求 pOH,然后 pH = 14.00 − pOH。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "强酸与弱酸的对比",
  },
  {
    kicker: '8.3', title: "弱酸和弱碱", sub: "在平衡时只有少量电离",
    body: `
      <p class="lede"><b>弱酸</b>只部分电离。它的大多数分子保持完整,电离是一个平衡,其<b>酸解离常数</b>为 <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>例题。</b>右边的瓶中是 ${M.ION.c.toFixed(2)} M 乙酸。设 <i>x</i> = [${H3O}] = [${AC}]。因为 <i>K</i><sub>a</sub> 很小,<i>x</i> 比 ${M.ION.c.toFixed(2)} 小得多,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>检验这一简化:<i>x</i> 是 ${f(100 * M.APPROX_X / M.ION.c, 1)}% 的 ${M.ION.c.toFixed(2)},小于 5%,所以忽略它是可行的(精确求解得 pH ${f(M.WEAK_PH)})。<b>电离百分数</b> 100<i>x</i>/[HA]<sub>0</sub> 为 ${f(M.WEAK_PCT, 1)}%。浓度与 HCl 相同,但 pH 是 ${f(M.p(M.APPROX_X))},而不是 ${f(M.STRONG_PH)}。在瓶中,任一时刻至多有一个分子处于电离状态(${M.ION.n} 个分子中);按时间平均,则为 ${f(M.WEAK_PCT, 1)}%。</p>
      <p>把酸稀释到十分之一,即 ${M.DILUTE.c.toFixed(3)} M,电离百分数升高到 ${f(M.DILUTE_PCT, 1)}%,尽管 [${H3O}] 下降。</p>
      <p><b>弱碱</b>从水中夺取质子,其<b>碱解离常数</b>为 <i>K</i><sub>b</sub>。对于 ${M.NH3.c.toFixed(2)} M NH<sub>3</sub>,<i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M,pOH = ${f(M.p(M.NH3_OH))},pH = ${f(M.NH3_PH)}。</p>
      <p>对于一对酸和其共轭碱,<i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>:乙酸根的 <i>K</i><sub>b</sub> 为 ${sci(M.KB_AC)}。酸越强,其共轭碱越弱。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "强酸与弱酸的对比",
  },
  {
    kicker: '8.4', title: "酸碱反应", sub: "质子发生转移",
    body: `
      <p class="lede">在<b>布朗斯特–劳里</b>反应中,酸给出质子,碱接受质子。在图中,氢氧根从乙酸夺取质子:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>酸剩下的部分 ${AC} 是它的<b>共轭碱</b>;碱则变成它的<b>共轭酸</b> H<sub>2</sub>O。一对共轭酸碱相差一个 H<sup>+</sup>。蓝色的云表示负电荷:它起初在氢氧根上,最后由乙酸根的两个 O 原子共享。水既可作酸,也可作碱:它是<b>两性</b>物质。</p>
      <p>酸与强碱,或碱与强酸的反应基本进行到底。所以先做化学计量,再考虑平衡。在物质的量恰好相等的时候:</p>
      <table class="data">
        <tr><th>混合</th><th>净离子方程式</th><th>溶液</th></tr>
        <tr><td>强酸 + 强碱</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>中性,pH 7</td></tr>
        <tr><td>弱酸 + 强碱</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>碱性:A<sup>−</sup> 是弱碱</td></tr>
        <tr><td>强酸 + 弱碱</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>酸性:BH<sup>+</sup> 是弱酸</td></tr>
      </table>
      <p>弱酸和弱碱写成分子,强酸和强碱写成离子,Na<sup>+</sup> 这样的旁观离子不写。</p>
      <p><b>部分中和。</b>把 ${M.MIX4.va.toFixed(1)} mL ${M.MIX4.ca.toFixed(2)} M 的 ${HA} 与 ${M.MIX4.vb.toFixed(1)} mL ${M.MIX4.cb.toFixed(2)} M 的 NaOH 混合:酸为 ${(M.mix4.na * 1000).toFixed(1)} mmol,OH<sup>−</sup> 为 ${(M.mix4.nb * 1000).toFixed(1)} mmol。碱用完后,剩下 ${(M.mix4.HA * 1000).toFixed(1)} mmol 的 ${HA} 和 ${(M.mix4.A * 1000).toFixed(1)} mmol 的 ${AC}:一种弱酸与其共轭碱,即<b>缓冲溶液</b>(8.8),此时 pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}。</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "质子发生转移",
  },
  {
    kicker: '8.5', title: "滴定", sub: "读懂滴定曲线",
    body: `
      <p class="lede">在<b>滴定</b>中,把已知浓度的碱加入酸中,直到它与酸完全反应:这就是<b>等当点</b>,此时加入的碱的物质的量 = 起初酸的物质的量。</p>
      <p>这里用 ${T.Cb.toFixed(3)} M NaOH 滴定 ${T.Va.toFixed(1)} mL ${T.Ca.toFixed(3)} M 的 ${HA}。等当点位于</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>加入的 NaOH</th><th>烧瓶中</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>只有弱酸</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL,半当点</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL,等当点</td><td>只有 ${M.EQ_A.toFixed(4)} M ${AC}</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>OH<sup>−</sup> 过量,${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>到达等当点之前,烧瓶中既有酸又有其共轭碱,构成缓冲溶液,所以 pH 上升缓慢。到一半时,有一半的酸已转化,[HA] = [A<sup>−</sup>],所以 pH = p<i>K</i><sub>a</sub>(蓝色):在这里可以从曲线上读出 p<i>K</i><sub>a</sub>。在等当点只剩下乙酸根,一种弱碱:[${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M,所以 pH 为 ${f(M.PH_EQ)},大于 7。烧瓶中的酚酞在 pH ${T.ind} 以上变成粉红色(这里为红色),正好在陡升处。</p>
      <p>强酸与强碱的滴定在 pH 7 时到达等当点;弱碱用强酸滴定,则低于 7。二元酸如 H<sub>2</sub>SO<sub>3</sub> 有两个等当点,第二个所需的碱与第一个一样多。</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "用 NaOH 滴定弱酸",
  },
  {
    kicker: '8.6', title: "结构与酸的强度", sub: "为什么有些质子更容易离去",
    body: `
      <p class="lede">酸失去质子的难易,取决于 H 被束缚得有多紧,以及失去质子后共轭碱有多稳定。</p>
      <p><b>H–X 型酸。</b>沿第 17 族向下,卤素原子变大,H–X 键变长、变弱,酸性变强。这里键的强度比极性更重要:F 的电负性最大,但 HF 却是其中唯一的弱酸。</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X 键能(kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>在水中</th>${M.HX.map(([, , k]) => `<td>${k ? `弱酸,<i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>含氧酸</b>,其 H 连在 O 上。电负性更大的中心原子会把电子密度从 O–H 键上拉走,并使留下的负电荷更稳定:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>X 的电负性</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>中心原子上的 O 原子越多,效果相同,而且更强。图中每种酸都失去了质子(红色),蓝色电子云表示共轭碱的负电荷所在位置:在 ClO<sup>−</sup> 中位于一个 O 上,在 ClO<sub>2</sub><sup>−</sup> 中分布在两个 O 上,在 ClO<sub>3</sub><sup>−</sup> 中分布在三个 O 上。通过共振而分散的电荷更稳定,所以 HOCl(<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)})是弱酸,HClO<sub>2</sub>(<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)})强得多,而 HClO<sub>3</sub> 和 HClO<sub>4</sub> 是强酸。</p>
      <p><b>羧酸。</b>乙酸(p<i>K</i><sub>a</sub> ${PKA})的酸性远强于乙醇(p<i>K</i><sub>a</sub> 约为 16),尽管两者都是从 O–H 上失去一个 H:乙酸根的电荷通过共振由两个 O 原子共享,而乙氧基负离子的电荷只在一个 O 上。</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl、HClO₂ 和 HClO₃ 失去质子",
  },
  {
    kicker: '8.7', title: "pH 和 pKa", sub: "哪种形式占优势",
    body: `
      <p class="lede">比较溶液的 pH 与其中某种酸的 p<i>K</i><sub>a</sub>,就能知道这种酸的哪种形式占多数。</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]:以质子化形式为主</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]:以去质子化形式为主</td></tr>
      </table>
      <p>pH 每偏离 p<i>K</i><sub>a</sub> 一个单位,[A<sup>−</sup>]/[HA] 就变为原来的 10 倍。对于乙酸(p<i>K</i><sub>a</sub> ${PKA}),在 pH ${f(M.PKA - 1)} 时,酸形式占 ${f(100 * M.fracHA(M.PKA - 1), 0)}%;在 pH ${f(M.PKA + 1)} 时,占 ${f(100 * M.fracHA(M.PKA + 1), 0)}%。</p>
      <p>图中红线表示 pH 的扫描。黑色曲线是仍保持质子化的乙酸所占的比例,蓝色曲线是以乙酸根形式存在的比例;两条曲线在 p<i>K</i><sub>a</sub> 处相交。装有二十个分子的托盘负责计数。</p>
      <p><b>指示剂。</b>酸碱指示剂是一种弱酸 HIn,它的两种形式颜色不同。它大约在指示剂的 p<i>K</i><sub>a</sub> ± 1 范围内变色。滴定时,要选变色范围包含等当点 pH 的指示剂:</p>
      <table class="data">
        <tr><th>指示剂</th><th>变色 pH 范围</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>用 NaOH 滴定乙酸(等当点在 pH ${f(M.PH_EQ)})需要用酚酞;甲基红会在到达等当点很久之前就变色。</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "乙酸与乙酸根随 pH 的变化",
  },
  {
    kicker: '8.8', title: "缓冲溶液", sub: "使 pH 保持稳定",
    body: `
      <p class="lede"><b>缓冲溶液</b>含有一种弱酸及其共轭碱,两者的量都很大。加入少量强酸或强碱,它的 pH 几乎不变。</p>
      <p>两种成分各负责应对一类“入侵者”,把强酸或强碱变成弱酸或弱碱:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>容器体积为 ${M.BUF.V.toFixed(2)} L,两种成分各含 ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol;图中每个分子代表 ${M.BUF.mol.toFixed(3)} mol,每朵蓝色云表示一个乙酸根。三个 H<sub>3</sub>O<sup>+</sup> 落入并被消耗;然后是三个 OH<sup>−</sup>。</p>
      <table class="data">
        <tr><th>加入 1.00 L 中</th><th>缓冲溶液</th><th>纯水</th></tr>
        <tr><td>不加</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>加入 HCl 后,乙酸根降至 ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol,乙酸升至 ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol。加入的酸现在成了几乎不电离的弱酸,两种成分的比值也几乎没变,所以 pH 只下降 ${f(M.PKA - M.BUF_ACID)}。在水中,同样的酸会使 pH 下降五个单位。</p>
      <p>强酸与其盐,例如 HCl 与 NaCl,不是缓冲溶液:Cl<sup>−</sup> 的碱性太弱,不能消耗 H<sub>3</sub>O<sup>+</sup>。</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "缓冲溶液能吸收酸和碱",
  },
  {
    kicker: '8.9', title: "亨德森–哈塞尔巴尔赫方程", sub: "由比值求 pH",
    body: `
      <p class="lede">对 <i>K</i><sub>a</sub> 表达式两边取 −log,再解出 pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>缓冲溶液的 pH 由两种成分的<i>比值</i>决定。两者等量时,pH = p<i>K</i><sub>a</sub>;碱是酸的十倍时,为 p<i>K</i><sub>a</sub> + 1;碱是酸的十分之一时,为 p<i>K</i><sub>a</sub> − 1。图中比值来回变化,点沿着一条经过 p<i>K</i><sub>a</sub>、斜率为 1 的直线上下滑动。</p>
      <p>要使用与所加强酸或强碱反应之后的量。两种成分处于同一体积中,所以物质的量之比与浓度之比同样适用。</p>
      <p><b>例题。</b>${EX9A()} </p>
      <p><b>配制缓冲溶液。</b>用乙酸和乙酸钠配制 pH 为 ${M.EX9.target.toFixed(2)} 的溶液:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>选择 p<i>K</i><sub>a</sub> 与所需 pH 相差在 1 以内的酸。用水稀释缓冲溶液,比值不变,pH 也就不变。</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH 随共轭酸碱对比值的变化",
  },
  {
    kicker: '8.10', title: "缓冲容量", sub: "缓冲溶液能承受多少酸碱",
    body: `
      <p class="lede"><b>缓冲容量</b>是指缓冲溶液在 pH 发生急剧变化之前,能承受多少强酸或强碱。它随两种成分的量增大而增大。</p>
      <p>图中两种缓冲溶液的 pH 相同,都是 ${PKA},因为每种溶液中 ${HA} 和 ${AC} 的量相等。一种中每种成分为 ${M.CAP.lo.toFixed(3)} M,另一种为 ${M.CAP.hi.toFixed(2)} M。向两者中加入 HCl。每个 H<sub>3</sub>O<sup>+</sup> 消耗一个乙酸根;乙酸根用完后,后加入的酸没有可反应的对象,pH 就会迅速下降。稀的缓冲溶液在每升 ${M.CAP.lo.toFixed(3)} mol 时用尽,浓的在 ${M.CAP.hi.toFixed(2)} 时用尽。</p>
      <table class="data">
        <tr><th>每升加入 ${M.CAP.ex.toFixed(3)} mol HCl 后</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M 缓冲溶液</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M 缓冲溶液</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>纯水</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>比值也很重要。缓冲溶液对酸的容量取决于 A<sup>−</sup> 的量;对碱的容量取决于 HA 的量。两者等量时,对酸和碱的抵抗能力相同;A<sup>−</sup> 比 HA 多时,能承受的酸多于碱。</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "两种缓冲溶液,pH 相同,浓度相差十倍",
  },
  {
    kicker: '8.11', title: "pH 与溶解度", sub: "酸能溶解弱碱的盐",
    body: `
      <p class="lede">阴离子为弱碱的盐,在 pH 降低时溶解得更好。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> 是弱酸 HF 的共轭碱。在酸性溶液中,H<sub>3</sub>O<sup>+</sup> 把 F<sup>−</sup> 以 HF 的形式从溶液中移除。这降低了 [F<sup>−</sup>],于是 <i>Q</i> 小于 <i>K</i><sub>sp</sub>,更多固体溶解(勒夏特列原理)。图中,中性水里的晶体时而失去一个离子,又重新把它接回;在酸中,每个离开的 F<sup>−</sup> 都被捕获为 HF,晶体就溶解了。</p>
      <table class="data">
        <tr><th>在酸中溶解度更大</th><td>碱性阴离子的盐:OH<sup>−</sup>、F<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、PO<sub>4</sub><sup>3−</sup>、S<sup>2−</sup>(Mg(OH)<sub>2</sub>、CaF<sub>2</sub>、CaCO<sub>3</sub> ……)</td></tr>
        <tr><th>不受 pH 影响</th><td>强酸的共轭碱的盐:Cl<sup>−</sup>、Br<sup>−</sup>、I<sup>−</sup>(AgCl、PbI<sub>2</sub> ……)</td></tr>
      </table>
      <p>同样的推理反过来也成立:升高 pH 会加入 OH<sup>−</sup>,这是同离子,使 Mg(OH)<sub>2</sub> 的溶解度降低。这里重要的是变化的方向;不需要计算给定 pH 下的溶解度。</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ 在中性水和酸中的溶解",
  },
];
function EX9A() {
  return `某缓冲溶液含 ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa 和 ${M.EX9.HA.toFixed(2)} M ${HA}:pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}。`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `滴定管可放出一定体积的滴定剂。管内装有 ${T.Cb.toFixed(3)} M NaOH;加入的体积从刻度上读出。`, facts: s => [["加入的 NaOH", `${M.titrV(s).toFixed(1)} mL`], ["加入的 OH⁻ 的物质的量 (mol)", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL ${T.Ca.toFixed(3)} M 乙酸(${(T.Ca * T.Va).toFixed(2)} mmol),加一滴酚酞,酚酞在 pH 高于 ${T.ind} 时变为粉红色。`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["剩余的 CH₃COOH", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["生成的 CH₃COO⁻", `${Math.min(nA, nB).toFixed(2)} mmol`], ["过量的 OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "滴定曲线:在缓冲区内缓慢上升,在等当点处陡然跃升,然后随过量的碱缓慢上升。", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "滴定到等当点的一半时,一半的酸已变成乙酸根:[HA] = [A⁻],所以 pH = pKa。pKa 就是这样从曲线上读出的。", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "在等当点,所有的酸都已反应。只剩下乙酸根这种弱碱,所以 pH 大于 7。", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "液态水。在 25 °C 时,任一时刻只有大约十亿个分子中的两个发生了电离。", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "自耦电离:一个水分子把一个质子(红色)给另一个水分子,生成 H₃O⁺ 和 OH⁻。逆反应,即中和反应,在平衡时同样频繁地发生。", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "25 °C 时的 pH 和 pOH:无论是什么溶液,pH + pOH = 14.00,因为 [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴。", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "强酸完全电离:瓶中只有 H₃O⁺ 和 Cl⁻,没有 HCl 分子。", facts: () => [["[HCl] 配制浓度", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "弱酸只有少量电离;分子不断解离又重新结合,这是一种平衡。蓝色云团表示存在的醋酸根离子。", facts: s => [["当前已电离", `${M.ionizedNow(s)} of ${M.ION.n}`], ["平均", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "乙酸 CH₃COOH 把 O–H 上的 H 给了氢氧根,变成醋酸根 CH₃COO⁻,即它的共轭碱。负电荷由两个 O 原子共同分担。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "氢氧根是强碱,它接受质子后变成水,即它的共轭酸。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "质子,H⁺。它从酸转移到碱;在布朗斯特–劳里反应中,其他部分都不会改变结合对象。", facts: () => [['acid', "给出 H⁺"], ['base', "接受 H⁺"]] },
  hocl: { text: "次氯酸。H 离去后,ClO⁻ 上的负电荷集中在一个 O 上:是弱酸。", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Cl 上的 O 原子数", '1']] },
  hclo2: { text: "亚氯酸。ClO₂⁻ 上的电荷通过共振由两个 O 原子共同分担:酸性强得多。", facts: () => [["Ka", '1.1 × 10⁻²'], ["Cl 上的 O 原子数", '2']] },
  hclo3: { text: "氯酸。ClO₃⁻ 上的电荷分散在三个 O 原子上:是强酸。", facts: () => [["Ka", "大(强)"], ["Cl 上的 O 原子数", '3']] },
  fractions: { text: "乙酸各存在形式所占分数随 pH 的变化。在 pH = pKa 处两者相等。", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "在扫描到的 pH 下,20 个乙酸分子中有多少个带着质子。", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))}/20`]]; } },
  buffer: { text: "乙酸–醋酸盐缓冲溶液。醋酸根(蓝色云团)吸收加入的 H₃O⁺;乙酸把质子给加入的 OH⁻。", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "先加强酸,再加强碱,每次 0.010 mol。每一份都被转化为水和缓冲对中的一个弱组分。", facts: s => [["净吸收的质子", `${M.bufNet(s)}`]] },
  gauge: { text: "缓冲溶液的 pH(红色)与加入相同量后纯水的 pH(灰色)的对比。", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]):一条斜率为 1、经过 pKa 的直线。", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["对数比", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "乙酸(灰色)与醋酸根(蓝色)的浓度,二者之和始终为 0.20 M。", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "两个组分各为 0.050 M 的缓冲溶液。在每升中的 0.050 mol 醋酸根用完之前,它的 pH 保持在 4.74 附近。", facts: s => { const x = M.capX(s); return [["加入的 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "两个组分各为 0.50 M 的缓冲溶液:pH 相同,缓冲容量是前者的十倍。", facts: s => { const x = M.capX(s); return [["加入的 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "每种缓冲溶液中剩余的醋酸根。对酸的缓冲容量就是这个量:降到零时,缓冲溶液就失效了。", facts: s => { const x = M.capX(s); return [["0.050 M 缓冲溶液", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["0.50 M 缓冲溶液", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "中性水中的 CaF₂:少数离子离开晶体,又回到晶体。溶解与沉淀达到平衡,溶解的很少。", facts: () => [['pH', '7']] },
  acid: { text: "酸中的 CaF₂:每个离开的 F⁻ 遇到 H₃O⁺ 变成 HF,无法回到晶体,晶体便持续溶解。", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
