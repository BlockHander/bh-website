// Vesicle traffic model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 4.1 coated vesicles ----------
export const BUD = { run: 12, d: 80, lipidArea: 0.65 };               // a vesicle 80 nm across; nm² per lipid head
export const COATS = [
  ['COPII', "RE → Golgi", "Sar1 (uma GTPase)"],
  ['COPI', "Golgi → RE, e de volta pelo Golgi", 'Arf1'],
  ['clathrin', "membrana plasmática → endossomos; rede trans do Golgi → endossomos", "Arf1, proteínas adaptadoras"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["os adaptadores reúnem receptores de carga", "a clatrina se monta: a depressão se curva", "um broto fundo em um colo estreito", "a dinamina estrangula o colo (GTP)", "o revestimento se solta"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["a vesícula chega", "uma Rab e sua proteína de ancoragem a capturam", "as SNAREs se fecham como um zíper em um feixe de quatro hélices", "as bicamadas se fundem; a carga se derrama", "a NSF separa as SNAREs (ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["toxinas botulínicas", "cortam SNAREs em sinapses de neurônios motores: sem acetilcolina, paralisia flácida"], ["toxina tetânica", "corta a sinaptobrevina em neurônios inibitórios: sem inibição, paralisia espástica"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "rede trans do Golgi"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "Glc₃Man₉GlcNAc₂ adicionado (14 açúcares); as 3 glicoses são cortadas"],
  ["Golgi cis", "manoses cortadas; as enzimas lisossômicas recebem manose 6-fosfato"],
  ["Golgi medial", "GlcNAc adicionada; mais manoses removidas"],
  ["Golgi trans", "galactose e ácido siálico adicionados"],
];
export const SUGARS0 = 14;

// ---------- 4.4 secretion ----------
export const SEC = { run: 16, granules: 10000, ca: [0.1, 1] };       // β-cell granules; Ca²⁺ µM at rest and when triggered
export const caAt = c => { const u = phase(c, SEC.run); return u > 0.5 && u < 0.62 ? SEC.ca[1] : SEC.ca[0]; };

// ---------- 4.5 endocytosis and lysosomes ----------
export const LDL = { run: 16, d: 22, esters: 1500, recycleMin: 10 };   // particle nm; cholesteryl esters per particle; one receptor trip, min
export const PH = { cytosol: 7.2, earlyEndo: 6.2, lyso: 4.7 };
export const H_RATIO = 10 ** (PH.cytosol - PH.lyso);                  // ≈ 316 × the cytosol's [H⁺]
export const HYDROLASES = 40;                                         // kinds of acid hydrolase
// a macrophage takes in its whole plasma membrane area by endocytosis about every half hour (Alberts)
export const MACRO = { perMin: 3 };                                   // % of surface per minute
export const WHOLE_MIN = 100 / MACRO.perMin;                          // ≈ 33 min
const L_STAGES = ["a LDL se liga ao seu receptor em uma depressão revestida", "a depressão brota para dentro e perde o revestimento", "ela se funde com um endossomo inicial (pH 6)", "o ácido solta a LDL; os receptores brotam de volta para a superfície", "a LDL segue para um lisossomo, o colesterol é liberado"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
