// The road to revolution (US History and Civics, chapter 2): every date and number the pages quote and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the French and Indian War on the map: the year sweeps 1754 → 1763 and the land changes hands ----------
// The war in America began in 1754 (Fort Necessity); the Treaty of Paris was signed February 10, 1763; France had
// ceded Louisiana west of the Mississippi to Spain by the secret Treaty of Fontainebleau (November 1762).
export const WAR = { y0: 1754, y1: 1763, run: 20, a: 0.08, b: 0.72, paris: 1763, proclamation: 1763 };
export const warU = c => frac(c / WAR.run);
export const warYear = c => WAR.y0 + (WAR.y1 - WAR.y0) * smooth(WAR.a, WAR.b, warU(c));
export const warFade = c => 1 - smooth(0.93, 1, warU(c));
export const after = c => smooth(WAR.y1 - 0.6, WAR.y1, warYear(c));               // 0 in 1754 → 1 at the treaty
// Britain's national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133; the figures
// history/revolution/model.js uses): it nearly doubled.
export const DEBT = { before: 75, after: 130 };

// ---------- the acts and the answers, 1763–1775: [year, name, 'act' (Parliament) | 'answer' (the colonists)] ----------
export const ACTS = [
  [1763, "1763年公告", 'act'],
  [1764, "《糖税法》", 'act'],
  [1765, "《印花税法》", 'act'],
  [1765.6, "《印花税法》大会；抵制英货", 'answer'],
  [1766, "废除《印花税法》；《宣示法》", 'act'],
  [1767, "《汤森法案》", 'act'],
  [1768, "抵制英货；自由之女纺织土布", 'answer'],
  [1770, "波士顿惨案", 'act'],
  [1772.8, "通讯委员会", 'answer'],
  [1773, "《茶税法》", 'act'],
  [1773.9, "波士顿倾茶事件", 'answer'],
  [1774, "《不可容忍法令》", 'act'],
  [1774.7, "第一届大陆会议", 'answer'],
  [1775.3, "列克星敦和康科德", 'answer'],
];
export const TL = { y0: 1763, y1: 1776, run: 24, a: 0.04, b: 0.8 };
export const tlU = c => frac(c / TL.run);
export const tlYear = c => TL.y0 + (TL.y1 - TL.y0) * smooth(TL.a, TL.b, tlU(c));
export const tlFade = c => 1 - smooth(0.93, 1, tlU(c));
export const shown = (c, y) => smooth(y, y + 0.45, tlYear(c)) * tlFade(c);
export const lastAct = c => ACTS.filter(r => r[0] <= tlYear(c)).pop();
export const count = (c, kind) => ACTS.filter(r => r[2] === kind && r[0] <= tlYear(c)).length;
// the Stamp Act Congress (October 1765): nine colonies sent delegates. The First Continental Congress (from September 5,
// 1774, in Philadelphia): twelve colonies; Georgia sent none.
export const STAMP = { year: 1765, congress: 9 };
export const FCC = { year: 1774, colonies: 12 };

// ---------- the Boston Massacre and the Tea Party ----------
// March 5, 1770: British soldiers fired into a crowd on King Street; five colonists were killed. December 16, 1773:
// 342 chests of East India Company tea dumped from three ships (the count reported at the time; the company's own
// lists give 340).
export const MASSACRE = { date: "1770 年 3 月 5 日", killed: 5 };
export const TEA = { date: "1773 年 12 月 16 日", chests: 342, ships: ["达特茅斯号", "埃莉诺号", "海狸号"], run: 15, a: 0.06, b: 0.86 };
export const teaU = c => frac(c / TEA.run);
export const dumped = c => Math.round(TEA.chests * smooth(TEA.a, TEA.b, teaU(c)));
// the figure throws `FLY` chests at a time, each crate's arc taking `arc` of the run
export const FLY = 9, ARC = 0.09;

// ---------- April 19, 1775: out to Concord and back ----------
export const ROAD = { date: "1775 年 4 月 19 日", run: 24, second: "1775 年 5 月 10 日", bunker: "1775 年 6 月 17 日" };
export const roadU = c => frac(c / ROAD.run);
export const ROAD_STEPS = [[0, "夜里：英军正规军从波士顿渡河出发"], [0.08, "夜里：里维尔和道斯策马奔走，向各镇报信"],
  [0.26, "黎明：列克星敦草地上响起枪声"], [0.42, "上午：康科德北桥"], [0.55, "下午：民兵向撤退的英军开火"], [0.88, "傍晚：英军正规军回到查尔斯顿"]];
export const roadStep = c => stepOf(ROAD_STEPS, roadU(c));
// where the British column is, 0 (Boston) → 1 (Concord) → 0, over the run
export const column = c => { const u = roadU(c); return u < 0.42 ? smooth(0.02, 0.42, u) : u < 0.55 ? 1 : 1 - smooth(0.55, 0.9, u); };
export const militia = c => { const u = roadU(c); return smooth(0.1, 0.3, u) * (0.35 + 0.65 * smooth(0.42, 0.65, u)) * (1 - smooth(0.93, 1, u)); };
