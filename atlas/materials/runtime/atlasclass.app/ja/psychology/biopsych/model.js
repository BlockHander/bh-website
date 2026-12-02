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
export const phaseAt = t => t < T.start ? "静止電位" : t < T.cross ? "閾値に向かう脱分極" : t < T.peak ? "脱分極: Na⁺が流れ込む" : t < T.low ? "再分極: K⁺が流れ出る" : t < T.rest ? "不応期" : "静止電位";
// the figure's time in ms over one run, and where the spike is along the axon (0 hillock, 1 terminals)
export const tmsAt = u => lerp(-0.5, T.span + 0.5, u);
export const ELECTRODE = 0.5, SPEED = 0.25;            // the electrode's place on the axon; axon lengths per ms (the figure's)
export const spikeAt = t => ELECTRODE + SPEED * (t - T.peak);

// ---------- 1.1 twin and adoption studies: how alike two people are, by genes and home shared (hypothetical) ----------
export const KIN = [
  { key: 'mzT', name: "一卵性双生児(一緒に育てられた)", genes: 1, home: true, r: 0.85 },
  { key: 'mzA', name: "一卵性双生児(別々に育てられた)", genes: 1, home: false, r: 0.75 },
  { key: 'dzT', name: "二卵性双生児(一緒に育てられた)", genes: 0.5, home: true, r: 0.6 },
  { key: 'sib', name: "きょうだい(一緒に育てられた)", genes: 0.5, home: true, r: 0.45 },
  { key: 'adopt', name: "養子のきょうだい(一緒に育てられた)", genes: 0, home: true, r: 0.3 },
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
  ns: { name: "神経系", up: null },
  cns: { name: "中枢神経系", up: 'ns', text: "脳と脊髄" },
  pns: { name: "末梢神経系", up: 'ns', text: "脳と脊髄の外にあるすべての神経" },
  brain: { name: "脳", up: 'cns', text: "解釈し、決定し、記憶する" },
  cord: { name: "脊髄", up: 'cns', text: "身体と脳をつなぐ幹線。反射をつかさどる" },
  somatic: { name: "体性神経", up: 'pns', text: "随意的: 骨格筋と感覚" },
  auto: { name: "自律神経", up: 'pns', text: "自動的: 腺、心臓、消化管" },
  symp: { name: "交感神経", up: 'auto', text: "興奮させる: 闘争か逃走か" },
  para: { name: "副交感神経", up: 'auto', text: "落ち着かせる: 休息と消化" },
};
export const LEAVES = ['brain', 'cord', 'somatic', 'symp', 'para'];
export const pathTo = k => { const p = []; for (let n = k; n; n = NS[n].up) p.unshift(n); return p; };

// ---------- 1.2 the autonomic nervous system: heart rate through an alarm and the calm after (hypothetical) ----------
export const HR = { rest: 70, alarm: 120, min: 10 };     // beats per minute; the trace spans HR.min minutes
export const HRU = { up0: 0.2, up1: 0.32, down0: 0.55, down1: 0.85 };
export const hrAt = u => HR.rest + (HR.alarm - HR.rest) * smooth(HRU.up0, HRU.up1, u) * (1 - smooth(HRU.down0, HRU.down1, u));
export const hrPhase = u => u < HRU.up0 ? "静止" : u < HRU.down0 ? "交感神経: 闘争か逃走か" : u < HRU.down1 ? "副交感神経: 鎮静" : "静止";
// the heart beats a whole number of times each run: its phase is the running sum of the rate, rescaled
const HR_N = 400, HR_CUM = [0];
for (let i = 1; i <= HR_N; i++) HR_CUM.push(HR_CUM[i - 1] + hrAt((i - 0.5) / HR_N));
export const BEATS = 24;
export const beatPhase = u => { const x = Math.min(u, 1) * HR_N, i = Math.floor(x); return BEATS * (HR_CUM[i] + (i < HR_N ? (x - i) * hrAt((i + 0.5) / HR_N) : 0)) / HR_CUM[HR_N]; };

// ---------- 1.3 a synapse: release, binding, reuptake ----------
export const synU = u => ({ spike: smooth(0, 0.14, u), dock: smooth(0.14, 0.28, u), spread: smooth(0.28, 0.46, u), bound: smooth(0.46, 0.5, u) * (1 - smooth(0.64, 0.68, u)), back: smooth(0.68, 0.88, u), reform: smooth(0.88, 1, u) });
export const synStep = u => u < 0.14 ? "活動電位が終末に届く" : u < 0.28 ? "小胞が膜と融合する" : u < 0.46 ? "神経伝達物質がシナプス間隙を渡る" : u < 0.68 ? "受容体に結合する: 次の細胞が興奮または抑制される" : u < 0.88 ? "再取り込み: 送る側のニューロンが取り戻す" : "次の信号のために再びまとめられる";
export const NT = [
  { name: "アセチルコリン", does: "筋肉の動き、学習、記憶", note: "不足: アルツハイマー病。重症筋無力症では受容体が攻撃される" },
  { name: "ドーパミン", does: "運動、報酬、注意", note: "不足: パーキンソン病。過剰な活動: 統合失調症に関連" },
  { name: "セロトニン", does: "気分、空腹、睡眠", note: "不足: うつ病に関連" },
  { name: "ノルアドレナリン", does: "覚醒と興奮", note: "不足: 抑うつ気分に関連" },
  { name: "グルタミン酸", does: "主要な興奮性神経伝達物質。記憶", note: "過剰: 過剰刺激、片頭痛、発作" },
  { name: "GABA", does: "主要な抑制性神経伝達物質", note: "不足: 発作、震え、不眠に関連" },
  { name: "エンドルフィン", does: "痛みの緩和と快感", note: "オピオイド薬がまねる" },
  { name: "サブスタンスP", does: "痛みの信号を運ぶ", note: "エンドルフィンがその放出を抑える" },
];

// ---------- 1.3 drugs at the receptor ----------
export const DRUG = [
  { key: 'nt', name: "神経伝達物質", fires: true, text: "脳自身の伝達物質が結合し、受容体が発火する" },
  { key: 'ago', name: "アゴニスト", fires: true, text: "伝達物質をまねる薬。結合して受容体を発火させる" },
  { key: 'anta', name: "アンタゴニスト", fires: false, text: "結合するが発火させず、伝達物質をふさぐ薬" },
  { key: 'rui', name: "再取り込み阻害薬", fires: true, text: "再取り込みをふさぐ薬。伝達物質がギャップにとどまり、はたらき続ける" },
];
export const drugU = u => ({ come: smooth(0.04, 0.3, u), fire: smooth(0.3, 0.36, u) * (1 - smooth(0.58, 0.64, u)), leave: smooth(0.62, 0.86, u), linger: smooth(0.3, 0.36, u) * (1 - smooth(0.86, 0.94, u)) });
export const CLASSES = [
  { name: "抑制薬", ex: 'alcohol', does: "神経活動と身体機能を遅くする" },
  { name: "興奮薬", ex: "カフェイン、コカイン、メタンフェタミン", does: "神経活動を高め、身体機能を速める" },
  { name: "幻覚薬", ex: "マリフアナ、LSD", does: "知覚をゆがめ、入力がないのに感覚イメージを生じさせる" },
  { name: "オピオイド", ex: "ヘロイン、フェンタニル、モルヒネ", does: "エンドルフィンをまねる: 痛みを鈍らせ、呼吸を抑える" },
];

// ---------- 1.3 the endocrine system: hormones ride the blood, slowly; nerves are fast ----------
export const GLANDS = [
  { key: 'pituitary', name: "下垂体", hormone: 'oxytocin', does: "絆づくり、出産、授乳。視床下部に制御される司令塔の腺" },
  { key: 'pineal', name: "松果体", hormone: 'melatonin', does: "暗くなると増える: 眠気" },
  { key: 'adrenal', name: "副腎", hormone: "アドレナリン(エピネフリン)", does: "闘争か逃走か: 心拍数と血糖値が上がる" },
  { key: 'stomach', name: "胃", hormone: 'ghrelin', does: "空の胃が空腹を知らせる" },
  { key: 'fat', name: "脂肪細胞", hormone: 'leptin', does: "十分に蓄えがあると知らせる: 空腹が減る" },
];
export const NERVE_P = 2;                                // seconds for a nerve signal to cross; divides RUN.hormones

// ---------- 1.4 the brain: inside (the cortex lifted away), then the cortex ----------
export const INNER = [
  { key: 'medulla', name: "延髄", does: "心拍と呼吸" },
  { key: 'pons', name: "橋", does: "脳幹にある橋渡し役。運動と睡眠の調整を助ける" },
  { key: 'ras', name: "網様体賦活系", does: "覚醒と警戒。意識に届くものを選り分ける" },
  { key: 'cerebellum', name: "小脳", does: "バランス、協調、タイミング。手続き記憶" },
  { key: 'thalamus', name: "視床", does: "感覚の中継点: 嗅覚以外のすべての感覚が通る" },
  { key: 'hypothalamus', name: "視床下部", does: "空腹、渇き、体温。下垂体を制御する" },
  { key: 'pituitary', name: "下垂体", does: "内分泌系の司令塔の腺" },
  { key: 'amygdala', name: "扁桃体", does: "感情、特に恐怖と攻撃" },
  { key: 'hippocampus', name: "海馬", does: "新しい顕在記憶(明示的記憶)をつくる" },
  { key: 'reward', name: "報酬中枢", does: "ドーパミン経路: 快感と動機づけ" },
];
export const CORTEX = [
  { key: 'frontal', name: "前頭葉", does: "計画、判断、パーソナリティ(前頭前野)" },
  { key: 'motor', name: "運動野", does: "随意運動。身体の反対側を担当" },
  { key: 'soma', name: "体性感覚野", does: "触覚と身体の位置。反対側を担当" },
  { key: 'parietal', name: "頭頂葉", does: "触覚、空間、数" },
  { key: 'occipital', name: "後頭葉", does: 'vision' },
  { key: 'temporal', name: "側頭葉", does: "聴覚、言語の理解" },
  { key: 'broca', name: "ブローカ野", does: "発話を生み出す(多くは左の前頭葉)" },
  { key: 'wernicke', name: "ウェルニッケ野", does: "言語を理解する(多くは左の側頭葉)" },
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
  W: { name: "覚醒、リラックス", wave: "アルファ波、8–12 Hz", hz: 10, amp: 0.35 },
  N1: { name: "ノンレム睡眠 1", wave: "シータ波、4–7 Hz", hz: 6, amp: 0.45 },
  N2: { name: "ノンレム睡眠 2", wave: "睡眠紡錘波とK複合", hz: 6, amp: 0.4 },
  N3: { name: "ノンレム睡眠 3", wave: "デルタ波、4 Hz未満: 深い眠り", hz: 2, amp: 1 },
  REM: { name: 'REM', wave: "目覚めているときのような速くて小さい波: 逆説睡眠", hz: 18, amp: 0.25 },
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
export const SDT = [["信号あり", 'hit', 'miss'], ["信号なし", "誤警報", "正棄却"]];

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
