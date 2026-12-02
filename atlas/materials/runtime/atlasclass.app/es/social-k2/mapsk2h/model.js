// Maps and globes model: every place, step and name the chapter shows comes from here. Pure functions, no three.js.
// Continents and oceans: the seven-continent model taught in US schools, and the five oceans the National Geographic
// Society recognizes (Pacific, Atlantic, Indian, Southern, Arctic). About 71% of Earth's surface is water (USGS).

// ---------- the clock: every scene loops on one run ----------
export const RUN = 24;                            // seconds
export const STILL = 6.7;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);

// ---------- the Earth ----------
export const TILT = 23.4;                         // degrees: the globe leans as the Earth's axis does
export const spin = c => U(c) * 2 * Math.PI;      // one turn per run
export const WATER = 71;                          // percent of the surface covered by water (USGS)
export const HERE = [-98.6, 39.8];                // [lon, lat]: near the middle of the 48 states, in Kansas
// [name, lon, lat] where each name sits on the globe
export const CONTINENTS = [["América del Norte", -100, 45], ["Sudamérica", -60, -15], ["Europa", 15, 52], ["Asia", 90, 45], ["África", 20, 5], ["Australia", 134, -25], ['Antarctica', 0, -80]];
export const OCEANS = [["Océano Pacífico", -145, 5], ["Océano Atlántico", -35, 20], ["Índico", 80, -22], ["Océano Austral", 100, -62], ["Océano Ártico", 0, 84]];
// the name nearest the middle of the side facing the reader, at spin a (lon facing the reader = −a in degrees)
export const facing = c => { const lon = ((-spin(c) * 180 / Math.PI) % 360 + 540) % 360 - 180;
  return CONTINENTS.filter(([n]) => n !== 'Antarctica').reduce((b, k) => { const d = Math.abs(((k[1] - lon) % 360 + 540) % 360 - 180); return d < b[1] ? [k[0], d] : b; }, ['', 999])[0]; };

// ---------- D2.Geo.1.K-2 a map is a picture from above: the town flattens into its map and back ----------
export const flat1 = c => smooth(0.2, 0.42, U(c)) * (1 - smooth(0.72, 0.94, U(c)));   // 0 standing, 1 flat

// ---------- D2.Geo.2.K-2 a map key ----------
export const KEY2 = [['house', 'square'], ['school', "cuadrado rojo"], ['tree', 'circle'], ['road', "línea gris"]];
export const key2 = c => Math.min(Math.floor(U(c) * KEY2.length), KEY2.length - 1);  // which symbol the key points at

// ---------- D2.Geo.2.K-2 directions: from home 3 blocks north, then 2 blocks east, to the park ----------
export const NORTH3 = 3, EAST3 = 2;
const LEGS3 = NORTH3 + EAST3;
export const walk3 = c => clamp((U(c) - 0.06) / 0.72, 0, 1) * LEGS3 * (1 - smooth(0.9, 0.98, U(c)));   // blocks walked
export const pos3 = b => (b <= NORTH3 ? [0, b] : [b - NORTH3, NORTH3]);            // [blocks east, blocks north]
export const dir3 = c => (walk3(c) < 1e-3 ? "en casa" : walk3(c) >= LEGS3 - 1e-3 ? "en el parque" : walk3(c) < NORTH3 ? "yendo al norte" : "yendo al este");

// ---------- D2.Geo.3.K-2 land and water ----------
export const FORMS4 = [['mountain', "tierra muy alta"], ['hill', "tierra más alta, pero no tan alta como una montaña"], ['plain', "tierra plana"], ['river', "agua que corre por la tierra"], ['lake', "agua con tierra por todos lados"], ['island', "tierra con agua por todos lados"], ['ocean', "una masa muy grande de agua salada"]];
export const form4 = c => Math.min(Math.floor(U(c) * FORMS4.length), FORMS4.length - 1);
export const hop4 = c => frac(U(c) * FORMS4.length);
