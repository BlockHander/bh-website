// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "第 7 章", title: "电子系统", sub: "感知、判断、行动",
    body: `
      <p class="lede">夜灯、恒温器、手机和扫地机器人都在做同样的三件事：感知某个量，决定做什么，然后行动。</p>
      <p>本章把电子产品看作由输入、处理和输出组成的<b>系统</b>,有或没有<b>反馈</b>。它用<b>传感器</b>放进<b>分压器</b>构成输入，用<b>晶体管</b>控制负载的通断，用<b>逻辑门</b>和<b>微控制器</b>(它的 <b>ADC</b> 输入和 <b>PWM</b> 输出)做决定，驱动<b>执行器</b>(以及每个 LED 都需要的那个电阻),并用<b>电池</b>为这一切供电。</p>
      <p>最后，我们要为温室风扇设计一个闭环控制器。</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "输入、处理、输出",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "系统与控制", sub: "输入、处理、输出；开环与闭环",
    body: `
      <p class="lede"><b>系统</b>画成方框:<b>输入</b>(传感器或开关)把世界中的变化变成电信号;<b>处理</b>决定做什么;<b>输出</b>(执行器)作用于世界。</p>
      ${tbl(['control', "作用方式", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>开环</b>的烤面包机无论面包的情况如何，都加热设定的时间：简单便宜，但无法自我纠正。<b>闭环</b>的恒温器测量房间的温度，并开关加热器，使温度保持在设定值：输出被<b>反馈</b>到输入。</p>
      <p>闭环更贵(要有传感器，处理也更多),但能应对干扰，例如一扇没关的门。图中，信号先穿过各方框走一遍(开环),然后又沿反馈通路绕一圈(闭环)。</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "先开环，后闭环",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "分压器", sub: "把电阻变成电压",
    body: `
      <p class="lede">大多数传感器改变的是它的<b>电阻</b>,但处理电路需要变化的是<b>电压</b>。两个电阻串联在电源两端，会按电阻之比分配电源电压：这就是<b>分压器</b>。</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>其中 <i>V</i><sub>out</sub> 取自下面那个电阻 <i>R</i><sub>2</sub> 两端。电源为 ${D.vin} V,<i>R</i><sub>1</sub> = ${D.r1} kΩ,<i>R</i><sub>2</sub> = ${D.r2} kΩ 时:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>图中 <i>R</i><sub>2</sub> 是一个可变电阻，从 ${M.DIV_R2[0]} 扫到 ${M.DIV_R2[1]} kΩ。它比 <i>R</i><sub>1</sub> 越大，分到电源电压的份额就越大:<i>V</i><sub>out</sub> 从 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V 升到 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V。当两者相等时,<i>V</i><sub>out</sub> 是电源电压的一半。</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "一个分压器及其输出",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "传感器", sub: "LDR、热敏电阻和开关",
    body: `
      <p class="lede">把传感器放进分压器，它的输出电压就跟着外界变化。</p>
      <p><b>光敏电阻</b>(LDR)的阻值从黑暗中的约 ${L.dark} kΩ 降到强光下的约 ${L.bright} kΩ。把 LDR 放在下面，上面接 ${L.rf} kΩ 电阻，电源 ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>所以 <i>V</i><sub>out</sub> 在黑暗中很高：这是夜灯的输入。把两者对调，它就在亮处变高。</p>
      <p><b>NTC 热敏电阻</b>的阻值随升温而下降:25 °C 时为 ${N.r25} kΩ,50 °C 时为 ${f(M.ntcR(50), 2)} kΩ。把它放在上面，下面接 ${N.rf} kΩ 电阻,<i>V</i><sub>out</sub> 随温度升高，从 ${f(M.ntcV(25), 2)} V 升到 ${f(M.ntcV(50), 2)} V:这是火警或风扇控制器的输入。</p>
      ${tbl(['switch', "它如何被操作"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>开关只给出两种状态，通和断：数字输入。分压器给出一个范围：模拟输入。</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "分压器中的 LDR",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "作为开关的晶体管", sub: "用小电流控制大电流的开关",
    body: `
      <p class="lede">传感器的分压器只能提供极小的电流，不够点亮一盏灯或转动一台电机。<b>晶体管</b>用这个极小的电流去控制一个更大的电流。</p>
      <p>在 <b>NPN 双极型晶体管</b>中，流入<b>基极</b>(B)的电流，使一个最多比它大 <i>h</i><sub>FE</sub> 倍的电流能从<b>集电极</b>(C)流向<b>发射极</b>(E)。基极电压低于约 ${Tr.vbe} V 时，没有基极电流流过，晶体管截止。</p>
      <p>这里 ${Tr.vs} V 的电源通过一个 ${Tr.rl} Ω 的电阻驱动一个红色 LED(${Tr.vf} V)。完全导通时(晶体管两端大约剩 ${Tr.vce} V),LED 的电流为</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>在 <i>h</i><sub>FE</sub> = ${Tr.hfe} 时，这需要 ${f(Tr.ibNeed, 3)} mA 的基极电流，通过一个 ${Tr.rb} kΩ 的基极电阻，需要</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>超过这个值，晶体管就<b>饱和</b>:相当于闭合的开关。LDR 分压器在黑暗中的 ${f(L.vDark, 2)} V 绰绰有余。<b>MOSFET</b> 做同样的工作，只靠电压控制，几乎不需要输入电流，适合电机之类的大负载。</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "一个控制 LED 的晶体管开关",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "逻辑门", sub: "由 1 和 0 做出的决定",
    body: `
      <p class="lede">数字信号有两种状态:<b>1</b>(高，通)和 <b>0</b>(低，断)。<b>逻辑门</b>把它们组合起来。<b>真值表</b>列出输入的每种组合所对应的输出。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> 只有两个输入都为 1 时才为 1;<b>OR</b> 有一个为 1 就为 1;<b>NOT</b> 取反。<b>NAND</b> 和 <b>NOR</b> 是 AND 和 OR 后面再接 NOT;<b>XOR</b> 在输入不同时为 1。</p>
      <p>把门组合起来就能做出决定。汽车的车内灯在驾驶员的门 OR 乘客的门打开时亮起；冲压机只有在护罩关闭 AND 按钮被按下时才工作；警报器在(门被打开 OR 窗户被打破)AND 警报已设防时鸣响。任何逻辑都可以只用 NAND 门搭出来，芯片就是这样制成的。</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "与门、或门和非门",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "微控制器", sub: "可编程的过程;ADC 与 PWM",
    body: `
      <p class="lede"><b>微控制器</b>是集成在一块芯片上的小型计算机，有处理器、存储器和输入/输出引脚。它的行为就是一段程序，所以一块便宜的芯片就能取代一整块门电路板，改设计只需重写代码。</p>
      <p><b>模数转换器</b>(ADC)把电压读成一个数。${A.bits} 位的 ADC 配 ${A.vref} V 的基准，把 0 到 ${A.vref} V 分成 2<sup>${A.bits}</sup> = ${A.levels} 个电平，每级约 ${f(A.step, 2)} mV。分压器的 ${f(A.vin, 2)} V 读出来是</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>微控制器的输出是数字的，只有通或断。要让 LED 变暗或让电机变慢，它使用<b>脉宽调制</b>(PWM):把输出快速地开关，并改变<b>占空比</b>,即每个周期中导通时间所占的比例。在 ${P.f} Hz 时，每个周期持续 ${P.period} ms;${r0(P.duty * 100)}% 的占空比意味着每个周期中有 ${P.on} ms 是导通的，平均值为</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>LED 闪得太快，眼睛看不出来，所以显得更暗；电机的惯性把脉冲抹平，变成较低的转速。几乎没有功率被浪费，因为开关总是完全导通或完全断开。</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM:占空比与平均电压",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "执行器", sub: "电动机、伺服电机与 LED",
    body: `
      ${tbl(['actuator', "作用"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b> 需要一个<b>串联电阻</b>:一旦达到它的正向电压，电流就会陡增，把它烧坏。电阻承担电源电压的其余部分，并设定电流。要让红色 LED(${Le.vf} V)在 ${Le.vs} V 的电源上以 ${Le.i} mA 工作:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>电阻只有标准阻值(E12 系列),所以选下一个更大的值 ${Le.e12} Ω,它让电流安全地低于最大值:${f(Le.i2, 1)} mA,电阻消耗的功率为 <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W,对 ¼ W 的电阻来说没问题。</p>
      <p>业余用的<b>伺服电机</b>保持由每 20 ms 发送一次的脉冲所设定的角度：图中 ${M.SERVO.min} ms 的脉冲对应 0°,${M.SERVO.max} ms 对应 ${M.SERVO.deg}°,所以 ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms 使它居中于 ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°。电机、电磁线圈和继电器会吸收大电流，断开时还会产生电压尖峰，所以要通过晶体管来驱动，并加上保护二极管。</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "一个带电阻的 LED;一个伺服电机",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "电源", sub: "电池、容量与寿命",
    body: `
      <p class="lede">便携产品靠<b>电池单体</b>供电;<b>电池组</b>由几个单体组合而成。<b>串联</b>的单体电压相加;<b>并联</b>的单体电压不变，容量相加。</p>
      ${tbl(['cell', 'voltage', 'type', "典型容量(mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>四节 ${Pk.v} V 的 AA 电池串联，得到 ${Pk.n} × ${Pk.v} = ${Pk.V} V,容量仍为 ${Pk.mah} mAh。以 mAh 为单位的<b>容量</b>是电流 × 时间，所以一个耗电 ${Pk.i} mA 的设备能运行</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(实际会更短：大电流和低温下容量会下降)。储存的能量是 ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh。</p>
      <p>选择电源要权衡电压、容量、体积和质量、成本、能否充电、安全(锂离子电池需要保护电路)以及废弃处理。通过适配器使用市电适合固定的产品；太阳能电池加可充电电池适合户外的产品。</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "串联的电池，以及一块正在放电的电池组",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "选择电子系统", sub: "一个温室风扇控制器",
    body: `
      <p class="lede">温室不能过热。闭环控制器在太热时打开风扇，凉下来后再关掉。</p>
      <ul>
        <li><b>输入</b>:一个 NTC 热敏电阻接在一个 ${N.rf} kΩ 电阻之上，电源 ${N.vin} V。在 ${Fa.on} °C 时，热敏电阻为 ${f(Fa.r, 2)} kΩ,<i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V。</li>
        <li><b>处理</b>:微控制器用它的 ${A.bits} 位 ADC 读出为 ${Fa.adc},在 ${Fa.off} °C 时读出为 ${Fa.adcOff}。</li>
        <li><b>输出</b>:一个 MOSFET(市电风扇则用继电器)控制风扇的通断。</li>
      </ul>
      <p>如果风扇在同一个温度开和关，那么只要空气温度在这个值附近，它就会不停地忽开忽关。所以程序使用两个阈值,<b>${Fa.on} °C 时开,${Fa.off} °C 时关</b>,这个间隔叫作<b>滞回</b>。图中画出了温度在风扇关闭时上升、风扇开启时下降，都在两条线之间。</p>
      <p>选用微控制器，而不是由比较器和晶体管组成的固定电路，是因为阈值可以用代码修改，它还能记录数据或加一块显示屏，而且成本很低。纯模拟电路则更容易搭建，也更容易认证。无论哪种，设计者都要检查传感器的量程、执行器的电流、电源以及产品所处的环境(潮湿、高温)。</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "被两个阈值限制的温室温度",
  },
];

export const PLATES = {
  b_input: { text: "输入：传感器或开关把世界中的变化变成信号。", facts: () => [['examples', "LDR、热敏电阻、开关、麦克风"]] },
  b_process: { text: "处理：决定输出应该做什么。", facts: () => [['examples', "晶体管、逻辑门、微控制器"]] },
  b_output: { text: "输出：执行器作用于世界。", facts: () => [['examples', "电动机、LED、蜂鸣器、加热器"]] },
  signal: { text: "信号在各模块之间传递。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "反馈：输出被测量并反馈回来，所以系统能自我纠正。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "断开：无" : 'closed']] },
  battery: { text: "电源。", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "串联电路：相同的电流流过两个电阻。", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1,顶部的固定电阻。", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2,底部的可变电阻。", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out,在 R2 两端:V_in × R2 ÷ (R1 + R2)。", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "电源。", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "分压器上方的固定电阻。", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "光敏电阻：光越强，阻值越小。", facts: s => [["当前 R", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "照射在 LDR 上的光。", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "LDR 两端的 V_out:黑暗中高，光照下低。", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "NPN 晶体管：基极电流控制集电极电流。", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "集电极电路：电源、电阻、LED、晶体管。", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "LED,由集电极电流点亮。", facts: () => [["完全导通", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "输入电压和基极电阻。", facts: () => [['R_B', `${Tr.rb} kΩ`], ["以上完全导通", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `${n} 门。`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "微控制器：处理器、存储器和输入/输出引脚集成在一块芯片上。", facts: () => [['ADC', `${A.bits} 位,${A.levels} 个电平`]] },
  pled: { text: "由 PWM 驱动的 LED:它的亮度随占空比变化。", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "PWM 信号：频率固定，占空比变化。", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "平均电压：占空比 × 5 V。", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "LED 电路：电源、串联电阻、LED。", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "串联电阻决定 LED 的电流。", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["选定值(E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "一个红色 LED。", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "伺服电机：它的角度由控制脉冲的宽度决定。", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "伺服电机的角度范围。", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "串联的 AA 电池：电压相加。", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "电池组的电压。", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "设备以恒定电流工作时剩余的电量。", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "温室温度：风扇关闭时上升，风扇开启时下降。", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `风扇在 ${Fa.on} °C 时开启。`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `风扇在 ${Fa.off} °C 时关闭。`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "风扇，系统的输出。", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "NTC 热敏电阻珠：系统的传感器。", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
