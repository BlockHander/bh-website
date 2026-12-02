// Native nations of North America: every number and place the pages, figure, readouts and plates use. Pure functions of
// the clock. C3 indicators taught (not shown to students): D2.His.2.3-5 and 3.3-5 (how life changed and what shaped
// it), D2.Geo.4–6.3-5 (how environment shaped culture), D2.Civ.2.3-5 (governments). Sources: Smithsonian National
// Museum of the American Indian (Native Knowledge 360°), the Haudenosaunee Confederacy (the Great Law of Peace; the
// Tuscarora joining c. 1722), NPS, and the Bureau of Indian Affairs (575 federally recognized tribes, Federal Register,
// January 30, 2026, after the Lumbee were added; the Navajo Nation's land about 27,000 square miles, the largest reservation). The culture areas are drawn
// schematically, for the figure only: real homelands did not follow straight lines.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

export const RUN = 16;
export const STILL = 7;
export const U = c => frac(c / RUN);

// ---------- culture areas (schematic) ----------
export const AREAS = [
  { key: 'woodlands', name: "동부 삼림지대", nations: ["하우데노사우니(이로쿼이)", "레나페", "오지브웨"], at: [-80, 42] },
  { key: 'southeast', name: "남동부", nations: ["체로키", "머스코기(크리크)", "촉토"], at: [-86, 33] },
  { key: 'plains', name: "대평원", nations: ["라코타", "샤이엔", "코만치"], at: [-100.5, 41] },
  { key: 'southwest', name: "남서부", nations: ["호피", "주니", "디네(나바호)"], at: [-109, 34] },
  { key: 'northwest', name: "북서 해안", nations: ["틀링깃", "하이다", "치누크"], at: [-124, 47.5] },
];
export function areaOf({ country, state, lon, lat }) {
  if (country !== 'USA' && country !== 'Canada') return null;
  if (lon < -121.3 && lat > 41.8) return 'northwest';
  if (state === 'AZ' || state === 'NM') return 'southwest';
  if (lon > -106 && lon < -96 && lat > 31 && lat < 53) return 'plains';
  if (lon >= -96 && lat < 36.6 && country === 'USA') return 'southeast';
  if (lon >= -96 && lat < 48.5) return 'woodlands';
  return null;
}
export const areaAt = c => Math.floor(U(c) * AREAS.length);

// ---------- 3.1 Eastern Woodlands: the Three Sisters grow, are harvested, and grow again ----------
export const NATIONS5 = ["모호크", "오네이다", "오논다가", "카유가", "세네카"];   // the Five Nations; the Tuscarora joined c. 1722
export const TUSCARORA = 1722;
export const corn = c => hold(U(c), 0.04, 0.34, 0.86, 0.97);
export const beans = c => hold(U(c), 0.24, 0.52, 0.86, 0.97);
export const squash = c => hold(U(c), 0.42, 0.7, 0.86, 0.97);
export const stage = c => { const u = U(c); return u < 0.24 ? "옥수수가 먼저 싹 틉니다" : u < 0.42 ? "콩이 옥수수를 타고 올라갑니다" : u < 0.86 ? "호박이 땅에 그늘을 드리웁니다" : 'harvest'; };

// ---------- 3.2 Great Plains: a bison herd moves across, and back ----------
export const HERD = 9;
export const herd = c => (1 - Math.cos(TAU * U(c))) / 2;          // 0 → 1 → 0 across the plain
export const BISON_USES = [['meat', 'food'], ['hide', "티피 덮개, 겉옷, 모카신"], ['bones', 'tools'], ['sinew', "실과 활시위"]];
export const useAt = c => Math.floor(U(c) * BISON_USES.length);

// ---------- 3.3 Southwest: a pueblo of three stories; someone climbs the ladders to the roof and back ----------
export const STORIES = 3;
export const climb = c => STORIES * ((1 - Math.cos(TAU * U(c))) / 2);   // 0 (ground) → 3 (top roof) → 0

// ---------- 3.4 Northwest Coast: salmon swim upriver; a cedar canoe paddles out and back ----------
export const SALMON = 6;
export const salmon = (c, i) => frac(2 * U(c) + i / SALMON);      // each fish's place along the river, twice a run
export const canoe = c => (1 - Math.cos(TAU * U(c))) / 2;

// ---------- 3.5 today: three nations' capitals ----------
export const TRIBES = 575;
export const NAVAJO_MI2 = 27000;
export const CAPS = [
  ["나바호 네이션", "애리조나주 윈도록", -109.05, 35.68],
  ["체로키 네이션", "오클라호마주 탈레콰", -94.97, 35.91],
  ["오글라라 수 부족", "사우스다코타주 파인리지", -102.56, 43.03],
];
export const capAt = c => Math.floor(U(c) * CAPS.length);
