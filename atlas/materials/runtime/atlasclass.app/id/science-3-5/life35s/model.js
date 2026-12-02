// Life cycles and traits model (NGSS 3-LS1-1, 3-LS2-1, 3-LS3-1, 3-LS3-2, 3-LS4-1 to 3-LS4-4): every number the pages
// quote and the figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves
// has a period that divides it. Made-up examples (the bean plants, the moth count) are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 6.6;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 2.1 life cycles (3-LS1-1) ----------
// a butterfly's four stages (complete metamorphosis), round and round: one stage per quarter of the run
export const BUTTERFLY = ['egg', 'caterpillar', 'chrysalis', 'adult'];
export const stageAt = c => Math.floor(U(c) * BUTTERFLY.length) % BUTTERFLY.length;
// other life cycles the page compares it with (every one is birth, growth, reproduction, death)
export const FROG = ['egg', 'tadpole', 'froglet', "katak dewasa"];
export const BEAN = ['seed', 'seedling', "tumbuhan dewasa yang berbunga", "polong berisi biji baru"];

// ---------- 2.2 traits from parents (3-LS3-1) ----------
// two cats and their kittens: each kitten gets its fur colour from one parent, so kittens of one litter differ
export const KITTENS = 4;
export const KIT_FUR = ['dark', 'dark', 'paper', 'paper'];   // which parent's colour each kitten got
export const kitShown = c => Math.min(KITTENS, Math.floor(smooth(0.05, 0.6, U(c)) * (KITTENS + 0.999))) * (U(c) < 0.94 ? 1 : 0);

// ---------- 2.3 the environment changes traits (3-LS3-2) ----------
// two bean plants from the same packet of seeds, grown 4 weeks (made-up): one watered every day, one hardly at all
export const WEEKS = 4;
export const WET_CM = 30, DRY_CM = 12, GAP_CM = WET_CM - DRY_CM;
export const grow = c => smooth(0.05, 0.7, U(c)) * (1 - smooth(0.92, 1, U(c)));   // 0 → 1: seed to week 4
export const weekAt = c => Math.round(grow(c) * WEEKS);

// ---------- 2.4 living in groups (3-LS2-1) ----------
// a school of fish turns together; a hunter comes in, finds no fish alone to pick off, and leaves
export const FISH = 14;
export const SCHOOL_TURNS = 2;                    // laps of the school per run (divides it)
export const hunter = c => hold(U(c), 0.1, 0.4, 0.6, 0.9);   // 0: far away, 1: closest

// ---------- 2.5 variation and survival (3-LS4-2) ----------
// moths resting on dark tree bark through a summer (made-up counts): birds find the light ones more easily
export const MOTHS = { dark: 10, light: 10 }, LEFT = { dark: 8, light: 3 };
export const EATEN = { dark: MOTHS.dark - LEFT.dark, light: MOTHS.light - LEFT.light };   // 2 and 7
export const summer = c => smooth(0.08, 0.8, U(c)) * (1 - smooth(0.92, 1, U(c)));          // 0 → 1 through the summer
export const alive = (kind, c) => Math.round(MOTHS[kind] - EATEN[kind] * summer(c));

// ---------- 2.6 fossils and changing habitats (3-LS4-1, 3-LS4-3, 3-LS4-4) ----------
// sea shells in rock on dry land: the sea that covered it long ago comes and goes in the figure
export const sea = c => hold(U(c), 0.1, 0.3, 0.6, 0.85);
// in one habitat, some living things survive well, some less well, and some cannot survive at all (a hot, dry desert)
export const DESERT = [['cactus', "bertahan hidup dengan baik", "menyimpan air di batangnya yang tebal"], ['grass', "kurang bertahan hidup", "mengering di antara hujan"], ["teratai", "tidak dapat bertahan hidup", "perlu mengapung di air sepanjang tahun"]];
