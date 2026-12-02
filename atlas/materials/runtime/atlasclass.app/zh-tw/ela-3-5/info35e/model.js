// Reading informational text model: the articles the chapter reads, and the clock. Pure functions, no three.js.
// Every passage is written for Atlas. The science in them is checked: honeybee workers do the jobs named (nursing
// young, guarding, foraging), and rain forms as the water cycle says (evaporation, condensation, precipitation).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 7.8;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 4.1 main idea and key details ----------
export const BEES = [
  "A honeybee hive is like a busy town where everyone has a job.",
  "Some worker bees are nurses. They feed the young bees in the hive.",
  "Other workers guard the entrance and chase away robbers.",
  "The oldest workers fly out to collect nectar and pollen from flowers.",
  "A bee can visit hundreds of flowers on a single trip.",
  "By working together, the bees keep the whole hive alive.",
];
export const MAIN = "Honeybees work together, each doing a job, to keep the hive alive.";
export const KEY = ["nurses feed the young", "guards protect the hive", "foragers collect food"];
export const EXTRA = "hundreds of flowers on one trip";
export const legs1 = c => smooth(0.05, 0.45, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 4.2 text features ----------
export const FEATURES = [
  ['heading', "說明一個段落在談什麼"],
  ['photo', "顯示文字所描述的東西"],
  ['caption', "解釋這張照片"],
  ["粗體字", "一個關鍵字,在詞彙表裡有解釋"],
  ['sidebar', "放在方框裡的額外事實"],
];
export const MORE_FEATURES = [["目錄", "每個部分從哪裡開始"], ['glossary', "關鍵字的意思"], ['index', "依 A 到 Z 排列的主題和頁碼清單"], ['diagram', "附有標示的圖畫"]];
export const feat2 = c => Math.min(FEATURES.length - 1, Math.floor(U(c) * FEATURES.length));

// ---------- 4.3 text structure ----------
export const STRUCT = [
  ['description', "關於同一個主題的事實", "for example, such as, also"],
  ['sequence', "依順序排列的步驟或事件", "first, next, then, finally"],
  ["比較與對照", "事物哪裡相同、哪裡不同", "both, but, however, unlike"],
  ["因果關係", "為什麼會發生某件事,以及接著發生什麼", "because, so, as a result"],
  ["問題與解決方法", "一個問題,以及它是怎麼解決的", "problem, solved, one answer is"],
];
export const struct3 = c => Math.min(STRUCT.length - 1, Math.floor(U(c) * STRUCT.length));

// ---------- 4.4 cause and effect: a chain, each effect the cause of the next ----------
export const CHAIN = ["the sun heats a lake", "water evaporates into vapor", "the vapor rises and cools", "it condenses into clouds", "drops grow heavy and fall as rain"];
export const fall4 = (c, i) => smooth(0.08 + 0.12 * i, 0.16 + 0.12 * i, U(c)) * (1 - smooth(0.88, 0.97, U(c)));

// ---------- 4.5 reasons and evidence ----------
export const POINT = "Every school should have a garden.";
export const REASONS = [
  { reason: "Students learn science", evidence: "they measure plants and track the weather" },
  { reason: "Students eat more vegetables", evidence: "kids are more likely to taste food they grew" },
  { reason: "Gardens are fun", evidence: null },
];
export const lean5 = c => 0.35 * Math.sin(2 * Math.PI * U(c)) ** 2;   // the unsupported pillar rocks, twice a run

// ---------- 4.6 firsthand and secondhand accounts ----------
export const FIRST = "I held my dad’s hand as we walked across. The bridge shook a little when the trucks passed, and the wind off the river was so cold my ears hurt. Everyone was cheering.";
export const SECOND = "The Riverside Bridge opened on May 3. City records show it cost four million dollars to build. More than two thousand people came to walk across it on the first day.";
export const ACCOUNTS = { first: "一個那天走過橋的女孩", second: "一位事後根據紀錄寫報導的記者" };
export const look6 = c => smooth(0.1, 0.4, U(c)) * (1 - smooth(0.88, 0.97, U(c)));
