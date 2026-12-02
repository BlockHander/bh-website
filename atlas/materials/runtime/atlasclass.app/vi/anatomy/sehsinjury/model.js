// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "Chấn thương trước đó", why: "yếu tố dự báo đơn lẻ mạnh nhất: mô sẹo, yếu cơ, vận động bị thay đổi" },
  { key: 'age', kind: 'intrinsic', name: "Tuổi và sự tăng trưởng", why: "sụn tăng trưởng ở người trẻ; sửa chữa chậm hơn và mô kém đàn hồi hơn khi lớn tuổi" },
  { key: 'imbalance', kind: 'intrinsic', name: "Mất cân bằng cơ", why: "ví dụ cơ gân kheo yếu so với cơ tứ đầu đùi khỏe" },
  { key: 'flex', kind: 'intrinsic', name: "Độ linh hoạt", why: "quá ít (cơ căng cứng) hoặc quá nhiều (khớp lỏng lẻo)" },
  { key: 'fitness', kind: 'intrinsic', name: "Thể lực và sự mệt mỏi", why: "cơ mệt bảo vệ khớp kém hơn và kĩ thuật bị sai lệch" },
  { key: 'align', kind: 'intrinsic', name: "Sự thẳng hàng", why: "ví dụ bàn chân bẹt, đầu gối khuỵu vào trong, hai chân dài không đều" },
  { key: 'load', kind: 'extrinsic', name: "Sai sót trong tập luyện", why: "quá nhiều, quá sớm: tải tăng đột ngột" },
  { key: 'surface', kind: 'extrinsic', name: "Mặt phẳng", why: "mặt đất cứng, không bằng phẳng hoặc trơn trượt" },
  { key: 'equip', kind: 'extrinsic', name: "Dụng cụ", why: "giày mòn, đồ bảo hộ không vừa" },
  { key: 'weather', kind: 'extrinsic', name: "Môi trường", why: "nóng, lạnh, mưa, thiếu ánh sáng" },
  { key: 'contact', kind: 'extrinsic', name: "Những người chơi khác", why: "va chạm, chơi xấu, đối thủ chênh lệch sức" },
  { key: 'coach', kind: 'extrinsic', name: "Huấn luyện và luật chơi", why: "kĩ thuật được dạy kém, luật không được thực thi" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "Bệnh lí gân", ex: "gân Achilles hoặc gân bánh chè ở người chạy và người nhảy" },
  { name: "Gãy xương do mỏi", ex: "xương chày hoặc xương bàn chân sau khi quãng đường chạy tăng đột ngột" },
  { name: "Hội chứng căng quá mức xương chày trong", ex: "\"đau ống chân\"" },
  { name: "Đau mỏm trên lồi cầu ngoài", ex: "\"khuỷu tay tennis\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "Bong gân", tissue: "dây chằng (nối xương với xương)", ex: "cổ chân bị lật vào trong làm căng dây chằng sên mác trước" },
  { key: 'strain', name: "Căng cơ", tissue: "cơ hoặc gân", ex: "cơ đùi sau bị kéo căng khi chạy nước rút" },
  { key: 'contusion', name: "Dập cơ", tissue: "cơ, do một cú va chạm trực tiếp", ex: "một \"cú đầu gối vào đùi\" gây tê liệt chân" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "bị kéo căng, rách vi thể; đau nhẹ, khớp vẫn vững" },
  { g: 'II', torn: 0.5, is: "rách một phần; sưng, bầm, mất một phần chức năng" },
  { g: 'III', torn: 1, is: "đứt hoàn toàn; thường ít đau hơn độ II, nhưng mất vững và mất chức năng" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "Ngang", is: "cắt ngang xương; do một cú va chạm trực tiếp" },
  { key: 'oblique', name: "Chéo", is: "nghiêng một góc qua thân xương" },
  { key: 'spiral', name: "Đường xoắn ốc", is: "xoắn quanh thân xương; do lực xoắn (bàn chân bị kẹt, cố định ván trượt tuyết)" },
  { key: 'comminuted', name: "Vỡ vụn", is: "ba mảnh vỡ trở lên; do va đập năng lượng cao" },
  { key: 'greenstick', name: "Gãy cành tươi", is: "cong và nứt ở một bên; xương trẻ, dẻo" },
  { key: 'avulsion', name: "Bong mảnh xương", is: "gân hoặc dây chằng kéo bật một mảnh xương ra" },
  { key: 'stress', name: "Căng thẳng", is: "một vết nứt nhỏ như sợi tóc do chịu tải lặp lại; chấn thương do quá tải" },
];
export const OPEN_CLOSED = { closed: "da còn nguyên vẹn", open: "xương xuyên qua da: có nguy cơ nhiễm trùng" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["tiếp đất khi đầu gối gần như thẳng", "đầu gối đổ vào trong (valgus)", "đổi hướng hoặc xoay người trên bàn chân đã đặt cố định", "giảm tốc đột ngột"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "Hoạt động trong giới hạn triệu chứng", is: "các hoạt động hằng ngày không làm triệu chứng nặng thêm" },
  { step: 2, name: "Bài tập aerobic", is: "nhẹ, rồi vừa: đi bộ, đạp xe tại chỗ" },
  { step: 3, name: "Bài tập riêng cho môn thể thao của cá nhân", is: "bài tập chạy hoặc trượt băng tách khỏi đội, không có va chạm vào đầu" },
  { step: 4, name: "Các bài tập luyện không va chạm", is: "bài tập nặng hơn, chuyền bóng; có thể thêm tập sức mạnh" },
  { step: 5, name: "Buổi tập va chạm hoàn toàn", is: "sau khi được bác sĩ cho phép" },
  { step: 6, name: "Trở lại thi đấu", is: "thi đấu bình thường" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["đau đầu hoặc \"cảm giác nặng trong đầu\"", "chóng mặt, rối loạn thăng bằng", "lú lẫn, cảm giác \"như trong sương mù\"", 'nausea', "nhìn mờ, nhạy cảm với ánh sáng", "mất ý thức (ở một số ít trường hợp)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "Làm nóng cơ thể", is: "5–10 phút vận động aerobic nhẹ: nhịp tim, lưu lượng máu và nhiệt độ cơ tăng lên" },
  { name: "Vận động khớp", is: "các động tác giãn cơ động qua các biên độ mà môn thể thao sử dụng" },
  { name: "Riêng cho môn thể thao", is: "bài tập và các pha tăng tốc ngắn với cường độ tăng dần" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "vùng nguy hiểm: nguy cơ chấn thương tăng mạnh" : r > ZONE.hi ? "trên mức lí tưởng" : r >= ZONE.lo ? "mức lí tưởng" : "chuẩn bị chưa đủ: tải quá ít";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "Bảo vệ"], ['R', "Phần còn lại"], ['I', "Băng"], ['C', "Độ nén"], ['E', "Nâng cao"]];
export const POLICE = [['P', "Bảo vệ"], ['OL', "Tải tối ưu"], ['I', "Băng"], ['C', "Độ nén"], ['E', "Nâng cao"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "Viêm", from: 0, peak: 1.5, to: 6, is: "cầm máu, sưng, đau; bạch cầu dọn mảnh vụn" },
  { key: 'prolif', name: "Sửa chữa (tăng sinh)", from: 2, peak: 12, to: 42, is: "mạch máu mới; nguyên bào sợi tạo collagen thành mô sẹo" },
  { key: 'remodel', name: "Tái cấu trúc", from: 21, peak: 120, to: 365, is: "collagen được sắp xếp lại theo các đường chịu lực khi tải trở lại" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "Bảo vệ", is: "kiểm soát đau và sưng; bảo vệ mô đang lành" },
  { name: "Vận động khớp", is: "khôi phục tầm vận động" },
  { name: "Sức mạnh", is: "xây dựng lại sức mạnh, sức bền và cảm giác bản thể (ván thăng bằng)" },
  { name: "Chức năng", is: "chạy, đổi hướng, nhảy: các bài tập đặc thù môn thể thao" },
  { name: "Trở lại thi đấu", is: "tập luyện đầy đủ, rồi thi đấu, khi đạt các tiêu chí" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
