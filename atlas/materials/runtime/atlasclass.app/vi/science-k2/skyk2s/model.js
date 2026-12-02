// Patterns in the sky model (NGSS 1-ESS1-1, 1-ESS1-2): every number the chapter shows and every pose the figure draws
// comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 4;                           // the moment a reader with reduced motion sees (mid-morning)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
const D2R = Math.PI / 180;

// ---------- opener and 6.1: one day, sunrise in the east to sunset in the west ----------
// the run is one day; the Sun is up for the first 3/4 of it (6 a.m. to 6 p.m., a day near the start of spring or fall),
// then a short night closes the loop
export const DAY = 0.75;
export const sunU = c => clamp(U(c) / DAY, 0, 1);                 // 0 sunrise → 1 sunset; held at 1 through the night
export const night = c => U(c) > DAY;
export const hour = c => 6 + 12 * sunU(c);                        // clock hour while the Sun is up
export const clockText = c => { if (night(c)) return 'night'; const h = hour(c), H = Math.floor(h), m = Math.floor((h - H) * 60 / 15) * 15, h12 = ((H + 11) % 12) + 1; return `${h12}:${String(m).padStart(2, '0')} ${H < 12 ? 'a.m.' : 'p.m.'}`; };
export const NOON_ALT = 50;                       // the Sun's height at noon, degrees (about this at 40° N in early spring or fall)
export const alt = c => NOON_ALT * Math.sin(Math.PI * sunU(c));   // degrees above the ground
export const POST = 2;                            // the post's height, metres
export const shadow = c => { const a = alt(c); return a < 6 ? Infinity : POST / Math.tan(a * D2R); };   // shadow length
export const part = c => { if (night(c)) return 'night'; const h = hour(c); return h < 10 ? 'morning' : h < 14 ? 'midday' : 'evening'; };

// ---------- 6.2 day and night: the Earth turns once a day, so a place faces the Sun, then away ----------
export const HOURS = 24;
export const spin2 = c => U(c) * 2 * Math.PI;                     // one turn a run
export const facing2 = c => Math.cos(spin2(c)) > 0;               // the marked place is on the Sun's side

// ---------- 6.3 the Moon's shapes over about a month ----------
export const MONTH = 29.5;                        // days from one full Moon to the next (the synodic month, 29.53 days)
export const PHASES = ["trăng mới", 'crescent', "bán nguyệt đầu (một nửa)", 'gibbous', "trăng tròn", 'gibbous', "bán nguyệt cuối (một nửa)", 'crescent'];
export const phase3 = c => Math.min(Math.floor(U(c) * 8), 7);     // which shape is shown
export const day3 = c => Math.round(U(c) * MONTH);                // days since the new Moon

// ---------- 6.4 stars: there all the time, hidden by the Sun's light in the day ----------
export const STARS = 40;
export const dark4 = c => hold(U(c), 0.4, 0.55, 0.85, 0.98);      // 0 day → 1 night

// ---------- 6.5 hours of daylight through the year in Chicago (41.9° N), on the 21st of each month ----------
// computed with the sunrise equation (solar declination 23.44° · sin(2π(284 + N)/365), the Sun's edge 0.833° below the
// horizon at sunrise and sunset); it gives 9 h 8 min on December 21 and 15 h 14 min on June 21, as the almanacs do
export const LAT = 41.88;
export const MONTHS = ["Thg 1", "Thg 2", "Thg 3", "Thg 4", "Tháng 5", "Thg 6", "Thg 7", "Thg 8", "Thg 9", "Thg 10", "Thg 11", "Thg 12"];
const N21 = [21, 52, 80, 111, 141, 172, 202, 233, 264, 294, 325, 355];
const daylen = N => { const d = 23.44 * Math.sin(2 * Math.PI * (284 + N) / 365) * D2R, p = LAT * D2R; return 2 * Math.acos((Math.sin(-0.833 * D2R) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d))) / D2R / 15; };
export const DAYLIGHT = N21.map(daylen);                          // hours
export const HOURS5 = DAYLIGHT.map(h => Math.round(h));           // to the nearest hour, as the page shows
export const month5 = c => Math.min(Math.floor(U(c) * 12), 11);   // the month being drawn
