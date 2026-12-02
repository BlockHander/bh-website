// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "第 2 章", title: "纯物质", sub: "水、蒸汽与性质表",
    body: `
      <p class="lede">世界上大部分电力来自烧开水:蒸汽驱动煤电、燃气、核电和太阳能热发电厂的涡轮机。要设计其中任何一种,你都需要知道水在它经历的每个状态(液态、沸腾和蒸气)下的性质。</p>
      <p><b>纯物质</b>的化学成分处处相同:水、氮、氦、二氧化碳。液态水和蒸汽的混合物仍是纯物质,空气也是,只要它保持气态且成分不变。</p>
      <p>在气缸中,${M.HEAT.T1} °C 的水在活塞下被加热,活塞使它保持在 1 atm。它升温,在 ${f(A.T, 2)} °C 开始沸腾,全部变成蒸气,然后作为过热蒸汽继续升温到 ${M.HEAT.T5} °C。在图上,它的状态沿穹顶左侧上升,在某一温度穿过穹顶,再从右侧离开。</p>
      <p>本章讲的是如何读这张图和背后的表:相、饱和、蒸气穹顶、干度,以及什么时候可以把气体当作理想气体。</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "1 atm 下加热的水",
  },
  {
    kicker: '2.1', title: "定压下的相变", sub: "1 atm 下水的五种状态",
    body: `
      <p class="lede">跟随气缸中的水经历五种状态,都在 101.325 kPa 下:</p>
      <ol><li><b>压缩(过冷)液体</b>,${M.HEAT.T1} °C。还不会沸腾。加热只会使温度升高,体积几乎不变:<i>v</i> = ${f(M.V20, 6)} m³/kg。</li>
      <li><b>饱和液体</b>,${f(A.T, 2)} °C。即将沸腾:再加一点热就开始汽化。</li>
      <li><b>饱和汽液混合物。</b>正在沸腾。热量用来把液体变成蒸气,温度保持在 ${f(A.T, 2)} °C,而体积大幅增长。</li>
      <li><b>饱和蒸气</b>,${f(A.T, 2)} °C。最后一滴刚刚汽化:<i>v</i> = ${f(A.vg, 4)} m³/kg,是液体体积的 ${f(M.EXPAND, 0)} 倍。再移走任何热量就开始凝结。</li>
      <li><b>过热蒸气</b>,${M.HEAT.T5} °C。不会凝结;加热时温度再次升高(<i>v</i> = ${f(M.HOT.v, 4)} m³/kg)。</li></ol>
      <p>在 1 atm 下使 1 kg 水沸腾需要 ${f(M.HFG_ATM, 1)} kJ,这就是<b>汽化焓</b> <i>h</i><sub>fg</sub>(潜热),几乎是把它从 ${M.HEAT.T1} °C 加热到沸点所需 ${f(M.WARM, 1)} kJ 的七倍(<i>h</i><sub>f</sub> 从 ${M.HF20} 升到 ${A.hf} kJ/kg)。把它冷却,同样的路径反向进行:蒸汽在 ${f(A.T, 2)} °C 凝结,并把这些能量放回来。</p>
      <p>图中的 <i>v</i> 使用对数坐标。若用线性坐标,整个液体区域会变成紧贴左轴的一条细线。</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "沿一条等压线的五个状态",
  },
  {
    kicker: '2.2', title: "饱和温度和饱和压强", sub: "水在哪里沸腾",
    body: `
      <p class="lede">在给定压强下,纯物质只在一个温度沸腾,即它的<b>饱和温度</b> <i>T</i><sub>sat</sub>。在给定温度下,它只在一个压强沸腾,即它的<b>饱和压强</b> <i>P</i><sub>sat</sub>。二者由饱和曲线联系在一起。</p>
      <p>压强降低,水沸腾的温度就更低;压强升高,沸点就更高:</p>
      <table class="data"><tr><th>地点</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(山上的压强取标准大气在 1609 m 和 8849 m 处的值;天气会使它们相差几个 kPa。)在丹佛煮意大利面要更久,因为那里的水温升不到约 ${f(M.PLACES[1].T, 0)} °C 以上。高压锅则相反,比大气压高约 100 kPa,所以锅里的水能达到 ${f(M.PLACES[3].T, 0)} °C。</p>
      <p>工程师有意利用同样的物理。蒸汽发电厂的冷凝器在几 kPa 下运行,所以蒸汽在 40 到 50 °C 凝结,并能把热量排入河流或冷却塔。冰箱的蒸发器使制冷剂在低压下运行,使它在零度以下沸腾(第 7 章)。</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "饱和曲线",
  },
  {
    kicker: '2.3', title: "T–v 图与蒸气穹顶", sub: "水的每个状态都在一张图上",
    body: `
      <p class="lede">在更高的压强下重复加热,把饱和状态连起来:饱和液体状态构成<b>穹顶</b>的左侧,饱和蒸气状态构成右侧。</p>
      <ul><li>穹顶左侧:<b>压缩液体</b>。穹顶内部:<b>饱和汽液混合物</b>。穹顶右侧:<b>过热蒸气</b>。</li>
      <li>每条<b>等压线</b>在饱和温度处水平穿过穹顶:${M.ISOBARS.map(b => `${b.name},${f(b.Ts, 2)} °C 时`).join(', ')}。</li>
      <li>压强越高,这段水平线越短。在穹顶顶端它缩成一个点,即<b>临界点</b>:水的临界点是 ${M.CRIT.T} °C 和 ${f(M.CRIT.P / 1000, 3)} MPa。超过它就没有明确的沸腾:液体平滑地变成蒸气,没有水平段,相与相之间也没有界面。</li></ul>
      <p>同样的穹顶也出现在 <i>P</i>–<i>v</i> 图上(用等温线代替等压线),以及第 6 章的 <i>T</i>–<i>s</i> 图上。每种物质都有一个;选择制冷剂就要看它的穹顶位于何处。</p>
      <p>低于三相点(水为 0.01 °C 和 0.6117 kPa)时,液体根本无法存在:冰直接变成蒸气,就像寒冷干燥的日子里霜消失而不融化。</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "穿过穹顶的三条等压线",
  },
  {
    kicker: '2.4', title: "干度与性质表", sub: "混合物中有多少是蒸气",
    body: `
      <p class="lede">在穹顶内部,温度和压强不是相互独立的(一个决定另一个),所以它们不能单独确定状态。多出来的性质是<b>干度</b>,即蒸气所占的质量分数:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 是饱和液体,<i>x</i> = 1 是饱和蒸气。混合物的任何比性质都是两个饱和值的质量加权平均,表中用下标 f(液体)和 g(蒸气)列出,二者之差用 fg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>整理后,<i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>:状态位于从 <i>v</i><sub>f</sub> 到 <i>v</i><sub>g</sub> 的比例为 <i>x</i> 的位置,这就是<b>杠杆规则</b>。</p>
      <p><b>例。</b>刚性储罐中有 ${f(M.QUAL.m, 2)} kg 水,压强 200 kPa,干度 ${f(M.QUAL.x, 2)}。表中给出 <i>T</i><sub>sat</sub> = ${Q.T} °C,<i>v</i><sub>f</sub> = ${Q.vf},<i>v</i><sub>g</sub> = ${Q.vg} m³/kg,<i>h</i><sub>f</sub> = ${Q.hf},<i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>反过来:200 kPa 下 ${f(M.INV.V, 3)} m³ 的储罐中有 ${f(M.INV.m, 2)} kg,<i>v</i> = ${f(M.INV_v, 4)} m³/kg,介于 <i>v</i><sub>f</sub> 和 <i>v</i><sub>g</sub> 之间,所以它是混合物,<i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}。</p>
      <p>在穹顶之外,<i>T</i> 和 <i>P</i> 共同确定状态,<b>过热</b>蒸气表列出每一对 T、P 下的 <i>v</i>、<i>u</i>、<i>h</i>、<i>s</i>。当数值落在表项之间时,用线性插值。压缩液体很少有详细的表:用同一温度下的饱和液体值(<i>v</i> ≈ <i>v</i><sub>f@T</sub>,<i>u</i> ≈ <i>u</i><sub>f@T</sub>)。</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "混合物及其杠杆",
  },
  {
    kicker: '2.5', title: "理想气体与压缩因子", sub: "Pv = RT 何时足够准确",
    body: `
      <p class="lede">远离穹顶、密度低时,气体服从<b>理想气体状态方程</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) 是通用气体常数,<i>M</i> 是摩尔质量,所以每种气体都有自己的 <i>R</i>:空气为 ${M.TIRE.R} kJ/(kg·K),水蒸气为 ${f(M.R_WATER, 4)}。<i>P</i> 和 <i>T</i> 都是绝对值。</p>
      <p><b>例。</b>汽车轮胎中有 ${f(M.TIRE.V, 3)} m³ 空气,绝对压强 ${M.TIRE.P} kPa,温度 ${M.TIRE.T} °C:<i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg。</p>
      <p>实际气体偏离理想气体的程度用<b>压缩因子</b>来衡量:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p>理想气体的 <i>Z</i> = 1。常温常压下的空气,其 <i>Z</i> 与 1 相差不到百分之一,因为它远高于临界温度,也远低于临界压强。发电厂中的蒸汽则另当别论。</p>
      <p><b>例。</b>压强 ${f(M.ZEX.P / 1000, 0)} MPa、温度 ${M.ZEX.T} °C 的蒸汽。理想气体方程给出 <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg。过热蒸气表给出 ${f(M.ZEX_TABLE, 5)} m³/kg,所以理想气体的值偏高 ${f(100 * M.ZEX_ERR, 1)}%,<i>Z</i> = ${f(M.ZEX_Z, 3)}。</p>
      <p>规则:当气体的压强与其临界压强相比很小,或者温度远高于其临界温度(约两倍以上)时,可以把它当作理想气体。靠近穹顶的蒸汽和制冷剂要查表。</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "蒸汽有多理想?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "一千克水,压强保持在 1 atm。加热改变的是它的温度或相,但不会同时改变两者。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["干度 x", q.x.toFixed(2)]])]; } },
  piston: { text: "重物使水上的压强始终保持在 101.325 kPa。水膨胀时活塞上升;图中用对数坐标,因为蒸气的体积约为液体的 1600 倍。", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "水升温、沸腾、过热时输入的热量;返回途中冷却、凝结时放出的热量。", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "饱和液体线(左)与饱和蒸气线(右)在临界点相交。二者之间液体与蒸气共存。", facts: () => [["临界点", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "水在 1 atm 下经过的每个状态:在液体区几乎垂直,穿过穹顶时水平,在过热区上升。", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "水此刻的状态。在穹顶内,它的温度由压强决定,干度表示它在穹顶中走了多远。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "饱和压强随温度的变化。在曲线上,液体与蒸气共存;曲线之上是液态水,之下是蒸气。", facts: () => [["在 100 °C", `${f(M.psat(100), 1)} kPa`], ["在 120 °C 时", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "水在四个地方的沸点。气压随海拔升高而下降,沸点也随之下降。", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "一个压强,以及水在该压强下沸腾的温度,从饱和曲线上读出。", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "T–v 图上的蒸气穹顶,v 用对数坐标。它的顶点是临界点。", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "等压线。每条在各自的饱和温度处水平穿过穹顶;压强越高,水平段越短。", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "一个状态沿一条等压线移动,从冷的液体出发,穿过穹顶,进入过热蒸气。", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "200 kPa 下刚性储罐中的饱和液体和蒸气。即使大部分质量是液体,液体也只占体积的一小部分。", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["液体占体积的份额", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "混合物的质量,分成液体和蒸气。干度是蒸气所占的份额。", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "混合物的 v 位于从 v_f 到 v_g 的线上,走过了比例 x。同样的规则也适用于 u、h 和 s。", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "400 °C 蒸汽的压缩因子。低压时接近 1,压强接近临界压强时降到远低于它。", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "理想气体在任何压强下 Z = 1:它的分子不占空间,彼此也没有吸引。", facts: () => [['Z', '1']] },
  zNow: { text: "图示压强下的 Z:小于 1,蒸汽比理想气体更致密,因为它的分子相互吸引。", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
