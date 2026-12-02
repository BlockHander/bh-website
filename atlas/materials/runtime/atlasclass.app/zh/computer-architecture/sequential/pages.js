// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "第 3 章", title: "时序逻辑", sub: "会记忆的电路",
    body: `
      <p class="lede">第 2 章的电路会“遗忘”：输入一变，原来的输出就没了。计算机必须记住东西，从下一条指令的地址到每一个变量。存储只靠一个技巧：<b>反馈</b>。</p>
      <p>把两个反相器接成一个环。如果 Q 是 1，下面的反相器使 Q̄ 为 0，上面的反相器又把这个 0 变回 1。这个环自己保持自己：它是<b>双稳态</b>的，有两个稳定状态，只要有电，停在哪个状态都能一直保持。</p>
      <p>要存入一个新的位，必须有东西把这个环强行推到另一个状态，就是图中红色的那一推。之后它同样牢固地保持新值。</p>
      <p>带记忆的电路是<b>时序</b>电路：它们的输出不只取决于现在的输入，还取决于以前发生过什么。本章先用这个环搭出锁存器和触发器，再搭出寄存器、计数器和状态机，最后讲它们允许的时钟速度，以及构成存储器的单元阵列。</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "两个反相器保持一个位",
  },
  {
    kicker: '3.1', title: "SR 锁存器", sub: "置位、复位和保持",
    body: `
      <p class="lede">把反相器换成或非门，这个环就有了两个可以推动它的输入：S（置位）和 R（复位）。</p>
      <p>或非门只在两个输入都是 0 时输出 1。所以 R 上的 1 迫使 Q 变为 0，S 上的 1 迫使 Q̄ 变为 0，从而使 Q 为 1。两者都是 0 时，每个或非门只是把对方的输出取反，锁存器就<b>保持</b>。</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q（不变）", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0（且 Q̄ 为 0）", "不允许"]])}
      <p>图中依次运行保持、置位、保持、复位、保持。注意第三步：S 已经回到 0，Q 却仍然是 1。这就是记忆。</p>
      <p>要避免 S = R = 1：它使两个输出都为 0，Q 和 Q̄ 不再互为相反，而当两个输入随后同时回到 0 时，锁存器可能稳定在任一状态。下一页的 D 锁存器就是为了让这种情况永远不会发生。</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "一个 SR 锁存器",
  },
  {
    kicker: '3.2', title: "D 锁存器", sub: "时钟为高电平时是透明的",
    body: `
      <p class="lede">SR 锁存器问的是“置位还是复位？”。多数电路想问的是更简单的问题：“现在就存下这个位。”<b>D 锁存器</b>就做这件事。</p>
      <p>它有一个数据输入 D 和一个时钟输入 CLK。SR 锁存器前面的两个门使 S = D、R = NOT D，但只在 CLK 为 1 时成立。所以：</p>
      <ul><li>CLK 为 1 时，锁存器是<b>透明</b>的：Q 跟随 D；</li><li>CLK 为 0 时，它是<b>不透明</b>的：Q 保持 CLK 下降时 D 的值。</li></ul>
      <p>图中的阴影带是 CLK 为 1 的时间。在阴影带内，红色的 Q 复制 D，包括第二个高电平阶段里那个短暂的毛刺；在阴影带外，Q 是平的。</p>
      <p>问题就出在透明。如果锁存器的输出经过逻辑电路又回到它自己的输入，一个值就可能在一个高电平阶段里绕环好几圈。设计者希望每个值在每个时钟周期里恰好前进一步，触发器就能做到。</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "D 锁存器的波形",
  },
  {
    kicker: '3.3', title: "D 触发器", sub: "每个上升沿采样一次",
    body: `
      <p class="lede">把两个 D 锁存器串联，并用相反的时钟，就得到<b>D 触发器</b>：它只在 CLK 由 0 升到 1 的那一瞬间把 D 复制给 Q。</p>
      <p>第一个锁存器（主锁存器）在 CLK 为 0 时透明；第二个（从锁存器）在 CLK 为 1 时透明。它们从不同时透明，所以数据只能在时钟上升、主锁存器关闭而从锁存器打开的那一刻通过。其他任何时候 Q 都保持不变。</p>
      <p>比较图中两条 Q 曲线。触发器只在 ${M.EDGES.length} 个上升沿（红线）处变化。第二个周期里 D 上的毛刺被锁存器放了过去，却从未到达触发器的 Q，因为它前后两个沿处的 D 都是 0。</p>
      <p>这是<b>同步</b>设计的基础，几乎所有数字芯片都用它：所有状态都存在同一个时钟的触发器里，在两个时钟沿之间由组合逻辑算出下一个状态。每个周期一切都恰好前进一步。触发器符号上的小三角表示它是边沿触发的时钟输入。</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "D 触发器与锁存器的对比",
  },
  {
    kicker: '3.4', title: "寄存器和寄存器堆", sub: "排成一排的触发器",
    body: `
      <p class="lede"><b>寄存器</b>是共用一个时钟的 <i>n</i> 个触发器，存放一个 <i>n</i> 位的值。32 位寄存器就是 32 个触发器。</p>
      <p>处理器把工作中的值放在<b>寄存器堆</b>里：一组带有读写端口的寄存器。RISC-V（32 位版本）有 32 个 32 位寄存器，名为 ${c('x0')} 到 ${c('x31')}。图中显示 ${M.NREG} 个，内容是编出来的。</p>
      <ul><li><b>读端口</b>是组合逻辑：给出寄存器编号，它的值就通过多路选择器输出。有两个读端口，像 ${c('add')} 这样的指令就可以同时读出两个操作数。这里读的是 ${c(`x${M.READ[0]}`)} 和 ${c(`x${M.READ[1]}`)}。</li>
      <li><b>写端口</b>只在时钟沿改变寄存器。译码器把寄存器编号变成独热的使能信号，所以只有那一个寄存器装入写入的数据。这里 ${M.WRITE.value} 被写入 ${c(`x${M.WRITE.reg}`)}。</li></ul>
      <p>因为写入发生在时钟沿，而读出可以在任何时候，所以一条指令可以在同一个周期里读一个寄存器并写同一个寄存器，而且读到的是旧值。RISC-V 中 ${c('x0')} 被接成 0：写入它的数据会被丢弃。</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "一个寄存器堆",
  },
  {
    kicker: '3.5', title: "计数器", sub: "寄存器和加法器组成的环",
    body: `
      <p class="lede">最简单而有用的时序电路是计数器：一个寄存器，它的输出经过一个加 1 的加法器，再回到寄存器的输入。</p>
      <p>在两个时钟沿之间，加法器算出 count + 1。每个上升沿，寄存器装入这个值。于是寄存器依次是 0、1、2、……、${M.CMAX - 1}，然后回到 0，因为 ${M.CB} 位只能表示 ${M.CMAX} 个值（第 1 章的溢出，如今派上了用场）。</p>
      <p>每个处理器的核心都有这样一个电路：<b>程序计数器</b>（PC），它保存下一条指令的地址，每个周期通常加 4（一条 32 位指令）。第 5 章会加上多路选择器，让分支可以装入别的值。</p>
      <p>处理器还会数周期来给代码计时。RISC-V 有一个 64 位的周期计数器；在 ${M.GHZ} GHz 下，32 位计数器 ${M.WRAP32.toFixed(2)} 秒就会回绕，而 64 位计数器能用约 ${Math.round(M.WRAP64)} 年。</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "一个 3 位计数器",
  },
  {
    kicker: '3.6', title: "有限状态机", sub: "状态、输入、下一状态",
    body: `
      <p class="lede">任何时序电路都是一个<b>有限状态机</b>（FSM）：一个保存当前状态的寄存器，一块根据状态和输入算出下一状态的逻辑，以及一块算出输出的逻辑。</p>
      <p>图中是一个经典例子：控制两条相交道路 A 和 B 的红绿灯控制器，传感器 TA 和 TB 报告车流。它有 ${M.STATES.length} 个状态，所以用 ${M.NBITS} 个触发器：</p>
      ${tbl(['state', "A 灯", "B 灯", "下一状态"], [['S0', 'green', 'red', "TA 时为 S0，否则为 S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "TB 时为 S2，否则为 S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>每个时钟节拍，状态机读取传感器，沿一条箭头移动。输出，即两盏灯，只取决于状态：这是<b>摩尔</b>（Moore）型状态机。在<b>米利</b>（Mealy）型状态机中，输出还可以直接取决于输入，这样能省状态，但输出可能在两个时钟沿之间变化。</p>
      <p>设计一个状态机有固定的步骤：画出状态图，用二进制给状态编号，写出下一状态和输出的真值表，再像第 2 章那样把它们搭出来。处理器的控制单元就是这样一种状态机，只是更大。</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "一个红绿灯控制器",
  },
  {
    kicker: '3.7', title: "时序与时钟周期", sub: "时钟最快能多快",
    body: `
      <p class="lede">在一个时钟沿，寄存器 1 发出一个新值。它必须穿过逻辑电路，在下一个时钟沿之前一点点到达寄存器 2。这场赛跑决定时钟周期。</p>
      <p>三种延迟，数值是假设的：</p>
      <ul><li><b>t<sub>pcq</sub></b>，时钟到 Q：时钟沿之后多久寄存器 1 的输出才变化（${T.pcq} ps）；</li><li><b>t<sub>pd</sub></b>：穿过逻辑电路的关键路径（${T.pd} ps）；</li><li><b>t<sub>setup</sub></b>：在时钟沿之前多久，寄存器 2 的输入必须稳定（${T.setup} ps）。</li></ul>
      <p>时钟周期必须容得下这三者：</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>所以时钟最高可以运行在 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz。要更快，就缩短寄存器之间的逻辑（第 6 章把它分成流水线的各级）。</p>
      <p>还有第二条规则。寄存器 2 的输入在时钟沿之后也必须稳定一段<b>保持时间</b>（${T.hold} ps），所以最快的路径不能太快：t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>，其中 t<sub>ccq</sub> 和 t<sub>cd</sub> 是最短的延迟。这里 ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps，所以满足。保持时间违例不能靠放慢时钟来解决，所以它是更令人头疼的错误。</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "一个周期的时间预算",
  },
  {
    kicker: '3.8', title: "存储阵列", sub: "SRAM 和 DRAM",
    body: `
      <p class="lede">寄存器快但占地大。要存储数百万甚至数十亿个位，芯片使用<b>存储阵列</b>：由微小单元组成的网格，每个单元存一位。</p>
      <p>网格的每一行是一个字。地址送入<b>译码器</b>，它拉高一条<b>字线</b>；该行的每个单元连接到所在列的<b>位线</b>；每列底部的<b>灵敏放大器</b>把微弱的信号变成清晰的 0 或 1。图中一次一个地址，读出它的 ${M.ROWS} 行。</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["一个单元是", `${M.SRAM_T} 个晶体管：两个交叉耦合的反相器和两个访问晶体管`, `${M.DRAM_T} 个晶体管和一个电容`], ["保持它的位", "只要有电", `以电荷的形式，而电荷会漏掉：每一行都要在几毫秒内重写（刷新），DDR4 标准中是 ${M.REFRESH_MS} ms`], ['speed', 'fast', 'slower'], ["密度与每位成本", "密度低，价格贵", "密度高，价格低"], ["用于", "高速缓存、寄存器堆", "主存"]])}
      <p>SRAM 单元就是本章开头的反相器环再加两个开关。DRAM 单元小得多，所以主存用 DRAM，而读它也因此很慢：电容上的电荷必须先被检测，然后再写回去。两者在断电后都会丢失内容；能保存数据的存储（闪存、磁盘）是另一种技术。第 7 章把这些存储器组织成一个层次结构。</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "一个 4 × 4 存储阵列",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "两个反相器成环：每个的输出保持另一个的输入。双稳态。", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "写入就是让这个环被短暂地压倒。", facts: () => [['after', "环保持新值"]] },
  srl: { text: "两个交叉耦合的或非门：S 使 Q 置 1，R 使它复位为 0，两者都为 0 则保持。", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "D 锁存器：CLK 为 1 时 Q 跟随 D，CLK 为 0 时保持。", facts: () => [["透明的条件", "CLK = 1"]] },
  latchwave: { text: "四个时钟周期内的 CLK、D 和锁存器的 Q。", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `D 触发器：${M.FF_LATCHES} 个锁存器，主锁存器和从锁存器，时钟相位相反。`, facts: () => [["更新于", "仅在上升沿"]] },
  ffwave: { text: "触发器的 Q 只在上升沿变化；下面是锁存器的 Q，供比较。", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q（触发器）", M.QF[i]], ["Q（锁存器）", M.QL[i]]]; } },
  regs: { text: `一个寄存器堆：这里有 ${M.NREG} 个 ${M.RW} 位的寄存器（内容是假设的）。`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "写端口：译码器使能一个寄存器；它在时钟沿装入数据。", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]}（时钟沿之前）`]] },
  rports: { text: "两个读端口：组合逻辑，所以值立即输出。", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `一个 ${M.CB} 位寄存器：它的触发器保存计数。`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "加法器在两个时钟沿之间算出 count + 1。", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "每个上升沿，寄存器装入 count + 1。", facts: () => [["回绕于", M.CMAX - 1]] },
  states: { text: "状态图：四个状态，每次转换一条箭头。", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "输出只取决于状态（摩尔型状态机）。", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["A 灯", st[1]], ["B 灯", st[2]]]; } },
  path: { text: "寄存器 1 在一个时钟沿发出数据；寄存器 2 在下一个时钟沿捕获。", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup（假设的值）。", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "由位单元组成的网格；每一行是一个字。", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "译码器恰好拉高一条字线。", facts: s => [["字线", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "位线把被选中那一行的位送到灵敏放大器。", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
