// Cultural patterns and processes (AP Human Geography, Unit 3): every date, number, name and list the pages, plates,
// readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s).
// Places are [lon, lat]. Sources are noted list by list; where the figure is an illustration, not data, it says
// "hypothetical".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[year, value], …] read at any year, straight between its points and held at its ends
export const at = (S, y) => {
  if (y <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (y - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, y) => S.find(r => r[0] === y)[1];
export const RUN = 30;
export const runU = c => frac(c / RUN);
export const yearOf = (c, from, to) => from + (to - from) * arc(runU(c));
// a year as the pages write it: 500 BCE, 30 CE, 1453
export const yr = y => { const r = Math.round(y); return r <= 0 ? `${1 - r} BCE` : r < 1000 ? `${r} CE` : `${r}`; };
const count = (L, y) => L.filter(r => r.b <= y).length;

// ---------- cover: the hearths of the major religions and the paths of the universalizing ones ----------
// Dates are the standard textbook ones (Britannica; Rubenstein, The Cultural Landscape): many are approximate, and
// the pages say "about". y ≤ 0 is BCE (year 0 = 1 BCE). Hearths: the place and the founding moment.
export const HEARTHS = [
  { key: 'buddhism', rel: "Phật giáo", kind: 'universalizing', at: [85.0, 24.7], place: "Bodh Gaya, Ấn Độ", y: -499, when: "khoảng 500 TCN", who: "Siddhartha Gautama, Đức Phật" },
  { key: 'christianity', rel: "Kitô giáo", kind: 'universalizing', at: [35.3, 32.2], place: "Jerusalem và Galilee", y: 30, when: "khoảng 30 SCN", who: "Chúa Jesus và các tông đồ" },
  { key: 'islam', rel: "Hồi giáo", kind: 'universalizing', at: [39.8, 21.4], place: "Mecca", y: 610, when: "610 SCN", who: "Nhà tiên tri Muhammad" },
  { key: 'sikhism', rel: "Đạo Sikh", kind: 'universalizing', at: [74.9, 31.6], place: "Punjab", y: 1499, when: "khoảng 1500", who: "Guru Nanak" },
  { key: 'hinduism', rel: "Ấn Độ giáo", kind: 'ethnic', at: [77.0, 29.0], place: "các thung lũng sông Ấn và sông Hằng", y: -1499, when: "vào khoảng 1500 TCN (với cội rễ còn xa xưa hơn)", who: "không có một người sáng lập duy nhất" },
  { key: 'judaism', rel: "Do Thái giáo", kind: 'ethnic', at: [35.2, 31.8], place: "Levant (Jerusalem)", y: -999, when: "vào khoảng 1000 TCN", who: "Abraham, theo truyền thống của chính tôn giáo này" },
];
export const hearth = k => HEARTHS.find(h => h.key === k);
// the paths: a = the spread sets out, b = it arrives (the arrival is the dated event)
export const SPREAD = [
  { rel: 'buddhism', to: 'Sri Lanka', a: -270, b: -249, pts: [[85.0, 24.7], [80.5, 15], [80.6, 7.3]], how: "Mahinda, do hoàng đế Ashoka phái đi" },
  { rel: 'buddhism', to: 'China', a: -60, b: 68, pts: [[85.0, 24.7], [73, 34], [67, 38], [76, 39.5], [95, 40.2], [108.9, 34.3], [112.4, 34.6]], how: "các nhà sư và thương nhân trên Con đường Tơ lụa (chùa Bạch Mã, Lạc Dương)" },
  { rel: 'buddhism', to: "Triều Tiên", a: 330, b: 372, pts: [[112.4, 34.6], [119, 38.5], [125.7, 39.0]], how: "từ Trung Quốc, đến triều đình Goguryeo" },
  { rel: 'buddhism', to: 'Japan', a: 500, b: 538, pts: [[125.7, 39.0], [128.6, 35.5], [135.8, 34.7]], how: "từ vương quốc Baekje của Triều Tiên" },
  { rel: 'buddhism', to: "Tây Tạng", a: 600, b: 641, pts: [[85.0, 24.7], [88.5, 27.5], [91.1, 29.65]], how: "dưới thời vua Songtsen Gampo" },
  { rel: 'buddhism', to: "Miến Điện", a: 1010, b: 1056, pts: [[80.6, 7.3], [90, 14], [94.9, 21.2]], how: "Phật giáo Nam tông (Theravada), đến Pagan dưới thời vua Anawrahta" },
  { rel: 'christianity', to: "Roma", a: 35, b: 60, pts: [[35.3, 32.2], [33, 37.5], [24, 38.5], [12.5, 41.9]], how: "các tông đồ, các chuyến đi của Phaolô" },
  { rel: 'christianity', to: 'Armenia', a: 250, b: 301, pts: [[35.3, 32.2], [39, 37], [44.5, 40.2]], how: "vương quốc đầu tiên chấp nhận nó" },
  { rel: 'christianity', to: "Aksum", a: 300, b: 340, pts: [[35.3, 32.2], [32.6, 26], [36, 18], [38.7, 14.1]], how: "Vua Ezana của Aksum, Ethiopia" },
  { rel: 'christianity', to: 'Ireland', a: 400, b: 432, pts: [[12.5, 41.9], [3, 46.5], [-4, 50], [-7.5, 53.3]], how: "sứ mệnh của Patrick" },
  { rel: 'christianity', to: 'Kyiv', a: 960, b: 988, pts: [[28.97, 41.0], [30, 46], [30.5, 50.45]], how: "Vladimir của Kyiv, từ Constantinople" },
  { rel: 'christianity', to: 'Mexico', a: 1492, b: 1521, pts: [[-6.0, 37.4], [-20, 30], [-50, 22], [-80, 21], [-96.1, 19.2], [-99.1, 19.4]], how: "cuộc chinh phục và các đoàn truyền giáo của Tây Ban Nha (di dời và chủ nghĩa thực dân)" },
  { rel: 'christianity', to: 'Brazil', a: 1500, b: 1549, pts: [[-9.1, 38.7], [-22, 15], [-32, -5], [-38.5, -12.97]], how: "thực dân và các tu sĩ Dòng Tên người Bồ Đào Nha" },
  { rel: 'islam', to: "Damascus", a: 630, b: 636, pts: [[39.8, 21.4], [38, 28], [36.3, 33.5]], how: "quân đội của các vị caliph đầu tiên" },
  { rel: 'islam', to: "Ba Tư", a: 636, b: 651, pts: [[39.8, 21.4], [44.4, 31], [51.4, 34], [59.6, 36.3]], how: "cuộc chinh phục của người Ả Rập đối với Đế quốc Sasan" },
  { rel: 'islam', to: 'Spain', a: 639, b: 711, pts: [[39.8, 21.4], [33, 27], [31.2, 30.0], [20, 31], [10.1, 35.7], [-1, 35.3], [-5.6, 36.0], [-4.8, 37.9]], how: "qua Bắc Phi, vào bán đảo Iberia năm 711" },
  { rel: 'islam', to: "Delhi", a: 711, b: 1206, pts: [[59.6, 36.3], [66, 30], [68.4, 25.4], [73, 28], [77.2, 28.6]], how: "Sindh năm 711, Vương quốc Hồi giáo Delhi năm 1206" },
  { rel: 'islam', to: "Tây Phi", a: 1000, b: 1076, pts: [[-5.0, 34.0], [-6, 27], [-3.0, 16.8]], how: "thương nhân vượt sa mạc Sahara; triều đại Almoravid" },
  { rel: 'islam', to: "Đông Phi", a: 900, b: 1100, pts: [[45.0, 12.8], [50, 8], [45.3, 2.0], [39.3, -6.2]], how: "thương nhân Ả Rập và Ba Tư trên bờ biển Swahili" },
  { rel: 'islam', to: "Sumatra", a: 1200, b: 1297, pts: [[45.0, 12.8], [60, 14], [75, 9], [86, 6], [95.3, 5.5]], how: "thương nhân Hồi giáo; sultan của Samudera Pasai (mất năm 1297)" },
  { rel: 'sikhism', to: "Anh", a: 1950, b: 1975, pts: [[74.9, 31.6], [60, 38], [35, 43], [10, 48], [-0.1, 51.5]], how: "người di cư sau năm 1947 (di dời)" },
];
export const COVER = { from: -600, to: 2000 };
export const coverYear = c => yearOf(c, COVER.from, COVER.to);
export const spreadNow = y => { let k = null; for (const r of SPREAD) if (r.b <= y && (!k || r.b >= k.b)) k = r; return k; };
export const spreadCount = y => count(SPREAD, y);

// ---------- 3.1 folk and popular culture: Kniffen's three US folk-housing hearths, then one tract house ----------
// Fred Kniffen, "Folk Housing: Key to Diffusion", Annals of the AAG (1965). The villages, their houses and the order
// the tract house replaces them are hypothetical: an illustration of placelessness, not a survey.
export const FOLK = {
  villages: [
    { key: 'ne', name: "New England", house: "nhà một tầng rưỡi có ống khói ở giữa (kiểu Cape Cod và saltbox)" },
    { key: 'ma', name: "Trung Đại Tây Dương", house: "I-house: hai tầng, sâu một phòng, đầu hồi quay sang hai bên" },
    { key: 'lc', name: "Hạ Chesapeake", house: "một tầng, mái dốc, mỗi đầu hồi có một ống khói" },
  ],
  per: 5,
  // each village loses its first three houses to the same mass-built design, in turn (fraction of the run)
  swap: [[0.30, 0.37, 0.44], [0.34, 0.41, 0.48], [0.38, 0.45, 0.52]],
  back: [0.88, 0.97],
};
export const folkSwap = (c, v, k) => { const u = runU(c), t = FOLK.swap[v][k]; return k < FOLK.swap[v].length ? smooth(t, t + 0.05, u) * (1 - smooth(...FOLK.back, u)) : 0; };
export const folkCounts = c => { let pop = 0; for (let v = 0; v < 3; v++) for (let k = 0; k < 3; k++) pop += folkSwap(c, v, k) > 0.5 ? 1 : 0; return { pop, folk: 3 * FOLK.per - pop, all: 3 * FOLK.per }; };

// ---------- 3.2 sequent occupance: the Hagia Sophia, Istanbul ----------
// Britannica; UNESCO (Historic Areas of Istanbul). Built 532–537 for Justinian; a Latin cathedral under the crusaders,
// 1204–1261; a mosque from the Ottoman conquest, 29 May 1453, with four minarets added from Mehmed II to Selim II
// (the last two by Sinan; the figure's minaret years are approximate, one per reign); a museum by the decree of 24 November 1934; a mosque again from July 2020.
export const HS = { built: 537, latin: [1204, 1261], mosque: 1453, minarets: [1470, 1500, 1572, 1574], museum: 1934, again: 2020 };
export const HS_USE = [
  { from: HS.built, use: "một nhà thờ", who: "Đế quốc Byzantine (Chính thống giáo Đông phương; Công giáo La Mã 1204–1261)", pal: 'blue' },
  { from: HS.mosque, use: "một nhà thờ Hồi giáo", who: "Đế quốc Ottoman", pal: 'red' },
  { from: HS.museum, use: "một bảo tàng", who: "Cộng hòa Thổ Nhĩ Kỳ thế tục", pal: 'dark' },
  { from: HS.again, use: "lại là nhà thờ Hồi giáo", who: "nhà nước Thổ Nhĩ Kỳ, bằng phán quyết của tòa án và sắc lệnh", pal: 'red' },
];
export const LAND = { from: 520, to: 2024 };
export const landYear = c => yearOf(c, LAND.from, LAND.to);
export const hsUse = y => { let k = null; for (const r of HS_USE) if (r.from <= y) k = r; return k; };

// ---------- 3.3 regional patterns: each country's majority religion, and the world's shares ----------
// Majorities (over half of the people): Pew Research Center, The Global Religious Landscape (2012), estimates for 2010.
// Names as on the map (world/geo.js). Countries in no list had no majority religion (China, Japan and the Koreas, mostly
// unaffiliated or folk religion; Nigeria, Côte d'Ivoire and Togo, split; Estonia, mostly unaffiliated).
export const MAJ = {
  christian: ['Canada', 'Greenland', 'Norway', 'Russia', 'USA', 'Finland', 'Sweden', 'Iceland', 'United Kingdom', 'Denmark', 'Latvia', 'Lithuania', 'Belarus',
    'Ireland', 'Netherlands', 'Germany', 'Poland', 'Belgium', 'Ukraine', 'France', 'Austria', 'Slovakia', 'Switzerland', 'Italy', 'Hungary', 'Romania', 'Croatia',
    'Bosnia and Herz.', 'Serbia', 'Spain', 'Montenegro', 'Bulgaria', 'Georgia', 'Portugal', 'Greece', 'Armenia', 'Mexico', 'Cuba', 'Guatemala', 'Honduras',
    'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Venezuela', 'Colombia', 'Guyana', 'Suriname', 'Brazil', 'Ecuador', 'Peru', 'Bolivia', 'Paraguay',
    'Chile', 'Argentina', 'Uruguay', 'Philippines', 'Ghana', 'Benin', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Liberia', 'Kenya', 'Congo', 'Dem. Rep. Congo',
    'Uganda', 'Gabon', 'Burundi', 'Tanzania', 'Papua New Guinea', 'Angola', 'Solomon Is.', 'Zambia', 'Mozambique', 'Australia', 'Malawi', 'Madagascar', 'Namibia',
    'Zimbabwe', 'Botswana', 'New Caledonia', 'South Africa', 'eSwatini', 'Lesotho', 'New Zealand', 'Ethiopia', 'Eritrea'],
  muslim: ['Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 'Albania', 'Turkey', 'Azerbaijan', 'Turkmenistan', 'Iran', 'Tajikistan', 'Algeria', 'Tunisia', 'Syria', 'Iraq',
    'Afghanistan', 'Pakistan', 'Morocco', 'Libya', 'Jordan', 'Egypt', 'Saudi Arabia', 'W. Sahara', 'Mauritania', 'Qatar', 'Bangladesh', 'Mali', 'United Arab Emirates',
    'Niger', 'Chad', 'Sudan', 'Oman', 'Yemen', 'Senegal', 'Gambia', 'Burkina Faso', 'Guinea', 'Djibouti', 'Sierra Leone', 'Somaliland', 'Somalia', 'Indonesia', 'Malaysia'],
  hindu: ['India', 'Nepal'],
  buddhist: ['Myanmar', 'Thailand', 'Cambodia', 'Laos', 'Sri Lanka', 'Mongolia'],
};
// the world's people by religion in 2020, %: Pew Research Center, How the Global Religious Landscape Changed From 2010
// to 2020 (June 2025). Billions as Pew rounds them.
export const SHARES = [
  { key: 'christian', name: "Người theo Kitô giáo", pct: 28.8, bn: 2.3 },
  { key: 'muslim', name: "Người theo Hồi giáo", pct: 25.6, bn: 2.0 },
  { key: 'none', name: "Không theo tôn giáo nào", pct: 24.2, bn: 1.9 },
  { key: 'hindu', name: "Người theo Ấn Độ giáo", pct: 14.9, bn: 1.2 },
  { key: 'buddhist', name: "Người theo Phật giáo", pct: 4.1, bn: 0.3 },
  { key: 'other', name: "Khác", pct: 2.2, bn: 0.2 },
  { key: 'jewish', name: "Người theo Do Thái giáo", pct: 0.2, bn: 0.015 },
];
export const share = k => SHARES.find(s => s.key === k);
// each layer rises in its turn over the run (fraction of the run), and the bars with it
export const PAT = { christian: [0.06, 0.18], muslim: [0.2, 0.32], dharmic: [0.34, 0.46], none: [0.48, 0.6], back: [0.9, 0.98] };
export const patU = (c, k) => { const u = runU(c); return smooth(...PAT[k], u) * (1 - smooth(...PAT.back, u)); };
// Quebec's sovereignty referendum, 30 October 1995 (Élections Québec): the "no" side won by a hair
export const QUEBEC = { y: 1995, yes: 49.42, no: 50.58, first: 1980, first_yes: 40.44 };

// ---------- 3.4 the types of diffusion, on one hypothetical set of towns ----------
// 19 towns placed by a seeded generator on a 6 × 6 field; sizes follow the rank-size rule (the r-th largest has 1/r
// the people of the largest). Every panel uses the same towns; only the order in which they adopt the trait changes.
// Walmart's first store (Walmart, corporate history); Sequoyah's Cherokee syllabary (Britannica)
export const WALMART = { y: 1962, where: "Rogers, Arkansas" }, SEQUOYAH = 1821;
export const TOWN_N = 19, FIELD = 6;
export const TOWNS = (() => {
  let seed = 20261111; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const out = [];
  while (out.length < TOWN_N) {
    const x = (rand() - 0.5) * FIELD, z = (rand() - 0.5) * FIELD;
    if (out.every(t => Math.hypot(t.x - x, t.z - z) > 1.05)) out.push({ x, z });
  }
  return out.map((t, i) => ({ ...t, rank: i + 1, size: 1 / (i + 1) }));   // rank 1 is the largest; generated in a random place
})();
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const nearest = (p, list) => list.reduce((b, t) => (dist(t, p) < dist(b, p) ? t : b));
const centre = nearest({ x: 0, z: 0 }, TOWNS), corner = nearest({ x: -3, z: 3 }, TOWNS), far = nearest({ x: 3, z: -3 }, TOWNS);
const smallest = TOWNS[TOWN_N - 1];
const norm = list => { const m = Math.max(...list); return list.map(v => v / m); };
// each panel: its hearth and t ∈ [0, 1] for every town, the order of adoption (∞: never adopts)
const byDist = h => norm(TOWNS.map(t => dist(t, h)));
const rankN = TOWNS.map(t => (t.rank - 1) / (TOWN_N - 1));
const DESTS = [far, ...TOWNS.filter(t => t !== far).sort((a, b) => dist(a, far) - dist(b, far)).slice(0, 2)];
export const DIFF = [
  { key: 'contagious', name: "Lan truyền", kind: 'expansion', hearth: centre, t: byDist(centre), rule: "gần nhất trước, như một bệnh dịch hay một tin đồn", ex: "COVID-19; một video lan truyền được chia sẻ từ bạn sang bạn" },
  { key: 'hierarchical', name: "Theo thứ bậc", kind: 'expansion', hearth: TOWNS[0], t: rankN.map((r, i) => 0.75 * r + 0.25 * byDist(TOWNS[0])[i]), rule: "nơi lớn nhất trước, rồi xuống dần theo hệ thống đô thị", ex: "thời trang và công nghệ mới: các thành phố lớn trước" },
  { key: 'reverse', name: "Theo thứ bậc ngược", kind: 'expansion', hearth: smallest, t: rankN.map((r, i) => 0.75 * (1 - r) + 0.25 * byDist(smallest)[i]), rule: "nơi nhỏ trước, rồi lên đến nơi lớn", ex: `Walmart, từ ${WALMART.where} (${WALMART.y})` },
  { key: 'stimulus', name: "Kích thích", kind: 'expansion', hearth: centre, t: byDist(centre), changed: true, rule: "ý tưởng lan ra, nhưng mỗi nơi lại thay đổi nó", ex: `chữ viết âm tiết Cherokee của Sequoyah (${SEQUOYAH}); thực đơn McDonald’s không có thịt bò ở Ấn Độ` },
  { key: 'relocation', name: "Di dời", kind: 'relocation', hearth: corner, t: TOWNS.map(t => t === corner ? 0 : DESTS.includes(t) ? 0.62 + 0.12 * DESTS.indexOf(t) : Infinity), rule: "con người mang nó đến một nơi mới, bỏ qua những nơi ở giữa", ex: "người tị nạn Hmong đến Minnesota; người Công giáo Ireland đến Boston" },
];
export const diff = k => DIFF.find(d => d.key === k);
export const DIFF_T = { start: 0.06, span: 0.62, grow: 0.05, back: [0.9, 0.98], walk: [0.12, 0.5] };
export const adoptU = (c, d, i) => { const t = d.t[i]; if (!Number.isFinite(t)) return 0; const u = runU(c), a = DIFF_T.start + DIFF_T.span * t;
  return smooth(a, a + DIFF_T.grow, u) * (1 - smooth(...DIFF_T.back, u)); };
export const adopted = (c, d) => TOWNS.filter((_, i) => adoptU(c, d, i) > 0.5).length;
export const walkU = c => smooth(...DIFF_T.walk, runU(c));
export const RELOC = { from: corner, to: far, never: TOWN_N - 1 - DESTS.length };

// ---------- 3.5 historical diffusion: colonial languages that stayed official ----------
// The European language each country uses as an official (or, for French in Mali, Burkina Faso and Niger since
// 2023–2025, a working) language, by the countries on the map; where two of the three are official (Canada, Cameroon),
// the one more people speak.
// CIA World Factbook (2024); Organisation internationale de la Francophonie. Rwanda (French and English) is too small to
// show. Colonial routes are the empires' main sea lanes, not exact voyages.
export const COLONIAL = {
  english: ['USA', 'Canada', 'United Kingdom', 'Ireland', 'Australia', 'New Zealand', 'India', 'Pakistan', 'Nigeria', 'Ghana', 'Kenya', 'Uganda', 'Tanzania',
    'South Africa', 'Zimbabwe', 'Zambia', 'Botswana', 'Malawi', 'Sierra Leone', 'Liberia', 'Gambia', 'Namibia', 'S. Sudan', 'Philippines', 'Guyana',
    'Papua New Guinea', 'Solomon Is.', 'Lesotho', 'eSwatini'],
  iberian: ['Spain', 'Portugal', 'Mexico', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Cuba', 'Colombia', 'Venezuela', 'Ecuador',
    'Peru', 'Bolivia', 'Chile', 'Argentina', 'Uruguay', 'Paraguay', 'Brazil', 'Angola', 'Mozambique'],
  french: ['France', 'Belgium', 'Switzerland', 'Senegal', 'Mali', 'Niger', 'Burkina Faso', 'Guinea', "Côte d'Ivoire", 'Togo', 'Benin', 'Chad', 'Cameroon',
    'Central African Rep.', 'Gabon', 'Congo', 'Dem. Rep. Congo', 'Madagascar', 'Burundi', 'Djibouti', 'New Caledonia'],
};
export const PORTS = { london: [-0.1, 51.5], seville: [-6.0, 37.4], lisbon: [-9.1, 38.7], paris: [2.35, 48.86] };
export const LANES = [
  { lang: 'english', to: "New England", pts: [PORTS.london, [-6, 50], [-30, 47], [-55, 43], [-71, 42.3]] },
  { lang: 'english', to: 'India', pts: [PORTS.london, [-12, 40], [-20, 10], [-5, -20], [18.4, -36], [45, -25], [62, 5], [72.8, 19.0]] },
  { lang: 'english', to: 'Australia', pts: [[18.4, -36], [60, -40], [110, -38], [151.2, -33.9]] },
  { lang: 'english', to: "Tây Phi", pts: [[-12, 40], [-20, 15], [-10, 4], [3.4, 6.4]] },
  { lang: 'english', to: "Đông Phi", pts: [[45, -25], [42, -10], [39.7, -4.0]] },
  { lang: 'iberian', to: "Tân Tây Ban Nha", pts: [PORTS.seville, [-20, 30], [-50, 21], [-80, 21], [-96.1, 19.2]] },
  { lang: 'iberian', to: 'Peru', pts: [[-50, 21], [-70, 12], [-79.5, 9.0], [-81, 0], [-77.0, -12.0]] },
  { lang: 'iberian', to: 'Brazil', pts: [PORTS.lisbon, [-20, 15], [-32, -5], [-38.5, -12.97]] },
  { lang: 'iberian', to: 'Angola', pts: [[-20, 15], [-5, -2], [13.2, -8.8]] },
  { lang: 'french', to: "Tân Pháp", pts: [PORTS.paris, [-5, 47.5], [-30, 48], [-55, 48], [-71.2, 46.8]] },
  { lang: 'french', to: 'Senegal', pts: [[-5, 47.5], [-14, 30], [-17.4, 14.7]] },
  { lang: 'french', to: 'Congo', pts: [[-17.4, 14.7], [-10, 2], [8, -3], [15.3, -4.3]] },
];
export const LANG_NAME = { english: "English", iberian: "tiếng Tây Ban Nha hoặc Bồ Đào Nha", french: "Pháp" };
export const HIST = { lanes: [0.05, 0.4], ships: [0.05, 0.45], tiles: [0.32, 0.6], back: [0.9, 0.98] };
export const histU = (c, k) => { const u = runU(c); return smooth(...HIST[k], u) * (1 - smooth(...HIST.back, u)); };
// a lane's own share of the sailing phase (the lanes set out one after another)
export const laneU = (c, i) => { const u = runU(c), a = HIST.lanes[0] + 0.02 * i; return smooth(a, a + 0.22, u) * (1 - smooth(...HIST.back, u)); };
// lingua francas and creoles the page names (Britannica; Ethnologue)
export const CREOLES = [
  { name: "tiếng Creole Haiti", base: "Pháp", where: 'Haiti' },
  { name: "Tok Pisin", base: "English", where: 'Papua New Guinea' },
  { name: "Papiamento", base: "tiếng Bồ Đào Nha và Tây Ban Nha", where: "Aruba, Curaçao và Bonaire" },
];

// ---------- 3.6 contemporary diffusion: time-space compression ----------
// The "shrinking map": David Harvey, The Condition of Postmodernity (1989), after McHale (1969): the best average
// speeds of travel. Each globe's radius is in proportion to the time a trip takes (1 / speed), the first one 3.2.
export const ERAS = [
  { key: 'sail', era: '1500–1840', how: "xe ngựa và thuyền buồm", mph: 10, text: "10 mph" },
  { key: 'steam', era: '1850–1930', how: "đầu máy hơi nước (65 mph) và tàu hơi nước (36 mph)", mph: 65, text: "65 mph" },
  { key: 'prop', era: '1950s', how: "máy bay cánh quạt", mph: 350, text: "300–400 mph" },
  { key: 'jetage', era: '1960s', how: "máy bay phản lực chở khách", mph: 600, text: "500–700 mph" },
].map(e => ({ ...e, r: 3.2 * 10 / e.mph }));
export const NOWT = { from: 2005, to: 2024, eras: [0.06, 0.24, 0.42, 0.6] };
export const nowYear = c => yearOf(c, NOWT.from, NOWT.to);
export const eraU = (c, k) => { const u = runU(c), a = NOWT.eras[k]; return smooth(a, a + 0.08, u) * (1 - smooth(0.9, 0.98, u)); };
export const eraNow = c => { let k = -1; ERAS.forEach((_, i) => { if (eraU(c, i) > 0.5) k = i; }); return k; };
// share of the world's people using the internet, %: ITU, via the World Bank (IT.NET.USER.ZS) (as in world/globalization)
export const INTERNET = [[2005, 15.6], [2010, 28.4], [2015, 39.9], [2020, 60.1], [2024, 71.2]];
// share of the world's people living in urban areas, %: UN, World Urbanization Prospects 2018
export const URBAN = { 1950: 30, 2018: 55, 2050: 68 };

// ---------- 3.7 language families: Indo-European's spread, and the other great families ----------
// Each country by the family of the language most of its people speak first (Ethnologue; Britannica). India splits:
// Indo-Aryan languages north of about 18° N, Dravidian south of it. The hearth is the Pontic-Caspian steppe of the
// Kurgan hypothesis (Gimbutas), about 4000–3000 BCE; the Anatolian hypothesis (Renfrew) puts it in Anatolia, earlier.
// Phase 1 is the ancient spread across Eurasia; phase 2 the spread with colonization after 1492 (and across Siberia).
export const IE_HEARTH = [45, 47], IE_ALT = [33, 39];
export const IE = {
  eurasia: ['Norway', 'Sweden', 'Iceland', 'United Kingdom', 'Denmark', 'Latvia', 'Lithuania', 'Belarus', 'Ireland', 'Netherlands', 'Germany', 'Poland', 'Belgium',
    'Ukraine', 'France', 'Austria', 'Slovakia', 'Switzerland', 'Italy', 'Romania', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Spain', 'Montenegro', 'Bulgaria',
    'Portugal', 'Albania', 'Greece', 'Armenia', 'Russia', 'Iran', 'Tajikistan', 'Afghanistan', 'Pakistan', 'India', 'Nepal', 'Bangladesh', 'Sri Lanka'],
  colonial: ['USA', 'Canada', 'Mexico', 'Cuba', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Venezuela', 'Colombia', 'Guyana',
    'Suriname', 'Brazil', 'Ecuador', 'Peru', 'Bolivia', 'Chile', 'Argentina', 'Uruguay', 'Australia', 'New Zealand'],
};
export const SINO = ['China', 'Taiwan', 'Myanmar'];
export const AFRO = ['Algeria', 'Tunisia', 'Morocco', 'Libya', 'Egypt', 'Syria', 'Iraq', 'Jordan', 'Saudi Arabia', 'Qatar', 'United Arab Emirates', 'Oman', 'Yemen',
  'Sudan', 'Mauritania', 'W. Sahara', 'Ethiopia', 'Eritrea', 'Somalia', 'Somaliland', 'Djibouti'];
export const DRAVID_LAT = 18, SIBERIA_LON = 60;
// the family's tree: branches and a few languages each
export const IE_TREE = [
  { branch: "Giéc-man", langs: "tiếng Anh, Đức, Hà Lan, Thụy Điển" },
  { branch: "Rô-man", langs: "tiếng Tây Ban Nha, Bồ Đào Nha, Pháp, Ý" },
  { branch: 'Balto-Slavic', langs: "tiếng Nga, Ba Lan, Ukraine, Litva" },
  { branch: 'Indo-Iranian', langs: "tiếng Hindi-Urdu, Bengal, Punjab, Ba Tư" },
  { branch: "Khác", langs: "tiếng Ireland (Celt), Hy Lạp, Armenia, Albania" },
];
// the ten languages with the most speakers, first and second language, millions: Ethnologue (2023)
export const TOP = [
  { lang: "English", fam: 'Indo-European', m: 1456 }, { id: 'cmn', lang: "tiếng Quan Thoại", fam: 'Sino-Tibetan', m: 1138 }, { lang: "tiếng Hindi", fam: 'Indo-European', m: 610 },
  { lang: "tiếng Tây Ban Nha", fam: 'Indo-European', m: 559 }, { lang: "Pháp", fam: 'Indo-European', m: 310 }, { id: 'arb', lang: "Tiếng Ả Rập chuẩn", fam: 'Afro-Asiatic', m: 274 },
  { lang: "tiếng Bengal", fam: 'Indo-European', m: 273 }, { lang: "tiếng Bồ Đào Nha", fam: 'Indo-European', m: 264 }, { lang: "Nga", fam: 'Indo-European', m: 255 },
  { lang: "tiếng Urdu", fam: 'Indo-European', m: 232 },
];
export const LANGT = { tree: [0.05, 0.3], eurasia: [0.08, 0.45], colonial: [0.52, 0.72], back: [0.9, 0.98] };
export const langU = (c, k) => { const u = runU(c); return smooth(...LANGT[k], u) * (1 - smooth(...LANGT.back, u)); };
// the phase the scene is in, for the board and readout
export const langPhase = c => { const u = runU(c); return u < LANGT.eurasia[0] ? 0 : u < LANGT.colonial[0] ? 1 : u < LANGT.back[0] ? 2 : 0; };

// ---------- 3.8 effects of diffusion: one minority meets a majority, four outcomes ----------
// Hypothetical: four traits of a minority culture (blue) beside the majority's (red). Each station plays one outcome.
export const TRAITS = ['language', 'religion', 'food', 'dress'];
export const OUTCOMES = [
  { key: 'assimilation', name: "Đồng hóa", swap: [0, 1, 2, 3], blend: [], text: "nhóm thiểu số từ bỏ các đặc điểm của mình để theo đặc điểm của nhóm đa số" },
  { key: 'acculturation', name: "Tiếp biến văn hóa", swap: [0, 3], blend: [], text: "tiếp nhận một số đặc điểm của nhóm đa số và giữ lại cốt lõi của mình" },
  { key: 'syncretism', name: "Hỗn dung văn hóa", swap: [], blend: [1, 2], text: "các đặc điểm hòa trộn thành một thứ mới" },
  { key: 'multiculturalism', name: "Đa văn hóa", swap: [], blend: [], text: "cả hai giữ các đặc điểm của mình, song song, trong một khuôn khổ công dân chung" },
];
export const EFF = { start: 0.1, step: 0.12, grow: 0.06, frame: [0.2, 0.4], back: [0.88, 0.97] };
// trait j of station o: 0 = its own, 1 = changed (swapped or blended)
export const effU = (c, o, j) => { const O = OUTCOMES[o], k = [...O.swap, ...O.blend].indexOf(j); if (k < 0) return 0;
  const u = runU(c), a = EFF.start + EFF.step * k; return smooth(a, a + EFF.grow, u) * (1 - smooth(...EFF.back, u)); };
export const frameU = c => { const u = runU(c); return smooth(...EFF.frame, u) * (1 - smooth(...EFF.back, u)); };
export const effCount = (c, o) => TRAITS.filter((_, j) => effU(c, o, j) > 0.5).length;
// Canada's multiculturalism: the policy of 8 October 1971 and the Canadian Multiculturalism Act of 1988
export const CANADA = { policy: 1971, act: 1988 };
