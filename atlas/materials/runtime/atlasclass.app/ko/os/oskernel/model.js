// What an operating system does: every number the pages quote and the figure draws. The three programs, their time
// slices and the request paths are the figure's own (hypothetical, and said so); the Linux x86-64 system-call numbers
// (arch/x86/entry/syscalls/syscall_64.tbl), the CONFIG_HZ choices (kernel/Kconfig.hz) and the boot order are real.
// Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with reduced motion each
// holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_share: 18, k_modes: 16, k_syscall: 18, k_timer: 18, k_boot: 20, k_designs: 20 };
export const STILL = { k_share: 4.2, k_modes: 5.6, k_syscall: 7.4, k_timer: 13.4, k_boot: 11.2, k_designs: 9.2 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: three programs share one CPU, one memory, one disk (hypothetical) ----------
export const PROGS = ['editor', 'browser', 'music'];
// memory in the figure: 12 frames; the kernel keeps the first two, each program gets three, one is free
export const MEM = { frames: 12, kernel: 2, each: 3 };
export const regionOf = i => [MEM.kernel + i * MEM.each, MEM.kernel + (i + 1) * MEM.each];
export const FREE_FRAMES = MEM.frames - MEM.kernel - PROGS.length * MEM.each;
// each program runs for one slice in turn, two rounds a loop
export const SLICE = RUN.k_share / (2 * PROGS.length);
export const shareAt = t => { const k = Math.floor(t / SLICE) % PROGS.length, w = frac(t / SLICE); return { run: k, w, hop: ss(0, 0.12, w) - ss(0.88, 1, w) }; };

// ---------- user mode and kernel mode ----------
// x86 has four rings (0–3); Linux, Windows and macOS use ring 0 for the kernel and ring 3 for programs
export const RINGS = 4, KRING = 0, URING = 3;
export const PRIV = ["CPU 정지", "장치와 직접 통신", "페이지 테이블 변경", "인터럽트 끄기"];
// first half: a program tries a privileged instruction and is stopped; second half: it asks through a system call
export const modesAt = t => { const u = t / RUN.k_modes, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { half, w, go: ss(0.1, 0.45, w), hit: gb(w, 0.45, 0.5, 0.9, 0.97), back: ss(0.6, 0.85, w) }; };

// ---------- system calls: read() through the trap table ----------
// Linux x86-64 numbers (syscall_64.tbl): the number goes in register rax, then the syscall instruction traps
export const SYSCALLS = [[0, 'read'], [1, 'write'], [2, 'open'], [3, 'close'], [39, 'getpid'], [57, 'fork'], [59, 'execve'], [60, 'exit']];
export const READ_NO = 0, WANT = 4096;
export const CODE = ["n = read(fd, buf, 4096);", '', "  mov  rax, 0     ; read is call 0", "  mov  rdi, fd    ; arguments in rdi, rsi, rdx", "  syscall         ; trap into the kernel", "  ; ... back in user mode, n in rax"];
export const STEPS = ["프로그램이 호출 번호와 인수를 싣습니다", "syscall: 레지스터를 저장하고 커널 모드로 전환", "트랩 테이블이 호출 0번을 read 핸들러로 보냄", "핸들러가 인수를 검사하고 파일을 읽음", "return-from-trap: 결과를 가지고 사용자 모드로 복귀"];
// the token's path: code (0) → gate (1) → table (2) → handler (3) → disk and back (4) → code (5); one leg each
export const LEGS = 5;
export const syscallAt = t => { const u = t / RUN.k_syscall, x = Math.min(LEGS, Math.max(0, (u - 0.06) / 0.16)); const k = Math.min(LEGS - 1, Math.floor(x)); return { k, w: x - k, x, inK: x > 1 && x < LEGS, where: x > 1 && x < LEGS ? "커널 모드" : "사용자 모드", step: Math.min(STEPS.length - 1, k), fade: gb(u, 0, 0.04, 0.94, 1) }; };

// ---------- interrupts and the timer ----------
// Linux is built with one of 100, 250, 300 or 1000 timer ticks a second (CONFIG_HZ); the figure uses 250
export const HZ_CHOICES = [100, 250, 300, 1000];
export const HZ = 250, TICK_MS = 1000 / HZ;                         // 4 ms between ticks
export const QUANTUM_TICKS = 3, QUANTUM_MS = QUANTUM_TICKS * TICK_MS; // the figure's time slice: three ticks, 12 ms
export const SPAN_MS = 24;                                          // the timeline: A for one slice, then B
export const TICKS = Array.from({ length: SPAN_MS / TICK_MS }, (_, i) => (i + 1) * TICK_MS);
export const timerAt = t => { const u = t / RUN.k_timer, ms = SPAN_MS * ss(0.04, 0.86, u); return { ms, run: ms < QUANTUM_MS ? 0 : 1, fade: gb(u, 0, 0.03, 0.93, 1) }; };

// ---------- booting ----------
export const BOOT = [["전원 켜기", "CPU가 펌웨어의 고정된 주소에서 시작함"], ["펌웨어(UEFI)", "하드웨어를 점검하고 부트 로더를 찾음"], ["부트 로더", "커널 이미지를 메모리에 올림"], ['kernel', "메모리, 트랩 테이블, 타이머, 드라이버를 설정함"], ["init (PID 1)", "첫 프로세스: 모든 서비스를 시작함"], ["로그인 / 셸", "프로그램은 사용자 모드에서 실행됨"]];
export const KERNEL_DOES = ["트랩 테이블 설치됨", "타이머 시작됨", "드라이버 탐지됨", "루트 파일 시스템 마운트됨", "PID 1이 사용자 모드에서 시작됨"];
export const bootAt = t => { const u = t / RUN.k_boot, x = Math.min(BOOT.length - 1, Math.max(0, (u - 0.04) / 0.14)); return { x, k: Math.round(x), kern: Math.min(KERNEL_DOES.length, Math.max(0, Math.floor((x - 3) * 6))), fade: gb(u, 0, 0.03, 0.93, 1) }; };

// ---------- kernel designs: one request to read a file ----------
export const MONO = ['scheduler', 'memory', "파일 시스템", 'drivers', 'network'];
export const MICRO_K = ['IPC', 'scheduling', "메모리 기초"];
export const MICRO_U = ["파일 서버", "디스크 드라이버", "네트워크 서버"];
// the figure's simplified path: a monolithic kernel is entered once and returns once; in a microkernel each of four
// messages (app → file server → driver → file server → app) enters and leaves the kernel
export const CROSS_MONO = 2, MESSAGES = 4, CROSS_MICRO = MESSAGES * 2;
export const designsAt = t => { const u = t / RUN.k_designs; return { m: ss(0.04, 0.4, u), k: Math.min(MESSAGES, ss(0.04, 0.88, u) * MESSAGES), fade: gb(u, 0, 0.03, 0.93, 1) }; };
