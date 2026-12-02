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
  ['COPII', "RE → Golgi", "Sar1 (una GTPasa)"],
  ['COPI', "Golgi → RE, y de regreso a través del Golgi", 'Arf1'],
  ['clathrin', "membrana plasmática → endosomas; Golgi trans → endosomas", "Arf1, proteínas adaptadoras"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["los adaptadores reúnen receptores de carga", "la clatrina se ensambla: la fosa se curva", "una yema profunda sobre un cuello estrecho", "la dinamina estrangula el cuello (GTP)", "la cubierta se desprende"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["llega la vesícula", "una Rab y su proteína de anclaje la capturan", "los SNARE se cierran en un haz de cuatro hélices", "las bicapas se fusionan; la carga se derrama", "NSF separa los SNARE (ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["toxinas botulínicas", "cortan los SNARE en las sinapsis de las motoneuronas: no hay acetilcolina, parálisis flácida"], ["toxina tetánica", "corta la sinaptobrevina en las neuronas inhibidoras: no hay inhibición, parálisis espástica"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "red trans del Golgi"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "se añade Glc₃Man₉GlcNAc₂ (14 azúcares); se recortan las 3 glucosas"],
  ["Golgi cis", "se recortan manosas; las enzimas lisosomales reciben manosa 6-fosfato"],
  ["Golgi medial", "se añade GlcNAc; se eliminan más manosas"],
  ["Golgi trans", "se añaden galactosa y ácido siálico"],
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
const L_STAGES = ["la LDL se une a su receptor en una fosa recubierta", "la fosa brota hacia adentro y pierde su cubierta", "se fusiona con un endosoma temprano (pH 6)", "el ácido libera la LDL; los receptores brotan de regreso a la superficie", "la LDL sigue a un lisosoma y se libera el colesterol"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
