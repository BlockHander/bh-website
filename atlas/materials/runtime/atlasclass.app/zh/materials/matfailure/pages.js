// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "第 4 章", title: "强化与失效", sub: "滑移、断裂、疲劳与蠕变",
    body: `<p class="lede">一条一毫米长的裂纹,就能让一块额定承载远大于实际载荷的板材失效。这是为什么?</p>
<p>力线穿过受载的板,就像水流过水道。裂纹是力线无法越过的缺口,所以力线在裂纹两端(红色)挤在一起,那里的应力远高于板整体承受的应力。图中拉着一块带尖锐裂纹的板。</p>
<p>本章分为两部分。第一部分讲金属如何通过滑移发生塑性变形,以及工程师让滑移更困难的方法:细化晶粒、合金化、冷加工,还有加热如何消除冷加工的影响。第二部分讲材料如何破坏:断裂与裂纹处的应力、断裂韧性、冲击试验与韧脆转变、反复载荷下的疲劳,以及高温下的蠕变。</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "裂纹周围的力线",
  },
  {
    kicker: '4.1', title: "滑移系", sub: "位错运动所在的面和方向",
    body: `<p class="lede">金属通过<b>滑移</b>发生塑性变形:整层原子在彼此之上滑动,一次一条位错(第 2 章)。图中拉伸一块单晶,它的各层沿一个倾斜的面滑动。</p>
<p>滑移并不发生在任意平面上。它偏好原子排列最密的面,并且在这些面内沿原子排列最密的方向,那里原子要走的步子最短。一个面加上其中的一个方向,就是一个<b>滑移系</b>。</p>
<table class="data"><tr><th>结构</th><th>例子</th><th>滑移面</th><th>滑移方向</th><th>滑移系数</th></tr>
${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
<p>FCC 和 BCC 金属有 12 个或更多滑移系(BCC 还可在其他面上滑移),所以几乎任何取向的晶粒都有一个现成的滑移系可用:它们通常有延性。HCP 金属只容易在基面上滑移,只有 3 个滑移系,往往更脆。</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "正在滑移的单晶",
  },
  {
    kicker: '4.2', title: "分切应力", sub: "只有沿滑移系方向的那部分载荷在起推动作用",
    body: `<p class="lede">位错在剪切作用下运动,但拉伸试验是沿杆轴直接拉。这个拉力中在滑移系上起剪切作用的部分,就是<b>分切应力</b>:</p>
<div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
<p>φ 是载荷方向与滑移面法线(红色)的夹角,λ 是载荷方向与滑移方向(蓝色)的夹角。乘积 cos φ cos λ 称为<b>施密德因子</b>;它的最大可能值是 ${f(M.SCHMID_MAX, 1)},出现在 φ = λ = 45° 时。当某个滑移系上的 τ<sub><i>R</i></sub> 达到<b>临界分切应力</b> τ<sub>crss</sub>(金属的一种性质)时,滑移开始。</p>
<p><b>例题。</b>一块 BCC 铁单晶沿 [010] 方向受拉,σ = ${S.sigma} MPa。滑移发生在 (110) 面上、[1̄11] 方向,τ<sub>crss</sub> = ${S.crss} MPa。</p>
<div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
<p>这低于 τ<sub>crss</sub>,所以这个载荷不会使晶体滑移。当 σ 达到 τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa 时,滑移开始,这就是这块晶体的屈服强度。</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "施密德角 φ 和 λ",
  },
  {
    kicker: '4.3', title: "晶粒尺寸强化", sub: "晶界阻挡位错",
    body: `<p class="lede">工程师让金属更强的法则:让位错更难运动。第一种方法是细化晶粒。</p>
<p>位错到达晶界时,遇到的是取向不同的晶体:它的滑移面不会延续到对面。位错在晶界处堆积,单位体积中的晶界越多,维持塑性流动所需的应力就越高。许多金属遵循<b>霍尔–佩奇方程</b>:</p>
<div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
<p><i>d</i> 是平均晶粒直径,σ<sub>0</sub> 和 <i>k<sub>y</sub></i> 是该金属的常数。对一种假设的黄铜,σ<sub>0</sub> = ${M.HP.s0} MPa,<i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>,把晶粒从 ${M.HP_D[0] * 1e6} µm 细化到 ${M.HP_D[1] * 1e6} µm,屈服强度就从 ${r0(hp100)} 升到 ${r0(hp10)} MPa(蓝色点)。</p>
<p>与大多数其他强化方法不同,细化晶粒往往还能提高韧性。做法是控制凝固速度,或先塑性变形再热处理(4.5)。</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "屈服强度与晶粒尺寸的关系",
  },
  {
    kicker: '4.4', title: "固溶强化与应变硬化", sub: "合金化与冷加工",
    body: `<p class="lede">阻碍位错还有两种方法:在它的路径上放入外来原子,或者让金属里充满大量位错,使它们互相阻挡。</p>
<p><b>固溶强化。</b>尺寸不同的溶质原子会使周围的晶格产生应变(第 2 章)。位错自身的应变场与溶质的应变场配对后能量降低,所以溶质会聚集在位错处并把它钉住。纯金属几乎总是比它们的合金软:在铜中加入镍,屈服强度和抗拉强度都会提高。</p>
<p><b>应变硬化</b>(冷加工)就是拉伸试验中看到的强化:在远低于熔点的温度下发生塑性变形。变形使位错增多,从退火金属中约 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm 位错线每 mm<sup>3</sup>,增加到重度加工金属中的约 10<sup>${Math.log10(M.RHO.worked)}</sup>,并且位错相互缠结(红色,轧辊之后)。冷加工的多少用截面积的变化来衡量:</p>
<div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
<p><b>例题。</b>一根直径 ${M.CW.d0} mm 的铜杆被拉拔到 ${M.CW.dd} mm。对圆形截面,面积与直径的平方成正比:</p>
<div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
<p>冷加工以牺牲延性为代价换来强度和硬度。</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "冷轧使位错增多",
  },
  {
    kicker: '4.5', title: "回复、再结晶与晶粒长大", sub: "加热消除冷加工的影响",
    body: `<p class="lede">加热冷加工过的金属,它储存的应变能会分三个阶段释放出来。</p>
<p><b>回复。</b>原子更容易扩散,位错重新排列成能量更低的组态,一部分内应力得到松弛。晶粒看起来没变;导电性和导热性恢复。</p>
<p><b>再结晶。</b>新的、无应变的晶粒在变形晶粒中形核(图中红色),并长大直到取代它们。强度和硬度回落到接近退火时的数值,延性恢复。<b>再结晶温度</b>是指约一小时内完成这一过程的温度,通常为以开尔文计熔点的三分之一到二分之一(纯金属约为 0.3,某些合金可达 0.7):</p>
<table class="data"><tr><th>金属</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
<p>铅在室温以下就会再结晶,所以它根本不能在室温下冷加工。在 <i>T<sub>R</sub></i> 以上变形称为<b>热加工</b>:金属始终保持软而有延性。</p>
<p><b>晶粒长大。</b>保持高温更久,大晶粒会吞并小晶粒而长大,以减少晶界总面积。晶粒越大,金属越弱(4.3),所以要控制退火时间。</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "新晶粒取代加工晶粒",
  },
  {
    kicker: '4.6', title: "裂缝", sub: "延性与脆性,以及裂纹处的应力",
    body: `<p class="lede"><b>断裂</b>是在应力作用下分离成几块。它有两种:<b>延性断裂</b>,伴随大量塑性变形和缓慢的裂纹扩展;<b>脆性断裂</b>,变形很小,裂纹迅速扩展。</p>
<p>延性断裂有预兆,并且吸收的能量多得多。延性金属会发生颈缩,颈部内部出现小空洞并连成裂纹,最后一圈金属在约 45° 方向被剪断:这就是<b>杯锥状</b>断口。脆性断裂穿过晶粒(穿晶,沿解理面)或沿晶界(沿晶),断面平整。</p>
<p>脆性材料实测的断裂强度远低于原子键所允许的数值,因为每种真实材料都有微小的缺陷。在长度为 <i>a</i> 的椭圆形裂纹(表面裂纹,或内部裂纹的一半)的尖端,设尖端半径为 ρ<sub><i>t</i></sub>,应力升高到</p>
<div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
<p>其中 σ<sub>0</sub> 是外加应力。对一条假设的、深 ${G.a} mm、尖端半径 ${G.rho * 1000} µm 的表面裂纹,在 ${G.s0} MPa 的应力下,<b>应力集中系数</b>为 <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}:尖端承受 ${r0(M.SIGMA_TIP)} MPa。在延性金属中,尖端会屈服并钝化,从而降低应力集中;在脆性材料中则不能。</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "应力集中在裂纹尖端",
  },
  {
    kicker: '4.7', title: "断裂韧性", sub: "材料能容忍多大的裂纹",
    body: `<p class="lede">每个结构都有裂纹。问题在于它现有的裂纹会不会扩展。<b>断裂韧性</b>回答了这个问题。</p>
<p>当尖端附近的应力超过某个临界水平时,裂纹就会扩展,这给出应力与裂纹长度的一个临界组合:</p>
<div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
<p><i>Y</i> 是接近 1 的数,取决于裂纹和构件的几何形状。对于足够厚、使尖端处材料不能向侧面收缩的板(<b>平面应变</b>),<i>K<sub>c</sub></i> 达到最低值,即<b>平面应变断裂韧性</b> <i>K</i><sub>Ic</sub>,这是材料的一种性质:</p>
<table class="data"><tr><th>材料</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
<p><b>例题。</b>一块宽板由一种假设的铝合金制成,<i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m,σ<sub><i>y</i></sub> = ${K.sy} MPa,设计承受其屈服强度的 ${r0(K.frac * 100)}%,即 ${f(K.s, 1)} MPa,<i>Y</i> = ${K.Y}。它能容忍的最长表面裂纹:</p>
<div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
<p>在图上,<i>a<sub>c</sub></i> 左边的裂纹在设计应力下是安全的(蓝色);更长的裂纹会扩展。检测必须找出所有比这更短的裂纹。</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "临界裂纹长度",
  },
  {
    kicker: '4.8', title: "冲击试验", sub: "夏比试验与韧脆转变",
    body: `<p class="lede">有些钢在拉伸试验中能弯曲,在寒冷的日子里受到撞击却会碎裂。冲击试验能发现这一点。</p>
<p>在<b>夏比试验</b>中,一个重摆从高度 <i>h</i><sub>0</sub> 释放,摆下来,在弧线底部打断一根带缺口的试样。试样吸收的能量就是摆损失的能量:摆只升到 <i>h<sub>f</sub></i>。</p>
<div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
<p>对一个假设的 ${CH.m} kg 摆锤,从 ${CH.h0} m 落下,打断试样后升到 ${M.CH_HF} m,<i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J。</p>
<p>在许多温度下重复试验,就得到右边的曲线。BCC 金属(包括低强度钢)表现出<b>韧脆转变</b>:高于某个温度范围时韧,低于它时脆。铝和铜合金等 FCC 金属始终保持延性,没有转变。第二次世界大战期间,焊接钢船在冷水中断成两截,因为它们的钢处于转变温度以下。结构必须在转变温度以上工作。</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "夏比摆锤与转变曲线",
  },
  {
    kicker: '4.9', title: "疲劳", sub: "反复载荷下的失效",
    body: `<p class="lede">把回形针来回弯折,它会在一个本来能轻松承受一次的载荷下折断。这就是<b>疲劳</b>,约 90% 的金属失效都由它引起,而且常常毫无预警。</p>
<p>波动的应力由它的最大值和最小值描述,由此得到<b>平均应力</b>、<b>应力范围</b>、<b>应力幅</b>和<b>应力比</b>:</p>
<div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
<p>对图中假设的循环,σ<sub><i>max</i></sub> = ${FT.smax} MPa,σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa:σ<sub><i>m</i></sub> = ${FT.sm} MPa,σ<sub><i>r</i></sub> = ${FT.sr} MPa,σ<sub><i>a</i></sub> = ${FT.sa} MPa,<i>R</i> = ${f(FT.R, 1)}。</p>
<p>在许多应力幅下做试验,得到 <b>S–N 曲线</b>:应力幅对断裂循环次数,横轴为对数刻度。钢和钛会趋于平缓,达到<b>疲劳极限</b>(这里为 ${M.SN.steel.limit} MPa,在约 ${f(steelKnee / 1e6, 1)} 百万次循环附近达到):低于它们就不会因疲劳而失效。铝和铜合金没有疲劳极限,所以用设定寿命下的<b>疲劳强度</b>来表示,这里是 10<sup>8</sup> 次循环时的 ${r0(M.AL_S)} MPa。(两条曲线都是假设的。)</p>
<p>疲劳裂纹始于表面缺陷或应力集中处,每个循环扩展一点,留下海滩纹和疲劳辉纹,然后剩余截面迅速断裂。光滑的表面、圆角和表面压应力(喷丸)都能延长疲劳寿命。</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "应力循环与两条 S–N 曲线",
  },
  {
    kicker: '4.10', title: "蠕变", sub: "高温下在恒定载荷下缓慢伸长",
    body: `<p class="lede">涡轮叶片、蒸汽管道和锅炉部件在高温下承受恒定载荷,并缓慢伸长。这种随时间变化的变形就是<b>蠕变</b>。对金属来说,它在高于以开尔文计熔点的约 0.4 时才重要。</p>
<p>让一根热杆承受恒定载荷,画出应变随时间变化的图:这就是<b>蠕变曲线</b>。在瞬间的弹性伸长之后,有三个阶段:</p>
<p><b>第一阶段</b>蠕变:速率下降,因为应变硬化快于回复。<b>第二阶段</b>(稳态)蠕变:硬化与回复平衡,速率恒定;这是最长的阶段,它的斜率,即<b>稳态蠕变速率</b>,是长寿命部件的主要设计数值。<b>第三阶段</b>蠕变:随着空洞出现、晶界分离或杆发生颈缩,速率上升,最后以<b>断裂</b>告终。</p>
<p>对图中假设的合金,稳态速率为每小时 ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup>,大约 ${r0(M.CREEP_TF)} 小时后断裂。提高应力或温度都会提高稳态速率并缩短断裂寿命。抗蠕变合金利用高熔点、固溶体、细小的析出相,以及粗大晶粒或单晶(可滑动的晶界更少)。</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "蠕变试验及其曲线",
  },
];

export const PLATES = {
  plate: { text: "一块两端受拉的板。远离裂纹处,应力就是载荷除以面积。", facts: () => [["外加应力", 'σ₀']] },
  crackline: { text: "一条垂直于载荷方向的尖锐内部裂纹,长 2a。应力集中在它的两端。", facts: () => [['length', '2a'], ["尖端半径", 'ρ_t']] },
  flow: { text: "本来会穿过裂纹的力线必须绕过它,在尖端处聚集在一起。", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "远离裂纹的力线,间隔均匀:那里的应力就是外加应力。", facts: () => [['stress', 'σ₀']] },
  load: { text: "板上的拉伸载荷。", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × 满载荷`]] },
  tips: { text: "裂纹尖端,应力最高的地方。对 4.6 的裂纹,它是外加应力的 2(a/ρ_t)^½ 倍。", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m,σ₀ =" + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "一块沿轴线受拉的单晶。它通过各层沿同一组滑移面相互滑动而变形。", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} / 满量程`]] },
  slipband: { text: "滑移方向:每一层沿其滑移面向这个方向运动,即密排方向。", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "沿晶体轴线的拉伸载荷。", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "载荷轴(黑色)、与它成 φ 角的滑移面法线(红色),以及与它成 λ 角的滑移方向(蓝色)。", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["施密德因子", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "一种假设黄铜的霍尔–佩奇直线:屈服强度随晶粒尺寸的平方根倒数上升。", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["当前 d", `${r0(1e6 / x ** 2)} µm`], ["当前 σ_y", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "同一种黄铜的两种晶粒尺寸。", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "两个轧辊在室温下把板坯压薄:冷轧。", facts: () => [] },
  slab: { text: "轧辊前后的板坯。它的体积不变,所以变薄的同时变长。", facts: () => [["圆杆示例的 %CW", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "位错:退火金属中很少,轧制后很多。它们相互妨碍,所以加工后的金属更难继续变形。", facts: () => [['annealed', "约 10⁵ mm/mm³"], ["重度加工", "约 10¹⁰ mm/mm³"]] },
  worked: { text: "冷加工的晶粒,被轧制压扁,充满位错。", facts: () => [] },
  newgrains: { text: "新的、无应变的晶粒在加工过的金属中形核并长大,直到取代它。保持更久,它们会粗化。", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "晶粒长大" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "每种长度的裂纹开始扩展时的应力,对应 4.7 的假设板。", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["当前 a", `${f(a * 1000, 1)} mm`], ["当前 σ_c", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "设计应力,屈服强度的一部分。", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "临界裂纹长度:在设计应力下,这么长的裂纹会扩展。", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "摆锤:从 h₀ 释放,打断试样后摆到 h_f。它损失的能量用于打断试样。", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "一根带 V 形缺口的方形试样,放在两个支座上,在缺口的对面被撞击。", facts: () => [] },
  dbtt: { text: "一种假设的 BCC 钢的冲击能量与温度的关系:温暖时高而有延性,寒冷时低而脆。", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["当前 T", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "一种假设的 FCC 铝合金:在每个温度下都吸收中等的能量,没有转变。", facts: () => [] },
  snsteel: { text: "一种假设的钢的应力幅与断裂循环次数的关系。低于疲劳极限,它永远不会因疲劳而失效。", facts: () => [["疲劳极限", `${M.SN.steel.limit} MPa`], ["达到限值于", `${f(steelKnee / 1e6, 1)} × 10⁶ 次循环`]] },
  snal: { text: "一种假设的铝合金:它的曲线不断下降,所以在任何应力幅下最终都会失效。", facts: () => [["10⁸ 次循环时", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "三个循环中的应力,在拉伸最大值与压缩最小值之间变化。", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "一根在高温下挂着重物的杆。在恒定载荷下它不断伸长。", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "一种假设合金的应变与时间的关系:快速的第一阶段、漫长的笔直的第二阶段、第三阶段,然后断裂。", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "稳态蠕变速率,即第二阶段的斜率。", facts: () => [['ε̇_s', `每小时 ${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴`]] },
};
