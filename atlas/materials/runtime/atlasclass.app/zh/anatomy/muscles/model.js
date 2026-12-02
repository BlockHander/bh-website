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
  { key: 'skeletal', name: "骨骼系统", cells: "细长的圆柱状,有多个细胞核,有横纹", control: 'voluntary', where: "附着在骨上", p: 2 },
  { key: 'cardiac', name: "心肌", cells: "短而有分支,一个细胞核,有横纹,由闰盘连接", control: 'involuntary', where: "心脏壁", p: 1 },
  { key: 'smooth', name: "平滑肌", cells: "梭形,一个细胞核,没有横纹", control: 'involuntary', where: "中空器官和血管的壁", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "肌肉", is: "整块肌肉,外包肌外膜,逐渐变细,连到肌腱" },
  { key: 'fascicle', name: "肌束", is: "一束肌纤维,外包肌束膜" },
  { key: 'fiber', name: "肌纤维", is: "一个细胞,外包肌内膜:细长,有多个细胞核" },
  { key: 'myofibril', name: "肌原纤维", is: "由肌节连成的链;每条肌纤维中有数百到数千条" },
  { key: 'sarcomere', name: "肌节", is: "收缩的单位,从一个 Z 盘到下一个 Z 盘" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺ 与肌钙蛋白结合;原肌球蛋白露出肌动蛋白上的结合位点" },
  { key: 'attach', say: "获得能量的肌球蛋白头部与肌动蛋白结合:形成横桥" },
  { key: 'stroke', say: "动力冲程:头部转动,把肌动蛋白拉向中心;ADP 和磷酸离开" },
  { key: 'detach', say: "ATP 与头部结合,头部松开肌动蛋白" },
  { key: 'cock', say: "ATP 分解为 ADP 和磷酸:头部重新绷紧,为下一次冲程做好准备" },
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
export const phaseAt = t => t < 0.42 ? "单次抽搐:每次都在下一次之前舒张" : t < 0.66 ? "波的总和:在舒张之前又来一个刺激,张力叠加" : "强直收缩:刺激快到张力保持稳定";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "储存的 ATP", lasts: "几秒钟", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "磷酸肌酸", lasts: "约 10 到 15 秒", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "无氧糖酵解", lasts: "最多一两分钟;产生乳酸", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "有氧呼吸", lasts: "只要氧和燃料还在就能持续", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30 到 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "支点在用力点和阻力点之间", ex: "头在寰椎上点头" },
  { cls: 'Second class', order: "阻力点在支点和用力点之间", ex: "踮起脚尖:脚掌前部是支点" },
  { cls: 'Third class', order: "用力点在支点和阻力点之间", ex: "肱二头肌使肘关节屈曲;这是人体中最常见的一种" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
