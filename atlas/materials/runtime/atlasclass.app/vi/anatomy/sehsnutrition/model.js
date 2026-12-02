// Nutrition and energy systems: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 24 and 26: body water, daily water balance, energy per gram, ATP yields);
// fuelling guidance is the joint sports-nutrition position stand (Thomas, Erdman and Burke, ACSM/AND/DC, 2016);
// the energy-system shares are the approximate values reviewed by Gastin (Sports Medicine, 2001). The athlete's
// weigh-in, meal, step test and oxygen trace are hypothetical, and the text says so; the glycogen and gut scenes are
// illustrations of the textbook pattern. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { body: 16, balance: 16, sweat: 12, cell: 16, macros: 15, gut: 12, glycogen: 14, atp: 12, glyco: 15, aerobic: 12, share: 16, lactate: 14, epoc: 16 };
export const STILL = { body: 15, balance: 13, sweat: 10, cell: 6, macros: 13, gut: 5, glycogen: 12.5, atp: 3.6, glyco: 11, aerobic: 5, share: 7.5, lactate: 11, epoc: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
// a number for the text: fixed places, a real minus
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- body water: a hypothetical 70 kg adult, about 60% water; two thirds inside cells ----------
export const BM = 70, TBW_FRAC = 0.6;
export const TBW = BM * TBW_FRAC, ICF = TBW * 2 / 3, ECF = TBW / 3, PLASMA = ECF * 0.2, ISF = ECF - PLASMA;
export const COMPART = [
  { key: 'icf', name: "Dịch nội bào", L: ICF, is: "bên trong các tế bào: hai phần ba lượng nước cơ thể" },
  { key: 'isf', name: "Dịch kẽ", L: ISF, is: "bao quanh các tế bào: phần lớn dịch ngoại bào" },
  { key: 'plasma', name: "Huyết tương", L: PLASMA, is: "phần lỏng của máu: nơi mồ hôi được lấy nước đầu tiên" },
  { key: 'solids', name: "Mọi thứ khác", L: BM - TBW, is: "protein, chất béo, khoáng chất của xương (kg, không phải lít)" },
];

// ---------- daily water balance at rest (OpenStax A&P 2e, fig. 26.9), mL per day ----------
export const IN = [
  { key: 'drink', name: "Đồ uống", mL: 1500 }, { key: 'food', name: "Nước trong thức ăn", mL: 750 }, { key: 'metab', name: "Nước chuyển hóa", mL: 250 },
];
export const OUT = [
  { key: 'urine', name: "Nước tiểu", mL: 1500 }, { key: 'insens', name: "Da và phổi (mất nước không nhận biết)", mL: 700 }, { key: 'sweatd', name: "Mồ hôi", mL: 200 }, { key: 'feces', name: "Phân", mL: 100 },
];
export const IN_TOT = IN.reduce((a, x) => a + x.mL, 0), OUT_TOT = OUT.reduce((a, x) => a + x.mL, 0);
export const pct = (x, tot) => Math.round(100 * x / tot);

// ---------- sweat rate from a weigh-in (hypothetical run) ----------
// sweat lost = mass lost + fluid drunk − urine passed (1 kg of body mass ≈ 1 L of water)
export const RUNW = { pre: 70.0, post: 68.8, drink: 0.75, urine: 0.15, hours: 1.5, naSweat: 40 };
export const MASS_LOSS = RUNW.pre - RUNW.post;
export const SWEAT_L = MASS_LOSS + RUNW.drink - RUNW.urine;
export const SWEAT_RATE = SWEAT_L / RUNW.hours;
export const LOSS_PCT = 100 * MASS_LOSS / RUNW.pre;
export const NA_MMOL = RUNW.naSweat * SWEAT_L, NA_MG = NA_MMOL * 23;   // sodium: 23 mg per mmol
export const REPLACE = [1.25, 1.5];                                    // L to drink per kg lost, after exercise
export const DEHYD_PCT = 2;                                            // % of body mass lost: endurance performance falls
export const sweatAt = u => smooth(0.06, 0.7, u) * (1 - smooth(0.86, 0.98, u));   // share of the run done, for the figure

// ---------- plasma sodium and a cell's volume (an ideal osmometer: volume ∝ 1 / outside concentration) ----------
export const NA = { normal: 140, lo: 135, hi: 145, severe: 125, dehyd: 150 };
export const naAt = u => NA.normal + (NA.dehyd - NA.normal) * Math.sin(Math.PI * smooth(0.06, 0.44, u)) - (NA.normal - NA.severe) * Math.sin(Math.PI * smooth(0.56, 0.94, u));
export const cellVol = na => NA.normal / na;

// ---------- macronutrients: energy per gram; a hypothetical meal ----------
export const KJ_PER_KCAL = 4.184;
export const MACROS = [
  { key: 'carb', name: "Carbohydrate", kcal: 4, kJ: 17, store: "glycogen ở cơ và gan; glucose máu", use: "nhiên liệu chính cho tập luyện cường độ cao" },
  { key: 'fat', name: "Chất béo", kcal: 9, kJ: 37, store: "triglyceride trong mô mỡ và cơ", use: "nhiên liệu chính khi nghỉ và trong vận động nhẹ, kéo dài" },
  { key: 'protein', name: "Protein", kcal: 4, kJ: 17, store: "không có kho dự trữ làm nhiên liệu: cơ và enzyme", use: "tăng trưởng và sửa chữa; một phần nhỏ năng lượng" },
];
export const MEAL = { carb: 80, fat: 20, protein: 30 };                // grams (hypothetical pasta meal)
export const mealKcal = k => MEAL[k] * MACROS.find(m => m.key === k).kcal;
export const MEAL_KCAL = MACROS.reduce((a, m) => a + mealKcal(m.key), 0);
export const MEAL_KJ = MEAL_KCAL * KJ_PER_KCAL;
export const GRAM_CUBE = 10;                                           // one cube in the figure = 10 g

// ---------- micronutrients (HL) ----------
export const MICRO = [
  { key: 'iron', name: "Sắt", role: "trong hemoglobin và myoglobin: vận chuyển oxygen", low: "thiếu máu: mệt mỏi, sức bền thấp hơn" },
  { key: 'calcium', name: "Calcium", role: "khoáng của xương; sự co cơ", low: "xương yếu hơn; gãy xương do mỏi" },
  { key: 'vitd', name: "Vitamin D", role: "hấp thụ calcium; sức khỏe xương và cơ", low: "xương yếu hơn; được tạo ra ở da dưới ánh nắng" },
  { key: 'vitb', name: "Các vitamin B", role: "các coenzyme trong giải phóng năng lượng (NAD từ niacin, FAD từ riboflavin)", low: "chuyển hóa năng lượng bị suy giảm" },
  { key: 'antiox', name: "Vitamin C và E", role: 'antioxidants', low: "thực phẩm bổ sung liều cao có thể làm giảm hiệu quả tập luyện" },
];

// ---------- fuelling guidelines (Thomas, Erdman and Burke 2016), per kg of body mass ----------
export const ATH = 70;                                                 // kg, the hypothetical athlete
export const CARB_DAY = [
  { load: "nhẹ (cường độ thấp hoặc thiên về kĩ năng)", g: [3, 5] }, { load: "vừa phải (khoảng 1 giờ mỗi ngày)", g: [5, 7] },
  { load: "cao (1 đến 3 giờ mỗi ngày, vừa đến cao)", g: [6, 10] }, { load: "rất cao (trên 4 đến 5 giờ mỗi ngày)", g: [8, 12] },
];
export const LOADING = { g: [10, 12], hours: [36, 48], event: 90 };   // g/kg/day for 36–48 h before events over 90 min
export const LOAD_G = LOADING.g[0] * ATH, LOAD_KCAL = LOAD_G * 4;
export const PRE = { g: [1, 4], h: [1, 4] };                           // pre-event meal, g/kg, 1–4 h before
export const DURING = { g: [30, 60], long: 90, longH: 2.5 };           // g per hour; up to 90 g/h past 2.5 h
export const RECOVER = { g: [1.0, 1.2], h: 4 };                        // g/kg/h for the first 4 h
export const PROTEIN = { day: [1.2, 2.0], dose: 0.3 };                 // g/kg/day; g/kg per dose after exercise
export const PROT_DOSE = PROTEIN.dose * ATH;
// muscle glycogen relative to a normal diet over the week before a race (illustrative)
// days into the race week (race on day 7): taper training on a normal diet, then 36 h of loading
export const DAYS = 7, LOAD_FROM = DAYS - LOADING.hours[0] / 24, PEAK_X = 1.8;
export const glyAt = d => d < LOAD_FROM ? 1 - 0.12 * Math.sin(Math.PI * d / LOAD_FROM) ** 2 : 1 + (PEAK_X - 1) * smooth(LOAD_FROM, DAYS, d);
export const carbAt = d => d < LOAD_FROM ? "5–7 g/kg mỗi ngày" : `${LOADING.g[0]}–${LOADING.g[1]} g/kg mỗi ngày`;

// ---------- ATP and the ATP–CP system ----------
export const ATP_STORE_S = 2;                                          // seconds of all-out work from stored ATP
export const PCR_S = [8, 10];                                          // seconds of all-out work from PCr
export const PCR_HALF = 30, PCR_FULL = 3;                              // s to restore half; min to restore nearly all
export const ATP_STEPS = [
  { key: 'split', say: "ATP → ADP + Pi: nhóm phosphate cuối tách ra và năng lượng cung cấp cho đầu myosin" },
  { key: 'pcr', say: "PCr + ADP → ATP + Cr: phosphocreatine trao nhóm phosphate cho ADP (creatine kinase)" },
  { key: 'again', say: "lại có ATP, sẵn sàng để bị tách" },
];
export const atpStep = u => u < 0.4 ? 0 : u < 0.8 ? 1 : 2;

// ---------- anaerobic glycolysis ----------
export const GLY = { net: 2, fromGlycogen: 3, made: 4, used: 2 };
export const GLY_STEPS = [
  { key: 'glucose', short: "glucose: 6 carbon", say: "glucose (6 carbon) đi vào đường phân trong tế bào chất của cơ" },
  { key: 'split', short: "tiêu tốn 2 ATP; phân tử đường tách đôi", say: "2 ATP bị tiêu tốn; đường tách thành hai nửa 3 carbon" },
  { key: 'pyruvate', short: "tạo ra 4 ATP: 2 pyruvate", say: "4 ATP được tạo ra: 2 pyruvate, thu ròng 2 ATP" },
  { key: 'lactate', short: "pyruvate → lactate (không có O₂)", say: "khi thiếu oxygen, pyruvate trở thành lactate, giải phóng NAD⁺ để đường phân tiếp tục" },
];
export const glyStep = u => Math.min(Math.floor(u * GLY_STEPS.length), GLY_STEPS.length - 1);

// ---------- the aerobic system ----------
export const AERO = { glucose: "30 đến 32", palmitate: 106 };
export const AERO_STAGES = [
  { key: 'link', name: "Phản ứng nối", where: "chất nền ti thể", does: "pyruvate → acetyl CoA, giải phóng CO₂" },
  { key: 'krebs', name: "Chu trình Krebs", where: "chất nền ti thể", does: "các nhóm acetyl → CO₂; NADH và FADH₂ mang hydrogen đi tiếp" },
  { key: 'etc', name: "Chuỗi truyền electron", where: "màng trong (các mào)", does: "tạo ra nhiều ATP nhất; oxygen nhận electron, tạo thành nước" },
  { key: 'beta', name: "Oxi hóa beta", where: "chất nền ti thể", does: "acid béo được cắt thành acetyl CoA cho chu trình Krebs" },
];

// ---------- the share of energy from aerobic and anaerobic systems in all-out efforts (Gastin 2001, approx.) ----------
export const GASTIN = [[10, 6], [15, 12], [20, 18], [30, 27], [45, 37], [60, 45], [75, 51], [90, 56], [120, 63], [180, 73], [240, 79]];
export const aerobicPct = t => {
  const G = GASTIN; if (t <= G[0][0]) return G[0][1] * t / G[0][0];
  for (let i = 1; i < G.length; i++) if (t <= G[i][0]) return G[i - 1][1] + (G[i][1] - G[i - 1][1]) * (t - G[i - 1][0]) / (G[i][0] - G[i - 1][0]);
  return G[G.length - 1][1];
};
export const CROSS = (() => { const G = GASTIN, i = G.findIndex(g => g[1] >= 50); return G[i - 1][0] + (50 - G[i - 1][1]) * (G[i][0] - G[i - 1][0]) / (G[i][1] - G[i - 1][1]); })();
export const SPAN = 240;
export const WORKED_T = 50;                                            // a hypothetical 50 s all-out effort
export const SYSTEMS = [
  { key: 'atpcp', name: "ATP–CP", fuel: 'phosphocreatine', rate: 'fastest', lasts: "khoảng 10 giây", by: "không có: không tạo lactate", ex: "chạy nước rút 100 m, một cú nhảy, một cú ném" },
  { key: 'lactic', name: "Đường phân kị khí", fuel: "glycogen và glucose", rate: 'fast', lasts: "khoảng 10 giây đến 2 phút", by: "lactate và H⁺", ex: "chạy 400 m, bơi 100 m" },
  { key: 'aerobic', name: "Hiếu khí", fuel: "glycogen, glucose, chất béo (một ít protein)", rate: 'slowest', lasts: "từ vài phút đến vài giờ", by: "CO₂ và nước", ex: "chạy marathon, một chặng đạp xe dài" },
];

// ---------- HL: lactate inflection point from a step test (hypothetical runner) ----------
export const STAGES = [8, 9, 10, 11, 12, 13, 14, 15, 16];             // km/h, one stage each
export const lacAt = v => 0.9 + 0.08 * Math.exp(0.55 * (v - 8));       // blood lactate, mmol/L
export const LAC = STAGES.map(v => +lacAt(v).toFixed(1));
export const LIP_RISE = 1;                                             // one rule: first stage ≥ 1 mmol/L above baseline
export const LIP_I = LAC.findIndex(l => l >= LAC[0] + LIP_RISE), LIP_V = STAGES[LIP_I];
export const OBLA = 4, OBLA_V = 8 + Math.log((OBLA - 0.9) / 0.08) / 0.55;

// ---------- HL: oxygen deficit and EPOC (hypothetical 6 min of steady running) ----------
export const OX = { rest: 0.3, steady: 2.5, t0: 1, t1: 7, tauOn: 0.5, fast: 0.85, tauF: 0.5, tauS: 5, end: 24 };
export const vo2At = t => {
  const { rest, steady, t0, t1, tauOn, fast, tauF, tauS } = OX;
  if (t < t0) return rest;
  const on = tm => rest + (steady - rest) * (1 - Math.exp(-(tm - t0) / tauOn));
  if (t < t1) return on(t);
  const d = on(t1) - rest, x = t - t1;
  return rest + d * (fast * Math.exp(-x / tauF) + (1 - fast) * Math.exp(-x / tauS));
};
export const needAt = t => t >= OX.t0 && t < OX.t1 ? OX.steady : OX.rest;
const integ = (g, a, b, n = 4000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h) * h; return s; };
export const DEFICIT = integ(t => OX.steady - vo2At(t), OX.t0, OX.t1);
export const EPOC = integ(t => vo2At(t) - OX.rest, OX.t1, OX.end);
export const EPOC_FAST = integ(t => (vo2At(OX.t1) - OX.rest) * OX.fast * Math.exp(-(t - OX.t1) / OX.tauF), OX.t1, OX.end);
export const EPOC_SLOW = EPOC - EPOC_FAST;
export const epocPhase = t => t < OX.t0 ? 'rest' : t < OX.t0 + 2 * OX.tauOn ? "thiếu hụt oxygen: lượng hấp thụ chậm hơn nhu cầu" : t < OX.t1 ? "trạng thái ổn định: lượng hấp thụ đáp ứng nhu cầu" : t < OX.t1 + 3 * OX.tauF ? "EPOC, thành phần nhanh: PCr và O₂ của myoglobin được phục hồi" : "EPOC, thành phần chậm: lactate được thải, nhiệt và nhịp tim giảm";
