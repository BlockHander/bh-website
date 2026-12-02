// The early republic (US History and Civics, chapter 6): every date, number and quotation the pages use and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the first five presidents: [name, from, to, party] ----------
export const PRESIDENTS = [["ジョージ・ワシントン", 1789, 1797, 'none'], ["ジョン・アダムズ", 1797, 1801, "連邦派"], ["トーマス・ジェファーソン", 1801, 1809, 'Democratic-Republican'],
  ["ジェームズ・マディソン", 1809, 1817, 'Democratic-Republican'], ["ジェームズ・モンロー", 1817, 1825, 'Democratic-Republican']];
export const INAUG = { date: "1789年4月30日", city: "ニューヨーク市" };
export const CABINET = [["国務長官", "トーマス・ジェファーソン"], ["財務長官", "アレグザンダー・ハミルトン"], ["陸軍長官", "ヘンリー・ノックス"], ["司法長官", "エドマンド・ランドルフ"]];
export const FAREWELL = 1796, WHISKEY = 1794, BANK = 1791;
export const PRES = { y0: 1789, y1: 1825, run: 24, a: 0.04, b: 0.84 };
export const presU = c => frac(c / PRES.run);
export const presYear = c => PRES.y0 + (PRES.y1 - PRES.y0) * smooth(PRES.a, PRES.b, presU(c));
export const presFade = c => 1 - smooth(0.94, 1, presU(c));
export const presNow = c => PRESIDENTS.filter(p => p[1] <= presYear(c)).pop();

// ---------- Marbury v. Madison, February 24, 1803 (Chief Justice John Marshall; the Library of Congress / Cornell text) ----------
export const MARBURY = { date: "1803年2月24日", chief: "ジョン・マーシャル", act: "1789年の司法裁判所法" };
export const SAY = "法とは何かを述べることは、まさしく司法部の領分であり義務である。";
export const SCALE = { run: 14 };
export const scaleU = c => frac(c / SCALE.run);
// the beam tips as the Constitution is set on its pan (0 → 1), then the law that conflicts with it is struck (falls away)
export const tip = c => smooth(0.12, 0.35, scaleU(c)) * (1 - smooth(0.9, 1, scaleU(c)));
export const struck = c => smooth(0.5, 0.7, scaleU(c)) * (1 - smooth(0.9, 0.96, scaleU(c)));

// ---------- the Louisiana Purchase and Lewis and Clark ----------
// National Archives: the treaty was signed April 30, 1803; about 828,000 square miles for $15 million; it nearly doubled
// the nation's size. Lewis and Clark left Camp Dubois May 14, 1804, reached the Pacific in November 1805, and returned
// to St. Louis September 23, 1806.
export const LP = { date: "1803年4月30日", sqmi: 828000, cost: 15000000, run: 22 };
export const perSqMi = () => LP.cost / LP.sqmi;                     // about $18 a square mile
export const ACRES_PER_SQMI = 640;
export const perAcre = () => LP.cost / (LP.sqmi * ACRES_PER_SQMI);  // about 3 cents an acre
export const LC = { left: "1804年5月14日", pacific: "1805年11月", back: "1806年9月23日" };
// the route as [lon, lat]: up the Missouri, over the mountains, down the Columbia
export const ROUTE = [[-90.2, 38.8], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-100.4, 44.4], [-101.3, 47.3], [-106.6, 47.8], [-111.3, 47.5], [-111.5, 45.9],
  [-113.4, 45.0], [-114.6, 46.6], [-117.0, 46.4], [-119.3, 46.2], [-121.2, 45.6], [-123.9, 46.1]];
export const lpU = c => frac(c / LP.run);
export const buy = c => smooth(0.04, 0.2, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const trek = c => smooth(0.24, 0.86, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const TREK_STEPS = [[0, "買収、1803年"], [0.24, "ミズーリ川をさかのぼる、1804年"], [0.48, "マンダン砦での冬、1804–1805年"], [0.6, "ロッキー山脈をこえる、1805年"], [0.78, "コロンビア川を下って太平洋へ、1805年11月"]];
export const trekStep = c => stepOf(TREK_STEPS, lpU(c));

// ---------- the War of 1812: [date, name, lon, lat, winner 'US' | 'GB'] ----------
export const WAR = { declared: "1812年6月18日", ghent: "1814年12月24日", orleans: "1815年1月8日", burned: "1814年8月24日" };
export const BATTLES = [["1812年8月", "デトロイトが降伏", -83.05, 42.33, 'GB'], ["1813年9月", "エリー湖", -82.8, 41.65, 'US'], ["1813年10月", "テムズ川", -81.9, 42.55, 'US'],
  ["1814年8月", "焼かれたワシントン", -77.04, 38.9, 'GB'], ["1814年9月", "マクヘンリー砦", -76.58, 39.26, 'US'], ["1814年9月", "プラッツバーグ", -73.45, 44.7, 'US'],
  ["1815年1月", "ニューオーリンズ", -90.0, 29.95, 'US']];

// ---------- the Monroe Doctrine, December 2, 1823 (National Archives) ----------
export const MONROE = { date: "1823年12月2日" };
export const DOCTRINE = "the American continents, by the free and independent condition which they have assumed and maintain, are henceforth not to be considered as subjects for future colonization by any European powers";
export const DOC = { run: 12 };
export const docU = c => frac(c / DOC.run);
// arrows from Europe push out, are stopped mid-ocean, and draw back
export const push = c => { const u = docU(c); return smooth(0.08, 0.45, u) * (1 - smooth(0.62, 0.92, u)); };
