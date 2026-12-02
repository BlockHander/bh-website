// The Constitution (US History and Civics, chapter 4): every date and number the pages quote and the figure draws.
// Pure functions of the clock; every loop closes on its run. Quotations and the first House are from the National
// Archives transcript of the Constitution.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// the thirteen states in the Constitution's own order (Article I, Section 2), with the House seats it gave each until
// the first census: 65 in all
export const STATES = [['NH', "New Hampshire", 3], ['MA', "Massachusetts", 8], ['RI', "Rhode Island", 1], ['CT', "Connecticut", 5], ['NY', "Nova York", 6],
  ['NJ', "Nova Jersey", 4], ['PA', "Pensilvânia", 8], ['DE', "Delaware", 1], ['MD', "Maryland", 6], ['VA', "Virgínia", 10], ['NC', "Carolina do Norte", 5],
  ['SC', "Carolina do Sul", 5], ['GA', "Geórgia", 3]];
export const HOUSE = STATES.reduce((a, s) => a + s[2], 0);          // 65
export const SENATE = 2 * STATES.length;                            // 26

// ---------- the Articles of Confederation (in force March 1, 1781): one vote a state; 9 to pass a major law, 13 to amend ----------
export const ART = { inForce: "1º de março de 1781", states: 13, pass: 9, amend: 13, shays: '1786–1787', nwo: 1787 };
export const VOTE = { run: 20 };
export const voteU = c => frac(c / VOTE.run);
// first half of the run: a law (11 states vote yes, it passes); second half: an amendment (12 yes, Rhode Island no: it fails)
export const LAW_YES = 11, AMEND_YES = 12;
export const vote = c => {
  const u = voteU(c), half = u >= 0.5, w = half ? (u - 0.5) * 2 : u * 2, need = half ? ART.amend : ART.pass, yesN = half ? AMEND_YES : LAW_YES;
  const k = Math.min(ART.states, Math.floor(smooth(0.05, 0.75, w) * ART.states + 1e-6));   // states that have voted
  const yes = Math.min(k, yesN), done = k === ART.states;
  return { half, need, k, yes, done, passed: done && yes >= need, w };
};
// the state that votes no in the amendment (Rhode Island refused the impost amendment of 1781)
export const NO_STATE = 'RI';

// ---------- the Convention, Philadelphia, May 25 – September 17, 1787: three plans for Congress ----------
export const CONV = { opened: "25 de maio de 1787", signed: "17 de setembro de 1787", delegates: 55, signers: 39 };
export const PLANS = [[0, "Plano da Virgínia: as duas casas por população"], [1 / 3, "Plano de Nova Jersey: uma casa, um voto por estado"], [2 / 3, "Grande Compromisso: Câmara por população, Senado igual"]];
export const PLAN = { run: 24 };
export const planU = c => frac(c / PLAN.run);
export const planOf = c => Math.min(2, Math.floor(planU(c) * 3));
// how far the scene has moved into plan p (crossfades at each third's start)
export const planMix = c => { const u = planU(c) * 3, p = Math.floor(u) % 3, t = smooth(0, 0.18, u - Math.floor(u)); return { p, prev: (p + 2) % 3, t }; };

// ---------- three-fifths (Article I, Section 2) and the slave trade (Article I, Section 9) ----------
export const FIFTHS = { counted: 3, of: 5, tradeUntil: 1808 };

// ---------- the branches and their checks: [from, to, the check] (L legislative, E executive, J judicial) ----------
export const CHECKS = [
  ['E', 'L', "o presidente pode vetar um projeto de lei"],
  ['L', 'E', "o Congresso pode derrubar um veto com dois terços dos votos de cada casa"],
  ['E', 'J', "o presidente indica os juízes federais"],
  ['L', 'J', "o Senado confirma ou rejeita os juízes"],
  ['J', 'L', "os tribunais podem declarar uma lei inconstitucional"],
  ['J', 'E', "os tribunais podem declarar inconstitucional um ato do presidente"],
  ['L', 'E', "o Congresso pode abrir um processo de impeachment e afastar o presidente"],
];
export const CHECK = { run: 28 };
export const checkU = c => frac(c / CHECK.run);
export const checkAt = c => Math.min(CHECKS.length - 1, Math.floor(checkU(c) * CHECKS.length));
export const checkW = c => frac(checkU(c) * CHECKS.length);          // 0 → 1 within the current check
export const OVERRIDE = { house: 435, senate: 100, frac: 2 / 3 };
export const need = n => Math.ceil(n * OVERRIDE.frac);              // 290 and 67

// ---------- federalism: examples of each kind of power ----------
export const POWERS = {
  national: ["imprimir dinheiro", "declarar guerra", "firmar tratados", "administrar o correio", "regular o comércio entre os estados"],
  shared: ["cobrar impostos", "tomar dinheiro emprestado", "fazer e aplicar leis", "criar tribunais"],
  state: ["realizar eleições", "criar escolas", "criar governos locais", "emitir licenças", "regular o comércio dentro do estado"],
};

// ---------- ratification: [postal code, date, year as a number] (nine needed: Article VII) ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const RATIFY = [['DE', "7 de dezembro de 1787", yr(1787, 12, 7)], ['PA', "12 de dezembro de 1787", yr(1787, 12, 12)], ['NJ', "18 de dezembro de 1787", yr(1787, 12, 18)],
  ['GA', "2 de janeiro de 1788", yr(1788, 1, 2)], ['CT', "9 de janeiro de 1788", yr(1788, 1, 9)], ['MA', "6 de fevereiro de 1788", yr(1788, 2, 6)],
  ['MD', "28 de abril de 1788", yr(1788, 4, 28)], ['SC', "23 de maio de 1788", yr(1788, 5, 23)], ['NH', "21 de junho de 1788", yr(1788, 6, 21)],
  ['VA', "25 de junho de 1788", yr(1788, 6, 25)], ['NY', "26 de julho de 1788", yr(1788, 7, 26)], ['NC', "21 de novembro de 1789", yr(1789, 11, 21)],
  ['RI', "29 de maio de 1790", yr(1790, 5, 29)]];
export const NEEDED = 9, FEDERALIST = 85;
export const RAT = { y0: 1787.85, y1: 1790.5, run: 22, a: 0.05, b: 0.82 };
export const ratU = c => frac(c / RAT.run);
export const ratYear = c => RAT.y0 + (RAT.y1 - RAT.y0) * smooth(RAT.a, RAT.b, ratU(c));
export const ratFade = c => 1 - smooth(0.94, 1, ratU(c));
export const ratifiedBy = y => RATIFY.filter(r => r[2] <= y).length;
export const monthOf = y => `${["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const stepOfPlan = c => stepOf(PLANS, planU(c));
