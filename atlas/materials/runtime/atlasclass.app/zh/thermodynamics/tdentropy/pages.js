// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "熵", sub: "第二定律所需要的性质",
    body: `
      <p class="lede">第 5 章所陈述的第二定律,说的是循环和设备。<b>熵</b>把它变成一个性质,即每个状态都有的量,就像 <i>T</i> 或 <i>h</i> 一样,于是第二定律可以逐步地应用到任何过程。</p>
      <p>把一个 ${X.TH} K 的块与一个 ${X.TL} K 的块接触,让 ${X.Q} kJ 的热量从热块传到冷块。能量是守恒的:一个失去 ${X.Q} kJ,另一个得到同样多。但熵的账目并不平衡。热块的熵减少 ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K;冷块的熵增加 ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K。总量增加了 ${f(M.S_GEN, 2)} kJ/K。</p>
      <p>它总是增加,最多也只是保持不变。这就是第二定律最一般的形式,本章要围绕它展开:熵的定义、如何求熵变、T–s 图,以及“等熵”对真实的涡轮机和压缩机意味着什么。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "热量从热传到冷",
  },
  {
    kicker: '6.1', title: "克劳修斯不等式与熵", sub: "dS = δQ/T,沿可逆路径",
    body: `
      <p class="lede">取任意一个循环,把它吸收的热量逐小段相加,每一小段都除以热量穿过边界处的热力学温度。克劳修斯证明,这个结果绝不为正:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>只有内部可逆的循环才取等号。循环积分为零的量是一个性质,所以对可逆过程来说,δ<i>Q</i>/<i>T</i> 就是某个性质的变化量。克劳修斯把它命名为<b>熵</b> <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>它的单位是 kJ/K;比熵 <i>s</i> 的单位是 kJ/(kg·K)。工程上只关心熵的变化;<b>第三定律</b>确定了绝对零点(0 K 的纯晶体熵为零)。因为 <i>S</i> 是性质,两个状态之间的 Δ<i>S</i> 对每个过程都相同,无论可逆与否;上面的积分只是沿可逆路径计算它的一种方法。</p>
      <p>最简单的情形是热量在单一温度下加入,即<b>等温传热</b>:Δ<i>S</i> = <i>Q</i>/<i>T</i>。</p>
      <p><b>例题。</b>在 1 atm 下把 ${M.BOIL.m} kg 的水烧开。这需要 <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg,全部发生在 ${B1.T} °C = ${f(M.BOIL_TK, 2)} K,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>这就是蒸汽表中的 <i>s</i><sub>fg</sub> = ${B1.sfg}。在 T–s 图上,路径笔直地横穿饱和域,其下方的面积就是热量。</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "在同一温度下沸腾",
  },
  {
    kicker: '6.2', title: "熵产与熵增原理", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">对不可逆过程,克劳修斯不等式给出 Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>。二者之差就是不可逆因素所<b>产生的熵</b> <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>熵可以随热量(对开口系统还可以随质量)带进或带出,但只能被<i>产生</i>,绝不会被消灭。对孤立系统,或系统加上其环境,没有任何东西穿过边界,所以</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>这就是<b>熵增原理</b>:只有 <i>S</i><sub>gen</sub> > 0 的过程才可能发生;<i>S</i><sub>gen</sub> = 0 时过程可逆;<i>S</i><sub>gen</sub> &lt; 0 时过程不可能发生。</p>
      <p><b>例题。</b>两个块的例子:${X.Q} kJ 的热量从 ${X.TH} K 传到 ${X.TL} K。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>结果为正,所以热量可以这样流动。反过来,让 ${X.Q} kJ 从冷传到热,则 <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K:不允许,这又是克劳修斯表述。两个温度越接近,产生的熵越少;如果完全没有温差,传热就是可逆的,但会无限缓慢。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "产生的熵",
  },
  {
    kicker: '6.3', title: "T–s 图", sub: "面积就是热量",
    body: `
      <p class="lede">对内部可逆过程,δ<i>Q</i> = <i>T</i> d<i>S</i>,所以</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>这就是 <b>T–s 图上过程曲线下的面积</b>,其中 <i>T</i> 是从零点算起的开尔文温度。P–v 图把功表示为面积;T–s 图把热量表示为面积。</p>
      <p>有两种过程在图上特别简单:</p>
      <ul><li><b>等温</b>过程是一条水平线,其热量为 <i>T</i>Δ<i>s</i>;</li><li>可逆绝热过程不传热,也不产生熵,所以 <i>s</i> 保持不变:它是<b>等熵</b>过程,是一条竖直线。</li></ul>
      <p>因此,由两条等温线和两条可逆绝热线组成的卡诺循环是一个矩形。上边下方的面积是 <i>q</i><sub>H</sub>,下边下方的面积是 <i>q</i><sub>L</sub>,矩形本身就是净功。</p>
      <p><b>例题。</b>第 5 章的卡诺循环,空气在 ${M.CT.TH} K 与 ${M.CT.TL} K 之间工作,每条等温线上体积加倍:Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>而且 η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%:这就是卡诺效率,直接从图上读出来。</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "T–s 图上的卡诺循环",
  },
  {
    kicker: '6.4', title: "气体、液体和固体的熵变", sub: "来自 T ds 关系式",
    body: `
      <p class="lede">对可逆过程,把 δ<i>Q</i> = <i>T</i> d<i>S</i> 和 δ<i>W</i> = <i>P</i> d<i>V</i> 代入热力学第一定律,按单位质量写出,就得到<b>吉布斯方程</b>,即 <i>T</i> d<i>s</i> 关系式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>它们只涉及性质之间的关系,所以对每个过程都成立。对<b>理想气体</b>,代入 d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> 和 <i>v</i> = <i>RT</i>/<i>P</i>,并按比热为常数积分:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>例题。</b>空气从 ${M.GS.T1} K、${M.GS.P1} kPa 变到 ${M.GS.T2} K、${M.GS.P2} kPa。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>图中取了一条路径:先等压加热,再等温压缩,但同样两个状态之间的任何路径给出的答案都相同。</p>
      <p><b>液体或固体</b>几乎不可压缩,所以 d<i>v</i> ≈ 0,d<i>u</i> = <i>c</i> d<i>T</i>:Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>)。把水从 ${M.LIQ.T1} °C 加热到 ${M.LIQ.T2} °C:Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K)。温度一定要用开尔文。</p>
      <p>对蒸汽和制冷剂,从表中查 <i>s</i>,在饱和域内为 <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub>。</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "状态相同,Δs 相同",
  },
  {
    kicker: '6.5', title: "等熵过程", sub: "可逆且绝热",
    body: `
      <p class="lede">没有传热也没有不可逆因素的过程,熵保持不变:<i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>。保温良好的涡轮机、压缩机和喷管都接近这种情况,所以<b>等熵过程</b>就是衡量它们的理想标准。</p>
      <p>对比热为常数的理想气体,在 6.4 的关系式中令 Δ<i>s</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>这与第 3 章 <i>n</i> = <i>k</i> 时的多变过程是同一个 <i>Pv</i><sup><i>k</i></sup> = 常数。</p>
      <p><b>例题。</b>空气以 ${M.IS.P1} kPa、${M.IS.T1} K 进入压缩机,以 ${M.IS.P2} kPa 离开。如果压缩是等熵的,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>压缩使温度升高 ${f(M.IS_T2 - M.IS.T1, 0)} K,而全程没有热量加入:对气体所做的功变成了内能。作为稳定流动的压缩机(忽略动能和势能的变化),其功为</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>边压缩边冷却的等温压缩所需的功更少:保持在 ${M.IS.T1} K 时,气体的密度更大,推它所需的功更少。这就是大型压缩机使用中间冷却器的原因。</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "等熵压缩",
  },
  {
    kicker: '6.6', title: "等熵效率", sub: "真实设备有多接近理想",
    body: `
      <p class="lede">真实的压缩机或涡轮机是绝热的,但不是可逆的:摩擦和混合会产生熵,所以在 T–s 图上,出口状态位于理想状态的右侧。它的<b>等熵效率</b>把它与在相同入口状态和出口压强之间工作的等熵设备相比:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>压缩机需要的功<i>多于</i>理想值;涡轮机输出的功<i>少于</i>理想值;喷管给出的出口动能也更少。每个比值的写法都使它小于 1。</p>
      <p><b>例题。</b>6.5 中的压缩机有 η<sub>C</sub> = ${M.EFF.eta}。于是</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>多出的 ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg 最终用来加热空气:它离开时比理想情况热 ${f(M.EFF_T2 - M.IS_T2, 1)} K。它的熵增加了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>由于没有传热,这全部都是产生的熵。实际路径画成虚线:它不是一系列平衡状态,所以只知道两端。</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "理想压缩机与实际压缩机",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `一个足够大的块,失去 ${X.Q} kJ 后温度仍为 ${X.TH} K。在 ${X.TH} K 放出的热量带走熵 Q/T。`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `一个 ${X.TL} K 的块。同样的热量在较低的温度下到达,带来的熵更多。`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "两块之间的杆在 500 K 的温差下传递热量。这个温差就是不可逆性:熵产生在杆里。", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "到目前为止传递的热量。", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "每个块的熵变,Q/T。冷块增加的比热块减少的多。", facts: s => [["热块的 ΔS", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["冷块的 ΔS", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "产生的熵:两个块合在一起的总变化,即一个孤立系统。如第二定律所要求,为正。", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "一个处于大气压下的敞口锅。水沸腾期间,温度保持在饱和温度。", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg 水在恒温恒压下由液体变成蒸气。", facts: s => [["干度 x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "加入的热量,全部在同一温度下:Δs = q/T。", facts: s => [["到目前为止的 q", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "水的饱和域在 T–s 图上的样子。它的左边是压缩液体,右边是过热蒸气,里面是混合物。", facts: () => [["临界点", "647.1 K, s = 4.407"]] },
  boilLine: { text: "在 1 atm 下沸腾:一条横穿饱和域的水平线,从饱和液体到饱和蒸气。", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "路径下的面积,即 T 乘以 Δs,就是可逆过程中加入的热量。", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} of ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "此刻的状态,在 99.97 °C 的线上。", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "底边下方的面积:放给冷源的热量。", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "矩形内部的面积:吸热减去放热,即循环的净功。", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "T–s 图上的卡诺循环:等温线水平,等熵线竖直。热量只在水平边上穿过。", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "此刻的状态,按顺时针方向走:这是一个动力循环。", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "一千克空气,按比热为常数的理想气体处理。", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "先在等压下加热气体,然后保持温度不变压缩它。", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "在 100 kPa 下加热" : "在 500 K 下压缩"]] },
  isobars: { text: "T–s 图上的等压线。在同一温度下,压强高的熵较低。", facts: () => [["固定 T 处的间隔", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "加热使熵增加;等温压缩(同时冷却)使熵减少一部分。无论走哪条路径,净变化相同。", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "此刻的状态,在 T–s 图上。", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "空气在没有传热、没有摩擦的情况下被压缩:它的熵保持不变,温度升高。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "一个无摩擦的活塞,缓慢移动。", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "绝热层:没有热量穿过,所以过程是绝热的。", facts: () => [['Q', '0']] },
  isentrope: { text: "空气等熵压缩时温度随压强的变化:T 按 P^0.286 上升。", facts: () => [["T₂ at 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "同样的压强升高,但在恒温下进行,过程中需要冷却。", facts: () => [['T', "300 K"]] },
  inow: { text: "此刻的状态。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "入口和出口压强。两台压缩机都从状态 1 开始,终止于 800 kPa 等压线。", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "等熵压缩机:沿 T–s 图笔直向上。", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "实际压缩机,η_C = 0.85:它终止时温度更高、熵更大。画成虚线,因为两端之间的状态不是平衡状态。", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "每千克的功:理想的与实际的。它们的比值就是等熵效率。", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
