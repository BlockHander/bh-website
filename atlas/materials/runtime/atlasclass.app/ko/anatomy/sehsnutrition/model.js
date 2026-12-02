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
  { key: 'icf', name: "세포내액", L: ICF, is: "세포 안: 체수분의 3분의 2" },
  { key: 'isf', name: "간질액", L: ISF, is: "세포를 둘러쌈: 세포외액의 대부분" },
  { key: 'plasma', name: "혈장", L: PLASMA, is: "혈액의 액체 부분: 땀이 가장 먼저 끌어 쓰는 곳" },
  { key: 'solids', name: "그 밖의 모든 것", L: BM - TBW, is: "단백질, 지방, 뼈의 무기질(리터가 아니라 kg)" },
];

// ---------- daily water balance at rest (OpenStax A&P 2e, fig. 26.9), mL per day ----------
export const IN = [
  { key: 'drink', name: "음료", mL: 1500 }, { key: 'food', name: "음식 속의 물", mL: 750 }, { key: 'metab', name: "대사로 생기는 물", mL: 250 },
];
export const OUT = [
  { key: 'urine', name: "소변", mL: 1500 }, { key: 'insens', name: "피부와 폐(불감 증발)", mL: 700 }, { key: 'sweatd', name: "땀", mL: 200 }, { key: 'feces', name: "대변", mL: 100 },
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
  { key: 'carb', name: "탄수화물", kcal: 4, kJ: 17, store: "근육과 간의 글리코겐, 혈당", use: "격렬한 운동의 주된 연료" },
  { key: 'fat', name: "지방", kcal: 9, kJ: 37, store: "지방 조직과 근육의 중성지방", use: "안정 시와 길고 편한 운동에서의 주 연료" },
  { key: 'protein', name: "단백질", kcal: 4, kJ: 17, store: "연료로 저장되지 않음: 근육과 효소", use: "성장과 회복, 에너지에서 차지하는 몫은 작음" },
];
export const MEAL = { carb: 80, fat: 20, protein: 30 };                // grams (hypothetical pasta meal)
export const mealKcal = k => MEAL[k] * MACROS.find(m => m.key === k).kcal;
export const MEAL_KCAL = MACROS.reduce((a, m) => a + mealKcal(m.key), 0);
export const MEAL_KJ = MEAL_KCAL * KJ_PER_KCAL;
export const GRAM_CUBE = 10;                                           // one cube in the figure = 10 g

// ---------- micronutrients (HL) ----------
export const MICRO = [
  { key: 'iron', name: "철", role: "헤모글로빈과 미오글로빈 속에서 산소를 운반함", low: "빈혈: 피로, 지구력 저하" },
  { key: 'calcium', name: "칼슘", role: "뼈의 무기질, 근육 수축", low: "약해진 뼈, 피로 골절" },
  { key: 'vitd', name: "비타민 D", role: "칼슘 흡수, 뼈와 근육의 건강", low: "약해진 뼈, 햇빛을 받은 피부에서 만들어짐" },
  { key: 'vitb', name: "비타민 B군", role: "에너지 방출의 보조 효소(니아신의 NAD, 리보플라빈의 FAD)", low: "손상된 에너지 대사" },
  { key: 'antiox', name: "비타민 C와 E", role: 'antioxidants', low: "고용량 보충제는 훈련 효과를 무디게 할 수 있음" },
];

// ---------- fuelling guidelines (Thomas, Erdman and Burke 2016), per kg of body mass ----------
export const ATH = 70;                                                 // kg, the hypothetical athlete
export const CARB_DAY = [
  { load: "가벼움(낮은 강도 또는 기술 위주)", g: [3, 5] }, { load: "보통(하루 약 1 h)", g: [5, 7] },
  { load: "높음(하루 1 h에서 3 h, 보통에서 높음)", g: [6, 10] }, { load: "매우 높음(하루 4 h에서 5 h 초과)", g: [8, 12] },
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
export const carbAt = d => d < LOAD_FROM ? "하루 5–7 g/kg" : `하루 ${LOADING.g[0]}–${LOADING.g[1]} g/kg`;

// ---------- ATP and the ATP–CP system ----------
export const ATP_STORE_S = 2;                                          // seconds of all-out work from stored ATP
export const PCR_S = [8, 10];                                          // seconds of all-out work from PCr
export const PCR_HALF = 30, PCR_FULL = 3;                              // s to restore half; min to restore nearly all
export const ATP_STEPS = [
  { key: 'split', say: "ATP → ADP + Pi: 끝 인산이 떨어져 나가고 그 에너지가 미오신 머리를 움직임" },
  { key: 'pcr', say: "PCr + ADP → ATP + Cr: 크레아틴 인산이 인산을 ADP에 넘김(크레아틴 인산화 효소)" },
  { key: 'again', say: "다시 쪼개질 준비가 된 ATP" },
];
export const atpStep = u => u < 0.4 ? 0 : u < 0.8 ? 1 : 2;

// ---------- anaerobic glycolysis ----------
export const GLY = { net: 2, fromGlycogen: 3, made: 4, used: 2 };
export const GLY_STEPS = [
  { key: 'glucose', short: "포도당: 탄소 6개", say: "포도당(탄소 6개)이 근형질에서 해당 과정에 들어감" },
  { key: 'split', short: "ATP 2개 소비, 당이 쪼개짐", say: "ATP 2개를 쓰고 당이 탄소 3개짜리 두 조각으로 쪼개짐" },
  { key: 'pyruvate', short: "ATP 4개 생성: 피루브산 2개", say: "ATP 4개가 만들어짐: 피루브산 2개, 순이익은 ATP 2개" },
  { key: 'lactate', short: "피루브산 → 젖산(O₂ 없음)", say: "산소가 부족하면 피루브산이 젖산이 되어 NAD⁺를 되살리고 해당 과정을 이어 가게 함" },
];
export const glyStep = u => Math.min(Math.floor(u * GLY_STEPS.length), GLY_STEPS.length - 1);

// ---------- the aerobic system ----------
export const AERO = { glucose: "30에서 32", palmitate: 106 };
export const AERO_STAGES = [
  { key: 'link', name: "연결 반응", where: "미토콘드리아 기질", does: "피루브산 → 아세틸 CoA, CO₂ 방출" },
  { key: 'krebs', name: "크렙스 회로", where: "미토콘드리아 기질", does: "아세틸기 → CO₂, NADH와 FADH₂가 수소를 운반함" },
  { key: 'etc', name: "전자 전달계", where: "안쪽 막(크리스타)", does: "ATP 대부분이 만들어짐: 산소가 전자를 받아 물이 됨" },
  { key: 'beta', name: "베타 산화", where: "미토콘드리아 기질", does: "지방산이 아세틸 CoA로 잘려 크레브스 회로로 들어감" },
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
  { key: 'atpcp', name: "ATP–CP", fuel: 'phosphocreatine', rate: 'fastest', lasts: "약 10 s", by: "없음: 젖산 없음", ex: "100 m 달리기, 점프, 투척" },
  { key: 'lactic', name: "무산소 해당 과정", fuel: "글리코젠과 포도당", rate: 'fast', lasts: "약 10 s에서 2 min", by: "젖산과 H⁺", ex: "400 m 달리기, 100 m 수영" },
  { key: 'aerobic', name: "유산소", fuel: "글리코젠, 포도당, 지방(일부 단백질)", rate: 'slowest', lasts: "몇 분에서 몇 시간", by: "CO₂와 물", ex: "마라톤, 장거리 자전거 주행" },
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
export const epocPhase = t => t < OX.t0 ? 'rest' : t < OX.t0 + 2 * OX.tauOn ? "산소 결핍: 섭취가 필요를 따라가지 못합니다" : t < OX.t1 ? "정상 상태: 섭취가 필요를 채웁니다" : t < OX.t1 + 3 * OX.tauF ? "EPOC 빠른 성분: PCr과 미오글로빈의 O₂가 회복됨" : "EPOC 느린 성분: 젖산이 제거되고 열과 심박수가 내려감";
