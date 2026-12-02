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
  { key: 'mouth', name: "Miệng", does: "nhai; nước bọt bắt đầu tiêu hóa tinh bột", tract: true },
  { key: 'esophagus', name: "Thực quản", does: "một ống cơ: nhu động đưa thức ăn xuống dạ dày", tract: true },
  { key: 'stomach', name: "Dạ dày", does: "nhào trộn thức ăn với acid và pepsin thành dưỡng trấp", tract: true },
  { key: 'liver', name: "Gan và túi mật", does: "gan tạo mật; túi mật dự trữ mật", tract: false },
  { key: 'pancreas', name: "Tụy", does: "dịch tụy: các enzyme cho mọi chất dinh dưỡng, và bicarbonate", tract: false },
  { key: 'small', name: "Ruột non", does: "phần lớn việc tiêu hóa và gần như toàn bộ hấp thụ", tract: true },
  { key: 'large', name: "Ruột già", does: "hấp thụ nước; vi khuẩn tạo vitamin; tạo phân", tract: true },
  { key: 'rectum', name: "Trực tràng và hậu môn", does: "chứa và thải phân", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "Tinh bột", into: 'glucose', enzyme: "amylase của nước bọt và của tụy; các enzyme ở viền bàn chải hoàn tất", where: "miệng, ruột non" },
  { key: 'prot', name: "Protein", into: "amino acid", enzyme: "pepsin (dạ dày); trypsin và các enzyme khác (tụy); các peptidase ở viền bàn chải", where: "dạ dày, ruột non" },
  { key: 'fat', name: "Chất béo (triglyceride)", into: "acid béo và monoglyceride", enzyme: "lipase của tụy, sau khi mật nhũ tương hóa chất béo", where: "ruột non" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "Mật", from: "gan, dự trữ ở túi mật", does: "muối mật nhũ tương hóa chất béo thành các giọt nhỏ (không có enzyme)" },
  { key: 'juice', name: "Dịch tụy", from: 'pancreas', does: "amylase, trypsin, lipase; bicarbonate trung hòa acid của dạ dày" },
  { key: 'cck', name: "Từ khởi phát", from: "dưỡng trấp béo và có tính acid đi vào tá tràng", does: "các hormone (CCK, secretin) làm tiết mật và dịch tụy" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "Đường phân", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "Chu trình acid citric (Krebs)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "Chuỗi truyền electron", where: "ti thể (màng trong)", n: 32, o2: "có: O₂ nhận các electron, tạo thành nước" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
