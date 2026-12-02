// Economics: every number the pages, figure, readouts and plates use. Pure functions of the clock. C3 indicators taught
// (not shown to students): D2.Eco.1.3-5 (benefits and costs of choices), D2.Eco.3.3-5 (natural, human and capital
// resources), D2.Eco.4.3-5 (specialization and trade), D2.Eco.5.3-5 (producers, goods and services), D2.Eco.6.3-5
// (money), D2.Eco.9.3-5 (banks and saving). The people, prices and amounts are made up for the lesson.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 16;
export const STILL = 7;
export const U = c => frac(c / RUN);

// ---------- cover and 7.1 a market: a bakery sells loaves (a good), a barber gives haircuts (a service) ----------
export const PRICE = 4;                                // dollars a loaf
export const BUYERS = 4;
export const sold = c => Math.min(BUYERS, Math.floor(BUYERS * smooth(0.05, 0.85, U(c)) + 1e-6));
export const step = c => frac(BUYERS * smooth(0.05, 0.85, U(c)));      // how far the current buyer is through buying
export const snip = c => Math.sin(TAU * 8 * U(c));

// ---------- 7.2 resources: from tree to table ----------
export const RESOURCES = [
  ["Recursos naturales", "cosas de la naturaleza", "los árboles"],
  ["Recursos humanos", "las personas y sus habilidades", "el carpintero"],
  ["Recursos de capital", "herramientas, máquinas y edificios hechos para fabricar otras cosas", "la sierra y el taller"],
];
export const resAt = c => Math.floor(U(c) * RESOURCES.length);
export const made = c => smooth(0.1, 0.8, U(c));       // the log's way from the forest to a finished table

// ---------- 7.3 scarcity: one choice, one thing given up ----------
export const MONEY = 10, BOOK = 10, KITE = 10;          // Maya has $10; each costs $10
export const chose = c => smooth(0.2, 0.6, U(c)) * (1 - smooth(0.9, 0.99, U(c)));

// ---------- 7.4 specialization and trade: what Ana and Ben make in one hour ----------
export const ANA = { bracelets: 6, cards: 2 }, BEN = { bracelets: 2, cards: 6 };
// half an hour on each thing
export const HALF = { bracelets: (ANA.bracelets + BEN.bracelets) / 2, cards: (ANA.cards + BEN.cards) / 2 };
// a whole hour on what each does best
export const SPEC = { bracelets: ANA.bracelets, cards: BEN.cards };
export const TRADE = 3;                                 // Ana gives 3 bracelets for 3 of Ben's cards
export const making = c => smooth(0.05, 0.55, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const swap = c => smooth(0.6, 0.8, U(c)) * (1 - smooth(0.92, 0.99, U(c)));

// ---------- 7.5 money and saving: $3 a week for 6 weeks ----------
export const WEEKLY = 3, WEEKS = 6, SAVED = WEEKLY * WEEKS;
export const week = c => Math.min(WEEKS, Math.floor((WEEKS + 1) * smooth(0.05, 0.85, U(c)) + 1e-6)) * (U(c) < 0.93 ? 1 : 0);
