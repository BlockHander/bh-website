// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "第 2 章", title: "缺陷与扩散", sub: "没有晶体是完美的,原子在运动",
    body: `
      <p class="lede">第 1 章中的完美晶体并不存在。每个真实的晶体都有缺失的原子、多余的原子、外来的原子和错位的晶面,而这些缺陷在很大程度上决定了它的行为。</p>
      <p>图中展示了其中两种缺陷的作用。左边,一个晶格位置是空的:这是一个<b>空位</b>。一次又一次,相邻的原子(红色)跳进去,而空位朝相反方向游走。右边,一个小原子(蓝色)位于较大原子之间的空隙中,从一个空隙跳到另一个空隙。</p>
      <p>这两种都是<b>扩散</b>:原子在固体中移动。钢的表面硬化、掺杂剂进入硅,以及热的金属为什么会慢慢变化,都靠它。</p>
      <p>这一章把缺陷分门别类,点缺陷、线缺陷和界面缺陷,然后测量扩散:菲克定律,以及扩散随温度急剧加快的方式。</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "一个正在移动的空位和一个间隙原子",
  },
  {
    kicker: '2.1', title: "空位", sub: "有多少位置是空的",
    body: `
      <p class="lede"><b>空位</b>是没有原子的晶格位置。空位不是制造中的错误:高于绝对零度的每个晶体都必然有一些,因为它们增加的无序降低了晶体的自由能。它们的平衡数量随温度急剧上升:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> 是原子位置的总数,<i>Q<sub>v</sub></i> 是形成一个空位所需的能量,<i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) 是玻尔兹曼常数,<i>T</i> 的单位是开尔文。</p>
      <p><b>例题:${V.tC} °C 的铜。</b><i>Q<sub>v</sub></i> = ${V.Qv} eV/atom;在这个温度下 ρ = ${V.rho} g/cm<sup>3</sup>,<i>A</i> = ${V.A} g/mol。每立方米中的位置数:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>大约 ${sci(M.VAC_FR)} 的位置是空的,大约每 ${Math.round(1 / M.VAC_FR / 100) * 100} 个位置中有一个。在室温下,平衡比例接近 ${sci(M.VAC_RT, 1)}。原子也可以被挤进位置之间的空隙:这是<b>自间隙原子</b>,在金属中要罕见得多,因为它使晶格畸变得太厉害。</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "空位随温度的变化",
  },
  {
    kicker: '2.2', title: "固体中的杂质", sub: "固溶体,以及成分如何计量",
    body: `
      <p class="lede">纯金属在使用中很少见;大多数是<b>合金</b>,其中特意溶入了其他元素。当加入的原子能嵌入基体的晶体而不形成新的结构时,得到的就是<b>固溶体</b>。</p>
      <p>在<b>置换</b>固溶体中,溶质原子(红色,左)取代基体原子的位置。<b>休姆-罗瑟里规则</b>说明什么时候能在很宽的范围内做到这一点:原子半径相差在约 ±${M.HR.size}% 以内,晶体结构相同,电负性相近,价态相近。</p>
      <table class="data">
        <tr><th>基体、溶质</th><th>半径差</th><th>结构</th><th>电负性</th><th>结果</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>在<b>间隙</b>固溶体中,小原子(红色,右)位于基体原子之间的空隙中。铁中的碳是最关键的例子:它使晶格产生应变,所以溶进去的很少,而这一点点碳就是造就钢的东西。</p>
      <p>成分用<b>质量百分数</b>或<b>原子百分数</b>表示。由质量百分数换算成原子百分数,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>对铝中含 ${M.ALCU.C} wt% 铜:${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu:原子数比质量所显示的要少,因为铜原子更重。</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "置换固溶体和间隙固溶体",
  },
  {
    kicker: '2.3', title: "位错", sub: "线缺陷,以及金属如何弯曲",
    body: `
      <p class="lede"><b>位错</b>是一种线缺陷:围绕着一排原子,晶格不再整齐对位。在<b>刃型位错</b>中,一个多出的半原子面(红色)楔入晶体,终止于位错线,用 ⊥ 标记。</p>
      <p>把晶体的上部推向一个方向,下部推向另一个方向(蓝色)。位错并不需要整个上半部分一下子全部滑动。相反,多出的半原子面旁边的键一次一排地交换伙伴,位错便沿着<b>滑移面</b>滑动。当它离开晶体时,上部移动了一个原子间距。</p>
      <p>这个间距就是<b>伯氏矢量</b> <b><i>b</i></b>:晶格畸变的大小和方向。在刃型位错中,<b><i>b</i></b> 垂直于位错线;在<b>螺型位错</b>中,它与位错线平行,晶面围绕位错线像斜坡一样盘旋。大多数真实的位错是<b>混合型</b>的。在 FCC 的铜中,<b><i>b</i></b> 是面对角线的一半:<i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm。</p>
      <p>一次移动一排所需的力,只是滑动整个晶面所需力的一小部分,这就是真实金属在比完美晶体所需低数百到数千倍的应力下就发生屈服的原因。塑性变形<i>就是</i>位错运动(第 4 章)。</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "一个正在滑动的刃型位错",
  },
  {
    kicker: '2.4', title: "晶界与晶粒尺寸", sub: "界面缺陷,以及如何观察它们",
    body: `
      <p class="lede">面缺陷有好几种:自由<b>表面</b>,那里的原子一侧没有近邻;<b>晶界</b>,取向不同的两个晶粒在那里相遇;以及<b>孪晶界</b>,晶界一侧的晶格是另一侧的镜像。</p>
      <p>晶界上的原子键合较弱,所以晶界有能量,并且比晶粒内部更活泼。把金属抛光,再用酸腐蚀,晶界最先被侵蚀:在显微镜下它们呈现为暗线(见图),每个封闭的形状就是一个晶粒。</p>
      <p>晶粒尺寸用 <b>ASTM 晶粒度级数</b> <i>G</i> 来报告:在 100× 放大倍数下,每平方英寸图像中有 <i>n</i> 个晶粒,其中</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> 越大,晶粒越多、越小。当 <i>G</i> = ${M.ASTM.G} 时,100× 下 <i>n</i> = ${M.ASTM_N} 个晶粒/in<sup>2</sup>。在另一个放大倍数 <i>M</i> 下,乘以 (100/<i>M</i>)<sup>2</sup>:${M.ASTM.mag}× 时为 ${f(M.ASTM_NM, 1)} 个晶粒/in<sup>2</sup>。</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "显微照片中的晶界",
  },
  {
    kicker: '2.5', title: "扩散机制", sub: "一个原子如何从一个位置到达下一个位置",
    body: `
      <p class="lede">原子每秒围绕它的位置振动数十亿次。时不时地,它获得足够的能量,挣脱它的键而跳跃。金属中的大部分扩散靠两种机制进行。</p>
      <p><b>空位扩散</b>(左):一个原子与相邻的空位交换位置。原子和空位朝相反方向流动。基体原子(<b>自扩散</b>)和置换型溶质都是这样移动的,所以它的速率取决于空位有多少,而空位数随温度升高(2.1)。</p>
      <p><b>间隙扩散</b>(右):碳、氢或氮等小原子从一个间隙跳到下一个间隙。总有空的间隙可以跳进去,而且小原子更容易挤过去,所以间隙扩散通常比空位扩散快得多。</p>
      <p>两者都需要<b>激活能</b>:一路上挤过相邻原子所需的能量。扩散对温度如此敏感,就是这一个事实造成的(2.8)。</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "空位扩散与间隙扩散",
  },
  {
    kicker: '2.6', title: "稳态扩散", sub: "菲克第一定律",
    body: `
      <p class="lede">原子向各个方向跳跃,但在一侧原子较多的地方,从那一侧跳走的比跳向那一侧的多。净流动沿浓度梯度向下。</p>
      <p><b>扩散通量</b> <i>J</i> 是单位时间内通过单位面积的质量(或原子数)。当浓度分布不随时间变化,即<b>稳态</b>时,<b>菲克第一定律</b>成立:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> 是<b>扩散系数</b>(m<sup>2</sup>/s)。负号表示:原子流向浓度较低的一侧。</p>
      <p><b>例题。</b>碳在 700 °C 下扩散穿过一块钢板,此时 <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s。在富碳表面以下 ${F1.x[0] * 1e3} mm 和 ${F1.x[1] * 1e3} mm 处,浓度分别为 ${F1.C[0]} 和 ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>氢的提纯就是这样进行的:只有氢能快速扩散穿过一片薄薄的钯,所以另一侧的气体是纯的。</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "穿过钢板的稳态扩散",
  },
  {
    kicker: '2.7', title: "非稳态扩散", sub: "菲克第二定律,以及表面硬化",
    body: `
      <p class="lede">实际中大多数扩散不是稳态的:浓度分布随时间变化。这时由<b>菲克第二定律</b>支配,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>对一块厚的固体,起始浓度为 <i>C</i><sub>0</sub>,表面保持在 <i>C<sub>s</sub></i>,解要用到<b>误差函数</b> erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>渗碳</b>通过把钢浸泡在富碳气体中使钢的表面变硬。<b>例题。</b>一块 ${CB.C0} wt% C 的钢,在 ${CB.tC} °C 下,表面保持在 ${CB.Cs} wt% C。要多久才能在 ${CB.x * 1e3} mm 深处达到 ${CB.Cx} wt% C?碳在 ${CB.tC} °C 的 FCC 铁中,<i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s(来自 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>图中让时间走起来:红色的浓度分布向内渗入,在 ${f(M.CARB_T / 3600, 1)} h 时于 ${CB.x * 1e3} mm 处(蓝色)越过 ${CB.Cx} wt%。深度按 √(<i>Dt</i>) 增长:深度加倍,所需时间变为四倍。</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "碳扩散进入钢",
  },
  {
    kicker: '2.8', title: "温度与扩散系数", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">每次跳跃都需要激活能,所以扩散系数随温度呈指数上升:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>以 log <i>D</i> 对 1/<i>T</i> 作图,每一对(扩散物与基体)给出一条直线,斜率为 −<i>Q<sub>d</sub></i>/2.3<i>R</i>:直线越陡,激活能越大。</p>
      <table class="data">
        <tr><th>扩散物</th><th>基体</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th>900 °C 时的 <i>D</i></th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>间隙的碳扩散得比铁在自己晶格中的自扩散快许多个数量级。而且碳在 BCC 铁中比在 FCC 铁中移动得更快:BCC 晶格堆积得较松。(在 900 °C 时铁是 FCC;该温度下的 BCC 各行是由其直线外推得到的。)</p>
      <p><b>例题。</b>碳在 ${CB.tC} °C 的 FCC 铁中:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "扩散的阿伦尼乌斯图",
  },
];

export const PLATES = {
  vacancy: { text: "一个所有原子都相同、但有一个位置是空的晶格。每当相邻原子跳进去,这个空位置就随之移动。", facts: () => [["空位分数,1000 °C 的 Cu", sci(M.VAC_FR)]] },
  jumper: { text: "正在跳跃的原子:它挣脱自己的键,挤过两个近邻之间,落进空位。", facts: () => [['mechanism', "空位扩散"]] },
  interstitial: { text: "一个小原子位于较大原子构成的晶格的空隙中,从空隙跳到空隙。不需要空位。", facts: () => [['mechanism', "间隙扩散"], ['examples', "金属中的 C、H、N"]] },
  vcurve: { text: "铜(Q_v = 0.9 eV)的平衡空位分数 exp(−Q_v/kT),纵轴为对数坐标。", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "例题:1000 °C 的铜。", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "铜中的镍:大小相近,都是 FCC,电负性和价态相近。它们能以任意比例混合。", facts: () => [["半径差", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "BCC 铁中的碳:碳原子位于空隙中。这些空隙比碳原子小,所以溶进去的很少。", facts: () => [["最大溶解度", "0.022 wt% C"]] },
  crystal: { text: "沿位错线正对着看的晶体:每个点是一列原子。", facts: () => [] },
  halfplane: { text: "多出的半原子面。它终止的地方是位错线;位错线周围的晶格上方被压缩,下方被拉伸。", facts: () => [["伯氏矢量", "⊥ 位错线(刃型)"], ["b,铜", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "作用在晶体上的剪应力。它推动位错沿滑移面一次一排键地前进。", facts: () => [] },
  micro: { text: "显微镜下被腐蚀的金属表面。晶界腐蚀得更快,所以呈现为暗线。", facts: () => [["ASTM G", "n = 2^(G−1) 每 in²(100×)"]] },
  onegrain: { text: "一个晶粒:一块单晶,四面被其他取向的晶粒截断。", facts: () => [] },
  plate: { text: "一块钢板,一侧是富碳气体,另一侧是贫碳气体,保持到浓度分布不再变化。", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "板中的碳原子,左边较多。每个原子随机运动;净流动向右。", facts: () => [] },
  profile: { text: "稳态时,浓度沿板呈直线下降。两个点是测量点。", facts: () => [['dC/dx', `每 mm ${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³`]] },
  flux: { text: "通量:稳态时在每个深度都相同。", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "碳从保持在 1.20 wt% C 的表面进入钢。浓度分布是一个误差函数,按 √(Dt) 展宽。", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["0.5 mm 处的 C", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "目标:0.5 mm 处达到 0.80 wt% C。蓝色曲线是达到目标那一刻的浓度分布。", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["950 °C 时的 D", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} 在 ${d[1]} 中扩散:${d[4] ? 'interstitial' : "通过空位"}。`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["900 °C 时的 D", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
