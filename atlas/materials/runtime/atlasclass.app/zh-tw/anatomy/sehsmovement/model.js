// Movement and levers: every number the pages quote and the figure draws. Anatomical terms are the standard ones
// (OpenStax Anatomy and Physiology 2e, ch. 1 and 9); levers are moments about a fulcrum. The stature distribution, the
// limb lengths and loads of the neck, calf-raise and biceps-curl levers are hypothetical, and the text says so; the
// saddle-height rule (0.883 × inseam) is a coaching rule of thumb. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { position: 16, planes: 15, flex: 16, abduct: 16, other: 15, squat: 8, anthro: 12, classes: 15, ma: 12, neck: 8, calf: 8, curl: 8 };
export const STILL = { position: 2, planes: 2, flex: 2, abduct: 2, other: 2.5, squat: 4, anthro: 3, classes: 1, ma: 3, neck: 2, calf: 2, curl: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const swing = u => Math.sin(Math.PI * u) ** 2;                     // 0 → 1 → 0 over one stretch: out and back
export const G = 9.8;
export const rad = d => d * Math.PI / 180;
const wave = (u, [lo, hi]) => { const v = Math.sin(2 * Math.PI * u); return v > 0 ? hi * v : -lo * v; };   // 0 → hi → 0 → lo → 0

// ---------- anatomical position and directional terms ----------
export const DIRS = [
  { key: 'supinf', pair: ["上(頭側)", "下(尾側)"], is: "朝向頭部/朝向腳", ex: "頭部在胸部的上方" },
  { key: 'antpost', pair: ["前側", "後側"], is: "朝向前方/朝向後方", ex: "胸骨在脊柱的前方" },
  { key: 'medlat', pair: ["內側", "外側"], is: "朝向正中線 / 遠離正中線", ex: "大腳趾在小腳趾的內側" },
  { key: 'proxdist', pair: ["近端", "遠端"], is: "更靠近 / 更遠離肢體與軀幹的連接處", ex: "手肘在手腕的近端" },
];
export const MORE_DIRS = [["淺層 / 深層", "更靠近 / 更遠離身體表面"], ["背側 / 腹側", "背側 / 前側（手：手背；腳：腳背）"], ["足底 / 掌側", "腳底 / 手掌"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢狀面", divides: "左面和右面", axis: "內外側（額狀）軸", moves: "降與伸、背降與蹠降", ex: "跑步、前滾翻、肱二頭肌彎舉" },
  { key: 'frontal', name: "冠狀面(額狀面)", divides: "前面和後面", axis: "前後（矢狀）軸", moves: "外展與內收、側降、內翻與外翻", ex: "側手翻、開合跳" },
  { key: 'transverse', name: "橫斷（水平）面", divides: "上與下", axis: "縱向（垂直）軸", moves: "旋轉、旋前與旋後、水平外展與水平內收", ex: "擲鐵餅時的轉身、高爾夫揮桿、芭蕾單足旋轉" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "肩的降與伸", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "肘的降與伸", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "膝的降與伸", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "背降與蹠降", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "降", is: "減小關節處的角度（彎曲），發生在矢狀面" },
  { name: "延伸", is: "增大關節處的角度（伸直）；過伸超過解剖學姿勢" },
  { name: "外展", is: "把肢體移離正中線，發生在額狀面" },
  { name: "內收", is: "把肢體移向中線" },
  { name: "轉動", is: "繞一段肢體的長軸轉動：內旋（向內）或外旋（向外）" },
  { name: "環轉", is: "讓肢體末端畫圓，結合了降、外展、伸與內收；肢體畫出一個圓錐" },
  { name: "背降", is: "把腳背朝小腿方向抬起" },
  { name: "蹠降", is: "把腳朝遠離小腿的方向指出，如踮起腳尖" },
];
export const FRONTAL = [
  { key: 'armab', name: "肩的外展與內收", range: [0, 160] },
  { key: 'legab', name: "髖的外展與內收", range: [0, 45] },
  { key: 'neckrot', name: "頭部（在頸部）的旋轉", range: [-70, 70] },
  { key: 'circum', name: "肩的環轉", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "旋前與旋後", is: "轉動前臂，使手掌朝下（旋前）或朝上（旋後）；橈骨越過尺骨", range: [0, 180] },
  { key: 'inv', name: "內翻與外翻", is: "把腳底向內（內翻）或向外（外翻）轉動", range: [-25, 15] },
  { key: 'elev', name: "上提與下降", is: "抬起（帶肩）與放下肩帶", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "蹠降" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "向左旋轉" : "向右旋轉" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["側降", "把軀幹或頸部向側面彎曲"], ["水平外展 / 內收", "在橫斷面上，把抬起的手臂向後 / 向前移動"], ["前伸 / 後縮", "把肩帶向前 / 向後移動"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "髖", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "臀大肌、膕繩肌（下蹲時離心，起身時向心）" },
  { joint: "膝蓋", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "股四頭肌（下蹲時離心，起身時向心）" },
  { joint: "踝", down: 'dorsiflexion', up: "蹠降", plane: 'sagittal', agonist: "腓腸肌與比目魚肌（下蹲時離心，起身時向心）" },
];

// ---------- HL: anthropometry (a hypothetical stature distribution) ----------
export const STAT = { mean: 170, sd: 9 };                                 // cm
export const Z = { 5: -1.645, 25: -0.674, 50: 0, 75: 0.674, 95: 1.645 };
export const PCTS = [5, 25, 50, 75, 95];
export const statureAt = p => STAT.mean + Z[p] * STAT.sd;
export const SEAT = { inseam: 80, k: 0.883 };
export const SEAT_CM = SEAT.inseam * SEAT.k;

// ---------- levers ----------
export const CLASSES = [
  { key: 'first', name: "第一類", order: "支點在施力點與負荷之間", body: "在寰枕關節處點頭；肱三頭肌伸直肘部", other: "蹺蹺板、剪刀" },
  { key: 'second', name: "第二類", order: "負荷在支點與施力點之間", body: "踮起腳尖（跖屈）", other: "獨輪手推車、核桃鉗" },
  { key: 'third', name: "第三類", order: "施力點在支點與負荷之間", body: "肱二頭肌屈肘；身體的大多數關節", other: "釣魚竿、曲棍球棍" },
];
export const MNEMONIC = "FLE 123：支點（Fulcrum）、阻力（Load）或動力（Effort）居中，分別構成第一類、第二類或第三類槓桿";
// the sliding-fulcrum beam: load at one end, effort at the other
export const BEAM = { len: 12, load: 100, cm: 10 };                       // figure units; N; cm per unit
export const maAt = fx => (BEAM.len - fx) / fx;                           // effort arm / load arm
export const effortAt = fx => BEAM.load / maAt(fx);
export const fulcrumAt = u => 2 + 8 * swing(u);
// first class: the head on the neck (hypothetical)
export const NECK = { kg: 5, load: 2, effort: 4 };                         // kg; cm from the joint
export const NECK_W = NECK.kg * G, NECK_E = NECK_W * NECK.load / NECK.effort, NECK_MA = NECK.effort / NECK.load;
// second class: a calf raise on one foot (hypothetical)
export const CALF = { kg: 70, load: 12, effort: 17 };                      // cm from the ball of the foot
export const CALF_W = CALF.kg * G, CALF_E = CALF_W * CALF.load / CALF.effort, CALF_MA = CALF.effort / CALF.load;
// third class: a biceps curl (hypothetical)
export const CURL = { kg: 8, load: 35, effort: 4 };                        // cm from the elbow
export const CURL_W = CURL.kg * G, CURL_E = CURL_W * CURL.load / CURL.effort, CURL_MA = CURL.effort / CURL.load, CURL_SPEED = CURL.load / CURL.effort;
export const CURL_ANG = [10, 120];
export const curlAt = u => CURL_ANG[0] + (CURL_ANG[1] - CURL_ANG[0]) * swing(u);
