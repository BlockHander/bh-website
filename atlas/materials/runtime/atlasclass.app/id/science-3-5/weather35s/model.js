// Weather and climate model (NGSS 3-ESS2-1, 3-ESS2-2, 3-ESS3-1): every number the pages quote and the figure draws.
// Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a period that divides
// it. Real data carry their source; the weather station's day is made up and says so.
export const RUN = 12;                            // seconds
export const STILL = 7.6;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
const r1 = x => Math.round(x * 10) / 10;

// ---------- opener and 3.1 a weather station through one day (made-up) ----------
export const DAY = { low: 54, high: 70, rain: 0.4, from: 'west' };   // °F, inches
export const RANGE = DAY.high - DAY.low;                             // 16 °F
export const tempAt = c => DAY.low + RANGE * (1 - Math.cos(2 * Math.PI * U(c))) / 2;   // coolest at dawn, warmest mid-run
export const raining = c => hold(U(c), 0.55, 0.6, 0.76, 0.8);
export const rainAt = c => r1(DAY.rain * smooth(0.57, 0.78, U(c)) * (1 - smooth(0.94, 0.99, U(c))));   // the gauge is emptied each morning
export const CUPS_TURN = 1;                       // the anemometer turns once a second (divides RUN)
export const vaneDeg = c => 15 * Math.sin(2 * Math.PI * c / (RUN / 2));   // swings a little either side of west

// ---------- 3.2 a year of weather in Chicago ----------
// NWS Chicago (weather.gov/lot), "Chicago Monthly and Yearly Normals (1991-2020)": monthly precipitation in inches and
// average temperature in °F; the same table is on the Illinois State Climatologist's Climate of Chicago page
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
export const PRECIP = [1.99, 1.97, 2.45, 3.75, 4.49, 4.10, 3.71, 4.25, 3.19, 3.43, 2.42, 2.11];
export const TEMP = [25.2, 28.8, 39.0, 49.7, 60.6, 70.6, 75.4, 73.8, 66.3, 54.0, 41.3, 30.5];
export const YEAR_PRECIP = 37.86, YEAR_TEMP = 51.2;
export const WETTEST = PRECIP.indexOf(Math.max(...PRECIP)), DRIEST = PRECIP.indexOf(Math.min(...PRECIP));     // May, February
export const WARMEST = TEMP.indexOf(Math.max(...TEMP)), COLDEST = TEMP.indexOf(Math.min(...TEMP));           // July, January
export const NORMAL_YEARS = 30;                   // 1991–2020
export const monthAt = c => Math.min(11, Math.floor(smooth(0.02, 0.85, U(c)) * 12.999));   // the month being drawn
export const drawn = c => U(c) > 0.95 ? -1 : monthAt(c);                                    // every bar up to here is drawn

// ---------- 3.3 climates of the world ----------
export const TILT = 23.4;                          // the tropics lie within 23.4° of the equator; the polar circles at 66.6°
export const POLAR = 90 - TILT;
export const CLIMATES = [
  ['tropical', "di dekat khatulistiwa", "panas sepanjang tahun, sering sangat berhujan"],
  ["kering (gurun)", "seperti Sahara", "hujan sangat sedikit, siang hari panas"],
  ['temperate', "seperti sebagian besar Amerika Serikat", "musim panas yang hangat, musim dingin yang sejuk atau dingin"],
  ['polar', "dekat kutub", "dingin sepanjang tahun"],
];
export const SPIN_TURNS = 1;                      // the globe turns once a run

// ---------- 3.4 weather hazards and designs ----------
export const flood = c => hold(U(c), 0.08, 0.45, 0.6, 0.92);          // 0: river at its normal level, 1: in flood
export const strike = c => { const u = U(c); return u > 0.62 && u < 0.68; };
export const HAZARDS = [
  ['flood', "tanggul dan dinding penahan banjir; rumah dibangun tinggi"],
  ['lightning', "penangkal petir yang menyalurkannya dengan aman ke dalam tanah"],
  ['tornado', "tempat berlindung dari badai; sirene peringatan"],
  ['hurricane', "atap diikat ke dinding; penutup jendela badai"],
];
