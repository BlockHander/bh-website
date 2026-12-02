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
  { key: 'kidneys', name: "Ginjal", does: "menyaring darah dan membuat urine" }, { key: 'ureters', name: "Ureter", does: "mengalirkan urine ke kandung kemih dengan gerak peristaltik" },
  { key: 'bladder', name: "Kandung kemih", does: "menyimpan urine" }, { key: 'urethra', name: "Uretra", does: "mengalirkan urine keluar dari tubuh" },
];
export const JOBS = ["membuang sisa seperti urea, kreatinin, dan asam urat", "mengatur volume dan kadar garam darah, dan dengan demikian tekanan darah", "membantu menjaga pH darah dalam kisaran normal", "membuat hormon: eritropoietin (sel darah merah), renin (tekanan darah), dan mengaktifkan vitamin D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "Glomerulus", does: "jalinan kapiler: darah disaring di sini" },
  { key: 'capsule', name: "Kapsul glomerulus (Bowman)", does: "menampung filtrat" },
  { key: 'pct', name: "Tubulus kontortus proksimal", does: "mereabsorpsi sebagian besar air dan garam, serta hampir semua glukosa dan asam amino" },
  { key: 'loop', name: "Lengkung nefron (Henle)", does: "menukik ke medula: membuat medula asin sehingga air dapat ditarik keluar" },
  { key: 'dct', name: "Tubulus kontortus distal", does: "menyetel Na⁺, K⁺, Ca²⁺, dan pH, di bawah pengaruh hormon" },
  { key: 'duct', name: "Duktus koligens", does: "reabsorpsi air terakhir, diatur oleh ADH" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["Air, ion, glukosa, asam amino, urea", "ya: cukup kecil"], ["Protein plasma (albumin)", "hampir tidak ada: terlalu besar"], ["Sel darah", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["setelah tubulus proksimal", 0.35], ["setelah lengkung", 0.2], ["setelah tubulus distal", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "Tekanan atau volume darah turun", say: "dirasakan oleh sel jukstaglomerulus ginjal" },
  { key: 'renin', name: "Renin (dari ginjal)", say: "mengubah angiotensinogen (dari hati) menjadi angiotensin I" },
  { key: 'ace', name: "ACE (kebanyakan di paru-paru)", say: "mengubah angiotensin I menjadi angiotensin II" },
  { key: 'ang2', name: "Angiotensin II", say: "menyempitkan pembuluh darah; memicu aldosteron, ADH, dan rasa haus" },
  { key: 'aldo', name: "Aldosteron (korteks adrenal)", say: "ginjal menahan Na⁺, dan air mengikutinya" },
  { key: 'upbp', name: "Tekanan dan volume darah naik", say: "umpan balik negatif: pelepasan renin menurun" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "normal: 20 bikarbonat untuk setiap asam karbonat" : u < 0.45 ? "asam bertambah (seperti saat olahraga berat): bikarbonat menyerap H⁺, rasionya turun" : u < 0.85 ? "paru-paru membuang CO₂ dalam hitungan menit; ginjal mengeluarkan H⁺ dan membuat bikarbonat dalam hitungan jam sampai hari" : "kembali ke rentang normal";
