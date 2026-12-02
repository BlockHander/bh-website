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
export const FAMILY0 = [["Nenek", 68], ["Ibu", 38], ["Me", 7]];
export const shown0 = c => stepsDone(U(c), FAMILY0.length, 0.06, 0.4) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 generations: grandparents, then parents, then children ----------
export const GEN1 = [['grandparents', 4], ['parents', 2], ['children', 2]];
export const gen1 = c => stepsDone(U(c), GEN1.length, 0.06, 0.6) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 past, present, future: a week, one day at a time ----------
export const DAYS2 = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
export const day2 = c => Math.min(Math.floor(U(c) * DAYS2.length), DAYS2.length - 1);   // today, 0 … 6
export const when2 = (i, today) => (i < today ? 'past' : i === today ? 'present' : 'future');

// ---------- D2.His.1.K-2 my timeline: a child's first seven years, in order ----------
export const AGE3 = 7;                            // the child is 7 now
export const EVENTS3 = [[0, "Saya dilahirkan"], [1, "Saya melangkah buat kali pertama"], [3, "Saya belajar menunggang basikal roda tiga"], [5, "Saya mula masuk tadika"], [7, "Saya berada dalam darjah 2"]];
export const age3 = c => AGE3 * smooth(0.04, 0.8, U(c));                         // the marker's age along the line
export const seen3 = c => EVENTS3.filter(([a]) => a <= age3(c) + 1e-6).length * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.2.K-2 then and now: three things people do, long ago and today ----------
export const PAIRS4 = [['light', "sebatang lilin", "lampu elektrik"], ["bergerak ke sana sini", "kuda dan kereta kuda", "sebuah kereta"], ["bercakap dari jauh", "sepucuk surat", "sebuah telefon"]];
export const pair4 = c => Math.min(Math.floor(U(c) * PAIRS4.length), PAIRS4.length - 1);
export const lift4 = c => { const p = frac(U(c) * PAIRS4.length); return smooth(0.1, 0.3, p) * (1 - smooth(0.8, 0.95, p)); };

// ---------- D2.His.9.K-2 clues from the past ----------
export const CLUES5 = [["gambar lama", "menunjukkan rupa orang dan tempat"], ["sepucuk surat", "memberitahu apa yang ditulis oleh seseorang dan bila"], ["mainan lama", "menunjukkan apa yang dimainkan oleh kanak-kanak"], ["seorang datuk atau nenek", "mengingati dan menceritakan kisahnya"]];
export const clue5 = c => Math.min(Math.floor(U(c) * CLUES5.length), CLUES5.length - 1);
export const look5 = c => frac(U(c) * CLUES5.length);
