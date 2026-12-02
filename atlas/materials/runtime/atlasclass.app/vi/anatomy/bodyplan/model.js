// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: "Hóa học", ex: "nguyên tử và phân tử: nước, protein" },
  { key: 'cell', name: "Tế bào", ex: "một tế bào cơ tim" },
  { key: 'tissue', name: "Mô", ex: "mô cơ tim: các tế bào giống nhau cùng phối hợp hoạt động" },
  { key: 'organ', name: "Organ", ex: "tim: nhiều mô, một chức năng" },
  { key: 'system', name: "Hệ cơ quan", ex: "hệ tim mạch: tim và mạch máu" },
  { key: 'organism', name: "Cơ thể", ex: "cả một con người" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "Trên", b: "Dưới", say: "về phía đầu / về phía chân", ex: "đầu nằm ở trên cổ" },
  { a: "Trước (bụng)", b: "Sau (lưng)", say: "về phía trước / về phía sau", ex: "xương ức nằm ở trước tim" },
  { a: "Gần đường giữa", b: "Xa đường giữa", say: "về phía đường giữa / xa đường giữa", ex: "mũi nằm gần đường giữa hơn so với mắt" },
  { a: "Gần gốc chi", b: "Xa gốc chi", say: "gần hơn / xa hơn so với chỗ chi gắn vào thân", ex: "khuỷu tay nằm gần gốc chi hơn cổ tay" },
  { a: "Nông", b: "Sâu", say: "về phía bề mặt / xa bề mặt", ex: "da nằm nông hơn các cơ" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "Mặt phẳng dọc", cuts: "các phần phải và trái (mặt phẳng dọc giữa: hai nửa bằng nhau)" },
  { key: 'frontal', name: "Mặt phẳng trán", cuts: "các phần trước và sau" },
  { key: 'transverse', name: "Mặt phẳng ngang", cuts: "các phần trên và dưới: một lát cắt ngang" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "Khoang sọ", side: 'dorsal', holds: "não" },
  { key: 'vertebral', name: "Ống sống", side: 'dorsal', holds: "tủy sống" },
  { key: 'thoracic', name: "Khoang ngực", side: 'ventral', holds: "hai phổi (khoang màng phổi) và tim (khoang màng tim)" },
  { key: 'abdominal', name: "Khoang bụng", side: 'ventral', holds: "dạ dày, ruột, gan, lách, thận" },
  { key: 'pelvic', name: "Khoang chậu", side: 'ventral', holds: "bàng quang, trực tràng, cơ quan sinh sản" },
];
export const QUADRANTS = ["phần tư trên phải", "phần tư trên trái", "phần tư dưới phải", "phần tư dưới trái"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "Biểu mô", does: "phủ bề mặt và lót các khoang; tạo nên các tuyến", ex: "lớp biểu bì, lớp lót của ruột" },
  { key: 'conn', name: "Liên kết", does: "nâng đỡ và gắn kết; các tế bào nằm rải rác trong chất nền gồm sợi và chất cơ bản", ex: "xương, sụn, mô mỡ, máu" },
  { key: 'mus', name: "Cơ", does: "co lại để tạo chuyển động", ex: "cơ vân, cơ tim và cơ trơn" },
  { key: 'nerv', name: "Thần kinh", does: "dẫn truyền tín hiệu điện", ex: "neuron và các tế bào thần kinh đệm nâng đỡ chúng" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "đổ mồ hôi; mạch máu ở da giãn ra" : t < SET - 0.1 ? "run rẩy; mạch máu ở da co lại" : "ở điểm đặt"; };
export const LOOP = ["Kích thích", "Thụ thể", "Trung tâm điều khiển", "Cơ quan đáp ứng", "Đáp ứng"];
export const LOOP_SAY = ["thân nhiệt tăng", "thụ thể nhiệt ở da và não", "vùng dưới đồi so sánh với 37 °C", "tuyến mồ hôi; mạch máu ở da", "nhiệt bị mất đi: thân nhiệt hạ trở lại"];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? "sinh em bé: sự kéo giãn dừng lại, vòng điều hòa kết thúc" : `cơn co ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: oxytocin tăng, các cơn co mạnh hơn`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "Hệ bì", organs: "da, tóc, móng", does: "bảo vệ; điều hòa thân nhiệt" },
  { key: 'skel', name: "Hệ xương", organs: "xương, sụn, dây chằng", does: "nâng đỡ; bảo vệ; dự trữ calcium; tạo tế bào máu" },
  { key: 'musc', name: "Hệ cơ", organs: "cơ vân, gân", does: "vận động cơ thể; sinh nhiệt" },
  { key: 'nerv', name: "Thần kinh", organs: "não, tủy sống, dây thần kinh", does: "điều khiển nhanh bằng tín hiệu điện" },
  { key: 'endo', name: "Hệ nội tiết", organs: "tuyến yên, tuyến giáp, tuyến thượng thận, tụy", does: "điều khiển chậm bằng hormone" },
  { key: 'cardio', name: "Hệ tim mạch", organs: "tim, mạch máu, máu", does: "vận chuyển oxygen, chất dinh dưỡng, chất thải" },
  { key: 'lymph', name: "Hệ bạch huyết và miễn dịch", organs: "hạch bạch huyết và mạch bạch huyết, lách, tuyến ức", does: "đưa dịch trở về; bảo vệ cơ thể" },
  { key: 'resp', name: "Hệ hô hấp", organs: "đường dẫn khí, phổi", does: "đưa oxygen vào; thải carbon dioxide" },
  { key: 'dig', name: "Hệ tiêu hóa", organs: "từ miệng đến hậu môn; gan, tụy", does: "phân giải thức ăn và hấp thụ" },
  { key: 'urin', name: "Hệ tiết niệu", organs: "thận, niệu quản, bàng quang, niệu đạo", does: "lọc máu; cân bằng nước, muối, pH" },
  { key: 'repro', name: "Hệ sinh dục", organs: "buồng trứng hoặc tinh hoàn, và các ống dẫn của chúng", does: "tạo ra thế hệ sau" },
];
