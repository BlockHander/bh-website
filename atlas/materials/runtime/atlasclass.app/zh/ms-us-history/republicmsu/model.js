// The early republic (US History and Civics, chapter 6): every date, number and quotation the pages use and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the first five presidents: [name, from, to, party] ----------
export const PRESIDENTS = [["《乔治·华盛顿》", 1789, 1797, 'none'], ["约翰·亚当斯", 1797, 1801, "联邦党"], ["托马斯·杰斐逊", 1801, 1809, 'Democratic-Republican'],
  ["詹姆斯·麦迪逊", 1809, 1817, 'Democratic-Republican'], ["詹姆斯·门罗", 1817, 1825, 'Democratic-Republican']];
export const INAUG = { date: "1789 年 4 月 30 日", city: "纽约市" };
export const CABINET = [["国务卿", "托马斯·杰斐逊"], ["财政部长", "亚历山大·汉密尔顿"], ["战争部长", "亨利·诺克斯"], ["司法部长", "埃德蒙·伦道夫"]];
export const FAREWELL = 1796, WHISKEY = 1794, BANK = 1791;
export const PRES = { y0: 1789, y1: 1825, run: 24, a: 0.04, b: 0.84 };
export const presU = c => frac(c / PRES.run);
export const presYear = c => PRES.y0 + (PRES.y1 - PRES.y0) * smooth(PRES.a, PRES.b, presU(c));
export const presFade = c => 1 - smooth(0.94, 1, presU(c));
export const presNow = c => PRESIDENTS.filter(p => p[1] <= presYear(c)).pop();

// ---------- Marbury v. Madison, February 24, 1803 (Chief Justice John Marshall; the Library of Congress / Cornell text) ----------
export const MARBURY = { date: "1803 年 2 月 24 日", chief: "约翰·马歇尔", act: "1789 年《司法法》" };
export const SAY = "说明法律是什么,显然是司法部门的职权和责任。";
export const SCALE = { run: 14 };
export const scaleU = c => frac(c / SCALE.run);
// the beam tips as the Constitution is set on its pan (0 → 1), then the law that conflicts with it is struck (falls away)
export const tip = c => smooth(0.12, 0.35, scaleU(c)) * (1 - smooth(0.9, 1, scaleU(c)));
export const struck = c => smooth(0.5, 0.7, scaleU(c)) * (1 - smooth(0.9, 0.96, scaleU(c)));

// ---------- the Louisiana Purchase and Lewis and Clark ----------
// National Archives: the treaty was signed April 30, 1803; about 828,000 square miles for $15 million; it nearly doubled
// the nation's size. Lewis and Clark left Camp Dubois May 14, 1804, reached the Pacific in November 1805, and returned
// to St. Louis September 23, 1806.
export const LP = { date: "1803 年 4 月 30 日", sqmi: 828000, cost: 15000000, run: 22 };
export const perSqMi = () => LP.cost / LP.sqmi;                     // about $18 a square mile
export const ACRES_PER_SQMI = 640;
export const perAcre = () => LP.cost / (LP.sqmi * ACRES_PER_SQMI);  // about 3 cents an acre
export const LC = { left: "1804 年 5 月 14 日", pacific: "1805 年 11 月", back: "1806 年 9 月 23 日" };
// the route as [lon, lat]: up the Missouri, over the mountains, down the Columbia
export const ROUTE = [[-90.2, 38.8], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-100.4, 44.4], [-101.3, 47.3], [-106.6, 47.8], [-111.3, 47.5], [-111.5, 45.9],
  [-113.4, 45.0], [-114.6, 46.6], [-117.0, 46.4], [-119.3, 46.2], [-121.2, 45.6], [-123.9, 46.1]];
export const lpU = c => frac(c / LP.run);
export const buy = c => smooth(0.04, 0.2, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const trek = c => smooth(0.24, 0.86, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const TREK_STEPS = [[0, "购地,1803 年"], [0.24, "沿密苏里河上行,1804 年"], [0.48, "在曼丹堡过冬,1804–1805 年"], [0.6, "翻越落基山脉,1805 年"], [0.78, "沿哥伦比亚河而下到太平洋,1805 年 11 月"]];
export const trekStep = c => stepOf(TREK_STEPS, lpU(c));

// ---------- the War of 1812: [date, name, lon, lat, winner 'US' | 'GB'] ----------
export const WAR = { declared: "1812 年 6 月 18 日", ghent: "1814 年 12 月 24 日", orleans: "1815年1月8日", burned: "1814年8月24日" };
export const BATTLES = [["1812 年 8 月", "底特律投降", -83.05, 42.33, 'GB'], ["1813 年 9 月", "伊利湖", -82.8, 41.65, 'US'], ["1813 年 10 月", "泰晤士河战役(the Thames)", -81.9, 42.55, 'US'],
  ["1814 年 8 月", "华盛顿被焚", -77.04, 38.9, 'GB'], ["1814 年 9 月", "麦克亨利堡", -76.58, 39.26, 'US'], ["1814 年 9 月", "普拉茨堡", -73.45, 44.7, 'US'],
  ["1815 年 1 月", "新奥尔良", -90.0, 29.95, 'US']];

// ---------- the Monroe Doctrine, December 2, 1823 (National Archives) ----------
export const MONROE = { date: "1823 年 12 月 2 日" };
export const DOCTRINE = "the American continents, by the free and independent condition which they have assumed and maintain, are henceforth not to be considered as subjects for future colonization by any European powers";
export const DOC = { run: 12 };
export const docU = c => frac(c / DOC.run);
// arrows from Europe push out, are stopped mid-ocean, and draw back
export const push = c => { const u = docU(c); return smooth(0.08, 0.45, u) * (1 - smooth(0.62, 0.92, u)); };
