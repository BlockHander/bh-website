// The nervous system and senses: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 12–17): resting potential −70 mV, threshold −55 mV, peak +30 mV (12.4);
// the sodium–potassium pump's 3 Na⁺ out for 2 K⁺ in; 12 pairs of cranial and 31 pairs of spinal nerves; about 86
// billion neurons in the brain (Azevedo et al., 2009). The action-potential trace's timing is an illustration of the
// textbook shape, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { divisions: 8, neuron: 20, ap: 10, synapse: 8, brain: 30, reflex: 6, ans: 12, eye: 12 };
export const STILL = { divisions: 3, neuron: 9, ap: 3.6, synapse: 3.6, brain: 1, reflex: 2.6, ans: 3, eye: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the divisions ----------
export const NERVES = { cranial: 12, spinal: 31 };       // pairs
export const NEURONS = 86;                                // billion, in the brain

// ---------- the neuron's parts, lit in turn ----------
export const PARTS = [
  { key: 'dendrites', name: "Sợi nhánh", does: "nhận tín hiệu từ các neuron khác" },
  { key: 'soma', name: "Thân tế bào (soma)", does: "chứa nhân; tổng hợp các tín hiệu đến" },
  { key: 'hillock', name: "Gò sợi trục", does: "nơi điện thế hoạt động bắt đầu, nếu đạt ngưỡng" },
  { key: 'axon', name: "Sợi trục", does: "mang điện thế hoạt động ra xa thân tế bào" },
  { key: 'myelin', name: "Bao myelin", does: "cách điện nhờ tế bào thần kinh đệm; tín hiệu nhảy từ nút này sang nút khác" },
  { key: 'terminals', name: "Các đầu tận cùng sợi trục", does: "giải phóng chất dẫn truyền thần kinh ở synapse" },
];
export const GLIA = [
  ["Tế bào hình sao", 'CNS', "nâng đỡ neuron; giúp tạo hàng rào máu–não"],
  ["Tế bào ít nhánh", 'CNS', "mỗi tế bào tạo bao myelin cho nhiều sợi trục"],
  ["Tế bào vi mô đệm", 'CNS', "tế bào miễn dịch của não: nuốt các mảnh vụn và vi sinh vật"],
  ["Tế bào ống nội tủy", 'CNS', "lót các não thất; tạo dịch não tủy"],
  ["Tế bào Schwann", 'PNS', "mỗi tế bào tạo bao myelin cho một đoạn của một sợi trục"],
  ["Tế bào vệ tinh", 'PNS', "nâng đỡ thân tế bào trong các hạch"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "nghỉ: bơm Na⁺/K⁺ giữ mặt trong mang điện âm" : t < T.cross ? "một kích thích khử cực màng về phía ngưỡng"
  : t < T.peak ? "khử cực: các kênh Na⁺ cổng điện thế mở, Na⁺ ồ ạt đi vào" : t < T.low ? "tái phân cực: các kênh Na⁺ đóng, các kênh K⁺ mở, K⁺ đi ra"
  : t < T.rest ? "quá phân cực: các kênh K⁺ đóng chậm; thời kì trơ" : "trở lại trạng thái nghỉ";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "điện thế hoạt động đến tận cùng sợi trục" : u < 0.3 ? "các kênh Ca²⁺ cổng điện thế mở; Ca²⁺ đi vào"
  : u < 0.45 ? "các túi hòa màng và giải phóng chất dẫn truyền thần kinh (xuất bào)" : u < 0.7 ? "chất dẫn truyền thần kinh qua khe synapse và gắn vào thụ thể: các kênh ion mở"
  : "chất dẫn truyền thần kinh bị phân giải hoặc được thu hồi; tín hiệu kết thúc";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "Thùy trán", does: "lập kế hoạch, phán đoán, vận động có ý thức (vỏ vận động sơ cấp), lời nói (vùng Broca)" },
  { key: 'parietal', name: "Thùy đỉnh", does: "xúc giác, nhiệt độ và vị trí cơ thể (vỏ cảm giác thân thể sơ cấp)" },
  { key: 'temporal', name: "Thùy thái dương", does: "thính giác, khứu giác, trí nhớ; hiểu ngôn ngữ (vùng Wernicke)" },
  { key: 'occipital', name: "Thùy chẩm", does: 'vision' },
  { key: 'cerebellum', name: "Tiểu não", does: "phối hợp, thăng bằng, định thời cho cử động" },
  { key: 'thalamus', name: "Đồi thị", does: "chuyển tiếp tín hiệu cảm giác lên vỏ não (gian não)" },
  { key: 'hypothalamus', name: "Vùng dưới đồi", does: "nhiệt độ, đói, khát; điều khiển tuyến yên (gian não)" },
  { key: 'midbrain', name: "Não giữa", does: "phản xạ thị giác và thính giác (thân não)" },
  { key: 'pons', name: "Cầu não", does: "chuyển tiếp giữa đại não và tiểu não; giúp đặt nhịp thở (thân não)" },
  { key: 'medulla', name: "Hành não", does: "nhịp tim, huyết áp, hô hấp (thân não)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["Thụ thể", "Neuron cảm giác", "Trung tâm xử lí (tủy sống)", "Neuron vận động", "Cơ quan đáp ứng (cơ)"];
export const ARC_SAY = ["một thụ thể cảm nhận sự căng giãn phát hiện cú gõ", "tín hiệu truyền vào tủy sống", "trong tủy: một synapse với neuron vận động", "tín hiệu truyền ra cơ", "cơ tứ đầu đùi co: cẳng chân đá ra"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "Giao cảm", "Đối giao cảm"],
  ["rời hệ thần kinh trung ương từ", "tủy sống đoạn ngực và thắt lưng", "thân não và tủy sống đoạn cùng"],
  ['ganglia', "gần tủy sống (chuỗi hạch)", "trong hoặc gần cơ quan đích"],
  ["sợi trước hạch", "ngắn; giải phóng acetylcholine", "dài; giải phóng acetylcholine"],
  ["sợi sau hạch", "dài; giải phóng norepinephrine (phần lớn)", "ngắn; giải phóng acetylcholine"],
  ["nhịp tim", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "tăng tốc"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["Giác mạc", "phần trong suốt phía trước; khúc xạ ánh sáng là chính"], ["Mống mắt và đồng tử", "cơ mống mắt điều chỉnh kích thước đồng tử"], ["Ống kính", "tinh chỉnh tiêu điểm bằng cách thay đổi hình dạng"],
  ["Võng mạc", "tế bào que (ánh sáng yếu) và tế bào nón (màu sắc, chi tiết); hố trung tâm chỉ có tế bào nón"], ["Dây thần kinh thị giác", "dẫn tín hiệu về não; chỗ rời mắt tạo ra điểm mù"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["Thị giác", "mắt: tế bào que và tế bào nón ở võng mạc", 'light'], ["Thính giác", "ốc tai: tế bào lông", "sóng âm"], ["Vị trí cân bằng", "tiền đình và các ống bán khuyên: tế bào lông", "vị trí và chuyển động quay của đầu"],
  ["Vị giác", "chồi vị giác: tế bào vị giác", "các chất hóa học trong thức ăn"], ["Khứu giác", "biểu mô khứu giác: các neuron khứu giác", "các chất hóa học trong không khí"]];
