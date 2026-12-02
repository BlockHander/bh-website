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
  { key: 'hypothalamusE', name: "Hipotalamus", makes: "hormon pembebas dan perencat; ADH dan oksitosin", does: "menghubungkan sistem saraf dengan sistem endokrin", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "Kelenjar pituitari", makes: "hormon pertumbuhan, TSH, ACTH, FSH, LH, prolaktin; menyimpan dan membebaskan ADH dan oksitosin", does: "mengawal banyak kelenjar lain", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "Kelenjar pineal", makes: 'melatonin', does: "irama tidur–jaga", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "Kelenjar tiroid", makes: "T₃ dan T₄ (hormon tiroid); kalsitonin", does: "menetapkan kadar metabolisme", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "Kelenjar paratiroid", makes: "hormon paratiroid (PTH)", does: "menaikkan kalsium darah", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "Timus", makes: 'thymosins', does: "sel T matang di sini (paling aktif pada zaman kanak-kanak)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "Kelenjar adrenal", makes: "kortisol, aldosteron; epinefrin dan norepinefrin", does: "tekanan, keseimbangan garam, lawan atau lari", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "Pankreas (pulau Langerhans)", makes: "insulin dan glukagon", does: "mengekalkan glukosa darah dalam julat", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "Gonad", makes: "ovari: estrogen dan progesteron; testis: testosteron", does: "ciri seks; telur dan sperma", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "hormon larut air (peptida) mengikat reseptor pada permukaan sel" : "di dalam, utusan kedua (cAMP) membawa isyarat seterusnya")
  : (u < 0.75 ? "hormon larut lemak (steroid) menyelinap melalui membran" : "ia mengikat reseptor di dalam sel dan mengubah gen yang dibaca");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["Hormon pertumbuhan (GH)", "kebanyakan sel badan", "pertumbuhan; pembinaan protein, penggunaan lemak"], ["Hormon perangsang tiroid (TSH)", 'thyroid', "pembebasan T₃ dan T₄"],
  ["Hormon adrenokortikotropik (ACTH)", "korteks adrenal", "pembebasan kortisol"], ["FSH dan LH", "ovari dan testis", "penghasilan gamet; hormon seks"],
  ["Prolaktin", "kelenjar susu", "penghasilan susu"],
];
export const POSTERIOR = [["Hormon antidiuretik (ADH)", 'kidneys', "penyerapan semula air"], ["Oksitosin", "uterus; kelenjar susu", "kontraksi bersalin; perembesan susu"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["Hipotalamus", "Pituitari", "Tiroid", "Sel badan"];
export const AXIS_H = ['TRH', 'TSH', "T₃ dan T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "berpuasa: glukosa stabil" : insulinAt(t) > 0.05 ? "selepas makan: glukosa meningkat; sel beta membebaskan insulin; sel mengambil glukosa, hati menyimpan glikogen"
  : glucagonAt(t) > 0.05 ? "beberapa jam kemudian: glukosa menurun; sel alfa membebaskan glukagon; hati menguraikan glikogen" : "kembali dalam julat";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "Zona glomerulosa (korteks)", makes: "aldosteron (mineralokortikoid)", does: "buah pinggang mengekalkan Na⁺ dan air, kehilangan K⁺" },
  { key: 'fasc', name: "Zona fasikulata (korteks)", makes: "kortisol (glukokortikoid)", does: "tekanan jangka panjang: menaikkan glukosa darah, meredakan keradangan" },
  { key: 'retic', name: "Zona retikularis (korteks)", makes: 'androgens', does: "sejumlah kecil hormon seks" },
  { key: 'medulla', name: "Medula adrenal", makes: "epinefrin dan norepinefrin", does: "tekanan jangka pendek: lawan atau lari, beberapa saat selepas isyarat simpatetik" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "hari 1–5: haid; lapisan dinding dibuang" : d < OVULATE - 0.6 ? "fasa folikel: folikel membesar, estrogen meningkat, lapisan dinding dibina semula"
  : d < OVULATE + 0.8 ? "lonjakan LH: ovulasi, kira-kira hari 14" : "fasa luteal: korpus luteum menghasilkan progesteron; lapisan dinding sedia";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["sperma sampai kepada ovum dalam tiub uterus", "satu sperma bergabung dengan ovum: zigot", "pembelahan: 2 sel", "pembelahan: 4 sel", "pembelahan: 8 sel, kemudian bebola sel (morula)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
