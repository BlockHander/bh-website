// Writing model: the model sentences (original, written for this book) and every count and stage the figure shows.
// Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done
export const words = s => s.split(' ').length;

// ---------- opener: sentences written onto a page ----------
export const PAGE0 = ["I like rain.", "Rain makes puddles.", "I jump in them!"];
export const s0 = c => stepsDone(U(c), PAGE0.length, 0.06, 0.7);
export const drop0 = c => smooth(0, 0.5, stepPart(U(c), PAGE0.length, 0.06, 0.7));

// ---------- W.K.1, W.1.1 an opinion, its reasons, an ending ----------
export const OPIN1 = [['opinion', "I think dogs are the best pets."], ['reason', "Dogs love to play."], ['reason', "Dogs are good friends."], ['ending', "That is why dogs are the best pets."]];
export const o1 = c => stepsDone(U(c), OPIN1.length, 0.06, 0.82);
export const drop1 = c => smooth(0, 0.45, stepPart(U(c), OPIN1.length, 0.06, 0.82));

// ---------- W.2.1 linking words join an opinion and its reasons ----------
export const LINK2 = [["I like rainy days", 'because', "I can jump in puddles."], ["Hujan", 'also', "helps plants grow."]];
export const l2 = c => stepsDone(U(c), LINK2.length, 0.06, 0.7);
export const drop2 = c => smooth(0, 0.4, stepPart(U(c), LINK2.length, 0.06, 0.7));

// ---------- W.K.2, W.1.2, W.2.2 writing to teach: a topic, facts, an ending (bee facts: insects have six legs;
// honeybees make honey; bees carry pollen between flowers) ----------
export const TOPIC3 = "Bees";
export const INFO3 = [['topic', "Let me tell you about bees."], ['fact', "Bees are insects with six legs."], ['fact', "Honeybees make honey."], ['fact', "Bees carry pollen from flower to flower."], ['ending', "Bees are busy helpers!"]];
export const i3 = c => stepsDone(U(c), INFO3.length, 0.06, 0.82);

// ---------- W.K.3, W.1.3, W.2.3 telling a story in order ----------
export const STORY4 = [["Pertama", "I got my bike."], ["Seterusnya", "I put on my helmet."], ["Kemudian", "I rode to the park."], ["Last", "I rode home."]];
export const s4 = c => stepsDone(U(c), STORY4.length, 0.04, 0.88);

// ---------- W.1.5, W.2.5 making it better: add details ----------
export const BEFORE5 = ['I', 'saw', 'a', 'dog.'];
export const AFTER5 = ['I', 'saw', 'a', 'big', 'brown', 'dog', 'at', 'the', 'park.'];
export const KEPT5 = [0, 1, 2, 5];                                    // I, saw, a, dog: the words of the first draft
export const ADDED5 = AFTER5.map((_, i) => i).filter(i => !KEPT5.includes(i));   // big, brown, at, the, park.
export const grow5 = c => smooth(0.3, 0.5, U(c)) * (1 - smooth(0.9, 0.97, U(c)));   // 0 before, 1 after
