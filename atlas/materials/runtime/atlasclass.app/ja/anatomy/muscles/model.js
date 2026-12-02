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
  { key: 'skeletal', name: "骨格系", cells: "長い円柱形で、核が多く、横紋がある", control: 'voluntary', where: "骨についている", p: 2 },
  { key: 'cardiac', name: "心筋", cells: "短く枝分かれし、核は1つで、横紋があり、介在板でつながる", control: 'involuntary', where: "心臓の壁", p: 1 },
  { key: 'smooth', name: "平滑筋", cells: "紡錘形で、核は1つで、横紋がない", control: 'involuntary', where: "管状の器官や血管の壁", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "筋肉", is: "筋全体。筋上膜におおわれ、先は腱へとほそくなる" },
  { key: 'fascicle', name: "筋束", is: "筋周膜に包まれた線維の束" },
  { key: 'fiber', name: "筋線維", is: "1つの細胞で、筋内膜に包まれる。長く、核が多い" },
  { key: 'myofibril', name: "筋原線維", is: "サルコメアが連なったもの。1本の線維に何百から何千も入っている" },
  { key: 'sarcomere', name: "サルコメア", is: "収縮の単位。Z 板から Z 板まで" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺ がトロポニンに結合し、トロポミオシンがアクチンの結合部位を露出させる" },
  { key: 'attach', say: "エネルギーをもったミオシン頭部がアクチンに結合する：クロスブリッジ" },
  { key: 'stroke', say: "パワーストローク：頭部が回転し、アクチンを中心へ引く。ADP とリン酸が離れる" },
  { key: 'detach', say: "ATP が頭部に結合し、頭部がアクチンを放す" },
  { key: 'cock', say: "ATP が ADP とリン酸に分解される：頭部が次のストロークに備えてもとにもどる" },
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
export const phaseAt = t => t < 0.42 ? "単収縮：次の刺激の前に、それぞれ弛緩する" : t < 0.66 ? "加重（重ね合わせ）：弛緩する前の刺激が加わる" : "強縮：刺激がとても速く、張力が一定に保たれる";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "貯蔵されている ATP", lasts: "数秒", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "クレアチンリン酸", lasts: "約 10～15 秒", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "嫌気的な解糖", lasts: "1～2分ほどまで。乳酸ができる", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "好気呼吸", lasts: "酸素と燃料が続くかぎり", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30～32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "力点と荷重のあいだに支点", ex: "環椎の上で頭がうなずく" },
  { cls: 'Second class', order: "支点と力点のあいだに荷重", ex: "つま先で立つ：足の指の付け根が支点" },
  { cls: 'Third class', order: "支点と荷重のあいだに力点", ex: "上腕二頭筋が肘を曲げる。体でいちばん多い" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
