// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "第1章", title: "操作系统做什么", sub: "一台机器,许多程序,每个都以为只有自己",
    body: `
      <p class="lede">你的笔记本电脑只有少数几个处理器核心、一块内存和一块磁盘。此刻它却在运行几百个程序。每个程序都是按照“整台机器都归自己”的方式写成的。</p>
      <p><b>操作系统</b>让这件事足够接近真实。图中(假设的情形)3 个程序轮流使用一个 CPU,每次一个时间片,快到每个程序看起来一直在运行。内存被分成页框:内核占用 ${M.MEM.kernel} 个,每个程序有自己的 ${M.MEM.each} 个,还有 ${M.FREE_FRAMES} 个空闲。当前正在运行的程序和它的内存都亮成红色。</p>
      <p>这是操作系统 3 项工作中的第一项,也是本书的 3 个部分:</p>
      <ul>
        <li><b>虚拟化。</b>把一个 CPU 变成许多个(进程和调度,第 2 章和第 3 章),把一块内存变成许多块私有的内存(虚拟内存,第 4 章)。</li>
        <li><b>并发。</b>让许多事情同时发生,又不破坏共享的数据:线程、锁、死锁(第 5 章)。</li>
        <li><b>持久性。</b>把数据安全地保存在断电后依然存在的设备上:磁盘、文件、崩溃恢复(第 6 章)。</li>
      </ul>
      <p>完成这一切的程序就是<b>内核</b>:操作系统中完全掌控硬件的那一部分。本章讲的是,内核如何既保持这种掌控,又不碍程序的事。</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "3 个程序,1 台机器",
  },
  {
    kicker: "1.1 · 保护", title: "用户态和内核态", sub: "CPU 里的一个位,决定代码可以做什么",
    body: `
      <p class="lede">如果任何程序都能做任何事,一个有错误的程序就可能擦掉磁盘、读取别的程序的内存,或者干脆永远不把 CPU 还回来。所以,硬件本身划出了一条界线。</p>
      <p>CPU 运行在 2 种<b>模式</b>之一。在<b>内核态</b>,任何指令都允许执行。在<b>用户态</b>,<b>特权指令</b>不允许执行,因为它们会:</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>x86 处理器有 ${M.RINGS} 个特权级,即环 0 到环 ${M.RINGS - 1};Linux、Windows 和 macOS 只用其中 2 个,内核用环 ${M.KRING},程序用环 ${M.URING}。</p>
      <p>用户态的程序如果试图执行特权指令,它是执行不了的。CPU 会改为<b>陷入</b>内核,内核通常会终止这个程序(在 Linux 上,会发出 <code>SIGSEGV</code> 或 <code>SIGILL</code> 之类的信号)。这就是图的前半部分。</p>
      <p>后半部分是合法的下行通道:程序用<b>系统调用</b>向内核<b>提出请求</b>。它只能通过内核事先选定的入口进入内核,内核检查这个请求,在内核态完成工作,然后回到用户态。程序可以请求任何事,但凭自己什么也做不了。</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "2 种模式,1 个入口",
  },
  {
    kicker: "1.2 · 系统调用", title: "向内核提出请求", sub: "read(),一步一步",
    body: `
      <p class="lede">程序每次打开文件、发送数据包、启动另一个程序,或者询问时间,都要进行系统调用。下面是其中一个,<code>read</code>,在 x86-64 CPU 上的 Linux 中。</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>程序从不指明内核中的某个地址。它指明的是一个<b>编号</b>,而内核的<b>陷阱表</b>(在启动时建立,位于内核内存中)说明了 ${M.READ_NO} 号调用该去哪里。下面是 Linux x86-64 上的一些调用号:</p>
      ${tbl(["调用号", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>陷入时会保存程序的寄存器,这样返回时就能原样恢复。处理程序要<b>检查每一个参数</b>(<code>fd</code> 是这个进程已打开的文件吗?<code>buf</code> 是这个进程拥有的内存吗?),因为调用者可能有错误,也可能怀有恶意。结果通过寄存器返回:这里是 <code>n</code>,即读到的字节数,如果请求被完全满足,则为 ${M.WANT}。</p>
      <p><code>printf</code> 或 <code>fopen</code> 这样的库函数不是系统调用;它们是普通代码,需要内核时才会去进行系统调用(<code>write</code>、<code>open</code>)。</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "一次系统调用",
  },
  {
    kicker: "1.3 · 中断", title: "把 CPU 夺回来", sub: "定时器和设备",
    body: `
      <p class="lede">系统调用是程序自己选择进入内核。可是一个陷在死循环里的程序永远不会选择。内核怎样才能把 CPU 拿回来?</p>
      <p>靠<b>时钟中断</b>。启动时,内核启动一个硬件定时器,它以固定的频率中断 CPU。每次中断都会保存正在运行的现场,并跳转到内核的处理程序,不管程序当时在做什么。Linux 在构建时可从 ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} 种频率中选一种,每秒若干次时钟中断,即每 ${per} ms 一次,最短每 ${perMax} ms 一次。</p>
      <p>图中定时器每秒 ${M.HZ} 次,即每 ${M.TICK_MS} ms 一次时钟中断。程序 A 的时间片是 ${M.QUANTUM_TICKS} 次中断,即 ${M.QUANTUM_MS} ms。每次中断时,内核运行片刻,发现 A 的时间还没用完,就返回到 A。在结束时间片的那次中断,内核就<b>切换</b>到程序 B。这就是<b>抢占</b>:程序没有主动放弃,却失去了 CPU。</p>
      <p>设备也会产生中断。磁盘读完了数据,网卡收到了数据包,按下了一个键:每一件事都会引发一次中断,内核的处理程序会唤醒原本在等待的程序。</p>
      ${tbl(["入口", "由……引起", 'example'], [["系统调用", "程序,有意为之", "<code>read</code>、<code>fork</code>"], ["异常(故障)", "程序,无意造成", "除以零、错误的地址"], ['interrupt', "硬件,随时可能", "定时器、磁盘、键盘"]])}
      <p>进入内核的方式只有这 3 种。靠它们,内核总能把控制权拿回来。</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "时钟中断",
  },
  {
    kicker: "1.4 · 启动", title: "从开机到 shell", sub: "每个阶段装入下一个阶段",
    body: `
      <p class="lede">电源接通时,内存是空的,也没有内核。总得有什么东西把它装进来。</p>
      ${tbl(['stage', "作用"], M.BOOT)}
      <p><b>固件</b>存放在主板上的一块芯片里,所以开机时它就在那里。现代 PC 上它是 <b>UEFI</b>(较老的 PC 用 BIOS)。它检查硬件,并在磁盘上找到<b>引导加载程序</b>(许多 Linux 系统上是 GRUB),再由引导加载程序把<b>内核</b>装入内存并跳转过去。</p>
      <p>内核从内核态开始运行,并准备好后面各页所依赖的一切:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>第一个进程 <b>init</b> 的进程号是 1(如今在大多数 Linux 系统上它是 <code>systemd</code>)。它是第一段在用户态运行的代码,其他所有进程都由它派生而来。</p>
      <p>顺序很重要。陷阱表和定时器在任何程序运行<b>之前</b>就装好了,所以等到用户代码出现时,内核已经掌握了所有让控制权回来的途径。</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "启动过程",
  },
  {
    kicker: "1.5 · 内核设计", title: "宏内核和微内核", sub: "有多少东西应该放在内核态",
    body: `
      <p class="lede">在内核态运行的任何东西都可能让整台机器崩溃或被攻破。那么,内核态里该放多少东西?</p>
      <p><b>宏内核</b>把所有服务都放在内核空间:${M.MONO.join(', ')}。一次请求只进入内核一次,也只返回一次;在内部,各个服务像普通函数一样互相调用。它很快,Linux 就是这样做的(它可以在运行时把驱动程序作为<b>模块</b>加载,但这些模块仍然在内核态运行)。</p>
      <p><b>微内核</b>只把最少的东西留在内核态(${M.MICRO_K.join(', ')}),其余部分,比如 ${M.MICRO_U.join(', ')},都作为普通的用户进程运行,靠传递消息来通信。一个崩溃的驱动程序只是一个可以重新启动的进程。MINIX 3 和 seL4 都是微内核;seL4 的内核有经过机器检查的证明,证明它的代码符合它的规约。</p>
      <p>代价是要穿越边界。在图中(一条简化的路径),宏内核里读一个文件会穿越用户态与内核态之间的界线 ${M.CROSS_MONO} 次。在微内核里则是 ${M.MESSAGES} 条消息(应用到文件服务器,文件服务器到驱动程序再返回,文件服务器到应用),每一条都要进出内核:共 ${M.CROSS_MICRO} 次穿越。</p>
      <p>真实的系统会把两者混合。macOS 的内核 XNU 把 Mach 微内核和 BSD 代码合并在一个内核地址空间里;Windows 也把大多数服务放在内核态运行。不管采用哪种设计,本书其余部分讲的都是同样 3 项工作:虚拟化、协调、持久化。</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "2 种内核设计",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "一个 CPU 核一次只运行一条指令流。内核在各个程序之间快速切换它,快到这些程序看起来是同时在运行。", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "3 个程序,每个都按“CPU 和全部内存都归自己”的方式写成。操作系统把两者都虚拟化了。", facts: s => [["当前正在运行", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "内存被划分成页框:先是内核的,然后是每个程序的私有区域。一个程序碰不到别的程序的页框。", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["每个程序", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "持久存储:断电后仍保留数据。程序只能通过内核的文件系统访问它。", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "用户态:只能执行普通指令。程序在这里运行。", facts: () => [["x86 环", M.URING]] },
  p_kernelspace: { text: "内核态:所有指令都允许,所有设备和全部内存都能访问。", facts: () => [["x86 环", M.KRING]] },
  p_gate: { text: "系统调用只能从内核在启动时选定的入口进入内核。", facts: () => [["指令(x86-64)", 'syscall']] },
  p_wall: { text: "在用户态执行特权指令是不会运行的:CPU 会陷入内核,内核通常会终止这个程序。", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "一个用户程序。它可以请求任何事,但凭自己做不了任何特权操作。", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "通过系统调用来请求" : "直接尝试"]] },
  p_code: { text: "一次 read() 调用。C 库把调用号放进 rax,把参数放进 rdi、rsi、rdx,然后执行 syscall。", facts: () => [["调用号", M.READ_NO], ["请求的字节数", M.WANT]] },
  p_table: { text: "陷阱表,在启动时填好:每个调用号指向内核中的一个处理程序。", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "处理程序检查每一个参数,在内核态完成工作,并把结果留在 rax 中以便返回。", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "设备。只有内核代码才能直接和它通信。", facts: () => [["到达途径", "read 处理程序"]] },
  p_timeline: { text: "CPU 的时间:先是程序 A,再是程序 B,内核在每次时钟中断时短暂运行。", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `时钟中断,图中每秒 ${M.HZ} 次:每 ${M.TICK_MS} ms 一次,不管程序正在做什么。`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Linux 的选项", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `程序 A 在 ${M.QUANTUM_TICKS} 次中断内一直占有 CPU,然后内核把它抢占,让给 B。`, facts: () => [["时间片", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "内核的时钟中断处理程序:统计已用的时间,如果时间片用完就切换程序。", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "继续运行 A" : "已切换到 B"]] },
  p_stages: { text: "固件、引导加载程序、内核、init:每个阶段由前一个阶段加载。", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "内核在任何用户代码运行之前,先装好让控制权回来的途径(陷阱表、定时器)。", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "宏内核:所有服务都在内核空间,彼此直接调用。很快;但任何地方的错误都可能拖垮整个系统。", facts: () => [["一次读取的穿越次数", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "微内核:服务作为用户进程运行,通过内核的消息通信。彼此隔离;穿越次数更多。", facts: () => [['messages', M.MESSAGES], ["一次读取的穿越次数", M.CROSS_MICRO], ['examples', "MINIX 3、seL4"]] },
  p_apps: { text: "应用请求读取一个文件,2 种设计里的请求相同。", facts: () => [['request', "读取一个文件"]] },
};
