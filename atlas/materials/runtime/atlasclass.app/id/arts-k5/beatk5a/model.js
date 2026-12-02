// Beat and rhythm model: every beat, note value, count and tempo the chapter shows comes from here. Pure functions, no
// three.js. Durations are in beats (a quarter note gets one beat, as in 4/4 and 3/4).

// ---------- the clock: every scene loops on one run; every pulse divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 3.4;                         // the moment a reader with reduced motion sees (mid-pattern, one beat lit)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

// ---------- a steady beat: 16 beats to a run, so 80 beats a minute ----------
export const BEATS = 16;
export const BEAT = RUN / BEATS;                  // 0.75 s
export const BPM = 60 / BEAT;                     // 80
export const beatAt = (c, per = BEAT) => { const t = frac(c / RUN) * RUN; return { b: Math.floor(t / per + 1e-9), u: frac(t / per) }; };
// a pulse that jumps up at the start of a beat and settles
export const thump = u => Math.exp(-u * 6);

// ---------- note values: how many beats each lasts ----------
export const VAL = { w: 4, h: 2, q: 1, e: 0.5 };
export const NAMES = { w: "not penuh", h: "not setengah", q: "not seperempat", e: "not seperdelapan", r: "rest seperempat" };

// ---------- MU:Pr4 rhythm: “Hot cross buns” (traditional), its words and rhythm, then its tune ----------
export const BUNS = [["Panas", 'q'], ['cross', 'q'], ['buns,', 'h'], ['hot', 'q'], ['cross', 'q'], ['buns', 'h']];
export const BUNS_TUNE = ['E4q', 'D4q', 'C4h', 'E4q', 'D4q', 'C4h'];
export const onsets = seq => { let t = 0; return seq.map(([w, d]) => { const o = { w, d, t, len: VAL[d] }; t += VAL[d]; return o; }); };
export const BUNS_ON = onsets(BUNS);
export const total = seq => seq.reduce((a, [, d]) => a + VAL[d], 0);          // 8 beats

// ---------- MU:Pr4 reading rhythm: the values side by side, each above its beats ----------
// [value, sounds?, how it is said in class] in the order the scene plays them
export const READ = [['q', true, 'ta'], ['e', true, 'ti-ti'], ['h', true, 'ta-a'], ['r', false, 'rest'], ['w', true, 'ta-a-a-a']];
export const readLen = k => READ[k][0] === 'e' ? 1 : READ[k][0] === 'r' ? 1 : VAL[READ[k][0]];   // the eighths come as a pair
export const READ_BEATS = READ.reduce((a, _, k) => a + readLen(k), 0);                              // 9

// ---------- MU:Pr4 meter: beats in groups of 4 and of 3, at 120 a minute ----------
export const MBEAT = 0.5;                         // seconds: 24 beats to a run
export const METERS = [[4, 'march'], [3, 'waltz']];
export const SHOWN = 12;                          // beats in each row: three measures of 4, four of 3

// ---------- MU:Pr4 tempo: the same beat, slow and fast ----------
export const TEMPI = [['largo', "sangat lambat", 60], ['andante', "kecepatan berjalan", 90], ['allegro', 'fast', 120]];
export const beatsIn = (bpm, s) => bpm * s / 60;   // beats in s seconds
