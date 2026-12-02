// Art across cultures and time: every fact, date and number the pages quote and the figure draws. The standards are
// the National Core Arts Standards (2014), visual arts: VA:Re7 (perceive and analyze), VA:Re8 (interpret intent and
// meaning, sorting relevant from non-relevant context), VA:Re9 (apply criteria to evaluate) and VA:Cn11 (relate art to
// its society, culture and history). The four steps are Edmund Burke Feldman's method of art criticism (Art as Image
// and Idea, 1967). The worked example is Katsushika Hokusai, Under the Wave off Kanagawa (The Great Wave), from the
// series Thirty-six Views of Mount Fuji, about 1830–32, a woodblock print in ink and color on paper, 25.7 × 37.9 cm (the
// Metropolitan Museum of Art's impression, JP1847). Hokusai was born in 1760. Timeline dates are the usual textbook
// ones (Lascaux about 17,000 years old; the Great Pyramid finished about 2560 BCE; the Parthenon built 447–432 BCE; the
// Taj Mahal 1632–1653; The Starry Night painted in June 1889). The figure's model of the print is a simplified paper
// version of its composition, not a copy. The ratings on page 4.4 are one viewer's example, and the page says so.
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { steps: 16, wave: 20, path: 12, context: 24, judge: 16, time: 24 };
export const STILL = { steps: 9, wave: 6, path: 9, context: 23, judge: 13, time: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the four steps ----------
export const STEPS = [
  ['describe', "我看到了什么？", "只列出事实：主题、物体、颜色、材料、尺寸"],
  ['analyze', "它是怎样组织的？", "说出起作用的要素和原则"],
  ['interpret', "它意味着什么？", "情绪、信息，以及解释它的背景"],
  ['judge', "它成功吗？", "根据标准和证据，给出判断"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "葛饰北斋", title: "《神奈川冲浪里》", nick: "神奈川冲浪里", series: "富岳三十六景",
  date: "约 1830–32 年", medium: "木版画，纸上墨和彩色", cm: [25.7, 37.9], born: 1760, place: "江户（今东京），日本" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["一道巨大的浪", "向前卷曲，浪尖碎成爪子一样的泡沫"], [`${BOATS} 条长船`, "划手低低地俯在船里"],
  ["富士山", "小小的，山顶有雪，在很远的地方"], ["颜色", "大多是蓝色，有白色的泡沫和浅色的天空"],
  ["宾语", `一幅${WORK.medium}，${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["富士山是日本最高的山，也是一座神圣的山", true],
  ["它属于一个名叫《富岳三十六景》的系列", true],
  ["普鲁士蓝是一种新进口的颜料，画出了深蓝色", true],
  ["如今它的复制品印在手机壳上出售", false],
  ["收藏它的博物馆有一家礼品店", false],
  ["我表哥不喜欢船", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "拉斯科洞穴壁画", "法国", "约 17,000 年前"],
  [-2560, "吉萨大金字塔", "埃及", "约公元前 2560 年"],
  [-440, "帕特农神庙", "希腊", "公元前 447–432 年"],
  [1643, "泰姬陵", "印度", '1632–1653'],
  [1831, "神奈川冲浪里", "日本", "约 1830–32 年"],
  [1889, "星月夜", "一位在法国的荷兰艺术家", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
