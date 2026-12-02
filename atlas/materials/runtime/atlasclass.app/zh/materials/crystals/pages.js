// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "第1章", title: "原子与晶体", sub: "原子如何成键,又如何堆叠",
    body: `
      <p class="lede">铜线、钢梁和硅芯片都是晶体:原子堆成的图案在各个方向上重复数十亿次。材料的许多行为,与其说由原子本身决定,不如说由这个图案决定。</p>
      <p>图中是铜中最小的重复单元,即它的<b>晶胞</b>:一个立方体,每个角上有一个原子,每个面的中央也有一个(红色)。把原子缩成小点,立方体就显现出来;把它们恢复到真实大小,它们就相互接触了。</p>
      <p>这一章先讲把原子维系在一起的键,然后构建金属常见的晶体结构,数一数它们堆积得有多紧密,仅凭晶胞预测金属的密度,给晶体内部的晶面和晶向命名,并说明 X 射线如何测量这一切。最后讲真实的固体:许多晶体长在一起,或者根本没有晶体。</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "铜的晶胞",
  },
  {
    kicker: '1.1', title: "固体中的键合", sub: "吸引、排斥与势阱底部",
    body: `
      <p class="lede">相距很远的两个原子几乎察觉不到彼此。靠近时,它们相互吸引;挤得太近时,它们的电子云重叠,于是相互排斥。两种作用平衡时的间距就是键长。</p>
      <p>图中是一个离子对模型:Na<sup>+</sup>(蓝色)固定,Cl<sup>−</sup>(红色)运动。它的能量是一个吸引项加一个排斥项,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>其中 <i>A</i> = ${M.PAIR.A} eV·nm,<i>n</i> = ${M.PAIR.n}。曲线平坦处合力为零:在 <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm,即势阱底部,此处 <i>E</i><sub>0</sub> = ${f(M.E0)} eV。势阱的深度就是<b>键能</b>:阱深意味着熔点高、材料硬挺;又窄又陡的阱意味着弹性模量高。</p>
      <table class="data">
        <tr><th>键</th><th>方式</th><th>实例</th><th>能量,方向性</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>每一类材料主要依靠一种键:金属靠金属键,陶瓷靠离子键和共价键,聚合物靠每条链内的共价键和链之间的次级键。</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "一个离子对及其能量",
  },
  {
    kicker: '1.2', title: "晶胞", sub: "构成大多数金属的三种立方体",
    body: `
      <p class="lede"><b>晶体</b>是排列在<b>晶格</b>上的原子,晶格是在三个维度上重复的图案。<b>晶胞</b>是最小的盒子,面对面堆叠起来就能重建整个晶体。大多数金属采用三种简单结构之一。</p>
      <table class="data">
        <tr><th>结构</th><th>每个晶胞的原子数</th><th>配位数</th><th>实例</th></tr>
        <tr><td>简单立方(SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>仅有钋</td></tr>
        <tr><td>体心立方(BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>铁(α)、铬、钨</td></tr>
        <tr><td>面心立方(FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>铜、铝、镍、金</td></tr>
      </table>
      <p>数一数每个晶胞中的原子:角上的原子被 8 个晶胞共有,所以算作 <sup>1</sup>⁄<sub>8</sub>;面上的原子(红色)被 2 个共有,所以算作 <sup>1</sup>⁄<sub>2</sub>;体心的原子(蓝色)只属于一个晶胞。</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>配位数</b>是每个原子接触的最近邻原子的个数。近邻越多,堆积越紧密。</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "简单立方、体心立方和面心立方",
  },
  {
    kicker: '1.3', title: "原子堆积得有多紧密", sub: "由半径得出晶胞的棱长,以及堆积因子",
    body: `
      <p class="lede">把原子看作半径为 <i>R</i> 的硬球。在每种晶胞中,它们都沿一条线相接触,这条线决定了晶胞的棱长 <i>a</i>。</p>
      <p>在 BCC 中,原子沿<b>体对角线</b>(红色,左)接触,这条线依次经过角、中心、角:<span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>。在 FCC 中,它们沿<b>面对角线</b>(右)接触,依次经过角、面心、角:<span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>。</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>原子堆积因子</b>是晶胞中被原子占据的体积分数:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>简单立方为 ${f(M.APF('sc'))},BCC 为 ${f(M.APF('bcc'))},FCC 为 ${f(M.APF('fcc'))}。相同球体的任何排列都不可能超过 ${f(M.APF('fcc'))}:FCC 是一种<b>密排</b>结构。堆积的意义不止于几何:密排面就是金属弯曲时发生滑移的面(第 4 章)。</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "沿对角线接触的球",
  },
  {
    kicker: '1.4', title: "由晶胞求密度", sub: "一个晶胞的质量除以一个晶胞的体积",
    body: `
      <p class="lede">晶体就是晶胞的重复,所以晶体的密度就是晶胞的密度:一个晶胞中原子的质量除以晶胞的体积。</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p>每个晶胞 <i>n</i> 个原子,<i>A</i> 为原子量,<i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>,<i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> 个原子/mol。</p>
      <p><b>例题:铜。</b>FCC,<i>R</i> = ${cu[2]} nm,<i>A</i> = ${cu[3]} g/mol。于是 <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm,</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>实测密度为 ${cu[4]} g/cm<sup>3</sup>。</p>
      <table class="data">
        <tr><th>金属</th><th>结构</th><th><i>R</i> (nm)</th><th>预测的 ρ</th><th>实测的 ρ</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>这些小的差距是真实存在的:真实晶体有空位和杂质(第 2 章),而硬球半径本身也是一个平均值。</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "晶体就是一个晶胞的重复",
  },
  {
    kicker: '1.5', title: "密排堆叠", sub: "由相同的层得到 HCP 和 FCC",
    body: `
      <p class="lede">把相同的球在桌面上尽可能紧地摆放,每个球与另外六个球接触:这就是一个<b>密排层</b>,A。下一层 B(蓝色)放在 A 的一半凹坑里。第三层有两种选择。</p>
      <p>再放在 A 上方:<b>A B A B ……</b>,即<b>密排六方</b>(HCP)结构(左),每个六方晶胞有 ${M.HCP.n} 个原子,理想的高宽比 <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}。镁、钛、锌和钴是 HCP。</p>
      <p>放在 A 没有覆盖的凹坑上方:<b>A B C A B C ……</b>(C 为红色,右)。这就是 FCC,沿它的体对角线看:它的密排层是 {111} 面。</p>
      <p>两种堆叠填充的空间比例相同,都是 ${f(M.HCP_APF)},并且都使每个原子有 ${M.HCP.cn} 个近邻。它们的差别在于密排层能沿多少个方向滑动:FCC 有四组密排面,HCP 只有一组。这在很大程度上说明了为什么 FCC 的铜和铝在室温下容易弯曲,而 HCP 的镁较难成形。</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "密排层的堆叠",
  },
  {
    kicker: '1.6', title: "晶向与晶面", sub: "密勒指数",
    body: `
      <p class="lede">滑移、衍射和生长都发生在特定的晶向上和特定的晶面上,所以晶体需要为它们各设一个“地址”。这些地址就是<b>密勒指数</b>,以晶胞的棱长为单位来度量。</p>
      <p><b>晶向</b> [<i>uvw</i>](蓝色):用终点坐标减去起点坐标,再消去分数。从 (1, 0, 0) 到 (0, 1, ½) 是 (−1, 1, ½),所以晶向是 [2̄21]:负指数用上方的横线表示。</p>
      <p><b>晶面</b> (<i>hkl</i>)(红色):读出它在三条轴上的截距,取倒数,再消去分数。与某条轴平行的面在该轴上截距为 ∞,指数为 0。</p>
      <table class="data">
        <tr><th>截距</th><th>倒数</th><th>晶面</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>如果一个晶面通过原点,先把原点移到相邻的角上。平行的晶面指数相同:(100) 是每隔一个晶胞棱长的所有晶面。一族等价的晶面写在花括号中,{111};一族等价的晶向写在尖括号中,⟨110⟩。</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "立方晶胞中的晶面和晶向",
  },
  {
    kicker: '1.7', title: "X 射线衍射", sub: "测量晶面间距",
    body: `
      <p class="lede">X 射线的波长接近原子面的间距,即十分之一纳米,所以晶体像光栅一样使它们发生散射。被相继的晶面反射出来的射线,只在某些特定角度上才同相。</p>
      <p>下方的射线要多走一段路,即红色线段:2<i>d</i> sin θ。当它等于波长的整数倍时,射线相互叠加,探测器就看到一个峰。这就是<b>布拉格定律</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>例题。</b>α-铁(BCC,<i>a</i> = ${X.a} nm),钴靶 X 射线 λ = ${X.lambda} nm,(220) 面,一级衍射:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>衍射仪扫描 2θ 并记录各个峰;峰的角度给出晶面间距,由此得出晶体结构和晶胞棱长。并不是每个晶面都会衍射:在 BCC 中,只有 <i>h</i> + <i>k</i> + <i>l</i> 为偶数的晶面才衍射;在 FCC 中,只有 <i>h</i>、<i>k</i>、<i>l</i> 全为奇数或全为偶数的晶面才衍射。</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "布拉格反射",
  },
  {
    kicker: '1.8', title: "晶粒与玻璃", sub: "多晶体与非晶态固体",
    body: `
      <p class="lede">金属铸件不是一块晶体。在它凝固时,晶体从许多点(<b>晶核</b>)开始生长,每个晶体有自己的取向,直到彼此撞上。每个长成的晶体是一个<b>晶粒</b>;两个晶粒相遇的地方是<b>晶界</b>。</p>
      <p>大多数工程金属和陶瓷是<b>多晶</b>的。晶粒的直径通常为几微米到几毫米,它们的大小很重要:晶粒越小,金属越强(第 4 章)。<b>单晶</b>在生长时完全没有晶界,用在晶界有害的场合:硅片和喷气发动机的涡轮叶片。</p>
      <p>由随机取向的晶粒构成的多晶体是<b>各向同性</b>的:各个方向上性质相同,尽管单个晶粒本身是<b>各向异性</b>的。</p>
      <p>有些固体从不结晶。冷却得足够快,或者由太笨拙而无法有序排列的分子构成,它们就保持着液体的无序:完全没有长程图案(右)。这些是<b>非晶态</b>固体,也叫<b>无定形</b>固体:窗玻璃、大多数聚合物的一部分,以及金属玻璃。</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "晶粒生长,以及玻璃",
  },
];

export const PLATES = {
  fcccell: { text: "铜的晶胞:面心立方。八个角上的原子,每个被八个晶胞共有;六个面上的原子(红色),每个被两个晶胞共有:每个晶胞共四个原子。", facts: () => [['structure', 'FCC'], ["晶胞棱长 a", `${aCu.toFixed(4)} nm`], ["每个晶胞的原子数", `${C.fcc.n}`]] },
  ecurve: { text: "离子对的势能随间距变化:远处吸引(−A/r)占优,近处排斥(B/rⁿ)占优。力等于曲线斜率的相反数。", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "最低点:合力为零,即平衡间距。它的深度就是键能。", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺(蓝色)固定,Cl⁻(红色)运动。箭头是 Cl⁻ 受到的合力:吸引占优时指向内,被挤压时指向外。", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "简单立方:只有每个角上有一个原子。每个原子接触 6 个近邻。堆积疏松;只有钋是这种结构。", facts: () => [["每个晶胞的原子数", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "体心立方:角上的原子外加中心的一个原子(蓝色),它与八个角上的原子都接触。", facts: () => [["每个晶胞的原子数", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "面心立方:角上的原子外加每个面上的一个原子(红色)。每个原子接触另外 12 个:密排。", facts: () => [["每个晶胞的原子数", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "BCC,用真实大小的球表示:角上的原子彼此不接触,只与中心的原子接触。", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "体对角线上有角、中心、角:四个半径,长度为 √3·a。", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "FCC,用真实大小的球表示:每个面上的原子都与它所在面的四个角接触。", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "面对角线上有角、面心、角:四个半径,长度为 √2·a。", facts: () => [['√2·a', '4R']] },
  block: { text: `一小块铜晶体:${4 ** 3} 个晶胞。一块毫米大小的真实晶体约有 10¹⁹ 个晶胞。`, facts: () => [["显示的晶胞数", `${4 ** 3}`], ["预测的 ρ", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "一个晶胞:四个原子的质量,体积为 a³。沿整数个晶胞棱长平移,它会落在一个完全相同的位置:这正是它构成晶体的原因。", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "密排六方:A B A B ……,第三层正好在第一层之上。", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["理想的 c/a", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "同样的层按 A B C 堆叠(C 为红色):面心立方,沿体对角线看。", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "参考晶胞:原点在一个角上,坐标轴沿棱,所有长度以晶胞棱长 a 为单位。", facts: () => [['units', 'a']] },
  plane: { text: "一个晶面:截距 → 倒数 → 消去分数。与某条轴平行意味着截距为 ∞,指数为 0。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "一个晶向:终点减起点,化为最小的整数,写在方括号中。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "平行的原子面,相距 d。在立方晶体中,d 只取决于 a 和指数。", facts: () => [["d(立方)", 'a/√(h²+k²+l²)']] },
  rays: { text: "X 射线以角 θ 入射,以角 θ 离开,就像被反射了一样。每个晶面都返回一小部分;合起来,除非同相,否则相互抵消。", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "下方射线多走的路程,2d sin θ。等于波长的整数倍:出现一个衍射峰。", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["此处的布拉格角", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "角度扫描时探测器记录到的信号:几乎没有,然后在满足布拉格定律处出现一个尖锐的峰。", facts: () => [["峰值位于", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "一块多晶体在凝固:晶体从各自分离的晶核开始生长,每个晶格转向自己的方向,直到在晶界处相遇。", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "一个晶粒:一块单晶。它的边界是它的晶格与相邻晶格错配相接的地方。", facts: () => [['inside', "一种取向"]] },
  glass: { text: "非晶固体:原子与近邻之间的间距大致合适,但没有重复的图案。", facts: () => [["长程有序", 'none']] },
};
