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
  ['roots', "पानी सोखना और पौधे को ज़मीन में थामे रखना"],
  ['stem', "पानी ऊपर पहुँचाना और पत्तों को रोशनी की ओर थामे रखना"],
  ['leaves', "धूप पकड़कर पौधे का भोजन बनाना"],
  ['flower', "बीज बनाना, ताकि नए पौधे उग सकें"],
  ['thorns', "भूखे जानवरों को दूर रखना"],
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
  ['brain', "शरीर को नियंत्रित करना और ज्ञानेंद्रियों से मिली जानकारी को समझना"],
  ['heart', "पूरे शरीर में रक्त पंप करना"],
  ['lungs', "हवा अंदर लेना, ताकि रक्त ऑक्सीजन ले सके"],
  ['stomach', "भोजन को तोड़ना"],
];
export const OUTSIDE = [['skin', "कीटाणुओं को बाहर और पानी को अंदर रखना"], ["कछुए का खोल", "उसके कोमल शरीर की रक्षा करता है"], ["पक्षी की चोंच", "बीज उठाती है और उन्हें तोड़ती है"]];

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
export const STEP = c => { const u = U(c); return u < 0.3 ? "आँखें गेंद को देखती हैं" : u < 0.45 ? "एक संदेश मस्तिष्क तक जाता है" : u < 0.6 ? "मस्तिष्क हाथों को हिलने के लिए कहता है" : u < 0.86 ? 'caught' : "फिर से तैयार"; };
// a class's ruler-drop catch test (made-up results): how far the ruler fell before it was caught, try by try
export const TRIES = [20, 17, 15, 14];            // cm, tries 1 to 4
