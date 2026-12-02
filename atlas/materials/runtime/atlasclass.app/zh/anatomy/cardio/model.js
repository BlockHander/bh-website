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
export const PLASMA = [["水", "约 92%", "运输其他一切物质;储存热量"], ["蛋白质", "白蛋白、球蛋白(抗体)、纤维蛋白原", "渗透压、防御、凝血"], ["其他溶质", "离子、营养物质、废物、激素、气体", 'transport']];
export const CELLS = [["红细胞", "约 5.4 百万个/µL(男),4.8 百万(女)", "运输 O₂ 和一部分 CO₂"], ["白细胞", "5000–10,000 个/µL", 'defense'], ["血小板", "大细胞的碎片", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "抗 A 和抗 B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "右心房", say: "O₂ 少的血液从身体回来(腔静脉)" },
  { key: 'rv', name: "右心室", say: "经三尖瓣流入;从肺动脉干泵出" },
  { key: 'lungs', name: "肺", say: "肺循环:排出 CO₂,摄取 O₂" },
  { key: 'la', name: "左心房", say: "O₂ 多的血液回来(肺静脉)" },
  { key: 'lv', name: "左心室", say: "经二尖瓣流入;从主动脉泵向身体" },
  { key: 'bodyH', name: "车身", say: "体循环:把 O₂ 送给组织,把 CO₂ 带回" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "窦房结", say: "起搏点:自己就能发放冲动,单独工作时每分钟 80–100 次" },
  { key: 'av', name: "房室结", say: "使信号延迟约 100 ms,让心房把血排空" },
  { key: 'his', name: "房室束及其左右束支", say: "沿室间隔向下传导信号" },
  { key: 'purk', name: "浦肯野纤维", say: "把信号传遍心室壁,从心尖向上" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "P 波:心房去极化" : x < 0.19 ? "PR 段:房室结延搁" : x < 0.29 ? "QRS 波群:心室去极化" : x < 0.55 ? "T 波:心室复极化" : "两次心跳之间的间歇"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "心房收缩期:心房把血补满心室" : x < CC.atrial + CC.vsys ? "心室收缩期:心室射出每搏输出量" : "舒张期:心脏舒张并充盈"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["动脉", "厚而有肌肉和弹性的壁", "压强高,血液离开心脏"], ["毛细血管", "一个细胞厚(内皮)", "与组织进行物质交换"], ["静脉", "壁薄,管腔宽;有瓣膜", "压强低,血液回到心脏"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["屏障(先天性)", "皮肤、黏液、胃酸", "阻止病原体进入"], ["先天性反应", "吞噬细胞、炎症、发热、自然杀伤细胞", "迅速,对所有入侵者都一样"],
  ["适应性:B 细胞", "产生抗体", "特异性;有记忆(记忆细胞)"], ["适应性:T 细胞", "辅助性 T 细胞起协调作用;细胞毒性 T 细胞杀死被感染的细胞", "特异性;有记忆"],
];
