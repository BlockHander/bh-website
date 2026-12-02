// Body structures and senses model (NGSS 4-LS1-1 structures and their functions, 4-PS4-2 seeing by reflected light,
// 4-LS1-2 senses, brain and response): every number the pages quote and the figure draws. Pure functions of the clock
// (seconds); each scene loops on RUN and everything that moves has a period that divides it. Real data carry their
// source; made-up examples are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 3.6;                         // the moment a reader with reduced motion sees: the lamp on, light at the eye
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 6.1 a plant: roots take in water, the stem carries it up, leaves make food, the flower makes seeds ----------
export const PLANT = [
  ['roots', "toman agua y sujetan la planta al suelo"],
  ['stem', "lleva el agua hacia arriba y sostiene las hojas hacia la luz"],
  ['leaves', "captan la luz del Sol para producir el alimento de la planta"],
  ['flower', "produce semillas, para que puedan crecer plantas nuevas"],
  ['thorns', "mantienen alejados a los animales hambrientos"],
];
export const DROPS = 6;                           // water bits climbing the stem in the figure
export const dropU = (c, i) => frac(2 * c / RUN + i / DROPS);   // two trips up per run

// ---------- 6.2 inside an animal: the heart pumps, the lungs breathe ----------
// a resting adult's heart beats about 60 to 100 times a minute (American Heart Association)
export const HEART = { lo: 60, hi: 100 };
export const BEAT = 1;                            // the figure's heart: one beat a second (60 a minute), 12 per run
export const BREATH = 4;                          // one breath every 4 s in the figure (15 a minute), 3 per run
export const beat = c => Math.pow(Math.max(0, Math.cos(Math.PI * frac(c / BEAT))), 8);   // a quick squeeze each second
export const breath = c => (1 - Math.cos(2 * Math.PI * c / BREATH)) / 2;                 // 0 out → 1 in → 0
export const perMinute = p => 60 / p;
export const ORGANS = [
  ['brain', "controla el cuerpo y da sentido a lo que sentimos"],
  ['heart', "bombea sangre por todo el cuerpo"],
  ['lungs', "toman aire, para que la sangre pueda recoger oxígeno"],
  ['stomach', "descompone la comida"],
];
export const OUTSIDE = [['skin', "evita que entren gérmenes y que salga el agua"], ["el caparazón de una tortuga", "protege su cuerpo blando"], ["el pico de un ave", "recoge y rompe semillas"]];

// ---------- 6.3 seeing: light from a lamp bounces off an apple into an eye ----------
// light travels about 300,000 km every second (the speed of light, 299,792 km/s, rounded)
export const LIGHT_KM_S = 300000;
export const lampOn = c => U(c) < 0.6;            // on for 60% of the run, then the room goes dark
export const DOTS = 5;                            // bits of light on each leg in the figure
export const lightU = (c, i) => frac(3 * c / RUN + i / DOTS);   // three trips per run

// ---------- 6.4 senses, brain, response: a ball is thrown; the eyes see it, the brain decides, the hands catch ----------
export const SENSES = [['sight', 'eyes'], ['hearing', 'ears'], ['smell', 'nose'], ['taste', 'tongue'], ['touch', 'skin']];
// the signal's trip in the figure: eye → brain (0.3–0.45), brain → hand (0.45–0.6); the ball arrives at 0.62
export const signal = c => { const u = U(c); return u < 0.3 || u > 0.62 ? -1 : (u - 0.3) / 0.32; };   // 0 → 1 along the nerve path
export const ballU = c => smooth(0.05, 0.62, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
export const handsUp = c => hold(U(c), 0.45, 0.6, 0.86, 0.96);
export const STEP = c => { const u = U(c); return u < 0.3 ? "los ojos ven la pelota" : u < 0.45 ? "un mensaje llega al cerebro" : u < 0.6 ? "el cerebro le dice a las manos que se muevan" : u < 0.86 ? 'caught' : "listo otra vez"; };
// a class's ruler-drop catch test (made-up results): how far the ruler fell before it was caught, try by try
export const TRIES = [20, 17, 15, 14];            // cm, tries 1 to 4
