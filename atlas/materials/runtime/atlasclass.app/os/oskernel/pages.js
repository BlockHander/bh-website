// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'What an operating system does', sub: 'one machine, many programs, each sure it is alone',
    body: `
      <p class="lede">Your laptop has a handful of processor cores, one memory and one disk. Right now it is running hundreds of programs. Each one is written as if it had the whole machine to itself.</p>
      <p>The <b>operating system</b> makes that true enough. In the figure (hypothetical) three programs take turns on one CPU, a slice at a time, fast enough that each seems to run all the time. Memory is split into frames: the kernel keeps ${M.MEM.kernel}, each program gets ${M.MEM.each} of its own, and ${M.FREE_FRAMES} is free. The program running now is lit red, and so is its memory.</p>
      <p>That is the first of the operating system’s three jobs, and the three parts of this book:</p>
      <ul>
        <li><b>Virtualization.</b> Turn one CPU into many (processes and scheduling, chapters 2 and 3) and one memory into many private ones (virtual memory, chapter 4).</li>
        <li><b>Concurrency.</b> Let many things happen at once without corrupting shared data: threads, locks, deadlock (chapter 5).</li>
        <li><b>Persistence.</b> Keep data safely on devices that outlive the power: disks, files, crash recovery (chapter 6).</li>
      </ul>
      <p>The program that does all this is the <b>kernel</b>: the part of the operating system that runs with full control of the hardware. This chapter is about how it keeps that control while getting out of the way.</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: 'Three programs, one machine',
  },
  {
    kicker: '1.1 · Protection', title: 'User mode and kernel mode', sub: 'a bit in the CPU decides what code may do',
    body: `
      <p class="lede">If any program could do anything, one buggy program could erase the disk, read another program’s memory or simply never give the CPU back. So the hardware itself enforces a line.</p>
      <p>The CPU runs in one of two <b>modes</b>. In <b>kernel mode</b> any instruction is allowed. In <b>user mode</b> the <b>privileged instructions</b> are not: they would</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>x86 processors have ${M.RINGS} privilege levels, rings 0 to ${M.RINGS - 1}; Linux, Windows and macOS use only two, ring ${M.KRING} for the kernel and ring ${M.URING} for programs.</p>
      <p>A program in user mode that tries a privileged instruction does not get to run it. The CPU <b>traps</b> into the kernel instead, and the kernel usually ends the program (on Linux, with a signal such as <code>SIGSEGV</code> or <code>SIGILL</code>). That is the first half of the figure.</p>
      <p>The second half is the legal way down: the program <b>asks</b> the kernel with a <b>system call</b>. It enters the kernel only through an entry point the kernel chose in advance, the kernel checks the request and does the work in kernel mode, then drops back to user mode. A program can request anything; it can do nothing on its own.</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: 'Two modes, one gate',
  },
  {
    kicker: '1.2 · System calls', title: 'Asking the kernel', sub: 'read(), step by step',
    body: `
      <p class="lede">Every time a program opens a file, sends a packet, starts another program or asks the time, it makes a system call. Here is one, <code>read</code>, on Linux on an x86-64 CPU.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>The program never names an address in the kernel. It names a <b>number</b>, and the kernel’s <b>trap table</b> (set up at boot, in kernel memory) says where call number ${M.READ_NO} goes. Some of Linux’s x86-64 numbers:</p>
      ${tbl(['call number', 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>The trap saves the program’s registers so the return can restore them exactly. The handler <b>checks every argument</b> (is <code>fd</code> an open file of this process? is <code>buf</code> memory the process owns?), because the caller may be buggy or hostile. The result comes back in a register: here <code>n</code>, the number of bytes read, ${M.WANT} if the whole request was met.</p>
      <p>Library functions such as <code>printf</code> or <code>fopen</code> are not system calls; they are ordinary code that makes system calls (<code>write</code>, <code>open</code>) when they need the kernel.</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: 'A system call',
  },
  {
    kicker: '1.3 · Interrupts', title: 'Taking the CPU back', sub: 'the timer, and the devices',
    body: `
      <p class="lede">A system call is the program choosing to enter the kernel. But a program stuck in an infinite loop never chooses. How does the kernel ever get the CPU back?</p>
      <p>With a <b>timer interrupt</b>. At boot the kernel starts a hardware timer that interrupts the CPU at a fixed rate. Each interrupt saves what was running and jumps to the kernel’s handler, whatever the program was doing. Linux is built with one of ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} ticks a second, so a tick every ${per} ms down to every ${perMax} ms.</p>
      <p>In the figure the timer runs at ${M.HZ} a second, a tick every ${M.TICK_MS} ms. Program A has a time slice of ${M.QUANTUM_TICKS} ticks, ${M.QUANTUM_MS} ms. At each tick the kernel runs for a moment, sees A still has time, and returns to it. At the tick that ends the slice the kernel <b>switches</b> to program B. That is <b>preemption</b>: a program loses the CPU without giving it up.</p>
      <p>Devices interrupt too. A disk that finishes a read, a network card that receives a packet, a key pressed: each raises an interrupt, and the kernel’s handler wakes the program that was waiting.</p>
      ${tbl(['way in', 'caused by', 'example'], [['system call', 'the program, on purpose', '<code>read</code>, <code>fork</code>'], ['exception (fault)', 'the program, by accident', 'divide by zero, a bad address'], ['interrupt', 'hardware, any time', 'the timer, a disk, a keyboard']])}
      <p>These three are the only ways into the kernel. Between them, the kernel always gets control back.</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: 'Timer ticks',
  },
  {
    kicker: '1.4 · Booting', title: 'From power-on to a shell', sub: 'each stage loads the next',
    body: `
      <p class="lede">When the power comes on, memory is empty and there is no kernel. Something has to load it.</p>
      ${tbl(['stage', 'what it does'], M.BOOT)}
      <p>The <b>firmware</b> lives in a chip on the motherboard, so it is there at power-on. On modern PCs it is <b>UEFI</b> (older PCs used BIOS). It checks the hardware and finds a <b>boot loader</b> on the disk (GRUB on many Linux systems), which loads the <b>kernel</b> into memory and jumps to it.</p>
      <p>The kernel starts in kernel mode and prepares everything later pages rely on:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>The first process, <b>init</b>, gets process ID 1 (on most Linux systems today it is <code>systemd</code>). It is the first code to run in user mode, and every other process descends from it.</p>
      <p>The order matters. The trap table and the timer are installed <b>before</b> any program runs, so by the time user code exists the kernel already owns every way back in.</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: 'The boot sequence',
  },
  {
    kicker: '1.5 · Kernel design', title: 'Monolithic kernels and microkernels', sub: 'how much belongs in kernel mode',
    body: `
      <p class="lede">Everything that runs in kernel mode can crash or compromise the whole machine. So how much should be there?</p>
      <p>A <b>monolithic kernel</b> puts every service in kernel space: ${M.MONO.join(', ')}. A request enters the kernel once and returns once; inside, services call each other as ordinary functions. It is fast, and it is what Linux does (it can load drivers as <b>modules</b> while running, but they still run in kernel mode).</p>
      <p>A <b>microkernel</b> keeps only the minimum in kernel mode (${M.MICRO_K.join(', ')}) and runs the rest, such as the ${M.MICRO_U.join(', ')}, as ordinary user processes that talk by passing messages. A crashed driver is just a process that can be restarted. MINIX 3 and seL4 are microkernels; seL4’s kernel has a machine-checked proof that its code matches its specification.</p>
      <p>The cost is boundary crossings. In the figure (a simplified path) one file read in the monolithic kernel crosses the user–kernel line ${M.CROSS_MONO} times. In the microkernel it is ${M.MESSAGES} messages (app to file server, file server to driver and back, file server to app), each into and out of the kernel: ${M.CROSS_MICRO} crossings.</p>
      <p>Real systems mix the two. macOS’s kernel, XNU, combines the Mach microkernel with BSD code in one kernel address space; Windows runs most services in kernel mode too. Whatever the design, the rest of this book is the same three jobs: virtualize, coordinate, persist.</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: 'Two kernel designs',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: 'One CPU core runs one instruction stream at a time. The kernel switches it between programs fast enough that they all seem to run at once.', facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: 'Three programs, each written as if it owned the CPU and all of memory. The operating system virtualizes both.', facts: s => [['running now', M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: 'Memory divided into frames: the kernel’s, then each program’s private region. A program cannot touch another’s frames.', facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ['each program', M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: 'Persistent storage: it keeps data with the power off. Programs reach it only through the kernel’s file system.', facts: () => [['job', 'persistence']] },
  p_userspace: { text: 'User mode: ordinary instructions only. Programs run here.', facts: () => [['x86 ring', M.URING]] },
  p_kernelspace: { text: 'Kernel mode: every instruction allowed, every device and all memory reachable.', facts: () => [['x86 ring', M.KRING]] },
  p_gate: { text: 'A system call enters the kernel only at entry points the kernel chose at boot.', facts: () => [['instruction (x86-64)', 'syscall']] },
  p_wall: { text: 'A privileged instruction in user mode is not run: the CPU traps to the kernel, which usually ends the program.', facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: 'A user program. It can request anything; it can do nothing privileged by itself.', facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? 'asking through a system call' : 'trying it directly']] },
  p_code: { text: 'A read() call. The C library puts the call number in rax and the arguments in rdi, rsi, rdx, then executes syscall.', facts: () => [['call number', M.READ_NO], ['bytes asked', M.WANT]] },
  p_table: { text: 'The trap table, filled at boot: each call number points to a handler in the kernel.', facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: 'The handler checks every argument, does the work in kernel mode, and leaves the result in rax for the return.', facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: 'The device. Only kernel code talks to it directly.', facts: () => [['reached by', 'the read handler']] },
  p_timeline: { text: 'The CPU’s time: program A, then program B, with the kernel running briefly at each tick.', facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Timer interrupts, ${M.HZ} a second in the figure: one every ${M.TICK_MS} ms, whatever the program is doing.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ['Linux choices', M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `Program A keeps the CPU through ${M.QUANTUM_TICKS} ticks, then the kernel preempts it for B.`, facts: () => [['time slice', `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: 'The kernel’s tick handler: account for the time used, and switch programs if the slice is up.', facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? 'keep running A' : 'switched to B']] },
  p_stages: { text: 'Firmware, boot loader, kernel, init: each stage is loaded by the one before.', facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: 'The kernel installs its ways back in (trap table, timer) before any user code runs.', facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: 'Monolithic: every service in kernel space, calling each other directly. Fast; a bug anywhere can take down the system.', facts: () => [['crossings for one read', M.CROSS_MONO], ['example', 'Linux']] },
  p_micro: { text: 'Microkernel: services run as user processes and talk through kernel messages. Isolated; more crossings.', facts: () => [['messages', M.MESSAGES], ['crossings for one read', M.CROSS_MICRO], ['examples', 'MINIX 3, seL4']] },
  p_apps: { text: 'The application asks to read a file, the same request in both designs.', facts: () => [['request', 'read a file']] },
};
