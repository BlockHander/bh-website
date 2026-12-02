// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Processes', sub: 'a program, running',
    body: `
      <p class="lede">A program is a file of instructions sitting on the disk. A <b>process</b> is that program running: loaded into memory, with a CPU’s worth of state and the kernel keeping track of it.</p>
      <p>Run the same program twice and you get two processes from one program, each with its own memory and its own place in the code.</p>
      <p>A process is made of:</p>
      <ul>
        <li>its <b>address space</b>, the memory it can see. In the figure (a toy ${M.SPACE_KB} KB space) the <b>code</b> sits at the bottom, then the <b>data</b> (global variables), then the <b>heap</b>, which grows up as the program calls <code>malloc</code>. The <b>stack</b> starts at the top and grows down, one frame per function call. The space between them is free;</li>
        <li>its <b>registers</b>, above all the <b>program counter</b> (PC: the next instruction) and the <b>stack pointer</b> (SP: the top of the stack);</li>
        <li>its <b>open files</b>, numbered by small integers. Every process starts with 0 (standard input), 1 (standard output) and 2 (standard error).</li>
      </ul>
      <p>The heap and the stack grow toward each other. In the figure each grows by ${M.HEAP_GROW} KB and back; at rest the free gap is ${M.FREE_KB(s0).toFixed(0)} KB. A real 64-bit address space is so large that they essentially never meet; running out of physical memory comes first.</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: 'An address space',
  },
  {
    kicker: '2.1 · States', title: 'Running, ready, blocked', sub: 'where a process can be',
    body: `
      <p class="lede">On one CPU core only one process runs at a time. The others are waiting, and it matters what for.</p>
      <ul>
        <li><b>Running:</b> on the CPU, executing instructions.</li>
        <li><b>Ready:</b> could run right now, but another process has the CPU.</li>
        <li><b>Blocked</b> (or waiting): cannot run until something happens, usually an I/O request finishing.</li>
      </ul>
      <p>The figure follows one process through its moves:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Only the scheduler moves a process from ready to running. Being blocked is not wasted time for the machine: while this process waits for the disk, which takes milliseconds, the scheduler runs a ready one instead. A process never goes straight from blocked to running; when its I/O completes it rejoins the ready processes and waits its turn.</p>
      <p>Two more states bracket a process’s life: being created, and having finished but not yet been cleaned up (a <b>zombie</b>, page 2.4).</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: 'One process’s states',
  },
  {
    kicker: '2.2 · Context switch', title: 'The PCB and the context switch', sub: 'how a process is paused and resumed',
    body: `
      <p class="lede">For a process to stop in the middle of anything and later continue as if nothing happened, the kernel must save exactly where it was.</p>
      <p>The kernel keeps a <b>process control block</b> (PCB) for every process. In Linux it is called <code>task_struct</code>. It holds:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>A <b>context switch</b> from process A to process B happens inside the kernel, after a timer interrupt or a system call that blocks:</p>
      <ol>
        <li>save A’s registers (the PC and SP among them) into A’s PCB;</li>
        <li>mark A ready (or blocked);</li>
        <li>load B’s saved registers from B’s PCB into the CPU, and switch to B’s page table;</li>
        <li>return from the kernel: the CPU continues at B’s saved PC.</li>
      </ol>
      <p>In the figure (register values hypothetical), A’s ${M.REGS.join(', ')} go into its PCB, and B’s come out of its own. B continues at <code>pc = ${M.PCB_B.regs[0]}</code>, the instruction where it was stopped.</p>
      <p>A switch takes microseconds, but it is pure overhead: no program makes progress during it, and afterward B finds the CPU’s caches full of A’s data. That is one reason time slices are milliseconds long, not microseconds.</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: 'A context switch',
  },
  {
    kicker: '2.3 · fork()', title: 'Making a process', sub: 'fork() is called once and returns twice',
    body: `
      <p class="lede">On Unix-like systems (Linux, macOS) every new process is made by copying an existing one.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> creates a <b>child</b> that is a copy of the <b>parent</b>: the same code, a copy of its memory (the variables, the heap, the stack), the same open files, and the same place in the program. Then both continue from the return of <code>fork()</code>. The only difference is what it returns:</p>
      <ul>
        <li>in the parent, the child’s process ID (here ${M.CHILD});</li>
        <li>in the child, 0;</li>
        <li>if no child could be made, −1 in the parent.</li>
      </ul>
      <p>So the <code>if</code> sends each process its own way. The child adds 1 to <b>its copy</b> of <code>x</code> and prints ${M.X0 + 1}; the parent’s <code>x</code> is still ${M.X0}. After the fork they share no memory.</p>
      <p>Which line prints first is up to the scheduler: either order is correct output.</p>
      <p>Each fork doubles the processes that run the code after it. Three <code>fork()</code> calls in a row, each made by every process that exists by then, leave ${M.forks(3)} processes. (The copy is cheaper than it sounds: the kernel shares the memory and copies a page only when one side writes to it, called <b>copy-on-write</b>.)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: '2.4 · exec() and wait()', title: 'Running a new program', sub: 'how a shell runs a command',
    body: `
      <p class="lede"><code>fork()</code> makes a copy of the same program. To run a <b>different</b> program, the copy replaces itself.</p>
      <p><code>exec()</code> (on Linux the system call <code>execve</code>, behind library functions such as <code>execvp</code>) loads a new program into the calling process: new code, new data, a fresh heap and stack. The process ID stays the same and open files stay open. If it succeeds, it <b>never returns</b>: the code that called it is gone.</p>
      <p><code>wait()</code> (or <code>waitpid</code>) blocks the parent until a child finishes, and collects its <b>exit status</b>. A shell runs every command this way:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>A child that has exited but not yet been waited for is a <b>zombie</b>: its memory is freed, but its PCB stays so the parent can read its exit status. If the parent exits first, the orphaned child is adopted (by init, PID 1, or a designated “subreaper”), which waits for it.</p>
      <p>Splitting fork and exec is what lets the shell set up the child between them, for example pointing its standard output at a file (<code>ls &gt; out.txt</code>) or at a pipe.</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: 'fork, exec, wait',
  },
  {
    kicker: '2.5 · Pipes', title: 'Processes talking', sub: 'ls | wc -l',
    body: `
      <p class="lede">Processes share no memory, so to work together they ask the kernel to carry data between them. The simplest way is a <b>pipe</b>.</p>
      <p>A pipe is a buffer inside the kernel with a write end and a read end. The shell runs <code>ls | wc -l</code> by creating a pipe, forking twice, pointing <code>ls</code>’s standard output at the write end and <code>wc</code>’s standard input at the read end, then exec-ing each program. Neither program knows; each just writes or reads as usual.</p>
      <ul>
        <li>If the pipe is <b>full</b>, the writer blocks until the reader takes some out.</li>
        <li>If the pipe is <b>empty</b>, the reader blocks until the writer puts some in.</li>
        <li>When every write end is closed, a read of an empty pipe returns 0: end of file. That is how <code>wc</code> knows to print its count.</li>
      </ul>
      <p>On Linux a pipe holds ${M.PIPE_BYTES.toLocaleString('en-US')} bytes by default (${M.PIPE_PAGES} pages of ${M.PAGE.toLocaleString('en-US')} bytes). In the figure (${M.SLOTS} slots) <code>ls</code> writes faster than <code>wc</code> reads, so the pipe fills and <code>ls</code> blocks; then it drains, and <code>wc</code> waits on the empty pipe.</p>
      <p>Blocking does the coordination for free: the faster process is paused, not spinning, and the scheduler runs something else. Chapter 5 builds the same kind of bounded buffer out of locks and condition variables.</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: 'A pipe',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: 'The process’s address space: every address it can use. Code and data have fixed sizes; the heap and the stack change.', facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (toy)`], ['free gap', `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: 'The heap: memory the program asks for at run time (malloc, new). It grows toward higher addresses.', facts: s => [['top of heap', `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: 'The stack: one frame per function call (locals, the return address). It grows toward lower addresses.', facts: s => [['top of stack', `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: 'The CPU’s registers belong to whichever process runs. The PC points at the next instruction, the SP at the top of the stack.', facts: () => [['PC', 'into the code'], ['SP', 'into the stack']] },
  p_files: { text: 'Open files, numbered from 0. Every process starts with standard input, output and error.', facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: 'The three states. One process per core is running; the ready ones wait for the CPU; the blocked ones wait for an event.', facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: 'Scheduled and preempted are the scheduler’s moves; blocked and I/O done follow the program’s requests and the device’s interrupts.', facts: () => [['blocked → running', 'never directly']] },
  p_proc: { text: 'One process on its tour of the states.', facts: s => { const p = M.statesAt(at(s, 'k_states')); return [['its state', p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: 'The CPU’s registers: during a switch they are saved to one PCB and loaded from another.', facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? 'saved, loading' : 'saving']]; } },
  p_pcbA: { text: 'A process control block: everything the kernel needs to pause this process and resume it later.', facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: 'Process B’s PCB holds the registers saved when B was last stopped.', facts: () => [['pid', M.PCB_B.pid], ['saved pc', M.PCB_B.regs[0]]] },
  p_forkcode: { text: 'One call to fork(), two returns: the if sends the parent and the child their own ways.', facts: () => [['in the parent', `fork() = ${M.CHILD}`], ['in the child', 'fork() = 0']] },
  p_parent: { text: 'The parent continues after fork() with the child’s PID.', facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: 'The child: a copy of the parent’s memory, files and position, with its own PID. Its changes do not reach the parent.', facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: 'A shell: read a command, fork, exec it in the child, wait for it, repeat.', facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: 'The child: the same PID before and after exec, but a different program.', facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : 'shell (copy)']] },
  p_zombie: { text: 'A zombie keeps only its exit status until its parent waits for it.', facts: () => [['reaped by', 'wait / waitpid'], ['orphans adopted by', 'init (PID 1) or a subreaper']] },
  p_writer: { text: 'ls writes its list of files to standard output, which the shell connected to the pipe.', facts: s => [['its state', M.pipeAt(at(s, 'k_pipe')).full ? 'blocked: pipe full' : 'writing']] },
  p_reader: { text: 'wc -l reads standard input, connected to the pipe, and counts lines until end of file.', facts: s => [['its state', M.pipeAt(at(s, 'k_pipe')).empty ? 'blocked: pipe empty' : 'reading']] },
  p_pipebuf: { text: 'A pipe: a bounded buffer in the kernel. Full blocks the writer; empty blocks the reader.', facts: s => [['Linux default', `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} of ${M.SLOTS} slots`]] },
};
