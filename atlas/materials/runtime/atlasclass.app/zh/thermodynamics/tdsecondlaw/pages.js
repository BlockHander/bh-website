// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "第 5 章", title: "第二定律", sub: "热机、制冷机与卡诺",
    body: `
      <p class="lede">第一定律说能量守恒,但没有说过程朝哪个方向进行。一杯热咖啡在房间里会变凉,却从不会自己重新变热,尽管那样同样符合能量守恒。<b>热力学第二定律</b>说明了方向,以及任何过程最多能给出多少有用功。</p>
      <p>它最尖锐的推论与热机有关。发电厂的炉子提供 ${M.ENG.QH} MW 的热量。其中 ${M.ENG.W} MW 变成功;另外 ${M.ENG_QL} MW 必须排入河流或空气。无论设计多么巧妙,都不能避免排出一部分:第二定律使低温热源与高温热源同样必不可少。</p>
      <p>本章陈述热机和制冷机的第二定律,区分可逆过程与实际过程,并找出性能的绝对极限:卡诺效率,它只取决于两个温度。</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "一台热机",
  },
  {
    kicker: '5.1', title: "热机与开尔文–普朗克表述", sub: "没有循环能把全部热量变成功",
    body: `
      <p class="lede"><b>热源(热能库)</b>是大到从中取热或向其放热都不改变其温度的物体:大气、湖泊、保持恒温的炉子。<b>热机</b>是在两个热源之间循环工作的装置:</p>
      <ol><li>它从温度为 <i>T</i><sub>H</sub> 的高温热源吸收热量 <i>Q</i><sub>H</sub>;</li><li>把其中一部分变成功 <i>W</i><sub>net,out</sub>;</li><li>把其余的 <i>Q</i><sub>L</sub> 排给温度为 <i>T</i><sub>L</sub> 的低温热汇;</li><li>然后重复。</li></ol>
      <p>在一个循环中 Δ<i>U</i> = 0,所以 <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>。<b>热效率</b>是变成功的热量所占的比例:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>例。</b>发电厂:η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%,它排出的热量 <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW。</p>
      <p>热机能不排出任何热量吗?第二定律的<b>开尔文–普朗克表述</b>说不能:<i>任何在循环中工作的装置,不可能只从单一热源吸热并输出净功。</i>每台热机都必须向较低温度的热汇排热,所以没有热机的 η 能达到 100%。</p>
      <p>这是一个实验事实:从来没有人造出违背它的装置,每次尝试,即<b>第二类永动机</b>,最终都被发现藏着一个隐蔽的热汇或隐蔽的错误。</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "可能与不可能的热机",
  },
  {
    kicker: '5.2', title: "制冷机、热泵与克劳修斯表述", sub: "把热量送到高处需要功",
    body: `
      <p class="lede">热量会自发地从热处流向冷处。要使它反向流动,需要一台装置和功。<b>制冷机</b>利用功 <i>W</i><sub>net,in</sub> 从低温空间取走热量 <i>Q</i><sub>L</sub>,并向较暖的环境排出 <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub>。<b>热泵</b>是同一台机器,目的不同:输送 <i>Q</i><sub>H</sub> 来给房屋供暖。</p>
      <p>它们的性能用<b>性能系数</b>表示,即你想要的与你付出的之比:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>与效率不同,COP 可以大于 1,而且通常如此。</p>
      <p><b>例。</b>一台制冷机以 ${M.FR.QL} W 的速率从食品室取走热量,同时消耗 ${M.FR.W} W 的电功率。COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)},它向厨房排出 ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W。作为热泵运行时,同一台机器的 COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}。</p>
      <p>第二定律的<b>克劳修斯表述</b>:<i>不可能制造出一种在循环中工作、除了把热量从低温物体传到高温物体外不产生其他效果的装置。</i>制冷机需要它的压缩机。两种表述是等价的:违背其中一个的装置,可以与普通热机或制冷机组合起来违背另一个。</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "一台制冷机",
  },
  {
    kicker: '5.3', title: "可逆过程与不可逆过程", sub: "没有任何实际过程能达到的理想",
    body: `
      <p class="lede"><b>可逆过程</b>可以反向进行,使系统和环境都精确地回到起点,不在任何地方留下痕迹。每个实际过程都是<b>不可逆</b>的。</p>
      <p>造成不可逆性的原因,称为<b>不可逆因素</b>,无处不在:</p>
      <ul><li><b>摩擦</b>,它把功变成内能;</li><li><b>有限温差下的传热</b>;</li><li>气体向真空或较低压强的<b>无约束膨胀</b>;</li><li>不同物质的<b>混合</b>;</li><li>电阻、非弹性形变、化学反应。</li></ul>
      <p>图中的木块,质量 ${M.SLIDE.m} kg,以 ${M.SLIDE.V} m/s 滑行,很快就会停下:它的 ${f(M.SLIDE_KE, 0)} J 动能变成了木块和地面的内能,二者略微变热。能量守恒。但相反的过程,即地面变冷、它的能量把木块重新推回原来的速度,却从不会发生。要使木块复原,你必须从外部提供 ${f(M.SLIDE_KE, 0)} J 的功,而地面仍然是热的:环境留下了变化。</p>
      <p>可逆过程是一种理想化,只能由非常缓慢、无摩擦、驱动差异趋于零的过程来逼近。它们之所以重要,是因为它们是最好的:可逆热机输出最多的功,可逆压缩机消耗最少的功。<b>内可逆</b>过程在系统内部没有不可逆因素;<b>完全可逆</b>过程在环境中也没有。</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "只朝一个方向进行的过程",
  },
  {
    kicker: '5.4', title: "卡诺循环", sub: "完全可逆的热机",
    body: `
      <p class="lede">最好的热机运行由四个可逆过程组成的循环,由萨迪·卡诺于 1824 年提出。让它在活塞气缸中运行:</p>
      <ol><li><b>1→2,<i>T</i><sub>H</sub> 下的可逆等温膨胀。</b>气缸放在高温热源上;气体缓慢膨胀,保持在 <i>T</i><sub>H</sub>,吸收 <i>Q</i><sub>H</sub>。</li>
      <li><b>2→3,可逆绝热膨胀。</b>放在绝热层上,气体继续膨胀,从 <i>T</i><sub>H</sub> 冷却到 <i>T</i><sub>L</sub>。</li>
      <li><b>3→4,<i>T</i><sub>L</sub> 下的可逆等温压缩。</b>放在低温热源上,气体被压缩,排出 <i>Q</i><sub>L</sub>。</li>
      <li><b>4→1,可逆绝热压缩。</b>再次放在绝热层上,压缩使它重新升温到 <i>T</i><sub>H</sub>。</li></ol>
      <p><b>例。</b>1 kg 空气在 <i>T</i><sub>H</sub> = ${C.TH} K 和 <i>T</i><sub>L</sub> = ${C.TL} K 之间,等温膨胀,比体积从 ${f(C.v1, 2)} 到 ${f(C.v2, 2)} m³/kg。对于恒定 <i>T</i> 下的理想气体,<i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>),在绝热线上 <i>Tv</i><sup><i>k</i>−1</sup> 为常数,这使得 <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>这恰好是 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}。反向运行时,每个箭头都反转,它就变成<b>卡诺制冷机</b>。</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "卡诺循环",
  },
  {
    kicker: '5.5', title: "卡诺定理", sub: "由两个温度决定的极限",
    body: `
      <p class="lede">从第二定律可以推出两条<b>卡诺定理</b>:</p>
      <ol><li>不可逆热机的效率总是低于在相同两个热源之间工作的可逆热机。</li><li>在相同两个热源之间工作的所有可逆热机效率相同。</li></ol>
      <p>所以可逆热机的效率只取决于热源的温度,这就定义了<b>热力学(开尔文)温标</b>:<i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>。由此,可能达到的最佳性能是</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>温度始终用开尔文。升高 <i>T</i><sub>H</sub> 或降低 <i>T</i><sub>L</sub> 都会提高极限,这就是发电厂追求更高蒸汽温度的原因。</p>
      <p><b>例。</b></p>
      <ul><li>在 ${M.EX_ENG.TH} K 和 ${M.EX_ENG.TL} K 之间工作的热机:最多 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%。</li>
      <li>在 ${M.EX_FR.TH} °C 的厨房里,${M.EX_FR.TL} °C 的制冷机:COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}。</li>
      <li>室外 ${M.EX_HP.TL} °C 时,把房屋保持在 ${M.EX_HP.TH} °C 的热泵:COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}。</li>
      <li>一位发明家声称有一台热机,从 ${M.CLAIM.TH} K 的热源吸收 ${M.CLAIM.QH} kJ,向 ${M.CLAIM.TL} K 排热,输出 ${M.CLAIM.W} kJ:η = ${f(100 * M.CLAIM_ETA, 0)}%,高于 ${f(100 * M.CLAIM_MAX, 0)}% 的极限。不可能。</li></ul>
      <p>实际机器远远达不到这些极限,但极限告诉工程师还剩多少空间。</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "卡诺效率",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "高温热源:炉子或反应堆。它提供热量,而自身温度不变。", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "低温热源:河流、湖泊、大气。它吸收排出的热量。", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "热机循环运行,所以不储存能量:每个循环中,输入的热量 = 输出的功 + 排出的热量。", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "能量流以流线表示:每输入 100 份热量,38 份变成功,62 份被排出。", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "一台把单一热源的全部热量变成功、不排出任何热量的热机。开尔文–普朗克表述说它不可能存在。", facts: () => [["声称的 η", '100%'], ['status', "违背热力学第二定律"]] },
  kitchen: { text: "温暖的环境。制冷机背后的冷凝盘管向其中排热。", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "冷的食品室,从中取走热量。", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "制冷机:由压缩机的功驱动的循环,把热量从冷处送到热处。", facts: () => [['COP_R', f(M.COP_R, 1)], ["作为热泵时的 COP", f(M.COP_HP, 1)]] },
  rflows: { text: "取走的热量加上输入的功,等于排出的热量:Q_H = Q_L + W。", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "一台不输入功、就把热量从冷处送到热处的装置。克劳修斯表述说它不可能存在。", facts: () => [["输入的 W", '0'], ['status', "违背热力学第二定律"]] },
  floor: { text: "木块与地面之间的摩擦把木块的动能变成内能,使二者都略微变热。", facts: s => [["至今耗散的能量", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `一个 ${M.SLIDE.m} kg 的木块,以 ${M.SLIDE.V} m/s 的速度发出。`, facts: () => [["起始时的 KE", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "相反的过程:温热的地面冷却,把木块推回去。它符合能量守恒,但从不会发生:摩擦是一种不可逆因素。", facts: () => [['observed', 'never']] },
  kebars: { text: "动能降为零;内能增加同样的量。", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J,守恒`]] },
  gas: { text: "一千克空气,即工质。它的温度在等温线上保持不变,在绝热线上变化。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "一个无摩擦的活塞,移动得足够慢,使气体经过的都是平衡态。", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "气缸在等温膨胀时放在高温热源上,绝热过程时放在绝热层上,等温压缩时放在低温热源上。", facts: s => [['now', ["高温热源", 'insulation', "低温热源", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "两条等温线(T_H 处为红,T_L 处为蓝)和两条绝热线。热量只在等温线上穿过,而且各自在单一温度下:这就是它可逆的原因。", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "此刻的状态。环路围成的面积就是每个循环的净功。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "热汇为 300 K 时的卡诺效率。它起初上升得很陡,然后越来越缓慢地趋近 1。", facts: () => [["在 600 K 时", '50%'], ["在 1500 K 时", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "在 800 K 和 300 K 之间工作的热机:无论多完美的热机,都不能把超过这个比例的热量变成功。", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "曲线上方的一台声称的热机:比相同温度之间的可逆热机效率更高,所以不可能存在。", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "一个热源温度,以及在 300 K 排热时,任何热机在该温度下能做到的最好结果。", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
