// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "Thân xương", does: "phần thân: một ống xương đặc quanh khoang tủy" },
  { key: 'epiphysis', name: "Đầu xương", does: "hai đầu: xương xốp bên trong, bọc bởi một lớp vỏ xương đặc mỏng" },
  { key: 'plate', name: "Sụn tăng trưởng", does: "sụn trong, nơi xương dài ra; chỉ còn là một đường khi ngừng lớn" },
  { key: 'cavity', name: "Khoang tủy", does: "phần rỗng của thân xương, chứa tủy vàng (mỡ) ở người lớn" },
  { key: 'cartilage', name: "Sụn khớp", does: "sụn trong phủ hai đầu xương, nơi chúng tiếp xúc với các xương khác" },
  { key: 'periosteum', name: "Màng xương", does: "màng dai bao ngoài xương, có các mạch máu và dây thần kinh" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "Lớp sừng", is: "các tế bào chết, dẹt, đầy keratin, bong ra từ bề mặt" },
  { key: 'lucidum', name: "Lớp bóng", is: "một lớp trong suốt, chỉ có ở da dày của lòng bàn tay và bàn chân" },
  { key: 'granulosum', name: "Lớp hạt", is: "các tế bào dẹt dần và chứa đầy keratin; chúng chết ở đây" },
  { key: 'spinosum', name: "Lớp gai", is: "các tế bào nối với nhau bằng desmosome (“có gai”); tế bào đuôi gai làm nhiệm vụ miễn dịch" },
  { key: 'basale', name: "Lớp đáy", is: "một hàng tế bào gốc đang phân chia, cùng với tế bào hắc tố và tế bào Merkel" },
];
export const LAYERS = [
  { key: 'epidermis', name: "Biểu bì", is: "biểu mô lát tầng hóa sừng, không có mạch máu" },
  { key: 'dermis', name: "Bì", is: "mô liên kết: sợi collagen và sợi đàn hồi, mạch máu, dây thần kinh, tuyến, nang lông" },
  { key: 'hypodermis', name: "Hạ bì", is: "bên dưới da thực sự: mỡ và mô liên kết lỏng lẻo, giữ da cố định" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "Đầu và cổ", pc: 9 },
  { key: 'armR', name: "Tay phải", pc: 9 },
  { key: 'armL', name: "Tay trái", pc: 9 },
  { key: 'front', name: "Mặt trước thân", pc: 18 },
  { key: 'back', name: "Mặt sau thân", pc: 18 },
  { key: 'legR', name: "Chân phải", pc: 18 },
  { key: 'legL', name: "Chân trái", pc: 18 },
  { key: 'perineum', name: "Vùng đáy chậu", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "Độ I (nông)", reaches: "chỉ ở biểu bì: đỏ, đau, không phồng rộp (cháy nắng)" },
  { name: "Độ II (một phần bề dày)", reaches: "biểu bì và một phần bì: phồng rộp, rất đau" },
  { name: "Độ III (toàn bộ bề dày)", reaches: "xuyên qua bì: trắng hoặc cháy đen, ít đau (các đầu mút thần kinh bị phá hủy)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "Tạo cốt bào", does: "tạo xương: tiết ra chất nền rồi sau đó được canxi hóa" },
  { key: 'osteocyte', name: "Tế bào xương", does: "tế bào xương trưởng thành nằm trong các hốc xương; duy trì chất nền và cảm nhận lực căng" },
  { key: 'osteoclast', name: "Hủy cốt bào", does: "lớn, nhiều nhân; làm tan xương (hủy xương)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "bề mặt xương đang nghỉ" : u < 0.45 ? "hủy cốt bào làm tiêu xương: canxi được giải phóng vào máu" : u < 0.5 ? "hủy cốt bào rời đi" : u < 0.95 ? "các tạo cốt bào tiết chất nền mới" : "hố được lấp đầy lại";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["các xương con (ở tai giữa)", 6], ['hyoid', 1], ["cột sống", 26], ["lồng ngực (xương sườn và xương ức)", 25]];
export const APPEND = [["đai vai", 4], ["chi trên", 60], ["đai chậu", 2], ["chi dưới", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "Khớp sợi", bound: "mô liên kết đặc, không có khoang", moves: "phần lớn bất động (khớp bất động)", ex: "các đường khớp của xương sọ" },
  { name: "Khớp sụn", bound: "sụn, không có khoang", moves: "cử động hạn chế (khớp bán động)", ex: "đĩa gian đốt sống, khớp mu" },
  { name: "Khớp hoạt dịch", bound: "một khoang khớp chứa dịch bên trong một bao khớp", moves: "cử động tự do (khớp động)", ex: "đầu gối, vai, khuỷu tay" },
];
export const SYNOVIAL = [['hinge', "một trục", "khuỷu tay, đầu gối"], ['pivot', "quay quanh một trục", "đốt đội trên đốt trục (lắc đầu “không”)"], ['ball-and-socket', "mọi trục", "vai, hông"],
  ['condyloid', "hai trục", "cổ tay (khớp quay–cổ tay)"], ['saddle', "hai trục", "gốc ngón cái"], ['plane', 'gliding', "giữa các xương cổ tay"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
