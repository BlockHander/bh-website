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
  { key: 'supinf', pair: ["上方", "下方"], is: "頭側 / 足側", ex: "頭は胸より上方にある" },
  { key: 'antpost', pair: ["前方", "後方"], is: "前側 / 後ろ側", ex: "胸骨は脊柱より前方にある" },
  { key: 'medlat', pair: ["内側", "外側"], is: "正中線に近い / 正中線から遠い", ex: "母趾は小趾より内側にある" },
  { key: 'proxdist', pair: ["近位", "遠位"], is: "手足の体幹への付け根に近い / 遠い", ex: "肘は手首より近位にある" },
];
export const MORE_DIRS = [["浅 / 深", "体の表面に近い / 遠い"], ["背側 / 腹側", "背側 / 前側（手では手背、足では足背）"], ["足底側 / 手掌側", "足の裏 / 手のひら"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢状面", divides: "左と右", axis: "内外側（前額）軸", moves: "屈曲と伸展、背屈と底屈", ex: "走ること、前転、上腕二頭筋のカール" },
  { key: 'frontal', name: "前頭面（冠状面）", divides: "前と後ろ", axis: "前後（矢状）軸", moves: "外転と内転、側屈、内がえしと外がえし", ex: "側転、ジャンピングジャック" },
  { key: 'transverse', name: "横断（水平）面", divides: "上と下", axis: "縦（鉛直）軸", moves: "回旋、回内と回外、水平外転と水平内転", ex: "円盤投げのターン、ゴルフのスイング、ピルエット" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "肩の屈曲と伸展", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "肘の屈曲と伸展", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "膝の屈曲と伸展", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "背屈と底屈", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "屈曲", is: "矢状面で、関節の角度を小さくすること（曲げる）" },
  { name: "拡張", is: "関節の角度を大きくすること（伸ばす）。過伸展は解剖学的立位を越える" },
  { name: "外転", is: "前額面で、手足を正中線から離すこと" },
  { name: "内転", is: "四肢を正中線に向かって動かす" },
  { name: "剛体の回転", is: "部分の長軸を中心に回ること：内旋（内向き）または外旋（外向き）" },
  { name: "分回し", is: "手足の先を円を描くように動かすこと。屈曲、外転、伸展、内転を組み合わせ、手足は円すいを描く" },
  { name: "背屈", is: "足の甲をすねに近づけること" },
  { name: "底屈", is: "つま先立ちのように、足をすねから遠ざける向きに伸ばすこと" },
];
export const FRONTAL = [
  { key: 'armab', name: "肩の外転と内転", range: [0, 160] },
  { key: 'legab', name: "股関節の外転と内転", range: [0, 45] },
  { key: 'neckrot', name: "頭の回旋（首で）", range: [-70, 70] },
  { key: 'circum', name: "肩の分回し", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "回内と回外", is: "手のひらが下を向く（回内）または上を向く（回外）ように前腕を回すこと。橈骨が尺骨の上で交差する", range: [0, 180] },
  { key: 'inv', name: "内がえしと外がえし", is: "足の裏を内側（内がえし）または外側（外がえし）に向けること", range: [-25, 15] },
  { key: 'elev', name: "挙上と下制", is: "肩甲帯を上げる（肩をすくめる）、下げること", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "底屈" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "左への回旋" : "右への回旋" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["側屈", "体幹や首を横に曲げる"], ["水平外転 / 水平内転", "水平面で、上げた腕を後ろ / 前へ動かすこと"], ["前方突出 / 後退", "肩甲帯を前 / 後ろへ動かすこと"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "股関節", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "大殿筋、ハムストリングス（下がるときは伸張性、上がるときは短縮性）" },
  { joint: "膝", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "大腿四頭筋（下がるときは伸張性、上がるときは短縮性）" },
  { joint: "足関節", down: 'dorsiflexion', up: "底屈", plane: 'sagittal', agonist: "腓腹筋とヒラメ筋（下がるときは伸張性、上がるときは短縮性）" },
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
  { key: 'first', name: "第1種", order: "力点と荷重のあいだに支点", body: "後頭下関節（環椎後頭関節）で頭をうなずかせる。上腕三頭筋が肘を伸ばす", other: "シーソー、はさみ" },
  { key: 'second', name: "第2種", order: "支点と力点のあいだに荷重", body: "つま先立ち（底屈）", other: "手押し車、くるみ割り" },
  { key: 'third', name: "第3種", order: "支点と荷重のあいだに力点", body: "上腕二頭筋が肘を曲げる。体のほとんどの関節", other: "釣りざお、ホッケーのスティック" },
];
export const MNEMONIC = "FLE 123：真ん中に支点（Fulcrum）、作用点（Load）、力点（Effort）のどれがあるかで、第1種、第2種、第3種のてこになる";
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
