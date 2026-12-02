// Opinion writing model: the sample essay the chapter builds, and the clock. Pure functions, no three.js.
// The essay and every sentence are written for Atlas; the school in it is made up (its numbers are hypothetical).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 7.8;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- the essay ----------
export const OPINION = "Our school should start a recycling club.";
export const REASONS = [
  { reason: "It would cut our trash", fact: "the cafeteria fills six bags a day, and many items could be recycled" },
  { reason: "Students would learn to care for the Earth", fact: "members could teach each class how to sort cans, paper and plastic" },
  { reason: "It could raise money", fact: "some recycling centers pay for aluminum cans" },
];
export const build2 = c => smooth(0.05, 0.6, U(c)) * (1 - smooth(0.9, 0.98, U(c)));   // facts, then reasons, then the opinion

// ---------- 5.1 fact or opinion ----------
export const SORT = [
  ["The cafeteria serves lunch at noon.", 'fact'],
  ["Pizza day is the best day of the week.", 'opinion'],
  ["Our school has 420 students.", 'fact'],
  ["Recess should be longer.", 'opinion'],
  ["Cans can be recycled.", 'fact'],
  ["Recycling is boring.", 'opinion'],
];
export const OPINION_WORDS = ['should', 'best', 'worst', "I think", "I believe", 'boring', 'beautiful'];
export const drop1 = (c, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 5.3 the parts of an opinion essay, stacked in order ----------
export const PARTS = [
  ['introduction', "prenda o leitor e depois diga sua opinião"],
  ["motivo 1", REASONS[0].reason],
  ["motivo 2", REASONS[1].reason],
  ["motivo 3", REASONS[2].reason],
  ['conclusion', "repita sua opinião e resuma"],
];
export const HOOK = "Six bags of trash leave our cafeteria every day.";
export const CONCLUSION = "A recycling club would shrink our trash, teach us to care for the Earth, and even earn money. Let’s start one this year.";
export const stack3 = (c, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 5.4 linking words ----------
export const LINKS = [
  ['because', "dá um motivo", 3],
  ["por exemplo", "dá um exemplo", 3],
  ['also', "acrescenta outro motivo", 3],
  ["in addition", "acrescenta outro motivo", 4],
  ['therefore', "mostra um resultado", 4],
  ['consequently', "mostra um resultado", 5],
  ['specifically', "aproxima de um detalhe", 5],
];
export const LINKED = ["Our school should start a recycling club", 'because', "it would cut our trash.", "For example,", "the cafeteria fills six bags a day."];
export const link4 = c => smooth(0.2, 0.45, U(c)) * (1 - smooth(0.86, 0.96, U(c)));

// ---------- 5.5 revising and editing ----------
export const DRAFT = ["Our school should start a recycling club.", "Recycling is good.", "We throw away a lot of stuff.", "A club would be fun."];
export const REVISED = ["Our school should start a recycling club.", "Recycling keeps cans and paper out of landfills.", "Our cafeteria fills six bags of trash every day.", "A club would let students lead the change."];
export const CUPS = [['C', 'capitals'], ['U', "uso: palavras usadas corretamente"], ['P', 'punctuation'], ['S', 'spelling']];
export const swap5 = (c, i) => smooth(0.12 + 0.22 * (i - 1), 0.26 + 0.22 * (i - 1), U(c)) * (1 - smooth(0.9, 0.98, U(c)));
