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
  { key: 'supinf', pair: ["Superior", "Inferior"], is: "ke arah kepala / ke arah kaki", ex: "kepala adalah superior kepada dada" },
  { key: 'antpost', pair: ["Anterior", "Posterior"], is: "ke arah depan / ke arah belakang", ex: "sternum adalah anterior kepada tulang belakang" },
  { key: 'medlat', pair: ["Medial", "Lateral"], is: "ke arah garis tengah / menjauhi garis tengah", ex: "ibu jari kaki adalah medial kepada jari kelingking kaki" },
  { key: 'proxdist', pair: ["Proksimal", "Distal"], is: "lebih dekat / lebih jauh dari tempat anggota bercantum dengan batang tubuh", ex: "siku adalah proksimal kepada pergelangan tangan" },
];
export const MORE_DIRS = [["Superfisial / dalam", "lebih dekat / lebih jauh dari permukaan badan"], ["Dorsal / ventral", "belakang / hadapan (pada tangan: dorsum; pada kaki: bahagian atas)"], ["Plantar / palmar", "tapak kaki / tapak tangan"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "Satah sagital", divides: "kiri dan kanan", axis: "paksi mediolateral (frontal)", moves: "fleksi dan ekstensi, dorsifleksi dan fleksi plantar", ex: "berlari, jungkir ke hadapan, kerlingan bisep" },
  { key: 'frontal', name: "Satah frontal (koronal)", divides: "depan dan belakang", axis: "paksi anteroposterior (sagital)", moves: "abduksi dan adduksi, fleksi lateral, inversi dan eversi", ex: "roda pedati, lompat bintang" },
  { key: 'transverse', name: "Satah melintang (mengufuk)", divides: "atas dan bawah", axis: "paksi membujur (menegak)", moves: "putaran, pronasi dan supinasi, abduksi dan adduksi mendatar", ex: "pusingan cakera, hayunan golf, piruet" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "Fleksi dan ekstensi bahu", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "Fleksi dan ekstensi siku", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "Fleksi dan ekstensi lutut", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "Dorsifleksi dan fleksi plantar", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "Fleksi", is: "mengurangkan sudut pada sendi (membengkok), dalam satah sagital" },
  { name: "Sambungan", is: "menambah sudut pada sendi (meluruskan); hiperekstensi melepasi posisi anatomi" },
  { name: "Abduksi", is: "menggerakkan anggota menjauhi garis tengah, dalam satah frontal" },
  { name: "Adduksi", is: "menggerakkan anggota ke arah garis tengah" },
  { name: "Putaran", is: "berpusing pada paksi panjang sesuatu segmen: medial (ke dalam) atau lateral (ke luar)" },
  { name: "Sirkumduksi", is: "menggerakkan hujung anggota dalam bulatan, menggabungkan fleksi, abduksi, ekstensi dan adduksi; anggota itu melakar kon" },
  { name: "Dorsifleksi", is: "membawa bahagian atas kaki ke arah tulang kering" },
  { name: "Fleksi plantar", is: "menghalakan kaki menjauhi tulang kering, seperti ketika berjingkat" },
];
export const FRONTAL = [
  { key: 'armab', name: "Abduksi dan adduksi bahu", range: [0, 160] },
  { key: 'legab', name: "Abduksi dan adduksi pinggul", range: [0, 45] },
  { key: 'neckrot', name: "Putaran kepala (pada leher)", range: [-70, 70] },
  { key: 'circum', name: "Sirkumduksi bahu", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "Pronasi dan supinasi", is: "memusingkan lengan bawah supaya tapak tangan menghadap ke bawah (pronasi) atau ke atas (supinasi); tulang radius menyilang tulang ulna", range: [0, 180] },
  { key: 'inv', name: "Inversi dan eversi", is: "memusingkan tapak kaki ke dalam (inversi) atau ke luar (eversi)", range: [-25, 15] },
  { key: 'elev', name: "Elevasi dan depresi", is: "mengangkat (angkat bahu) dan menurunkan gelang bahu", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "fleksi plantar" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "putaran ke kiri" : "putaran ke kanan" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["Fleksi lateral", "membengkokkan batang badan atau leher ke tepi"], ["Abduksi / adduksi mengufuk", "menggerakkan lengan yang diangkat ke belakang / ke hadapan dalam satah melintang"], ["Protraksi / retraksi", "menggerakkan gelang bahu ke hadapan / ke belakang"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "Pinggul", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "otot gluteus maksimus, hamstring (eksentrik semasa turun, konsentrik semasa naik)" },
  { joint: "Lutut", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "otot kuadrisep (eksentrik semasa turun, konsentrik semasa naik)" },
  { joint: "Buku lali", down: 'dorsiflexion', up: "fleksi plantar", plane: 'sagittal', agonist: "otot gastroknemius dan soleus (eksentrik semasa turun, konsentrik semasa naik)" },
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
  { key: 'first', name: "Kelas pertama", order: "fulkrum antara usaha dan beban", body: "mengangguk kepala pada sendi atlanto-oksipital; trisep meluruskan siku", other: "jongkang-jongket, gunting" },
  { key: 'second', name: "Kelas kedua", order: "beban antara fulkrum dan usaha", body: "berjengket (fleksi plantar)", other: "kereta sorong, pemecah kacang" },
  { key: 'third', name: "Kelas ketiga", order: "usaha antara fulkrum dan beban", body: "bisep membengkokkan siku; kebanyakan sendi dalam badan", other: "joran pancing, kayu hoki" },
];
export const MNEMONIC = "FLE 123: Fulkrum (F), Beban (L, load) atau Usaha (E, effort) di tengah menjadikan tuas kelas pertama, kedua atau ketiga";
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
