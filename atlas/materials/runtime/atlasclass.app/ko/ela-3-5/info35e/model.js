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
  ['heading', "한 부분이 무엇에 대한 것인지 알려 줌"],
  ['photo', "글이 설명하는 것을 보여 줌"],
  ['caption', "사진을 설명함"],
  ["굵은 글씨(bold word)", "용어 풀이(glossary)에 뜻이 나오는 핵심 낱말"],
  ['sidebar', "상자 안의 덧붙이는 사실"],
];
export const MORE_FEATURES = [["목차(table of contents)", "각 부분이 어디서 시작하는지 알려 줌"], ['glossary', "핵심 낱말의 뜻"], ['index', "주제와 그 쪽수를 A부터 Z까지 늘어놓은 목록"], ['diagram', "이름표가 붙은 그림"]];
export const feat2 = c => Math.min(FEATURES.length - 1, Math.floor(U(c) * FEATURES.length));

// ---------- 4.3 text structure ----------
export const STRUCT = [
  ['description', "한 가지 주제에 대한 사실", "for example, such as, also"],
  ['sequence', "순서대로 나오는 단계나 사건", "first, next, then, finally"],
  ["비교와 대조(compare and contrast)", "무엇이 같고 무엇이 다른지", "both, but, however, unlike"],
  ["인과 관계", "어떤 일이 왜 일어나고 그다음에 무슨 일이 이어지는지", "because, so, as a result"],
  ["문제와 해결(problem and solution)", "문제와 그것이 해결되는 방법", "problem, solved, one answer is"],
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
export const ACCOUNTS = { first: "그날 다리를 건넌 소녀", second: "나중에 기록을 보고 글을 쓰는 기자" };
export const look6 = c => smooth(0.1, 0.4, U(c)) * (1 - smooth(0.88, 0.97, U(c)));
