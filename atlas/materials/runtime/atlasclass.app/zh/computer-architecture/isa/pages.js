// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "指令集", sub: "处理器的词汇：RISC-V",
    body: `
      <p class="lede">处理器只懂一小套命令：把这些寄存器相加，加载这个字，跳到那里。这套命令，连同把每条命令写成二进制位的规则，就是它的<b>指令集架构</b>（ISA）。</p>
      <p>ISA 是软件与硬件之间的契约。编译器把 ${c(M.C_LINE)} 变成指令，汇编器把每条指令变成一个 32 位的数，任何实现了该 ISA 的处理器，不论快慢，都以同样的方式执行这个数。</p>
      <p>图中跟随一条语句一步步往下走。设 ${c('b')} 在寄存器 ${c('x6')} 中，${c('c')} 在 ${c('x7')} 中，${c('a')} 在 ${c('x5')} 中，编译器生成 ${c(M.ASM_LINE)}，汇编器再把它编码为 ${c(M.hex(M.ADD_W))}。</p>
      <p>本书使用 <b>RISC-V</b>（读作“risk five”），这是一种开放的 ISA，2010 年始于加州大学伯克利分校，如今从微控制器到数据中心芯片都在使用。任何人都可以不经许可地制造它，而且它的基础指令集小到可以整体学完：本章涵盖 32 位基础整数指令集 RV32I 的大部分内容。这些思想同样适用于 Arm 和 x86。</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "一条语句，编译之后",
  },
  {
    kicker: '4.1', title: "存储程序", sub: "指令是内存中的数据",
    body: `
      <p class="lede">每一台现代计算机背后的思想：程序和数据存放在同一块内存里，都是数字。想运行另一个程序，只要装入另一组数字。</p>
      <p>一个特殊的寄存器，即<b>程序计数器</b>（PC），保存下一条指令的地址。处理器永远重复同一个周期：</p>
      <ol><li><b>取指</b>：取出 PC 所指地址处的 32 位字；</li><li><b>译码</b>：确定是哪种操作、用哪些寄存器；</li><li><b>执行</b>；</li><li>把 PC 加 4（一条指令占 4 字节），除非该指令是自己设置 PC 的分支或跳转指令。</li></ol>
      <p>图中的四条指令位于连续的字地址上：</p>
      ${tbl(['address', 'instruction', "机器码"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>没有任何标记说明这些字是代码。如果 PC 指向程序的数据，处理器就会把数据当作指令来译码。操作系统会把内存页标记为可执行或不可执行，以防攻击者利用的正是这一点。</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "从内存取指",
  },
  {
    kicker: '4.2', title: "寄存器", sub: "共 32 个，以及使用它们的约定",
    body: `
      <p class="lede">RISC-V 中的算术运算只在寄存器之间进行。共有 32 个，从 ${c('x0')} 到 ${c('x31')}，在 RV32I 中每个 32 位宽。</p>
      <p>为什么这么少？寄存器每个周期都要读，所以必须又小又快；而且一条指令要在 32 位里指明最多三个寄存器：32 个寄存器时，每个编号占 5 位。放不下的值留在内存中。</p>
      <p>${c('x0')} 始终读出 0，写入会被忽略。这一个寄存器让许多指令变得“免费”：复制是 ${c("addi x5, x6, 0")}，加载小常数是 ${c("addi x5, x0, 42")}。</p>
      <p>硬件对其余 31 个一视同仁，但软件约定了各自的角色，即<b>调用约定</b>，这样分别编译的函数才能互相调用。汇编代码使用这些角色名：</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "三十二个寄存器",
  },
  {
    kicker: '4.3', title: "算术指令", sub: "三个寄存器，或两个寄存器加一个常数",
    body: `
      <p class="lede">算术指令指明一个目的寄存器和两个源操作数：${c("add rd, rs1, rs2")} 表示 rd = rs1 + rs2。</p>
      <p>图中运行三条，从 ${c('x6')} = ${M.ARITH0.t1} 和 ${c('x7')} = ${M.ARITH0.t2} 开始：</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>最后一条是<b>立即数</b>指令：第二个操作数是写在指令里面的常数。它有 12 位，所以范围是 ${M.IMM_RANGE[0]} 到 ${M.IMM_RANGE[1]}。没有 ${c('subi')}：用带负常数的 ${c('addi')} 就行了。更大的常数分两步构造，先 ${c('lui')}（加载高 20 位），再 ${c('addi')}；汇编器的 ${c('li')} 会替你完成这件事。</p>
      <p>同样的模式也适用于逻辑和移位运算：${c('and')}、${c('or')}、${c('xor')}、${c('sll')}、${c('srl')}、${c('sra')}、${c('slt')}，每种都有立即数形式（${c('andi')}、${c('slli')}、……）。乘法和除法在 M 扩展中（${c('mul')}、${c('div')}），几乎每个 RISC-V 处理器都包含它。</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "操作数进，结果出",
  },
  {
    kicker: '4.4', title: "内存：加载与存储", sub: "仅有的访问内存的指令",
    body: `
      <p class="lede">RISC-V 是<b>加载-存储</b>架构：算术运算只作用于寄存器，只有加载和存储指令在寄存器与内存之间搬运数据。</p>
      <p>内存是一个巨大的字节数组，每个字节都有地址。一个 32 位的字占 4 个连续字节，所以 ${c('int')} 数组的相邻元素相距 4 个地址：A[<i>i</i>] 位于 base + 4<i>i</i>。</p>
      <p>加载指令给出一个基址寄存器和一个常数偏移量：${c(`lw x9, ${M.LW.imm}(x10)`)} 加载地址 x10 + ${M.LW.imm} 处的字。数组在 x10 中的地址为 ${c(h4(M.BASE))} 时，就是 ${c(h4(M.LW_ADDR))}，即元素 A[${M.LW_INDEX}]，x9 变成 ${M.LW_VAL}。存储则相反：执行 ${c("addi x9, x9, 1")} 之后，${c(`sw x9, ${M.SW.imm}(x10)`)} 把 ${M.STORE_VAL} 写入 A[3]。</p>
      <p>一个字中哪个字节排在前面？RISC-V 是<b>小端</b>序：最低有效字节放在最低地址。存放在 ${c(h4(M.ENDIAN.at))} 的字 ${c(M.hex(M.ENDIAN.word))} 排列为 ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}。x86 和大多数 Arm 系统也是小端序；网络协议则按大端序发送。</p>
      <p>其他大小的数据有各自的加载指令：${c('lb')} 和 ${c('lbu')}（一个字节，按符号扩展或零扩展）、${c('lh')} 和 ${c('lhu')}（2 字节），以及存储指令 ${c('sb')}、${c('sh')}。</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "一次加载和一次存储",
  },
  {
    kicker: '4.5', title: "分支与循环", sub: "改变程序计数器",
    body: `
      <p class="lede">判断和循环来自<b>分支</b>指令：比较两个寄存器，如果条件成立，就把 PC 设为另一个地址，而不是 PC + 4。</p>
      ${tbl(['branch', "跳转条件"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2（有符号）"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2（有符号）"], [c("bltu, bgeu"), "同上，按无符号数比较"]])}
      <p>${c("j L")} 无条件跳转（它就是 ${c("jal x0, L")}）。没有“大于则跳转”：把 ${c('blt')} 的两个操作数交换即可。</p>
      <p>图中的循环对 ${c(h4(M.BASE))} 处的 ${M.N_ARR} 个元素的数组求和（其地址放在 ${c('a0')} 中）：</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>它共执行 ${M.LOOP_STEPS} 条指令，最后 ${c('t1')} 中的和为 sum = ${M.LOOP_SUM}。每一轮花 7 条指令，编译器还能再减少，例如移动指针，而不是每次重新计算 ${c("i × 4")}。顶部的判断执行 ${M.N_ARR + 1} 次：最后一次跳出循环。</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "对数组求和的循环",
  },
  {
    kicker: '4.6', title: "机器码", sub: "指令格式",
    body: `
      <p class="lede">每条 RISC-V 指令都是 32 位，被分成若干字段。少数几种固定的布局，即<b>格式</b>，就涵盖了全部指令。</p>
      <ul><li><b>R 型</b>（三个寄存器）：${fieldRow(M.fieldsR(M.ADD_W))}。这就是 ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}。</li>
      <li><b>I 型</b>（一个寄存器和一个 12 位常数；加载指令也属此型）：${fieldRow(M.fieldsI(M.ADDI.w))}，即 ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}。常数用补码表示。</li>
      <li><b>S 型</b>（存储指令）：常数被拆开放在 rs2 两侧，使 rs1 和 rs2 保持在 R 型中的位置：${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}。</li></ul>
      <p><b>opcode</b>（低 7 位）决定格式和指令类别；<b>funct3</b> 和 <b>funct7</b> 在类别内选出具体操作：${c('add')} 和 ${c('sub')} 只差 funct7 的一位。B 型（分支）、U 型（${c('lui')}）和 J 型（${c('jal')}）也用同样的方式重排常数。</p>
      <p>为什么这么讲究？寄存器字段在每种格式中位置相同，硬件就可以在弄清指令是什么之前先读寄存器；每个常数的符号位也总是第 31 位。规整就是速度。</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "三种画幅",
  },
  {
    kicker: '4.7', title: "过程调用与栈", sub: "jal、ret 和保存寄存器",
    body: `
      <p class="lede">函数调用必须跳到函数里，之后还要跳回来。${c("jal ra, square")} 完成前一步：它把下一条指令的地址（PC + 4）存入 ${c('ra')}，然后跳转。</p>
      <p>函数用 ${c("jalr x0, 0(ra)")} 返回，写作 ${c('ret')}：跳到 ${c('ra')} 中的地址。参数放在 ${c('a0')}–${c('a7')}，结果通过 ${c('a0')} 返回。图中求 ${M.ARG} 的平方：${c('a0')} 传入时是 ${M.ARG}，返回时是 ${M.RET}。</p>
      <p>调用其他函数的函数会覆盖 ${c('ra')}，所以必须先把它存进内存，也就是<b>栈</b>。栈从高地址向下增长，${c('sp')} 指向栈顶。函数通过从 ${c('sp')} 减去一个数来建立<b>栈帧</b>（${M.FRAME} 字节，使 ${c('sp')} 保持为 16 的倍数），存入需要保留的值，并在返回前全部恢复：</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>（这里的 ${c('square')} 不调用任何函数，所以不必保存 ${c('ra')}；之所以写出来，是因为每个非叶子函数都必须这样做。）同一个栈帧还存放被保存的 ${c('s')} 寄存器和局部变量。每次调用都有自己的栈帧，所以递归自然可行。</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "一次调用、一个栈帧、一次返回",
  },
  {
    kicker: '4.8', title: "RISC 与 CISC", sub: "设计指令集的两种方式",
    body: `
      <p class="lede">RISC-V 是一种 <b>RISC</b>（精简指令集计算机）：指令简单、长度一致，算术运算只在寄存器之间进行。大多数 PC 使用的 x86 是一种 <b>CISC</b>（复杂指令集计算机）。</p>
      ${tbl(['', "RISC（RISC-V、Arm）", "CISC（x86）"], [["指令长度", `固定：${M.RV_LEN} 字节`, `1 到 ${M.X86_MAX} 字节`], ["内存操作数", "只有加载和存储指令", "多数指令都可以使用内存"], ['registers', "31 个通用寄存器 + 零寄存器", "16 个通用寄存器（x86-64）"], ['decoding', "简单，可并行", "必须找出每条指令在哪里结束"]])}
      <p>图中把四条 x86 指令首尾相接排开，每条的长度（字节）为：${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}。译码器要先算出这一条的长度，才知道下一条从哪里开始。RISC-V 的字总是每 4 字节开始一个。</p>
      <p>CISC 出现在内存稀缺、程序靠手写的年代：代码紧凑，指令强大。如今 x86 处理器在内部把指令翻译成简单的类 RISC 操作，差别主要在译码器。RISC-V 还有一个可选的压缩扩展，提供 2 字节指令以使代码更紧凑，但指令长度仍然只有两种。</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "定长与变长",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "高级语言中的一条语句。", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "编译器的输出：一条 RISC-V 指令。", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "汇编器的输出：一个 32 位的字。", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "指令是内存中的字，相隔 4 字节。", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC 保存正在被取出的指令的地址；它通常增加 4。", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "取指、译码、执行、更新 PC：周而复始。", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 个寄存器；x0 始终为 0。名称按调用约定。", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "指令读写的寄存器。", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU 完成运算。", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "数组的各个字，相隔 4 字节（假设的值）。", facts: () => M.ARR.map((v, i) => [`A[${i}] 位于 ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "加载或存储把一个常数偏移量加到基址寄存器上。", facts: () => [["基址 x10", h4(M.BASE)], ["加载偏移量", M.LW.imm], ["存储偏移量", M.SW.imm]] },
  addr: { text: "有效地址：基址 + 偏移量。", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "小端序：最低有效字节在前。", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "每条指令之后循环中各寄存器的值。", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "被求和的数组（假设的值）。", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "R 型：funct7、rs2、rs1、funct3、rd、opcode。", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "I 型：一个 12 位补码常数取代 funct7 和 rs2。", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "S 型：常数被拆开，使 rs1 和 rs2 保持原位。", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "栈向下增长；栈帧中存放被保存的寄存器和局部变量。", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["已保存 ra", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp 向下移动 ${M.FRAME} 字节以建立栈帧，再向上移回以释放它。`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra 保存返回地址；a0 先是参数，后是结果。", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V：每条指令 4 字节，且对齐。", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86：指令长 1 到 ${M.X86_MAX} 字节。`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
