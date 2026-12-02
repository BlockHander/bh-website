// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "组合逻辑", sub: "输出只取决于当前输入的电路",
    body: `
      <p class="lede">第 1 章是在纸上做数的加法。处理器则用电路来加,这些电路由少数几种简单部件搭成,称为逻辑门。</p>
      <p>图中是一个<b>全加器</b>:五个门,把三个位相加,即一列的两个位和送入的进位,产生一个和位与一个进位输出。它逐个走过全部八种输入组合。红色导线携带 1,灰色的携带 0。</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>它的输出只取决于此刻的输入:它没有记忆。这样的电路是<b>组合电路</b>。本章从晶体管开始把它们搭起来:门、布尔代数、多路选择器、加法器,最后是<b>ALU</b>,处理器的算术核心。第 3 章加入存储。</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "全加器,每一行",
  },
  {
    kicker: '2.1', title: "作为开关的晶体管", sub: "CMOS:一个开关在上,一个开关在下",
    body: `
      <p class="lede">数字芯片中的晶体管被当作开关使用,由一根导线控制它的通断。现代处理器有几十亿个晶体管。</p>
      <p>芯片使用两种晶体管,合称 <b>CMOS</b>(互补金属氧化物半导体):</p>
      <ul><li><b>nMOS</b> 晶体管在栅极为 1 时导通;</li><li><b>pMOS</b> 晶体管在栅极为 0 时导通(符号上的小圆圈)。</li></ul>
      <p>最简单的门,反相器(NOT),各用一个。pMOS 把输出接到电源,nMOS 把输出接到地,输入同时驱动两者。当 A 为 0 时,pMOS 导通,把 Y 拉高到 1。当 A 为 1 时,nMOS 导通,把 Y 拉低到 0。每次恰好有一个导通,所以输出总是被驱动,电源和地之间几乎没有电流,这就是 CMOS 空闲时功耗那么低的原因。</p>
      <p>同样的思路可以搭出每一种门。NAND 在输出上方并联两个 pMOS,在下方串联两个 nMOS:${M.NAND_T} 个晶体管。AND 是 NAND 后面接一个反相器,${M.AND_T} 个晶体管,所以设计者习惯用 NAND 和 NOR 来思考。</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "一个 CMOS 反相器",
  },
  {
    kicker: '2.2', title: "逻辑门", sub: "六种函数及其真值表",
    body: `
      <p class="lede">门输入若干位,输出一位。它的<b>真值表</b>列出每种输入组合对应的输出:有 <i>n</i> 个输入,就有 2${sup('n')} 行。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>:${d}时为 1。</li>`).join('')}</ul>
      <p>在布尔记法中,AND 写成乘积(<i>AB</i>),OR 写成和(<i>A</i> + <i>B</i>),XOR 写成 <i>A</i> ⊕ <i>B</i>,NOT 用上划线(${ov("<i>A</i>")})或撇号表示。</p>
      <p>只用 NAND 就能搭出所有其他的门:NOT A 就是 A NAND A,AND 是 NAND 后接 NOT,OR 是对取反的输入做 NAND(见下一页)。NOR 也一样。具有这种性质的门叫做<b>通用门</b>。</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "六种门,四行",
  },
  {
    kicker: '2.3', title: "布尔代数", sub: "改写电路的规则",
    body: `
      <p class="lede">布尔代数让你把一个电路改写成更小或更快、但计算同一函数的电路。</p>
      <p>大多数规则看起来像普通代数:<i>A</i>·1 = <i>A</i>,<i>A</i> + 0 = <i>A</i>,<i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>。有些则不然:<i>A</i> + <i>A</i> = <i>A</i>,<i>A</i> + 1 = 1,<i>A</i> + ${ov("<i>A</i>")} = 1,<i>A</i>${ov("<i>A</i>")} = 0,以及 <i>A</i> + <i>AB</i> = <i>A</i>。</p>
      <p>最有用的一对是<b>德摩根定律</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;且&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>用话说:NAND 就是输入取反的 OR,NOR 就是输入取反的 AND。图中用真值表唯一的办法,逐行检验第一条定律:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A 或 NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“推泡泡”是设计者的用法:如果门从 AND 变成 OR(或反过来),并且通过它的其他每根导线都取反,那么反相器就可以滑过这个门。</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "两个电路,一个函数",
  },
  {
    kicker: '2.4', title: "从真值表到电路", sub: "积之和",
    body: `
      <p class="lede">任何真值表都可以机械地变成电路:输出为 1 的每一行用一个 AND,再用一个 OR 把它们合起来。</p>
      <p>图中的函数是<b>多数函数</b>:A、B、C 中至少有两个为 1 时 Y 为 1。它在 ${M.MINTERMS.length} 行上为 1:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>这些行中的每一行是一个乘积项(<b>最小项</b>):${ov("<i>A</i>")}<i>BC</i>、<i>A</i>${ov("<i>B</i>")}<i>C</i>、<i>AB</i>${ov("<i>C</i>")}、<i>ABC</i>。它们的 OR 就是<b>积之和</b>,正确但很大:四个 3 输入 AND 和一个 OR。</p>
      <p>化简。<i>ABC</i> 可以与其他每一项合并:${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>,对 <i>AC</i> 和 <i>AB</i> 也一样(规则 <i>X</i> + <i>X</i> = <i>X</i> 让 <i>ABC</i> 可以用三次)。结果就是图中的电路:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>卡诺图</b>可以凭眼力对至多四个左右的输入做同样的分组;设计工具则用算法对成千上万个输入这样做。全加器的进位输出就是这个多数函数。</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "三个输入的多数",
  },
  {
    kicker: '2.5', title: "多路选择器与译码器", sub: "选择与选中",
    body: `
      <p class="lede">处理器里到处都是选择:读哪个寄存器,写回哪个值,下一个地址是哪个。做选择的部件就是<b>多路选择器</b>。</p>
      <p>2 选 1 多路选择器(<b>mux</b>)有两个数据输入 D0 和 D1,以及一个选择输入 S。S 为 0 时输出 D0;S 为 1 时输出 D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>每个 AND 只在选择信号允许时才让它的数据输入通过,OR 取通过的那一个。有 2${sup('k')} 个输入的多路选择器需要 <i>k</i> 位选择信号。更宽的数据只是重复这个电路:32 位的 2 选 1 多路选择器是 32 个这样的电路共用一个 S。</p>
      <p><b>译码器</b>做相反的工作:<i>n</i> 个输入位恰好打开 2${sup('n')} 个输出中的一个。2 到 4 译码器输入 ${c('10')} 时,输出 ${M.DEC(1, 0).indexOf(1)} 被拉高。译码器用来在寄存器堆中选一个寄存器,或在存储器中选一行。</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "一个 2 选 1 多路选择器",
  },
  {
    kicker: '2.6', title: "加法器", sub: "半加器和全加器",
    body: `
      <p class="lede">把两个位相加得到一个 2 位的答案:1 + 1 = ${c('10')}。它的低位是 A XOR B,高位是 A AND B。</p>
      ${tbl(['A', 'B', "C(进位)", "S(和)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>这就是<b>半加器</b>:一个 XOR 和一个 AND。之所以说是“半”,是因为它没有进位输入,所以只能加最右边一列。</p>
      <p>其他每一列都有三个位要加。本章第一页的<b>全加器</b>由两个半加器和一个 OR 组成:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>用话来读进位:如果一列自己就能<b>产生</b>进位(<i>AB</i>:两个位都是 1),或者它能<b>传播</b>送入的进位(恰好一个位是 1,且 C<sub>in</sub> 是 1),这一列就进位输出。产生和传播这两个概念,是更快的加法器的基础。</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "一个半加器",
  },
  {
    kicker: '2.7', title: "行波进位加法器", sub: "每一位一个全加器,以及等待",
    body: `
      <p class="lede">要加 <i>n</i> 位的数,就把 <i>n</i> 个全加器并排放好,并把每个进位输出接到下一个的进位输入。</p>
      <p>图中用 ${M.RW} 个全加器计算 ${M.RA} + ${M.RB}(${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))})。第 0 位在右边,进位输入为 0。答案 ${M.RSUM} 需要第五位:最后一级的进位输出。</p>
      <p>问题在于时间。第 3 位要等它的进位输入稳定后才知道自己的和,而这要等第 2 位,第 2 位又要等第 1 位。进位<b>逐级波动</b>穿过每一级。如果每一级从进位输入到进位输出需要 ${M.T_FA} ps(假设),${M.W32} 位的行波加法器就可能需要 ${M.W32} × ${M.T_FA} = ${M.T32} ps,即 ${M.T32 / 1000} ns。每个时钟周期做一次加法的话,仅此一项就会把时钟限制在约 ${(1000 / M.T32).toFixed(2)} GHz。</p>
      <p>更快的加法器并行计算各个进位。<b>超前进位</b>加法器根据整组位的产生信号和传播信号,一次算出进位是否离开这一组。前缀加法器把延迟做到随 log₂ <i>n</i> 而不是 <i>n</i> 增长,代价是更多的门。减法不需要新的加法器:A − B = A + ${ov('B')} + 1,即取反的 B,同时把进位输入设为 1(第 1 章的补码)。</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "一个 4 位行波进位加法器",
  },
  {
    kicker: '2.8', title: "ALU", sub: "一个模块,多种运算",
    body: `
      <p class="lede"><b>算术逻辑单元</b>完成指令要求的任何运算:加、减、AND、OR、比较。它是一个加法器加上一些门,再由一个多路选择器选出结果。</p>
      <p>几位控制信号选出运算。在 RISC-V 常见的教科书设计(Harris 和 Harris)中,用三位来完成:</p>
      ${tbl(["ALU 控制", 'operation', `A = ${M.AA},B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>减法重用加法器:把 B 取反并把进位输入设为 1,得到 ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX}(8 位)。<b>小于置位</b>(slt)在 A &lt; B 时输出 1,否则输出 0;它由 A − B 的符号算出(并对溢出作修正)。</p>
      <p>ALU 还给出<b>零标志</b>,当结果的每一位都是 0 时为 1。像“如果 A 等于 B”这样的分支,就是做减法并检查是否为零;第 5 章把它接到程序计数器上。</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU,五种运算",
  },
  {
    kicker: '2.9', title: "传播延迟", sub: "关键路径决定速度",
    body: `
      <p class="lede">门不会立刻作出回答。它的<b>传播延迟</b>是从输入变化到输出稳定的时间,在现代芯片中是几十皮秒。</p>
      <p>电路的延迟就是从任一输入到任一输出中最慢那条路径的延迟,即<b>关键路径</b>。取下面这些假设的门延迟:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>穿过全加器的各条路径是:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>关键路径是 <b>${M.CRIT[0]}</b>,${M.pathDelay(M.CRIT)} ps。和更早就绪,但在输入变化后 ${M.pathDelay(M.CRIT)} ps 之前,任何输出都不可信。</p>
      <p>时钟速度就来自这里。第 3 章在一块逻辑的前后放上寄存器;时钟的节拍不能快于它们之间最慢路径稳定下来的时间。设计者通过更快的结构(超前进位加法器)、减少串联的门,或者把工作拆成几个阶段来缩短关键路径,后者就是流水线(第 6 章)。</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "关键路径",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "全加器:S = A ⊕ B ⊕ Cin,Cout = AB + Cin(A ⊕ B)。", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "电源电压是逻辑 1,地是逻辑 0。", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS 在栅极为 0 时导通;nMOS 在栅极为 1 时导通。恰好有一个导通。", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "输出接到电源或接到地,绝不会同时接两者。", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "输入同时驱动两个栅极。", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "六种基本门,输入都相同。", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND:只有两个输入都是 1 时才为 0。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "先把每个输入取反,再做 OR:与 NAND 的真值表相同(德摩根定律)。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "多数:有两个或更多输入为 1 时为 1。", facts: () => [["Y = 1 的行", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC:三个 AND,再一个 OR。", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1。", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "多路选择器的符号:输入在宽的一边,选择信号在斜边。", facts: () => [['inputs', "2ᵏ 个数据,k 个选择位"]] },
  ha: { text: "半加器:S = A ⊕ B,C = AB。", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} 个全加器,第 0 位在右边。`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `进位穿过每一级:每级 ${M.T_FA} ps(假设)。`, facts: s => [["已稳定的级数", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["32 位的最坏情况", `${M.T32} ps`]] },
  sums: { text: "每个和位只有在它的进位输入到达之后才最终确定。", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU:一个加法器、逻辑门和一个选出结果的多路选择器。", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "两个 8 位操作数。", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "结果,以及零标志(结果为 0 时为 1)。", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "来自指令的控制位选择运算。", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "从输入到输出的每条路径;最慢的是关键路径。", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
