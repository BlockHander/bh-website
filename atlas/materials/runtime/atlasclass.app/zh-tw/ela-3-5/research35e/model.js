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
export const QUESTION = "How can a hummingbird hover in one place?";
export const CYCLE = [
  ['ask', "寫下一個你想回答的問題"],
  ['find', "尋找資料來源:書、網站、專家"],
  ["做筆記", "寫下能回答這個問題的事實"],
  ['share', "用報告或演講回答這個問題"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["一本圖書館的書", "Hummingbirds (a book)"],
  ["一個博物館的網站", "a bird museum’s web page"],
  ["一位專家", "an interview with a park ranger"],
];
export const NOTES = [["wings move in a figure eight", "牠們怎麼飛"], ["can fly backward", "牠們怎麼飛"], ["drink nectar", "牠們吃什麼"], ["eat small insects", "牠們吃什麼"]];
export const CATS = ["牠們怎麼飛", "牠們吃什麼"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["Hummingbirds", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["否", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["做好準備,先讀過資料", "輪流說話;一次只有一個人說", "專心聽,並看著說話的人", "接續別人的想法:“I agree, and also…”", "提出問題:“What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "牠們怎麼飛", "牠們吃什麼", 'answer'];
export const TIPS = [["說得清楚", "大聲到讓最後一排也聽得見"], ["用穩定的速度說", "不要太快"], ["看著你的聽眾", "不要只看你的筆記"], ["使用視覺輔助", "海報、圖表、短片"], ["依照順序", "一次說一個想法"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "Hummingbirds need gardens"], ['evidence', "one bird drinks from hundreds of flowers a day"], ['reason', "Gardens help bees too"], ['evidence', "bees drink nectar from the same flowers"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
