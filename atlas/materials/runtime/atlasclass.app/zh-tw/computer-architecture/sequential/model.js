// Sequential logic: every number, waveform and state the pages quote and the figure draws. Waveforms are computed
// from the rules of each element (a latch follows D while the clock is 1; a flip-flop copies D at the rising edge),
// never drawn by hand. Timing numbers are hypothetical round values, labelled so in the text. The DRAM refresh
// interval (64 ms) is the JEDEC DDR standard's. Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { loop: 12, sr: 20, dlatch: 16, dff: 16, regfile: 16, counter: 16, fsm: 20, timing: 16, sram: 16 };
export const STILL = { loop: 3, sr: 7, dlatch: 9, dff: 9, regfile: 9, counter: 11, fsm: 7, timing: 9, sram: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const NOR = (a, b) => 1 - (a | b);

// ---------- opener: two inverters in a ring hold a bit ----------
// the ring holds 1; a write forces it to 0 for the middle of the loop, then a second write puts the 1 back
export const loopAt = t => { const u = t / RUN.loop; const q = u > 0.35 && u < 0.85 ? 0 : 1; return { q, push: gb(u, 0.3, 0.35, 0.38, 0.42) + gb(u, 0.8, 0.85, 0.88, 0.92) }; };

// ---------- 3.1 the SR latch: two cross-coupled NORs ----------
// the inputs over the loop: hold, set, hold, reset, hold; Q settles by iterating the two gates
export const SR_SEQ = [[0, 0, 'hold'], [1, 0, 'set'], [0, 0, 'hold'], [0, 1, 'reset'], [0, 0, 'hold']];
export const settle = (s, r, q) => { let qb = NOR(s, q); for (let k = 0; k < 4; k++) { q = NOR(r, qb); qb = NOR(s, q); } return { q, qb }; };
export const SR_Q = SR_SEQ.reduce((acc, [s, r]) => [...acc, settle(s, r, acc.length ? acc.at(-1).q : 0)], []);
export const srAt = t => { const k = Math.min(SR_SEQ.length - 1, Math.floor(t / RUN.sr * SR_SEQ.length)); return { k, s: SR_SEQ[k][0], r: SR_SEQ[k][1], ...SR_Q[k] }; };

// ---------- 3.2, 3.3 waveforms: a latch follows, a flip-flop samples ----------
export const STEPS = 32, CYC = 8;                     // 32 time steps, a clock period of 8 steps (4 cycles)
export const CLK = Array.from({ length: STEPS }, (_, i) => (i % CYC) >= CYC / 2 ? 1 : 0);     // low, then high
export const DIN = [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0];
export const latchQ = (clk, d) => d.reduce((q, x, i) => [...q, clk[i] ? x : (i ? q[i - 1] : 0)], []);
export const ffQ = (clk, d) => d.reduce((q, x, i) => [...q, i && clk[i] && !clk[i - 1] ? x : (i ? q[i - 1] : 0)], []);
export const QL = latchQ(CLK, DIN), QF = ffQ(CLK, DIN);
export const EDGES = CLK.map((c, i) => i && c && !CLK[i - 1] ? i : -1).filter(i => i >= 0);
export const waveAt = (t, key) => ({ i: Math.min(STEPS - 1, Math.floor(t / RUN[key] * STEPS)) });
export const LATCH_T = { nand: 4 }, FF_LATCHES = 2;    // a D flip-flop is two D latches, master and slave

// ---------- 3.4 the register file ----------
export const NREG = 8, RW = 8;                          // the figure's 8 registers of 8 bits (RISC-V has 32 of 32)
export const REGS0 = [0, 17, 42, 5, 0, 99, 3, 250];     // hypothetical contents
export const WRITE = { reg: 5, value: 64 };             // write 64 into register 5 at the clock edge
export const READ = [2, 3];                             // read ports A and B
export const regAt = t => { const u = t / RUN.regfile; return { edge: u >= 0.5, pulse: gb(u, 0.47, 0.5, 0.52, 0.58) }; };

// ---------- 3.5 the counter: a register and an adder ----------
export const CB = 3, CMAX = 2 ** CB;
export const counterAt = t => { const n = Math.floor(t / RUN.counter * CMAX) % CMAX, w = frac(t / RUN.counter * CMAX); return { n, next: (n + 1) % CMAX, tick: gb(w, 0, 0.06, 0.12, 0.2) }; };
export const GHZ = 3, TICKS_PER_S = GHZ * 1e9;          // a 3 GHz clock (typical of desktop processors)
export const WRAP64 = 2 ** 64 / TICKS_PER_S / (3600 * 24 * 365.25);   // years until a 64-bit counter at 3 GHz wraps
export const WRAP32 = 2 ** 32 / TICKS_PER_S;                           // seconds until a 32-bit one does

// ---------- 3.6 a finite state machine: the traffic light controller (Moore) ----------
// two roads, A and B; sensor TA (traffic on A); states: [name, light A, light B]
export const STATES = [['S0', 'green', 'red'], ['S1', 'yellow', 'red'], ['S2', 'red', 'green'], ['S3', 'red', 'yellow']];
export const nextState = (s, ta, tb) => s === 0 ? (ta ? 0 : 1) : s === 1 ? 2 : s === 2 ? (tb ? 2 : 3) : 0;
// one clock tick per step: [TA, TB] sensed at each tick; the walk starts and ends in S0, so the loop closes
export const SENSE = [[1, 0], [1, 1], [0, 1], [0, 1], [0, 1], [0, 0], [0, 0], [1, 0], [1, 0], [1, 0]];
export const WALK = SENSE.reduce((w, [ta, tb]) => [...w, nextState(w.at(-1), ta, tb)], [0]).slice(0, SENSE.length);
export const fsmAt = t => { const k = Math.min(SENSE.length - 1, Math.floor(t / RUN.fsm * SENSE.length)); return { k, s: WALK[k], ta: SENSE[k][0], tb: SENSE[k][1] }; };
export const NBITS = Math.ceil(Math.log2(STATES.length));   // 2 flip-flops hold 4 states

// ---------- 3.7 timing: the clock period ----------
export const TM = { pcq: 50, pd: 400, setup: 60, ccq: 35, cd: 25, hold: 30 };   // ps (hypothetical)
export const TC = TM.pcq + TM.pd + TM.setup;            // 510 ps
export const FMAX = 1000 / TC;                          // GHz
export const HOLD_OK = TM.ccq + TM.cd >= TM.hold;       // 60 ≥ 30
export const timingAt = t => { const u = t / RUN.timing; return { u, a: ss(0.05, 0.05 + TM.pcq / TC * 0.8, u), b: ss(0.05 + TM.pcq / TC * 0.8, 0.05 + (TM.pcq + TM.pd) / TC * 0.8, u) }; };

// ---------- 3.8 memory arrays ----------
export const ROWS = 4, COLS = 4;
export const ARR = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]];   // hypothetical contents
export const sramAt = t => { const k = Math.min(ROWS - 1, Math.floor(t / RUN.sram * ROWS)); return { k, w: frac(t / RUN.sram * ROWS) }; };
export const SRAM_T = 6, DRAM_T = 1, REFRESH_MS = 64;
