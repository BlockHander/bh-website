// Sun, stars, gravity and shadows model (NGSS 5-PS2-1, 5-ESS1-1, 5-ESS1-2): every number the pages quote and the
// figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything that moves has a period
// that divides it. Real data carry their source; the model day of the shadow page is made-up and says so.
export const RUN = 12;                            // seconds
export const STILL = 4.5;                         // the moment a reader with reduced motion sees (mid-morning)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const D2R = Math.PI / 180;

// ---------- 11.1 gravity pulls toward Earth's center (5-PS2-1) ----------
// four people on four sides of Earth, each dropping a ball: every ball falls toward the center
export const PEOPLE = [['top', 90], ['right', 0], ['bottom', -90], ['left', 180]];   // [side, angle around the globe in degrees]
export const fallU = c => frac(2 * c / RUN);      // two drops a run
export const G = 9.8;                             // m/s², how fast a dropped thing speeds up near Earth's surface

// ---------- 11.2 the Sun is a star (5-ESS1-1) ----------
export const SUN_KM = 149.6e6;                    // average Earth–Sun distance, km (1 au = 149,597,871 km, IAU 2012)
export const SUN_MKM = Math.round(SUN_KM / 1e6 / 10) * 10;   // "about 150 million km"
export const C_KMS = 299792;                      // speed of light, km/s
export const SUN_LIGHT_S = Math.round(SUN_KM / C_KMS);       // 499 s
export const SUN_LIGHT = [Math.floor(SUN_LIGHT_S / 60), Math.round((SUN_LIGHT_S % 60) / 10) * 10];   // [8 min, 20 s], rounded
export const PROXIMA_LY = 4.2465;                 // Proxima Centauri, the nearest star after the Sun, light-years (Gaia DR3)
export const PROXIMA_SHOW = Math.round(PROXIMA_LY * 10) / 10;   // 4.2, as the page says it
export const LY_KM = 9.4607e12;                   // km in one light-year
export const TIMES_FARTHER = Math.round(PROXIMA_LY * LY_KM / SUN_KM / 1e4) * 1e4;   // about 270,000 times as far as the Sun
// two identical lamps, one near and one far (made-up): the near one looks brighter
export const LAMPS = { near: 2, far: 10 };        // meters from the eye
export const BRIGHT_X = (LAMPS.far / LAMPS.near) ** 2;   // the near lamp looks 25 times as bright (brightness falls as 1/distance²)

// ---------- 11.3 shadows through the day (5-ESS1-2) ----------
// a made-up model day in a northern place: sunrise 6 a.m. in the east, highest at noon (60° up, in the south), sunset
// 6 p.m. in the west. The shadow of a 1 m post points away from the Sun; its length is height ÷ tan(Sun's height).
export const POST = 1;                            // m
export const RISE = 6, SET = 18, NOON_ALT = 60;
export const hourOf = c => RISE + (SET - RISE) * smooth(0.04, 0.96, U(c));   // the Sun crosses the sky once a run
export const sunAlt = h => NOON_ALT * Math.sin(Math.PI * (h - RISE) / (SET - RISE));   // degrees above the ground
export const sunAz = h => 90 + 180 * (h - RISE) / (SET - RISE);             // compass: 90 east, 180 south, 270 west
export const shadowLen = h => POST / Math.tan(sunAlt(h) * D2R);
export const shadowText = h => sunAlt(h) < 3 ? "बहुत लंबा" : `${(Math.round(shadowLen(h) * 100) / 100).toFixed(2)} m`;
export const SHOW_MAX = 2.5;                      // m: the figure's ground is only so big
export const TABLE_H = [9, 12, 15];               // hours shown in the table
export const r2 = x => Math.round(x * 100) / 100;
export const clock = h => { const H = Math.floor(h + 1e-9) % 24, m = Math.min(59, Math.round((h - Math.floor(h + 1e-9)) * 60)), hh = H % 12 || 12;
  return H === 12 && !m ? 'noon' : H === 0 && !m ? 'midnight' : `${hh}:${String(m).padStart(2, '0')} ${H < 12 ? 'a.m.' : 'p.m.'}`; };
export const way = az => ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(((az % 360) + 360) % 360 / 45) % 8];

// ---------- 11.4 day and night: Earth spins once a day ----------
export const DAY_H = 24;
export const DEG_PER_H = 360 / DAY_H;             // 15° an hour
export const spinAngle = c => 2 * Math.PI * U(c); // one turn a run stands for one day
export const hourAt = c => (12 + DAY_H * U(c)) % DAY_H;   // the person starts at noon, facing the Sun

// ---------- 11.5 stars through the year ----------
export const YEAR_D = 365.25;                     // days for one trip around the Sun
// the night side faces Orion in the Northern Hemisphere's winter and Scorpius in its summer (evening skies)
export const SKY = [["मृग (Orion)", 'winter'], ["वृश्चिक (Scorpius)", 'summer']];
export const orbitAngle = c => 2 * Math.PI * U(c);   // one trip a run stands for one year
export const facing = c => { const x = Math.cos(orbitAngle(c)); return x > 0.5 ? 0 : x < -0.5 ? 1 : -1; };   // which constellation the night side faces (−1: other stars)
