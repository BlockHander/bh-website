// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "第 5 章", title: "相图", sub: "杠杆定律、共晶与钢",
    body: `<p class="lede">把铜和镍一起熔化再冷却。有一阵子,锅里同时有固体和液体,而且它们的成分并不相同。相图能准确说明里面有什么。</p>
<p>图中冷却一种铜–镍合金。它的点(红色)在相图中下降;当穿入中间区域时,固体晶粒出现在液体中(右边的圆盘,是显微镜下的视野),并长大直到液体消失。</p>
<p><b>相图</b>标出在每个温度和成分下哪些相是稳定的。从中可以读出存在哪些相、每个相由什么组成,以及每个相有多少。这三个答案决定显微组织,而显微组织决定性能。本章解读三种相图:完全互溶的合金(铜–镍)、带共晶的合金(铅–锡,焊料),以及最重要的一种,铁–碳相图,即钢的相图。</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "一种合金冷却穿过相图",
  },
  {
    kicker: '5.1', title: "相与溶解度", sub: "能溶解多少,以及什么是相",
    body: `<p class="lede">把糖搅进水里,起初它全部溶解。超过某个点后,多余的糖沉在底部。这个点就是<b>溶解度极限</b>。</p>
<p><b>组元</b>是构成合金的纯物质(铜和镍;糖和水)。<b>相</b>是系统中均匀的一部分,结构和成分处处相同,并由边界与其他相隔开。糖浆是一个相;底部有固体糖的糖浆是两个相。</p>
<p>溶解度极限取决于温度。蔗糖在水中,20 °C 时溶解到 ${f(M.SUGAR20, 1)} wt%,100 °C 时溶解到 ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt%(红线)。图中冷却一份 72 wt% 的混合物:在这条线之上它全是糖浆,一旦冷却到约 ${f(M.SUGAR_72, 0)} °C 以下,固体糖就会析出。</p>
<p>当系统的自由能降到最低、且不随时间变化时,它处于<b>平衡</b>。相图表示平衡;而实际加工往往进行得太快,达不到平衡,这一点会在 5.9 的钢中再次出现。</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "糖在水中的溶解度极限",
  },
  {
    kicker: '5.2', title: "同晶系", sub: "铜和镍可以按任意比例混合",
    body: `<p class="lede">铜和镍无论在液态还是固态都能完全互溶。两者都是 FCC,原子大小几乎相同,电负性和价态也相近(第 2 章的休姆–罗瑟里规则)。像它们这样、在整个范围内只有一个固相的相图,称为<b>同晶</b>相图。</p>
<p>温度沿侧边向上,成分沿底边,从纯铜(熔点 ${C.tmCu} °C)到纯镍(${C.tmNi} °C)。两条线把它分成几个区域:</p>
<ul><li>在<b>液相线</b>之上,合金全是液体,L;</li>
<li>在<b>固相线</b>之下,它全是固体 α,一种置换固溶体;</li>
<li>在两者之间(红色),固体和液体共存:α + L。</li></ul>
<p>纯金属在一个温度熔化;合金则在一个温度范围内熔化。图中 ${C.c0} wt% Ni 的合金在约 ${f(M.CUNI_TL, 0)} °C 开始凝固,即与液相线相交处,在约 ${f(M.CUNI_TS, 0)} °C 完全凝固,即在固相线处。</p>
<p>缓慢冷却时,每个晶粒在长大过程中通过扩散使自己的成分均匀。快速冷却时,晶粒中心比边缘含更多的镍:这是<b>枝晶偏析</b>(coring)组织,再加热时它可能在晶界处提前熔化。</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "铜–镍相图",
  },
  {
    kicker: '5.3', title: "杠杆规则", sub: "每个相由什么组成,各有多少",
    body: `<p class="lede">在单相区,答案很简单:这个相的成分就是合金的成分。在两相区,画一条<b>连接线</b>。</p>
<p>连接线是在所关心的温度下横穿两相区的水平线。它与两侧边界相交的位置,读出两个相的成分(蓝色)。对 ${C.c0} wt% Ni 的合金在 ${C.tie} °C 时,液相含 <i>C</i><sub>L</sub> = ${C.cL} wt% Ni,固相含 <i>C</i><sub>α</sub> = ${C.cA} wt% Ni。</p>
<p>各相的量由<b>杠杆定律</b>得出。把连接线看作一根在合金成分 <i>C</i><sub>0</sub> 处平衡的杠杆:每个相的分数,等于<i>对侧</i>杠杆的长度除以整个长度。</p>
<div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
<p>所以在 ${C.tie} °C 时,合金按质量计有 ${pc(M.CUNI_W.a)} 是液体,${pc(M.CUNI_W.b)} 是固体。这条定律来自每种元素的守恒:两个相中的镍加起来必须等于合金中的镍。</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "1250 °C 时的连接线",
  },
  {
    kicker: '5.4', title: "二元共晶系", sub: "铅和锡,以及焊料",
    body: `<p class="lede">铅和锡在固态下不能完全互溶。铅能溶解一点锡(α 相),锡能溶解一点铅(β),两者之间的固体是这两相的混合物。</p>
<p>铅–锡相图有三个单相区(L、α、β)和三个两相区(α + L、β + L、α + β)。<b>固溶度线</b>界定每种固体最多能溶解多少:α 在 ${P.tE} °C 时最多含 ${P.aMax} wt% Sn,冷却时更少。</p>
<p>液相线从两个熔点(铅 ${P.tmPb} °C,锡 ${P.tmSn} °C)下降,在<b>共晶点</b>(红色)相交,成分为 ${P.cE} wt% Sn,温度为 ${P.tE} °C。这个成分的液体在一个温度凝固,低于任一种金属的熔点,并同时凝固成两种固体:</p>
<div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
<p>这种低而尖锐的熔点,就是铅–锡焊料做成接近共晶成分的原因。</p>
<p><b>例题。</b>一种 ${X.c0} wt% Sn 的合金在 ${X.t} °C 时位于 α + β 区。连接线给出 <i>C</i><sub>α</sub> = ${X.cA} 和 <i>C</i><sub>β</sub> = ${X.cB} wt% Sn,所以</p>
<div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "铅–锡相图",
  },
  {
    kicker: '5.5', title: "共晶显微组织", sub: "层片与初生晶粒",
    body: `<p class="lede">在共晶点,液体同时变成成分差别很大的两种固体。铅和锡原子只需移动很短的距离,所以两种固体并排长成薄薄的交替层片:<b>共晶组织</b>。</p>
<p>锡含量低于共晶成分的合金(<b>亚共晶</b>)冷却的过程不同。跟着图中 ${X.c0} wt% Sn 的合金走:</p>
<ul><li>在约 ${f(M.liqA(X.c0), 0)} °C 以上它全是液体;</li>
<li>穿过液相线时,α 晶粒开始形成(红色)。随着它们长大,周围的液体含锡更多,沿液相线向共晶点滑下;</li>
<li>刚高于 ${P.tE} °C 时,剩余的液体具有共晶成分,在 ${P.tE} °C 时全部凝固成 α 和 β 的层片。</li></ul>
<p>结果是被共晶包围的<b>初生 α</b>(也叫先共晶 α)。刚高于共晶温度时,用杠杆定律可得各自的量,取 ${P.aMax} 和 ${P.cE} wt% Sn 为两端:</p>
<div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
<p>含锡比共晶多的合金(<b>过共晶</b>)的过程相同,只是初生相是 β。</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "共晶中的初生 α",
  },
  {
    kicker: '5.6', title: "铁–碳系", sub: "铁素体、奥氏体和渗碳体",
    body: `<p class="lede">钢和铸铁是含碳的铁。它们的相图是工程中最重要的相图。</p>
<p>纯铁加热时会改变晶体结构:到 ${F.a3Fe} °C 为 BCC 的<b>铁素体</b>(α),到 ${F.d} °C 为 FCC 的<b>奥氏体</b>(γ),再到熔点 ${F.tmFe} °C 又是 BCC 的 δ 铁素体。碳进入铁原子之间的空隙(间隙),在 FCC 奥氏体中(${F.tEt} °C 时最多 ${F.gMax} wt% C)比在 BCC 铁素体中(${F.tEd} °C 时最多 ${F.aMax} wt%)容纳得多得多。</p>
<p>超出铁所能溶解的碳会形成<b>渗碳体</b>,即碳化铁 Fe<sub>3</sub>C,含 ${F.cFe3C} wt% C:非常硬而脆。相图从纯铁画到 Fe<sub>3</sub>C,并有两个不变点:</p>
<ul><li>一个<b>共晶</b>,在 ${F.cEt} wt% C 和 ${F.tEt} °C:L → γ + Fe<sub>3</sub>C;</li>
<li>一个<b>共析</b>(红色),在 ${F.cEd} wt% C 和 ${F.tEd} °C:γ → α + Fe<sub>3</sub>C。这里是一种<i>固体</i>变成另外两种固体。</li></ul>
<p>含碳最多 ${F.gMax} wt% 的铁合金是<b>钢</b>(多数含碳不到 1 wt%);含碳从 ${F.gMax} 到 ${F.cFe3C} wt% 的是<b>铸铁</b>。</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "铁–碳化铁相图",
  },
  {
    kicker: '5.7', title: "珠光体", sub: "钢中的共析反应",
    body: `<p class="lede">把含碳恰好 ${F.cEd} wt% 的钢冷却通过 ${F.tEd} °C,它的奥氏体会同时变成两个相,呈片层状。</p>
<p>含 ${F.cEd} wt% C 的奥氏体变成几乎不含碳(${F.aMax} wt%)的铁素体和含 ${F.cFe3C} wt% 的渗碳体。碳必须自己分拣开,它通过生长前沿处的短距离跳跃来做到:交替的铁素体片层(纸色)和渗碳体片层(红色)一起长入奥氏体。这种层状组织就是<b>珠光体</b>;在显微镜下它像珍珠母一样闪烁。</p>
<p>跨过共析点的杠杆定律给出它的组成:</p>
<div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
<p>大约 ${pc(1 - M.PEARL_C)} 是铁素体,所以铁素体片层比渗碳体片层厚约八倍。珠光体把有延性的铁素体与硬的渗碳体结合在一起:比铁素体强,比渗碳体更有延性。缓慢冷却时形成厚片层(粗珠光体);较快时形成薄片层(细珠光体),更强也更硬。</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "珠光体长入奥氏体",
  },
  {
    kicker: '5.8', title: "亚共析钢与过共析钢", sub: "先共析铁素体或渗碳体,然后是珠光体",
    body: `<p class="lede">大多数钢的含碳量低于共析成分。它们先形成一些铁素体,然后形成珠光体。</p>
<p>跟着图中 ${M.FEC_C0} wt% C 的钢走。在约 ${f(M.a3At(M.FEC_C0), 0)} °C 以上全是奥氏体,它穿入 α + γ 区:铁素体晶粒在奥氏体晶界处形成(红色),剩余的奥氏体含碳更多。刚高于 ${F.tEd} °C 时,这些奥氏体含 ${F.cEd} wt% C,在 ${F.tEd} °C 时变成珠光体。最先形成的铁素体就是<b>先共析铁素体</b>。</p>
<p>各相的量,由刚低于 ${F.tEd} °C 时的杠杆定律得到:</p>
<div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
<p>把所有铁素体(包括珠光体中的)与所有渗碳体对比,一条从 ${F.aMax} 到 ${F.cFe3C} wt% C 的连接线给出 ${pc(M.TOT_A)} 的铁素体和 ${pc(M.TOT_C)} 的渗碳体。</p>
<p>含碳超过 ${F.cEd} wt% 的<b>过共析</b>钢,先沿奥氏体晶界形成<b>先共析渗碳体</b>。在 ${M.FEC_C1} wt% C 时,它占钢的 (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)},其余变成珠光体。碳越多,渗碳体越多:更硬更强,延性更差。</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "先共析铁素体与珠光体",
  },
  {
    kicker: '5.9', title: "钢的热处理", sub: "时间、温度与马氏体",
    body: `<p class="lede">相图说明的是给了足够时间会形成什么。热处理的要点就是不给它时间。</p>
<p><b>等温转变图</b>(TTT,即时间–温度–转变)的做法是:把小块奥氏体试样淬到某一温度,在那里保温,并记录转变所需的时间。在对数时间刻度上,开始曲线(红色)和结束曲线呈 C 形。刚低于 ${M.TTT.tE} °C 时转变很慢,因为转变的驱动力很小;在低温时转变很慢,是因为碳扩散得慢。在两者之间的<b>鼻尖</b>处最快。(这里的曲线是假设的,形状像共析钢的。)</p>
<ul><li>保持在鼻尖之上(红色路径,${M.HOLD.t} °C),奥氏体变成<b>粗珠光体</b>;保持在刚高于鼻尖处,则变成<b>细珠光体</b>。</li>
<li>保持在鼻尖之下,它变成<b>贝氏体</b>:带有渗碳体颗粒的细小铁素体针。</li>
<li><b>淬火</b>越过鼻尖(蓝色)到 <i>M</i><sub>s</sub> 以下,就没有时间扩散。FCC 奥氏体切变成<b>马氏体</b>,一种体心四方的铁,所有的碳都被困在里面。这种转变不需要扩散,几乎瞬间发生。</li></ul>
<p>马氏体是钢最硬、最强的显微组织,也是最脆的。所以要对它进行<b>回火</b>:重新加热到 250 到 650 °C 之间,细小的渗碳体颗粒在此析出。<b>回火马氏体</b>牺牲一点强度,换来多得多的延性和韧性,大多数高强度钢零件就是这样使用的。</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "等温转变图",
  },
];

export const PLATES = {
  limit: { text: "蔗糖在水中的溶解度极限:每个温度下最多能溶解的量。", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "低于极限:一个相,糖浆。所有的糖都溶解了。", facts: () => [] },
  twophase: { text: "高于极限:两个相,饱和糖浆和固体糖。", facts: () => [] },
  mixture: { text: "一份 72 wt% 糖的混合物,正在冷却。热时是清澈的糖浆,越过极限后析出固体糖。", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["那里的极限", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "铜–镍的液相线(上)和固相线(下),画出经过 1250 °C 教科书连接线的情形。", facts: () => [["Cu 熔点", `${C.tmCu} °C`], ["Ni 熔点", `${C.tmNi} °C`]] },
  alphaL: { text: "两相区 α + L:这里的合金部分是固体,部分是液体。", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `一种含 ${C.c0} wt% 镍的铜合金,从熔体中缓慢冷却。`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "在合金温度下横穿 α + L 的连接线。它的两端给出各相的成分;杠杆定律给出各相的量。", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "显微镜下的合金:固体 α 晶粒(红色)在液体中长大,直到液体用完。", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "铅–锡相图:下降到共晶点的液相线、固相线,以及界定 α 和 β 能溶解多少的固溶度线。", facts: () => [["Pb 熔点", `${P.tmPb} °C`], ["Sn 熔点", `${P.tmSn} °C`], ["α 最大", `${P.aMax} wt% Sn`], ["β 最小", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "共晶点:所有铅–锡合金中最低的熔点。穿过它的等温线,从 α 的溶解度极限延伸到 β 的溶解度极限。", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `5.4 和 5.5 中的 ${X.c0} wt% Sn 合金,从熔体中冷却。`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "显微镜下:初生 α 晶粒(红色),以及在 183 °C 之后围绕它们的共晶,即 α 和 β 的细层片(深色)。", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "铁–碳化铁相图,画成关键点之间的直线;左上角小小的 δ 铁素体区域被省略了。", facts: () => [["α 最大 C", `${F.aMax} wt%`], ["γ 最大 C", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "共析点:这个成分的奥氏体在一个温度变成铁素体和渗碳体。", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "奥氏体(γ)区:溶有碳的 FCC 铁。钢在热处理前先加热进入这个区。", facts: () => [["α ↔ γ,纯 Fe", `${F.a3Fe} °C`], ["γ 最大 C", `${F.gMax} wt%,${F.tEt} °C`]] },
  steel: { text: `一种 ${M.FEC_C0} wt% C 的钢,从奥氏体缓慢冷却。`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "显微镜下:先共析铁素体(红色)最先形成,然后剩余的奥氏体变成珠光体(深色层片)。", facts: () => [["先是铁素体", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "共析成分的奥氏体,刚低于 727 °C,此时它已不再稳定。", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "铁素体片层:几乎不含碳的 BCC 铁。", facts: () => [["在珠光体中", pc(1 - M.PEARL_C)]] },
  cementite: { text: "渗碳体片层,Fe₃C:硬而脆,几乎承载了全部的碳。", facts: () => [["在珠光体中", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "碳原子在生长前沿跳跃很短的距离,从新的铁素体中跑到新的渗碳体中。", facts: () => [] },
  start: { text: "开始曲线:在每个保温温度下,转变何时开始。假设的。", facts: () => [['nose', `${M.TTT.nose} °C,约 ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "结束曲线:转变完成的时间。", facts: () => [] },
  ms: { text: "马氏体开始温度(实线)和完成 90% 的温度(淡线)。假设的数值。", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "共析温度:高于它,奥氏体稳定,什么也不会转变。", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "淬火:冷却得足够快,避开鼻尖,然后降到 M_s 以下。结果是马氏体。", facts: () => [] },
  hold: { text: "冷却到 650 °C 并保温:钢先越过开始曲线,再越过结束曲线,变成粗珠光体。", facts: () => [["之后开始", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["之后完成", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
