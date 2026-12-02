// Muscles and movement: every number the pages quote and the figure draws. Structure and mechanism are the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 10–11): the three muscle tissues, the muscle-to-sarcomere hierarchy, the
// sliding filament and cross-bridge cycle, twitch, summation and tetanus, the energy systems and the three lever
// classes. The twitch and tension traces and the energy curves are illustrations of the textbook pattern, and the
// text says so; the forearm lever's lengths and load are hypothetical. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { types: 12, hierarchy: 20, sarcomere: 8, crossbridge: 10, twitch: 16, energy: 16, lever: 8 };
export const STILL = { types: 1, hierarchy: 14, sarcomere: 4, crossbridge: 4, twitch: 15, energy: 12, lever: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the three muscle tissues; each squeezes on its own period (seconds), dividing RUN.types ----------
export const TYPES = [
  { key: 'skeletal', name: "골격", cells: "길고 원통형이며 핵이 여러 개이고 가로무늬가 있음", control: 'voluntary', where: "뼈에 붙어 있음", p: 2 },
  { key: 'cardiac', name: "심장근", cells: "짧고 가지가 있으며 핵이 하나이고 가로무늬가 있으며 사이원반으로 이어져 있음", control: 'involuntary', where: "심장벽", p: 1 },
  { key: 'smooth', name: "민무늬근", cells: "방추 모양이고 핵이 하나이며 가로무늬가 없음", control: 'involuntary', where: "속이 빈 기관과 혈관의 벽", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "근육", is: "근육 기관: 근육바깥막으로 싸여 있으며 힘줄로 가늘어집니다" },
  { key: 'fascicle', name: "근다발", is: "근육다발막으로 싸인 근섬유 다발" },
  { key: 'fiber', name: "근섬유", is: "세포 하나, 근육속막으로 싸여 있음: 길고 핵이 여러 개" },
  { key: 'myofibril', name: "근원섬유", is: "근절이 이어진 사슬: 각 근섬유를 수백에서 수천 개가 채웁니다" },
  { key: 'sarcomere', name: "근절", is: "수축의 단위, Z판에서 Z판까지" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺가 트로포닌에 결합하고, 트로포미오신이 액틴의 결합 자리를 드러냅니다" },
  { key: 'attach', say: "에너지를 얻은 미오신 머리가 액틴에 결합합니다: 가로다리" },
  { key: 'stroke', say: "힘 내기 단계: 머리가 돌며 액틴을 가운데로 당깁니다. ADP와 인산이 떨어집니다" },
  { key: 'detach', say: "ATP가 머리에 결합하고 머리가 액틴을 놓습니다" },
  { key: 'cock', say: "ATP가 ADP와 인산으로 분해됩니다: 머리가 다음 당김을 위해 다시 젖혀집니다" },
];
export const STEP = 1 / STEPS.length;
export const stepAt = u => Math.min(Math.floor(u / STEP), STEPS.length - 1);

// ---------- twitch, summation, tetanus (an illustrative trace over 1 s) ----------
// one twitch: latent period, contraction, relaxation. Tension saturates as twitches overlap.
export const TW = { latent: 0.01, tau: 0.04 };
export const twitch = t => { const x = (t - TW.latent) / TW.tau; return x > 0 ? x * Math.exp(1 - x) : 0; };
export const STIM = [0.05, 0.27, 0.46, 0.52, 0.58, ...Array.from({ length: 14 }, (_, i) => 0.7 + 0.018 * i)];
const sat = S => 1.6 * S / (S + 0.6);
export const tensionAt = t => sat(STIM.reduce((a, s) => a + twitch(t - s), 0)) / sat(1);
export const phaseAt = t => t < 0.42 ? "단일 수축: 각각 다음 자극 전에 이완합니다" : t < 0.66 ? "파동 가중: 이완하기 전의 자극이 더해집니다" : "강축: 자극이 너무 빨라 장력이 일정하게 유지됩니다";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "저장된 ATP", lasts: "몇 초", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "크레아틴 인산", lasts: "약 10초에서 15초", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "무산소 해당 과정", lasts: "1~2분까지, 젖산을 만듭니다", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "산소 호흡", lasts: "산소와 연료가 있는 동안", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30에서 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "힘점과 작용점 사이에 받침점이 있음", ex: "환추(고리뼈) 위에서 고개를 끄덕임" },
  { cls: 'Second class', order: "받침점과 힘점 사이에 작용점이 있음", ex: "발끝으로 서기: 발볼이 받침점입니다" },
  { cls: 'Third class', order: "받침점과 작용점 사이에 힘점이 있음", ex: "팔꿈치를 굽히는 위팔두갈래근: 몸에서 가장 흔한 형태" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
