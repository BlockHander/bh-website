// The Constitution (US History and Civics, chapter 4): every date and number the pages quote and the figure draws.
// Pure functions of the clock; every loop closes on its run. Quotations and the first House are from the National
// Archives transcript of the Constitution.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// the thirteen states in the Constitution's own order (Article I, Section 2), with the House seats it gave each until
// the first census: 65 in all
export const STATES = [['NH', "新罕布夏", 3], ['MA', "麻薩諸塞", 8], ['RI', "羅德島", 1], ['CT', "康乃狄克", 5], ['NY', "紐約", 6],
  ['NJ', "紐澤西", 4], ['PA', "賓夕法尼亞", 8], ['DE', "德拉瓦", 1], ['MD', "馬里蘭", 6], ['VA', "維吉尼亞", 10], ['NC', "北卡羅來納", 5],
  ['SC', "南卡羅來納", 5], ['GA', "喬治亞", 3]];
export const HOUSE = STATES.reduce((a, s) => a + s[2], 0);          // 65
export const SENATE = 2 * STATES.length;                            // 26

// ---------- the Articles of Confederation (in force March 1, 1781): one vote a state; 9 to pass a major law, 13 to amend ----------
export const ART = { inForce: "1781 年 3 月 1 日", states: 13, pass: 9, amend: 13, shays: '1786–1787', nwo: 1787 };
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
export const CONV = { opened: "1787 年 5 月 25 日", signed: "1787 年 9 月 17 日", delegates: 55, signers: 39 };
export const PLANS = [[0, "維吉尼亞方案:兩院都依人口"], [1 / 3, "紐澤西方案:一院,每州一票"], [2 / 3, "大妥協:眾議院依人口,參議院平等"]];
export const PLAN = { run: 24 };
export const planU = c => frac(c / PLAN.run);
export const planOf = c => Math.min(2, Math.floor(planU(c) * 3));
// how far the scene has moved into plan p (crossfades at each third's start)
export const planMix = c => { const u = planU(c) * 3, p = Math.floor(u) % 3, t = smooth(0, 0.18, u - Math.floor(u)); return { p, prev: (p + 2) % 3, t }; };

// ---------- three-fifths (Article I, Section 2) and the slave trade (Article I, Section 9) ----------
export const FIFTHS = { counted: 3, of: 5, tradeUntil: 1808 };

// ---------- the branches and their checks: [from, to, the check] (L legislative, E executive, J judicial) ----------
export const CHECKS = [
  ['E', 'L', "總統可以否決法案"],
  ['L', 'E', "國會可以用兩院各三分之二的票數推翻否決"],
  ['E', 'J', "總統提名聯邦法官"],
  ['L', 'J', "參議院同意或否決法官人選"],
  ['J', 'L', "法院可以裁定一項法律違憲"],
  ['J', 'E', "法院可以裁定總統的行動違憲"],
  ['L', 'E', "國會可以彈劾並罷免總統"],
];
export const CHECK = { run: 28 };
export const checkU = c => frac(c / CHECK.run);
export const checkAt = c => Math.min(CHECKS.length - 1, Math.floor(checkU(c) * CHECKS.length));
export const checkW = c => frac(checkU(c) * CHECKS.length);          // 0 → 1 within the current check
export const OVERRIDE = { house: 435, senate: 100, frac: 2 / 3 };
export const need = n => Math.ceil(n * OVERRIDE.frac);              // 290 and 67

// ---------- federalism: examples of each kind of power ----------
export const POWERS = {
  national: ["印鈔票", "宣戰", "締結條約", "經營郵政", "管理各州之間的貿易"],
  shared: ["徵稅", "借款", "制定並執行法律", "設立法院"],
  state: ["舉辦選舉", "設立學校", "設立地方政府", "核發執照", "管理州內的貿易"],
};

// ---------- ratification: [postal code, date, year as a number] (nine needed: Article VII) ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const RATIFY = [['DE', "1787 年 12 月 7 日", yr(1787, 12, 7)], ['PA', "1787 年 12 月 12 日", yr(1787, 12, 12)], ['NJ', "1787 年 12 月 18 日", yr(1787, 12, 18)],
  ['GA', "1788 年 1 月 2 日", yr(1788, 1, 2)], ['CT', "1788 年 1 月 9 日", yr(1788, 1, 9)], ['MA', "1788 年 2 月 6 日", yr(1788, 2, 6)],
  ['MD', "1788 年 4 月 28 日", yr(1788, 4, 28)], ['SC', "1788 年 5 月 23 日", yr(1788, 5, 23)], ['NH', "1788 年 6 月 21 日", yr(1788, 6, 21)],
  ['VA', "1788 年 6 月 25 日", yr(1788, 6, 25)], ['NY', "1788 年 7 月 26 日", yr(1788, 7, 26)], ['NC', "1789 年 11 月 21 日", yr(1789, 11, 21)],
  ['RI', "1790 年 5 月 29 日", yr(1790, 5, 29)]];
export const NEEDED = 9, FEDERALIST = 85;
export const RAT = { y0: 1787.85, y1: 1790.5, run: 22, a: 0.05, b: 0.82 };
export const ratU = c => frac(c / RAT.run);
export const ratYear = c => RAT.y0 + (RAT.y1 - RAT.y0) * smooth(RAT.a, RAT.b, ratU(c));
export const ratFade = c => 1 - smooth(0.94, 1, ratU(c));
export const ratifiedBy = y => RATIFY.filter(r => r[2] <= y).length;
export const monthOf = y => `${["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const stepOfPlan = c => stepOf(PLANS, planU(c));
