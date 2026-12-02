// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "第 3 章", title: "酶", sub: "反应有多快,又如何让它变慢",
    body: `
      <p class="lede">细胞中几乎每一个反应都由酶催化。没有酶,大多数反应要花上数年;有了酶,只需几毫秒。</p>
      <p>图中跟踪了一个反应从底物(S)到产物(P)的自由能。灰色是没有酶的路径;红色是有酶的路径。两者起点和终点的水平相同:酶改变的是反应进行得多快,而不是进行得多远。</p>
      <p>本章先问酶是如何降低能垒的,然后测量其结果。<b>米氏方程</b>描述了速率如何依赖于底物浓度,其中有两个常数 <i>K</i><sub>m</sub> 和 <i>V</i><sub>max</sub>,它们表征每一种酶。换一种方式作图,这些常数还能揭示<b>抑制剂</b>(包括许多药物)是如何起作用的。本章最后讲不遵循这个简单方程的酶:控制代谢途径的<b>别构</b>酶。</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "越过能垒的两条路径",
  },
  {
    kicker: '3.1', title: "降低能垒", sub: "结合过渡态",
    body: `
      <p class="lede">反应的速率取决于能垒的高度,即活化能 Δ<i>G</i><sup>‡</sup>。酶通过比结合底物更紧地结合过渡态来降低能垒。</p>
      <p>速率常数随能垒呈指数下降,所以在 ${M.T} K 下,能垒每降低 ${f1(M.perTenfold)} kJ/mol,反应就快 10 倍:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>例题。</b>图中,酶把能垒从 ${B.uncat} 降到 ${B.cat} kJ/mol,降低了 ${ddG} kJ/mol。速率提高 <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)} 倍。真实的酶使反应加快 10<sup>6</sup> 到 10<sup>17</sup> 倍。</p>
      <p>总的 Δ<i>G</i>(这里是 ${B.dG} kJ/mol)没有变化,所以平衡也没有变化:酶使正反应和逆反应加快相同的倍数。</p>
      <p>活性位点是如何做到这一点的:</p>
      <ul>
        <li><b>结合能。</b>与底物的许多弱相互作用只在过渡态才完全形成,用来补偿形变,并把反应基团固定在正确的位置。</li>
        <li><b>酸碱催化。</b>组氨酸等侧链给出或接受质子。</li>
        <li><b>共价催化。</b>侧链与底物形成短暂的共价键。在胰凝乳蛋白酶中,Ser195 进攻肽键,而肽键被 His57 和 Asp102 激活:这就是<b>催化三联体</b>。</li>
        <li><b>金属离子</b>使底物定向并稳定电荷。</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "更低的活化能",
  },
  {
    kicker: '3.2', title: "米氏动力学", sub: "速率与底物的关系",
    body: `
      <p class="lede">酶先结合底物,再转化它:E + S ⇌ ES → E + P。随着 [S] 升高,越来越多的酶处于忙碌状态,直到全部都在工作,速率便趋于平缓。</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> 是<b>初速率</b>,在产物尚未大量积累之前测得。<b><i>V</i><sub>max</sub></b> 是每个酶分子都被占据时的速率。<b><i>K</i><sub>m</sub></b> 即米氏常数,是使速率达到 <i>V</i><sub>max</sub> 一半时的底物浓度:令 [S] = <i>K</i><sub>m</sub>,则 <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2。</p>
      <p>这个方程建立在<b>稳态假设</b>之上:[ES] 保持不变,因为它生成的速度与分解的速度一样快。于是 <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>。当 <i>k</i><sub>2</sub> 远小于 <i>k</i><sub>−1</sub> 时,<i>K</i><sub>m</sub> 趋近于 ES 的解离常数,<i>K</i><sub>m</sub> 低就意味着结合紧;但一般来说,它并不是单纯的亲和力。</p>
      <ul>
        <li>当 [S] 远小于 <i>K</i><sub>m</sub> 时,速率几乎与 [S] 成正比(一级)。</li>
        <li>当 [S] 远大于 <i>K</i><sub>m</sub> 时,无论 [S] 是多少,速率都几乎等于 <i>V</i><sub>max</sub>(零级)。</li>
      </ul>
      <p><b>例题。</b>图中的酶(假设的)<i>K</i><sub>m</sub> = ${K.Km} µM,<i>V</i><sub>max</sub> = ${K.Vmax} µM/s。当 [S] = ${S4} µM,即 <i>K</i><sub>m</sub> 的 4 倍时,<i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s,是 <i>V</i><sub>max</sub> 的 ${Math.round(v4 / K.Vmax * 100)}%。</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "米氏曲线",
  },
  {
    kicker: '3.3', title: "转换数与效率", sub: "kcat 与 kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> 取决于存在多少酶。把酶量除掉,就得到酶自身的一个性质:一个活性位点每秒转化多少个底物。</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> 是<b>转换数</b>。<b>例题。</b>图中的 <i>V</i><sub>max</sub> 为 ${K.Vmax} µM/s,酶为 ${M.E_TOTAL} µM,得 <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>:每个酶分子每秒生成 ${M.kcat.toLocaleString('en-US')} 个产物,每 ${1000 / M.kcat} ms 一个。</p>
      <table class="data">
        <tr><th>酶</th><th>底物</th><th><i>k</i><sub>cat</sub>(s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>在细胞中,底物浓度通常远低于 <i>K</i><sub>m</sub>。此时速率为 <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S],所以 <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>,即<b>专一性常数</b>,衡量酶在底物浓度低时的工作效果,也可用来比较酶对两种底物的偏好。</p>
      <p>它不可能超过酶与底物通过扩散相遇的速率,约为 10<sup>8</sup> 到 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>。有些酶,如乙酰胆碱酯酶、碳酸酐酶、延胡索酸酶和磷酸丙糖异构酶,已经接近这一极限:它们几乎把碰到的每一个底物都转化掉。它们是<b>催化完美</b>的酶。</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "一个活性位点,不断周转",
  },
  {
    kicker: '3.4', title: "双倒数图", sub: "Lineweaver–Burk 图",
    body: `
      <p class="lede">对米氏方程两边取倒数,曲线就变成一条直线,这使 <i>K</i><sub>m</sub> 和 <i>V</i><sub>max</sub> 很容易读出。</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>以 1/<i>v</i><sub>0</sub> 对 1/[S] 作图:</p>
      <ul>
        <li><b>y 轴截距</b>是 1/<i>V</i><sub>max</sub>(底物无限多);</li>
        <li><b>x 轴截距</b>是 −1/<i>K</i><sub>m</sub>;</li>
        <li><b>斜率</b>是 <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>。</li>
      </ul>
      <p>对于图中的酶:y 轴截距 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM,x 轴截距 −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>,斜率 ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s。</p>
      <p>这种图有一个弱点:[S] 最低处的点精度最差,又落在最远处,对直线的牵拉作用最大。如今 <i>K</i><sub>m</sub> 和 <i>V</i><sub>max</sub> 是用计算机直接拟合曲线得到的。双倒数图之所以保留下来,是因为它能一眼看出抑制剂如何起作用,这就是下一页的内容。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "取倒数变成直线",
  },
  {
    kicker: '3.5', title: "抑制剂", sub: "竞争性、反竞争性、混合型和不可逆抑制",
    body: `
      <p class="lede">可逆抑制剂结合到酶上,又会松开。它结合在哪里,决定了它改变哪个常数,每一类抑制剂都在双倒数图上留下各自的特征。</p>
      <p>定义 <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub>(对应与 E 的结合)和 <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′(对应与 ES 的结合)。</p>
      <table class="data">
        <tr><th>抑制剂</th><th>结合对象</th><th>表观 <i>K</i><sub>m</sub></th><th>表观 <i>V</i><sub>max</sub></th><th>直线</th></tr>
        <tr><td>竞争性</td><td>E(活性位点)</td><td><i>αK</i><sub>m</sub></td><td>不变</td><td>交于 y 轴</td></tr>
        <tr><td>反竞争性</td><td>仅 ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>平行</td></tr>
        <tr><td>混合型</td><td>E 和 ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>交于 y 轴左侧</td></tr>
      </table>
      <p><b>竞争性</b>抑制剂可以被竞争掉:[S] 足够高时,酶仍能达到 <i>V</i><sub>max</sub>。甲醇中毒就是这样治疗的,让乙醇来竞争醇脱氢酶。<i>α</i> = <i>α</i>′ 的混合型抑制称为<b>非竞争性</b>抑制:<i>V</i><sub>max</sub> 下降,而 <i>K</i><sub>m</sub> 不变。</p>
      <p><b>例题。</b>一种 <i>K</i><sub>I</sub> = ${M.KI} µM 的竞争性抑制剂以 10 µM 存在,所以 <i>α</i> = 1 + 10/${M.KI} = ${alphaI}。表观 <i>K</i><sub>m</sub> 翻倍,变为 ${kmApp} µM;<i>V</i><sub>max</sub> 仍为 ${K.Vmax} µM/s。</p>
      <p><b>不可逆</b>抑制剂以共价键结合,或结合得极紧而永不离开。阿司匹林使环氧合酶的一个丝氨酸乙酰化;青霉素使构建细菌细胞壁的转肽酶酰化。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "抑制剂如何移动直线",
  },
  {
    kicker: '3.6', title: "调节酶", sub: "别构调控与共价开关",
    body: `
      <p class="lede">控制代谢途径的酶不遵循米氏动力学。它们的曲线是 S 形的,其他分子能使曲线滑动。</p>
      <p><b>别构</b>酶通常有多个亚基和多个相互协同的活性位点,就像血红蛋白的血红素。它的速率在很窄的 [S] 范围内陡然上升,所以底物的微小变化就会引起速率的巨大变化。由于它的曲线不是双曲线,其半最大浓度称为 <i>K</i><sub>0.5</sub>,而不是 <i>K</i><sub>m</sub>。</p>
      <p><b>效应物</b>(调节物)结合在远离活性位点的<b>调节位点</b>上。激活剂稳定活性形式,使曲线左移;抑制剂使曲线右移。图中(假设的数值),<i>K</i><sub>0.5</sub> 在 ${M.ALLO.act} 和 ${M.ALLO.inh} mM 之间移动。在底物为 ${M.ALLO.K} mM 时,底物完全不变,速率却能在 <i>V</i><sub>max</sub> 的 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% 到 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% 之间摆动。</p>
      <p>抑制剂往往就是该途径自身的终产物:这就是<b>反馈抑制</b>。在<i>大肠杆菌</i>中,嘧啶途径的终点 CTP 抑制天冬氨酸转氨甲酰酶,即该途径的第一个关键步骤;ATP 激活它,使嘌呤和嘧啶的供应保持平衡。</p>
      <p>酶还可以通过<b>共价修饰</b>来开关,最主要的是激酶对丝氨酸、苏氨酸或酪氨酸的磷酸化(由磷酸酶除去);通过把无活性的<b>酶原</b>切割成活性酶(胰蛋白酶原变成胰蛋白酶);以及通过改变细胞合成酶的量。</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "效应物使曲线滑动",
  },
];

export const PLATES = {
  uncat: { text: "没有酶的反应:能垒很高,所以每秒只有很少的分子能越过。", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "同一个反应在活性位点中:能垒较低,因为酶紧紧结合了过渡态。", facts: () => [["Ea", `${B.cat} kJ/mol`], ["加快了", sci(up)]] },
  ea: { text: "活化能,从反应物量到每个峰的顶端。", facts: () => [["降低了", `${ddG} kJ/mol`], ["每 10 倍", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "总的自由能变化:酶不改变它,所以平衡不变。", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "各底物浓度下的初速率。双曲线形:[S] 低时为一级,高时为零级。", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax:所有的酶都处于忙碌状态。曲线趋近于它,但永远达不到。", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km:使速率达到 Vmax 一半时的底物浓度。", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "一个酶分子。它的大部分是支架,使活性位点保持形状。", facts: () => [["目前的周转次数", `${LIVE.made}`]] },
  site: { text: "活性位点:一个口袋,内壁的侧链结合底物并催化反应。", facts: () => [["见图中", `每 ${M.ES.step} s 周转一次`]] },
  substrates: { text: "底物(蓝色)扩散进来并结合;产物(红色)被释放,位点又空出来了。", facts: () => [] },
  none: { text: "双倒数图上未被抑制的酶。", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "竞争性抑制剂:结合在游离酶的活性位点上。表观 Km 增大为原来的 α 倍;Vmax 不变,所以直线交于 y 轴。", facts: s => [['α', f2(M.alphaNow(s.c))], ["表观 Km", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "反竞争性抑制剂:只结合 ES 复合物。Km 和 Vmax 都缩小为原来的 1/α′,所以斜率不变,直线平行。", facts: s => [['α′', f2(M.alphaNow(s.c))], ["表观 Vmax", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "没有结合效应物的别构酶:S 形曲线。", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "结合了效应物的同一种酶。激活剂降低 K0.5;抑制剂升高它。", facts: s => [["当前的 K0.5", `${f1(M.kNow(s.c))} mM`]] },
};
