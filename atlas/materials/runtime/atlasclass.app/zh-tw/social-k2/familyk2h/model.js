// Families then and now model: every age, day, event and clue the chapter shows comes from here. Pure functions, no
// three.js. The family is made up (the text says so); the then-and-now pairs are general facts about everyday life.

// ---------- the clock: every scene loops on one run ----------
export const RUN = 24;                            // seconds
export const STILL = 15;                          // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const ends = u => smooth(0.02, 0.08, u) * (1 - smooth(0.92, 0.98, u));

// ---------- opener: three people in one family, and how old each is ----------
export const FAMILY0 = [["奶奶", 68], ["媽媽", 38], ["Me", 7]];
export const shown0 = c => stepsDone(U(c), FAMILY0.length, 0.06, 0.4) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 generations: grandparents, then parents, then children ----------
export const GEN1 = [['grandparents', 4], ['parents', 2], ['children', 2]];
export const gen1 = c => stepsDone(U(c), GEN1.length, 0.06, 0.6) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 past, present, future: a week, one day at a time ----------
export const DAYS2 = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
export const day2 = c => Math.min(Math.floor(U(c) * DAYS2.length), DAYS2.length - 1);   // today, 0 … 6
export const when2 = (i, today) => (i < today ? 'past' : i === today ? 'present' : 'future');

// ---------- D2.His.1.K-2 my timeline: a child's first seven years, in order ----------
export const AGE3 = 7;                            // the child is 7 now
export const EVENTS3 = [[0, "我出生了"], [1, "我走出第一步"], [3, "我學會騎三輪車"], [5, "我上幼兒園"], [7, "我在 2 年級"]];
export const age3 = c => AGE3 * smooth(0.04, 0.8, U(c));                         // the marker's age along the line
export const seen3 = c => EVENTS3.filter(([a]) => a <= age3(c) + 1e-6).length * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.2.K-2 then and now: three things people do, long ago and today ----------
export const PAIRS4 = [['light', "蠟燭", "電燈"], ["到處移動", "馬和馬車", "汽車"], ["和遠方的人說話", "一封信", "手機"]];
export const pair4 = c => Math.min(Math.floor(U(c) * PAIRS4.length), PAIRS4.length - 1);
export const lift4 = c => { const p = frac(U(c) * PAIRS4.length); return smooth(0.1, 0.3, p) * (1 - smooth(0.8, 0.95, p)); };

// ---------- D2.His.9.K-2 clues from the past ----------
export const CLUES5 = [["一張老照片", "顯示人和地方以前的樣子"], ["一封信", "說明某人寫了什麼、什麼時候寫的"], ["一個舊玩具", "顯示小朋友以前玩什麼"], ["一位祖父母", "記得過去，並把故事說出來"]];
export const clue5 = c => Math.min(Math.floor(U(c) * CLUES5.length), CLUES5.length - 1);
export const look5 = c => frac(U(c) * CLUES5.length);
