// 20th-Century Global Conflicts, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are
// fractional years (D). Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not
// a survey; where historians' estimates differ (death tolls above all) the range is kept and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year, and back
export const D = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
const ymd = t => { const y = Math.floor(t), ms = Date.UTC(y, 0, 1) + (t - y) * (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)), d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; };
export const dayText = t => { const [y, m, d] = ymd(t); return `${d} ${MONTHS[m]} ${y}`; };
export const monthText = t => { const [y, m] = ymd(t); return `${MONTHS[m]} ${y}`; };
export const RUN = 30;
// the moment a reader with reduced motion sees (and the still): 0.85 of every run, when every scene is fully drawn
export const STILL = 0.85 * RUN;
export const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };
// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);
// a status (a palette name or null) from dated steps [[date, status], …], eased over w years: how much of `s` at t
export const status = (steps, s, t, w = 0.05) => { let v = 0, prev = 0; for (const [d, st] of steps) { const now = st === s ? 1 : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; } return v; };

export const UNIT = { share: '10–15%', from: 1914 };
const AH_LANDS = ["Áo", "Hungary", 'Czechia', "Slovakia", "Slovenia", 'Croatia', "Bosnia và Herz."];
const RU_LANDS = ['Russia', "Phần Lan", "Estonia", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "Moldova", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan"];
const YUGO = ["Slovenia", 'Croatia', "Bosnia và Herz.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["Estonia", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "Kazakhstan", "Georgia", "Armenia", "Azerbaijan"];

// ---------- 8.1 Europe goes to war: the blocs, the July crisis, the Western Front, 1914–1918 ----------
// the clock: the first part of the arc runs Sarajevo to the front's setting (late November 1914), the rest the war
export const FRONTCLOCK = { a0: D(1914, 6, 28), a1: D(1914, 11, 22), b1: D(1918, 11, 11), split: 0.42 };
export const frontDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = FRONTCLOCK.split; return k < s ? FRONTCLOCK.a0 + (FRONTCLOCK.a1 - FRONTCLOCK.a0) * k / s : FRONTCLOCK.a1 + (FRONTCLOCK.b1 - FRONTCLOCK.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
  if (c === 'Lithuania' && lon < 21.6 && lat > 55.3) return 'de';   // Memel
  if (AH_LANDS.includes(c)) return 'ah';
  if (c === 'Ukraine') return (lon < 26.4 && lat > 47.8) || (lon < 24.2 && lat < 48.8) ? 'ah' : 'ru';
  if (c === 'Romania') return (lat > 45.6 && lon < 26) || lon < 22.4 ? 'ah' : 'ro';
  if (c === 'Serbia') return lat > 44.85 ? 'ah' : 'rs';
  if (c === 'Kosovo' || c === 'Macedonia') return 'rs';
  if (c === 'Montenegro') return 'me';
  if (c === 'Italy') return (lat > 45.75 && lon > 10.5 && lon < 12.3) || (lon > 13.3 && lat > 45.5) ? 'ah' : 'it';
  if (c === 'France') return lon > 5.9 && lat > 47.4 && lat < 49.6 ? 'de' : 'fr';
  if (c === 'Denmark') return lat < 55.5 && lon < 10 ? 'de' : 'dk';
  if (c === 'Turkey') return lon > 41.6 && lat > 40.2 ? 'ru' : 'ot';
  if (["Syria", "Iraq", "Jordan", "Lebanon"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "Ireland"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "Áo-Hung", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "Đế quốc Ottoman", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "Anh", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "Bỉ", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "Bồ Đào Nha", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', cap: [26.1, 44.4], steps: [[D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]] },
  gr: { name: 'Greece', cap: [23.7, 37.98], steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
// the alliances behind the blocs (Britannica)
export const ALLIANCES = [
  { year: 1879, name: "Liên minh Kép", who: "Đức và Áo-Hung" },
  { year: 1882, name: "Liên minh Ba bên", who: "Ý gia nhập cùng Đức và Áo-Hung" },
  { year: 1894, name: "Liên minh Pháp-Nga", who: "Pháp và Nga" },
  { year: 1904, name: "Hiệp ước Thân ái (Entente Cordiale)", who: "Anh và Pháp giải quyết các tranh chấp thuộc địa" },
  { year: 1907, name: "Hiệp ước Anh-Nga", who: "hoàn tất Tam Hiệp ước" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "Đại công tước Franz Ferdinand bị ám sát ở Sarajevo" },
  { t: D(1914, 7, 5), text: "Đức hứa ủng hộ Áo-Hung (“tấm séc khống”)" },
  { t: D(1914, 7, 23), text: "Tối hậu thư của Áo-Hung gửi Serbia" },
  { t: D(1914, 7, 28), text: "Áo-Hung tuyên chiến với Serbia" },
  { t: D(1914, 7, 30), text: "Nga ra lệnh tổng động viên" },
  { t: D(1914, 8, 1), text: "Đức tuyên chiến với Nga" },
  { t: D(1914, 8, 3), text: "Đức tuyên chiến với Pháp; Ý giữ trung lập" },
  { t: D(1914, 8, 4), text: "Đức xâm lược Bỉ; Anh tuyên chiến với Đức" },
  { t: D(1914, 8, 26), text: "Tannenberg: Đức tiêu diệt một đạo quân Nga ở Đông Phổ" },
  { t: D(1914, 9, 6), text: "Trận Marne thứ nhất chặn quân Đức trước Paris" },
  { t: D(1914, 10, 29), text: "Đế quốc Ottoman tham chiến" },
  { t: D(1914, 11, 22), text: "các chiến hào kéo dài từ eo biển Manche đến Thụy Sĩ" },
  { t: D(1915, 4, 22), text: "Đức thả khí chlorine tại Ypres" },
  { t: D(1915, 4, 25), text: "Quân Đồng minh đổ bộ lên Gallipoli (đến tháng 1 năm 1916)" },
  { t: D(1915, 5, 23), text: "Ý tuyên chiến với Áo-Hung" },
  { t: D(1915, 10, 14), text: "Bulgaria gia nhập phe Liên minh Trung tâm" },
  { t: D(1916, 2, 21), text: "Verdun (đến tháng 12 năm 1916)" },
  { t: D(1916, 4, 24), text: "Khởi nghĩa Phục sinh ở Dublin" },
  { t: D(1916, 7, 1), text: "Somme (đến tháng 11 năm 1916)" },
  { t: D(1916, 8, 27), text: "Romania gia nhập phe Đồng minh" },
  { t: D(1917, 3, 15), text: "Nikolai II thoái vị" },
  { t: D(1917, 4, 6), text: "Hoa Kỳ tuyên chiến với Đức" },
  { t: D(1917, 5, 1), text: "binh biến lan khắp quân đội Pháp" },
  { t: D(1917, 10, 24), text: "Caporetto: mặt trận Ý bị phá vỡ" },
  { t: D(1917, 11, 7), text: "những người Bolshevik nắm quyền ở Nga" },
  { t: D(1918, 3, 3), text: "Hiệp ước Brest-Litovsk: Nga rút khỏi chiến tranh" },
  { t: D(1918, 3, 21), text: "Cuộc tấn công mùa xuân của Đức: mặt trận lại dịch chuyển" },
  { t: D(1918, 7, 15), text: "Trận Marne thứ hai: cuộc tấn công cuối cùng của Đức thất bại" },
  { t: D(1918, 8, 8), text: "Amiens: Một Trăm Ngày của phe Đồng minh bắt đầu" },
  { t: D(1918, 9, 29), text: "Bulgaria kí hiệp định đình chiến" },
  { t: D(1918, 11, 3), text: "Áo-Hung kí hiệp định đình chiến; thủy thủ binh biến ở Kiel" },
  { t: D(1918, 11, 9), text: "Wilhelm II thoái vị; một nền cộng hòa Đức được tuyên bố" },
  { t: D(1918, 11, 11), text: "hiệp định đình chiến" },
];
export const frontEvent = t => last(FRONT_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front, approximate: as it set in late 1914; at the Germans' deepest, mid-July 1918; at the armistice.
// The same nine points each, so the line can move from one to the next
export const FRONT = {
  set: [D(1914, 9, 15), D(1914, 11, 22)],
  spring: [D(1918, 3, 21), D(1918, 7, 15)],
  hundred: [D(1918, 8, 8), D(1918, 11, 11)],
  l1914: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  l1918: [[2.75, 51.13], [2.75, 50.68], [2.5, 49.85], [2.95, 49.45], [3.4, 49.05], [4.3, 49.12], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  lArm: [[3.7, 51.2], [3.8, 50.8], [3.95, 50.45], [4.3, 50.1], [4.85, 49.75], [5.4, 49.5], [5.8, 48.95], [6.6, 48.4], [7.15, 47.55]],
};
// the front's points at date t (null before it starts to set), and how much of it is drawn
export function frontAt(t) {
  if (t < FRONT.set[0]) return null;
  const a = smooth(...FRONT.spring, t), b = smooth(...FRONT.hundred, t);
  const pts = FRONT.l1914.map((p, i) => { const q = FRONT.l1918[i], r = FRONT.lArm[i]; return [p[0] + (q[0] - p[0]) * a + (r[0] - q[0]) * b, p[1] + (q[1] - p[1]) * a + (r[1] - q[1]) * b]; });
  return { pts, grown: smooth(...FRONT.set, t) };
}
export const FRONT_PINS = [
  { key: 'tannenberg', name: "Tannenberg", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "Marne", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "Gallipoli", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "Verdun", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "Dublin", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "Somme", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "Caporetto", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "Petrograd", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "Đế quốc Anh", mob: 8904467, killed: 908371 },
  { name: "Áo-Hung", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "Hoa Kỳ", mob: 4355000, killed: 116516 },
  { name: "Đế quốc Ottoman", mob: 2850000, killed: 325000 },
];
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions, rounded (Britannica: 8,528,831 killed of 65,038,810 mobilized)

// ---------- 8.2 the trench, in cross-section: the defender's war and the weapons meant to break it ----------
// x along the section (m, west to east), y up; the ground's top, west to east: the Allied trench, craters in no man's
// land, the German trench. A schematic: real lines were hundreds of metres apart, with support and reserve trenches behind.
export const TRENCH = {
  top: [[-9, 0], [-6.5, 0], [-6.5, -1.5], [-5.9, -1.5], [-5.9, -0.9], [-5.6, -0.9], [-5.6, 0], [-2.8, 0], [-2.3, -0.35], [-1.6, -0.45], [-1.0, 0],
    [1.3, 0], [1.8, -0.4], [2.5, -0.35], [3.0, 0], [5.6, 0], [5.6, -0.9], [5.9, -0.9], [5.9, -1.5], [6.5, -1.5], [6.5, 0], [9, 0]],
  depth: 2.6, width: 3,
  gas: [0.08, 0.55],      // the cloud drifts west over the run's first half
  tank: [0.42, 0.96], tankX: [-8.4, 4.4],
  shell: 5, mg: 1.5, plane: 15,   // s: a shell every 5 s, a burst every 1.5 s, the aircraft circles twice a run
};
export const groundY = x => { const T = TRENCH.top; if (x <= T[0][0]) return 0; for (let i = 1; i < T.length; i++) { const [a, ya] = T[i - 1], [b, yb] = T[i]; if (x <= b) return b - a < 1e-9 ? Math.max(ya, yb) : ya + (yb - ya) * (x - a) / (b - a); } return 0; };
// what the readout says while each weapon is in play (dates: Britannica)
export const WEAPONS = [
  { key: 'mg', name: "súng máy", text: "súng máy, dây thép gai và pháo binh trao lợi thế cho bên phòng thủ" },
  { key: 'gas', name: "khí độc", text: "khí chlorine, lần đầu được Đức thả tại Ypres, 22 tháng 4 năm 1915" },
  { key: 'tank', name: 'tank', text: "xe tăng, lần đầu tham chiến tại Flers-Courcelette (Somme), 15 tháng 9 năm 1916" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "Verdun", when: "tháng 2–tháng 12 năm 1916", cas: "khoảng 700,000 người Pháp và Đức" },
  { name: "Somme", when: "tháng 7–tháng 11 năm 1916", cas: "hơn 1 triệu người cả hai bên" },
  { name: "Somme, ngày đầu tiên", when: "1 tháng 7 năm 1916", cas: "khoảng 57,000 lính Anh (gần 19,000 người chết)" },
  { name: "Passchendaele (Ypres lần thứ ba)", when: "tháng 7–tháng 11 năm 1917", cas: "khoảng 500,000 người cả hai bên (các ước tính khác nhau)" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "Phần Lan", where: isIn("Phần Lan"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "Litva và Courland", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "Livonia và Estonia", where: isIn('Latvia', "Estonia"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "đông Ba Lan", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "tây Belarus", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "đông Belarus", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "Krym", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "nam và đông Ukraine", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "tây Ukraine", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "miền Bắc (Arkhangelsk)", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "các ngả tiếp cận Petrograd", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "cuộc tiến công của Denikin về Moskva", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "vùng Don và Kuban", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["Georgia", "Armenia", "Azerbaijan"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "Nước Nga Xô viết", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "Petrograd", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "các cuộc Cách mạng Tháng Hai và Tháng Mười (1917)" },
  { key: 'brest', name: "Brest-Litovsk", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "hòa ước của Nga với các cường quốc Trung tâm (3 tháng 3 năm 1918)" },
  { key: 'moscow', name: "Moscow", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "thủ đô của phe Bolshevik từ tháng 3 năm 1918" },
  { key: 'archangel', name: "về phía Arkhangelsk", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "quân Anh, Pháp và Mỹ đổ bộ (tháng 8 năm 1918)" },
  { key: 'odessa', name: "Odessa", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "quân Pháp đổ bộ (tháng 12 năm 1918 – tháng 4 năm 1919)" },
  { key: 'warsaw', name: "Warszawa", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "Ba Lan chặn Hồng quân (tháng 8 năm 1920)" },
  { key: 'kronstadt', name: "Kronstadt", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "cuộc nổi dậy của thủy thủ, bị đàn áp (tháng 3 năm 1921)" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "Petrograd: bạo loạn vì bánh mì, đình công, đồn trú binh biến" },
  { t: D(1917, 3, 12), text: "Xô viết Petrograd và Chính phủ Lâm thời cùng tuyên bố nắm quyền" },
  { t: R17.abdic, text: "Nikolai II thoái vị" },
  { t: D(1917, 4, 16), text: "Lenin trở về: Luận cương Tháng Tư" },
  { t: D(1917, 7, 1), text: "cuộc tiến công của Chính phủ Lâm thời thất bại" },
  { t: D(1917, 9, 9), text: "âm mưu đảo chính của Kornilov; phe Bolshevik được vũ trang" },
  { t: R17.oct, text: "phe Bolshevik nắm chính quyền (Cách mạng Tháng Mười)" },
  { t: D(1917, 12, 20), text: "Cheka, cơ quan mật vụ, được thành lập" },
  { t: D(1918, 1, 19), text: "phe Bolshevik giải tán Quốc hội Lập hiến được bầu" },
  { t: R17.brest, text: "Hòa ước Brest-Litovsk: Nga nhường Ba Lan, vùng Baltic, Ukraine" },
  { t: D(1918, 7, 17), text: "sa hoàng và gia đình bị bắn ở Yekaterinburg" },
  { t: D(1918, 8, 2), text: "quân Đồng minh đổ bộ ở Arkhangelsk" },
  { t: R17.armistice, text: "Đức thất bại: Brest-Litovsk bị hủy bỏ; các quốc gia mới ra đời" },
  { t: D(1919, 2, 5), text: "Hồng quân chiếm Kiev" },
  { t: D(1919, 7, 3), text: "Denikin ra lệnh cho quân Bạch vệ của mình tiến về Moskva" },
  { t: D(1919, 10, 14), text: "quân Bạch vệ của Denikin chiếm Oryol, cách Moskva chưa đến 400 km" },
  { t: D(1919, 10, 21), text: "Yudenich tới ngoại ô Petrograd" },
  { t: D(1920, 5, 7), text: "quân đội Ba Lan chiếm Kiev" },
  { t: D(1920, 8, 13), text: "Trận Warszawa đẩy lùi Hồng quân" },
  { t: D(1920, 11, 16), text: "quân Bạch vệ cuối cùng của Wrangel sơ tán khỏi Krym" },
  { t: R17.kronstadt, text: "thủy thủ Kronstadt nổi dậy" },
  { t: R17.riga, text: "Hòa ước Riga với Ba Lan; Chính sách Kinh tế Mới (21 tháng 3)" },
].sort((a, b) => a.t - b.t);
export const russiaEvent = t => last(RU_EVENTS, t);
// what Brest-Litovsk cost the old empire (Britannica): shares of its population, farmland and coal mines, %
export const BREST = { pop: 34, farmland: 32, coal: 89 };
// the Constituent Assembly election, November 1917 (Britannica; percent of the vote, rounded)
export const ASSEMBLY = { sr: 40, bolshevik: 24, seats: 707, bolSeats: 175 };

// ---------- 8.4 the peace of Paris, 1919–1923 (the European map) ----------
export const PEACE = { y0: D(1918, 10, 1), y1: D(1923, 11, 15) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const TREATIES = [
  { key: 'versailles', name: "Versailles", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "Saint-Germain", with: "Áo", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "Neuilly", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "Trianon", with: "Hungary", t: D(1920, 6, 4) },
  { key: 'sevres', name: "Sèvres", with: "Đế quốc Ottoman (không bao giờ được phê chuẩn)", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "Lausanne", with: "Thổ Nhĩ Kỳ (thay thế Sèvres)", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "Alsace-Lorraine, về cho Pháp", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "Bắc Schleswig, về cho Đan Mạch qua trưng cầu dân ý", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "đông Thượng Silesia, về cho Ba Lan", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "Posen và Tây Phổ (“Hành lang Ba Lan”), về cho Ba Lan", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "Memel, dưới quyền Hội Quốc Liên, bị Litva chiếm năm 1923", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "Saar, dưới quyền Hội Quốc Liên đến 1935", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "Rhineland, bị phi quân sự hóa và chiếm đóng", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "Đức (Cộng hòa Weimar)", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "Nam Tyrol, Trieste và Istria, về cho Ý", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "Istria, về cho Ý", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "Transylvania, về cho Romania", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "Bessarabia, về cho Romania", where: isIn("Moldova"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "Tây Thracia, về cho Hy Lạp", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "Syria và Liban, các lãnh thổ ủy trị của Pháp", where: isIn("Syria", "Lebanon"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "Iraq và Transjordan, các lãnh thổ ủy trị của Anh", where: isIn("Iraq", "Jordan"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "Thổ Nhĩ Kỳ, biên giới được công nhận tại Lausanne", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "Tiệp Khắc", where: isIn('Czechia', "Slovakia"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "Áo", where: isIn("Áo"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "Hungary", where: isIn("Hungary"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "Nam Tư (Vương quốc của người Serb, Croat và Slovene)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "Phần Lan", where: isIn("Phần Lan"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "Estonia", where: isIn("Estonia"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "Nhà nước Tự do Ireland", where: isIn("Ireland"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "Versailles", t: T.versailles, lon: 2.13, lat: 48.8, what: "Đức kí hiệp ước (28 tháng 6 năm 1919)" },
  { key: 'geneva', name: "Geneva", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "Đại hội đồng đầu tiên của Hội Quốc Liên (tháng 11 năm 1920)" },
  { key: 'fiume', name: "Fiume", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "D’Annunzio chiếm thành phố cho Ý (tháng 9 năm 1919)" },
  { key: 'ruhr', name: "Ruhr", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "Pháp và Bỉ chiếm đóng vì bồi thường chiến tranh chưa trả (tháng 1 năm 1923)" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "Tiệp Khắc tuyên bố độc lập" },
  { t: D(1918, 11, 11), text: "hiệp định đình chiến; Ba Lan tái sinh" },
  { t: D(1918, 12, 1), text: "Vương quốc người Serb, Croat và Slovene được tuyên bố" },
  { t: D(1919, 1, 18), text: "Hội nghị Hòa bình Paris khai mạc" },
  { t: T.versailles, text: "Hòa ước Versailles" },
  { t: T.stgermain, text: "Saint-Germain: Áo không được hợp nhất với Đức" },
  { t: D(1919, 11, 19), text: "Thượng viện Hoa Kỳ bác bỏ hiệp ước và Hội Quốc Liên" },
  { t: T.neuilly, text: "Neuilly: Bulgaria mất bờ biển Aegea" },
  { t: D(1920, 1, 10), text: "Hội Quốc Liên ra đời" },
  { t: D(1920, 4, 25), text: "San Remo: Syria và Liban về cho Pháp; Iraq và Palestine về cho Anh" },
  { t: T.trianon, text: "Trianon: Hungary mất gần ba phần tư đất đai" },
  { t: D(1921, 5, 5), text: "Lịch trình London: bồi thường 132 tỉ mác vàng" },
  { t: D(1922, 12, 6), text: "Nhà nước Tự do Ireland" },
  { t: D(1923, 1, 11), text: "Pháp và Bỉ chiếm đóng Ruhr" },
  { t: T.lausanne, text: "Lausanne: biên giới của Thổ Nhĩ Kỳ được công nhận" },
  { t: D(1923, 10, 29), text: "Cộng hòa Thổ Nhĩ Kỳ được tuyên bố" },
  { t: D(1923, 11, 15), text: "Siêu lạm phát ở Đức lên đỉnh: một đô la giá 4.2 nghìn tỉ mác" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles (Britannica): land and people lost, the army capped, Article 231
export const VERSAILLES = { signed: T.versailles, landLost: 13, popLost: 10, army: 100000, article: 231 };   // %, %, men
// Trianon: the share of the prewar kingdom (with Croatia) that Hungary lost, land and people (Britannica; figures vary
// with what is counted)
export const TRIANON = { land: 72, pop: 64 };   // % lost
// reparations, billions of gold marks (London Schedule 1921; Young Plan 1929, about 112 billion over 59 years;
// Lausanne 1932: a final 3 billion, never paid). Germany paid in all roughly 20 billion (estimates vary).
export const REPARATIONS = [
  { year: 1921, plan: "Lịch trình Thanh toán London", what: "tổng số được ấn định là 132 tỉ mác vàng", total: 132 },
  { year: 1924, plan: "Kế hoạch Dawes", what: "việc thanh toán được sắp xếp lại, tăng từ 1 đến 2.5 tỉ mỗi năm; các khoản vay của Mỹ cho Đức", total: null },
  { year: 1929, plan: "Kế hoạch Young", what: "tổng số giảm còn khoảng 112 tỉ, trả trong 59 năm", total: 112 },
  { year: 1931, plan: "Lệnh hoãn nợ Hoover", what: "tạm ngừng một năm mọi khoản nợ chiến tranh và bồi thường", total: null },
  { year: 1932, plan: "Hội nghị Lausanne", what: "khoản cuối cùng 3 tỉ, không bao giờ được trả", total: 3 },
];
export const PAID = 20;   // billion gold marks, roughly
export const HYPER = { t: D(1923, 11, 15), marks: 4.2e12, prewar: 4.2 };   // marks to the dollar: November 1923, and 1914

// ---------- 8.5 the slump: unemployment, 1929–1933 ----------
// Germany: trade-union members unemployed; Britain: insured workers unemployed; United States: the civilian labor force
// (Eichengreen and Hatton, Interwar Unemployment in International Perspective, 1988, table 1.1, from Galenson and
// Zellner; US: Lebergott). Measured differently, so compare each country's rise, not the levels across countries.
export const UNEMP = {
  years: [1929, 1930, 1931, 1932, 1933],
  series: [
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "đoàn viên công đoàn" },
    { key: 'uk', name: "Anh", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "công nhân được bảo hiểm" },
    { key: 'us', name: "Hoa Kỳ", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "lực lượng lao động" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "sự sụp đổ ở New York, tháng 10 năm 1929; các khoản vay của Mỹ cho Đức cạn kiệt" },
  { t: 1930, text: "thuế quan Smoot–Hawley của Mỹ (tháng 6 năm 1930); các nước khác trả đũa" },
  { t: 1931, text: "Credit-Anstalt của Áo phá sản (tháng 5 năm 1931); Anh rời bản vị vàng (tháng 9)" },
  { t: 1932, text: "thất nghiệp ở Đức lên đỉnh; Đảng Quốc xã trở thành đảng lớn nhất (tháng 7 năm 1932)" },
  { t: 1933, text: "Hitler làm thủ tướng (tháng 1 năm 1933); Chính sách Kinh tế Mới (New Deal) của Roosevelt" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "Hungary", t: D(1920, 3, 1), who: "Đô đốc Horthy, nhiếp chính", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "Mussolini, sau Cuộc Tiến quân vào Roma; chế độ độc đảng vào năm 1926", lon: 13, lat: 42.6 },
  { key: 'albania', name: "Albania", t: D(1925, 1, 31), who: "Ahmed Zogu (Vua Zog từ 1928)", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "cuộc đảo chính của Piłsudski", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "Bồ Đào Nha", t: D(1926, 5, 28), who: "một cuộc đảo chính quân sự; chế độ Estado Novo của Salazar từ 1933", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "cuộc đảo chính của Smetona", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "Nam Tư", t: D(1929, 1, 6), who: "chế độ độc tài hoàng gia của Vua Alexander", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "Hitler, thủ tướng; Đạo luật Ủy quyền, tháng 3 năm 1933", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "Áo", t: D(1933, 3, 4), who: "Dollfuss cai trị không cần nghị viện", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "Estonia", t: D(1934, 3, 12), who: "Päts", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "Ulmanis", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "một cuộc đảo chính quân sự; rồi Vua Boris III", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "Metaxas", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "chế độ độc tài hoàng gia của Vua Carol II", lon: 25, lat: 45.9 },
  { key: 'czech', name: "Tiệp Khắc", t: D(1939, 3, 15), who: "bị Đức chiếm đóng và chia cắt", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["Hungary"], italy: ['Italy'], albania: ["Albania"], poland: ['Poland'], portugal: ["Bồ Đào Nha"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["Áo"], estonia: ["Estonia"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "Moldova"], czech: ['Czechia', "Slovakia"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "Ireland", 'France', "Bỉ", "Hà Lan", "Thụy Sĩ", 'Denmark', "Na Uy", "Thụy Điển", "Phần Lan"];
export const SOVIET = USSR;
export const dictNow = y => last(DICTS.map(d => ({ ...d })), y);
// the Soviet state in numbers the page quotes (Britannica; estimates)
export const STALIN = { plan1: 1928, collectives: [D(1929, 12, 27), 1937], purge: [1936, 1938], purgeShot: 0.68, gulag1939: 1.3, holodomor: [3.5, 5] };   // millions: shot in 1937–1938 (NKVD records, about 680,000); gulag population about 1.3 million in 1939; Ukrainian famine dead, most estimates

// ---------- 8.7, 8.8 and the cover: the Axis rise and fall in Europe, 1936–1945 ----------
export const AXIS = { a0: D(1936, 3, 1), a1: D(1939, 10, 6), b0: D(1939, 8, 25), b1: D(1945, 5, 9) };
// the cover (peak) runs from the Rhineland to the height of conquest; 8.7 to the outbreak and the partition of Poland; 8.8 the war
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : look.peak > 0.5 ? [AXIS.a0, AXIS_PEAK] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
const BIALYSTOK = t => t.country === 'Poland' && t.lon > 22.3 && t.lat > 52.6;
const KRESY = t => BIALYSTOK(t) || (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3);
// the Allied and neutral ground (blue the Allies and the liberated; dark the Soviet Union while it was Germany's partner,
// with what it annexed, and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "Anh", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "Pháp không bị chiếm đóng (Vichy)", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "Bắc Phi thuộc Pháp", where: isIn("Algeria", "Morocco", "Tunisia"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "đông Ba Lan, thuộc Liên Xô từ tháng 9 năm 1939", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Liên Xô", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "các nước Baltic, bị Liên Xô sáp nhập", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Bessarabia, bị Liên Xô sáp nhập", where: isIn("Moldova"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "Na Uy và Đan Mạch", where: isIn("Na Uy", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "các nước Vùng Đất Thấp", where: isIn("Hà Lan", "Bỉ"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "Nam Tư", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "Tiệp Khắc", where: isIn('Czechia', "Slovakia"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "Ý, đổi phe", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "Romania, đổi phe", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "Bulgaria, đổi phe", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "Albania", where: isIn("Albania"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "Đức và Áo, bị chiếm đóng", where: isIn('Germany', "Áo"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "miền nam nước Ý", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "miền trung nước Ý", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "miền bắc nước Ý", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "Áo", where: isIn("Áo"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "vùng Sudetenland", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "Bohemia, Moravia và Slovakia", where: isIn('Czechia', "Slovakia"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "Memel", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "Albania", where: isIn("Albania"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "tây và trung Ba Lan", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "miền đông Ba Lan (thuộc Liên Xô từ tháng 9 năm 1939)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "Na Uy", where: isIn("Na Uy"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "Hà Lan và Bỉ", where: isIn("Hà Lan", "Bỉ"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "Pháp bị chiếm đóng", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "Pháp Vichy, bị chiếm đóng", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "Tunisia", where: isIn("Tunisia"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "Hungary", where: isIn("Hungary"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "Nam Tư", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "Krym", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "các nước Baltic", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "Bessarabia", where: isIn("Moldova"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "Belarus và miền tây Ukraine", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "miền tây nước Nga và miền đông Ukraine", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "hướng về Stalingrad và vùng Kavkaz", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "Phần Lan (đang chiến tranh với Liên Xô)", where: isIn("Phần Lan"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "vùng Rhineland", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "Hitler tái vũ trang vùng Rhineland" },
  { key: 'guernica', name: "Guernica", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "máy bay ném bom Đức và Ý phá hủy thị trấn cho Franco" },
  { key: 'munich', name: "Munich", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "Hiệp định Munich: vùng Sudeten về cho Đức" },
  { key: 'pact', name: "Moscow", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "Hiệp ước Đức–Xô" },
  { key: 'dunkirk', name: "Dunkirk", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "khoảng 338,000 lính Đồng minh được sơ tán về Anh" },
  { key: 'london', name: "London", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "Cuộc Oanh tạc London (Blitz) (tháng 9 năm 1940 – tháng 5 năm 1941)" },
  { key: 'stalingrad', name: "Stalingrad", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "Tập đoàn quân số 6 của Đức đầu hàng" },
  { key: 'kursk', name: "Kursk", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "cuộc tấn công cuối cùng của Đức ở phía đông thất bại" },
  { key: 'normandy', name: "Normandy", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "Ngày D: quân Đồng minh đổ bộ vào Pháp" },
  { key: 'berlin', name: "Berlin", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "Hồng quân Liên Xô chiếm Berlin; Hitler tự sát (30 tháng 4)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "Ý xâm lược Ethiopia; các biện pháp trừng phạt của Hội Quốc Liên thất bại" },
  { t: D(1936, 7, 17), text: "Nội chiến Tây Ban Nha bắt đầu; Đức và Ý ủng hộ Franco" },
  { t: D(1936, 10, 25), text: "Trục Roma–Berlin" },
  { t: D(1938, 3, 12), text: "Đức sáp nhập Áo (Anschluss)" },
  { t: D(1939, 3, 15), text: "Đức chiếm Praha: Hiệp định Munich bị phá vỡ" },
  { t: D(1939, 3, 31), text: "Anh và Pháp bảo đảm cho Ba Lan" },
  { t: D(1939, 4, 7), text: "Ý xâm lược Albania" },
  { t: D(1939, 9, 1), text: "Đức xâm lược Ba Lan; Anh và Pháp tuyên chiến (3 tháng 9)" },
  { t: D(1939, 9, 17), text: "Liên Xô xâm lược miền đông Ba Lan" },
  { t: D(1940, 4, 9), text: "Đức xâm lược Đan Mạch và Na Uy" },
  { t: D(1940, 5, 10), text: "Đức tấn công các nước Vùng Đất Thấp và Pháp; Churchill làm thủ tướng" },
  { t: D(1940, 6, 22), text: "Pháp ký đình chiến; Vichy cai trị miền nam" },
  { t: D(1940, 7, 10), text: "Trận chiến nước Anh bắt đầu" },
  { t: D(1941, 4, 6), text: "Đức xâm lược Nam Tư và Hy Lạp" },
  { t: D(1941, 6, 22), text: "Chiến dịch Barbarossa: Đức xâm lược Liên Xô" },
  { t: D(1941, 12, 5), text: "cuộc phản công của Liên Xô trước Moskva" },
  { t: D(1941, 12, 11), text: "Đức tuyên chiến với Hoa Kỳ" },
  { t: D(1942, 11, 8), text: "quân Đồng minh đổ bộ Bắc Phi; Đức chiếm nước Pháp Vichy" },
  { t: D(1943, 7, 10), text: "quân Đồng minh đổ bộ Sicilia" },
  { t: D(1943, 9, 8), text: "Ý đầu hàng; Đức chiếm miền bắc" },
  { t: D(1944, 6, 22), text: "Chiến dịch Bagration tiêu diệt Cụm Tập đoàn quân Trung tâm của Đức" },
  { t: D(1944, 8, 25), text: "Paris được giải phóng" },
  { t: D(1945, 5, 8), text: "Đức đầu hàng vô điều kiện" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], germany: [6.6, 8.8], poland: [5.6, 5.8], yugo: [1.0, 1.7], uk: [0.45, 0.45], france: [0.55, 0.6], italy: [0.45, 0.5], dunkirk: 338000, blitz: 43000 };   // millions; Dunkirk men; Blitz dead (about 43,000 civilians)

// ---------- 8.9 the Holocaust, 1933–1945 (the European map, centre and east) ----------
export const HOLO = { y0: D(1933, 1, 1), y1: D(1945, 5, 9) };
export const holoYear = c => HOLO.y0 + (HOLO.y1 - HOLO.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// the five killing centers in occupied Poland, with the USHMM's estimates of the Jews murdered in each; when the
// killing began. (USHMM: about 2.7 million Jews were murdered at the killing centers.)
export const CENTERS = [
  { key: 'chelmno', name: "Chełmno", t: D(1941, 12, 8), when: "tháng 12 năm 1941", lon: 18.73, lat: 52.15, n: "ít nhất 152,000" },
  { key: 'belzec', name: "Bełżec", t: D(1942, 3, 17), when: "tháng 3 năm 1942", lon: 23.46, lat: 50.37, n: "khoảng 435,000" },
  { key: 'sobibor', name: "Sobibór", t: D(1942, 5, 1), when: "tháng 5 năm 1942", lon: 23.59, lat: 51.45, n: "ít nhất 167,000" },
  { key: 'treblinka', name: "Treblinka", t: D(1942, 7, 23), when: "tháng 7 năm 1942", lon: 22.05, lat: 52.63, n: "khoảng 925,000" },
  { key: 'auschwitz', name: "Auschwitz-Birkenau", t: D(1942, 3, 1), when: "đầu năm 1942", lon: 19.18, lat: 50.03, n: "khoảng 1 triệu" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "Nürnberg", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "Các Đạo luật Nürnberg tước quyền công dân của người Do Thái" },
  { key: 'vienna', name: "Vienna", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "Đêm Pha lê: các giáo đường bị đốt khắp nước Đức và Áo" },
  { key: 'lodz', name: "Łódź", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "khu ghetto Łódź bị phong tỏa" },
  { key: 'warsaw', name: "Warszawa", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "khu ghetto Warszawa bị phong tỏa; cuộc khởi nghĩa của nó, tháng 4 năm 1943" },
  { key: 'babyn', name: "Babyn Yar", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "các đơn vị Đức bắn 33,771 người Do Thái ở Kyiv trong hai ngày" },
  { key: 'wannsee', name: "Wannsee", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "các quan chức phối hợp “Giải pháp Cuối cùng”" },
  { key: 'copenhagen', name: "Copenhagen", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "người Đan Mạch chở khoảng 7,200 người Do Thái bằng phà đến nơi an toàn ở Thụy Điển" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "Hitler trở thành thủ tướng" },
  { t: D(1933, 4, 1), text: "một cuộc tẩy chay toàn quốc các cửa hàng của người Do Thái; người Do Thái bị thanh trừng khỏi bộ máy công chức" },
  { t: D(1935, 9, 15), text: "các Đạo luật Nürnberg" },
  { t: D(1938, 11, 9), text: "Đêm Pha lê; khoảng 30,000 đàn ông Do Thái bị đưa vào các trại tập trung" },
  { t: D(1939, 9, 1), text: "Đức xâm lược Ba Lan: khoảng 2 triệu người Do Thái nằm dưới quyền cai trị của Đức" },
  { t: D(1939, 10, 1), text: "“Aktion T4”: vụ giết người khuyết tật bắt đầu" },
  { t: D(1940, 4, 30), text: "khu ghetto Łódź bị phong tỏa" },
  { t: D(1940, 11, 15), text: "khu ghetto Warszawa bị phong tỏa" },
  { t: D(1941, 6, 22), text: "cuộc xâm lược Liên Xô: các Einsatzgruppen bắn người Do Thái phía sau mặt trận" },
  { t: D(1941, 9, 29), text: "Babyn Yar" },
  { t: D(1941, 12, 8), text: "việc giết người bằng hơi ngạt bắt đầu ở Chełmno" },
  { t: D(1942, 1, 20), text: "Hội nghị Wannsee" },
  { t: D(1942, 3, 17), text: "Chiến dịch Reinhard: Bełżec, rồi Sobibór và Treblinka" },
  { t: D(1942, 7, 22), text: "việc trục xuất từ khu ghetto Warszawa đến Treblinka bắt đầu" },
  { t: D(1943, 4, 19), text: "cuộc khởi nghĩa khu ghetto Warszawa" },
  { t: D(1943, 10, 1), text: "cuộc giải cứu người Do Thái Đan Mạch" },
  { t: D(1944, 5, 15), text: "khoảng 437,000 người Do Thái bị trục xuất khỏi Hungary, phần lớn đến Auschwitz" },
  { t: D(1944, 7, 23), text: "quân Liên Xô tiến vào Majdanek" },
  { t: D(1945, 1, 27), text: "quân Liên Xô giải phóng Auschwitz" },
  { t: D(1945, 4, 15), text: "quân Anh tiến vào Bergen-Belsen" },
  { t: D(1945, 5, 8), text: "Đức đầu hàng" },
];
export const holoEvent = t => last(HOLO_EVENTS, t);
// the Holocaust's toll (USHMM): about 6 million Jews, about two of every three of the 9 million Jews of prewar Europe;
// the Nazis' other victims, estimates (millions)
export const HOLOCAUST = { jews: 6, prewar: 9, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, poles: 1.8, hungary: 437000, danes: 7200, babyn: 33771 };

// ---------- 8.10 the new physics, the arts, and women's lives, 1895–1950 (a timeline) ----------
export const TL = { from: 1895, to: 1950 };
export const tlYear = c => TL.from + (TL.to - TL.from) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// row 0 science (red), 1 thought and the arts (blue), 2 society (dark) (Britannica)
export const CULTURE = [
  { row: 0, y: 1900, name: "Planck: năng lượng tồn tại theo từng lượng tử" },
  { row: 0, y: 1905, name: "Einstein: thuyết tương đối hẹp" },
  { row: 0, y: 1911, name: "Rutherford: hạt nhân nguyên tử" },
  { row: 0, y: 1913, name: "Mô hình nguyên tử của Bohr" },
  { row: 0, y: 1915, name: "Einstein: thuyết tương đối rộng" },
  { row: 0, y: 1926, name: "Phương trình sóng của Schrödinger" },
  { row: 0, y: 1927, name: "Heisenberg: nguyên lí bất định" },
  { row: 0, y: 1938, name: "Hahn và Strassmann tách hạt nhân uranium" },
  { row: 0, y: 1942, name: "Lò phản ứng của Fermi: phản ứng dây chuyền đầu tiên" },
  { row: 0, y: 1945, name: "bom nguyên tử" },
  { row: 1, y: 1900, name: "Freud, Giải mã giấc mơ" },
  { row: 1, y: 1907, name: "Picasso, Les Demoiselles d’Avignon: chủ nghĩa lập thể" },
  { row: 1, y: 1916, name: "Dada, tại Cabaret Voltaire, Zürich" },
  { row: 1, y: 1919, name: "Bauhaus, Weimar" },
  { row: 1, y: 1922, name: "Ulysses của Joyce; The Waste Land của Eliot" },
  { row: 1, y: 1924, name: "Tuyên ngôn Siêu thực của Breton" },
  { row: 1, y: 1929, name: "Remarque, Mặt trận phía Tây vẫn yên tĩnh" },
  { row: 1, y: 1937, name: "Picasso, Guernica" },
  { row: 1, y: 1943, name: "Sartre, Tồn tại và Hư vô" },
  { row: 2, y: 1906, name: "Phần Lan: phụ nữ có quyền bầu cử, đầu tiên ở châu Âu" },
  { row: 2, y: 1913, name: "Na Uy: phụ nữ có quyền bầu cử" },
  { row: 2, y: 1918, name: "Anh (phụ nữ trên 30 tuổi), Đức: phụ nữ có quyền bầu cử" },
  { row: 2, y: 1928, name: "Anh: quyền bầu cử cho phụ nữ trên cùng điều kiện như nam giới" },
  { row: 2, y: 1944, name: "Pháp: phụ nữ giành được quyền bầu cử" },
];
export const ROWS = ['science', "tư tưởng và nghệ thuật", "phụ nữ và xã hội"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "gần một triệu" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "cạnh tranh đế quốc", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "hệ thống liên minh", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "chủ nghĩa quân phiệt và các kế hoạch chiến tranh", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "Chiến tranh thế giới thứ nhất", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "Cách mạng Nga", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "thỏa thuận Versailles", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "nợ chiến tranh và bồi thường", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "chính sách nhượng bộ", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "chủ nghĩa phát xít và chủ nghĩa Quốc xã", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "Đại suy thoái", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "Chiến tranh thế giới thứ hai", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "Holocaust", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "một châu Âu bị chia cắt", col: 5, row: 2.5, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'russia'], ['ww1', 'versailles'], ['ww1', 'debts'],
  ['russia', 'appease'], ['versailles', 'appease'], ['russia', 'fascism'], ['versailles', 'fascism'], ['debts', 'depression'],
  ['depression', 'fascism'], ['fascism', 'ww2'], ['appease', 'ww2'], ['ww2', 'holocaust'], ['ww2', 'coldwar'],
];
const STEP = 0.045;   // each link grows in its own slot; the chain stands by 0.82, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + STEP * i; return smooth(s, s + 0.05, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + STEP * i + 0.045; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + STEP * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
