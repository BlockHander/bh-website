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
  ['beginning', "चींटी काम करती है; टिड्डा गाता है", 1],
  ['problem', "टिड्डा बचत करने पर हँसता है", 1.8],
  ["घटनाओं का उठान", "दिन छोटे और ठंडे होने लगते हैं", 2.6],
  ['climax', "सर्दी: टिड्डे के लिए खाना नहीं", 3.6],
  ["घटनाओं का ढलान", "वह चींटी के दरवाज़े पर दस्तक देता है", 2.2],
  ['resolution', "चींटी बाँटती है, और सलाह देती है", 1.3],
];
export const CLIMAX = 3;
export const walk2 = c => clamp(U(c) / 0.9, 0, 1) * (PLOT.length - 1);   // where the reader is, in blocks

// ---------- 2.1 character: evidence builds a trait ----------
export const TRAIT = {
  who: "Ant", trait: 'hardworking',
  evidence: [['does', "पूरी गर्मी अनाज ढोती रही"], ['does', "काम करती रही"], ['says', "“sing a little less and save a little more”"]],
};
export const OTHER = { who: "टिड्डा", trait: 'carefree', evidence: ["गरम घास में लेटकर गाता रहा", "“Why work so hard?”"] };
export const flyK = (c, i) => smooth(0.08 + 0.18 * i, 0.24 + 0.18 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 2.3 theme and summary ----------
export const THEME = "कठिन समय के लिए तैयारी करना समझदारी है।";
export const TOPIC = "सर्दी के लिए खाना बचाना";
export const DETAILS = ["चींटी पूरी गर्मी बचत करती है", "टिड्डा सिर्फ़ गाता है", "सर्दी उसे भूखा छोड़ देती है"];
export const SUMMARY = "All summer, Ant stores grain while Grasshopper sings and laughs at her. When winter comes, Grasshopper has no food and must ask Ant for help. Ant shares, and tells him to save next time.";
export const rise3 = c => smooth(0.05, 0.45, U(c)) * (1 - smooth(0.88, 0.97, U(c)));

// ---------- 2.4 point of view ----------
export const FIRST = "All summer I lay in the warm grass and sang. Why should I work? There was food everywhere!";
export const THIRD = FABLE[1];
export const pov4 = c => smooth(0.4, 0.55, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // 0: narrator outside; 1: inside, as Grasshopper

// ---------- 2.5 inference ----------
export const INFER = {
  text: "Jamal stared at the empty bowl by the door. Then he grabbed the leash and ran outside. “Biscuit! Biscuit!” he called.",
  clues: ["एक खाली कटोरा", "वह पट्टा उठा लेता है", "वह “Biscuit!” पुकारता है"],
  know: "लोग खोए हुए पालतू जानवर को पुकारते हैं",
  then: "जमाल का कुत्ता बिस्किट गुम हो गया है।",
};
export const step5 = c => U(c) > 0.92 ? 0 : Math.min(4, Math.floor(U(c) / 0.17));

// ---------- 2.6 comparing two stories ----------
export const SNOW = [
  "Every night, Ava checked the weather. When it said a big storm was coming, she packed a flashlight and filled jugs with water.",
  "“It won’t even snow,” said her brother Max.",
  "That night the snow fell, the wind howled, and the lights went out. The family ate by the beam of Ava’s flashlight.",
];
export const VENN = {
  a: ['animals', "एक खेत", "एक नीतिकथा"],
  b: ["एक परिवार", "एक घर", 'realistic'],
  both: ["कठिन समय के लिए तैयारी करो", "एक पात्र योजना बनाता है", "दूसरा नहीं बनाता"],
};
export const venn6 = c => smooth(0.08, 0.5, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
