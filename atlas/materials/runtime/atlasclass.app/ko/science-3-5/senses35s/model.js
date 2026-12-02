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
  ['roots', "물을 빨아들이고 식물을 땅에 붙잡아 줘요"],
  ['stem', "물을 위로 나르고 잎을 빛이 있는 쪽으로 받쳐 줘요"],
  ['leaves', "햇빛을 받아 식물의 양분을 만들어요"],
  ['flower', "씨앗을 만들어서 새 식물이 자랄 수 있게 해요"],
  ['thorns', "배고픈 동물이 다가오지 못하게 해요"],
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
  ['brain', "몸을 조절하고 감각이 알려 주는 것을 이해해요"],
  ['heart', "온몸으로 피를 보내요"],
  ['lungs', "공기를 들이마셔서 피가 산소를 얻게 해요"],
  ['stomach', "음식을 잘게 분해해요"],
];
export const OUTSIDE = [['skin', "세균은 막고 물은 지켜 줘요"], ["거북의 등딱지", "부드러운 몸을 보호해요"], ["새의 부리", "씨앗을 집고 깨뜨려요"]];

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
export const STEP = c => { const u = U(c); return u < 0.3 ? "눈이 공을 봐요" : u < 0.45 ? "신호가 뇌로 가요" : u < 0.6 ? "뇌가 손에게 움직이라고 알려 줘요" : u < 0.86 ? 'caught' : "다시 준비해요"; };
// a class's ruler-drop catch test (made-up results): how far the ruler fell before it was caught, try by try
export const TRIES = [20, 17, 15, 14];            // cm, tries 1 to 4
