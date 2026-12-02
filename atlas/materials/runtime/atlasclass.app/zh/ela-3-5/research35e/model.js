// Research and presenting model: the project the chapter follows, and the clock. Pure functions, no three.js.
// The project and every sentence are written for Atlas; its facts are checked (hummingbirds are the only birds that can
// fly backward; their wings beat in a figure-eight pattern; they feed on nectar and small insects).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 4.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 8.1 the research cycle ----------
export const QUESTION = "蜂鸟怎样能停在一个地方悬停不动？";
export const CYCLE = [
  ['ask', "写下一个你想回答的问题"],
  ['find', "找资料来源：书、网站、专家"],
  ["记笔记", "写下能回答这个问题的事实"],
  ['share', "用一篇报告或一次演讲来回答这个问题"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["一本图书馆的书", "Hummingbirds（一本书）"],
  ["一个博物馆的网站", "一家鸟类博物馆的网页"],
  ["一位专家", "对一位公园护林员的采访"],
];
export const NOTES = [["翅膀按八字形运动", "它们怎样飞"], ["能向后飞", "它们怎样飞"], ["喝花蜜", "它们吃什么"], ["吃小昆虫", "它们吃什么"]];
export const CATS = ["它们怎样飞", "它们吃什么"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["蜂鸟", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["否", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["事先做好准备，读过材料", "轮流发言；一次只有一个人说话", "认真听，并看着发言的人", "在别人想法的基础上继续说：“I agree, and also…”", "提问题：“What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "它们怎样飞", "它们吃什么", 'answer'];
export const TIPS = [["说得清楚", "让最后一排也听得见"], ["速度平稳", "不要太快"], ["看着你的听众", "不要只看笔记"], ["用一个图示", "一张海报、一幅示意图、一段短视频"], ["按顺序讲", "一次讲一个想法"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "蜂鸟需要花园"], ['evidence', "一只鸟一天要从数百朵花里喝花蜜"], ['reason', "花园对蜜蜂也有帮助"], ['evidence', "蜜蜂从同样的花里喝花蜜"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
