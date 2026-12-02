// From models to materials (IB Chemistry Structure 2.4): every number the pages quote and the figure draws. Pure data
// and functions; each scene of the figure reads one clock (seconds) through the helpers below. Electronegativities
// are the IB data booklet's (Pauling, to one decimal); relative atomic masses its values too.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const frac = x => x - Math.floor(x);
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run of n steps, `hold` seconds each with a `move`-second blend into the next: { i, j, u } (from step i to j, 0..1)
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

// ---------- the bonding triangle: average electronegativity across, difference up ----------
export const EN = { H: 2.2, Li: 1.0, C: 2.6, N: 3.0, O: 3.4, F: 4.0, Na: 0.9, Mg: 1.3, Al: 1.6, Si: 1.9, P: 2.2, S: 2.6, Cl: 3.2, K: 0.8, Ca: 1.0, Fe: 1.8, Cu: 1.9, Zn: 1.7, Br: 3.0, I: 2.7, Cs: 0.8, Sn: 2.0, Ag: 1.9 };
export const avgEN = (a, b) => (EN[a] + EN[b]) / 2;
export const dEN = (a, b) => Math.abs(EN[a] - EN[b]);
export const TRI = { lo: EN.Cs, hi: EN.F };                        // the corners: Cs, F and caesium fluoride at the top
export const TOP = [(TRI.lo + TRI.hi) / 2, TRI.hi - TRI.lo];       // CsF: average 2.4, difference 3.2
// the regions, roughly (the triangle shades from one to the next; these lines are a reading aid)
export const ZONE = { ionic: 1.8, cov: 0.5, split: 2.0 };
export const zone = (avg, d) => d >= ZONE.ionic ? 'ionic' : d >= ZONE.cov ? "covalente polar" : avg < ZONE.split ? 'metallic' : 'covalent';
// the substances the marker visits: [formula, element a, element b, what it is]
export const SUBS = [
  { f: 'NaCl', a: "Na", b: 'Cl', name: "cloruro de sodio" },
  { f: 'MgO', a: "Mg", b: 'O', name: "óxido de magnesio" },
  { f: "AlCl<sub>3</sub>", a: "Al", b: 'Cl', name: "cloruro de aluminio" },
  { f: "SiO<sub>2</sub>", a: "Si", b: 'O', name: "dióxido de silicio" },
  { f: "Cl<sub>2</sub>", a: 'Cl', b: 'Cl', name: "cloro" },
  { f: 'CuZn', a: "Cu", b: "Zn", name: "latón" },
  { f: "Na", a: "Na", b: "Na", name: "sodio" },
].map(s => ({ ...s, avg: avgEN(s.a, s.b), d: dEN(s.a, s.b), zone: zone(avgEN(s.a, s.b), dEN(s.a, s.b)) }));
export const TRIS = { hold: 2.4, move: 1.1 };
export const triAt = c => steps(c, SUBS.length, TRIS.hold, TRIS.move);
export const triNow = c => { const { i, j, u } = triAt(c); return SUBS[u < 0.5 ? i : j]; };
export const plain = f => f.replace(/<sub>(\d+)<\/sub>/g, (_, d) => String.fromCharCode(...[...d].map(x => 0x2080 + +x)));

// ---------- properties from bonding: four solids heated from room temperature ----------
// mp in °C; conducts: as a solid, as a liquid
export const SOLIDS = [
  { key: 'iodine', f: "I<sub>2</sub>", name: 'iodine', type: 'molecular covalent', mp: 114, solid: false, liquid: false },
  { key: 'salt', f: 'NaCl', name: "cloruro de sodio", type: 'ionic', mp: 801, solid: false, liquid: true },
  { key: 'copper', f: "Cu", name: 'copper', type: 'metallic', mp: 1085, solid: true, liquid: true },
  { key: 'silica', f: "SiO<sub>2</sub>", name: "dióxido de silicio", type: 'covalent network', mp: 1713, solid: false, liquid: false },
];
export const HEAT = { lo: 20, hi: 1800, run: 16, soft: 40 };
export const heatT = c => sweep(c, HEAT.lo, HEAT.hi, HEAT.run);
export const molten = (S, T) => smooth((T - S.mp + HEAT.soft / 2) / HEAT.soft);   // 0 solid … 1 liquid
export const conducts = (S, T) => molten(S, T) > 0.5 ? S.liquid : S.solid;

// ---------- alloys: a force pushes the top layers; they slide in the pure metal, jam in the alloy ----------
export const RAD = { Cu: 128, Zn: 134, Sn: 140, Fe: 126, C: 77 };     // atomic radii, pm
export const ALLOY = { run: 8, jam: 0.18 };
export const slideAt = (c, jam = 1) => jam * (1 - Math.cos(TAU * c / ALLOY.run)) / 2;
export const ALLOYS = [
  { name: "latón", of: "cobre y zinc", use: "instrumentos musicales, accesorios: más duro que el cobre" },
  { name: "bronce", of: "cobre y estaño", use: "cojinetes, estatuas: duro y resistente a la corrosión" },
  { name: "acero", of: "hierro y hasta alrededor de 2 % de carbono", use: "construcción: mucho más resistente que el hierro" },
  { name: "acero inoxidable", of: "hierro, al menos 10.5% de cromo, a menudo níquel", use: "cubiertos: resiste la corrosión" },
];

// ---------- polymers: a chain of n monomers ----------
export const AR = { H: 1.01, C: 12.01, N: 14.01, O: 16.00, Cl: 35.45, F: 19.00 };
export const mr = counts => Object.entries(counts).reduce((s, [el, n]) => s + AR[el] * n, 0);
export const M_ETHENE = mr({ C: 2, H: 4 }), M_PROPENE = mr({ C: 3, H: 6 }), M_VC = mr({ C: 2, H: 3, Cl: 1 }), M_TFE = mr({ C: 2, F: 4 }), M_STY = mr({ C: 8, H: 8 });
export const CHAIN = { n: 24, run: 16 };
// how many monomers have joined at the clock: one more at a time, then the chain fades and starts again
const chainG = c => (CHAIN.n - 1) * clamp01((frac(c / CHAIN.run) - 0.04) / 0.81);
export const chainN = c => Math.min(1 + Math.floor(chainG(c)), CHAIN.n);
export const chainJoin = c => chainN(c) >= CHAIN.n ? 1 : frac(chainG(c));             // the next monomer's way in, 0 → 1
export const chainFade = c => { const u = frac(c / CHAIN.run); return smooth(u / 0.03) * (1 - smooth((u - 0.92) / 0.07)); };
export const PE_MR = 2.8e5, PE_N = PE_MR / M_ETHENE;                    // a poly(ethene) chain of Mr 280 000: about 10 000 monomers

// ---------- addition polymers: three alkene molecules; their π bonds open and they join ----------
export const ADD = { run: 12, open: [0.12, 0.34], join: [0.34, 0.6], back: [0.86, 0.98] };
export const MONOMERS = [
  { key: 'ethene', name: 'ethene', X: 'H', poly: 'poly(ethene)', M: M_ETHENE, use: "bolsas, botellas, película" },
  { key: 'propene', name: 'propene', X: "CH<sub>3</sub>", poly: 'poly(propene)', M: M_PROPENE, use: "cuerdas, recipientes, fibras de alfombra" },
  { key: 'chloroethene', name: 'chloroethene', X: 'Cl', poly: "poli(cloroeteno), PVC", M: M_VC, use: "tuberías, marcos de ventanas, aislante de cables" },
  { key: 'tfe', name: "tetrafluoroeteno", X: "F (los cuatro)", poly: "poli(tetrafluoroeteno), PTFE", M: M_TFE, use: "recubrimientos antiadherentes" },
  { key: 'styrene', name: "feniletileno (estireno)", X: "C<sub>6</sub>H<sub>5</sub>", poly: "poli(feniletileno), poliestireno", M: M_STY, use: "empaques, aislamiento" },
];
// 0 separate monomers with C=C … 1 joined chain; it closes by drawing apart again at the end of the run
export const addU = c => { const u = frac(c / ADD.run); return smooth((u - ADD.open[0]) / (ADD.join[1] - ADD.open[0])) * (1 - smooth((u - ADD.back[0]) / (ADD.back[1] - ADD.back[0]))); };
export const piLeft = c => { const u = frac(c / ADD.run); return 1 - smooth((u - ADD.open[0]) / (ADD.open[1] - ADD.open[0])) * (1 - smooth((u - ADD.back[0]) / (ADD.back[1] - ADD.back[0]))); };
export const PVC_MR = 1.25e5, PVC_N = PVC_MR / M_VC;

// ---------- (HL) condensation polymers: a polyester and a polyamide, each link releasing water ----------
export const M_WATER = mr({ H: 2, O: 1 });
export const DIOL = mr({ C: 2, H: 6, O: 2 }), TPA = mr({ C: 8, H: 6, O: 4 });           // ethane-1,2-diol, benzene-1,4-dicarboxylic acid
export const PET_UNIT = DIOL + TPA - 2 * M_WATER;                                      // the repeating unit of PET
export const DIAMINE = mr({ C: 6, H: 16, N: 2 }), ADIPIC = mr({ C: 6, H: 10, O: 4 });   // hexane-1,6-diamine, hexanedioic acid
export const NYLON_UNIT = DIAMINE + ADIPIC - 2 * M_WATER;                              // nylon-6,6
export const COND = { run: 14, near: [0.06, 0.24], swap: [0.24, 0.44], away: [0.44, 0.66], back: [0.78, 0.96] };
// the link: 0 apart … 1 joined (water gone); run backward at the end of the run, it is hydrolysis
export const condU = c => { const u = frac(c / COND.run); return smooth((u - COND.near[0]) / (COND.swap[1] - COND.near[0])) * (1 - smooth((u - COND.back[0]) / (COND.back[1] - COND.back[0]))); };
export const waterOut = c => { const u = frac(c / COND.run); return smooth((u - COND.swap[1]) / (COND.away[1] - COND.swap[1])) * (1 - smooth((u - COND.back[0]) / (COND.back[1] - COND.back[0]))); };
export const NYLON_MR = 2.0e4, NYLON_N = NYLON_MR / NYLON_UNIT;                       // a nylon-6,6 chain of Mr 20 000

// the still moment each scene shows a reader who asked for reduced motion
export const STILL = { tri: 4.0, props: 6.0, alloy: 2.0, chain: 11.5, add: 5.2, cond: 4.9 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
