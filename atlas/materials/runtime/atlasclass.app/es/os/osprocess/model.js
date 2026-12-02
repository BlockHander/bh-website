// Processes: every number the pages quote and the figure draws. The address space, the PIDs, the register values and
// the programs are the figure's own (hypothetical); fork/exec/wait's return values, the zombie rule and Linux's
// default pipe capacity (65,536 bytes since Linux 2.6.11, pipe(7)) are real. Each scene reads one clock (seconds)
// through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_space: 16, k_states: 24, k_ctx: 18, k_fork: 18, k_exec: 22, k_pipe: 16 };
export const STILL = { k_space: 7.6, k_states: 9.2, k_ctx: 9.4, k_fork: 12.6, k_exec: 13.4, k_pipe: 6.2 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: a process's address space (a toy 16 KB one, as many textbooks draw it) ----------
export const KB = 1024, SPACE_KB = 16;
// [segment, from KB, to KB]: code at the bottom, then globals, then the heap growing up; the stack at the top growing down
export const SEGS = [['code', 0, 1], ['data', 1, 2], ['heap', 2, 3]];
export const STACK_TOP = 16, STACK0 = 1;               // the stack's first KB, at the top
export const HEAP_GROW = 2, STACK_GROW = 2;              // how far each grows in the figure (KB)
// heap grows by malloc() while the stack grows by nested calls; both shrink back, so the loop closes
export const spaceAt = t => { const u = t / RUN.k_space; return { heap: 3 + HEAP_GROW * gb(u, 0.08, 0.4, 0.62, 0.9), stack: STACK_TOP - STACK0 - STACK_GROW * gb(u, 0.2, 0.5, 0.7, 0.95), pc: frac(u * 4) }; };
export const FREE_KB = (s = spaceAt(0)) => s.stack - s.heap;

// ---------- the three states ----------
export const STATES = ['running', 'ready', 'blocked'];
// one process's tour: [from, to, why]; it closes back where it started
export const TOUR = [['ready', 'running', 'scheduled'], ['running', 'ready', "rebanada de tiempo agotada (expropiado)"], ['ready', 'running', 'scheduled'], ['running', 'blocked', "pide datos al disco"], ['blocked', 'ready', "la interrupción del disco: llegaron los datos"], ['ready', 'ready', "espera su turno"]];
export const LEG = RUN.k_states / TOUR.length;
export const statesAt = t => { const k = Math.min(TOUR.length - 1, Math.floor(t / LEG)), w = frac(t / LEG); return { k, w, move: ss(0.2, 0.7, w), at: w < 0.45 ? TOUR[k][0] : TOUR[k][1] }; };

// ---------- the PCB and a context switch ----------
// the registers a switch saves and restores (hypothetical values); A was running, B is next
export const REGS = ['pc', 'sp', 'rax', 'rbx'];
export const PCB_A = { pid: 4100, state: 'running', regs: ['0x401a2c', '0x7ffd3e10', '7', '0x55e0'] };
export const PCB_B = { pid: 4217, state: 'ready', regs: ['0x40b318', '0x7ffc9a08', '42', '0x0'] };
export const PCB_FIELDS = ["ID de proceso (PID)", "estado del proceso", "registros guardados (PC, SP, …)", "apuntador a la tabla de páginas (su memoria)", "archivos abiertos", "PID del padre"];
// save A (CPU → PCB A), then load B (PCB B → CPU); a pause, then the same switch back so the loop closes
export const ctxAt = t => { const u = t / RUN.k_ctx, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { half, save: ss(0.12, 0.4, w), load: ss(0.5, 0.78, w) }; };

// ---------- fork() ----------
export const PARENT = 4100, CHILD = 4101;
export const FORK_CODE = ["int x = 100;", "pid_t pid = fork();", "if (pid == 0) {", "    x = x + 1;            // child", "    printf(\"child: x = %d\\n\", x);", "} else {", "    printf(\"parent: child is %d\\n\", pid);", '}'];
export const forkAt = t => { const u = t / RUN.k_fork; return { copy: ss(0.12, 0.4, u), ret: gb(u, 0.42, 0.48, 0.93, 0.98), child: gb(u, 0.55, 0.62, 0.93, 0.98), fade: gb(u, 0, 0.03, 0.95, 1) }; };
export const X0 = 100;
export const forks = n => 2 ** n;                            // n fork() calls in a row, each process forking: 2^n

// ---------- exec() and wait() ----------
export const SHELL = ["while (1) {", "    read a command: ls", "    pid = fork();", "    if (pid == 0)", "        execvp(\"ls\", args);   // never returns", "    waitpid(pid, &status, 0);", '}'];
export const EXEC_STEPS = ["el shell hace fork", "el hijo llama a exec: ls reemplaza su memoria", "el padre espera", "ls se ejecuta y termina: es un zombi hasta que lo recojan", "wait regresa: el shell recoge al hijo"];
export const execAt = t => { const u = t / RUN.k_exec, x = Math.min(EXEC_STEPS.length - 0.001, Math.max(0, (u - 0.04) / 0.17)); return { x, k: Math.floor(x), w: frac(x), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- pipes ----------
export const PIPE_BYTES = 65536;                           // Linux's default pipe capacity (16 pages of 4096 bytes)
export const PAGE = 4096, PIPE_PAGES = PIPE_BYTES / PAGE;
// the figure's pipe: 8 slots; ls writes faster than wc reads, so it fills and ls blocks, then drains
export const SLOTS = 8;
export const pipeAt = t => { const u = t / RUN.k_pipe, fill = SLOTS * (gb(u, 0.05, 0.45, 0.62, 0.95)); return { fill, full: fill > SLOTS - 0.05, empty: fill < 0.05 }; };
