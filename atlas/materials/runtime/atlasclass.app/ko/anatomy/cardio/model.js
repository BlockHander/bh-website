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
export const PLASMA = [["물", "약 92%", "나머지 모든 것을 운반하고 열을 지닙니다"], ["단백질", "알부민, 글로불린(항체), 피브리노젠", "삼투압, 방어, 응고"], ["기타 용질", "이온, 영양소, 노폐물, 호르몬, 기체", 'transport']];
export const CELLS = [["적혈구", "1 µL당 약 5.4백만 (남성), 4.8백만 (여성)", "O₂와 일부 CO₂를 운반합니다"], ["백혈구", "1 µL당 5000–10,000", 'defense'], ["혈소판", "큰 세포에서 떨어져 나온 조각", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "항A와 항B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "오른심방", say: "O₂가 적은 혈액이 몸에서 돌아옵니다(대정맥)" },
  { key: 'rv', name: "오른심실", say: "삼첨판을 지나 폐동맥줄기로 내보냅니다" },
  { key: 'lungs', name: "폐", say: "폐순환: CO₂ 내놓기, O₂ 얻기" },
  { key: 'la', name: "왼심방", say: "O₂가 풍부한 혈액이 돌아옵니다(폐정맥)" },
  { key: 'lv', name: "왼심실", say: "승모판을 지나 대동맥으로 몸에 내보냅니다" },
  { key: 'bodyH', name: "차체", say: "체순환: 조직에 O₂ 전달, CO₂ 회수" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "동방결절", say: "박동 조율기: 스스로 발화하며, 혼자서는 1분에 80–100번" },
  { key: 'av', name: "방실결절", say: "신호를 약 100 ms 늦추어 심방이 다 비워지게 합니다" },
  { key: 'his', name: "방실다발과 갈래", say: "신호를 중격을 따라 내려보냅니다" },
  { key: 'purk', name: "푸르키네 섬유", say: "심실벽 전체로 심장 끝부분에서 위로 퍼뜨립니다" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "P파: 심방이 탈분극합니다" : x < 0.19 ? "PR 분절: 방실결절의 지연" : x < 0.29 ? "QRS군: 심실이 탈분극합니다" : x < 0.55 ? "T파: 심실이 재분극합니다" : "박동 사이의 휴식"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "심방 수축기: 심방이 심실을 마저 채웁니다" : x < CC.atrial + CC.vsys ? "심실 수축기: 심실이 1회 박출량을 내보냅니다" : "이완기: 심장이 이완하고 채워집니다"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["동맥", "두껍고 근육이 있고 탄력 있는 벽", "고압, 심장에서 멀어짐"], ["모세혈관", "세포 한 층 두께(내피)", "조직과 물질 교환"], ["정맥", "얇은 벽, 넓은 내강, 판막", "저압, 심장으로 돌아감"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["장벽(선천)", "피부, 점액, 위산", "병원체를 막습니다"], ["선천 반응", "식세포, 염증, 발열, 자연 살해 세포", "빠르고, 모든 침입자에게 똑같이 작용합니다"],
  ["적응: B 세포", "항체를 만듭니다", "특이적이며 기억됨(기억 세포)"], ["적응: T 세포", "보조 T 세포는 조율하고, 세포독성 T 세포는 감염된 세포를 죽입니다", "특이적이며 기억됨"],
];
