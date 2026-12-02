// Earth's changing surface model (NGSS 4-ESS1-1 rock layers and fossils, 4-ESS2-1 weathering and erosion, 4-ESS2-2
// patterns on maps, 4-ESS3-2 designs that reduce hazards): every number the pages quote and the figure draws. Pure
// functions of the clock (seconds); each scene loops on RUN and everything that moves has a period that divides it.
// Real data carry their source; made-up examples are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 4.2;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 7.1 rock layers laid down one on another, a shell fossil in one of them ----------
// from the bottom (laid down first, oldest) to the top (youngest); made-up layers for the figure
export const LAYERS = [['sandstone', "uma praia de areia"], ['shale', "lama no fundo do mar"], ['limestone', "um mar raso cheio de conchas"], ['sandstone', "dunas de areia em um deserto"]];
export const FOSSIL = 2;                          // the shell fossil sits in the limestone (index into LAYERS)
// how many layers are down (0 → 4): all four most of the run, then cleared and laid again one by one
export const laid = c => { const u = U(c); return LAYERS.length * (u < 0.6 ? 1 - smooth(0.54, 0.6, u) : smooth(0.62, 0.96, u)); };
export const layersDown = c => Math.min(LAYERS.length, Math.floor(laid(c) + 1e-6));

// ---------- 7.2 weathering: water in a crack freezes, swells and splits the rock ----------
// water grows by about 9% when it freezes (USGS Water Science School)
export const SWELL = 9;                           // percent
export const ICE_L = 100;                         // mL of water poured into a made-up crack
export const ICE_AFTER = Math.round(ICE_L * (1 + SWELL / 100));   // 109 mL of ice
export const CYCLES = 3;                          // freeze and thaw three times a run in the figure
export const freeze = c => { const k = frac(CYCLES * c / RUN); return hold(k, 0.15, 0.4, 0.7, 0.92); };   // 0 water, 1 ice
export const crack = c => smooth(0, 1, U(c) * 1.1) * (1 - smooth(0.93, 0.99, U(c)));                    // how wide the crack has grown

// ---------- 7.3 erosion and deposition: a river cuts a canyon, drops its sand at the sea ----------
// Grand Canyon (National Park Service): about 277 river miles long, about a mile (1.6 km) deep,
// cut by the Colorado River over roughly the last 5 to 6 million years
export const CANYON = { miles: 277, deepMi: 1, deepKm: 1.6, myLo: 5, myHi: 6 };
export const cut = c => smooth(0.02, 0.4, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // 0 → 1: the canyon deepening
export const GRAINS = 8;
export const grainU = (c, i) => frac(3 * c / RUN + i / GRAINS);                          // sand bits riding down the river

// ---------- 7.4 patterns on a map: volcanoes and earthquakes ring the Pacific ----------
// USGS ("Where do earthquakes occur?"): about 81% of the world's largest earthquakes happen on the circum-Pacific belt
export const RING_PCT = 81;
export const QUAKES = 14;                         // quake marks pulsing around the ring in the figure
export const quakeU = (c, i) => frac(2 * c / RUN + i / QUAKES * 3.7);

// ---------- 7.5 reducing the harm: buildings on a shaking table (made-up class test) ----------
export const SHAKE = 1;                           // seconds per shake back and forth: 12 per run
export const shake = c => 0.35 * Math.sin(2 * Math.PI * c / SHAKE) * hold(U(c), 0.1, 0.2, 0.75, 0.85);
// [design, shakes it lasted (of 20), cost in blocks]
export const DESIGNS = [["torre simples", 6, 30], ["torre com reforços cruzados", 20, 36], ["torre com base larga", 14, 40]];
export const TEST_SHAKES = 20;
export const BEST = DESIGNS.reduce((a, d) => d[1] > a[1] ? d : a)[0];
export const SOLUTIONS = [['earthquakes', "prédios com reforços cruzados que se dobram em vez de quebrar"], ['volcanoes', "instrumentos que vigiam um vulcão, para que as pessoas possam sair a tempo"],
  ['floods', "diques: margens altas que mantêm o rio dentro do leito"], ["ondas grandes", "muros de contenção ao longo da costa"]];
