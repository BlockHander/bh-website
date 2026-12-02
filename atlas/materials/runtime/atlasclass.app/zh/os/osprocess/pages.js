// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "第 2 章", title: "过程", sub: "一个正在运行的程序",
    body: `
      <p class="lede">程序是放在磁盘上的一个指令文件。<b>进程</b>就是这个程序在运行:它被装入内存,带着一个 CPU 所需的状态,并由内核跟踪它。</p>
      <p>同一个程序运行 2 次,就得到由一个程序产生的 2 个进程,每个进程都有自己的内存和自己在代码中的位置。</p>
      <p>一个进程由以下部分组成:</p>
      <ul>
        <li>它的<b>地址空间</b>,即它能看到的内存。图中(一个 ${M.SPACE_KB} KB 的玩具空间)<b>代码</b>在底部,然后是<b>数据</b>(全局变量),再往上是<b>堆</b>,程序每调用一次 <code>malloc</code>,堆就向上增长。<b>栈</b>从顶部开始向下增长,每调用一个函数就多一个栈帧。它们之间的空间是空闲的;</li>
        <li>它的<b>寄存器</b>,首先是<b>程序计数器</b>(PC:下一条指令)和<b>栈指针</b>(SP:栈顶);</li>
        <li>它的<b>打开的文件</b>,用小整数编号。每个进程一开始都有 0(标准输入)、1(标准输出)和 2(标准错误)。</li>
      </ul>
      <p>堆和栈朝着对方增长。图中它们各增长 ${M.HEAP_GROW} KB,然后缩回来;静止时,中间的空隙是 ${M.FREE_KB(s0).toFixed(0)} KB。真实的 64 位地址空间大得多,它们基本上不会相遇;物理内存会先用完。</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "一个地址空间",
  },
  {
    kicker: "2.1 · 状态", title: "运行、就绪、阻塞", sub: "进程可能处于的状态",
    body: `
      <p class="lede">在一个 CPU 核上,同一时刻只有一个进程在运行。其他进程都在等待,而等的是什么很重要。</p>
      <ul>
        <li><b>运行:</b>在 CPU 上,正在执行指令。</li>
        <li><b>就绪:</b>现在就可以运行,但 CPU 正被另一个进程占用。</li>
        <li><b>阻塞</b>(或等待):在某件事发生之前不能运行,通常是等一次 I/O 请求完成。</li>
      </ul>
      <p>图中跟踪了一个进程的各次状态变化:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>只有调度程序能把进程从就绪变成运行。进程阻塞对机器来说并不是浪费时间:当这个进程在等磁盘(要花几毫秒)时,调度程序会改为运行一个就绪的进程。进程不会直接从阻塞变成运行;它的 I/O 完成后,会重新加入就绪进程的行列,等待轮到自己。</p>
      <p>还有 2 种状态位于进程生命的两端:正在被创建,以及已经结束但还没有被清理(<b>僵尸进程</b>,见第 2.4 页)。</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "一个进程的状态",
  },
  {
    kicker: "2.2 · 上下文切换", title: "PCB 和上下文切换", sub: "进程如何被暂停和恢复",
    body: `
      <p class="lede">要让一个进程能在任何地方停下来,之后又能像什么都没发生过一样继续运行,内核必须准确地保存它停在哪里。</p>
      <p>内核为每个进程保存一个<b>进程控制块</b>(PCB)。在 Linux 中它叫 <code>task_struct</code>。它保存:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>从进程 A 到进程 B 的<b>上下文切换</b>发生在内核内部,时机是时钟中断之后,或者一次会阻塞的系统调用之后:</p>
      <ol>
        <li>把 A 的寄存器(包括 PC 和 SP)保存到 A 的 PCB 中;</li>
        <li>把 A 标记为就绪(或阻塞);</li>
        <li>把 B 保存的寄存器从 B 的 PCB 载入 CPU,并切换到 B 的页表;</li>
        <li>从内核返回:CPU 从 B 保存的 PC 处继续执行。</li>
      </ol>
      <p>图中(寄存器的值是假设的),A 的 ${M.REGS.join(', ')} 进入它的 PCB,B 的则从它自己的 PCB 中取出。B 从 <code>pc = ${M.PCB_B.regs[0]}</code> 处继续,也就是它被停下时的那条指令。</p>
      <p>一次切换只需几微秒,但它纯粹是开销:切换期间没有任何程序在前进,而且之后 B 会发现 CPU 的缓存里满是 A 的数据。这是时间片长达毫秒、而不是微秒的原因之一。</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "一次上下文切换",
  },
  {
    kicker: "2.3 · fork()", title: "创建一个进程", sub: "fork() 调用 1 次,返回 2 次",
    body: `
      <p class="lede">在类 Unix 系统(Linux、macOS)上,每个新进程都是通过复制一个已有的进程创建出来的。</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> 创建一个<b>子进程</b>,它是<b>父进程</b>的副本:代码相同,内存(变量、堆、栈)是一份副本,打开的文件相同,在程序中的位置也相同。然后两者都从 <code>fork()</code> 的返回处继续执行。唯一的区别是它返回什么:</p>
      <ul>
        <li>在父进程中,返回子进程的进程 ID(这里是 ${M.CHILD});</li>
        <li>在子进程中,返回 0;</li>
        <li>如果没能创建出子进程,在父进程中返回 −1。</li>
      </ul>
      <p>于是 <code>if</code> 让每个进程各走各的路。子进程给<b>它自己那份</b> <code>x</code> 加 1,并输出 ${M.X0 + 1};父进程的 <code>x</code> 仍然是 ${M.X0}。fork 之后它们不共享任何内存。</p>
      <p>哪一行先输出由调度程序决定:两种顺序的输出都是正确的。</p>
      <p>每次 fork,执行后续代码的进程数就翻一倍。连续调用 3 次 <code>fork()</code>,每次都由当时已存在的每个进程各调用一次,最后会有 ${M.forks(3)} 个进程。(复制的代价比听上去小:内核让它们共享内存,只有当一方要写某个页时才复制这个页,这叫<b>写时复制</b>。)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() 和 wait()", title: "运行一个新程序", sub: "shell 如何运行一条命令",
    body: `
      <p class="lede"><code>fork()</code> 复制的是同一个程序。要运行<b>另一个</b>程序,这个副本要把自己替换掉。</p>
      <p><code>exec()</code>(在 Linux 上是系统调用 <code>execve</code>,<code>execvp</code> 等库函数就是基于它)把一个新程序装入调用它的进程:新的代码、新的数据、全新的堆和栈。进程 ID 保持不变,打开的文件仍然打开。如果成功,它<b>永远不会返回</b>:调用它的那段代码已经不存在了。</p>
      <p><code>wait()</code>(或 <code>waitpid</code>)让父进程阻塞,直到某个子进程结束,并取得它的<b>退出状态</b>。shell 就是这样运行每一条命令的:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>已经退出、但还没有被 wait 的子进程是<b>僵尸进程</b>:它的内存已被释放,但它的 PCB 还保留着,好让父进程读取它的退出状态。如果父进程先退出,成为孤儿的子进程会被收养(由 init,即 PID 1,或者指定的“subreaper”收养),由收养者来 wait 它。</p>
      <p>把 fork 和 exec 分开,正是为了让 shell 能在两者之间对子进程做好设置,例如把它的标准输出指向一个文件(<code>ls &gt; out.txt</code>)或一个管道。</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork、exec、wait",
  },
  {
    kicker: "2.5 · 管道", title: "进程之间的通信", sub: "ls | wc -l",
    body: `
      <p class="lede">进程之间不共享内存,所以要协作,就请内核在它们之间搬运数据。最简单的办法是<b>管道</b>。</p>
      <p>管道是内核里的一块缓冲区,有一个写端和一个读端。shell 运行 <code>ls | wc -l</code> 的方式是:创建一个管道,fork 2 次,把 <code>ls</code> 的标准输出指向写端,把 <code>wc</code> 的标准输入指向读端,然后分别 exec 这两个程序。两个程序都不知道这些;它们只是照常写或读。</p>
      <ul>
        <li>如果管道<b>满了</b>,写者就阻塞,直到读者取走一些。</li>
        <li>如果管道<b>空了</b>,读者就阻塞,直到写者放进一些。</li>
        <li>当所有写端都关闭后,对空管道的读取返回 0:文件结束。<code>wc</code> 就是这样知道该输出它的计数了。</li>
      </ul>
      <p>在 Linux 上,管道默认可以容纳 ${M.PIPE_BYTES.toLocaleString('en-US')} 字节(${M.PIPE_PAGES} 个 ${M.PAGE.toLocaleString('en-US')} 字节的页)。图中(${M.SLOTS} 个槽)<code>ls</code> 写得比 <code>wc</code> 读得快,所以管道被填满,<code>ls</code> 阻塞;然后管道被取空,<code>wc</code> 就在空管道上等待。</p>
      <p>阻塞免费完成了协调:较快的进程被暂停,而不是空转,调度程序转而去运行别的进程。第 5 章会用锁和条件变量搭出同样的有界缓冲区。</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "一个管道",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "进程的地址空间:它能使用的所有地址。代码和数据的大小固定;堆和栈会变化。", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB(玩具)`], ["空闲的间隙", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "堆:程序在运行时申请的内存(malloc、new)。它向较高的地址增长。", facts: s => [["堆顶", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "栈:每次函数调用一个栈帧(局部变量、返回地址)。它向较低的地址增长。", facts: s => [["栈顶", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "CPU 的寄存器属于当前正在运行的进程。PC 指向下一条指令,SP 指向栈顶。", facts: () => [['PC', "指向代码"], ['SP', "指向栈"]] },
  p_files: { text: "打开的文件,从 0 开始编号。每个进程一开始都有标准输入、标准输出和标准错误。", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "3 种状态。每个核上有一个进程在运行;就绪的进程等待 CPU;阻塞的进程等待某个事件。", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "“被调度”和“被抢占”是调度程序的动作;“阻塞”和“I/O 完成”则由程序的请求和设备的中断引起。", facts: () => [["阻塞 → 运行", "绝不会直接发生"]] },
  p_proc: { text: "一个进程在各个状态之间走一圈。", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["状态", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "CPU 的寄存器:切换时,它们被保存到一个 PCB,并从另一个 PCB 载入。", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "正在保存,正在载入" : 'saving']]; } },
  p_pcbA: { text: "进程控制块:内核暂停这个进程、之后再恢复它所需要的一切。", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "进程 B 的 PCB 保存着 B 上一次被停下时存下的寄存器。", facts: () => [['pid', M.PCB_B.pid], ["保存的 pc", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "调用 1 次 fork(),返回 2 次:if 让父进程和子进程各走各的路。", facts: () => [["在父进程中", `fork() = ${M.CHILD}`], ["在子进程中", "fork() = 0"]] },
  p_parent: { text: "父进程在 fork() 之后继续,得到的是子进程的 PID。", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "子进程:父进程的内存、文件和位置的副本,有自己的 PID。它做的修改不会影响父进程。", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "一个 shell:读取一条命令,fork,在子进程中 exec 它,等待它结束,然后重复。", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "子进程:exec 前后 PID 相同,但程序不同。", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell(副本)"]] },
  p_zombie: { text: "僵尸进程只保留它的退出状态,直到父进程 wait 它。", facts: () => [["由谁回收", "wait / waitpid"], ["孤儿进程由谁收养", "init(PID 1)或 subreaper"]] },
  p_writer: { text: "ls 把它的文件列表写到标准输出,shell 已把标准输出连到管道上。", facts: s => [["状态", M.pipeAt(at(s, 'k_pipe')).full ? "阻塞:管道已满" : 'writing']] },
  p_reader: { text: "wc -l 读取标准输入(已连到管道),并统计行数,直到文件结束。", facts: s => [["状态", M.pipeAt(at(s, 'k_pipe')).empty ? "阻塞:管道为空" : 'reading']] },
  p_pipebuf: { text: "管道:内核中的有界缓冲区。满了就阻塞写者;空了就阻塞读者。", facts: s => [["Linux 默认值", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} / ${M.SLOTS} 个槽`]] },
};
