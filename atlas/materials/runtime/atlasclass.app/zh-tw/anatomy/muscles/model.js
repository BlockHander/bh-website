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
  { key: 'skeletal', name: "骨骼系統", cells: "長圓柱形,有多個細胞核,有橫紋", control: 'voluntary', where: "附著在骨骼上", p: 2 },
  { key: 'cardiac', name: "心肌", cells: "短而有分支,一個細胞核,有橫紋,由閏盤相連", control: 'involuntary', where: "心臟壁", p: 1 },
  { key: 'smooth', name: "平滑肌", cells: "紡錘形,一個細胞核,沒有橫紋", control: 'involuntary', where: "中空器官與血管的壁", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "肌肉", is: "整條肌肉,外面包著肌外膜,尾端漸細成為肌腱" },
  { key: 'fascicle', name: "肌束", is: "一束肌纖維,外面包著肌束膜" },
  { key: 'fiber', name: "肌纖維", is: "一個細胞,外面包著肌內膜:很長,有多個細胞核" },
  { key: 'myofibril', name: "肌原纖維", is: "一串肌節;每條肌纖維裡有數百到數千條" },
  { key: 'sarcomere', name: "肌節", is: "收縮的單位,從 Z 盤到 Z 盤" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺ 與肌鈣蛋白結合;原肌球蛋白露出肌動蛋白上的結合位置" },
  { key: 'attach', say: "有能量的肌凝蛋白頭部與肌動蛋白結合:形成橫橋" },
  { key: 'stroke', say: "動力擺動:頭部轉動,把肌動蛋白拉向中心;ADP 與磷酸離開" },
  { key: 'detach', say: "ATP 與頭部結合,頭部放開肌動蛋白" },
  { key: 'cock', say: "ATP 分解成 ADP 與磷酸:頭部重新扳回,準備下一次擺動" },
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
export const phaseAt = t => t < 0.42 ? "單收縮:每一次都在下一次之前放鬆" : t < 0.66 ? "波的加成:在放鬆之前再給一次刺激,張力就會疊加" : "強直收縮:刺激太快,使張力保持穩定";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "儲存的 ATP", lasts: "幾秒鐘", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "肌酸磷酸", lasts: "約 10 到 15 秒", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "無氧糖解", lasts: "最久一兩分鐘;產生乳酸", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "有氧呼吸", lasts: "只要氧氣與燃料還在就能持續", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30 到 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "支點在施力點與負荷之間", ex: "頭在寰椎上點頭" },
  { cls: 'Second class', order: "負荷在支點與施力點之間", ex: "踮起腳尖:腳掌前部是支點" },
  { cls: 'Third class', order: "施力點在支點與負荷之間", ex: "二頭肌使手肘彎曲;這是身體中最常見的一類" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
