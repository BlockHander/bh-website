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
export const PLASMA = [["Nước", "khoảng 92%", "chuyên chở mọi thứ còn lại; giữ nhiệt"], ["Protein", "albumin, globulin (kháng thể), fibrinogen", "áp suất thẩm thấu, bảo vệ, đông máu"], ["Các chất tan khác", "ion, chất dinh dưỡng, chất thải, hormone, khí", 'transport']];
export const CELLS = [["Hồng cầu", "khoảng 5.4 triệu trên µL (nam), 4.8 triệu (nữ)", "mang O₂ và một phần CO₂"], ["Bạch cầu", "5000–10,000 trên µL", 'defense'], ["Tiểu cầu", "các mảnh của những tế bào lớn", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "kháng A và kháng B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "Tâm nhĩ phải", say: "máu ít O₂ từ cơ thể trở về (các tĩnh mạch chủ)" },
  { key: 'rv', name: "Tâm thất phải", say: "qua van ba lá; được bơm ra thân động mạch phổi" },
  { key: 'lungs', name: "Phổi", say: "vòng tuần hoàn phổi: thải CO₂, nhận O₂" },
  { key: 'la', name: "Tâm nhĩ trái", say: "máu giàu O₂ trở về (các tĩnh mạch phổi)" },
  { key: 'lv', name: "Tâm thất trái", say: "qua van hai lá; được bơm ra động mạch chủ đến cơ thể" },
  { key: 'bodyH', name: "Thân xe", say: "vòng tuần hoàn hệ thống: O₂ đến các mô, CO₂ trở về" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "Nút xoang nhĩ", say: "máy tạo nhịp: tự phát xung, 80–100 lần mỗi phút nếu hoạt động một mình" },
  { key: 'av', name: "Nút nhĩ thất", say: "làm chậm tín hiệu khoảng 100 ms để tâm nhĩ kịp tống hết máu" },
  { key: 'his', name: "Bó nhĩ thất và các nhánh bó", say: "dẫn tín hiệu xuống vách liên thất" },
  { key: 'purk', name: "Sợi Purkinje", say: "lan tín hiệu qua thành tâm thất, từ mỏm tim đi lên" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "Sóng P: tâm nhĩ khử cực" : x < 0.19 ? "Đoạn PR: sự chậm lại ở nút nhĩ thất" : x < 0.29 ? "Phức bộ QRS: tâm thất khử cực" : x < 0.55 ? "Sóng T: tâm thất tái cực" : "nghỉ giữa các nhịp tim"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "tâm nhĩ thu: tâm nhĩ bơm thêm máu vào tâm thất" : x < CC.atrial + CC.vsys ? "tâm thất thu: tâm thất tống thể tích nhát bóp ra" : "tâm trương: tim giãn ra và đầy máu"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["Động mạch", "thành dày, nhiều cơ, có tính đàn hồi", "áp suất cao, đi ra xa tim"], ["Mao mạch", "dày một tế bào (nội mô)", "trao đổi chất với các mô"], ["Tĩnh mạch", "thành mỏng, lòng rộng; có van", "áp suất thấp, trở về tim"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["Hàng rào (bẩm sinh)", "da, chất nhầy, acid dạ dày", "ngăn mầm bệnh xâm nhập"], ["Đáp ứng bẩm sinh", "tế bào thực bào, viêm, sốt, tế bào diệt tự nhiên", "nhanh, giống nhau với mọi tác nhân xâm nhập"],
  ["Thích nghi: tế bào B", "tạo kháng thể", "đặc hiệu; được ghi nhớ (tế bào nhớ)"], ["Thích nghi: tế bào T", "tế bào T hỗ trợ phối hợp; tế bào T độc tiêu diệt tế bào bị nhiễm", "đặc hiệu; được ghi nhớ"],
];
