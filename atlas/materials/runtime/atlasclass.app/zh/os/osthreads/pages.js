// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "并发", sub: "线程:一个进程中的多条控制流",
    body: `
      <p class="lede">一台 Web 服务器同时处理成千上万个请求;一个游戏一边画面一边模拟物理。要同时做几件事,办法之一是用多个进程。更常见的是,在一个进程里放多个<b>线程</b>更好。</p>
      <p>线程是一条控制流:它有自己的程序计数器、寄存器和栈。一个进程的所有线程共享其余的一切:</p>
      ${tbl(["所有线程共享", "每个线程自己的"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>共享正是重点。线程之间交换数据,只要读写同样的变量就行,中间不需要内核,而且在有多个核的机器上,它们真的可以同时运行(图中是每个核一个线程)。</p>
      <p>这也是危险所在。当 2 个线程同时使用同一份数据时,结果可能取决于它们的指令究竟如何交错,而这既不由程序员控制,也不由程序控制:调度程序可以在任何一条指令之后切换线程。</p>
      <p>在 Linux 和 macOS 上,程序用 POSIX 线程创建线程(<code>pthread_create</code>);线程结束后用 <code>pthread_join</code> 回收,就像用 <code>wait</code> 回收子进程一样。</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "2 个线程,1 个地址空间",
  },
  {
    kicker: "5.1 · 竞争", title: "竞争条件", sub: "counter = counter + 1 是 3 条指令",
    body: `
      <p class="lede">2 个线程各给一个共享计数器加 1。它从 ${M.START} 开始,应该以 ${M.WANT} 结束。</p>
      <p>在 x86 上,编译器把 <code>counter = counter + 1</code> 变成 3 条指令:把计数器载入寄存器,加 1,再存回去。</p>
      ${code(M.ASM)}
      <p>图中运行了其中一种交错方式。线程 1 在加法之后、存储之前被换出(由时钟中断引起):</p>
      ${tbl(['step', 'thread', 'instruction', "eax(1)", "eax(2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>两个线程读到的都是 ${M.START},算出的都是 ${M.START + 1},存回去的也都是 ${M.START + 1}。计数器最后是 ${M.FINAL}:丢失了一次更新。</p>
      <p>这就是<b>竞争条件</b>:结果取决于时序。访问共享计数器的那段代码是<b>临界区</b>,它需要<b>互斥</b>:同一时刻最多只有一个线程在里面。</p>
      <p>让 2 个线程各加 1 一百万次,总数往往远低于 ${n(2 * M.LOOP)},而且每次运行都不一样。一个只是偶尔出现、一用调试器就消失的错误,就是竞争条件的典型特征。</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "丢失了一次更新",
  },
  {
    kicker: "5.2 · 锁", title: "锁", sub: "同一时刻只有一个线程在临界区",
    body: `
      <p class="lede"><b>锁</b>(或互斥锁,mutex)是一个变量,它要么空闲,要么被持有。线程在进入临界区之前调用 <code>lock()</code>,之后调用 <code>unlock()</code>;当一个线程持有它时,其他调用 <code>lock()</code> 的线程就要等待。</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>仅用普通的读取和存储是造不出锁的:“先检查标志,再设置它”本身就是一个竞争,因为 2 个线程可能都看到它是空闲的。硬件提供了<b>原子</b>指令,在一个不可分割的步骤里完成读和写。<b>测试并设置</b>(一次原子交换,在 x86 上是 <code>xchg</code>)存入一个新值,并返回旧值:</p>
      ${code(M.TAS)}
      <p>如果 <code>TestAndSet</code> 返回 0,说明锁是空闲的,这个线程现在持有了它。如果返回 1,说明别人持有它,这个线程就再试一次。图中线程 A 持有锁;B 到达后开始<b>自旋</b>;A 解锁时,B 的下一次测试并设置就进去了。</p>
      <p>自旋锁是正确的,但可能把整个时间片都浪费在自旋上,在单核上尤其如此,因为持有者甚至没法运行来释放它。真实的互斥锁会先短暂自旋,然后请内核让线程睡眠,直到锁空闲(在 Linux 上用 <code>futex</code> 系统调用)。</p>
      <p>好的锁要做到互斥、<b>公平</b>(没有线程会永远等下去)和低开销。</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "一把自旋锁",
  },
  {
    kicker: "5.3 · 条件变量", title: "等待一个条件", sub: "有界缓冲区",
    body: `
      <p class="lede">锁能阻止线程同时运行。但线程常常还需要等到某件事成立:缓冲区有空位了,数据到达了。</p>
      <p>经典的例子是<b>有界缓冲区</b>,即生产者–消费者问题:一个线程把数据项放进固定大小的缓冲区(图中有 ${M.SLOTS} 个槽),另一个线程把它们取出来。管道(第 2 章)就是一个例子。</p>
      <p><b>条件变量</b>是一个由睡眠线程组成的队列。<code>wait(&amp;cv, &amp;m)</code> 以原子方式释放锁 <code>m</code> 并进入睡眠,返回之前会重新获得这把锁;<code>signal(&amp;cv)</code> 唤醒一个睡眠的线程。这里用 2 个条件变量,<code>notFull</code> 和 <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> 是它的镜像:当 <code>count == 0</code> 时在 <code>notEmpty</code> 上等待,取出一项,然后对 <code>notFull</code> 发信号。</p>
      <p>每个正确的版本都遵守 2 条规则:</p>
      <ul>
        <li>检查和修改 <code>count</code> 时要<b>持有锁</b>;条件本身也是共享数据。</li>
        <li><b>用 <code>while</code> 检查,而不是 <code>if</code>。</b>信号只说明条件在某一时刻成立过。等被唤醒的线程重新拿到锁时,别的线程可能已经占走了那个槽,所以它必须再检查一遍。</li>
      </ul>
      <p>图中生产者把缓冲区填满,在 <code>notFull</code> 上睡眠;消费者把它取空,边取边发信号,缓冲区空了就在 <code>notEmpty</code> 上睡眠。睡眠的线程不占用 CPU,这和自旋的线程不同。</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "一个有界缓冲区",
  },
  {
    kicker: "5.4 · 信号量", title: "信号量", sub: "一个能让线程等待的计数器",
    body: `
      <p class="lede">Dijkstra 的<b>信号量</b>(1960 年代)把锁和条件合并到一个整数里,并提供 2 种操作。</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code>(Dijkstra 的 P):把 <code>s</code> 减 1;如果现在是负数,就睡眠。</li>
        <li><code>sem_post(&amp;s)</code>(V):把 <code>s</code> 加 1;如果有线程在睡眠,就唤醒一个。</li>
      </ul>
      <p>它的初始值决定了它的用途:</p>
      ${tbl(["初始值", 'use', "含义"], [['1', "一把锁", "每次只让一个线程进入"], ['0', 'ordering', "等待另一个线程 post:“B 在 A 之后”"], ['N', "N 个资源", "最多 N 个线程同时使用它们"]])}
      <p>图中信号量的初始值是 ${M.SEM0},代表 ${M.SEM0} 个数据库连接,有 ${M.WORKERS} 个线程每个时间步到达一个,每个线程占用一个连接 ${M.HOLD} 步。前 ${M.SEM0} 个立刻进入。第 4 个和第 5 个线程在 <code>sem_wait</code> 中阻塞,直到某个 <code>sem_post</code> 释放出一个连接:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["得到一个连接", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>有界缓冲区可以用 3 个信号量写出来:<code>empty</code>(初始值 ${M.SLOTS},空槽)、<code>full</code>(初始值 0,已填的槽)和一把锁(初始值 1)。</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "一个值为 3 的信号量",
  },
  {
    kicker: "5.5 · 死锁", title: "死锁", sub: "人人都在等人人",
    body: `
      <p class="lede">线程 1 持有锁 L1,想要 L2。线程 2 持有 L2,想要 L1。谁也动不了,永远如此。</p>
      ${code(M.DEAD_CODE.flat())}
      <p>这只在交错顺序不走运时才会发生:如果线程 1 在线程 2 开始之前就拿到了两把锁,一切都没问题。这使得死锁在测试中很少见,在生产环境中却真实存在。</p>
      <p>Coffman、Elphick 和 Shoshani(1971)指出,死锁需要同时满足下面 4 个条件:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>所以去掉其中任何一个,就能防止死锁。最实用的目标是第 4 个:给锁规定一个<b>全序</b>,让每个线程都按这个顺序加锁。图的后半部分里,2 个线程都先锁 L1;线程 2 只需等待 L1,线程 1 拿到两把锁,完成后释放,就不会形成环。(大型程序按规则给锁排序,例如按它们的内存地址排序。)</p>
      <p>其他补救办法:在另一把锁的保护下一次拿到所有的锁(破坏持有并等待),或者使用 <code>trylock</code> 并退让,下一把锁忙时就释放已持有的锁(破坏不可抢占,但有<b>活锁</b>的风险:线程不断同步地退让)。还有一些系统改为检测环并恢复,例如数据库中止其中一个事务。</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "一个死锁,以及一种解决办法",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "代码、全局变量、堆和打开的文件被进程的所有线程共享。", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "每个线程有自己的栈,用于自己的调用和局部变量。", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "2 个线程,这里在 2 个核上,各有自己的程序计数器和寄存器。", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "线程 1 的自增:载入、加、存储。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "线程 2 的自增:同样的 3 条指令。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "共享的计数器。每个线程都在对方存储之前载入了它,所以丢失了一次自增。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["应为", M.WANT]]; } },
  p_csec: { text: "临界区:只有锁的持有者才能在里面。", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "锁的标志。测试并设置在一个原子步骤中读取它并把它设为 1。", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "自旋锁:在测试并设置上循环,直到它返回 0。", facts: () => [["x86 指令", 'xchg']] },
  p_buffer: { text: "有界缓冲区:count 表示有多少个槽是满的。", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "缓冲区满时,生产者在 notFull 上睡眠。", facts: s => [["状态", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "缓冲区空时,消费者在 notEmpty 上睡眠。", facts: s => [["状态", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put():wait 在 while 循环里,并且在持有锁的情况下。", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "信号量的值:空闲的连接数。sem_wait 取走一个,否则阻塞;sem_post 还回一个。", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "5 个线程共享 3 个连接:有 2 个必须等待。", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "2 把锁,每把锁最多被一个线程持有。", facts: () => [['locks', 2]] },
  p_dthreads: { text: "2 个线程,每个都需要两把锁。", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "都先锁 L1" : 'opposite']] },
  p_cycle: { text: "持有并等待。其中形成的环就是死锁。", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
