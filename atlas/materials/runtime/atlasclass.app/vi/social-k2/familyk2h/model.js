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
export const FAMILY0 = [["Bà", 68], ["Mẹ", 38], ["Me", 7]];
export const shown0 = c => stepsDone(U(c), FAMILY0.length, 0.06, 0.4) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 generations: grandparents, then parents, then children ----------
export const GEN1 = [['grandparents', 4], ['parents', 2], ['children', 2]];
export const gen1 = c => stepsDone(U(c), GEN1.length, 0.06, 0.6) * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.1.K-2 past, present, future: a week, one day at a time ----------
export const DAYS2 = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
export const day2 = c => Math.min(Math.floor(U(c) * DAYS2.length), DAYS2.length - 1);   // today, 0 … 6
export const when2 = (i, today) => (i < today ? 'past' : i === today ? 'present' : 'future');

// ---------- D2.His.1.K-2 my timeline: a child's first seven years, in order ----------
export const AGE3 = 7;                            // the child is 7 now
export const EVENTS3 = [[0, "Em được sinh ra"], [1, "Em chập chững những bước đầu tiên"], [3, "Em học đi xe ba bánh"], [5, "Em bắt đầu đi học mẫu giáo"], [7, "Em đang học lớp 2"]];
export const age3 = c => AGE3 * smooth(0.04, 0.8, U(c));                         // the marker's age along the line
export const seen3 = c => EVENTS3.filter(([a]) => a <= age3(c) + 1e-6).length * (U(c) < 0.95 ? 1 : 0);

// ---------- D2.His.2.K-2 then and now: three things people do, long ago and today ----------
export const PAIRS4 = [['light', "một ngọn nến", "một bóng đèn điện"], ["đi lại", "một con ngựa và chiếc xe ngựa", "một chiếc ô tô"], ["nói chuyện từ xa", "một lá thư", "một chiếc điện thoại"]];
export const pair4 = c => Math.min(Math.floor(U(c) * PAIRS4.length), PAIRS4.length - 1);
export const lift4 = c => { const p = frac(U(c) * PAIRS4.length); return smooth(0.1, 0.3, p) * (1 - smooth(0.8, 0.95, p)); };

// ---------- D2.His.9.K-2 clues from the past ----------
export const CLUES5 = [["một tấm ảnh cũ", "cho thấy con người và nơi chốn trông như thế nào"], ["một lá thư", "cho biết ai đó đã viết gì và vào lúc nào"], ["một món đồ chơi cũ", "cho thấy trẻ em đã chơi với những gì"], ["một người ông hoặc bà", "nhớ lại và kể câu chuyện"]];
export const clue5 = c => Math.min(Math.floor(U(c) * CLUES5.length), CLUES5.length - 1);
export const look5 = c => frac(U(c) * CLUES5.length);
