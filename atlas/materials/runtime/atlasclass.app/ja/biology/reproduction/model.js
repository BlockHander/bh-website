// Reproduction model: every number the pages quote and the figure draws. Pure functions; each scene of the figure
// reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
const gauss = (x, m, w) => Math.exp(-(((x - m) / w) ** 2) / 2);

// ---------- the opener: sperm swimming to an egg ----------
export const OPEN = { run: 12, sperm: 9, beats: 6 };

// ---------- D3.1 sexual and asexual ----------
export const MODES = { run: 9 };
export const MODE_STEPS = [
  [0.00, 'parents'],
  [0.25, "無性生殖：コピー。有性生殖：配偶子、各1組ずつ"],
  [0.55, "子：左はクローン、右は新しい組み合わせ"],
];
export const modeStep = c => stepOf(MODE_STEPS, frac(c / MODES.run));

// ---------- D3.1 meiosis halves the chromosome number ----------
export const MEI = { run: 16, pairs: 2 };
export const MEI_STEPS = [
  [0.00, "二倍体細胞：相同染色体2対"],
  [0.15, "相同染色体が対合する（乗換え）"],
  [0.32, "減数分裂I：対が分離する"],
  [0.55, "減数分裂II：染色分体が分離する"],
  [0.78, "4つの一倍体細胞、すべて異なる"],
];
export const meiStep = c => stepOf(MEI_STEPS, frac(c / MEI.run));
export const HUMAN = { n: 23 };
export const COMBOS = 2 ** HUMAN.n;                                   // orientations of 23 pairs, ignoring crossing over
export const ZYGOTES = COMBOS ** 2;
export const combos = n => 2 ** n;

// ---------- D3.1 the reproductive systems ----------
export const MALE = { run: 10, sperm: 10 };
export const SCROTUM = { body: 37, testes: 34.5 };                   // °C, typical
export const FEMALE = { run: 14 };
export const CYCLE_DAYS = 28;
export const OVULATIONS = { from: 13, to: 50 };
export const LIFETIME_EGGS = Math.round((OVULATIONS.to - OVULATIONS.from) * 365.25 / CYCLE_DAYS);

// ---------- D3.1 gametes (approximate sizes, µm) ----------
export const EGG = { d: 110 }, SPERM = { head: [5, 3], length: 55 };
export const EGG_VOL = 4 / 3 * Math.PI * (EGG.d / 2) ** 3;
export const HEAD_VOL = 4 / 3 * Math.PI * (SPERM.head[0] / 2) * (SPERM.head[1] / 2) ** 2;
export const VOL_RATIO = EGG_VOL / HEAD_VOL;
export const GAM = { run: 6 };

// ---------- D3.1 the menstrual cycle: illustrative relative hormone levels (0–1) and endometrium thickness ----------
export const CYC = { run: 28 };                                       // one second a day
const gP = (d, m, w) => gauss(d, m, w) + gauss(d + CYCLE_DAYS, m, w) + gauss(d - CYCLE_DAYS, m, w);   // wraps, so day 28 is day 0
export const fsh = d => 0.25 + 0.35 * gP(d, 1, 3) + 0.35 * gP(d, 13.5, 0.9);
export const lh = d => 0.12 + 0.88 * gP(d, 13.6, 0.75);
export const estradiol = d => 0.12 + 0.85 * gP(d, 12.4, 2.2) + 0.4 * gP(d, 21.5, 3);
export const progesterone = d => 0.04 + 0.92 * gP(d, 21.5, 2.8);
export const ENDO = { low: 1, high: 10 };                              // mm, illustrative
export const endometrium = d => d < 5 ? ENDO.high * (1 - smooth(0, 5, d)) + ENDO.low * smooth(0, 5, d) : d < 14 ? ENDO.low + (7 - ENDO.low) * smooth(5, 14, d) : 7 + (ENDO.high - 7) * smooth(14, 22, d);
export const cycDay = c => frac(c / CYC.run) * CYCLE_DAYS;
export const OVULATION_DAY = 14;
export const phaseOf = d => d < 5 ? 'menstruation' : d < 13 ? "卵胞期" : d < 15.5 ? 'ovulation' : "黄体期";
export const HORMONES = [
  ['FSH', "脳下垂体前葉", "卵胞が成長し、その細胞がエストラジオールを分泌する"],
  ['LH', "脳下垂体前葉", "急増が排卵を引き起こし、卵胞は黄体になる"],
  ['estradiol', "卵胞（卵巣）", "子宮内膜が厚くなる。低い濃度はFSHとLHを抑え、高い濃度は刺激する"],
  ['progesterone', "黄体（卵巣）", "子宮内膜を厚く保ち、FSHとLHを抑える"],
];
// feedback on the pituitary through the cycle: which hormone acts, and how
export const feedbackOf = d => d < 11 ? ['estradiol', 'negative'] : d < 14.5 ? ['estradiol', 'positive'] : ['progesterone', 'negative'];

// ---------- D3.1 fertilization ----------
export const FERT = { run: 12 };
export const FERT_STEPS = [
  [0.00, "精子は輸卵管で卵に達する"],
  [0.18, "先体反応：酵素が透明帯を消化する"],
  [0.40, "膜が融合し、精子の核が入る"],
  [0.55, "表層反応：透明帯が硬くなる"],
  [0.78, "2組の染色体が合わさって二倍体の接合子になる"],
];
export const fertStep = c => stepOf(FERT_STEPS, frac(c / FERT.run));

// ---------- D3.1 IVF: one illustrative cycle ----------
export const IVF = { run: 16, eggs: 12, mature: 9, fertilized: 6, blastocysts: 3, transfer: 1 };
export const IVF_STAGES = [["採取された卵", IVF.eggs], ['mature', IVF.mature], ['fertilized', IVF.fertilized], ["5日目の胚盤胞", IVF.blastocysts], ['transferred', IVF.transfer]];
export const ivfStage = c => Math.min(IVF_STAGES.length - 1, Math.floor(frac(c / IVF.run) * (IVF_STAGES.length + 1)));

// ---------- D3.1 flowers and pollination ----------
export const FLOWER = { run: 12, pollen: 6 };
export const FLOWER_STEPS = [
  [0.00, "別の花の葯から花粉が出ていく"],
  [0.35, "花粉が柱頭に着く"],
  [0.45, "花粉管が花柱を伸びていく"],
  [0.80, "胚珠に入る：受精"],
];
export const flowerStep = c => stepOf(FLOWER_STEPS, frac(c / FLOWER.run));

// ---------- D3.1 seeds and germination ----------
export const SEED = { run: 16 };
export const GERM = { sown: 60, germinated: 47 };
export const GERM_PCT = GERM.germinated / GERM.sown * 100;
export const seedU = c => frac(c / SEED.run);
export const SEED_STEPS = [
  [0.00, "水が吸収され、種子がふくらむ"],
  [0.20, "種皮が裂け、幼根が下へ伸びる"],
  [0.50, "幼芽が上へ伸び、子葉は使い果たされる"],
  [0.85, "葉が開く：光合成が始まる"],
];
export const seedStep = c => stepOf(SEED_STEPS, seedU(c));
export const WING = { run: 4 };                                         // a winged fruit spins down, four times a loop

// ---------- D3.1 HL pregnancy: illustrative hormone levels over 40 weeks (relative) ----------
export const PREG = { run: 16, weeks: 40, hcgPeak: 10, shift: [8, 12] };
export const hcg = w => smooth(2.5, 4.5, w) * gauss(w, PREG.hcgPeak, 3.2) + 0.12 * smooth(16, 22, w);   // from implantation; a low plateau later
export const progP = w => 0.05 + 0.95 * smooth(4, 40, w) ** 1.2;
export const estrogenP = w => 0.03 + 0.97 * smooth(6, 40, w) ** 1.6;
export const pregWeek = c => frac(c / PREG.run) * PREG.weeks;

// ---------- D3.1 HL birth: oxytocin and positive feedback (illustrative) ----------
export const BIRTH = { run: 12, rounds: 4, gain: 1.6 };
export const strength = k => BIRTH.gain ** k;                         // relative contraction strength after k rounds
export const birthRound = c => Math.min(BIRTH.rounds - 1, Math.floor(frac(c / BIRTH.run) * BIRTH.rounds));
