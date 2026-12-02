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
  { key: 'supinf', pair: ["上", "下"], is: "朝向头部 / 朝向足部", ex: "头部在胸部的上方" },
  { key: 'antpost', pair: ["前侧", "后侧"], is: "朝向前面 / 朝向后面", ex: "胸骨在脊柱的前方" },
  { key: 'medlat', pair: ["内侧", "外侧"], is: "朝向正中线 / 远离正中线", ex: "大脚趾在小脚趾的内侧" },
  { key: 'proxdist', pair: ["近端", "远端"], is: "更靠近 / 更远离肢体与躯干的连接处", ex: "肘在腕的近端" },
];
export const MORE_DIRS = [["浅层 / 深层", "更靠近 / 更远离身体表面"], ["背侧 / 腹侧", "背侧 / 前侧（手：手背；脚：脚背）"], ["足底 / 掌侧", "脚底 / 手掌"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢状面", divides: "左面和右面", axis: "内外侧(额状)轴", moves: "屈和伸、背屈和跖屈", ex: "跑步、前滚翻、肱二头肌弯举" },
  { key: 'frontal', name: "冠状面(额状面)", divides: "前面和后面", axis: "前后(矢状)轴", moves: "外展和内收、侧屈、内翻和外翻", ex: "侧手翻、开合跳" },
  { key: 'transverse', name: "横断(水平)面", divides: "上与下", axis: "纵向(垂直)轴", moves: "旋转、旋前和旋后、水平外展和水平内收", ex: "掷铁饼时的转身、高尔夫挥杆、芭蕾单足旋转" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "肩的屈与伸", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "肘的屈与伸", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "膝的屈与伸", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "背屈与跖屈", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "屈", is: "减小关节处的角度（弯曲），发生在矢状面" },
  { name: "扩展", is: "增大关节处的角度（伸直）；过伸超过解剖学姿势" },
  { name: "外展", is: "把肢体移离正中线，发生在额状面" },
  { name: "内收", is: "把肢体移向中线" },
  { name: "转动", is: "绕一段肢体的长轴转动：内旋（向内）或外旋（向外）" },
  { name: "环转", is: "让肢体末端画圆，结合了屈、外展、伸和内收；肢体画出一个圆锥" },
  { name: "背屈", is: "把脚背朝小腿方向抬起" },
  { name: "跖屈", is: "把脚朝远离小腿的方向指出，如踮起脚尖" },
];
export const FRONTAL = [
  { key: 'armab', name: "肩的外展与内收", range: [0, 160] },
  { key: 'legab', name: "髋的外展与内收", range: [0, 45] },
  { key: 'neckrot', name: "头部(在颈部)的旋转", range: [-70, 70] },
  { key: 'circum', name: "肩的环转", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "旋前与旋后", is: "转动前臂，使手掌朝下（旋前）或朝上（旋后）；桡骨越过尺骨", range: [0, 180] },
  { key: 'inv', name: "内翻与外翻", is: "把脚底向内（内翻）或向外（外翻）转动", range: [-25, 15] },
  { key: 'elev', name: "上提与下降", is: "抬起（耸肩）和放下肩带", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "跖屈" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "向左旋转" : "向右旋转" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["侧屈", "把躯干或颈部向侧面弯曲"], ["水平外展 / 内收", "在横断面上，把抬起的手臂向后 / 向前移动"], ["前伸 / 后缩", "把肩带向前 / 向后移动"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "髋", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "臀大肌、腘绳肌（下蹲时离心，起身时向心）" },
  { joint: "膝盖", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "股四头肌（下蹲时离心，起身时向心）" },
  { joint: "踝", down: 'dorsiflexion', up: "跖屈", plane: 'sagittal', agonist: "腓肠肌和比目鱼肌（下蹲时离心，起身时向心）" },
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
  { key: 'first', name: "第一类", order: "支点在用力点和阻力点之间", body: "在寰枕关节处点头；肱三头肌伸直肘部", other: "跷跷板、剪刀" },
  { key: 'second', name: "第二类", order: "阻力点在支点和用力点之间", body: "踮起脚尖(跖屈)", other: "独轮手推车、胡桃夹" },
  { key: 'third', name: "第三类", order: "用力点在支点和阻力点之间", body: "肱二头肌屈肘；身体的大多数关节", other: "钓鱼竿、曲棍球棍" },
];
export const MNEMONIC = "FLE 123：支点（Fulcrum）、阻力（Load）或动力（Effort）居中，分别构成第一类、第二类或第三类杠杆";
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
