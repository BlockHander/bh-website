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
  { key: 'supinf', pair: ['Superior', 'Inferior'], is: 'toward the head / toward the feet', ex: 'the head is superior to the chest' },
  { key: 'antpost', pair: ['Anterior', 'Posterior'], is: 'toward the front / toward the back', ex: 'the sternum is anterior to the spine' },
  { key: 'medlat', pair: ['Medial', 'Lateral'], is: 'toward the midline / away from the midline', ex: 'the big toe is medial to the little toe' },
  { key: 'proxdist', pair: ['Proximal', 'Distal'], is: 'nearer to / farther from the limb’s attachment to the trunk', ex: 'the elbow is proximal to the wrist' },
];
export const MORE_DIRS = [['Superficial / deep', 'nearer to / farther from the body surface'], ['Dorsal / ventral', 'the back / the front (of the hand: dorsum; of the foot: the top)'], ['Plantar / palmar', 'the sole of the foot / the palm of the hand']];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: 'Sagittal plane', divides: 'left and right', axis: 'mediolateral (frontal) axis', moves: 'flexion and extension, dorsiflexion and plantar flexion', ex: 'running, a forward roll, a biceps curl' },
  { key: 'frontal', name: 'Frontal (coronal) plane', divides: 'front and back', axis: 'anteroposterior (sagittal) axis', moves: 'abduction and adduction, lateral flexion, inversion and eversion', ex: 'a cartwheel, a jumping jack' },
  { key: 'transverse', name: 'Transverse (horizontal) plane', divides: 'upper and lower', axis: 'longitudinal (vertical) axis', moves: 'rotation, pronation and supination, horizontal abduction and adduction', ex: 'a discus turn, a golf swing, a pirouette' },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: 'Shoulder flexion and extension', joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: 'Elbow flexion and extension', joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: 'Knee flexion and extension', joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: 'Dorsiflexion and plantar flexion', joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: 'Flexion', is: 'decreasing the angle at a joint (bending), in the sagittal plane' },
  { name: 'Extension', is: 'increasing the angle at a joint (straightening); hyperextension goes beyond the anatomical position' },
  { name: 'Abduction', is: 'moving a limb away from the midline, in the frontal plane' },
  { name: 'Adduction', is: 'moving a limb toward the midline' },
  { name: 'Rotation', is: 'turning about a segment’s long axis: medial (inward) or lateral (outward)' },
  { name: 'Circumduction', is: 'moving the end of a limb in a circle, combining flexion, abduction, extension and adduction; the limb traces a cone' },
  { name: 'Dorsiflexion', is: 'bringing the top of the foot toward the shin' },
  { name: 'Plantar flexion', is: 'pointing the foot away from the shin, as in rising on tiptoe' },
];
export const FRONTAL = [
  { key: 'armab', name: 'Shoulder abduction and adduction', range: [0, 160] },
  { key: 'legab', name: 'Hip abduction and adduction', range: [0, 45] },
  { key: 'neckrot', name: 'Rotation of the head (at the neck)', range: [-70, 70] },
  { key: 'circum', name: 'Circumduction of the shoulder', range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: 'Pronation and supination', is: 'turning the forearm so the palm faces down (pronation) or up (supination); the radius crosses over the ulna', range: [0, 180] },
  { key: 'inv', name: 'Inversion and eversion', is: 'turning the sole of the foot inward (inversion) or outward (eversion)', range: [-25, 15] },
  { key: 'elev', name: 'Elevation and depression', is: 'raising (a shrug) and lowering the shoulder girdle', range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : 'plantar flexion' }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? 'rotation to the left' : 'rotation to the right' }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [['Lateral flexion', 'bending the trunk or neck sideways'], ['Horizontal abduction / adduction', 'moving the raised arm backward / forward in the transverse plane'], ['Protraction / retraction', 'moving the shoulder girdle forward / back']];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: 'Hip', down: 'flexion', up: 'extension', plane: 'sagittal', agonist: 'gluteus maximus, hamstrings (eccentric down, concentric up)' },
  { joint: 'Knee', down: 'flexion', up: 'extension', plane: 'sagittal', agonist: 'quadriceps (eccentric down, concentric up)' },
  { joint: 'Ankle', down: 'dorsiflexion', up: 'plantar flexion', plane: 'sagittal', agonist: 'gastrocnemius and soleus (eccentric down, concentric up)' },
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
  { key: 'first', name: 'First class', order: 'fulcrum between effort and load', body: 'nodding the head at the atlanto-occipital joint; the triceps extending the elbow', other: 'a seesaw, scissors' },
  { key: 'second', name: 'Second class', order: 'load between fulcrum and effort', body: 'rising on tiptoe (plantar flexion)', other: 'a wheelbarrow, a nutcracker' },
  { key: 'third', name: 'Third class', order: 'effort between fulcrum and load', body: 'the biceps flexing the elbow; most joints of the body', other: 'a fishing rod, a hockey stick' },
];
export const MNEMONIC = 'FLE 123: the Fulcrum, Load or Effort in the middle makes a first-, second- or third-class lever';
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
