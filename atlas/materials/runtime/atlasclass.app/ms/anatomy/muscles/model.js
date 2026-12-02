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
  { key: 'skeletal', name: "Rangka", cells: "panjang, silinder, banyak nukleus, berjalur", control: 'voluntary', where: "melekat pada tulang", p: 2 },
  { key: 'cardiac', name: "Jantung", cells: "pendek, bercabang, satu nukleus, berjalur, bercantum oleh cakera interkalat", control: 'involuntary', where: "dinding jantung", p: 1 },
  { key: 'smooth', name: "Licin", cells: "berbentuk gelendong, satu nukleus, tidak berjalur", control: 'involuntary', where: "dinding organ berongga dan salur", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "Otot", is: "organ, dibalut epimisium, meruncing menjadi tendon" },
  { key: 'fascicle', name: "Fasikel", is: "seikat gentian dibalut perimisium" },
  { key: 'fiber', name: "Gentian otot", is: "satu sel, dibalut endomisium: panjang, dengan banyak nukleus" },
  { key: 'myofibril', name: "Miofibril", is: "rantai sarkomer; ratusan hingga ribuan memenuhi setiap gentian" },
  { key: 'sarcomere', name: "Sarkomer", is: "unit pengecutan, dari cakera Z ke cakera Z" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺ mengikat troponin; tropomiosin membuka tapak pengikat pada aktin" },
  { key: 'attach', say: "kepala miosin yang bertenaga mengikat aktin: titian silang" },
  { key: 'stroke', say: "hentakan kuasa: kepala berputar, menarik aktin ke arah tengah; ADP dan fosfat keluar" },
  { key: 'detach', say: "ATP mengikat kepala dan ia melepaskan aktin" },
  { key: 'cock', say: "ATP dipecahkan menjadi ADP dan fosfat: kepala bersedia semula untuk hentakan seterusnya" },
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
export const phaseAt = t => t < 0.42 ? "kedutan tunggal: setiap satu mengendur sebelum yang seterusnya" : t < 0.66 ? "penjumlahan gelombang: rangsangan sebelum mengendur menambah" : "tetanus: rangsangan begitu pantas sehingga ketegangan kekal malar";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "ATP tersimpan", lasts: "beberapa saat", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "Kreatin fosfat", lasts: "kira-kira 10 hingga 15 saat", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "Glikolisis anaerob", lasts: "sehingga seminit atau dua; menghasilkan laktat", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "Respirasi aerob", lasts: "selagi oksigen dan bahan api bertahan", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30 hingga 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "fulkrum antara usaha dan beban", ex: "kepala mengangguk pada atlas" },
  { cls: 'Second class', order: "beban antara fulkrum dan usaha", ex: "berjengket: pangkal kaki ialah fulkrum" },
  { cls: 'Third class', order: "usaha antara fulkrum dan beban", ex: "otot bisep melenturkan siku; yang paling biasa dalam badan" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
