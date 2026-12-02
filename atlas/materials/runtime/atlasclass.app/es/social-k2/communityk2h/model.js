// My community model: every place, helper, stop and count the chapter shows comes from here. Pure functions, no
// three.js. The town is made up; the places and helpers are the ones most US communities have.

// ---------- the clock: every scene loops on one run ----------
export const RUN = 24;                            // seconds
export const STILL = 10;                          // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const ends = u => smooth(0.02, 0.08, u) * (1 - smooth(0.92, 0.98, u));

// ---------- opener: people going to and from places on one street ----------
export const WALKERS0 = 5;
export const walk0 = (c, i) => frac(U(c) + i / WALKERS0);                      // each walker's place on the loop, 0 → 1

// ---------- D2.Civ.6.K-2 places in a community, and what people do there ----------
export const PLACES1 = [['home', "donde vive una familia"], ['school', "donde aprenden los niños"], ['store', "donde la gente compra comida y otras cosas"], ['library', "donde la gente toma libros prestados"], ['park', "donde la gente juega"], ['fire station', "donde los bomberos esperan una llamada"]];
export const place1 = c => Math.min(Math.floor(U(c) * PLACES1.length), PLACES1.length - 1);
export const hop1 = c => frac(U(c) * PLACES1.length);

// ---------- D2.Civ.2.K-2 community helpers ----------
export const HELPERS2 = [['firefighter', "apaga incendios y cuida a la gente"], ["policía", "ayuda a la gente y mantiene segura la comunidad"], ['doctor', "ayuda a las personas enfermas a ponerse bien"], ["cartero", "trae cartas y paquetes"], ['librarian', "ayuda a la gente a encontrar libros"], ["recolector de basura", "recoge la basura y el reciclaje"]];
// the fire truck: out to the house (.08 → .35), there while the firefighters help (.35 → .6), back (.6 → .88)
export const truck2 = c => smooth(0.08, 0.35, U(c)) * (1 - smooth(0.6, 0.88, U(c)));   // 0 at the station, 1 at the house
export const where2 = c => { const u = U(c); return u < 0.08 || u >= 0.88 ? "en la estación" : u < 0.35 ? "en el camino" : u < 0.6 ? 'at the house' : "de regreso"; };

// ---------- D2.Geo.8.K-2 three kinds of communities ----------
export const KINDS3 = [['city', "mucha gente; edificios altos muy juntos"], ['suburb', "casas con jardín, cerca de una ciudad"], ['rural', "granjas y campo abierto; casas lejos unas de otras"]];
export const drive3 = c => U(c);                                                 // the car's place along the road, 0 → 1
export const kind3 = c => KINDS3[Math.min(Math.floor(drive3(c) * 3), 2)][0];

// ---------- D2.Geo.7.K-2 getting around: a bus on its loop, picking people up ----------
export const STOPS4 = 3, WAITING4 = [2, 3, 1];   // riders waiting at each stop
export const RIDERS4 = WAITING4.reduce((a, b) => a + b, 0);
// the bus goes once round the loop each run, stopping at u = .25, .5, .75; its place on the loop, 0 → 1
export const bus4 = c => { const u = U(c); let t = 0; for (let k = 0; k < 4; k++) t += 0.25 * smooth(k * 0.25, k * 0.25 + 0.17, u); return t; };
export const board4 = k => k * 0.25 + 0.2;                                     // when stop k's riders get on
export const aboard4 = c => { const u = U(c); return u >= 0.94 ? 0 : WAITING4.reduce((n, w, k) => n + (u >= board4(k) ? w : 0), 0); };   // all get off back at the start

// ---------- D2.Civ.14.K-2 making the community better: a park clean-up ----------
export const TRASH5 = 6, TREES5 = 3;
export const picked5 = c => stepsDone(U(c), TRASH5, 0.06, 0.5) * (U(c) < 0.94 ? 1 : 0);
export const grow5 = c => smooth(0.55, 0.85, U(c)) * (1 - smooth(0.94, 0.99, U(c)));
