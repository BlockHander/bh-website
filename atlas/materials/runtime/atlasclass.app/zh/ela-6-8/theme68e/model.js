// Theme and point of view (English 6–8, chapter 2): the story the chapter reads, the details the figure carries, and the
// clock of every scene. "The Seed Jars" is an original story written for this book. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { theme: 18, develop: 18, summary: 18, pov: 18, irony: 16 };
export const STILL = { theme: 13, develop: 14, summary: 14, pov: 9, irony: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- the story, in three parts ----------
export const STORY = [
  "Every spring, Mr. Abara set jars of seeds on his porch with a sign: TAKE WHAT YOU NEED.",
  "The neighbors laughed. “You’ll never see those back,” said Mrs. Bell.",
  "Then came the driest summer anyone could remember. His beans withered,",
  "his squash split in the sun, and in the fall he had no seeds left to save.",
  "In March, there was a knock at his door. Mrs. Bell stood on the porch",
  "with a jar of bean seeds. Behind her, the neighbors waited in a line, each holding a jar.",
];
export const PARTS = [{ name: "开头", lines: [0, 1] }, { name: "中间", lines: [2, 3] }, { name: 'end', lines: [4, 5] }];
export const TOPIC = 'generosity';
export const THEME = "What you give freely can come back when you need it most.";

// ---------- 2.1 details build the theme: four carry it, one does not ----------
export const DETAILS = [
  { text: "他把种子送人", line: 0, theme: true },
  { text: "“You’ll never see those back”", line: 1, theme: true },
  { text: "干旱毁了他的菜园", line: 2, theme: true },
  { text: "邻居们把罐子送了回来", line: 5, theme: true },
  { text: "事情发生在 3 月", line: 4, theme: false },
];
export const riseU = (u, i) => smooth(0.08 + 0.13 * i, 0.22 + 0.13 * i, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 2.2 a theme develops: each part adds to it (how strongly is a reading, 0 to 10) ----------
export const DEVELOP = [
  { part: 'beginning', adds: "提出问题：把东西送人是不是傻？", level: 3 },
  { part: 'middle', adds: "检验这个问题：送东西的人自己有了需要", level: 6 },
  { part: 'end', adds: "回答这个问题：送出去的东西回来了", level: 10 },
];
export const developAt = u => 3 * smooth(0.05, 0.85, u);

// ---------- 2.3 an objective summary: what stays and what is cut ----------
export const SORT = [
  { text: "Mr. Abara gives away seeds", keep: true, why: "一个关键事件" },
  { text: "the neighbors doubt he will be repaid", keep: true, why: "一个关键事件" },
  { text: "I think Mrs. Bell was rude", keep: false, why: 'an opinion' },
  { text: "a drought destroys his garden", keep: true, why: "一个关键事件" },
  { text: "his squash split in the sun", keep: false, why: 'a minor detail' },
  { text: "the neighbors return seeds to him", keep: true, why: "一个关键事件" },
  { text: "this is the best story ever", keep: false, why: 'an opinion' },
];
export const sortAt = u => Math.min(SORT.length - 1, Math.floor(smooth(0.04, 0.9, u) * SORT.length));
export const sortU = (u, i) => smooth(0.04 + 0.86 * i / SORT.length, 0.04 + 0.86 * (i + 0.8) / SORT.length, u) * (1 - smooth(0.93, 0.99, u));

// ---------- 2.4 point of view: who tells, and how much they can see ----------
export const POVS = [
  { name: "第一人称", key: 'first', who: "故事里的一个人物来讲述：“I”", sees: [0] },
  { name: "第三人称有限视角", key: 'limited', who: "叙述者在故事之外，却在一个人物的内心里", sees: [0] },
  { name: "第三人称全知视角", key: 'omni', who: "叙述者在故事之外，却在每个人物的内心里", sees: [0, 1, 2] },
];
export const CAST = ["Abara 先生", "Bell 太太", "一位邻居"];
export const povAt = u => Math.min(2, Math.floor(u * 3));
export const SAMPLES = {
  first: "“I set the jars out again. Mrs. Bell laughed, and I pretended not to hear.”",
  limited: "“Mr. Abara set the jars out again. He pretended not to hear Mrs. Bell laugh.”",
  omni: "“Mr. Abara pretended not to hear Mrs. Bell laugh. She was laughing, though she did not know it yet, at the man who would save her garden.”",
};

// ---------- 2.5 dramatic irony: the reader knows what a character does not ----------
export const IRONY = { secret: "邻居们整个冬天都在为他留着种子", thinks: "Abara 先生以为自己要么买种子，要么什么都别种" };
export const revealU = u => smooth(0.15, 0.4, u) * (1 - smooth(0.88, 0.98, u));
