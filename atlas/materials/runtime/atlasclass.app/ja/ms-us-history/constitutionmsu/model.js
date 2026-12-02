// The Constitution (US History and Civics, chapter 4): every date and number the pages quote and the figure draws.
// Pure functions of the clock; every loop closes on its run. Quotations and the first House are from the National
// Archives transcript of the Constitution.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// the thirteen states in the Constitution's own order (Article I, Section 2), with the House seats it gave each until
// the first census: 65 in all
export const STATES = [['NH', "ニューハンプシャー", 3], ['MA', "マサチューセッツ", 8], ['RI', "ロードアイランド", 1], ['CT', "コネチカット", 5], ['NY', "ニューヨーク", 6],
  ['NJ', "ニュージャージー", 4], ['PA', "ペンシルベニア", 8], ['DE', "デラウェア", 1], ['MD', "メリーランド", 6], ['VA', "バージニア", 10], ['NC', "ノースカロライナ", 5],
  ['SC', "サウスカロライナ", 5], ['GA', "ジョージア", 3]];
export const HOUSE = STATES.reduce((a, s) => a + s[2], 0);          // 65
export const SENATE = 2 * STATES.length;                            // 26

// ---------- the Articles of Confederation (in force March 1, 1781): one vote a state; 9 to pass a major law, 13 to amend ----------
export const ART = { inForce: "1781年3月1日", states: 13, pass: 9, amend: 13, shays: '1786–1787', nwo: 1787 };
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
export const CONV = { opened: "1787年5月25日", signed: "1787年9月17日", delegates: 55, signers: 39 };
export const PLANS = [[0, "バージニア案: 両院とも人口で決める"], [1 / 3, "ニュージャージー案: 一院、1州1票"], [2 / 3, "大妥協: 下院は人口、上院は平等"]];
export const PLAN = { run: 24 };
export const planU = c => frac(c / PLAN.run);
export const planOf = c => Math.min(2, Math.floor(planU(c) * 3));
// how far the scene has moved into plan p (crossfades at each third's start)
export const planMix = c => { const u = planU(c) * 3, p = Math.floor(u) % 3, t = smooth(0, 0.18, u - Math.floor(u)); return { p, prev: (p + 2) % 3, t }; };

// ---------- three-fifths (Article I, Section 2) and the slave trade (Article I, Section 9) ----------
export const FIFTHS = { counted: 3, of: 5, tradeUntil: 1808 };

// ---------- the branches and their checks: [from, to, the check] (L legislative, E executive, J judicial) ----------
export const CHECKS = [
  ['E', 'L', "大統領は法案に拒否権を使える"],
  ['L', 'E', "議会は、両院それぞれの3分の2の賛成で、拒否権をくつがえせる"],
  ['E', 'J', "大統領は連邦の裁判官を指名する"],
  ['L', 'J', "上院は裁判官を承認するか、拒否する"],
  ['J', 'L', "裁判所は、法律が憲法に違反すると判断できる"],
  ['J', 'E', "裁判所は、大統領の行動が憲法に違反すると判断できる"],
  ['L', 'E', "議会は、大統領を弾劾して職をやめさせられる"],
];
export const CHECK = { run: 28 };
export const checkU = c => frac(c / CHECK.run);
export const checkAt = c => Math.min(CHECKS.length - 1, Math.floor(checkU(c) * CHECKS.length));
export const checkW = c => frac(checkU(c) * CHECKS.length);          // 0 → 1 within the current check
export const OVERRIDE = { house: 435, senate: 100, frac: 2 / 3 };
export const need = n => Math.ceil(n * OVERRIDE.frac);              // 290 and 67

// ---------- federalism: examples of each kind of power ----------
export const POWERS = {
  national: ["お金を印刷する", "宣戦布告する", "条約を結ぶ", "郵便局を運営する", "州と州のあいだの貿易を規制する"],
  shared: ["税を集める", "借入れを行う", "法律を制定し執行する", "裁判所を設置する"],
  state: ["選挙を実施する", "学校をつくる", "地方政府を設置する", "免許を発行する", "州の中の貿易を規制する"],
};

// ---------- ratification: [postal code, date, year as a number] (nine needed: Article VII) ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const RATIFY = [['DE', "1787年12月7日", yr(1787, 12, 7)], ['PA', "1787年12月12日", yr(1787, 12, 12)], ['NJ', "1787年12月18日", yr(1787, 12, 18)],
  ['GA', "1788年1月2日", yr(1788, 1, 2)], ['CT', "1788年1月9日", yr(1788, 1, 9)], ['MA', "1788年2月6日", yr(1788, 2, 6)],
  ['MD', "1788年4月28日", yr(1788, 4, 28)], ['SC', "1788年5月23日", yr(1788, 5, 23)], ['NH', "1788年6月21日", yr(1788, 6, 21)],
  ['VA', "1788年6月25日", yr(1788, 6, 25)], ['NY', "1788年7月26日", yr(1788, 7, 26)], ['NC', "1789年11月21日", yr(1789, 11, 21)],
  ['RI', "1790年5月29日", yr(1790, 5, 29)]];
export const NEEDED = 9, FEDERALIST = 85;
export const RAT = { y0: 1787.85, y1: 1790.5, run: 22, a: 0.05, b: 0.82 };
export const ratU = c => frac(c / RAT.run);
export const ratYear = c => RAT.y0 + (RAT.y1 - RAT.y0) * smooth(RAT.a, RAT.b, ratU(c));
export const ratFade = c => 1 - smooth(0.94, 1, ratU(c));
export const ratifiedBy = y => RATIFY.filter(r => r[2] <= y).length;
export const monthOf = y => `${["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const stepOfPlan = c => stepOf(PLANS, planU(c));
