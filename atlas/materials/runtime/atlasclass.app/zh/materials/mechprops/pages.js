// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "第 3 章", title: "力学性能", sub: "应力、应变与拉伸试验",
    body: `<p class="lede">一种材料有多硬挺,在永久弯曲之前能承受多大载荷,在断裂之前又能承受多大,一路上伸长多少?一次试验就能回答这四个问题。</p>
<p>在<b>拉伸试验</b>中,一根圆杆两端被夹住,以恒定速率拉伸,同时机器记录力和伸长量。图中演示了一次:杆均匀变长,然后在某一处变细,形成<b>颈缩</b>,并在那里断裂。旁边,记录被描成一条<b>应力–应变曲线</b>(红色)。</p>
<p>本章先定义应力和应变,然后解读这条曲线:弹性直线及其模量、泊松比所描述的横向收缩、屈服强度和抗拉强度、延性、回弹性和韧性、真应力、硬度,最后讲设计者如何把分散的试验结果变成安全的工作应力。</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "一次拉伸试验",
  },
  {
    kicker: '3.1', title: "应力与应变", sub: "单位面积上的载荷,单位长度上的伸长",
    body: `<p class="lede">在同样的载荷下,粗杆比细杆承载更多,长杆比短杆伸长更多。把尺寸的影响除掉,就得到材料本身的性质。</p>
<p><b>工程应力</b>是力除以原始横截面积,<b>工程应变</b>是长度的变化除以原始长度:</p>
<div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
<p>应力的单位是帕斯卡;1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>。应变没有单位;常用百分数表示。</p>
<p>图中展示了给立方体加载的三种方式。<b>拉伸</b>把它拉长;<b>压缩</b>与之相同,只是力的方向相反,应力为负。在<b>剪切</b>(红色)中,力平行于各面:<b>剪应力</b>是 τ = <i>F</i>/<i>A</i><sub>0</sub>,面积取力所作用的那个面;<b>剪应变</b>是 γ = tan θ,即立方体倾斜角的正切。扭转一根轴(<b>扭转</b>)也是剪切。</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "拉伸、压缩与剪切",
  },
  {
    kicker: '3.2', title: "弹性变形", sub: "胡克定律与模量",
    body: `<p class="lede">在小应变下,大多数金属服从<b>胡克定律</b>:应力与应变成正比,卸载后杆完全弹回。</p>
<div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
<p><i>E</i> 是<b>弹性模量</b>,也叫杨氏模量:弹性直线的斜率,即材料的刚度。它来自化学键:力–间距曲线在 <i>r</i><sub>0</sub> 处越陡(第 1 章),<i>E</i> 就越高。</p>
<table class="data"><tr><th>金属</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
<p>图中把钢、铜和铝杆加载到同样的 ${M.ELAST.sigma} MPa:铝的模量是钢的三分之一,伸长量是钢的三倍。</p>
<p><b>例题。</b>一根 ${E1.L0} mm 长的铜杆被拉到 ${E1.sigma} MPa,仍在弹性范围内。它的伸长量:</p>
<div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "同一应力下的三种模量",
  },
  {
    kicker: '3.3', title: "泊松比", sub: "被拉长,就变细",
    body: `<p class="lede">拉伸一根杆,它会变细。横向应变与纵向应变之比就是<b>泊松比</b>:</p>
<div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
<p>负号使 ν 为正:拉伸时 ε<sub><i>x</i></sub> 是负的。大多数金属的 ν 约在 0.25 到 0.35 之间。对各向同性材料,剪切模量可由 <i>E</i> 和 ν 求得:</p>
<div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
<p><b>例题。</b>一个直径 ${E2.d0} mm 的黄铜圆柱沿轴线被拉伸,直径缩小 ${f(-E2.dd * 1000, 1)} µm。黄铜:ν = ${E2.nu},<i>E</i> = ${E2.E} GPa。力是多少?</p>
<div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
<p>图中把应变放大了 200 倍来画;按真实比例,这个变化是看不见的。</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "变长与变细",
  },
  {
    kicker: '3.4', title: "塑性变形", sub: "屈服强度与抗拉强度",
    body: `<p class="lede">超过某一点后,杆不再弹回。这种永久的<b>塑性</b>变形,是原子滑动到新的相邻位置,由位错承担(第 2 章)。</p>
<p>在大多数金属中,从弹性到塑性的转变是渐进的,所以<b>屈服强度</b> σ<sub><i>y</i></sub> 按约定来定义:从 ε = 0.002 出发画一条斜率为 <i>E</i> 的直线(即 <b>0.2% 偏移</b>,在右边的插图中为蓝色,插图放大了应变的前 1%),读出它与曲线相交的位置。对这种假设的钢,σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa。</p>
<p>随着塑性应变增大,金属变得更强(<b>应变硬化</b>,第 4 章),应力继续上升到一个最大值,即<b>抗拉强度</b>:这里 TS = ${f(M.SU, 0)} MPa,出现在 ε = ${f(M.EU)}。此时杆开始颈缩。之后所有的伸长都集中在颈部,它能承受的载荷下降,并在 ε = ${f(S.ef)} 时断裂。</p>
<p>设计采用屈服强度:一个发生屈服的零件,已经没有完成它的任务。抗拉强度则是结构在开始解体之前所能承受的最大值。</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "读懂应力–应变曲线",
  },
  {
    kicker: '3.5', title: "延性、回弹性与韧性", sub: "能变形多远,又能吸收多少能量",
    body: `<p class="lede"><b>延性</b>是材料在断裂前能承受多少塑性变形。它有两种表示方法:</p>
<div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
<p>对这种钢,%EL = ${f(M.PCT_EL, 0)}%(断裂时的塑性应变)。一根直径 ${M.RA.d0} mm 的试样,断裂时颈部直径为 ${f(M.RA.df, 1)} mm,则 %RA = ${f(M.PCT_RA, 0)}%。伸长率低于约 5% 的材料称为<b>脆性</b>材料。</p>
<p><b>回弹性</b>(插图中的红色)是材料弹性吸收并在卸载时释放的能量,即弹性部分下的面积:</p>
<div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
<p><b>韧性</b>(蓝色)是使材料断裂所需的能量,即曲线下的全部面积:这种钢为 ${f(M.TOUGH, 0)} MJ/m<sup>3</sup>。旁边假设的陶瓷强度几乎一样,但断裂时曲线下几乎没有面积:${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>。韧的材料既需要强度,也需要延性。</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "作为面积的回弹性与韧性",
  },
  {
    kicker: '3.6', title: "真应力与真应变", sub: "载荷除以实际存在的面积",
    body: `<p class="lede">工程应力除以的是原始面积。颈缩之后,实际面积小得多,所以曲线下降并不意味着金属变弱了;而是颈部在用越来越少的金属承担载荷。</p>
<p><b>真应力</b>用瞬时面积 <i>A<sub>i</sub></i>;<b>真应变</b>把每一小段伸长除以当时的长度后累加。在颈缩之前,体积守恒,</p>
<div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
<p>真应力曲线(红色)一直上升到断裂。在颈缩之前的塑性区,它常用<b>霍洛蒙方程</b>拟合,</p>
<div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
<p>其中 <i>n</i> 是<b>应变硬化指数</b>。这种钢的 <i>K</i> = ${S.K} MPa,<i>n</i> = ${S.n}。颈缩在 ε<sub><i>T</i></sub> = <i>n</i> 处开始:在抗拉强度处,真应力为 ${f(M.SUT, 0)} MPa,而工程应力为 ${f(M.SU, 0)} MPa。</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "真应力与工程应力",
  },
  {
    kicker: '3.7', title: "硬度", sub: "抵抗小压痕的能力",
    body: `<p class="lede"><b>硬度</b>衡量材料抵抗局部塑性变形的能力。把一个硬的压头在设定载荷下压入表面,测量压痕的大小或深度:压痕越小,材料越硬。这种试验快速、便宜,几乎无损。</p>
<p>在<b>布氏</b>试验中,把一个 ${H.D} mm 的钢球压入,钢材通常用 ${H.P} kg 的载荷,并测量压痕直径 <i>d</i>:</p>
<div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
<p>其中 <i>P</i> 的单位是 kg,<i>D</i> 和 <i>d</i> 的单位是 mm。${f(H.d, 1)} mm 的压痕对应 HB = ${f(M.HB_VAL, 0)}。</p>
<p><b>洛氏</b>试验根据先后施加的小载荷和大载荷读取压入深度,有多个标尺(HRB、HRC);<b>维氏</b>和<b>努氏</b>显微硬度试验使用金刚石棱锥和小载荷,用于薄层或单个晶粒。</p>
<p>硬度与强度相关。对大多数钢,TS (MPa) ≈ ${M.TS_HB} × HB,所以这种钢的抗拉强度约为 ${f(M.TS_HB * M.HB_VAL, 0)} MPa。</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "布氏硬度试验",
  },
  {
    kicker: '3.8', title: "离散性与设计", sub: "从分散的试验结果到安全的工作应力",
    body: `<p class="lede">对同一种钢做二十次拉伸试验,得不到一个单一的数。试样有微小差别,试验装置也一样。图中画出二十个假设的结果:平均值 ${f(M.TEST_MEAN, 0)} MPa,标准差 ${f(M.TEST_SD, 0)} MPa。</p>
<p>设计必须考虑这种离散、比预期更大的载荷,以及失效的后果。做法是引入<b>安全系数</b> <i>N</i>,用它除屈服强度得到<b>工作应力</b>:</p>
<div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
<p><i>N</i> 通常在 1.2 到 4 之间:载荷和材料都清楚、且重量重要时取小一些;失效代价高昂或危险时取大一些。</p>
<p><b>例题。</b>一根钢杆,σ<sub><i>y</i></sub> = ${D.sy} MPa,必须承受 ${(D.F / 1000).toFixed(0)} kN 的拉力,<i>N</i> = ${D.N}。它的最小直径:</p>
<div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "试验离散与工作应力",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "一根圆形拉伸试样:两个粗端夹在夹具中,中间是一段细的标距段。拉伸时它的体积不变,所以会变细。", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "尚未"]]; } },
  pull: { text: "力,以恒定速率把两个夹具拉开。", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "试验的记录:工程应力对工程应变,随杆被拉伸而描出。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["断裂应变", f(S.ef)]] },
  tension: { text: "拉伸:力沿轴线拉。立方体变长,并因体积不变而变细。", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "压缩:力沿轴线推。应力和应变为负。", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "剪切:大小相等、方向相反的力沿上下两面作用。立方体倾斜一个角度 θ。", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `在 ${M.ELAST.sigma} MPa 下的${n[0].toUpperCase() + n.slice(1)}。应变等于应力除以模量。`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["伸长 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "例题中的黄铜圆柱。虚影是它原来的形状。", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "纵向应变,沿拉力方向。", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "横向应变:直径缩小的量是轴向应变的 ν 倍。", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "一种假设的退火低碳钢的工程应力–应变曲线:先弹性,再带应变硬化的塑性,然后颈缩直至断裂。", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "0.2% 偏移作图法,在应变的前 1% 内:从 ε = 0.002 出发、斜率为 E 的直线,与曲线相交于屈服强度。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["在 ε 处", f(M.EY, 4)]] },
  uts: { text: "抗拉强度:最高的工程应力。颈缩从这里开始。", facts: () => [['TS', `${r0(M.SU)} MPa`], ["在 ε 处", f(M.EU, 3)]] },
  fracture: { text: "杆在颈部断裂。", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "韧性:断裂前单位体积吸收的能量,即曲线下的全部面积。", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "回弹性:单位体积中弹性储存的能量,卸载时收回。", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "一种假设的脆性陶瓷:强、硬挺,直到断裂都是弹性的。", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "工程应力 F/A₀:过了抗拉强度就下降,因为颈部用更小的面积承担载荷。", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "真应力 F/Aᵢ 对真应变:一路上升。颈缩之后,画的是继续延伸的霍洛蒙定律。", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["颈缩时的 σ_T", `${r0(M.SUT)} MPa`]] },
  block: { text: "试件:它的表面必须平整光滑,这样才能测量压痕。", facts: () => [] },
  indenter: { text: "一个淬硬钢球或碳化钨球,在固定载荷下压入设定的时间。", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "留下的压痕,用显微镜测量其直径。", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "同一种钢的二十次屈服强度试验(假设的结果),按 10 MPa 一组堆叠。", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["标准差", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "设计所用的屈服强度。", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "正在确定尺寸的杆。", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "工作应力:屈服强度除以安全系数。", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
