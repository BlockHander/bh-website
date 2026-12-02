// Westward expansion and reform (US History and Civics, chapter 7): every date, number and quotation the pages use and
// the figure draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the nation's growth: [key, name, year, how] ----------
export const ACQ = [
  ['us1783', "미국, 1783년", 1783, "영국과의 파리 조약"],
  ['louisiana', "루이지애나 매입", 1803, "프랑스에서 $15백만에 사들임"],
  ['florida', "플로리다", 1819, "에스파냐가 넘겨줌(애덤스-오니스 조약)"],
  ['texas', "텍사스", 1845, "병합: 1836년부터 독립 공화국이었음"],
  ['oregon', "오리건 지역", 1846, "북위 49도선에서 영국과 나눔"],
  ['cession', "멕시코 할양지", 1848, "과달루페 이달고 조약으로 멕시코에서 얻음"],
  ['gadsden', "개즈던 매입", 1853, "멕시코에서 $10백만에 사들임"],
];
export const GROW = { y0: 1783, y1: 1855, run: 28, a: 0.04, b: 0.82 };
export const growU = c => frac(c / GROW.run);
export const growYear = c => GROW.y0 + (GROW.y1 - GROW.y0) * smooth(GROW.a, GROW.b, growU(c));
export const growFade = c => 1 - smooth(0.94, 1, growU(c));
export const latest = y => ACQ.filter(a => a[2] <= y).pop();

// ---------- Indian Removal: the Act (May 28, 1830); Worcester v. Georgia (1832); the Cherokee removal (1838–1839): about
// 16,000 removed, about 4,000 died (historians' estimates) ----------
export const REMOVAL = { act: "1830년 5월 28일", worcester: 1832, trail: '1838–1839', removed: 16000, died: 4000 };
export const TRAIL = [[-84.9, 34.5], [-85.3, 35.05], [-86.8, 36.2], [-87.5, 36.9], [-88.5, 37.4], [-89.5, 37.3], [-91.8, 37.6], [-93.3, 37.2], [-94.2, 36.1], [-94.97, 35.9]];
export const TRAIL_RUN = 20;
export const trailU = c => frac(c / TRAIL_RUN);

// ---------- Manifest Destiny, Texas, Oregon, the war with Mexico, gold ----------
// John L. O'Sullivan coined "manifest destiny" in 1845. The Treaty of Guadalupe Hidalgo (February 2, 1848): the US paid
// $15 million; with Texas, Mexico lost about half its territory. Gold found at Sutter's Mill, January 24, 1848;
// California a state in 1850.
export const WAR = { from: 1846, to: 1848, treaty: "February 2, 1848", paid: 15, gadsden: 10, gold: "January 24, 1848", ca: 1850, alamo: 1836 };

// ---------- the Erie Canal: opened October 26, 1825; 363 miles, 83 locks, rising about 568 feet from the Hudson to Lake Erie ----------
export const ERIE = { opened: "1825년 10월 26일", miles: 363, locks: 83, rise: 568, run: 18 };
export const perLock = () => ERIE.rise / ERIE.locks;                // about 6.8 feet
export const STEPS_DRAWN = 6;                                       // the figure draws a stair of 6 locks
export const canalU = c => frac(c / ERIE.run);
// the boat's place along the stair: 0 at the bottom pool → STEPS_DRAWN at the top; it waits in each lock while it fills
export const boatAt = c => { const u = smooth(0.04, 0.9, canalU(c)) * STEPS_DRAWN; const i = Math.floor(u), f = u - i; return i + smooth(0.55, 1, f); };
export const lockLevel = (c, i) => { const u = smooth(0.04, 0.9, canalU(c)) * STEPS_DRAWN - i; return smooth(0.1, 0.55, u); };   // water in lock i: 0 low → 1 high
export const RAIL = { miles1860: 30000 };

// ---------- reform: Seneca Falls, July 19–20, 1848 (NPS: 100 signers, 68 women and 32 men) ----------
export const SENECA = { dates: "1848년 7월 19~20일", women: 68, men: 32, run: 16 };
export const SIGNERS = SENECA.women + SENECA.men;
export const SENTIMENTS = "We hold these truths to be self-evident; that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness";
export const senU = c => frac(c / SENECA.run);
export const signedN = c => Math.floor(SIGNERS * smooth(0.08, 0.8, senU(c)) * (1 - smooth(0.94, 1, senU(c))) + 1e-6);
export const REFORMS = [['abolition', "윌리엄 로이드 개리슨, 프레더릭 더글러스, 그림케 자매, 해리엇 터브먼"], ["여성의 권리", "엘리자베스 케이디 스탠턴, 루크리셔 모트, 소저너 트루스"],
  ["공립학교", "호러스 맨"], ["교도소와 정신 병원", "도러시아 딕스"], ['temperance', "술을 덜 마시거나 아예 마시지 않기"]];
export const LIBERATOR = 1831;
export const stepOfTrail = c => stepOf([[0, "조지아와 테네시의 체로키 고향에서 쫓겨남"], [0.35, "겨울에 켄터키, 일리노이, 미주리를 가로지름"], [0.8, "인디언 준주(오클라호마)"]], trailU(c));
