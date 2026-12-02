// Reading stories model: the two stories the chapter reads, and the clock. Pure functions, no three.js.
// “The Ant and the Grasshopper” is Aesop’s fable retold in plain words for Atlas; “The Snow Day Plan” and the
// short passages are written for Atlas.

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 8.4;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- the fable, retold ----------
export const FABLE = [
  "All summer, Ant carried grain to her nest, one heavy load after another.",
  "Grasshopper lay in the warm grass and sang. “Why work so hard?” he laughed. “There is food everywhere!”",
  "Ant kept working. The days grew shorter, and the nights grew cold.",
  "Then winter came. Snow covered the fields, and Grasshopper could not find a single seed.",
  "Cold and hungry, he knocked at Ant’s door.",
  "Ant gave him some grain. “Next summer,” she said, “sing a little less and save a little more.”",
];
// the plot, one block per part, its height how tense the story is there
export const PLOT = [
  ['beginning', "Ant ははたらき、Grasshopper は歌う", 1],
  ['problem', "Grasshopper は、ためることをわらう", 1.8],
  ["じょうしょう部", "日がみじかく、さむくなる", 2.6],
  ['climax', "冬: Grasshopper の食べ物がない", 3.6],
  ["かこう部", "Ant の家の戸をたたく", 2.2],
  ['resolution', "Ant は食べ物をわけて、助言をする", 1.3],
];
export const CLIMAX = 3;
export const walk2 = c => clamp(U(c) / 0.9, 0, 1) * (PLOT.length - 1);   // where the reader is, in blocks

// ---------- 2.1 character: evidence builds a trait ----------
export const TRAIT = {
  who: "Ant", trait: 'hardworking',
  evidence: [['does', "夏のあいだ、ずっと穀物を運んだ"], ['does', "はたらきつづけた"], ['says', "“sing a little less and save a little more”"]],
};
export const OTHER = { who: "バッタ", trait: 'carefree', evidence: ["あたたかい草の上にねころんで歌った", "“Why work so hard?”"] };
export const flyK = (c, i) => smooth(0.08 + 0.18 * i, 0.24 + 0.18 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 2.3 theme and summary ----------
export const THEME = "たいへんな時にそなえるのは、かしこいことだ。";
export const TOPIC = "冬のために食べ物をためる";
export const DETAILS = ["Ant は夏のあいだ、ずっとためる", "Grasshopper は歌うだけ", "冬になって、おなかをすかせる"];
export const SUMMARY = "All summer, Ant stores grain while Grasshopper sings and laughs at her. When winter comes, Grasshopper has no food and must ask Ant for help. Ant shares, and tells him to save next time.";
export const rise3 = c => smooth(0.05, 0.45, U(c)) * (1 - smooth(0.88, 0.97, U(c)));

// ---------- 2.4 point of view ----------
export const FIRST = "All summer I lay in the warm grass and sang. Why should I work? There was food everywhere!";
export const THIRD = FABLE[1];
export const pov4 = c => smooth(0.4, 0.55, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // 0: narrator outside; 1: inside, as Grasshopper

// ---------- 2.5 inference ----------
export const INFER = {
  text: "Jamal stared at the empty bowl by the door. Then he grabbed the leash and ran outside. “Biscuit! Biscuit!” he called.",
  clues: ["からのお皿", "リードをつかむ", "“Biscuit!”と呼ぶ"],
  know: "ペットがいなくなると、人は名前を呼ぶ",
  then: "Jamal の犬の Biscuit が、いなくなった。",
};
export const step5 = c => U(c) > 0.92 ? 0 : Math.min(4, Math.floor(U(c) / 0.17));

// ---------- 2.6 comparing two stories ----------
export const SNOW = [
  "Every night, Ava checked the weather. When it said a big storm was coming, she packed a flashlight and filled jugs with water.",
  "“It won’t even snow,” said her brother Max.",
  "That night the snow fell, the wind howled, and the lights went out. The family ate by the beam of Ava’s flashlight.",
];
export const VENN = {
  a: ['animals', "野原", "寓話"],
  b: ["家族", "家", 'realistic'],
  both: ["たいへんな時にそなえる", "1人の人物は計画する", "もう1人はしない"],
};
export const venn6 = c => smooth(0.08, 0.5, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
