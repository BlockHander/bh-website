// Blood, heart and vessels: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 18–21): hematocrit about 45%, plasma about 55%, buffy coat under 1%;
// erythrocytes live up to 120 days; about 5.4 million per µL (men), 4.8 million (women); leukocytes 5000–10,000 per µL;
// the ABO and Rh groups; the SA node alone fires 80–100 times a minute, the AV node delays the signal about 100 ms;
// a 75-beat cycle of 800 ms (atrial systole 100, ventricular systole 270, diastole 430); stroke volume about 70 mL,
// end-diastolic volume about 130 mL; blood pressure 120/80 mm Hg and MAP = diastolic + (systolic − diastolic)/3.
// The ECG and pressure traces are illustrations of the textbook shapes, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { blood: 6, rbc: 8, abo: 16, flow: 12, ecg: 3.2, cycle: 3.2, bp: 8, lymph: 12 };
export const STILL = { blood: 5, rbc: 5, abo: 2, flow: 4.5, ecg: 0.9, cycle: 0.9, bp: 2, lymph: 6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the blood, spun down ----------
export const SPUN = { plasma: 55, buffy: 1, rbc: 45 };       // percent of the tube (buffy coat under 1%)
export const PLASMA = [["水", "約 92%", "運送其他所有東西;保持熱量"], ["蛋白質", "白蛋白、球蛋白(抗體)、纖維蛋白原", "滲透壓、防禦、凝血"], ["其他溶質", "離子、養分、廢物、激素、氣體", 'transport']];
export const CELLS = [["紅血球", "約每 µL 5.4 百萬(男性),4.8 百萬(女性)", "運送 O₂ 與一部分 CO₂"], ["白血球", "每 µL 5000–10,000", 'defense'], ["血小板", "大型細胞的碎片", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "抗 A 與抗 B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "右心房", say: "O₂ 少的血液從身體回來(腔靜脈)" },
  { key: 'rv', name: "右心室", say: "經過三尖瓣;從肺動脈幹打出去" },
  { key: 'lungs', name: "肺", say: "肺循環:排出 CO₂,獲得 O₂" },
  { key: 'la', name: "左心房", say: "O₂ 多的血液回來(肺靜脈)" },
  { key: 'lv', name: "左心室", say: "經過二尖瓣;從主動脈打出去,送往全身" },
  { key: 'bodyH', name: "車身", say: "體循環:把 O₂ 送到組織,把 CO₂ 帶回來" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "竇房結", say: "節律點:會自己發出訊號,單獨運作時每分鐘 80–100 次" },
  { key: 'av', name: "房室結", say: "把訊號延遲約 100 ms,讓心房把血送完" },
  { key: 'his', name: "房室束與束支", say: "沿著心室中膈把訊號往下傳" },
  { key: 'purk', name: "浦金氏纖維", say: "把訊號傳遍心室壁,從心尖往上" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "P 波:心房去極化" : x < 0.19 ? "PR 段:房室結延遲" : x < 0.29 ? "QRS 複合波:心室去極化" : x < 0.55 ? "T 波:心室再極化" : "兩次心跳之間的休息"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "心房收縮期:心房把心室補滿" : x < CC.atrial + CC.vsys ? "心室收縮期:心室射出每搏輸出量" : "舒張期:心臟放鬆並充滿血液"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["動脈", "管壁厚,有肌肉,有彈性", "高壓,離開心臟"], ["微血管", "只有一層細胞厚(內皮)", "與組織交換物質"], ["靜脈", "管壁薄,管腔寬;有瓣膜", "低壓,流回心臟"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["屏障(先天性)", "皮膚、黏液、胃酸", "把病原體擋在外面"], ["先天性反應", "吞噬細胞、發炎、發燒、自然殺手細胞", "快速,對每一種入侵者都一樣"],
  ["適應性:B 細胞", "製造抗體", "專一;有記憶(記憶細胞)"], ["適應性:T 細胞", "輔助型 T 細胞負責協調;細胞毒性 T 細胞殺死受感染的細胞", "專一;有記憶"],
];
