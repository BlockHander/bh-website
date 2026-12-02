// The Constitution (US History and Civics, chapter 4): every date and number the pages quote and the figure draws.
// Pure functions of the clock; every loop closes on its run. Quotations and the first House are from the National
// Archives transcript of the Constitution.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// the thirteen states in the Constitution's own order (Article I, Section 2), with the House seats it gave each until
// the first census: 65 in all
export const STATES = [['NH', "뉴햄프셔", 3], ['MA', "매사추세츠", 8], ['RI', "로드아일랜드", 1], ['CT', "코네티컷", 5], ['NY', "뉴욕", 6],
  ['NJ', "뉴저지", 4], ['PA', "펜실베이니아", 8], ['DE', "델라웨어", 1], ['MD', "메릴랜드", 6], ['VA', "버지니아", 10], ['NC', "노스캐롤라이나", 5],
  ['SC', "사우스캐롤라이나", 5], ['GA', "조지아", 3]];
export const HOUSE = STATES.reduce((a, s) => a + s[2], 0);          // 65
export const SENATE = 2 * STATES.length;                            // 26

// ---------- the Articles of Confederation (in force March 1, 1781): one vote a state; 9 to pass a major law, 13 to amend ----------
export const ART = { inForce: "March 1, 1781", states: 13, pass: 9, amend: 13, shays: '1786–1787', nwo: 1787 };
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
export const CONV = { opened: "1787년 5월 25일", signed: "September 17, 1787", delegates: 55, signers: 39 };
export const PLANS = [[0, "버지니아 안: 양원 모두 인구 기준"], [1 / 3, "뉴저지 안: 단원제, 주마다 한 표"], [2 / 3, "대타협: 하원은 인구 기준, 상원은 평등"]];
export const PLAN = { run: 24 };
export const planU = c => frac(c / PLAN.run);
export const planOf = c => Math.min(2, Math.floor(planU(c) * 3));
// how far the scene has moved into plan p (crossfades at each third's start)
export const planMix = c => { const u = planU(c) * 3, p = Math.floor(u) % 3, t = smooth(0, 0.18, u - Math.floor(u)); return { p, prev: (p + 2) % 3, t }; };

// ---------- three-fifths (Article I, Section 2) and the slave trade (Article I, Section 9) ----------
export const FIFTHS = { counted: 3, of: 5, tradeUntil: 1808 };

// ---------- the branches and their checks: [from, to, the check] (L legislative, E executive, J judicial) ----------
export const CHECKS = [
  ['E', 'L', "대통령은 법안에 거부권을 행사할 수 있어요"],
  ['L', 'E', "의회는 양원 각각 3분의 2 찬성으로 거부권을 뒤집을 수 있어요"],
  ['E', 'J', "대통령이 연방 판사를 지명해요"],
  ['L', 'J', "상원이 판사를 승인하거나 거부해요"],
  ['J', 'L', "법원은 법이 헌법에 어긋난다고 판결할 수 있어요"],
  ['J', 'E', "법원은 대통령의 행위가 헌법에 어긋난다고 판결할 수 있어요"],
  ['L', 'E', "의회는 대통령을 탄핵하고 물러나게 할 수 있어요"],
];
export const CHECK = { run: 28 };
export const checkU = c => frac(c / CHECK.run);
export const checkAt = c => Math.min(CHECKS.length - 1, Math.floor(checkU(c) * CHECKS.length));
export const checkW = c => frac(checkU(c) * CHECKS.length);          // 0 → 1 within the current check
export const OVERRIDE = { house: 435, senate: 100, frac: 2 / 3 };
export const need = n => Math.ceil(n * OVERRIDE.frac);              // 290 and 67

// ---------- federalism: examples of each kind of power ----------
export const POWERS = {
  national: ["화폐를 찍어요", "전쟁 선포", "조약 체결", "우체국을 운영해요", "주 사이의 무역을 규제해요"],
  shared: ["세금을 거둬요", "자금 차입", "법률 제정 및 집행", "법원 설치"],
  state: ["선거 실시", "학교를 세워요", "지방 정부 설립", "면허를 내줘요", "주 안의 무역을 규제해요"],
};

// ---------- ratification: [postal code, date, year as a number] (nine needed: Article VII) ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const RATIFY = [['DE', "1787년 12월 7일", yr(1787, 12, 7)], ['PA', "1787년 12월 12일", yr(1787, 12, 12)], ['NJ', "1787년 12월 18일", yr(1787, 12, 18)],
  ['GA', "1788년 1월 2일", yr(1788, 1, 2)], ['CT', "1788년 1월 9일", yr(1788, 1, 9)], ['MA', "1788년 2월 6일", yr(1788, 2, 6)],
  ['MD', "1788년 4월 28일", yr(1788, 4, 28)], ['SC', "1788년 5월 23일", yr(1788, 5, 23)], ['NH', "1788년 6월 21일", yr(1788, 6, 21)],
  ['VA', "1788년 6월 25일", yr(1788, 6, 25)], ['NY', "1788년 7월 26일", yr(1788, 7, 26)], ['NC', "1789년 11월 21일", yr(1789, 11, 21)],
  ['RI', "1790년 5월 29일", yr(1790, 5, 29)]];
export const NEEDED = 9, FEDERALIST = 85;
export const RAT = { y0: 1787.85, y1: 1790.5, run: 22, a: 0.05, b: 0.82 };
export const ratU = c => frac(c / RAT.run);
export const ratYear = c => RAT.y0 + (RAT.y1 - RAT.y0) * smooth(RAT.a, RAT.b, ratU(c));
export const ratFade = c => 1 - smooth(0.94, 1, ratU(c));
export const ratifiedBy = y => RATIFY.filter(r => r[2] <= y).length;
export const monthOf = y => `${["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const stepOfPlan = c => stepOf(PLANS, planU(c));
