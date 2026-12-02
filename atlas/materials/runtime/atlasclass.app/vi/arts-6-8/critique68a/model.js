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
  ['describe', "Tôi thấy gì?", "chỉ liệt kê dữ kiện: chủ đề, đồ vật, màu sắc, chất liệu, kích thước"],
  ['analyze', "Nó được tổ chức như thế nào?", "gọi tên các yếu tố và nguyên lí đang tác động"],
  ['interpret', "Nó có ý nghĩa gì?", "tâm trạng, thông điệp, bối cảnh giải thích cho nó"],
  ['judge', "Nó có thành công không?", "đưa ra một nhận định, dùng tiêu chí và bằng chứng"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "Katsushika Hokusai", title: "Dưới con sóng ngoài khơi Kanagawa", nick: "The Great Wave", series: "Thirty-six Views of Mount Fuji",
  date: "khoảng 1830–32", medium: "tranh khắc gỗ, mực và màu trên giấy", cm: [25.7, 37.9], born: 1760, place: "Edo (nay là Tokyo), Nhật Bản" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["một con sóng khổng lồ", "cuộn lên, ngọn sóng vỡ thành bọt trắng như móng vuốt"], [`${BOATS} chiếc thuyền dài`, "những người chèo thuyền cúi thấp bên trong"],
  ["Núi Phú Sĩ", "nhỏ, phủ tuyết trên đỉnh, ở rất xa"], ["màu sắc", "chủ yếu là các màu lam, với bọt sóng trắng và bầu trời nhạt"],
  ["tân ngữ", `một ${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["Phú Sĩ là ngọn núi cao nhất Nhật Bản, và là một ngọn núi thiêng", true],
  ["nó thuộc về một loạt tranh có tên Thirty-six Views of Mount Fuji", true],
  ["xanh Prussian, một loại bột màu mới nhập khẩu, đã tạo nên những màu lam đậm", true],
  ["ngày nay người ta bán các bản sao của nó trên ốp lưng điện thoại", false],
  ["bảo tàng sở hữu nó có một cửa hàng quà tặng", false],
  ["anh họ tôi không thích thuyền", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "Các bức tranh hang động Lascaux", "Pháp", "khoảng 17,000 năm trước"],
  [-2560, "Đại kim tự tháp Giza", "Ai Cập", "khoảng 2560 TCN"],
  [-440, "Đền Parthenon", "Hy Lạp", "447–432 TCN"],
  [1643, "Taj Mahal", "Ấn Độ", '1632–1653'],
  [1831, "The Great Wave", "Nhật Bản", "khoảng 1830–32"],
  [1889, "Đêm đầy sao", "một nghệ sĩ người Hà Lan, ở Pháp", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
