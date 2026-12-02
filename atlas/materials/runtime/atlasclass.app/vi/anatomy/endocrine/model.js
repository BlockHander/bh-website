// Hormones and reproduction: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 17, 27 and 28): the glands and their hormones; a 28-day ovarian and uterine
// cycle with ovulation about day 14; 23 chromosomes in each gamete, 46 in the zygote. The glucose and cycle curves are
// illustrations of the textbook shapes (relative levels, not measurements), and the text says so. Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { glands: 27, receptors: 8, pituitary: 8, thyroid: 8, glucose: 12, adrenal: 12, cycle: 14, fert: 12 };
export const STILL = { glands: 22, receptors: 2.4, pituitary: 2.4, thyroid: 2.2, glucose: 4, adrenal: 4.5, cycle: 6.6, fert: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the glands, lit in turn (at: where on the see-through body, as [x, y, z]) ----------
export const GLANDS = [
  { key: 'hypothalamusE', name: "Vùng dưới đồi", makes: "các hormone giải phóng và ức chế; ADH và oxytocin", does: "nối hệ thần kinh với hệ nội tiết", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "Tuyến yên", makes: "hormone tăng trưởng, TSH, ACTH, FSH, LH, prolactin; dự trữ và giải phóng ADH và oxytocin", does: "điều khiển nhiều tuyến khác", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "Tuyến tùng", makes: 'melatonin', does: "nhịp ngủ–thức", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "Tuyến giáp", makes: "T₃ và T₄ (hormone tuyến giáp); calcitonin", does: "đặt tốc độ chuyển hóa", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "Các tuyến cận giáp", makes: "hormone tuyến cận giáp (PTH)", does: "làm tăng calcium trong máu", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "Tuyến ức", makes: 'thymosins', does: "tế bào T trưởng thành ở đây (hoạt động mạnh nhất ở tuổi thơ ấu)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "Tuyến thượng thận", makes: "cortisol, aldosterone; epinephrine và norepinephrine", does: "căng thẳng, cân bằng muối, chiến đấu hoặc bỏ chạy", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "Tụy (các tiểu đảo)", makes: "insulin và glucagon", does: "giữ glucose máu trong khoảng bình thường", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "Tuyến sinh dục", makes: "buồng trứng: estrogen và progesterone; tinh hoàn: testosterone", does: "đặc điểm giới tính; trứng và tinh trùng", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "một hormone tan trong nước (một peptide) gắn vào thụ thể trên bề mặt tế bào" : "bên trong, một chất truyền tin thứ hai (cAMP) tiếp tục truyền tín hiệu")
  : (u < 0.75 ? "một hormone tan trong lipid (một steroid) lách qua màng tế bào" : "nó gắn vào thụ thể bên trong tế bào và thay đổi những gene được đọc");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["Hormone tăng trưởng (GH)", "hầu hết tế bào cơ thể", "tăng trưởng; tạo protein, sử dụng chất béo"], ["Hormone kích thích tuyến giáp (TSH)", 'thyroid', "sự giải phóng T₃ và T₄"],
  ["Hormone hướng vỏ thượng thận (ACTH)", "vỏ thượng thận", "sự giải phóng cortisol"], ["FSH và LH", "buồng trứng và tinh hoàn", "tạo giao tử; hormone sinh dục"],
  ["Prolactin", "tuyến vú", "tạo sữa"],
];
export const POSTERIOR = [["Hormone chống bài niệu (ADH)", 'kidneys', "tái hấp thu nước"], ["Oxytocin", "tử cung; tuyến vú", "các cơn co khi chuyển dạ; tiết sữa"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["Vùng dưới đồi", "Tuyến yên", "Tuyến giáp", "Tế bào cơ thể"];
export const AXIS_H = ['TRH', 'TSH', "T₃ và T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "nhịn ăn: glucose ổn định" : insulinAt(t) > 0.05 ? "sau bữa ăn: glucose tăng; tế bào beta tiết insulin; tế bào hấp thụ glucose, gan dự trữ glycogen"
  : glucagonAt(t) > 0.05 ? "vài giờ sau: glucose giảm; tế bào alpha tiết glucagon; gan phân giải glycogen" : "trở lại bình thường";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "Lớp cầu (vỏ)", makes: "aldosterone (một mineralocorticoid)", does: "thận giữ lại Na⁺ và nước, thải K⁺" },
  { key: 'fasc', name: "Lớp bó (vỏ)", makes: "cortisol (một glucocorticoid)", does: "căng thẳng kéo dài: làm tăng glucose máu, làm dịu viêm" },
  { key: 'retic', name: "Lớp lưới (vỏ)", makes: 'androgens', does: "một lượng nhỏ hormone sinh dục" },
  { key: 'medulla', name: "Tủy thượng thận", makes: "epinephrine và norepinephrine", does: "căng thẳng ngắn hạn: chiến đấu hoặc bỏ chạy, vài giây sau tín hiệu giao cảm" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "ngày 1–5: hành kinh; lớp niêm mạc bị bong ra" : d < OVULATE - 0.6 ? "pha nang trứng: một nang trứng lớn lên, estrogen tăng, lớp niêm mạc được xây lại"
  : d < OVULATE + 0.8 ? "đỉnh LH: rụng trứng, khoảng ngày 14" : "pha hoàng thể: hoàng thể tạo progesterone; lớp niêm mạc sẵn sàng";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["tinh trùng gặp trứng ở vòi tử cung", "một tinh trùng hợp nhất với trứng: một hợp tử", "phân cắt: 2 tế bào", "phân cắt: 4 tế bào", "phân cắt: 8 tế bào, rồi thành một khối tế bào (phôi dâu)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
