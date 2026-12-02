// Me and my school model: every count, step and turn the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 24;                            // seconds
export const STILL = 15;                          // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// how many of n steps, spread evenly over [a, b] of the run, have happened by u
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
// fade in at a run's start and out at its end, so a loop closes on itself
export const ends = u => smooth(0.02, 0.08, u) * (1 - smooth(0.92, 0.98, u));

// ---------- opener: one class, desks in rows, and me ----------
export const ROWS0 = 3, COLS0 = 4;
export const KIDS0 = ROWS0 * COLS0;               // children in the class
export const ME0 = 5;                             // which desk is mine (counted from the back left)
export const hand0 = c => smooth(0.2, 0.3, U(c)) * (1 - smooth(0.6, 0.7, U(c)));   // my hand going up, then down

// ---------- D2.Civ.2.K-2 groups: me, then each bigger group around me ----------
export const GROUPS1 = ['me', "keluarga saya", "kelas saya", "sekolah saya", "komuniti saya"];
export const RING1 = [0.7, 1.6, 2.6, 3.7, 4.9];   // each group's ring, its outer radius in metres
export const ring1 = c => stepsDone(U(c), GROUPS1.length, 0.04, 0.7) * (U(c) < 0.95 ? 1 : 0);   // rings showing

// ---------- D2.Civ.3.K-2 a rule: one at a time through the door ----------
export const LINE2 = 6;                           // children in line
export const walk2 = c => clamp((U(c) - 0.08) / 0.74 * (LINE2 + 0.5), 0, LINE2 + 0.5);   // how far the line has moved, in places
export const through2 = c => Array.from({ length: LINE2 }, (_, i) => walk2(c) > i + 0.5).filter(Boolean).length;

// ---------- D2.Civ.12.K-2 rules outside school: the car stops, the children cross ----------
// the car drives up to the stop sign (0 → .3), waits while the children cross (.3 → .7), then drives on (.7 → .92)
export const STOP3 = [0.3, 0.7];
export const car3 = c => { const u = U(c); return smooth(0.04, 0.3, u) * 0.5 + smooth(0.7, 0.92, u) * 0.5; };   // 0 start, .5 at the sign, 1 gone
export const cross3 = c => smooth(0.36, 0.64, U(c));                    // the children's walk across, 0 → 1
export const stopped3 = c => U(c) >= STOP3[0] && U(c) < STOP3[1];
export const CROSSERS3 = 3;

// ---------- D2.Civ.1.K-2 people in charge, and where ----------
export const LEADERS4 = [['teacher', "bilik darjah", "mengajar dan membantu kelas"], ['principal', "sekolah", "memimpin seluruh sekolah"], ["pengawal lintasan", "jalan", "menghentikan kereta supaya kanak-kanak boleh melintas"]];
export const paddle4 = c => smooth(0.15, 0.25, U(c)) * (1 - smooth(0.75, 0.85, U(c)));   // the guard's stop sign up, 0 → 1 → 0

// ---------- D2.Civ.9.K-2 taking turns to talk: a talking stick goes around the circle ----------
export const CIRCLE5 = 6;
export const speaker5 = c => Math.floor(U(c) * CIRCLE5) % CIRCLE5;      // who holds the stick now (0 … 5)
export const pass5 = c => frac(U(c) * CIRCLE5);                         // 0 → 1 within a turn
