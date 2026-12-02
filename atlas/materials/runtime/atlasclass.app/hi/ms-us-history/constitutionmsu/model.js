// The Constitution (US History and Civics, chapter 4): every date and number the pages quote and the figure draws.
// Pure functions of the clock; every loop closes on its run. Quotations and the first House are from the National
// Archives transcript of the Constitution.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// the thirteen states in the Constitution's own order (Article I, Section 2), with the House seats it gave each until
// the first census: 65 in all
export const STATES = [['NH', "न्यू हैम्पशायर", 3], ['MA', "मैसाचुसेट्स", 8], ['RI', "रोड आइलैंड", 1], ['CT', "कनेक्टिकट", 5], ['NY', "न्यूयॉर्क", 6],
  ['NJ', "न्यू जर्सी", 4], ['PA', "पेंसिल्वेनिया", 8], ['DE', "डेलावेयर", 1], ['MD', "मैरीलैंड", 6], ['VA', "वर्जीनिया", 10], ['NC', "नॉर्थ कैरोलाइना", 5],
  ['SC', "साउथ कैरोलाइना", 5], ['GA', "जॉर्जिया", 3]];
export const HOUSE = STATES.reduce((a, s) => a + s[2], 0);          // 65
export const SENATE = 2 * STATES.length;                            // 26

// ---------- the Articles of Confederation (in force March 1, 1781): one vote a state; 9 to pass a major law, 13 to amend ----------
export const ART = { inForce: "1 March 1781", states: 13, pass: 9, amend: 13, shays: '1786–1787', nwo: 1787 };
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
export const CONV = { opened: "25 मई, 1787", signed: "17 September 1787", delegates: 55, signers: 39 };
export const PLANS = [[0, "वर्जीनिया योजना: दोनों सदन जनसंख्या के आधार पर"], [1 / 3, "न्यू जर्सी योजना: एक सदन, हर राज्य का एक वोट"], [2 / 3, "महान समझौता: हाउस जनसंख्या के आधार पर, सीनेट बराबर"]];
export const PLAN = { run: 24 };
export const planU = c => frac(c / PLAN.run);
export const planOf = c => Math.min(2, Math.floor(planU(c) * 3));
// how far the scene has moved into plan p (crossfades at each third's start)
export const planMix = c => { const u = planU(c) * 3, p = Math.floor(u) % 3, t = smooth(0, 0.18, u - Math.floor(u)); return { p, prev: (p + 2) % 3, t }; };

// ---------- three-fifths (Article I, Section 2) and the slave trade (Article I, Section 9) ----------
export const FIFTHS = { counted: 3, of: 5, tradeUntil: 1808 };

// ---------- the branches and their checks: [from, to, the check] (L legislative, E executive, J judicial) ----------
export const CHECKS = [
  ['E', 'L', "राष्ट्रपति किसी विधेयक पर वीटो कर सकता है"],
  ['L', 'E', "कांग्रेस दोनों सदनों के दो-तिहाई मत से वीटो को पलट सकती है"],
  ['E', 'J', "राष्ट्रपति संघीय न्यायाधीशों को नामित करता है"],
  ['L', 'J', "सीनेट न्यायाधीशों की पुष्टि करती है या उन्हें अस्वीकार करती है"],
  ['J', 'L', "अदालतें किसी कानून को असंवैधानिक ठहरा सकती हैं"],
  ['J', 'E', "अदालतें राष्ट्रपति की किसी कार्रवाई को असंवैधानिक ठहरा सकती हैं"],
  ['L', 'E', "कांग्रेस राष्ट्रपति पर महाभियोग चलाकर उसे हटा सकती है"],
];
export const CHECK = { run: 28 };
export const checkU = c => frac(c / CHECK.run);
export const checkAt = c => Math.min(CHECKS.length - 1, Math.floor(checkU(c) * CHECKS.length));
export const checkW = c => frac(checkU(c) * CHECKS.length);          // 0 → 1 within the current check
export const OVERRIDE = { house: 435, senate: 100, frac: 2 / 3 };
export const need = n => Math.ceil(n * OVERRIDE.frac);              // 290 and 67

// ---------- federalism: examples of each kind of power ----------
export const POWERS = {
  national: ["मुद्रा छापना", "युद्ध की घोषणा करना", "संधियाँ करना", "डाकघर चलाना", "राज्यों के बीच व्यापार को नियंत्रित करना"],
  shared: ["कर वसूलना", "धन उधार लेना", "कानून बनाना और लागू करना", "न्यायालय स्थापित करना"],
  state: ["चुनाव कराना", "स्कूल स्थापित करना", "स्थानीय सरकारें स्थापित करना", "लाइसेंस जारी करना", "राज्य के भीतर व्यापार को नियंत्रित करना"],
};

// ---------- ratification: [postal code, date, year as a number] (nine needed: Article VII) ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const RATIFY = [['DE', "7 दिसंबर, 1787", yr(1787, 12, 7)], ['PA', "12 दिसंबर, 1787", yr(1787, 12, 12)], ['NJ', "18 दिसंबर, 1787", yr(1787, 12, 18)],
  ['GA', "2 जनवरी, 1788", yr(1788, 1, 2)], ['CT', "9 जनवरी, 1788", yr(1788, 1, 9)], ['MA', "6 फ़रवरी, 1788", yr(1788, 2, 6)],
  ['MD', "28 अप्रैल, 1788", yr(1788, 4, 28)], ['SC', "23 मई, 1788", yr(1788, 5, 23)], ['NH', "21 जून, 1788", yr(1788, 6, 21)],
  ['VA', "25 जून, 1788", yr(1788, 6, 25)], ['NY', "26 जुलाई, 1788", yr(1788, 7, 26)], ['NC', "21 नवंबर, 1789", yr(1789, 11, 21)],
  ['RI', "29 मई, 1790", yr(1790, 5, 29)]];
export const NEEDED = 9, FEDERALIST = 85;
export const RAT = { y0: 1787.85, y1: 1790.5, run: 22, a: 0.05, b: 0.82 };
export const ratU = c => frac(c / RAT.run);
export const ratYear = c => RAT.y0 + (RAT.y1 - RAT.y0) * smooth(RAT.a, RAT.b, ratU(c));
export const ratFade = c => 1 - smooth(0.94, 1, ratU(c));
export const ratifiedBy = y => RATIFY.filter(r => r[2] <= y).length;
export const monthOf = y => `${["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const stepOfPlan = c => stepOf(PLANS, planU(c));
