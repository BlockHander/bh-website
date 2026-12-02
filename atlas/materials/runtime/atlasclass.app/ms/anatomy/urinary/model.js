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
  { key: 'kidneys', name: "Buah pinggang", does: "menapis darah dan menghasilkan air kencing" }, { key: 'ureters', name: "Ureter", does: "membawa air kencing ke pundi kencing melalui peristalsis" },
  { key: 'bladder', name: "Pundi kencing", does: "menyimpan air kencing" }, { key: 'urethra', name: "Uretra", does: "membawa air kencing keluar dari badan" },
];
export const JOBS = ["menyingkirkan bahan buangan seperti urea, kreatinina dan asid urik", "menetapkan isi padu dan kandungan garam darah, dan juga tekanan darah", "membantu mengekalkan pH darah dalam julat", "menghasilkan hormon: eritropoietin (sel darah merah), renin (tekanan darah), dan mengaktifkan vitamin D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "Glomerulus", does: "jalinan kapilari: darah ditapis di sini" },
  { key: 'capsule', name: "Kapsul glomerulus (Bowman)", does: "menangkap filtrat" },
  { key: 'pct', name: "Tubul berlingkar proksimal", does: "menyerap semula kebanyakan air dan garam, dan hampir semua glukosa dan asid amino" },
  { key: 'loop', name: "Sengkang nefron (Henle)", does: "menjunam ke dalam medula: menjadikan medula masin supaya air boleh ditarik keluar" },
  { key: 'dct', name: "Tubul berlingkar distal", does: "melaraskan Na⁺, K⁺, Ca²⁺ dan pH dengan halus, di bawah kawalan hormon" },
  { key: 'duct', name: "Duktus pengumpul", does: "penyerapan semula air yang terakhir, ditetapkan oleh ADH" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["Air, ion, glukosa, asid amino, urea", "ya: cukup kecil"], ["Protein plasma (albumin)", "hampir tiada: terlalu besar"], ["Sel darah", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["selepas tubul proksimal", 0.35], ["selepas sengkang", 0.2], ["selepas tubul distal", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "Tekanan atau isi padu darah jatuh", say: "dikesan oleh sel jukstaglomerulus buah pinggang" },
  { key: 'renin', name: "Renin (daripada buah pinggang)", say: "menukarkan angiotensinogen (daripada hati) menjadi angiotensin I" },
  { key: 'ace', name: "ACE (kebanyakannya dalam paru-paru)", say: "menukarkan angiotensin I menjadi angiotensin II" },
  { key: 'ang2', name: "Angiotensin II", say: "menyempitkan salur darah; mencetuskan aldosteron, ADH dan dahaga" },
  { key: 'aldo', name: "Aldosteron (korteks adrenal)", say: "buah pinggang mengekalkan Na⁺, dan air mengikutinya" },
  { key: 'upbp', name: "Tekanan dan isi padu darah naik", say: "suap balik negatif: pembebasan renin jatuh" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "biasa: 20 bikarbonat bagi setiap asid karbonik" : u < 0.45 ? "asid ditambah (seperti semasa senaman berat): bikarbonat menyerap H⁺, nisbah jatuh" : u < 0.85 ? "paru-paru menghembus keluar CO₂ dalam beberapa minit; buah pinggang mengeluarkan H⁺ dan menghasilkan bikarbonat dalam beberapa jam hingga hari" : "kembali dalam julat";
