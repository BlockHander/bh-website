// Habitats, seeds and pollinators model (NGSS 2-LS2-1, 2-LS2-2, 2-LS4-1, K-2-ETS1-2): every number the chapter shows and
// every pose the figure draws comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 7;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const TAU = Math.PI * 2;

// ---------- opener and 8.3: a bee flies from flower to flower ----------
export const FLOWERS = 3;
export const BUZZ = 64;                           // wing beats a run (a drawn flutter, not the real rate)
// the bee's stop: 0 → FLOWERS − 1, then back to the first; v is how far along the hop it is
export const visit = c => { const f = U(c) * FLOWERS, i = Math.floor(f), v = smooth(0.55, 0.95, f - i); return { from: i, to: (i + 1) % FLOWERS, v }; };
export const pollenOn = c => { const { from, v } = visit(c); return from === FLOWERS - 1 ? 1 - v : 1; };   // the bee carries pollen until the loop starts over

// ---------- 8.1 what a plant needs: a class's test over two weeks (made-up heights in cm) ----------
export const DAYS1 = 14;
export const TEST1 = [
  { name: "Agua y luz", water: true, light: true, cm: 12 },
  { name: "Sin agua", water: false, light: true, cm: 3 },
  { name: "Sin luz", water: true, light: false, cm: 5 },
];
export const START_CM = 2;                        // every plant's height on day 0
export const day1 = c => Math.round(DAYS1 * smooth(0.05, 0.8, U(c)) * (1 - smooth(0.92, 1, U(c))));
export const height1 = (c, i) => START_CM + (TEST1[i].cm - START_CM) * day1(c) / DAYS1;
export const droop1 = (c, i) => (TEST1[i].water ? 0 : 0.8 * day1(c) / DAYS1);

// ---------- 8.2 how seeds travel: on the wind, on an animal's fur, on the water ----------
export const WAYS2 = [
  { key: 'wind', seed: "semillas de diente de león", how: "se van volando con el viento" },
  { key: 'fur', seed: 'burrs', how: "se enganchan al pelaje de un animal" },
  { key: 'water', seed: 'coconuts', how: "se van flotando por el agua" },
];
export const SEEDS2 = 12;
export const blow2 = (c, i) => frac(U(c) * 2 + i / SEEDS2);   // each seed's trip, 0 → 1, twice a run
export const walk2 = c => U(c);                    // the animal's walk across, once a run
export const float2 = c => U(c);                   // the coconut's drift, once a run

// ---------- 8.4 habitats: kinds of living things in a pond and a field (a class's count, made up) ----------
export const POND4 = ['fish', 'frog', 'duck', "nenúfar"];
export const FIELD4 = ['grass', 'tree', 'rabbit', 'bird', 'flower'];
export const show4 = c => Math.min(Math.floor(U(c) * 2), 1);   // 0 the pond is counted, 1 the field
export const counted4 = c => { const k = frac(U(c) * 2), n = show4(c) ? FIELD4.length : POND4.length; return clamp(Math.floor((k - 0.05) / 0.65 * n) + 1, 0, n); };

// ---------- 8.5 a model pollinator: a fuzzy stick carries powder from one flower to the next ----------
export const DOTS5 = 10;                          // powder dots on the first flower
export const STUCK5 = 6;                          // how many the stick picks up (a made-up trial)
export const LEFT5 = 4;                           // how many it leaves on the second flower
export const move5 = c => hold(U(c), 0.1, 0.45, 0.85, 0.97);   // 0 over flower 1 → 1 over flower 2
export const dip5 = c => { const u = U(c); return hold(u, 0.02, 0.07, 0.08, 0.12) + hold(u, 0.5, 0.55, 0.6, 0.66); };   // touching down
export const picked5 = c => U(c) > 0.07 && U(c) < 0.95;
export const dropped5 = c => U(c) > 0.55 && U(c) < 0.95;
