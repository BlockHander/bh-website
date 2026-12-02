// Kidneys and fluid balance: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 25–26): GFR about 125 mL/min in men (105 in women), about 180 L of filtrate
// a day in men, 99% of it reabsorbed; urine 1–2 L a day (at least about 500 mL to clear wastes); glucose almost 100%
// reabsorbed in the proximal convoluted tubule; urine pH 4.5–8.0; bicarbonate and carbonic acid 20 to 1 in blood at
// normal pH. The normal arterial pH, 7.35–7.45, and carbonic acid's pKa of 6.1 are the standard clinical values. Each
// scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { organs: 16, nephron: 18, filter: 6, reabs: 8, adh: 12, raas: 24, ph: 12 };
export const STILL = { organs: 2, nephron: 1, filter: 3, reabs: 4.5, adh: 3, raas: 13, ph: 1 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the urinary organs ----------
export const ORGANS = [
  { key: 'kidneys', name: "Thận", does: "lọc máu và tạo nước tiểu" }, { key: 'ureters', name: "Niệu quản", does: "dẫn nước tiểu xuống bàng quang nhờ nhu động" },
  { key: 'bladder', name: "Bàng quang", does: "chứa nước tiểu" }, { key: 'urethra', name: "Niệu đạo", does: "dẫn nước tiểu ra khỏi cơ thể" },
];
export const JOBS = ["loại bỏ các chất thải như urea, creatinine và acid uric", "điều chỉnh thể tích và lượng muối của máu, và do đó điều chỉnh huyết áp", "giúp giữ pH máu trong giới hạn", "tạo hormone: erythropoietin (hồng cầu), renin (huyết áp), và hoạt hóa vitamin D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "Cầu thận", does: "một búi mao mạch: máu được lọc ở đây" },
  { key: 'capsule', name: "Bao cầu thận (bao Bowman)", does: "đón nhận dịch lọc" },
  { key: 'pct', name: "Ống lượn gần", does: "tái hấp thu phần lớn nước và muối, và gần như toàn bộ glucose và amino acid" },
  { key: 'loop', name: "Quai nephron (quai Henle)", does: "đi sâu vào tủy thận: làm tủy mặn lên để nước có thể bị hút ra" },
  { key: 'dct', name: "Ống lượn xa", does: "tinh chỉnh Na⁺, K⁺, Ca²⁺ và pH, dưới tác động của hormone" },
  { key: 'duct', name: "Ống góp", does: "tái hấp thu nước lần cuối, do ADH quyết định" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["Nước, ion, glucose, amino acid, urea", "có: đủ nhỏ"], ["Protein huyết tương (albumin)", "gần như không: quá lớn"], ["Tế bào máu", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["sau ống lượn gần", 0.35], ["sau quai", 0.2], ["sau ống lượn xa", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "Huyết áp hoặc thể tích máu giảm", say: "được các tế bào cạnh cầu thận của thận cảm nhận" },
  { key: 'renin', name: "Renin (từ thận)", say: "biến angiotensinogen (từ gan) thành angiotensin I" },
  { key: 'ace', name: "ACE (chủ yếu ở phổi)", say: "biến angiotensin I thành angiotensin II" },
  { key: 'ang2', name: "Angiotensin II", say: "làm co mạch máu; kích thích aldosterone, ADH và cảm giác khát" },
  { key: 'aldo', name: "Aldosterone (vỏ thượng thận)", say: "thận giữ lại Na⁺, và nước đi theo" },
  { key: 'upbp', name: "Huyết áp và thể tích máu tăng", say: "điều hòa ngược âm tính: renin được tiết ít đi" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "bình thường: 20 bicarbonate cho mỗi carbonic acid" : u < 0.45 ? "thêm acid (như khi tập nặng): bicarbonate hấp thụ H⁺, tỉ lệ giảm" : u < 0.85 ? "phổi thải CO₂ trong vài phút; thận thải H⁺ và tạo bicarbonate trong vài giờ đến vài ngày" : "trở lại bình thường";
