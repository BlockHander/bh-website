// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "连锁与作图", sub: "基因在染色体上的位置",
    body: `
      <p class="lede">孟德尔第二定律适用于位于不同染色体上的基因。位于同一条染色体上的基因会一起传递,除非交换把它们分开,而交换发生的频繁程度可以衡量它们相距多远。</p>
      <p>这个想法把染色体变成了一张图。${M.MORGAN.year} 年,托马斯·亨特·摩尔根第一次把一个基因定位到一条染色体上,三年后他的学生阿尔弗雷德·斯特蒂文特绘制了第一张遗传图,图中是果蝇 X 染色体上的基因。</p>
      <p>本章沿着这条路径展开:性染色体上的基因、连锁与重组、能给基因排序的三点杂交、为什么图距不等于重组频率,以及如何根据家系为人类基因作图。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "一个白眼母本,一个红眼父本",
  },
  {
    kicker: '2.1', title: "性染色体与 X 连锁", sub: "摩尔根的白眼果蝇",
    body: `
      <p class="lede">在许多动物中,性别与一对形态不同的染色体有关。人类和果蝇的雌性是 XX,雄性是 XY。</p>
      <p>性别的决定方式各不相同。在哺乳动物中,Y 染色体上的 <i>SRY</i> 基因启动雄性发育,所以 XXY 的人是男性,X 的人(特纳综合征)是女性。在果蝇中,Y 不起决定作用,起决定作用的是 X 染色体与常染色体组数之比,所以 XXY 的果蝇是雌性,X 的是雄性。鸟类使用 Z 和 W,雌性是 ZW。</p>
      <p>${M.MORGAN.year} 年,摩尔根在他的红眼果蝇中发现了一只白眼雄蝇。把它与红眼雌蝇杂交,后代全是红眼,F<sub>2</sub> 中红眼与白眼之比为 3 : 1,但所有白眼果蝇都是雄性。他提出,控制眼色的基因位于 X 染色体上,而 Y 染色体上没有与之对应的基因。</p>
      <p>反交可以说明问题。图中是白眼雌蝇(X<sup>w</sup>X<sup>w</sup>)× 红眼雄蝇(X<sup>+</sup>Y):</p>
      <table class="data">
        <tr><th></th><th>精子 X<sup>+</sup></th><th>精子 Y</th></tr>
        <tr><th>卵 X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> 红眼女儿</td><td>X<sup>w</sup>Y 白眼儿子</td></tr>
      </table>
      <p>女儿得到父亲的 X,儿子得到母亲的 X,所以性状从母亲传给儿子,呈“交叉遗传”。雄性的每个 X 上的基因只有一个拷贝(他是<b>半合子</b>),所以隐性的 X 等位基因在他身上总会表现出来。这就是为什么甲型血友病和红绿色盲等 X 连锁隐性遗传病在男性中常见得多。</p>
      <p>反交结果不同,是性连锁的标志。1916 年,卡尔文·布里奇斯一锤定音:出现眼色异常的罕见例外果蝇,恰好具有理论所预测的异常性染色体。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "连锁与重组", sub: "一起遗传的基因",
    body: `
      <p class="lede">位于同一条染色体上的两个基因是<b>连锁</b>的。配子得到的是它们在亲本中的组合,除非减数分裂 I 中它们之间发生了交换,把它们换到了另一条同源染色体上。</p>
      <p>设一只果蝇从一方亲本得到 <i>A B</i>,从另一方得到 <i>a b</i>:这是<b>相引</b>(顺式),写作 <i>A B</i>/<i>a b</i>。(<i>A b</i>/<i>a B</i> 则是<b>相斥</b>,即反式。)与 <i>a b</i>/<i>a b</i> 测交,可以直接看到它的每一种配子。在一个假设的杂交中:</p>
      <table class="data">
        <tr><th>配子</th><th>后代</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>不连锁的基因会得到数量相等的四种类型。这里亲本型占优势,这是连锁的标志。<b>重组频率</b>为</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>斯特蒂文特的洞见是:交换在任何位置发生的可能性大致相同,所以相距越远的基因重组越频繁。一个<b>图距单位</b>,即一<b>厘摩</b>(cM),相当于 1% 的重组:<i>A</i> 和 <i>B</i> 相距约 ${Math.round(M.RF * 100)} cM。</p>
      <p>图中进行了 ${M.LINK.events} 次减数分裂,每次都在不同的位置发生一次交换。只有落在 <i>A</i> 和 <i>B</i> 之间的交换才产生重组的染色单体。</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "只有 A 和 B 之间的交换才计入",
  },
  {
    kicker: '2.3', title: "三点测交", sub: "同时确定顺序和距离",
    body: `
      <p class="lede">把三杂合子与三隐性纯合子杂交,得到八种类型的后代,它们不仅揭示基因之间的距离,还揭示基因的顺序。</p>
      <table class="data">
        <tr><th>配子(基因按 a、b、c 列出)</th><th>后代</th><th>类型</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. 亲本型:</b>数量最多的两类,<i>A B C</i> 和 <i>a b c</i>。<b>2. 双交换型:</b>数量最少的两类,<i>A B c</i> 和 <i>a b C</i>。双交换只交换<b>中间</b>的基因,与亲本型比较,位置变了的是 <i>C</i>:顺序是 <i>A</i>–<i>C</i>–<i>B</i>。</p>
      <p><b>3. 距离:</b>每个区间的重组型包括它的单交换型,加上在两个区间都发生重组的双交换型:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>所以 <i>A</i> 和 <i>B</i> 相距 ${M.D_AB} cM。只直接计算 <i>A</i>–<i>B</i> 的重组型,得到的是 ${M.RF_AB}%:双交换使 <i>A</i> 和 <i>B</i> 回到亲本的组合,因而被隐藏了。</p>
      <p><b>4. 干涉:</b>如果两个区间的交换是相互独立的,双交换的数量应为 ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}。实际有 ${M.DCO}。</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>一次交换会使附近发生另一次交换的可能性变小。像这样的正干涉是普遍规律。</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "双交换中,中间的基因发生移动",
  },
  {
    kicker: '2.4', title: "图距与 50% 的上限", sub: "作图函数",
    body: `
      <p class="lede">无论两个基因相距多远,重组频率都不会超过 50%。一次交换只涉及四分体四条染色单体中的两条,交换很多次后,两个基因最终被随机重新洗牌:一半的配子是亲本型,一半是重组型。</p>
      <p>图距是两个基因之间每条染色单体上平均交换次数的 100 倍。对于靠得近的基因,两者一致。对于相距远的基因,偶数次交换会恢复亲本的组合,重组频率就落后于距离。</p>
      <p>如果各次交换是独立发生的(没有干涉),霍尔丹作图函数把二者联系起来,其中 <i>d</i> 以摩尔根为单位(1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>测得的重组频率 ${pct(M.HAL_R, 0)} 转换为</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>这就是为什么遗传图是通过把短区间相加构建的,而不是靠一个长区间。同一条染色体上的基因在图上可以相距超过 50 cM,却表现得像不连锁一样自由组合:它们仍然是<b>同线的</b>,位于同一条染色体上,而这只有遗传图才能显示出来。</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "重组频率在 50% 处趋于平缓",
  },
  {
    kicker: '2.5', title: "人类基因的作图", sub: "LOD 分数",
    body: `
      <p class="lede">人类的家系很小,所以疾病基因与标记之间的连锁要作为证据来衡量:如果两者以重组率 θ 连锁,与它们不连锁(θ = 0.5)相比,这个家系的孩子出现这种情况的可能性大多少?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>其中 <i>n</i> 为有信息的减数分裂次数,<i>k</i> 为其中重组的次数。在图中的家系里,${M.LOD.n} 个孩子中有 ${M.LOD.k} 个是重组型。最佳估计值是 θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta},此时</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>在连锁的假设下,这些数据出现的可能性大 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} 倍。由于独立家系的似然相乘,它们的 LOD 分数<b>相加</b>。按惯例,总分达到 3 或更高(比值为 1,000 比 1)被视为连锁的证据,−2 或更低则被视为反对连锁的证据。两个这样的家系得到 ${f(2 * M.LOD_MAX)},超过了阈值。</p>
      <p>1980 年代,家系连锁作图找到了亨廷顿病和囊性纤维化的基因。如今,全基因组关联研究(第 8 章)在大型人群中完成了其中的许多工作。</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "连锁的证据,在各家系间累加",
  },
];

export const PLATES = {
  xlGametes: { text: "母亲的卵全都带有 Xʷ(白眼);父亲的精子带有 X⁺(红眼)或 Y(墨色,较短)。", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ 或 Y"]] },
  xlKids: { text: "每个女儿得到父亲的 X⁺,是红眼;每个儿子得到母亲的 Xʷ,是白眼。", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} / 4`], ['daughters', "全为红眼"], ['sons', "全为白眼"]] },
  linkChroms: { text: "A B / a b 果蝇的每条同源染色体各取一条染色单体。交换使其右侧的一切互换。", facts: () => [["A 位于", `${M.LINK.A}`], ["B 位于", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "这次减数分裂中交换发生的位置。在 A 和 B 之间,染色单体变为重组型(A b、a B);在外侧,A 和 B 仍在一起。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["交换发生在", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "累计计数。长期来看,重组型所占的比例就是两个基因之间染色体所占的比例。", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["预期比例", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "三杂合子的两条同源染色体,A、C 和 B 按真实的顺序排列。图中依次演示不发生交换、每个区间各发生一次和两个区间都发生交换的情形。", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "测交的八种类型。蓝色:亲本型。白色:单交换型。红色:双交换型,最少见。", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "霍尔丹作图函数:交换相互独立时,重组率随图距的变化。曲线向 50% 趋于平缓。", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d:如果每次交换都能被观察到,重组率就会是这样。近处的基因遵循它;远处的则远低于它。", facts: () => [["30% 的重组", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "一个家系的 LOD 分数,在 10 次减数分裂中有 1 次重组,θ 取各个值时的结果。", facts: () => [["峰值 θ", `${M.LOD.theta}`], ["峰值 LOD", f(M.LOD_MAX)]] },
  lodTwo: { text: "两个同类的独立家系:它们的 LOD 分数相加,峰值超过 3。", facts: () => [["峰值 LOD", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
