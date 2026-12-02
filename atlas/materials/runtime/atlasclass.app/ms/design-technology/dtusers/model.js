// Designing for people: every number the pages quote and the figure draws. The populations are hypothetical but
// realistic (stature and popliteal height close to published adult surveys), treated as normal, so every percentile
// is computed here from a mean and a standard deviation. Body proportions are Drillis and Contini's (../anthro.js).
import { BODY, HIP_STAND } from '../anthro.js';

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();

export const RUN = { crowd: 24, measure: 16, curve: 18, seat: 16, posture: 14, mapping: 20, survey: 16, empathy: 20, ucd: 24, ramp: 16, pleasure: 20 };
export const STILL = { crowd: 8.5, measure: 6, curve: 4.5, seat: 4, posture: 3.5, mapping: 16, survey: 13, empathy: 18, ucd: 9, ramp: 4, pleasure: 6 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];
// which of n equal steps of a run we are in, and how far through it
export const cycle = (s, k, n) => { const x = U(s, k) * n; return { k: Math.min(Math.floor(x), n - 1), u: frac(x) }; };

// ---------- the normal distribution ----------
// Φ(z) by Abramowitz and Stegun 7.1.26 (error under 1.5 × 10⁻⁷); its inverse by bisection
const erf = x => { const s = Math.sign(x), t = 1 / (1 + 0.3275911 * Math.abs(x)); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
export const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
export const zOf = p => { let lo = -6, hi = 6; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
export const pdf = (x, mu, sd) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
export const pct = (p, P) => P.mu + zOf(p / 100) * P.sd;          // the p-th percentile of population P (mm)
export const rank = (x, P) => 100 * Phi((x - P.mu) / P.sd);        // the percentile a value sits at
export const Z95 = zOf(0.95);

// ---------- A1.1 stature: hypothetical adult men ----------
export const STAT = { mu: 1755, sd: 72 };                         // mm
export const P5 = pct(5, STAT), P50 = pct(50, STAT), P95 = pct(95, STAT);
// a doorway's head height: what percentile of these men it clears, standing (no shoes, no allowance)
export const DOOR = 1900;
export const DOOR_Z = (DOOR - STAT.mu) / STAT.sd, DOOR_RANK = rank(DOOR, STAT);
// the opener's row of people, by percentile
export const ROW = [1, 5, 25, 50, 75, 95, 99];

// ---------- A1.1 static and dynamic data from the body's proportions (a 50th-percentile man) ----------
export const BODYMM = {
  stature: P50, eye: (HIP_STAND + BODY.trunk + BODY.neck) * P50, shoulder: (HIP_STAND + BODY.trunk) * P50,
  elbow: (HIP_STAND + BODY.trunk - BODY.upper) * P50, arm: (BODY.upper + BODY.fore + BODY.hand / 2) * P50,
};
BODYMM.reachUp = BODYMM.shoulder + BODYMM.arm;                    // vertical grip reach: shoulder height + arm to the grip
export const gripAt = a => BODYMM.shoulder - BODYMM.arm * Math.cos(a);  // grip height with the straight arm at angle a from hanging
export const armAngle = u => Math.PI * (0.05 + 0.95 * (1 - Math.cos(2 * Math.PI * u)) / 2);

// ---------- A1.1 the adjustable seat: popliteal height of a hypothetical adult population, men and women ----------
export const POP = { mu: 440, sd: 28 };                           // mm
export const SHOE = 25;                                           // mm, a shoe allowance
export const POP5 = pct(5, POP), POP95 = pct(95, POP);
export const SEAT_LO = POP5 + SHOE, SEAT_HI = POP95 + SHOE, SEAT_RANGE = SEAT_HI - SEAT_LO;
// a fixed seat 470 mm high: the share of users (in shoes) whose feet don't reach the floor
export const FIXED = 470, FIXED_SHORT = rank(FIXED - SHOE, POP);
export const seatP = u => 5 + 90 * (1 - Math.cos(2 * Math.PI * u)) / 2;   // the user's percentile over the loop
// the figure: popliteal height is about 0.255 of stature (thigh underside at the knee, feet flat)
export const POPL_H = BODY.ankle + BODY.shank - 0.03;

// ---------- A1.1 physiological factors: where the eyes look ----------
export const DESK = { seat: 440, desk: 720, eye: 440 + (0.03 + BODY.trunk + BODY.neck) * P50 };
export const SCREENS = [
  { key: 'laptop', name: "komputer riba di atas meja", c: 720 + 120, d: 500 },
  { key: 'monitor', name: "monitor pada lengan", c: 1050, d: 600 },
];
export const gaze = s => Math.atan2(DESK.eye - s.c, s.d) * 180 / Math.PI;   // degrees below horizontal
export const GAZE = Object.fromEntries(SCREENS.map(s => [s.key, gaze(s)]));
export const bow = g => Math.max(0, g - EYE_ROLL);                 // neck flexion, degrees
// head mass and how far its centre of mass moves forward of the neck as it bows (moment = m g d sin θ, d = 0.10 m)
export const HEAD = { m: 5, d: 0.10, g: 9.81 };
export const neckMoment = deg => HEAD.m * HEAD.g * HEAD.d * Math.sin(deg * Math.PI / 180);
export const EYE_ROLL = 15;                                       // degrees the eyes look down comfortably; the neck bows for the rest
export const NOISE = { limit: 85, hours: 8 };                     // dB(A) over an 8 h day: the usual action level

// ---------- A2.1 a survey: 40 hypothetical answers to “The kettle is easy to pour” (1 strongly disagree … 5 strongly agree) ----------
export const LIKERT = ["sangat tidak setuju", 'disagree', 'neutral', 'agree', "sangat setuju"];
export const COUNTS = [3, 5, 8, 14, 10];
export const N = COUNTS.reduce((a, b) => a + b, 0);
export const MEAN = COUNTS.reduce((a, c, i) => a + c * (i + 1), 0) / N;
export const MODE = COUNTS.indexOf(Math.max(...COUNTS)) + 1;
// the median: the middle of the forty answers in order (the 20th and 21st)
export const MEDIAN = (() => { const a = COUNTS.flatMap((c, i) => Array(c).fill(i + 1)); return (a[N / 2 - 1] + a[N / 2]) / 2; })();
export const AGREE = (COUNTS[3] + COUNTS[4]) / N * 100;
// the answers in the order they arrive (a fixed shuffle, so the bars grow unevenly)
export const ORDER = (() => { let seed = 2027; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647; const a = COUNTS.flatMap((c, i) => Array(c).fill(i)); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const countsAt = n => { const c = [0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) c[ORDER[i]]++; return c; };
export const arrived = u => Math.min(N, Math.floor(N * smooth(0.03, 0.6, u) + 1e-9));

// ---------- A2.1 the persona and the empathy map ----------
export const PERSONA = { name: "Maya", age: 71, about: "guru bersara, tinggal sendirian, artritis pada kedua-dua tangan", goal: "membuat teh tanpa bantuan" };
export const QUADS = ['says', 'thinks', 'does', 'feels'];
export const NOTES = [
  ['says', "“Saya hanya mengisinya separuh”"], ['does', "menuang dengan dua tangan"], ['feels', "takut melecur"], ['thinks', "“Saya tidak mahu minta bantuan”"],
  ['does', "menggelongsorkannya, tidak pernah mengangkatnya"], ['says', "“suisnya terlalu keras”"], ['feels', "bangga kerana berjaya sendiri"], ['thinks', "“cerek baharu nampak rumit”"],
];

// ---------- B1.1 the user-centred design cycle (ISO 9241-210's four activities) ----------
export const UCD = [
  ["Memahami konteks penggunaan", "siapa pengguna, tugas mereka, di mana dan bagaimana"],
  ["Menentukan keperluan pengguna", "apa yang reka bentuk mesti lakukan untuk mereka, secara boleh diukur"],
  ["Menghasilkan penyelesaian reka bentuk", "lakaran, model dan prototaip"],
  ["Menilai berdasarkan keperluan", "pengguna mencubanya; apa yang gagal menghantar pasukan berpusing semula"],
];
export const LAPS = 3;
export const HANDLE = [0.07, 0.11, 0.15];                          // the kettle's handle grows thicker each lap (figure)

// ---------- C1.2 a ramp beside steps (1 : 12, the usual maximum slope for a wheelchair ramp) ----------
export const RAMP = { rise: 600, slope: 12, step: 200 };          // mm, run per unit rise, mm
RAMP.run = RAMP.rise * RAMP.slope;
RAMP.angle = Math.atan(1 / RAMP.slope) * 180 / Math.PI;
RAMP.length = Math.hypot(RAMP.run, RAMP.rise);
RAMP.steps = RAMP.rise / RAMP.step;
export const UD = [
  ["Penggunaan saksama", "berguna kepada orang yang pelbagai kebolehan, cara penggunaan yang sama untuk semua"],
  ["Fleksibiliti dalam penggunaan", "kidal atau tidak, pantas atau perlahan"],
  ["Penggunaan yang mudah dan intuitif", "mudah difahami walau apa pun pengalaman pengguna"],
  ["Maklumat yang boleh dikesan", "maklumat yang perlu sampai kepada setiap deria: penglihatan, bunyi, sentuhan"],
  ["Toleransi terhadap ralat", "bahaya dan akibat kesilapan diminimumkan"],
  ["Usaha fizikal yang rendah", "digunakan dengan cekap, selesa, dengan sedikit keletihan"],
  ["Saiz dan ruang untuk pendekatan dan penggunaan", "boleh dicapai dan digunakan walau apa pun saiz badan, postur atau mobiliti"],
];

// ---------- C1.3 Jordan's four pleasures, on a hypothetical kettle ----------
export const PLEASURES = [
  ["Fisio", "badan dan deria", "pemegang yang hangat dan seimbang; mendidih dengan senyap"],
  ["Sosio", "hubungan dan status", "cerek yang dikomen oleh tetamu"],
  ["Psiko", "minda dan emosi", "bunyi klik yang memuaskan; tiada kebimbangan ia akan tumpah"],
  ["Ideo", "nilai dan citarasa", "keluli kitar semula dan tapak yang boleh dibaiki"],
];
export const NEEDS = ["Kefungsian", "Kebolehgunaan", "Keseronokan"];
