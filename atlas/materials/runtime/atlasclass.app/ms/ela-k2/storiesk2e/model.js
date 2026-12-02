// Reading stories model: the chapter's story (an original one, written for this book), its parts, and every count
// and stage the figure shows. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done

// ---------- the story ----------
export const TITLE = "Pip and the Kite";
export const STORY = [
  "Pip the mouse had a red kite.",
  "One windy day, she ran up the hill to fly it.",
  "The kite went up, up, up!",
  "Then the string slipped from her paws.",
  "The kite got stuck in a tall tree.",
  "Pip could not reach it. She felt sad.",
  "Her friend Bo the bird flew to the top of the tree.",
  "Bo pulled the kite free and brought it down.",
  "“Thank you, Bo!” said Pip.",
  "Now Pip and Bo fly the kite together.",
];
export const CHARACTERS = [["Pip", "seekor tikus"], ["Bo", "seekor burung"]];
export const SETTING = { where: "sebuah bukit dengan sebatang pokok yang tinggi", when: "hari yang berangin" };
export const PARTS = [
  { name: "permulaan", says: "Pip flies her red kite on a hill." },
  { name: "tengah", says: "The kite gets stuck in a tall tree." },
  { name: 'end', says: "Bo gets the kite down, and they fly it together." },
];
export const PROBLEM = "The kite is stuck in a tall tree.";
export const SOLUTION = "Bo flies up and pulls the kite free.";
export const LESSON = "Friends help each other.";

// ---------- RL.K.3 the story acted out: where the kite is over a run (0 in Pip's paws … 1 back with Pip and Bo) ----------
export const act1 = c => {
  const u = U(c);
  return { up: smooth(0.06, 0.24, u) * (1 - smooth(0.3, 0.42, u)), stuck: smooth(0.3, 0.42, u) * (1 - smooth(0.62, 0.74, u)), bo: smooth(0.5, 0.62, u) * (1 - smooth(0.76, 0.86, u)), home: smooth(0.62, 0.74, u) };
};
// which part of the story the run is in (0 beginning, 1 middle, 2 end)
export const part1 = c => { const u = U(c); return u < 0.3 ? 0 : u < 0.62 ? 1 : 2; };

// ---------- RL.K.2, RL.1.2 beginning, middle, end ----------
export const p2 = c => stepsDone(U(c), PARTS.length, 0.04, 0.88);

// ---------- RL.1.3, RL.2.3 how Pip feels as things happen (+1 happy, 0 neither, −1 sad) ----------
export const FEEL3 = [["dia mendapat layang-layangnya", 1], ["layang-layang terbang tinggi", 1], ["layang-layang tersangkut", -1], ["Bo datang membantu", 0], ["mereka menerbangkannya bersama-sama", 1]];
export const e3 = c => stepsDone(U(c), FEEL3.length, 0.04, 0.84);
export const along3 = c => clamp((U(c) - 0.04) / 0.8, 0, 1);
export const word3 = v => (v > 0 ? 'happy' : v < 0 ? 'sad' : 'hopeful');

// ---------- RL.2.5 the story mountain: the problem at the top ----------
export const CLIMB4 = [['beginning', "Pip flies her kite."], ['problem', PROBLEM], ['solution', SOLUTION], ['end', "They fly the kite together."]];
export const c4 = c => stepsDone(U(c), CLIMB4.length, 0.04, 0.84);
export const along4 = c => clamp((U(c) - 0.04) / 0.8, 0, 1);

// ---------- RL.2.2 the lesson: the events add up to one message ----------
export const EVENTS5 = ["The kite gets stuck.", "Pip cannot reach it.", "Bo flies up and helps."];
export const ev5 = c => stepsDone(U(c), EVENTS5.length, 0.06, 0.6);
export const lesson5 = c => smooth(0.62, 0.72, U(c));
