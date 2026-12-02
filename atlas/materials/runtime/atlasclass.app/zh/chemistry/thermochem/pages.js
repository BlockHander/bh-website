// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>rxn</sub>";

export const PAGES = [
  {
    kicker: "第 6 章", title: "热化学", sub: "反应热",
    body: `
      <p class="lede">每一个化学反应和每一次状态变化,都会在发生变化的物质与周围环境之间转移能量。热化学把这种能量当作热来测量。</p>
      <p>杯中,酸和碱发生反应。反应释放的能量进入水中,温度计的读数上升了 ${f(M.CAL_DT)} °C。根据这个温升、水的质量,以及水每升高一度所需的热量,就可以算出反应的热量。</p>
      <p>本章围绕作为热的能量展开:热往哪个方向流动,如何测量,熔化和沸腾时它起什么作用,以及反应热如何由化学键、生成焓表和反应的相加得出。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "反应使水升温",
  },
  {
    kicker: '6.1', title: "吸热过程与放热过程", sub: "热量流动的方向",
    body: `
      <p class="lede"><b>系统</b>是被研究的物质,比如盐和溶解它的水。<b>环境</b>是其余的一切。系统得到的能量,环境就失去;反过来也一样。</p>
      <p>系统从环境吸收热量的过程是<b>吸热</b>过程,向环境释放热量的过程是<b>放热</b>过程。温度计测的是环境:吸热过程中读数下降,放热过程中读数上升。</p>
      <p>断开化学键,或克服引力把粒子拉开,总是需要能量。形成化学键或引力,总是释放能量。当形成时释放的能量多于断开时所需的能量,这个过程就是放热的。</p>
      <p>物理变化和反应都适用这一点。熔化和沸腾是吸热的;凝固和冷凝是放热的。溶解则两种情况都可能出现:NH<sub>4</sub>NO<sub>3</sub> 每溶解 1 mol 吸收 ${f(S.cold.dH)} kJ,而 CaCl<sub>2</sub> 每溶解 1 mol 放出 ${f(-S.hot.dH)} kJ。</p>
      <p><b>例题。</b>${f(M.PACK.salt)} g ${S.cold.html}(${S.cold.M} g/mol)溶于 ${f(M.PACK.water)} g、${f(M.PACK.T0)} °C 的水中。它吸热(<i>q</i> > 0),这些热量来自 ${f(M.PACK.salt + M.PACK.water)} g 溶液,所以溶液的 ΔT 为负:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>冷敷袋降到 ${f(M.PACK.T0 + M.packDT('cold'))} °C。同样质量的 ${S.hot.html} 会使其中的水升温 ${f(M.packDT('hot'))} °C,达到 ${f(M.PACK.T0 + M.packDT('hot'))} °C。</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "吸热,放热",
  },
  {
    kicker: '6.2', title: "能量图", sub: "反应物、生成物,以及两者之间的爬升",
    body: `
      <p class="lede">能量图画出反应体系的焓 <i>H</i> 随反应进程的变化。反应物在左,生成物在右。</p>
      <p>两者的高度差就是<b>反应焓变</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>在放热反应中,生成物的位置更低,所以 Δ<i>H</i> < 0;减少的能量以热的形式离开了。甲烷燃烧 ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l),Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}。</p>
      <p>在吸热反应中,生成物的位置更高,所以 Δ<i>H</i> > 0。N<sub>2</sub> + ${O2} → 2 NO 的 Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}。</p>
      <p>两个能级之间有一个能垒。它高出反应物的部分就是<b>活化能</b> <i>E</i><sub>a</sub>:碰撞的粒子重新排布所需的能量。它决定反应进行得多快,而不是放出多少热。Δ<i>H</i> 只取决于体系的起点和终点。</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "放热与吸热",
  },
  {
    kicker: '6.3', title: "热传递与热平衡", sub: "热从高温流向低温,直到温度相等",
    body: `
      <p class="lede">温度衡量物质粒子的平均动能。热的物体与冷的物体接触时,它们的粒子在界面处碰撞,平均而言,较快的粒子把能量传给较慢的粒子。</p>
      <p>这种由温度差引起的能量转移就是<b>热</b>。热总是从高温流向低温,当两者温度相同时停止:这就是<b>热平衡</b>。</p>
      <p>如果没有热量散失,热的物体失去多少焦耳,冷的物体就得到多少焦耳:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>例题。</b>把 ${f(EQ.mCu)} g、${f(EQ.TCu)} °C 的铜(<i>c</i> = ${M.C_CU} J/g °C)投入 ${f(EQ.mW)} g、${f(EQ.TW)} °C 的水中。令放出的热等于吸收的热,求末温:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>铜降低了 ${f(EQ.TCu - M.T_FINAL)} °C;水只升高了 ${f(M.T_FINAL - EQ.TW)} °C。两者交换的是同样的 ${(M.Q_EQ / 1000).toFixed(2)} kJ 热量,但水每升高一度需要多得多的能量。</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "铜和水达到同一温度",
  },
  {
    kicker: '6.4', title: "热容与量热法", sub: "q = mcΔT",
    body: `
      <p class="lede">使样品升温所需的热量,与它的质量和温度升高的幅度成正比:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> 是<b>比热容</b>,即使 1 g 物质升高 1 °C 所需的热量。<b>热容</b> <i>C</i> = <i>mc</i> 是使整个物体升高 1 °C 所需的热量。<i>q</i> 为正,表示样品得到了热量。</p>
      <table class="data">
        <tr><th>物质</th><td>水</td><td>铝</td><td>铁</td><td>铜</td></tr>
        <tr><th><i>c</i>(J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>量热计</b>让一个过程在已知质量的水中进行,并测量水温的变化。在咖啡杯量热计中,杯子把热量保持在内部,所以反应放出的热就是溶液得到的热:<i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>。</p>
      <p><b>例题。</b>将 ${f(CAL.V)} mL、${CAL.M.toFixed(2)} M 的 HCl 与 ${f(CAL.V)} mL、${CAL.M.toFixed(2)} M 的 NaOH 混合,两者起始温度均为 ${f(CAL.Ti)} °C。温度升到 ${f(CAL.Tf)} °C。把溶液当作 ${f(M.CAL_MASS)} g 水:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>符号为负,是因为反应放出了水所得到的热。通过杯壁或空气散失的热量,会使测得的 Δ<i>T</i> 偏小,从而使 Δ<i>H</i> 的大小也偏小。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "咖啡杯量热计",
  },
  {
    kicker: '6.5', title: "相变的能量", sub: "加热曲线上的平台",
    body: `
      <p class="lede">以恒定速率加热 ${f(M.HEAT.m)} g 冰,从 ${f(M.HEAT.T0)} °C 直到 ${f(M.HEAT.T1)} °C 的水蒸气。温度上升,在冰熔化时停住,再上升,在水沸腾时又停住。</p>
      <p>在倾斜的部分,热量使粒子运动加快:<i>q</i> = <i>mc</i>Δ<i>T</i>,每个相态有各自的 <i>c</i>。在平直的部分,热量用于克服粒子间的引力使粒子分开,而不是增加动能,所以温度保持不变。此时 <i>q</i> = <i>n</i>Δ<i>H</i>,其中<b>熔化焓</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol,<b>汽化焓</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol。</p>
      <table class="data">
        <tr><th>步骤</th><th>方式</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>冰</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>水</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>汽</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>总计</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>这里 <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol。沸腾所需的热量远远最多:熔化只是使引力减弱,而沸腾则使分子完全分开。</p>
      <p>反过来,每一步都会放出相同的热量:冷凝和凝固是放热过程,Δ<i>H</i> 分别为 −Δ<i>H</i><sub>vap</sub> 和 −Δ<i>H</i><sub>fus</sub>。</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "水的加热曲线",
  },
  {
    kicker: '6.6', title: "反应焓", sub: "ΔH 对应所写的方程式",
    body: `
      <p class="lede">在恒压下,反应吸收或放出的热量就是<b>焓变</b> Δ<i>H</i>。它按每摩尔反应给出:即按所写的配平方程式进行一次,系数的单位为 mol。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>也就是说,每消耗 2 mol ${H2} 和 1 mol ${O2},生成 2 mol 水,放出 ${f(-M.DH_H2)} kJ 热量。方程式改变,Δ<i>H</i> 也随之改变:</p>
      <table class="data">
        <tr><th>方程式</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>系数减半,Δ<i>H</i> 也减半;反应逆向进行,Δ<i>H</i> 变号。</p>
      <p><b>例题。</b>燃烧 ${f(M.BURN.g)} g ${H2} 会放出多少热量?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>约有 ${f(-M.BURN_Q, 0)} kJ 以热的形式放出。图中每个事件为 1 mol 反应,每次使放出的热量增加 ${f(-M.DH_H2)} kJ。</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "每摩尔反应,热量相同",
  },
  {
    kicker: '6.7', title: "键焓", sub: "断键吸收能量,成键释放能量",
    body: `
      <p class="lede">可以把反应想象成两个阶段:先断开反应物中的所有化学键,再形成生成物中的所有化学键。断键需要吸收能量,成键则释放能量。</p>
      <p><b>键能</b>(键焓)是在气态下断开 1 mol 某种化学键所需的能量。表中列出的是许多分子中的平均值:</p>
      <table class="data">
        <tr><th>化学键</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>例题。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g)。画出结构式并数出化学键:断开 4 个 C–H 和 2 个 O=O;形成 2 个 C=O 和 4 个 O–H。按每摩尔反应,以 kJ 计:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>形成的键比断开的键更强,所以反应是放热的。实测值为 ${f(M.DH_COMB_G)} kJ:估算值很接近但不精确,因为表中每个数值都是平均值,而不是这个分子中该键的键能。</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "断裂的键,形成的键",
  },
  {
    kicker: '6.8', title: "生成焓", sub: "由单质测得的每种化合物",
    body: `
      <p class="lede"><b>标准生成焓</b> Δ<i>H</i>°<sub>f</sub> 是指 1 mol 化合物由其处于标准状态(1 atm,通常为 25 °C)的单质生成时的焓变。</p>
      <p>处于标准状态的单质,如 ${O2}(g)、${H2}(g) 或 C(s, 石墨),其 Δ<i>H</i>°<sub>f</sub> = 0。生成焓是以单质为起点定义的,所以单质就是零点。</p>
      <table class="data">
        <tr><th>物质</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>任何反应都可以在纸面上这样进行:先把反应物分解为单质,再由单质生成生成物。这样得到</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>例题。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>每个 Δ<i>H</i>°<sub>f</sub> 都要乘以各自的系数,还要注意物质的状态:若生成气态水,结果则是 ${f(M.DH_COMB_G)} kJ。</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "经由各元素",
  },
  {
    kicker: '6.9', title: "盖斯定律", sub: "步骤相加,ΔH 也相加",
    body: `
      <p class="lede">焓是<b>状态函数</b>：Δ<i>H</i> 只取决于过程的起点和终点，与路径无关。所以如果一个反应是若干步骤之和，它的 Δ<i>H</i> 就是各步之和。这就是<b>盖斯定律</b>。</p>
      <p>碳可以直接燃烧成 ${CO2}，也可以先成为 CO，再变成 ${CO2}：</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>要让已知方程加和成目标方程：把某个方程<b>反写</b>，并改变其 Δ<i>H</i> 的符号；把某个方程<b>乘以</b>一个系数，并把其 Δ<i>H</i> 乘以同样的系数；然后相加，消去两边都出现的物质。</p>
      <p><b>例题。</b>由三个燃烧反应求 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) 的 Δ<i>H</i>：</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>不变</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>反写</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}、水和 ⁵⁄₂ ${O2} 都被消去，剩下目标方程。答案为正：乙炔比它的组成单质高出 ${f(M.ACET_DH)} kJ 的能量。</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "两条路径,同一个 ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g NH₄NO₃ 溶于 ${M.PACK.water.toFixed(1)} g 水。溶解时吸收热量,周围的水变冷:吸热。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解焓", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g CaCl₂ 溶于 ${M.PACK.water.toFixed(1)} g 水。它的离子与水的吸引很强;形成这些吸引所释放的能量多于破坏晶体所需的能量,所以水变热:放热。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解焓", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "热量从环境流入体系。只有在盐溶解时才会流动。", facts: s => [["目前已吸收的热量", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "热量从体系流出到环境。温度计测的是环境,所以读数上升。", facts: s => [["目前已释放的热量", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "甲烷燃烧。生成物位于反应物下方;其差值以热的形式放出。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 反应`]] },
  endoDiag: { text: "氮气和氧气生成 NO,如在高温发动机中。生成物位于反应物上方;其差值是以热的形式吸收的。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 反应`]] },
  dHexo: { text: "ΔH = H(生成物) − H(反应物)。箭头向下:为负,放热。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 反应`]] },
  dHendo: { text: "ΔH = H(生成物) − H(反应物)。箭头向上:为正,吸热。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 反应`]] },
  eaExo: { text: "活化能:能垒比反应物高出多少。它决定反应速率,而不决定 ΔH。", facts: () => [] },
  eaEndo: { text: "吸热反应的活化能至少与其 ΔH 一样大,因为能垒位于生成物之上。", facts: () => [] },
  tgraph: { text: "两个温度随时间的变化。它们趋于同一个最终温度,然后保持不变:热平衡。", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g 铜,c = ${M.C_CU} J/g °C。它的热容只有 ${M.CCU.toFixed(1)} J/°C,所以温度很容易改变。`, facts: s => [['temperature', T1(M.tCu(s.c))], ["热容 mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g 水,c = ${M.C_WATER} J/g °C:热容为 ${M.CW.toFixed(0)} J/°C,是铜的二十多倍。`, facts: s => [['temperature', T1(M.tW(s.c))], ["热容 mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "热:能量在边界处通过碰撞,从较热物体运动较快的粒子传给较冷物体运动较慢的粒子。两者温度接近时传递变慢,温度相等时停止。", facts: s => [["目前已传递的热量", `${M.eqQ(s.c).toFixed(0)} J`], ["总共", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "两个套在一起的泡沫杯和一个杯盖。泡沫导热性差,所以反应放出的热几乎全部留在溶液中。杯子本身的热容忽略不计。", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g 溶液,比热容按水计。H₃O⁺(红)和 OH⁻(蓝)相遇生成水,并向水中放出热量。`, facts: s => [['temperature', T1(M.calT(s.c))], ["目前已获得的热量", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "温度计测的是溶液,即反应的环境。温度上升说明反应放热。", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `温度在两种溶液混合前一直保持在 ${CAL.Ti.toFixed(1)} °C,混合后迅速升到 ${CAL.Tf.toFixed(1)} °C。`, facts: s => [["当前 T", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "温度随加入热量的变化。某一相态升温时曲线倾斜;发生相变时,在 0 °C 和 100 °C 处保持平直。", facts: s => { const q = M.heatQ(s.c); return [["加入的热量", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "水分子:先是固定在振动的晶格中,然后相互滑动,最后自由飞散。平直阶段的热量用于使分子分开。", facts: s => { const q = M.heatQ(s.c); return [["液态或气态", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "两个 H₂ 和一个 O₂ 变成两个 H₂O:按所写方程式进行一次。每次闪现表示放出的热量。", facts: s => [["反应的物质的量(mol)", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `放出的热量:每摩尔反应 ${f(-M.DH_H2)} kJ,所以以相等的步长增长。`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol 反应`]] },
  atoms: { text: "甲烷和两个氧分子分解为原子,原子再结合成二氧化碳和两个水分子。", facts: s => { const b = M.bondStep(s.c); return [["断裂的化学键", `${Math.min(Math.floor(b), 6)} / 6`], ["形成的化学键", `${Math.max(Math.floor(b) - 6, 0)} / 6`]]; } },
  ladder: { text: "焓的逐步变化:断开一个键,焓就升高相应的键能;形成一个键,焓就降低相应的键能。", facts: s => [["当前的 H", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["顶部(自由原子)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "阶梯的终点:断开的键能之和减去形成的键能之和。", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "碳、氢和氧处于各自的标准状态。按定义,它们的生成焓为零:这是衡量所有 ΔH°f 的基准线。", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "1 mol CH₄ 和 2 mol O₂。", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "1 mol CO₂ 和 2 mol 液态 H₂O。", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "向上:把 CH₄ 分解为单质,是其生成反应的逆过程。向下:由单质生成 CO₂ 和两个 H₂O。", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "反应由反应物直接到达生成物;其 ΔH 与经由单质的途径相同。", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "石墨和氧气:单质,H = 0。", facts: () => [] },
  hessMid: { text: "一氧化碳和尚未反应的氧气。并非每条途径都必须经过这里。", facts: () => [["CO 的 ΔH°f", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "二氧化碳。", facts: () => [["CO₂ 的 ΔH°f", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "碳直接燃烧生成 CO₂。", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "碳先生成 CO,再由 CO 生成 CO₂。两步之和等于总反应:起点相同,终点相同,ΔH 也相同。", facts: () => [["步骤 1", `${f(M.HESS.co)} kJ`], ["步骤 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
