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
export const PLASMA = [["水", "約 92%", "それ以外のすべてを運ぶ。熱を保つ"], ["タンパク質", "アルブミン、グロブリン（抗体）、フィブリノーゲン", "浸透圧、防御、血液凝固"], ["そのほかの溶質", "イオン、栄養分、老廃物、ホルモン、気体", 'transport']];
export const CELLS = [["赤血球", "1 µL あたり約 5.4 百万個（男性）、4.8 百万個（女性）", "O₂ と、一部の CO₂ を運ぶ"], ["白血球", "1 µL あたり 5000–10,000 個", 'defense'], ["血小板", "大きな細胞のかけら", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "抗 A と抗 B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "右心房", say: "O₂ の少ない血液が全身からもどる（大静脈）" },
  { key: 'rv', name: "右心室", say: "三尖弁を通り、肺動脈幹へ送り出される" },
  { key: 'lungs', name: "肺", say: "肺循環：CO₂ を出し、O₂ を取り入れる" },
  { key: 'la', name: "左心房", say: "O₂ の豊富な血液がもどる（肺静脈）" },
  { key: 'lv', name: "左心室", say: "僧帽弁を通り、大動脈へ送り出されて全身へ" },
  { key: 'bodyH', name: "車体", say: "体循環：O₂ を組織へ、CO₂ をもどす" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "洞房結節（SA 結節）", say: "ペースメーカー：自分で興奮する。単独では1分間に 80–100 回" },
  { key: 'av', name: "房室結節（AV 結節）", say: "信号を約 100 ms 遅らせ、心房が空になりきるのを待つ" },
  { key: 'his', name: "房室束（ヒス束）と脚", say: "信号を中隔にそって下へ運ぶ" },
  { key: 'purk', name: "プルキンエ線維", say: "心室の壁全体に、心尖部から上へ広げる" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "P 波：心房が脱分極する" : x < 0.19 ? "PR 部分：房室結節での遅れ" : x < 0.29 ? "QRS 波：心室が脱分極する" : x < 0.55 ? "T 波：心室が再分極する" : "拍動と拍動のあいだの休み"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "心房収縮期：心房が心室に血液を足す" : x < CC.atrial + CC.vsys ? "心室収縮期：心室が一回拍出量を送り出す" : "拡張期：心臓がゆるみ、血液で満たされる"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["動脈", "厚くて筋肉質で、弾力のある壁", "高い圧力。心臓から離れる向き"], ["毛細血管", "細胞1個分の厚さ（内皮）", "組織との物質交換"], ["静脈", "薄い壁、広い内腔。弁がある", "低い圧力。心臓へもどる向き"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["バリア（自然免疫）", "皮膚、粘液、胃酸", "病原体を入れない"], ["自然免疫の反応", "食細胞、炎症、発熱、ナチュラルキラー細胞", "素早く、どの侵入者にも同じ"],
  ["獲得免疫：B 細胞", "抗体をつくる", "特異的。記憶される（記憶細胞）"], ["獲得免疫：T 細胞", "ヘルパー T 細胞が調整し、細胞傷害性 T 細胞が感染した細胞を殺す", "特異的。記憶される"],
];
