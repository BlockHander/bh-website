// Earth's spheres and water model (NGSS 5-ESS2-1, 5-ESS2-2, 5-ESS3-1): every number the pages quote and the figure
// draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a period that
// divides it. Real data carry their source; made-up examples (the shower) are marked made-up.
export const RUN = 12;                            // seconds
export const STILL = 6;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const r1 = x => Math.round(x * 10) / 10;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const dropU = (c, i, n, k = 1) => frac(k * c / RUN + i / n);   // the i-th of n things on a loop, k laps a run

// ---------- 10.1 the four spheres (5-ESS2-1) ----------
export const SPHERES = [
  ['geosphere', "바위, 흙, 모래, 그리고 깊은 속의 뜨거운 바위"],
  ['hydrosphere', "모든 물: 바다, 호수, 강, 얼음, 지하수"],
  ['atmosphere', "공기: 지구를 둘러싼 기체 층"],
  ['biosphere', "모든 생물: 식물, 동물, 곰팡이, 아주 작은 생물"],
];

// ---------- 10.2 the spheres work together (5-ESS2-1) ----------
// four interactions the figure shows: [from, to, what happens]
export const LINKS = [
  ['hydrosphere', 'geosphere', "비와 강이 바위를 깎고 모래를 실어 날라요"],
  ['biosphere', 'geosphere', "식물의 뿌리가 틈으로 자라 들어가 바위를 쪼개요"],
  ['atmosphere', 'geosphere', "바람이 모래를 불어 모래 언덕을 만들어요"],
  ['hydrosphere', 'atmosphere', "바다는 위의 공기를 따뜻하게 하거나 차갑게 하고, 물은 증발해서 구름이 돼요"],
];
export const crack = c => hold(U(c), 0.1, 0.7, 0.86, 0.98);           // how far the root has pushed the rock apart, 0 → 1
export const raining = c => hold(U(c), 0.04, 0.12, 0.8, 0.9);

// ---------- 10.3 where the water is (5-ESS2-2; USGS Water Science School, after Gleick 1996) ----------
export const ALL = [['ocean', 96.5], ["짠 지하수와 호수", 1.0], ['fresh water', 2.5]];
export const FRESH = [["빙모와 빙하", 68.7], ['groundwater', 30.1], ["호수, 강, 그 밖의 것", 1.2]];
export const SALTY_PCT = r1(ALL[0][1] + ALL[1][1]);                    // 97.5%
export const BOTTLE = 1000;                                            // mL: if all Earth's water fit in a 1-liter bottle
export const FRESH_ML = BOTTLE * ALL[2][1] / 100;                      // 25 mL
export const ICE_ML = Math.round(FRESH_ML * FRESH[0][1] / 100);        // about 17 mL
export const SURFACE_ML = r1(FRESH_ML * FRESH[2][1] / 100);            // 0.3 mL: a few drops
export const fill = c => smooth(0.05, 0.55, U(c)) * (1 - smooth(0.92, 1, U(c)));

// ---------- 10.4 protecting Earth's resources (5-ESS3-1) ----------
// a made-up family: a shower uses 8 liters a minute; cutting a 10-minute shower to 5 minutes
export const SHOWER = { perMin: 8, long: 10, short: 5 };
export const LONG_L = SHOWER.perMin * SHOWER.long, SHORT_L = SHOWER.perMin * SHOWER.short, SAVED_L = LONG_L - SHORT_L;   // 80, 40, 40 L
export const WEEK = 7, SAVED_WEEK = SAVED_L * WEEK;                    // 280 L a week
export const ACTIONS = [
  ["덜 쓰기", "더 짧게 샤워하기, 수도꼭지 잠그기, 새는 곳 고치기"],
  ["다시 쓰고 재활용하기", "종이, 캔, 병을 쓰레기로 버리지 않고 새로운 것으로 만들어요"],
  ["서식지 보호하기", "식물과 동물이 살 곳이 있도록 공원과 습지를 지켜요"],
  ["물을 깨끗하게 지키기", "강으로 흘러가는 빗물 배수구에 쓰레기나 기름을 버리지 않아요"],
];
export const used = c => smooth(0.08, 0.42, U(c)) * (1 - smooth(0.9, 1, U(c)));     // the long shower's bar, 0 → 1
export const usedShort = c => smooth(0.5, 0.67, U(c)) * (1 - smooth(0.9, 1, U(c))); // the short one's
