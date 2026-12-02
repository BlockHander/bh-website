// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "单周期处理器", sub: "数据通路及其控制",
    body: `
      <p class="lede">第 2 章和第 3 章给了我们各个部件:加法器、ALU、多路选择器、寄存器、存储器。第 4 章给了我们指令。现在我们把这些部件连起来,让它们执行这些指令。</p>
      <p>图中是一个完整的 RISC-V 处理器,支持四类指令:${c('lw')}、${c('sw')}、像 ${c('add')} 这样的 R 型算术指令,以及 ${c('beq')}。它是 Harris 和 Harris 教科书中讲的设计,略有简化。</p>
      <p>它是<b>单周期</b>的:每条指令从一个时钟沿开始,到下一个时钟沿之前完成。在时钟沿,PC 装入下一个地址;在周期内,指令从左到右流过组合逻辑;到下一个时钟沿,结果被写入寄存器或存储器。</p>
      <p>任何处理器的两半在这里都看得见。<b>数据通路</b>搬运并变换数据:沿底部的宽总线。顶部的<b>控制单元</b>读取指令的操作码,设置多路选择器和写使能,让数据通路做对的事。看这四条指令各自点亮不同的路线。</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "四条指令,四条通路",
  },
  {
    kicker: '5.1', title: "数据通路的部件", sub: "每个模块做什么",
    body: `
      <p class="lede">数据通路中的每个模块,都是前面各章电路中的一种。</p>
      ${tbl(['element', "作用"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>状态只存在于三个地方:PC、寄存器堆和数据存储器。每一个都在时钟沿写入(并且只在其写使能打开时)。其他一切,包括读存储器,都当作组合逻辑:给出地址,经过一段延迟数据就出来。</p>
      <p>这个设计把指令和数据放在不同的存储器中,所以一个周期可以既取一条指令又 load 一个字。真实的处理器只有一个主存,但有分开的指令和数据<b>高速缓存</b>(第 7 章),作用相同。</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "单质",
  },
  {
    kicker: '5.2', title: "执行 load", sub: E.lw.asm,
    body: `
      <p class="lede">load 几乎用到每个模块,所以最适合先来追踪:${c(E.lw.asm)}。</p>
      <ol><li>PC 把地址送给指令存储器,指令存储器输出指令。</li>
      <li>它的 rs1 字段(${c('x9')})送到寄存器堆的第一个读端口:${c('x9')} = ${c(M.hex(E.lw.regs.x9))}。同时,扩展器取出常数 8 并做符号扩展。</li>
      <li>ALUSrc 多路选择器选中常数,ALU 做加法:${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}。</li>
      <li>数据存储器读取该地址:${E.lw.val}(假设的内容)。</li>
      <li>结果多路选择器选中存储器的输出,它连同作为地址的 rd(${c('x6')})送到寄存器堆的写端口。在时钟沿,${c('x6')} 变成 ${E.lw.val}。</li></ol>
      <p>同时,PC + 4 加法器(蓝色)算出了下一个地址,PC 在同一个时钟沿装入它。信号到达每根导线时,图中就把它点亮。</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "load 的通路",
  },
  {
    kicker: '5.3', title: "执行 store", sub: E.sw.asm,
    body: `
      <p class="lede">store 形成地址的方式与 load 完全一样,然后是写而不是读:${c(E.sw.asm)}。</p>
      <p>ALU 用 ${c('x9')} 和符号扩展后的常数算出 ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)}。第二个读端口提供数据,${c('x7')} = ${E.sw.regs.x7},它直接送到存储器的写数据输入。</p>
      <p>有两个控制信号与 load 不同。<b>MemWrite</b> 为 1,所以存储器在时钟沿把 ${E.sw.regs.x7} 存入 ${M.hex(E.sw.addr)}。<b>RegWrite</b> 为 0,所以到达寄存器堆写端口的任何东西都被忽略:store 不改变任何寄存器。</p>
      <p>立即数扩展器的工作方式也不同:store 的常数分在两个字段中(第 4 章的 S 型格式),所以控制单元设置 <b>ImmSrc</b>,告诉它要收集哪些位。</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "store 的通路",
  },
  {
    kicker: '5.4', title: "执行 R 型指令", sub: E.rtype.asm,
    body: `
      <p class="lede">R 型指令读两个寄存器,在 ALU 中对它们运算,并写回结果:${c(E.rtype.asm)}。</p>
      <p>两个读端口都用上了:${c('x6')} = ${E.rtype.regs.x6},${c('x7')} = ${E.rtype.regs.x7}。<b>ALUSrc</b> 为 0,所以多路选择器传递第二个寄存器而不是常数。ALU 控制根据指令的 funct3 和 funct7 字段设置,选择加法:${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}。</p>
      <p>不需要数据存储器。<b>ResultSrc</b> 为 0,所以结果多路选择器取 ALU 的输出,<b>RegWrite</b> 打开,${c('x5')} 在时钟沿变成 ${E.rtype.val}。</p>
      <p>同样的导线也服务于 ${c('sub')}、${c('and')}、${c('or')} 和 ${c('slt')}:只有 ALU 控制变了。加上 ${c('addi')} 几乎也不花什么代价:它就是 ALUSrc 设为常数的 R 型通路,像一个不带存储器的 load。</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "add 的通路",
  },
  {
    kicker: '5.5', title: "执行分支", sub: E.beq.asm,
    body: `
      <p class="lede">分支决定下一条指令从哪里来:如果 ${c('x5')} 等于 ${c('x6')},${c(E.beq.asm)} 就向前跳 16 字节。</p>
      <p>ALU 把两个寄存器相减(${E.beq.regs.x5} − ${E.beq.regs.x6} = 0),并拉起它的<b>零</b>标志。同时,分支加法器算出目标:PC 即 ${M.hex(E.beq.pc)},加上符号扩展的偏移量 16,得到 ${M.hex(E.beq.target)}。</p>
      <p>然后 PC 多路选择器做选择:如果指令是分支<i>并且</i>零标志为 1,就选目标;否则选 PC + 4。这个选择信号是 <b>PCSrc</b> = Branch AND Zero。这里两个寄存器相等,所以下一个 PC 是 ${M.hex(E.beq.next)}。</p>
      <p>偏移量是相对于分支指令自身地址的,所以代码可以装入存储器的任何位置,其中的分支仍然有效。RISC-V 的分支偏移量总是偶数(指令位于偶数地址),所以 B 型格式不存最低位,使可达范围翻倍到 ±4 KiB。</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "发生跳转的分支的通路",
  },
  {
    kicker: '5.6', title: "控制单元", sub: "从操作码到控制信号",
    body: `
      <p class="lede">控制单元是组合逻辑,输入是操作码,输出是控制信号。它的全部工作就是一张真值表:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>:在时钟沿写寄存器堆。<b>MemWrite</b>:写数据存储器。</li><li><b>ALUSrc</b>:ALU 的第二个操作数来自寄存器(0)还是常数(1)。</li><li><b>ResultSrc</b>:写回 ALU 的结果(0)还是 load 出的字(1)。</li><li><b>ImmSrc</b>:要扩展哪种格式的常数。<b>Branch</b>:这是一条分支指令。</li><li><b>ALUOp</b>:加(00)、减(01),或者看 funct3 和 funct7(10)。第二个小译码器把它变成第 2 章的 ALU 控制。</li></ul>
      <p>x 表示“无关项”:对这条指令来说,数据通路没有任何部分使用该信号(store 不写寄存器,所以结果来源无所谓)。无关项可以让逻辑进一步化简。</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "控制信号",
  },
  {
    kicker: '5.7', title: "性能", sub: "最慢的指令决定时钟",
    body: `
      <p class="lede">一个程序要运行多久?三个因素,即处理器性能的<b>铁律</b>:</p>
      <p><b>CPU 时间 = 指令数 × 每条指令的周期数(CPI)× 时钟周期</b></p>
      <p>单周期处理器的 CPI 恰好是 1,但时钟周期必须容得下最慢的指令。取下面这些假设的部件延迟(${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}),每条指令的关键路径是:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>load 最慢:它要经过两个存储器。所以 T<sub>c</sub> = ${M.TC} ps(${M.GHZ.toFixed(2)} GHz),每条指令都要付出这个时间,即使是只需 ${M.pathPs('rtype')} ps 的 add 也一样。一个有 ${big(M.IC)} 条指令的程序需要 ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s。</p>
      <p>这种浪费就是单周期设计的缺陷。真实的处理器把每条指令拆成若干步,每步用一个更短的周期,并让不同指令的步骤相互重叠:这就是流水线,见第 6 章。</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "每条指令的通路",
  },
  {
    kicker: '5.8', title: "阿姆达尔定律", sub: "加速工作的一部分",
    body: `
      <p class="lede">把计算机的某一部分变快,整体加速的幅度会比你希望的小,因为其余部分仍然一样慢。吉恩·阿姆达尔(Gene Amdahl)在 1967 年给出了定量的结果。</p>
      <p>如果有一部分 <i>f</i> 的时间花在你改进的那一部分上,并且你使该部分快 <i>s</i> 倍,那么总的加速比是</p>
      <p><b>加速比 = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>图中取 <i>f</i> = ${M.AM.f},把红色部分加速到 ${M.AM.s}×。总体:1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>,而不是 ${M.AM.s}×。即使这一部分无限快,也只是去掉红色的条:极限是 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×。</p>
      <p>设计者处处应用的两条经验:<b>加速常见情况</b>,因为只有 <i>f</i> 大才值得;以及对并行计算来说,无论加多少处理器,不能并行运行的那一部分都会限制加速比。并行工作占 95% 时,一千个核的加速比也不到 20×。</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "加速 80% 的工作",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "单周期数据通路:每条指令在一个时钟周期内完成。", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "总线:每条 32 根导线,画成一条线。", facts: () => [['width', "32 位"]] },
  dp_lw: { text: "load:寄存器 + 常数 → 地址 → 存储器 → 寄存器。", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} 存入 x6`]] },
  dp_sw: { text: "store:寄存器 + 常数 → 地址;第二个寄存器的值写入存储器。", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "R 型:两个寄存器经过 ALU,再回到一个寄存器。", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "分支:相减来比较;若为零则 PC + 偏移量。", facts: () => [["树枝", 1], ['zero', +M.EX.beq.taken], ["下一个 PC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "由控制单元设定的数据通路。", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "主译码器的真值表。", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "每条指令的关键路径,由各部件延迟相加得到(假设值)。", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "时钟周期必须容得下最慢的指令。", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "之前:要改进的部分和其余部分。", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "之后:只有被改进的部分缩短。", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["被加速的部分", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
