// Concurrency: every number the pages quote and the figure draws. The interleavings, buffer sizes, counts and
// threads are the figure's own (hypothetical); each step of the race is computed by running the interleaving below,
// never typed. Coffman's four conditions (1971) and the pthread calls are real. Each scene reads one clock (seconds)
// through T(s, key); with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_threads: 16, k_race: 24, k_lock: 20, k_cv: 24, k_sem: 20, k_dead: 20 };
export const STILL = { k_threads: 6, k_race: 20.5, k_lock: 9, k_cv: 8, k_sem: 10, k_dead: 9 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: one process, two threads ----------
export const SHARED = ['code', "variabel global", 'heap', "berkas terbuka"];
export const OWN = ['stack', "register (PC, SP …)"];
export const threadsAt = t => { const u = t / RUN.k_threads; return { pc1: frac(u * 3), pc2: frac(u * 3 + 0.4) }; };

// ---------- 5.1 the race: counter = counter + 1, compiled to three instructions ----------
export const ASM = ["mov eax, [counter]", "add eax, 1", "mov [counter], eax"];
export const START = 50;
// an interleaving: [thread, instruction]; thread 1 is switched out after its add, thread 2 runs all three, then 1 finishes
export const ORDER = [[1, 0], [1, 1], [2, 0], [2, 1], [2, 2], [1, 2]];
// run it: each thread's eax and the shared counter after every step
export function interleave(order, start) {
  let mem = start; const eax = { 1: null, 2: null }, steps = [];
  for (const [th, ins] of order) { if (ins === 0) eax[th] = mem; else if (ins === 1) eax[th] += 1; else mem = eax[th]; steps.push({ th, ins, mem, eax1: eax[1], eax2: eax[2] }); }
  return steps;
}
export const STEPS = interleave(ORDER, START);
export const FINAL = STEPS.at(-1).mem, WANT = START + 2;
export const raceAt = t => { const u = t / RUN.k_race, k = Math.min(ORDER.length, Math.floor(ss(0.04, 0.82, u) * ORDER.length + 0.0001)); return { k, fade: gb(u, 0, 0.03, 0.95, 1) }; };
export const LOOP = 1000000;                         // each of two threads adds 1 this many times

// ---------- 5.2 a spin lock built on test-and-set ----------
export const TAS = ["int TestAndSet(int *old_ptr, int new) {", "    int old = *old_ptr;   // ketiga baris", "    *old_ptr = new;       // terjadi sebagai satu", "    return old;           // instruksi atomik", '}', "void lock(lock_t *l) {", "    while (TestAndSet(&l->flag, 1) == 1)", "        ;                 // berputar", '}', "void unlock(lock_t *l) { l->flag = 0; }"];
// A holds the lock first; B arrives and spins; A unlocks; B gets in; then B unlocks so the loop closes
export const lockAt = t => { const u = t / RUN.k_lock; return { aIn: gb(u, 0.04, 0.12, 0.44, 0.5), bSpin: gb(u, 0.16, 0.2, 0.48, 0.5), bIn: gb(u, 0.5, 0.58, 0.88, 0.94), spin: frac(u * 30) }; };
export const holder = l => (l.aIn > 0.5 ? 'A' : l.bIn > 0.5 ? 'B' : null);

// ---------- 5.3 condition variables: a bounded buffer ----------
export const SLOTS = 4;
export const PC_CODE = ["void put(int v) {", '    lock(&m);', "    while (count == MAX)", "        wait(&notFull, &m);", "    buffer[fill] = v; count++;", '    signal(&notEmpty);', '    unlock(&m);', '}'];
// the producer is fast at first, fills the buffer and waits; the consumer drains it, so the producer wakes; loop closes
export const cvAt = t => { const u = t / RUN.k_cv, n = SLOTS * gb(u, 0.04, 0.4, 0.6, 0.94); return { n, full: n > SLOTS - 0.05, empty: n < 0.05, flow: frac(u * 12) }; };

// ---------- 5.4 semaphores: three connections, five threads ----------
export const SEM0 = 3, WORKERS = 5;
// threads arrive one per beat, each holds a connection for HOLD beats; sem_wait takes one or blocks
export const BEATS = 10, HOLD = 4;
export function semTimeline(n = WORKERS, init = SEM0, hold = HOLD) {
  const start = [], free = [];   // free[b]: connections free during beat b
  const busy = Array(BEATS + n * hold).fill(0);
  for (let i = 0; i < n; i++) { let b = i; while (busy[b] >= init) b++; start.push(b); for (let k = b; k < b + hold; k++) busy[k]++; }
  return { start, busy };
}
export const SEMT = semTimeline();
export const semAt = t => { const u = t / RUN.k_sem, beat = ss(0.03, 0.9, u) * (Math.max(...SEMT.start) + HOLD); return { beat, fade: gb(u, 0, 0.03, 0.95, 1) }; };
export const semValue = beat => SEM0 - SEMT.start.filter(b => beat >= b && beat < b + HOLD).length;

// ---------- 5.5 deadlock ----------
export const COFFMAN = [["saling eksklusif (mutual exclusion)", "kunci dipegang satu thread pada satu waktu"], ["hold and wait", "sebuah thread memegang satu kunci sambil menunggu kunci lain"], ["tanpa preemption", "kunci tidak bisa diambil dari pemegangnya"], ["circular wait (menunggu melingkar)", "siklus thread, masing-masing menunggu kunci milik thread berikutnya"]];
export const DEAD_CODE = [["Thread 1:", '  lock(L1);', '  lock(L2);'], ["Thread 2:", '  lock(L2);', "  lock(L1);   // dibalik"]];
// first half: the opposite orders deadlock; second half: both take L1 first and nothing sticks
export const deadAt = t => { const u = t / RUN.k_dead, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { half, w, first: ss(0.08, 0.25, w), second: ss(0.35, 0.55, w), done: ss(0.7, 0.85, w) }; };
