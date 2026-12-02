// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Concurrency', sub: 'threads: several flows of control in one process',
    body: `
      <p class="lede">A web server handles thousands of requests at once; a game simulates physics while it draws. One way to do several things at once is several processes. Often it is better to have several <b>threads</b> inside one.</p>
      <p>A thread is a flow of control: its own program counter, registers and stack. The threads of a process share everything else:</p>
      ${tbl(['shared by all the threads', 'each thread’s own'], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>That sharing is the point. Threads exchange data just by reading and writing the same variables, with no kernel in between, and on a machine with several cores they truly run at the same time (in the figure, one per core).</p>
      <p>It is also the danger. When two threads use the same data at the same time, the result can depend on exactly how their instructions interleave, something neither the programmer nor the program controls: the scheduler can switch threads after any instruction.</p>
      <p>On Linux and macOS, programs create threads with POSIX threads (<code>pthread_create</code>); a thread finishes and is collected with <code>pthread_join</code>, much as a child process is with <code>wait</code>.</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: 'Two threads, one address space',
  },
  {
    kicker: '5.1 · Races', title: 'A race condition', sub: 'counter = counter + 1 is three instructions',
    body: `
      <p class="lede">Two threads each add 1 to a shared counter. It starts at ${M.START}. It should end at ${M.WANT}.</p>
      <p>On x86 the compiler turns <code>counter = counter + 1</code> into three instructions: load the counter into a register, add 1, store it back.</p>
      ${code(M.ASM)}
      <p>The figure runs one interleaving. Thread 1 is switched out (a timer interrupt) after its add, before its store:</p>
      ${tbl(['step', 'thread', 'instruction', 'eax (1)', 'eax (2)', 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>Both threads read ${M.START}, both computed ${M.START + 1}, both stored ${M.START + 1}. The counter ends at ${M.FINAL}: one update is lost.</p>
      <p>This is a <b>race condition</b>: the result depends on the timing. The code that touches the shared counter is a <b>critical section</b>, and it needs <b>mutual exclusion</b>: at most one thread inside at a time.</p>
      <p>Run two threads that each add 1 a million times and the total is often well below ${n(2 * M.LOOP)}, and different on every run. A bug that shows up only sometimes, and vanishes under a debugger, is the signature of a race.</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: 'An update lost',
  },
  {
    kicker: '5.2 · Locks', title: 'Locks', sub: 'one thread in the critical section',
    body: `
      <p class="lede">A <b>lock</b> (or mutex) is a variable that is either free or held. A thread calls <code>lock()</code> before its critical section and <code>unlock()</code> after; while one thread holds it, any other that calls <code>lock()</code> waits.</p>
      ${code(['pthread_mutex_lock(&m);', 'counter = counter + 1;    // the critical section', 'pthread_mutex_unlock(&m);'])}
      <p>A lock can’t be built from ordinary loads and stores alone: “check the flag, then set it” is itself a race, since two threads can both see it free. The hardware supplies an <b>atomic</b> instruction that reads and writes in one indivisible step. <b>Test-and-set</b> (an atomic exchange, <code>xchg</code> on x86) stores a new value and returns the old one:</p>
      ${code(M.TAS)}
      <p>If <code>TestAndSet</code> returns 0, the lock was free and this thread now holds it. If it returns 1, someone else holds it, and the thread tries again. In the figure thread A holds the lock; B arrives and <b>spins</b>; when A unlocks, B’s next test-and-set gets in.</p>
      <p>A spin lock is correct but can waste a whole time slice spinning, especially on one core, where the holder cannot even run to release it. Real mutexes spin briefly, then ask the kernel to put the thread to sleep until the lock is free (on Linux with the <code>futex</code> system call).</p>
      <p>A good lock gives mutual exclusion, <b>fairness</b> (no thread waits forever) and low overhead.</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: 'A spin lock',
  },
  {
    kicker: '5.3 · Condition variables', title: 'Waiting for a condition', sub: 'the bounded buffer',
    body: `
      <p class="lede">Locks stop threads from running at the same time. Often a thread also needs to wait until something is true: the buffer has room, the data has arrived.</p>
      <p>The classic case is the <b>bounded buffer</b>, the producer–consumer problem: one thread puts items into a buffer of fixed size (${M.SLOTS} slots in the figure), another takes them out. A pipe (chapter 2) is one.</p>
      <p>A <b>condition variable</b> is a queue of sleeping threads. <code>wait(&amp;cv, &amp;m)</code> releases the lock <code>m</code> and sleeps, atomically, and reacquires the lock before it returns; <code>signal(&amp;cv)</code> wakes one sleeping thread. With two of them, <code>notFull</code> and <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> is the mirror image: wait on <code>notEmpty</code> while <code>count == 0</code>, take an item, signal <code>notFull</code>.</p>
      <p>Two rules every correct version follows:</p>
      <ul>
        <li><b>Hold the lock</b> while checking and changing <code>count</code>; the condition is shared data too.</li>
        <li><b>Check in a <code>while</code>, not an <code>if</code>.</b> A signal only says the condition was true at some moment. By the time the woken thread has the lock again, another thread may have taken the slot, so it must check again.</li>
      </ul>
      <p>In the figure the producer fills the buffer and sleeps on <code>notFull</code>; the consumer drains it, signaling as it goes, and sleeps on <code>notEmpty</code> when it is empty. A sleeping thread uses no CPU, unlike a spinning one.</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: 'A bounded buffer',
  },
  {
    kicker: '5.4 · Semaphores', title: 'Semaphores', sub: 'a counter that can make threads wait',
    body: `
      <p class="lede">Dijkstra’s <b>semaphore</b> (1960s) packs a lock and a condition into one integer with two operations.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (Dijkstra’s P): decrement <code>s</code>; if it is now negative, sleep.</li>
        <li><code>sem_post(&amp;s)</code> (V): increment <code>s</code>; if any thread is sleeping, wake one.</li>
      </ul>
      <p>Its starting value says what it is for:</p>
      ${tbl(['start at', 'use', 'it means'], [['1', 'a lock', 'one thread in at a time'], ['0', 'ordering', 'wait until another thread posts: “B after A”'], ['N', 'N resources', 'at most N threads use them at once']])}
      <p>In the figure a semaphore starts at ${M.SEM0}, standing for ${M.SEM0} database connections, and ${M.WORKERS} threads arrive one per time step, each holding a connection for ${M.HOLD} steps. The first ${M.SEM0} get in at once. The 4th and 5th block in <code>sem_wait</code> until a <code>sem_post</code> frees a connection:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ['gets a connection', ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>The bounded buffer can be written with three semaphores: <code>empty</code> (start ${M.SLOTS}, free slots), <code>full</code> (start 0, filled slots) and a lock (start 1).</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: 'A semaphore of three',
  },
  {
    kicker: '5.5 · Deadlock', title: 'Deadlock', sub: 'everyone waiting for everyone',
    body: `
      <p class="lede">Thread 1 holds lock L1 and wants L2. Thread 2 holds L2 and wants L1. Neither can move, ever.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>This only happens with an unlucky interleaving: if thread 1 takes both locks before thread 2 starts, all is well. That makes deadlocks rare in testing and real in production.</p>
      <p>Coffman, Elphick and Shoshani (1971) showed that deadlock needs all four of these at once:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>So removing any one prevents it. The most practical target is the fourth: put the locks in a <b>total order</b> and make every thread take them in that order. In the second half of the figure both threads lock L1 first; thread 2 simply waits for L1, thread 1 gets both, finishes and releases them, and no cycle can form. (Big programs order locks by rule, for example by their memory address.)</p>
      <p>Other remedies: take all locks at once under one more lock (breaks hold-and-wait), or use <code>trylock</code> and back off, releasing what you hold if the next lock is busy (breaks no-preemption, at the risk of <b>livelock</b>: threads that keep backing off in step). Some systems instead detect a cycle and recover, for example a database aborting one transaction.</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: 'A deadlock, and a fix',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: 'Code, globals, heap and open files are shared by every thread of the process.', facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: 'Each thread has its own stack for its own calls and local variables.', facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: 'Two threads, here on two cores, each with its own program counter and registers.', facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: 'Thread 1’s increment: load, add, store.', facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: 'Thread 2’s increment: the same three instructions.', facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: 'The shared counter. Each thread loaded it before the other stored, so one increment is lost.', facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ['should be', M.WANT]]; } },
  p_csec: { text: 'The critical section: only the lock’s holder may be inside.', facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: 'The lock’s flag. Test-and-set reads it and sets it to 1 in one atomic step.', facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: 'A spin lock: loop on test-and-set until it returns 0.', facts: () => [['x86 instruction', 'xchg']] },
  p_buffer: { text: 'The bounded buffer: count says how many slots are full.', facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: 'The producer sleeps on notFull while the buffer is full.', facts: s => [['its state', M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: 'The consumer sleeps on notEmpty while the buffer is empty.', facts: s => [['its state', M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: 'put(): the wait is in a while loop, under the lock.', facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: 'The semaphore’s value: free connections. sem_wait takes one or blocks; sem_post gives one back.', facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: 'Five threads share three connections: two must wait.', facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: 'Two locks, each held by at most one thread.', facts: () => [['locks', 2]] },
  p_dthreads: { text: 'Two threads, each needing both locks.', facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? 'both L1 first' : 'opposite']] },
  p_cycle: { text: 'Holds and waits. A cycle among them is a deadlock.', facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
