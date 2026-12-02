// Digestion and metabolism: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 23–24): stomach contents at pH 1.5–3.5; a living small intestine about 3.05 m
// (10 ft) long, with an absorptive surface of about 200 m², its folds, villi and microvilli raising it more than
// 600-fold; aerobic respiration nets about 36 ATP per glucose, glycolysis alone 2. Food energy: 4 kcal per gram of
// carbohydrate or protein, 9 per gram of fat (the standard Atwater factors used on US food labels). Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { tract: 27, esoph: 4, enzymes: 15, villi: 6, ducts: 12, atp: 12, kcal: 9 };
export const STILL = { tract: 10, esoph: 1.6, enzymes: 3.5, villi: 3, ducts: 1.5, atp: 11, kcal: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the tract and its helpers, lit in turn ----------
export const ORGANS = [
  { key: 'mouth', name: "입", does: "씹기, 침이 녹말을 소화하기 시작함", tract: true },
  { key: 'esophagus', name: "식도", does: "근육으로 된 관: 연동 운동이 음식을 위로 나릅니다", tract: true },
  { key: 'stomach', name: "위", does: "산과 펩신으로 음식을 휘저어 유미즙으로 만듭니다", tract: true },
  { key: 'liver', name: "간과 쓸개", does: "간이 담즙을 만들고, 쓸개가 이를 저장합니다", tract: false },
  { key: 'pancreas', name: "이자", does: "이자액: 모든 영양소를 분해하는 효소와 탄산수소 이온", tract: false },
  { key: 'small', name: "작은창자", does: "대부분의 소화와 거의 모든 흡수", tract: true },
  { key: 'large', name: "큰창자", does: "물을 흡수하고, 세균이 비타민을 만들며, 대변을 만듭니다", tract: true },
  { key: 'rectum', name: "곧창자와 항문", does: "대변을 저장하고 배출합니다", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "녹말", into: 'glucose', enzyme: "침과 이자의 아밀레이스, 솔 가장자리 효소가 마무리합니다", where: "입, 작은창자" },
  { key: 'prot', name: "단백질", into: "아미노산", enzyme: "펩신(위), 트립신 등(이자), 솔 가장자리 펩티데이스", where: "위, 작은창자" },
  { key: 'fat', name: "지방(트리글리세리드)", into: "지방산과 모노글리세리드", enzyme: "담즙이 지방을 유화한 뒤 이자 리페이스가 분해합니다", where: "작은창자" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "담즙", from: "간에서 만들어 쓸개에 저장", does: "담즙산염이 지방을 작은 방울로 유화합니다(효소는 없음)" },
  { key: 'juice', name: "이자액", from: 'pancreas', does: "아밀레이스, 트립신, 리페이스: 탄산수소 이온이 위산을 중화합니다" },
  { key: 'cck', name: "유발어", from: "십이지장으로 들어오는 지방이 많고 산성인 유미즙", does: "호르몬(CCK, 세크레틴)이 담즙과 이자액을 분비하게 합니다" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "해당 과정", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "시트르산 회로(크렙스 회로)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "전자 전달계", where: "미토콘드리아(안쪽 막)", n: 32, o2: "그렇습니다: O₂가 전자를 받아 물이 됩니다" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
