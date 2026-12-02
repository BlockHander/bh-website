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
  { key: 'icf', name: "细胞内液", L: ICF, is: "在细胞内：占体内水分的三分之二" },
  { key: 'isf', name: "组织间液", L: ISF, is: "浸润着细胞：细胞外液的大部分" },
  { key: 'plasma', name: "血浆", L: PLASMA, is: "血液的液体部分：汗液最先从这里取水" },
  { key: 'solids', name: "其他所有设备", L: BM - TBW, is: "蛋白质、脂肪、骨矿物质（以 kg 计，不是升）" },
];

// ---------- daily water balance at rest (OpenStax A&P 2e, fig. 26.9), mL per day ----------
export const IN = [
  { key: 'drink', name: "饮品", mL: 1500 }, { key: 'food', name: "食物中的水", mL: 750 }, { key: 'metab', name: "代谢水", mL: 250 },
];
export const OUT = [
  { key: 'urine', name: "尿液", mL: 1500 }, { key: 'insens', name: "皮肤和肺(不显性)", mL: 700 }, { key: 'sweatd', name: "汗液", mL: 200 }, { key: 'feces', name: "粪便", mL: 100 },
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
  { key: 'carb', name: "碳水化合物", kcal: 4, kJ: 17, store: "肌肉和肝脏中的糖原；血糖", use: "剧烈运动的主要燃料" },
  { key: 'fat', name: "脂肪", kcal: 9, kJ: 37, store: "脂肪组织和肌肉中的甘油三酯", use: "静息时以及长时间轻松运动中的主要燃料" },
  { key: 'protein', name: "蛋白质", kcal: 4, kJ: 17, store: "不作为燃料储存：是肌肉和酶", use: "生长和修复；只提供一小部分能量" },
];
export const MEAL = { carb: 80, fat: 20, protein: 30 };                // grams (hypothetical pasta meal)
export const mealKcal = k => MEAL[k] * MACROS.find(m => m.key === k).kcal;
export const MEAL_KCAL = MACROS.reduce((a, m) => a + mealKcal(m.key), 0);
export const MEAL_KJ = MEAL_KCAL * KJ_PER_KCAL;
export const GRAM_CUBE = 10;                                           // one cube in the figure = 10 g

// ---------- micronutrients (HL) ----------
export const MICRO = [
  { key: 'iron', name: "铁", role: "存在于血红蛋白和肌红蛋白中：运输氧气", low: "贫血：疲劳，耐力下降" },
  { key: 'calcium', name: "钙", role: "骨矿物质；肌肉收缩", low: "骨骼较弱；应力性骨折" },
  { key: 'vitd', name: "维生素 D", role: "钙的吸收；骨骼和肌肉的健康", low: "骨骼较弱；在阳光下由皮肤合成" },
  { key: 'vitb', name: "B 族维生素", role: "能量释放中的辅酶（烟酸生成 NAD，核黄素生成 FAD）", low: "能量代谢受损" },
  { key: 'antiox', name: "维生素 C 和 E", role: 'antioxidants', low: "大剂量补充剂可能削弱训练的效果" },
];

// ---------- fuelling guidelines (Thomas, Erdman and Burke 2016), per kg of body mass ----------
export const ATH = 70;                                                 // kg, the hypothetical athlete
export const CARB_DAY = [
  { load: "轻度(低强度或低技术要求)", g: [3, 5] }, { load: "中度(每天约 1 h)", g: [5, 7] },
  { load: "高(每天 1 到 3 h,中到高强度)", g: [6, 10] }, { load: "很高(每天超过 4 到 5 h)", g: [8, 12] },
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
export const carbAt = d => d < LOAD_FROM ? "每天 5–7 g/kg" : `每天 ${LOADING.g[0]}–${LOADING.g[1]} g/kg`;

// ---------- ATP and the ATP–CP system ----------
export const ATP_STORE_S = 2;                                          // seconds of all-out work from stored ATP
export const PCR_S = [8, 10];                                          // seconds of all-out work from PCr
export const PCR_HALF = 30, PCR_FULL = 3;                              // s to restore half; min to restore nearly all
export const ATP_STEPS = [
  { key: 'split', say: "ATP → ADP + Pi：末端的磷酸脱落，释放的能量驱动肌球蛋白头部" },
  { key: 'pcr', say: "PCr + ADP → ATP + Cr：磷酸肌酸把磷酸基团交给 ADP（肌酸激酶）" },
  { key: 'again', say: "ATP 再次准备好被分解" },
];
export const atpStep = u => u < 0.4 ? 0 : u < 0.8 ? 1 : 2;

// ---------- anaerobic glycolysis ----------
export const GLY = { net: 2, fromGlycogen: 3, made: 4, used: 2 };
export const GLY_STEPS = [
  { key: 'glucose', short: "葡萄糖:6 个碳", say: "葡萄糖（6 个碳）在肌浆中进入糖酵解" },
  { key: 'split', short: "消耗 2 个 ATP;糖被分裂", say: "消耗 2 个 ATP；糖分裂成两个含 3 个碳的半分子" },
  { key: 'pyruvate', short: "生成 4 个 ATP:2 个丙酮酸", say: "生成 4 个 ATP：2 个丙酮酸，净得 2 个 ATP" },
  { key: 'lactate', short: "丙酮酸 → 乳酸(无 O₂)", say: "氧气不足时，丙酮酸变成乳酸，释放出 NAD⁺，使糖酵解继续进行" },
];
export const glyStep = u => Math.min(Math.floor(u * GLY_STEPS.length), GLY_STEPS.length - 1);

// ---------- the aerobic system ----------
export const AERO = { glucose: "30 到 32", palmitate: 106 };
export const AERO_STAGES = [
  { key: 'link', name: "连接反应", where: "线粒体基质", does: "丙酮酸 → 乙酰辅酶 A,释放 CO₂" },
  { key: 'krebs', name: "克雷布斯循环", where: "线粒体基质", does: "乙酰基 → CO₂；NADH 和 FADH₂ 把氢带走" },
  { key: 'etc', name: "电子传递链", where: "内膜(嵴)", does: "生成大部分 ATP；氧接受电子，生成水" },
  { key: 'beta', name: "β-氧化", where: "线粒体基质", does: "脂肪酸被切成乙酰辅酶 A，进入克雷布斯循环" },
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
  { key: 'atpcp', name: "ATP–CP", fuel: 'phosphocreatine', rate: 'fastest', lasts: "约 10 s", by: "无：不产生乳酸", ex: "100 m 短跑、一次跳跃、一次投掷" },
  { key: 'lactic', name: "无氧糖酵解", fuel: "糖原和葡萄糖", rate: 'fast', lasts: "约 10 s 到 2 min", by: "乳酸和 H⁺", ex: "400 m、100 m 游泳" },
  { key: 'aerobic', name: "有氧", fuel: "糖原、葡萄糖、脂肪(以及少量蛋白质)", rate: 'slowest', lasts: "几分钟到几小时", by: "CO₂ 和水", ex: "马拉松、长途自行车骑行" },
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
export const epocPhase = t => t < OX.t0 ? 'rest' : t < OX.t0 + 2 * OX.tauOn ? "氧亏：摄氧量落后于需求" : t < OX.t1 ? "稳态：摄氧量满足需求" : t < OX.t1 + 3 * OX.tauF ? "EPOC 快速成分：PCr 和肌红蛋白 O₂ 得到恢复" : "EPOC 慢速成分：乳酸被清除，体温和心率下降";
