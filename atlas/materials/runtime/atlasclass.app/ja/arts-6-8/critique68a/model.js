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
  ['describe', "何が見えるか。", "事実だけを書き出す：題材、もの、色、材料、大きさ"],
  ['analyze', "どのように組み立てられているか。", "はたらいている要素と原則の名前をあげる"],
  ['interpret', "何を意味するか。", "雰囲気、メッセージ、それを説明する背景"],
  ['judge', "成功しているか。", "基準と証拠を使って、判断を述べる"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "葛飾北斎", title: "神奈川沖浪裏", nick: "大波", series: "冨嶽三十六景",
  date: "1830〜32年ごろ", medium: "木版画、紙に墨と彩色", cm: [25.7, 37.9], born: 1760, place: "日本、江戸（今の東京）" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["巨大な波", "うねって、先がつめのような泡にくだけている"], [`${BOATS} そうの細長い舟`, "その中でひくくかがむこぎ手たち"],
  ["富士山", "小さく、雪をかぶり、はるか遠くにある"], ["色", "ほとんどが青で、白い泡とうすい空"],
  ["目的語", `${WORK.medium}、${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["富士山は日本一高い山で、神聖な山でもある", true],
  ["「冨嶽三十六景」というシリーズの1枚である", true],
  ["輸入されたばかりの新しい顔料、プルシアンブルーが、深い青をつくった", true],
  ["その複製は、今ではスマホケースで売られている", false],
  ["それを所有する美術館には、ミュージアムショップがある", false],
  ["いとこは舟がきらいだ", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "ラスコー洞窟の壁画", "フランス", "約17,000年前"],
  [-2560, "ギザの大ピラミッド", "エジプト", "紀元前2560年ごろ"],
  [-440, "パルテノン", "ギリシャ", "紀元前447〜432年"],
  [1643, "タージ・マハル", "インド", '1632–1653'],
  [1831, "大波", "日本", "1830〜32年ごろ"],
  [1889, "星月夜", "フランスにいたオランダ人の画家", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
