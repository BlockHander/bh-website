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
  ['describe', "무엇이 보이는가?", "사실만 적습니다: 주제, 사물, 색, 재료, 크기"],
  ['analyze', "어떻게 짜여 있는가?", "작용하는 요소와 원리의 이름을 말합니다"],
  ['interpret', "무엇을 뜻하는가?", "분위기, 전하는 메시지, 이를 설명해 주는 배경"],
  ['judge', "성공적인가?", "기준과 증거를 써서 판단을 내립니다"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "가쓰시카 호쿠사이", title: "가나가와 앞바다의 큰 파도 아래", nick: "거대한 파도", series: "후가쿠 삼십육경",
  date: "약 1830–32년", medium: "목판화, 종이에 먹과 색", cm: [25.7, 37.9], born: 1760, place: "일본 에도(지금의 도쿄)" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["거대한 파도", "말려 올라가며 끝이 갈퀴 같은 거품으로 부서짐"], [`긴 배 ${BOATS}척`, "그 안에서 몸을 낮게 숙인 노잡이들"],
  ["후지산", "작고, 눈 덮인 꼭대기, 저 멀리"], ["색", "대부분 파랑, 하얀 거품과 옅은 하늘"],
  ["목적어", `${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["후지산은 일본에서 가장 높은 산이며 신성한 산입니다", true],
  ["〈후가쿠 삼십육경〉이라는 연작에 속합니다", true],
  ["새로 수입된 안료인 프러시안 블루로 짙은 파랑을 냈습니다", true],
  ["오늘날 이 그림을 복제한 것이 휴대폰 케이스로 팔립니다", false],
  ["이 작품을 소장한 박물관에 기념품 가게가 있습니다", false],
  ["내 사촌은 배를 싫어합니다", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "라스코 동굴 벽화", "프랑스", "약 17,000년 전"],
  [-2560, "기자의 대피라미드", "이집트", "기원전 약 2560년"],
  [-440, "파르테논", "그리스", "기원전 447–432년"],
  [1643, "타지마할", "인도", '1632–1653'],
  [1831, "거대한 파도", "일본", "약 1830–32년"],
  [1889, "별이 빛나는 밤", "프랑스에서 활동한 네덜란드 화가", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
