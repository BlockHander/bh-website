// The Bill of Rights and citizenship (US History and Civics, chapter 5): every date, number and quotation the pages
// use and the figure draws. Texts are the National Archives transcript of the Bill of Rights (from the enrolled
// original) and of Amendments 11–27. Pure functions of the clock; every loop closes on its run.
import { frac, smooth } from '../lines.js';
export { frac, smooth };

// ---------- the ten amendments: [numeral, short name, group] ----------
export const TEN = [
  ['I', "종교, 언론, 출판, 집회, 청원", 'first'],
  ['II', "무기를 소지하고 휴대할 권리", 'other'],
  ['III', "집에 군인을 머물게 할 수 없음", 'other'],
  ['IV', "부당한 수색과 압수 금지", 'accused'],
  ['V', "적법 절차; 자기에게 불리한 진술 강요와 이중 처벌 금지", 'accused'],
  ['VI', "신속한 공개 재판, 배심원, 변호인의 조력", 'accused'],
  ['VII', "민사 사건의 배심 재판", 'other'],
  ['VIII', "과도한 보석금 금지, 잔혹하고 비정상적인 형벌 금지", 'accused'],
  ['IX', "열거되지 않은 권리는 국민이 가진다", 'other'],
  ['X', "위임되지 않은 권한은 주나 국민에게 있다", 'other'],
];
export const BOR = { proposed: 12, passed: "1789년 9월 25일", ratified: "December 15, 1791", states: 14, kept: 10 };
export const needOf = (n, f) => Math.ceil(n * f - 1e-9);           // the smallest count that reaches a fraction
export const READ = { run: 30 };
export const readU = c => frac(c / READ.run);
export const readAt = c => Math.min(9, Math.floor(readU(c) * 10));
export const readW = c => frac(readU(c) * 10);

export const FIRST = "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.";
export const EIGHTH = "Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted.";
export const TENTH = "The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.";
export const FIVE = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const FIVE_RUN = 15;
export const fiveAt = c => Math.min(4, Math.floor(frac(c / FIVE_RUN) * 5));

// ---------- amending the Constitution (Article V): two-thirds of each house proposes, three-fourths of the states ratify ----------
export const AMEND = { house: 435, senate: 100, states: 50, propose: 2 / 3, ratify: 3 / 4, total: 27, run: 20 };
export const NEED = { house: needOf(AMEND.house, AMEND.propose), senate: needOf(AMEND.senate, AMEND.propose), states: needOf(AMEND.states, AMEND.ratify) };   // 290, 67, 38
export const amendU = c => frac(c / AMEND.run);
export const congressK = c => smooth(0.05, 0.3, amendU(c)) * (1 - smooth(0.94, 1, amendU(c)));                 // 0 → 1: the votes rise to two-thirds
export const statesN = c => Math.floor(NEED.states * smooth(0.36, 0.84, amendU(c)) * (1 - smooth(0.94, 1, amendU(c))) + 1e-6);
// a few later amendments: [number, ratified, what it did]
export const LATER = [[13, 1865, "노예제를 끝냈어요"], [14, 1868, "시민권, 적법 절차, 평등한 보호"], [15, 1870, "인종을 이유로 투표를 막을 수 없음"],
  [19, 1920, "여성의 투표권"], [26, 1971, "18세 투표권"], [27, 1992, "의원의 봉급 인상은 선거 뒤에 적용"]];
export const VOTE18 = "The right of citizens of the United States, who are eighteen years of age or older, to vote shall not be denied or abridged by the United States or by any State on account of age.";

// ---------- citizenship: by birth (the Fourteenth Amendment) or by naturalization (USCIS: 18 or older, usually a permanent
// resident for 5 years, or 3 if married to a citizen; English and civics tests; the Oath of Allegiance) ----------
export const NAT = { age: 18, years: 5, married: 3, run: 18 };
export const STEPS = ["영주권(그린카드): 영구 거주자", `미국에서 ${NAT.years}년 거주`, "영어 시험과 시민 교양 시험", "충성 서약"];
export const natU = c => frac(c / NAT.run);
export const walker = c => smooth(0.04, 0.8, natU(c));                // 0 → 1 along the path
export const stepNow = c => Math.min(STEPS.length, Math.floor(walker(c) * STEPS.length + 0.15));
