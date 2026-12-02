// Biological bases of behavior: every number the pages quote and the figure draws. Physiology is the textbook one
// (membrane potentials, sleep stages and their EEG bands, the cone peaks, the 20–20,000 Hz range of hearing, the
// Greenwood map of the cochlea); dates and studies are the published ones (Darwin 1859, Galton 1883, Buck v. Bell 1927,
// Gage 1848, Broca 1861, Wernicke 1874, Melzack and Wall 1965, Sperry's Nobel 1981). Everything else (the twin
// correlations, the selection run, the heart-rate trace, the curves of alertness and melatonin, the night's hypnogram,
// the threshold curve, the Weber fraction) is a made-up illustration of the published pattern, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { neuron: 10, twins: 15, select: 18, tree: 20, heart: 16, synapse: 8, drugs: 10, hormones: 20, brainIn: 30, brainCx: 24, split: 16, circadian: 16, hypno: 24, thresh: 12, eye: 12, cochlea: 18, gate: 16 };
export const STILL = { neuron: 6.2, twins: 12, select: 15, tree: 17, heart: 6, synapse: 4.6, drugs: 4.4, hormones: 2.4, brainIn: 1.3, brainCx: 1.4, split: 5.6, circadian: 11, hypno: 21, thresh: 6, eye: 6, cochlea: 9, gate: 5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- 1.3 the action potential, as an electrode halfway down the axon records it ----------
// mV: resting about −70, threshold about −55, peak about +30, a brief undershoot below rest. ms: the spike passes the
// electrode at T.peak; it rises in half a millisecond, falls in one, and the membrane is back at rest by T.rest.
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 2.0, cross: 2.5, peak: 3.0, low: 4.0, rest: 6.5, span: 8 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "휴지 전위" : t < T.cross ? "역치를 향해 탈분극 중" : t < T.peak ? "탈분극: Na⁺ 유입" : t < T.low ? "재분극: K⁺ 유출" : t < T.rest ? "불응기" : "휴지 전위";
// the figure's time in ms over one run, and where the spike is along the axon (0 hillock, 1 terminals)
export const tmsAt = u => lerp(-0.5, T.span + 0.5, u);
export const ELECTRODE = 0.5, SPEED = 0.25;            // the electrode's place on the axon; axon lengths per ms (the figure's)
export const spikeAt = t => ELECTRODE + SPEED * (t - T.peak);

// ---------- 1.1 twin and adoption studies: how alike two people are, by genes and home shared (hypothetical) ----------
export const KIN = [
  { key: 'mzT', name: "함께 자란 일란성 쌍둥이", genes: 1, home: true, r: 0.85 },
  { key: 'mzA', name: "따로 자란 일란성 쌍둥이", genes: 1, home: false, r: 0.75 },
  { key: 'dzT', name: "함께 자란 이란성 쌍둥이", genes: 0.5, home: true, r: 0.6 },
  { key: 'sib', name: "함께 자란 형제자매", genes: 0.5, home: true, r: 0.45 },
  { key: 'adopt', name: "함께 자란 입양 형제자매", genes: 0, home: true, r: 0.3 },
];
export const kinGrow = (u, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 1, u));

// ---------- 1.1 natural selection: a trait that doubles the odds of leaving offspring (hypothetical) ----------
// p′ = p(1 + s) / (1 + ps): the share carrying the trait in each generation, from 10% with s = 1
export const SEL = { p0: 0.1, s: 1, gens: 6, row: 20 };
export const selP = g => { let p = SEL.p0; for (let i = 0; i < g; i++) p = p * (1 + SEL.s) / (1 + p * SEL.s); return p; };
export const SELP = Array.from({ length: SEL.gens }, (_, g) => selP(g));
export const SELN = SELP.map(p => Math.round(p * SEL.row));
export const selShown = u => u > 0.92 ? 0 : Math.min(SEL.gens, Math.floor(smooth(0.02, 0.8, u) * SEL.gens + 1e-9) + 1);

// ---------- 1.2 the divisions of the nervous system: one path traced at a time ----------
export const NS = {
  ns: { name: "신경계", up: null },
  cns: { name: "중추신경계", up: 'ns', text: "뇌와 척수" },
  pns: { name: "말초신경계", up: 'ns', text: "뇌와 척수 바깥의 모든 신경" },
  brain: { name: "뇌", up: 'cns', text: "해석하고, 결정하고, 저장한다" },
  cord: { name: "척수", up: 'cns', text: "몸과 뇌를 잇는 고속도로; 반사를 처리한다" },
  somatic: { name: "체성", up: 'pns', text: "수의적: 골격근과 감각" },
  auto: { name: "자율", up: 'pns', text: "자동적: 분비샘, 심장, 소화관" },
  symp: { name: "교감", up: 'auto', text: "각성시킨다: 투쟁-도피" },
  para: { name: "부교감", up: 'auto', text: "안정시킨다: 휴식과 소화" },
};
export const LEAVES = ['brain', 'cord', 'somatic', 'symp', 'para'];
export const pathTo = k => { const p = []; for (let n = k; n; n = NS[n].up) p.unshift(n); return p; };

// ---------- 1.2 the autonomic nervous system: heart rate through an alarm and the calm after (hypothetical) ----------
export const HR = { rest: 70, alarm: 120, min: 10 };     // beats per minute; the trace spans HR.min minutes
export const HRU = { up0: 0.2, up1: 0.32, down0: 0.55, down1: 0.85 };
export const hrAt = u => HR.rest + (HR.alarm - HR.rest) * smooth(HRU.up0, HRU.up1, u) * (1 - smooth(HRU.down0, HRU.down1, u));
export const hrPhase = u => u < HRU.up0 ? "정지 상태" : u < HRU.down0 ? "교감: 투쟁-도피" : u < HRU.down1 ? "부교감: 안정" : "정지 상태";
// the heart beats a whole number of times each run: its phase is the running sum of the rate, rescaled
const HR_N = 400, HR_CUM = [0];
for (let i = 1; i <= HR_N; i++) HR_CUM.push(HR_CUM[i - 1] + hrAt((i - 0.5) / HR_N));
export const BEATS = 24;
export const beatPhase = u => { const x = Math.min(u, 1) * HR_N, i = Math.floor(x); return BEATS * (HR_CUM[i] + (i < HR_N ? (x - i) * hrAt((i + 0.5) / HR_N) : 0)) / HR_CUM[HR_N]; };

// ---------- 1.3 a synapse: release, binding, reuptake ----------
export const synU = u => ({ spike: smooth(0, 0.14, u), dock: smooth(0.14, 0.28, u), spread: smooth(0.28, 0.46, u), bound: smooth(0.46, 0.5, u) * (1 - smooth(0.64, 0.68, u)), back: smooth(0.68, 0.88, u), reform: smooth(0.88, 1, u) });
export const synStep = u => u < 0.14 ? "활동전위가 축삭말단에 도달한다" : u < 0.28 ? "소포가 막과 융합한다" : u < 0.46 ? "신경전달물질이 시냅스 틈을 건넌다" : u < 0.68 ? "수용체에 결합한다: 다음 세포가 흥분하거나 억제된다" : u < 0.88 ? "재흡수: 보낸 뉴런이 다시 거둬들인다" : "다음 신호를 위해 다시 포장된다";
export const NT = [
  { name: "아세틸콜린", does: "근육 작용, 학습, 기억", note: "부족하면: 알츠하이머병; 중증 근무력증에서는 수용체가 공격받음" },
  { name: "도파민", does: "운동, 보상, 주의", note: "부족하면: 파킨슨병; 활동이 과하면: 조현병과 관련" },
  { name: "세로토닌", does: "기분, 식욕, 수면", note: "부족하면: 우울증과 관련" },
  { name: "노르에피네프린", does: "각성과 흥분", note: "부족하면: 우울한 기분과 관련" },
  { name: "글루탐산", does: "주된 흥분성 신경전달물질; 기억", note: "과하면: 과자극, 편두통, 발작" },
  { name: "GABA", does: "주된 억제성 신경전달물질", note: "부족하면: 발작, 떨림, 불면증과 관련" },
  { name: "엔도르핀", does: "통증 완화와 쾌감", note: "아편계 약물이 이를 모방한다" },
  { name: "P 물질", does: "통증 신호를 전달한다", note: "엔도르핀이 그 분비를 억제한다" },
];

// ---------- 1.3 drugs at the receptor ----------
export const DRUG = [
  { key: 'nt', name: "신경전달물질", fires: true, text: "뇌 자신의 전령이 결합하면 수용체가 발화한다" },
  { key: 'ago', name: "작용제", fires: true, text: "전령을 모방하는 약물: 결합하면 수용체가 발화한다" },
  { key: 'anta', name: "길항제", fires: false, text: "결합하지만 발화시키지 않고 전령을 막는 약물" },
  { key: 'rui', name: "재흡수 억제제", fires: true, text: "재흡수를 막는 약물: 전령이 틈에 남아 계속 작용한다" },
];
export const drugU = u => ({ come: smooth(0.04, 0.3, u), fire: smooth(0.3, 0.36, u) * (1 - smooth(0.58, 0.64, u)), leave: smooth(0.62, 0.86, u), linger: smooth(0.3, 0.36, u) * (1 - smooth(0.86, 0.94, u)) });
export const CLASSES = [
  { name: "억제제(진정제)", ex: 'alcohol', does: "신경 활동과 신체 기능을 늦춘다" },
  { name: "각성제", ex: "카페인, 코카인, 메스암페타민", does: "신경 활동을 흥분시키고 신체 기능을 빠르게 한다" },
  { name: "환각제", ex: "마리화나, LSD", does: "입력 없이 지각을 왜곡하고 감각 이미지를 일으킨다" },
  { name: "아편계 약물(오피오이드)", ex: "헤로인, 펜타닐, 모르핀", does: "엔도르핀을 모방한다: 통증을 무디게 하고 호흡을 억제한다" },
];

// ---------- 1.3 the endocrine system: hormones ride the blood, slowly; nerves are fast ----------
export const GLANDS = [
  { key: 'pituitary', name: "뇌하수체", hormone: 'oxytocin', does: "유대, 출산, 수유; 시상하부의 지휘를 받는 주 분비샘" },
  { key: 'pineal', name: "솔방울샘(송과선)", hormone: 'melatonin', does: "어두워지면 분비가 늘어난다: 졸림" },
  { key: 'adrenal', name: "부신", hormone: "아드레날린(에피네프린)", does: "투쟁-도피: 심박수와 혈당이 오른다" },
  { key: 'stomach', name: "위", hormone: 'ghrelin', does: "빈 위는 배고픔을 알린다" },
  { key: 'fat', name: "지방세포", hormone: 'leptin', does: "충분히 저장되었다고 알린다: 배고픔이 줄어든다" },
];
export const NERVE_P = 2;                                // seconds for a nerve signal to cross; divides RUN.hormones

// ---------- 1.4 the brain: inside (the cortex lifted away), then the cortex ----------
export const INNER = [
  { key: 'medulla', name: "연수", does: "심장 박동과 호흡" },
  { key: 'pons', name: "뇌교", does: "뇌간의 다리; 움직임과 수면을 조율하는 데 관여한다" },
  { key: 'ras', name: "망상 활성화계", does: "각성과 경계; 무엇이 의식에 닿을지 걸러낸다" },
  { key: 'cerebellum', name: "소뇌", does: "균형, 협응, 타이밍; 절차 기억" },
  { key: 'thalamus', name: "시상", does: "감각 중계소: 후각을 뺀 모든 감각이 지나간다" },
  { key: 'hypothalamus', name: "시상하부", does: "배고픔, 갈증, 체온; 뇌하수체를 조절한다" },
  { key: 'pituitary', name: "뇌하수체", does: "내분비계의 주 분비샘" },
  { key: 'amygdala', name: "편도체", does: "정서, 특히 공포와 공격성" },
  { key: 'hippocampus', name: "해마", does: "새로운 외현 기억을 만든다" },
  { key: 'reward', name: "보상 중추", does: "도파민 경로: 쾌감과 동기" },
];
export const CORTEX = [
  { key: 'frontal', name: "전두엽", does: "계획, 판단, 성격 (전전두피질)" },
  { key: 'motor', name: "운동피질", does: "수의 운동, 몸의 반대쪽" },
  { key: 'soma', name: "체감각피질", does: "촉각과 신체 위치, 반대쪽" },
  { key: 'parietal', name: "두정엽", does: "촉각, 공간, 숫자" },
  { key: 'occipital', name: "후두엽", does: 'vision' },
  { key: 'temporal', name: "측두엽", does: "청각; 언어 이해" },
  { key: 'broca', name: "브로카 영역", does: "말하기 (대개 왼쪽 전두엽)" },
  { key: 'wernicke', name: "베르니케 영역", does: "언어 이해 (대개 왼쪽 측두엽)" },
];
export const CASES = { gage: 1848, broca: 1861, wernicke: 1874, sperry: 1981 };

// ---------- 1.4 the split brain: an image in the left visual field ----------
export const splitU = u => { const h = u < 0.5 ? 0 : 1, v = (u - 0.5 * h) * 2; return { cut: h, v, see: smooth(0.04, 0.3, v), cross: smooth(0.32, 0.6, v), act: smooth(0.62, 0.84, v), out: smooth(0.88, 1, v) }; };
export const WORD = 'key';

// ---------- 1.5 circadian rhythm: alertness and melatonin over a day (illustrative shapes) ----------
export const alertAt = h => 0.55 + 0.3 * Math.cos(2 * Math.PI * (h - 17) / 24) - 0.1 * Math.exp(-((((h - 14.5) / 1.4)) ** 2));
const wrap = h => ((h % 24) + 36) % 24 - 12;
export const melAt = h => 0.08 + 0.8 * Math.exp(-((wrap(h - 3) / 3) ** 2));
export const NIGHT = [22, 6];                            // the dark hours shaded on the graph: 10 p.m. to 6 a.m.
export const hourAt = u => 24 * u;
export const clockStr = h => { const hh = Math.floor(h) % 24, m = Math.floor((h % 1) * 60); return `${(hh % 12) || 12}:${String(m).padStart(2, '0')} ${hh < 12 ? 'a.m.' : 'p.m.'}`; };

// ---------- 1.5 an idealized night's sleep, in hours, and the EEG of each stage ----------
// levels for the hypnogram: wake 4, REM 3, N1 2, N2 1, N3 0. Cycles of about 90 minutes; deep sleep early, REM
// periods growing toward morning. An illustration of the textbook pattern, not one person's record.
export const LEVEL = { W: 4, REM: 3, N1: 2, N2: 1, N3: 0 };
export const NIGHT_SEG = [[0, 'W'], [0.1, 'N1'], [0.2, 'N2'], [0.45, 'N3'], [1.05, 'N2'], [1.25, 'REM'], [1.4, 'N2'], [1.6, 'N3'], [2.2, 'N2'], [2.7, 'REM'], [2.95, 'N1'], [3.0, 'N2'], [3.4, 'N3'], [3.7, 'N2'], [4.25, 'REM'], [4.65, 'N2'], [5.75, 'REM'], [6.25, 'N1'], [6.35, 'N2'], [7.2, 'REM'], [7.85, 'W']];
export const HOURS = 8;
export const stageAt = h => { let s = NIGHT_SEG[0][1]; for (const [t, k] of NIGHT_SEG) if (h >= t) s = k; return s; };
const hoursIn = k => NIGHT_SEG.reduce((a, [t, s], i) => a + (s === k ? (NIGHT_SEG[i + 1]?.[0] ?? HOURS) - t : 0), 0);
export const SLEEP_H = HOURS - hoursIn('W');
export const SHARE = Object.fromEntries(['REM', 'N1', 'N2', 'N3'].map(k => [k, hoursIn(k) / SLEEP_H]));
export const REM_MIN = NIGHT_SEG.flatMap(([t, s], i) => s === 'REM' ? [Math.round(60 * (NIGHT_SEG[i + 1][0] - t))] : []);
export const levelAt = h => { const k = NIGHT_SEG.findIndex(([t]) => t > h), i = k < 0 ? NIGHT_SEG.length - 1 : k - 1;
  const a = LEVEL[NIGHT_SEG[i][1]], n = NIGHT_SEG[i + 1]; if (!n) return a; const r = smooth(n[0] - 0.03, n[0], h); return a + (LEVEL[n[1]] - a) * r; };
export const nightH = u => HOURS * smooth(0.02, 0.92, u);
export const EEG = {
  W: { name: "깨어 있고 편안한 상태", wave: "알파파, 8–12 Hz", hz: 10, amp: 0.35 },
  N1: { name: "NREM 1", wave: "세타파, 4–7 Hz", hz: 6, amp: 0.45 },
  N2: { name: "NREM 2", wave: "수면 방추와 K-복합체", hz: 6, amp: 0.4 },
  N3: { name: "NREM 3", wave: "델타파, 4 Hz 미만: 깊은 잠", hz: 2, amp: 1 },
  REM: { name: 'REM', wave: "깨어 있을 때처럼 빠르고 낮은 파형: 역설수면", hz: 18, amp: 0.25 },
};
// one second of EEG; every frequency is a whole number of hertz, so the strip scrolls one second per EEG_P and closes
export const EEG_P = 2;
export const eegAt = (k, x) => {
  const e = EEG[k], TAU = 2 * Math.PI;
  let y = e.amp * Math.sin(TAU * e.hz * x) + 0.12 * e.amp * Math.sin(TAU * 3 * e.hz * x + 1);
  if (k === 'N2') y += 0.35 * Math.sin(TAU * 13 * x) * Math.exp(-((((x % 1) - 0.3) / 0.08) ** 2)) - 1.1 * Math.exp(-((((x % 1) - 0.75) / 0.05) ** 2)) + 0.6 * Math.exp(-((((x % 1) - 0.83) / 0.05) ** 2));
  return y;
};

// ---------- 1.6 thresholds: detection against intensity, and Weber's law (hypothetical numbers) ----------
export const PSY = { mid: 5, w: 0.6 };                  // the absolute threshold: detected half the time
export const detect = x => 100 / (1 + Math.exp(-(x - PSY.mid) / PSY.w));
export const WEBER = { k: 0.02, max: 500 };              // grams: a just-noticeable difference of 2% of the weight held
export const jnd = w => WEBER.k * w;
export const threshX = u => lerp(1, 9, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const weberW = u => lerp(50, 450, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const SDT = [["신호 있음", 'hit', 'miss'], ["신호 없음", "오경보", "올바른 기각"]];

// ---------- 1.6 vision: cones by their peak wavelength (nm), and a wavelength swept through the spectrum ----------
export const CONES = [{ key: 'S', peak: 420, w: 30 }, { key: 'M', peak: 530, w: 45 }, { key: 'L', peak: 560, w: 50 }];
export const coneAt = (c, nm) => Math.exp(-(((nm - c.peak) / c.w) ** 2) / 2);
export const NM = [400, 700];
export const nmAt = u => lerp(NM[0] + 10, NM[1] - 10, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const RODS_PER_CONE = 20;

// ---------- 1.6 hearing: where along the cochlea each pitch peaks (Greenwood, human: x = 0 apex, 1 base) ----------
export const GW = { A: 165.4, a: 2.1, k: 0.88 };
export const greenwood = x => GW.A * (10 ** (GW.a * x) - GW.k);
export const placeOf = f => Math.log10(f / GW.A + GW.k) / GW.a;
export const HEAR = [20, 20000];
export const TONES = [4000, 1000, 250];
export const WAVE_HZ = 1;                                // the figure's slow wiggle, cycles per second

// ---------- 1.6 gate-control theory (Melzack and Wall, 1965) ----------
export const gateU = u => smooth(0.45, 0.55, u) * (1 - smooth(0.88, 0.96, u));   // 0 open → 1 closed by rubbing
export const PAIN_P = 2, TOUCH_P = 1;
