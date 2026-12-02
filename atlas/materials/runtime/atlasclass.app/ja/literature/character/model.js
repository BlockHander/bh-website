// Character: every number and every quoted word the pages, the figure and the readout share. Quotations are the texts'
// own words (sources in pages.js); the heights on the figures' graph paper (how generous Scrooge is, how bright the
// quest in “Araby” looks) are readings drawn for the figure, not measurements, and the pages say so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { reveal: 18, cones: 20, speaker: 20, pedestal: 20, oyster: 15, motive: 16, arc: 18, shell: 24, epiphany: 18, opponents: 20, foil: 16, torn: 18, ring: 24, claim: 18 };
export const STILL = { reveal: 15, cones: 13, speaker: 11.5, pedestal: 12.4, oyster: 12, motive: 12.6, arc: 15, shell: 15, epiphany: 17, opponents: 7.5, foil: 12, torn: 7.6, ring: 8.8, claim: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns (one viewer, one remark, one kind of opponent at a time): { k, u } within the turn
export const turn = (s, key, n) => { const u = U(s, key) * n, k = Math.min(Math.floor(u), n - 1); return { k, u: u - k }; };

// ---------- the exam (CED, effective Fall 2024) ----------
export const EXAM = { mcq: 55, mcqMin: 60, mcqWeight: 45, frq: 3, frqMin: 120, frqWeight: 55, charLo: 16, charHi: 20, points: 6 };
export const RUBRIC = [
  { row: "論旨(Thesis)", pts: 1, what: "擁護できる解釈" },
  { row: "根拠と考察", pts: 4, what: "選んだ細部と、その説明" },
  { row: "洗練(Sophistication)", pts: 1, what: "複雑さ、緊張、より広い文脈" },
];

// lines of a passage as a page sets them: words wrapped at w characters (the leaf's bars are these lines' lengths)
export function wrap(text, w = 54) {
  const out = []; let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > w) { out.push(line); line = word; } else line = line ? line + ' ' + word : word;
  }
  if (line) out.push(line);
  return out;
}

// ---------- 1.A how a text reveals a character: A Christmas Carol, Stave One ----------
export const CAROL = {
  description: "Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.",
  dialogue: "“Bah!” said Scrooge, “Humbug!”",
  behavior: "Scrooge had a very small fire, but the clerk’s fire was so very much smaller that it looked like one coal. But he couldn’t replenish it, for Scrooge kept the coal-box in his own room.",
};
// the passage on the leaf, kind by kind, with a blank line between them
export const CAROL_LINES = [];
for (const kind of ['description', 'dialogue', 'behavior']) {
  if (CAROL_LINES.length) CAROL_LINES.push({ kind: null, text: '' });
  for (const t of wrap(CAROL[kind], 46)) CAROL_LINES.push({ kind, text: t });
}
// what each kind of evidence lets a reader say about him: the words, the trait, and the line they come from
export const EVIDENCE = [
  { kind: 'description', words: "squeezing, wrenching, grasping", trait: 'greedy', who: "語り手" },
  { kind: 'description', words: "solitary as an oyster", trait: "他者から切り離されている", who: "語り手" },
  { kind: 'dialogue', words: "“Bah! … Humbug!”", trait: 'scornful', who: "Scrooge 自身" },
  { kind: 'behavior', words: "kept the coal-box in his own room", trait: "目下の人に対して意地が悪い", who: "彼の行動" },
];
const KEYWORD = ['squeezing', 'solitary', "Humbug", 'coal-box'];
EVIDENCE.forEach((e, i) => { e.line = CAROL_LINES.findIndex(l => l.text.includes(KEYWORD[i])); });
export const KINDS = ['description', 'dialogue', 'behavior'];
// the scene: tokens leave their lines in turn and build the pawn; then its own point of view opens
export const revealU = u => ({ fly: EVIDENCE.map((_, i) => smooth(0.06 + i * 0.17, 0.2 + i * 0.17, u)), view: smooth(0.76, 0.86, u), out: smooth(0.93, 1, u) });

// ---------- 1.A perspective: Pride and Prejudice, Chapter 3 ----------
export const VIEWS = [
  { key: 'room', who: "広間の人々", before: "“a fine figure of a man”", after: "“the proudest, most disagreeable man in the world”", shaped: "身分と “ten thousand a year”、そのあとに態度" },
  { key: 'mrsb', who: "Mrs. Bennet", after: "“particular resentment”", shaped: "自分の娘への彼の無礼" },
  { key: 'eliz', who: "エリザヴェータ", after: "“no very cordial feelings”", shaped: "耳にしたこと" },
  { key: 'darcy', who: "Darcy", after: '“tolerable”', shaped: "彼の誇り、機嫌、身分" },
];

// ---------- 1.A a speaker reveals himself: “My Last Duchess” ----------
export const SAYS = [
  { said: "“too soon made glad”", shows: 'jealous' },
  { said: "“her looks went everywhere”", shows: 'possessive' },
  { said: "“a nine-hundred-years-old name”", shows: "身分を誇っている" },
  { said: "“I gave commands”", shows: 'ruthless' },
];

// ---------- 1.A expectations: “Richard Cory” ----------
export const CORY = [
  { words: "“a gentleman from sole to crown”", stanza: 1 },
  { words: "“he glittered when he walked”", stanza: 2 },
  { words: "“richer than a king”", stanza: 3 },
  { words: "“everything / To make us wish that we were in his place”", stanza: 3 },
];
export const coryU = u => ({ build: CORY.map((_, i) => smooth(0.05 + i * 0.13, 0.15 + i * 0.13, u)), fall: smooth(0.66, 0.78, u), out: smooth(0.93, 1, u) });

// ---------- 1.A comparisons: Scrooge as flint and as an oyster ----------
export const COMPARE = [
  { from: 'flint', words: "“Hard and sharp as flint”", traits: ['hard', 'sharp', "寛大な火はない"] },
  { from: 'oyster', words: "“solitary as an oyster”", traits: ['secret', 'self-contained', 'solitary'] },
];

// ---------- 1.A motive in inaction: Hamlet, Act 3, Scene 3 ----------
export const motiveU = u => ({ raise: smooth(0.08, 0.26, u), lower: smooth(0.5, 0.64, u), walk: smooth(0.66, 0.86, u), out: smooth(0.92, 1, u) });
export const motiveStep = u => u < 0.28 ? "“Now might I do it pat, now he is praying”" : u < 0.5 ? "“And so he goes to heaven”" : u < 0.66 ? "“Up, sword”" : u < 0.92 ? "彼は立ち去る:不作為" : '';

// ---------- 1.B dynamic and static: generosity stave by stave (a reading, drawn for the figure) ----------
export const STAVES = 5;
export const SCROOGE_ARC = [0.08, 0.2, 0.42, 0.62, 0.95];     // at the end of each stave
export const FRED_ARC = [0.88, 0.88, 0.88, 0.88, 0.88];        // the nephew: cheerful from first to last
export const arcAt = (arc, x) => { const i = Math.min(Math.max(Math.floor(x - 1), 0), STAVES - 2), t = Math.min(Math.max(x - 1 - i, 0), 1); return arc[i] + (arc[i + 1] - arc[i]) * smooth(0, 1, t); };
export const arcX = u => 1 + (STAVES - 1) * smooth(0.04, 0.8, u);

// ---------- 1.B change from circumstance: “The Story of an Hour” ----------
export const HOUR = [
  { at: 0.04, step: "知らせ:夫の死", outer: 'widow' },
  { at: 0.16, step: "“She wept at once”", outer: 'widow' },
  { at: 0.3, step: "開いた窓から見える “new spring life”", outer: 'widow' },
  { at: 0.5, step: "“free, free, free!”", outer: 'widow' },
  { at: 0.7, step: "Brently Mallard が扉を開ける", outer: 'wife' },
  { at: 0.82, step: "“the joy that kills”", outer: '' },
];
export const hourStep = u => HOUR.filter(h => u >= h.at).pop() ?? HOUR[0];
export const hourU = u => ({ news: smooth(0.04, 0.14, u), weep: smooth(0.16, 0.26, u) * (1 - smooth(0.3, 0.4, u)), inflow: smooth(0.3, 0.5, u), free: smooth(0.5, 0.6, u), back: smooth(0.7, 0.78, u), die: smooth(0.82, 0.9, u), out: smooth(0.94, 1, u) });

// ---------- 1.B epiphany: “Araby” (how bright the quest looks to him, a reading drawn for the figure) ----------
export const ARABY = [
  { t: 0, y: 0.3, words: "North Richmond Street" },
  { t: 0.3, y: 0.62, words: "“a summons to all my foolish blood”" },
  { t: 0.55, y: 0.86, words: "“my chalice”" },
  { t: 0.82, y: 0.9, words: "バザー" },
];
export const EPIPHANY_T = 0.9;
export const arabyY = t => {
  if (t >= EPIPHANY_T) return 0.08 + 0.82 * (1 - smooth(EPIPHANY_T, EPIPHANY_T + 0.012, t));
  const i = Math.max(ARABY.findIndex((p, j) => j === ARABY.length - 1 || ARABY[j + 1].t > t), 0), a = ARABY[i], b = ARABY[i + 1];
  return b ? a.y + (b.y - a.y) * smooth(a.t, b.t, t) : a.y;
};
export const arabyT = u => smooth(0.03, 0.82, u);

// ---------- 1.C protagonist and antagonist: “A White Heron” ----------
export const OPPOSE = [
  { key: 'other', name: "別の登場人物", ex: "狩人:“I would give ten dollars”" },
  { key: 'group', name: "社会や集団", ex: "“the great world”" },
  { key: 'nature', name: 'nature', ex: "嵐、海、寒さ" },
  { key: 'self', name: "自分自身", ex: "“she must keep silence!”" },
];
export const VALUES = { hunter: "10ドル", sylvia: "サギの命" };

// ---------- 1.C foils: Hamlet and Laertes ----------
export const SHARED = ["父は殺された", "復讐を誓った息子"];
export const FOILS = {
  laertes: { words: "“To cut his throat i’ th’ church”", trait: "すぐに行動する" },
  hamlet: { words: "“Up, sword”", trait: "考えて、待つ" },
};
export const foilU = u => ({ shared: smooth(0.05, 0.3, u), split: smooth(0.4, 0.62, u), out: smooth(0.92, 1, u) });

// ---------- 1.E thoughts against actions: “Eveline” ----------
export const THOUGHTS = ['“Escape!”', "“Frank would save her”", "“a right to happiness”"];
export const tornU = u => ({ think: smooth(0.04, 0.4, u), lean: smooth(0.2, 0.42, u), come: smooth(0.46, 0.52, u), grip: smooth(0.52, 0.6, u), sail: smooth(0.64, 0.88, u), out: smooth(0.93, 1, u) });

// ---------- 1.D and 1.E a character and a group, and the ending: “Miss Brill” ----------
export const RING_N = 14;
export const RING = [
  { at: 0, step: "Jardins Publiques の日曜日" },
  { at: 0.12, step: "“They were all on the stage”" },
  { at: 0.3, step: "“Why does she come here at all—who wants her?”" },
  { at: 0.46, step: "彼女は仲間から離れる" },
  { at: 0.62, step: "“her room like a cupboard”" },
  { at: 0.8, step: "“she thought she heard something crying”" },
];
export const ringStep = u => RING.filter(r => u >= r.at).pop();
export const ringU = u => ({ join: smooth(0.02, 0.12, u), sing: smooth(0.12, 0.28, u) * (1 - smooth(0.3, 0.36, u)), couple: smooth(0.24, 0.32, u), words: smooth(0.32, 0.42, u), leave: smooth(0.46, 0.6, u), home: smooth(0.6, 0.74, u), lid: smooth(0.8, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- 1.E from character to claim: evidence → commentary → thesis ----------
export const BRILL_END = "But to-day she passed the baker’s by, climbed the stairs, went into the little dark room—her room like a cupboard—and sat down on the red eiderdown. She sat there for a long time. The box that the fur came out of was on the bed. She unclasped the necklet quickly; quickly, without looking, laid it inside. But when she put the lid on she thought she heard something crying.";
export const BRILL_LINES = wrap(BRILL_END, 46);
export const CLAIM_EV = ["passed the baker’s by", "like a cupboard", "without looking", "something crying"];
export const CLAIM_MARKS = ['baker', 'cupboard', 'looking', 'crying'].map(w => BRILL_LINES.findIndex(l => l.includes(w)));
export const claimU = u => ({ ev: [0, 1, 2, 3].map(i => smooth(0.06 + i * 0.12, 0.18 + i * 0.12, u)), thesis: smooth(0.6, 0.72, u), cap: smooth(0.74, 0.84, u), out: smooth(0.93, 1, u) });
