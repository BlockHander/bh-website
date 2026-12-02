// The American Revolution (US History and Civics, chapter 3): every date and number the pages quote and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the Declaration ----------
// Common Sense: January 10, 1776. Congress voted for independence July 2, 1776 (the Lee resolution) and adopted the
// Declaration July 4, 1776; most of its 56 signers signed the engrossed copy on August 2, 1776 (National Archives).
export const DECL = { cs: "1776年1月10日", lee: "1776年7月2日", adopted: "1776年7月4日", signed: "1776年8月2日", signers: 56, grievances: 27 };
// the preamble's second paragraph, as the National Archives transcript gives it
export const TRUTHS = "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.";
export const CONSENT = "That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed";
export const SIGN = { run: 16, a: 0.12, b: 0.82 };
export const signU = c => frac(c / SIGN.run);
export const signed = c => Math.floor(DECL.signers * smooth(SIGN.a, SIGN.b, signU(c)) * (1 - smooth(0.94, 1, signU(c))) + 1e-6);

// ---------- who took which side (an illustration, not a count) ----------
// Black soldiers: an estimated 5,000 served on the Patriot side (Museum of the American Revolution, NPS). Lord Dunmore's
// proclamation (November 7, 1775) promised freedom to people enslaved by Patriots who joined the British.
export const SIDES = { blackPatriots: 5000, dunmore: "1775年11月7日", run: 18 };
export const sideU = c => frac(c / SIDES.run);
// Abigail Adams to John Adams, March 31, 1776 (Massachusetts Historical Society, Adams Family Papers)
export const LADIES = "Remember the Ladies, and be more generous and favourable to them than your ancestors.";

// ---------- the war on the map: [year, battle, lon, lat, winner 'P' (Patriots and allies) | 'B' (British)] ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const BATTLES = [
  [yr(1775, 4, 19), "レキシントン・コンコードの戦い", -71.32, 42.46, 'P'],
  [yr(1775, 6, 17), "バンカーヒル", -71.06, 42.38, 'B'],
  [yr(1776, 8, 27), "ロングアイランド", -73.95, 40.64, 'B'],
  [yr(1776, 12, 26), "トレントン", -74.76, 40.22, 'P'],
  [yr(1777, 9, 11), "ブランディワイン", -75.59, 39.88, 'B'],
  [yr(1777, 10, 17), "サラトガ", -73.64, 43.01, 'P'],
  [yr(1778, 12, 29), "サバンナ", -81.09, 32.08, 'B'],
  [yr(1780, 5, 12), "チャールストン", -79.93, 32.78, 'B'],
  [yr(1780, 8, 16), "カムデン", -80.6, 34.25, 'B'],
  [yr(1780, 10, 7), "キングズマウンテン", -81.39, 35.14, 'P'],
  [yr(1781, 1, 17), "カウペンズ", -81.82, 35.14, 'P'],
  [yr(1781, 10, 19), "ヨークタウン", -76.51, 37.24, 'P'],
];
export const NOTES = [
  [1775.3, "レキシントン・コンコード:戦争の始まり"], [1776.5, "独立宣言"], [1776.65, "イギリスがニューヨークを取る"],
  [1776.98, "トレントン:ワシントンがデラウェア川を渡る"], [1777.79, "サラトガ: イギリス軍が降伏"], [1777.96, "バレーフォージでの冬営"],
  [1778.1, "フランスとの同盟"], [1778.99, "イギリスが南へ向かう: サバンナ"], [1780.36, "チャールストン陥落"], [1781.05, "カウペンズ"],
  [1781.8, "ヨークタウン: コーンウォリスが降伏"],
];
export const TURN = { saratoga: "1777年10月17日", france: "1778年2月6日", trenton: "1776年12月26日", valley: { died: 2000, of: 12000 } };
export const YORK = { date: "1781年10月19日", surrendered: 8000, at: [-76.51, 37.24], bay: [-76.1, 37.3] };   // about 8,000 soldiers and sailors
export const WAR = { y0: 1775.2, y1: 1781.95, run: 26, a: 0.04, b: 0.84 };
export const warU = c => frac(c / WAR.run);
export const warYear = c => WAR.y0 + (WAR.y1 - WAR.y0) * smooth(WAR.a, WAR.b, warU(c));
export const warFade = c => 1 - smooth(0.94, 1, warU(c));
export const note = c => stepOf([[0, NOTES[0][1]], ...NOTES.map(([y, t]) => [y, t])], warYear(c));
export const wins = (c, w) => BATTLES.filter(b => b[4] === w && b[0] <= warYear(c)).length;
export const monthOf = y => `${["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;

// ---------- the Treaty of Paris, September 3, 1783 ----------
export const PEACE = { date: "1783年9月3日", run: 16 };
export const peaceU = c => frac(c / PEACE.run);
// the new nation fills in from the coast west to the Mississippi: a tile at `d` (0 coast → 1 river) rises at its time
export const peaceRise = (c, d) => smooth(0.08 + 0.45 * d, 0.16 + 0.45 * d, peaceU(c)) * (1 - smooth(0.92, 1, peaceU(c)));
