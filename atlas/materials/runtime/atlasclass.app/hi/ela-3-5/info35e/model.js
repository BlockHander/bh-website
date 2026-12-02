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
  ['heading', "बताता है कि कोई खंड किस बारे में है"],
  ['photo', "दिखाता है कि शब्द क्या वर्णन करते हैं"],
  ['caption', "फ़ोटो को समझाता है"],
  ["मोटे अक्षरों वाला शब्द", "एक मुख्य शब्द, जिसका अर्थ शब्दावली में दिया है"],
  ['sidebar', "एक डिब्बे में अतिरिक्त तथ्य"],
];
export const MORE_FEATURES = [["विषय-सूची", "हर हिस्सा कहाँ से शुरू होता है"], ['glossary', "मुख्य शब्दों के अर्थ"], ['index', "विषयों और उनके पृष्ठों की A से Z तक की सूची"], ['diagram', "नामों सहित एक चित्र"]];
export const feat2 = c => Math.min(FEATURES.length - 1, Math.floor(U(c) * FEATURES.length));

// ---------- 4.3 text structure ----------
export const STRUCT = [
  ['description', "किसी एक विषय के बारे में तथ्य", "for example, such as, also"],
  ['sequence', "क्रम से चरण या घटनाएँ", "first, next, then, finally"],
  ["तुलना और अंतर", "चीज़ें कैसे समान और अलग हैं", "both, but, however, unlike"],
  ["कारण और प्रभाव", "कुछ क्यों होता है और उसके बाद क्या होता है", "because, so, as a result"],
  ["समस्या और समाधान", "एक समस्या और उसका हल कैसे होता है", "problem, solved, one answer is"],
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
export const ACCOUNTS = { first: "एक लड़की जो उस दिन पुल पार करके गई", second: "एक रिपोर्टर जो बाद में रिकॉर्ड देखकर लिख रहा है" };
export const look6 = c => smooth(0.1, 0.4, U(c)) * (1 - smooth(0.88, 0.97, U(c)));
