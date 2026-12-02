// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 6 章", title: "流水线", sub: "让指令重叠执行",
    body: `
      <p class="lede">洗衣房里有一台洗衣机、一台烘干机和一张叠衣台。一次只洗一批、从头做到尾，你在烘干和叠衣时洗衣机就闲着。第一批一移到烘干机，就开始洗下一批，每台机器就都不会闲着。</p>
      <p>第 5 章的单周期处理器一次只执行一条指令。数据存储器忙着处理加载指令时，指令存储器、寄存器堆和 ALU 都闲着。</p>
      <p><b>流水线</b>处理器把数据通路切成五级，每两级之间有一个寄存器，并且每个周期启动一条新指令。每条指令仍然要经过每一级，但五条指令同时在途，每级一条，就像一批批的衣服。</p>
      <p>每条指令花的时间和以前一样长（其实还稍长一点）。提高的是<b>吞吐率</b>：每秒完成多少条指令。</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "指令的装配线",
  },
  {
    kicker: '6.1', title: "五个阶段", sub: "以及它们决定的时钟",
    body: `
      <p class="lede">经典的 RISC 流水线把每条指令分成五步，每一步都是第 5 章数据通路的一个切片。</p>
      ${tbl(['stage', "作用", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>这些延迟使用与第 5 章相同的假设元件时间。各级之间的流水线寄存器为下一级保存每条指令的值，每个寄存器要花 clock-to-Q 加建立时间：${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps。</p>
      <p>时钟必须容得下<b>最慢的一级</b>：T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>，而单周期设计是 ${M.TC_SC} ps。所以流水线完成指令的速度是原来的 ${M.SPEED_IDEAL} 倍，而不是 5 倍：各级时间不相等（快的要等），而且寄存器带来额外开销。</p>
      <p>现在一条指令从取指到写回要 5 × ${M.TC_P} = ${M.LAT_P} ps，比 ${M.TC_SC} ps 更长。流水线是用延迟换吞吐率。</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "五个更短的周期",
  },
  {
    kicker: '6.2', title: "流水线图", sub: "k + n − 1 个周期",
    body: `
      <p class="lede"><b>流水线图</b>每条指令画一行，每个时钟周期画一列。每条指令比前一条晚一个周期进入，所以它所在的行向右移一列。</p>
      <p>读一列就能看出处理器在那个周期做什么：在第 5 个周期，第一条指令写回，而第五条正在取指。第一条指令在第 5 个周期完成；此后每个周期完成一条。</p>
      <p>有 <i>k</i> 级时，<i>n</i> 条指令需要 <b><i>k</i> + <i>n</i> − 1</b> 个周期：<i>k</i> 个周期把流水线填满，之后每条剩余的指令各一个周期。这里 ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}。</p>
      <p>对于 ${big(M.N_BIG)} 条指令：${big(M.CYC_BIG)} 个周期 × ${M.TC_P} ps = ${M.NS_P} ns，而单周期是 ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns，加速比为 ${M.SPEED_BIG}。程序很长时，填满流水线的时间就不重要了，CPI 趋近于 1。</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "每条指令一行",
  },
  {
    kicker: '6.3', title: "数据冒险", sub: "需要的值还没写入",
    body: `
      <p class="lede">这张图假设每条指令都相互独立。真实的代码并非如此：</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} 需要 ${c('add')} 算出的 ${c('x5')}。但 ${c('add')} 要到 WB 阶段（第 5 个周期）才把 ${c('x5')} 写入寄存器堆，而 ${c('sub')} 在第 3 个周期的 ID 阶段就要读它。这时读到的是旧值。这就是<b>写后读（RAW）冒险</b>。</p>
      <p>最简单的办法是<b>停顿</b>：让 ${c('sub')} 停在 ID，直到值被写入。寄存器堆在一个周期的前半段写入，后半段读出，所以 ${c('sub')} 可以在第 5 个周期读，也就是 ${c('add')} 写入的同一个周期。这要浪费 ${M.HAZ_STALLS} 个周期，而相互依赖的指令到处都是。</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub 等待 add",
  },
  {
    kicker: '6.4', title: "转发", sub: "在写回之前就使用结果",
    body: `
      <p class="lede">${c('sub')} 需要的值在 WB 之前很早就有了：ALU 在第 3 个周期末算出它，它在 EX 之后的流水线寄存器里。</p>
      <p><b>转发</b>（也叫旁路）增加了从 EX 之后和 MEM 之后的流水线寄存器回到 ALU 输入端的连线，并用多路选择器来选择。<b>冒险检测单元</b>比较寄存器编号：如果 EX 中的指令要读的寄存器，正好是前面一两条的指令即将写入的，它就选择转发来的值，而不是寄存器堆里过时的值。</p>
      <p>图中，${c('sub')} 直接从 ${c('add')} 的 EX 阶段（红色）拿到 ${c('x5')}，而落后两条的 ${c('or')} 从 MEM 阶段（蓝色）拿到。没有停顿：这三条指令仍然每周期完成一条。</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "向前送出的值",
  },
  {
    kicker: '6.5', title: "加载-使用冒险", sub: "转发消除不了的那一次停顿",
    body: `
      <p class="lede">加载指令不同。它的值在 MEM 末尾才从数据存储器中出来，而不是在 EX：</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} 在第 4 个周期的 EX 开始时就需要 ${c('x5')}，但加载指令要到第 4 个周期末才拿到它。没有任何连线能把值及时送回去。冒险检测单元必须让 ${c('add')} 停顿<b>一个周期</b>（一个<b>气泡</b>顶替它沿流水线下行），然后再从 MEM 阶段转发。</p>
      <p>编译器通过<b>调度</b>来帮忙：它在加载指令和使用它的指令之间移入一条独立的指令，这样这个空位就做有用的事，而不是停顿。</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "一个气泡",
  },
  {
    kicker: '6.6', title: "控制冒险", sub: "下一条指令是哪一条？",
    body: `
      <p class="lede">流水线每个周期取一条新指令，但在分支之后，它不知道取哪一条：分支要到 EX 才决定。</p>
      <p>最简单的策略是<b>预测不跳转</b>：继续按顺序取下面的指令。如果分支没有跳转，什么都没损失。如果跳转了，它后面取的两条指令就是错的；它们会被<b>冲刷</b>（在写入任何东西之前变成气泡），并从目标地址重新取指。</p>
      <p>所以一次发生跳转的分支在这里要损失 ${M.BR_PENALTY} 个周期。把分支判断提前（到 ID）可减少到 1 个，代价是 ID 里多了硬件。流水线越深，判断越晚，损失越多：Intel 的 Pentium 4 有 20 级流水线，后来达到 31 级。</p>
      <p>分支大约占六七条指令中的一条，这些损失的周期会累积起来，所以处理器会尝试比“不跳转”猜得更准。</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "两条指令被冲刷",
  },
  {
    kicker: '6.7', title: "分支预测", sub: "根据历史来猜测",
    body: `
      <p class="lede"><b>动态分支预测器</b>会记住每个分支以前的行为，存放在一张按分支地址索引的小表里。</p>
      <p><b>1 位</b>预测器猜测分支上一次怎么走，这次就怎么走。以一个运行 ${M.LOOP_N} 次的循环为例：它的分支跳转 ${M.LOOP_N - 1} 次，然后为了退出不跳转 1 次。1 位预测器在退出时猜错，下一次循环开始时又猜错，因为它上次看到的是“不跳转”：${M.LOOP_N} 次中错 ${M.MISS1} 次，正确率 ${M.ACC1 * 100}%。</p>
      <p><b>2 位</b>预测器是一个有四个状态的饱和计数器。跳转使它上升，不跳转使它下降；在上面两个状态时预测跳转。它要连续猜错两次才会改变主意，所以那一次退出只是削弱了它：${M.LOOP_N} 次中错 ${M.MISS2} 次，正确率 ${M.ACC2 * 100}%。</p>
      <p>现代预测器综合许多分支的历史，在典型代码上的正确率远超 95%。</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "错误次数：1 位与 2 位",
  },
  {
    kicker: '6.8', title: "带停顿的 CPI", sub: "真实的加速比",
    body: `
      <p class="lede">每次停顿和冲刷都会增加周期，所以真实流水线的 CPI 比 1 略高。以一个假设的程序为例：</p>
      ${tbl(['', 'share', 'cost'], [["后面紧跟使用的加载指令", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 个周期"], ["预测错误的分支", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>。</p>
      <p>按性能公式，每条指令的时间 = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps，而单周期是 ${M.TC_SC} ps：快 <b>${M.SPEED_REAL} 倍</b>。冒险使理想的 ${M.SPEED_IDEAL} 倍打了些折扣，但流水线仍然大幅领先，这就是每个现代处理器都采用流水线的原因。</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "周期都花在哪里",
  },
  {
    kicker: '6.9', title: "超越简单流水线", sub: "超标量与乱序执行",
    body: `
      <p class="lede">流水线每个周期最多完成一条指令。要更快，处理器就同时启动多条。</p>
      <p><b>超标量</b>处理器有多份数据通路。图中的双发射处理器每个周期取指、译码并执行两条指令：${M.WIDE_CYCLES} 个周期内完成 ${M.WIDE_N} 条独立指令，稳态下每周期 ${M.WIDE_IPC} 条指令（IPC），CPI 为 1/${M.WIDE_IPC}。如今的高端内核宽度为四到八甚至更多。</p>
      <p>只有存在独立的指令，宽度才有用。<b>乱序执行</b>处理器会向前查看一个窗口内即将执行的指令，只要某条指令的输入已就绪就启动它，而不是按程序顺序等待。<b>寄存器重命名</b>消除因重复使用寄存器名而产生的假依赖，重排序缓冲区则按程序顺序提交结果，所以程序察觉不到区别。</p>
      <p>与分支预测一起，这使一个内核可以同时让数百条指令在途。</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "每个周期两条指令",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "五级流水线：每个周期进入一条指令。", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "单周期：每条指令都要为最慢的那条付出时间。", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "每一级占一个时钟周期；快的要等。", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "五级流水线中的五条指令。", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "没有转发时，sub 在 ID 等待，直到 add 写入 x5。", facts: () => [['stalls', M.HAZ_STALLS], ["x5 已写入", "周期 5"]] },
  d_forward: { text: "转发：结果从流水线寄存器直接送到 ALU。", facts: () => [['stalls', 0], ["送给 sub", "来自 EX"], ["送给 or", "来自 MEM"]] },
  d_loaduse: { text: "加载指令的值要到 MEM 之后才就绪：一个气泡。", facts: () => [['stalls', 1]] },
  d_branch: { text: "发生跳转的分支会冲刷它后面取的指令。", facts: () => [["决定于", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "循环分支的结果及各预测器的错误（红色）。", facts: () => [['1-bit', `正确率 ${M.ACC1 * 100}%`], ['2-bit', `正确率 ${M.ACC2 * 100}%`]] },
  counter: { text: "2 位饱和计数器。", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "不跳转"], ['actual', x.y ? 'taken' : "不跳转"]]; } },
  cpibar: { text: "CPI：每条一个周期，加上停顿和冲刷。", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "每条指令的时间，按性能公式。", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "双发射超标量：每一级两条指令。", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
