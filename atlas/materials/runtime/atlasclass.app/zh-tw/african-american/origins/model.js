// Origins of the African Diaspora, ~900 BCE–16th century: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s). The CED
// (AP African American Studies, effective Fall 2024, topics 1.1–1.11) sets the content; dates are Britannica's and
// UNESCO's unless noted. Regions drawn on the maps are schematic (the pages and plates say so).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const yearText = y => y < 0 ? `${Math.round(-y)} BCE` : `${Math.round(y)}${y < 1000 ? ' CE' : ''}`;
export const RUN = 30;   // every scene's loop, s

// ---------- 1.1 the discipline (CED 1.1; SF State: the strike ran Nov 1968 – Mar 1969) ----------
export const FIELD = { strike: 1968, sfsu: 1968, campus: [1965, 1972], colleges: 1000, ncbs: 1975, hunter: 1972 };

// ---------- 1.2 the landscape: the CED's five climate zones (EK 1.2.A.1), and the five rivers (EK 1.2.A.2) ----------
// AFRICA: the countries of the continent, so Arabia and southern Europe on the same map stay plain land
export const AFRICA = new Set(["阿爾及利亞", "突尼西亞", 'Morocco', "利比亞", "埃及", "西撒哈拉", "茅利塔尼亞", "馬利", "尼日", "查德", "蘇丹", "厄利垂亞",
  "塞內加爾", "布吉納法索", 'Ethiopia', "甘比亞", 'Nigeria', "喀麥隆", 'Guinea-Bissau', "幾內亞", "吉布地", "貝南", "南蘇丹", "索馬利亞", "迦納",
  "多哥", "索馬利蘭", "象牙海岸", "中非共和國", "獅子山", "賴比瑞亞", 'Kenya', "剛果民主共和國", "烏干達", "剛果", "赤道幾內亞",
  "加彭", "聖多美普林西比", "盧安達", "坦尚尼亞", "蒲隆地", "安哥拉", "尚比亞", "馬拉威", 'Mozambique', 'Madagascar', 'Zimbabwe', 'Namibia',
  'Botswana', 'South Africa', 'eSwatini', "賴索托"]);
const HORN = ["索馬利亞", "索馬利蘭", "吉布地", "厄利垂亞"];
// the Sahel's edges, wavering a little with longitude rather than running dead straight
const N13 = t => 13.5 + 0.9 * Math.sin(t.lon * 0.31), N17 = t => 17.5 + 1.1 * Math.sin(t.lon * 0.23 + 1)
// a schematic of the zones by latitude and place (a climate map, much simplified): the first zone that claims a tile wins
export const ZONES = [
  { key: 'med', name: "地中海", pal: 'dark', lift: 0.05, life: "種植小麥、橄欖與葡萄；地中海的港口",
    where: t => (['Morocco', "阿爾及利亞", "突尼西亞", "利比亞"].includes(t.country) && t.lat >= 32.5) || (t.country === 'Morocco' && t.lat >= 30.5 && t.lon < -6.5) || (t.country === 'South Africa' && t.lon < 21 && t.lat < -32.5) },
  { key: 'forest', name: "熱帶雨林", pal: 'blue', lift: 0.3, life: "可樂果樹與山藥；黃金向北交易",
    where: t => (((t.lon - 19.5) / 11) ** 2 + ((t.lat - 0.3) / 5) ** 2 < 1) || (t.lat > 4 && t.lat < 8.3 && t.lon > -13.5 && t.lon < -1.5) || (t.lat > 4 && t.lat < 7 && t.lon > 3.5 && t.lon < 9.5) || (t.country === 'Madagascar' && t.lon > 48.6) },
  { key: 'desert', name: 'desert', pal: 'paper', lift: 0, life: "遊牧民族為尋找食物與水而遷徙；鹽向南交易",
    where: t => (t.lat >= N17(t) && !HORN.includes(t.country)) || (t.country === 'Namibia' && t.lon < 16.5) },
  { key: 'sahel', name: "半乾旱（薩赫爾）", pal: 'base', lift: 0.08, life: "畜牧；牲畜交易",
    where: t => (t.lat >= N13(t) && t.lat < N17(t)) || HORN.includes(t.country) || (t.country === 'Ethiopia' && t.lon > 42) || (t.country === 'Kenya' && t.lat > 1.5 && t.lon > 36.5)
      || t.country === 'Botswana' || t.country === 'Namibia' || (t.country === 'South Africa' && t.lon < 26 && t.lat > -32.5) },
  { key: 'savanna', name: "莽原草地", pal: 'red', lift: 0.16, life: "穀類作物（小米、高粱）與牛", where: () => true },
];
export const zoneOf = t => AFRICA.has(t.country) ? ZONES.find(z => z.where(t)).key : null;
// every zone stands throughout; each in turn rises higher for a moment (a slot of the run), then settles: the loop closes
const ZSLOT = i => 0.1 + 0.18 * i;
const zPulse = (u, i) => smooth(ZSLOT(i) - 0.07, ZSLOT(i), u) * (1 - smooth(ZSLOT(i) + 0.06, ZSLOT(i) + 0.13, u));
export const zoneU = (c, i) => 0.6 + 0.4 * zPulse(frac(c / RUN), i);
export const zoneNow = c => { const u = frac(c / RUN); let k = -1, best = 0.05; ZONES.forEach((z, i) => { const p = zPulse(u, i); if (p > best) { best = p; k = i; } }); return k < 0 ? null : ZONES[k]; };
// the five rivers of EK 1.2.A.2, [lon, lat] from source to sea (traced from a physical map, simplified)
// lengths: published figures vary by source (Zambezi 2,574–2,700 km, Orange 2,100–2,430 km); source: https://en.wikipedia.org/wiki/List_of_rivers_of_Africa
export const RIVERS = [
  { key: 'nile', name: "尼羅河", km: 6650, pts: [[33.2, 0.4], [32.4, 3.6], [31.6, 9.5], [32.5, 15.6], [34.0, 17.7], [33.3, 19.5], [30.5, 19.2], [31.3, 21.8], [32.9, 24.1], [32.6, 25.7], [31.2, 30.0], [31.0, 31.4]] },
  { key: 'niger', name: "尼日", km: 4180, pts: [[-10.3, 9.1], [-8.0, 12.6], [-6.3, 13.4], [-4.2, 14.5], [-3.0, 16.7], [0.0, 16.3], [2.1, 13.5], [4.6, 10.0], [6.7, 7.8], [6.0, 4.6]] },
  { key: 'congo', name: "剛果", km: 4700, pts: [[26.5, -11.0], [26.0, -6.0], [25.2, 0.5], [22.0, 2.0], [18.3, 0.0], [16.0, -2.5], [15.3, -4.3], [12.3, -6.0]] },
  { key: 'zambezi', name: "尚比西河", km: 2574, pts: [[24.0, -11.5], [23.4, -16.0], [25.9, -17.9], [28.8, -16.5], [33.6, -16.2], [36.3, -18.8]] },
  { key: 'orange', name: "奧蘭治河", km: 2200, pts: [[29.0, -29.4], [24.7, -29.6], [21.0, -28.6], [16.5, -28.6]] },
];
export const CONTINENT = { mkm2: 30.37, rank: 'second-largest', seas: ["紅海", "地中海", "大西洋", "印度洋"] };

// ---------- 1.3 the Bantu expansion, 1500 BCE – 500 CE (CED EK 1.3.A.2) ----------
// three waves, each spreading from its seed between d0 and d1 (schematic; the dates follow the common textbook account:
// out of the Nigeria–Cameroon borderland, down the Atlantic side through the forest; round its north and east to the Great
// Lakes; then south to southern Africa). Lands of other language families (the Horn, the Khoisan southwest) stay out.
export const BANTU = { home: [10.5, 6.2], y0: -1500, y1: 500, languages: 'hundreds', africaLangs: "約 2,000" };
const notBantu = t => !AFRICA.has(t.country) || t.lat > 6.5 - 0.12 * Math.max(t.lon - 10, 0) || HORN.includes(t.country) || t.country === 'Ethiopia' || t.country === 'Madagascar'
  || (t.country === 'Kenya' && t.lat > 0.5 && t.lon > 37) || (t.country === 'Namibia' && t.lon < 19) || (t.country === 'Botswana' && t.lon < 24.5)
  || (t.country === 'South Africa' && (t.lon < 25 || t.lat < -33.5)) || (t.lat > 4.5 && t.lon < 8.5);
export const WAVES = [
  { key: 'west', name: "向西，穿過雨林", d0: -1500, d1: -500, seed: [10.5, 6.2], where: t => t.lon < 26 && t.lat > -12 },
  { key: 'east', name: "向東到大湖區", d0: -1000, d1: 0, seed: [29.5, -1.5], where: t => t.lon >= 26 && t.lat > -12 },
  { key: 'south', name: "向南到南部非洲", d0: -300, d1: 500, seed: [28.5, -11], where: t => t.lat <= -12 },
].map(w => ({ ...w, where: (f => t => !notBantu(t) && f(t))(w.where) }));
// the streams as arrows (paths the waves took, simplified)
export const STREAMS = [
  { key: 'w', name: "西線", d0: -1500, d1: -400, pts: [[10.5, 6.2], [11.2, 1.5], [13.0, -3.5], [14.2, -8.5], [15.5, -13.0]] },
  { key: 'e', name: "東線", d0: -1300, d1: 400, pts: [[10.5, 6.2], [17.0, 4.6], [24.0, 3.4], [29.5, -0.5], [33.0, -4.5], [34.0, -10.0], [31.5, -17.0], [30.5, -25.0]] },
];
export const bantuYear = c => BANTU.y0 + (BANTU.y1 - BANTU.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const BANTU_TECH = ["鐵製工具（鋤頭、斧頭）", 'bananas', 'yams', "穀類（小米、高粱）"];
export const BANTU_TODAY = ["斯瓦希里語", "剛果語", "科薩語", "祖魯語"];

// ---------- 1.4 ancient societies: the Nile valley, Aksum and Nok on one strip ----------
export const ANC = { from: -3200, to: 1000 };
export const ancYear = c => ANC.from + (ANC.to - ANC.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
// spans (c.): soc 'egypt' dark, 'nubia' red, 'aksum' blue, 'nok' ink. Nok: the CED's image range; ironworking from c. 500 BCE
export const SPANS = [
  { a: -3100, b: -30, name: "王朝時期的埃及", soc: 'egypt' },
  { a: -2500, b: -1500, name: "克爾馬（努比亞）", soc: 'nubia' },
  { a: -747, b: -656, name: "庫施法老（第 25 王朝）", soc: 'nubia' },
  { a: -300, b: 350, name: "麥羅埃", soc: 'nubia' },
  { a: -900, b: 200, name: "諾克", soc: 'nok' },
  { a: -100, b: 940, name: "阿克蘇姆", soc: 'aksum' },
];
export const ANC_EVENTS = [
  { y: -3000, soc: 'nubia', short: "埃及與努比亞", text: "埃及與努比亞沿尼羅河興起（約公元前 3000 年）" },
  { y: -747, soc: 'nubia', short: "皮耶", text: "庫施（努比亞）征服埃及：第 25 王朝的「黑人法老」（約公元前 750 年）" },
  { y: -656, soc: 'nubia', short: "回到庫施", text: "約一個世紀後，庫施諸王撤出埃及" },
  { y: -500, soc: 'nok', short: "諾克的鐵", text: "諾克，位於今日的奈及利亞：冶鐵與陶土雕塑（約公元前 500 年起）" },
  { y: -300, soc: 'nubia', short: "麥羅埃", text: "麥羅埃成為庫施的首都；它發展出自己的文字" },
  { y: -100, soc: 'aksum', short: "阿克蘇姆", text: "阿克蘇姆在今日的厄利垂亞與衣索比亞興起（約公元前 100 年）" },
  { y: 270, soc: 'aksum', short: 'coins', text: "阿克蘇姆鑄造自己的金、銀、銅幣（自 200 年代末起）" },
  { y: 340, soc: 'aksum', short: "埃扎納", text: "埃扎納王採納基督教（約 330–340 年）；吉茲文銘文" },
];
export const ancEventAt = y => { let e = null; for (const v of ANC_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MEROE = { pyramids: 200, script: "麥羅埃文" };   // about 200 pyramids at Meroë (UNESCO, Island of Meroë)
export const AKSUM = { stela: 24, greatStela: 33, coinsFrom: 270, ezana: 340 };   // m: the Obelisk of Aksum (returned from Rome 2005), the fallen Great Stele; source: https://en.wikipedia.org/wiki/Obelisk_of_Axum

// ---------- 1.5 the Sudanic empires (CED EK 1.5.A.1: Ghana 7th–13th c., Mali 13th–17th, Songhai 15th–16th) ----------
export const SUD = { y0: 650, y1: 1620 };
export const sudYear = c => SUD.y0 + (SUD.y1 - SUD.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// each empire at its height, approximate; it grows out from its capital over `grow` years after d0 and shrinks back to it
// over `fade` years before d1. pal: Ghana dark, Mali red, Songhai blue
export const EMPIRES = [
  { key: 'ghana', name: "迦納", d0: 700, d1: 1240, grow: 150, fade: 120, pal: 'dark', capital: "庫姆比薩利赫", seed: [-7.96, 15.66],
    poly: [[-12.6, 14.2], [-12.2, 17.4], [-9.5, 18.6], [-6.5, 18.2], [-4.6, 16.6], [-5.6, 14.4], [-8.2, 13.2], [-11.2, 13.4]] },
  { key: 'mali', name: "馬利", d0: 1235, d1: 1600, grow: 90, fade: 160, pal: 'red', capital: "尼亞尼（位置尚有爭議）", seed: [-8.4, 11.4],
    poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] },
  { key: 'songhai', name: "桑海", d0: 1464, d1: 1591, grow: 60, fade: 12, pal: 'blue', capital: "加奧", seed: [-0.04, 16.27],
    poly: [[-12.2, 14.4], [-11.6, 17.0], [-8.0, 18.4], [-4.5, 20.4], [0.5, 21.2], [4.5, 19.6], [8.5, 17.4], [9.0, 14.2], [5.0, 12.0], [2.0, 12.0], [-1.0, 13.0], [-4.0, 12.4], [-7.5, 12.2], [-10.5, 13.2]] },
];
export const TOWNS = [
  { key: 'koumbi', name: "庫姆比薩利赫", lon: -7.96, lat: 15.66, what: "可能是迦納的首都" },
  { key: 'niani', name: "尼亞尼", lon: -8.4, lat: 11.4, what: "被認為是馬利的首都（遺址有爭議）" },
  { key: 'timbuktu', name: "廷巴克圖", lon: -3.0, lat: 16.77, what: "尼日河港口，貿易與學術中心" },
  { key: 'gao', name: "加奧", lon: -0.04, lat: 16.27, what: "桑海的首都" },
  { key: 'djenne', name: "傑內", lon: -4.55, lat: 13.9, what: "尼日河內陸三角洲的市集城鎮" },
  { key: 'taghaza', name: "塔加扎", lon: -4.98, lat: 23.6, what: "撒哈拉的鹽礦" },
  { key: 'sijilmasa', name: "西吉爾馬薩", lon: -4.27, lat: 31.28, what: "商隊路線的北端，摩洛哥" },
];
export const TOWN = Object.fromEntries(TOWNS.map(t => [t.key, [t.lon, t.lat]]));
export const CARAVANS = [
  { key: 'west', name: "西吉勒馬薩 – 塔嘎札 – 廷巴克圖", pts: [TOWN.sijilmasa, [-4.6, 27.5], TOWN.taghaza, [-4.0, 20.0], TOWN.timbuktu] },
  { key: 'ghana', name: "西吉勒馬薩 – 阿瓦達古斯特 – 庫姆比薩利赫", pts: [TOWN.sijilmasa, [-7.5, 27.0], [-10.4, 21.0], [-10.0, 17.6], TOWN.koumbi] },
  { key: 'east', name: "加奧 – 塔德馬卡 – 加達梅斯 – 的黎波里", pts: [TOWN.gao, [1.4, 19.0], [5.5, 24.5], [9.5, 30.1], [13.2, 32.9]] },
];
export const GOODS = { south: ['salt', 'copper', 'horses', 'cloth', 'books'], north: ['gold', 'ivory', "可樂果", "奴隸"] };
export const SUD_EVENTS = [
  { y: 700, short: "迦納", text: "迦納靠跨撒哈拉的黃金貿易繁榮（7–13 世紀）" },
  { y: 1068, short: 'al-Bakri', text: "阿爾－巴克里在哥多華描述迦納的國王與它的黃金" },
  { y: 1235, short: "松迪亞塔", text: "松迪亞塔·凱塔建立馬利帝國（約 1235 年）" },
  { y: 1324, short: 'hajj', text: "馬利的曼薩·穆薩經開羅前往麥加朝覲（1324 年）" },
  { y: 1352, short: 'Ibn Battuta', text: "伊本·巴圖塔造訪馬利(1352–1353)" },
  { y: 1375, short: "加泰隆尼亞地圖集", text: "亞伯拉罕·克雷斯克斯的加泰隆尼亞地圖集畫出頭戴金冠、手持金球的曼薩·穆薩" },
  { y: 1468, short: "松尼·阿里", text: "桑海的松尼·阿里攻下廷巴克圖" },
  { y: 1493, short: "阿斯基亞", text: "阿斯基亞·穆罕默德統治桑海（1493–1528 年）" },
  { y: 1591, short: "通迪比", text: "摩洛哥軍隊在通迪比擊敗桑海（1591 年）" },
];
export const sudEventAt = y => { let e = null; for (const v of SUD_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const empireAt = y => EMPIRES.filter(e => y >= e.d0 && y < e.d1).map(e => e.name);
export const MUSA = { hajj: 1324, reign: "約 1312–1337" };
export const CATALAN = { y: 1375, by: "亞伯拉罕·克雷斯克斯", place: "馬略卡島" };

// ---------- 1.6–1.7 learning traditions; cosmologies and syncretism ----------
export const LEARN = { djinguereber: 1327, leo: 1510, leoPub: 1550, pory: 1600, ibnMali: 1352 };
// CED EK 1.7.A.2: about a quarter of the enslaved Africans who reached North America came from Christian societies in
// Africa, and about a quarter from Muslim societies
export const FAITH = { christian: 0.25, muslim: 0.25 };
export const SYNC = ["路易斯安那巫毒", "海地伏都", "古巴奧恰-伊法教", "巴西坎東布雷"];
// the braid: the two strands draw in over [0.05, 0.6] of the run, hold, and are taken back at the end
export const braidU = c => { const u = frac(c / RUN); return smooth(0.05, 0.6, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 1.8 Great Zimbabwe and the Swahili Coast ----------
// Great Zimbabwe (UNESCO; Britannica): 12th–15th centuries; the Great Enclosure's outer wall about 250 m round, up to
// 11 m high and 5 m thick, of dry-laid granite blocks; the conical tower about 10 m high
// source: https://www.metmuseum.org/essays/great-zimbabwe (11 m); https://www.worldhistory.org/Great_Zimbabwe/ (tower 10 m)
export const ZIMB = { from: 1100, to: 1450, wall: 250, h: 11, thick: 5, tower: 10, pop: "10,000–18,000（估計不一）" };
export const SWAHILI = [
  { key: 'mogadishu', name: "摩加迪休", lon: 45.34, lat: 2.04 },
  { key: 'malindi', name: "馬林迪", lon: 40.12, lat: -3.22 },
  { key: 'mombasa', name: "蒙巴薩", lon: 39.67, lat: -4.05 },
  { key: 'zanzibar', name: "尚吉巴", lon: 39.19, lat: -6.16 },
  { key: 'kilwa', name: "基爾瓦", lon: 39.51, lat: -8.96 },
  { key: 'sofala', name: "索法拉", lon: 34.8, lat: -20.2 },
];
export const PORTS = [
  { key: 'aden', name: "亞丁", lon: 45.0, lat: 12.8 }, { key: 'hormuz', name: "荷莫茲", lon: 56.3, lat: 27.1 },
  { key: 'cambay', name: "坎貝", lon: 72.6, lat: 22.3 }, { key: 'calicut', name: "卡利卡特", lon: 75.78, lat: 11.25 },
];
export const GZ = [30.93, -20.27];   // Great Zimbabwe
export const DHOWS = [
  { key: 'india', name: "基爾瓦 – 卡利卡特", pts: [[39.8, -8.9], [41.5, -4.5], [48.0, 2.0], [60.0, 7.5], [72.0, 10.5], [75.4, 11.25]] },
  { key: 'arabia', name: "蒙巴薩 – 亞丁 – 荷莫茲", pts: [[39.9, -4.1], [44.0, 1.0], [51.5, 11.8], [45.4, 12.4], [52.0, 14.5], [58.5, 21.0], [56.6, 26.4]] },
];
export const GOLD_PATH = [GZ, [32.5, -20.0], [34.6, -20.1]];   // overland to Sofala, then by sea north to Kilwa
export const GOLD_SEA = [[35.2, -20.2], [37.0, -17.5], [40.4, -14.0], [40.0, -10.5], [39.7, -9.0]];
export const SWA = { from: 1000, to: 1500, gama: 1498, kilwaSacked: 1505, mombasaSacked: 1505, fortJesus: 1593, name: "sawahil" };
// source: https://en.wikipedia.org/wiki/Battle_of_Mombasa_(1505) (Almeida sacked Kilwa and Mombasa, 1505); https://whc.unesco.org/en/list/1295 (Fort Jesus, 1593–1596)
export const MONSOON = { out: "東北季風，約 11 月到 3 月", home: "西南季風，約 4 月到 9 月" };
export const SWA_GOODS = { out: ['gold', 'ivory', 'copper', "牛皮"], in: ["棉布", 'beads', "中國瓷器", 'glassware'] };

// ---------- 1.9–1.10 Kongo; kinship and leadership ----------
export const KO = { y0: 1480, y1: 1665 };
export const koYear = c => KO.y0 + (KO.y1 - KO.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// the kingdoms (approximate) and when each is drawn; pal red: African states; blue: Portugal's colony from Luanda
export const STATES = [
  { key: 'kongo', name: "剛果", d0: 1300, d1: 9999, seed: [14.24, -6.27], box: [12.2, 17.2, -8.4, -4.6] },
  { key: 'ndongo', name: 'Ndongo', d0: 1300, d1: 1626, seed: [15.0, -9.3], box: [14.0, 17.4, -10.6, -8.4] },
  { key: 'matamba', name: "馬坦巴", d0: 1631, d1: 9999, seed: [16.9, -9.0], box: [16.2, 18.8, -10.4, -7.2] },
  { key: 'benin', name: "貝南", d0: 1300, d1: 9999, seed: [5.62, 6.34], box: [4.6, 7.0, 5.4, 7.6] },
];
export const ANGOLA = { luanda: 1576, seed: [13.23, -8.84], box: [13.0, 16.4, -10.4, -8.4], by: 1650 };   // Portuguese Angola up the Kwanza, 1576–1650
export const KONGO = { baptism: 1491, joao: "恩津加·阿·恩庫伍（若昂一世）", afonso: "恩津加·姆本巴（阿豐索一世）", afonsoReign: '1509–1542', letter: 1526, capital: "姆班札剛果（聖薩爾瓦多）",
  goods: ['ivory', 'salt', 'copper', 'textiles'], toUS: 0.25 };
export const IDIA = { oba: "埃西吉", war: "約 1515–1516 年", festac: 1977, mask: "十六世紀" };
export const NJINGA = { born: 1583, queen: 1624, matamba: 1631, treaty: 1656, died: 1663, war: 30, after: 100, virginia: 1619 };
// source: https://en.wikipedia.org/wiki/Nzinga_of_Ndongo_and_Matamba (b. c. 1583; Ndongo 1624; Matamba 1631; treaty 1656; d. 1663)
export const KO_EVENTS = [
  { y: 1483, short: "迪奧戈·康", text: "迪奧戈·康率領的葡萄牙船隻抵達剛果河" },
  { y: 1491, short: 'baptism', text: "剛果國王恩津加·阿·恩庫伍受洗為若昂一世；他的兒子恩津加·姆本巴成為阿豐索" },
  { y: 1509, short: "阿豐索一世", text: "阿豐索一世成為剛果國王（1509–1542 年）" },
  { y: 1515, short: "伊迪亞", text: "貝南第一位伊約巴伊迪亞女王，協助她的兒子奧巴·埃西吉贏得伊達戰爭（約 1515–1516 年）" },
  { y: 1526, short: 'letter', text: "阿豐索一世寫信給葡萄牙的若昂三世，談奴隸貿易" },
  { y: 1576, short: "羅安達", text: "葡萄牙建立盧安達，並對恩東戈發動戰爭" },
  { y: 1619, short: "前往維吉尼亞", text: "恩東戈的俘虜是最早被帶到英屬維吉尼亞的非洲人之一" },
  { y: 1624, short: "恩津加", text: "恩津加成為恩東戈女王" },
  { y: 1631, short: "馬坦巴", text: "恩津加奪取馬坦巴，並從那裡統治" },
  { y: 1656, short: 'treaty', text: "恩津加與葡萄牙議和" },
  { y: 1663, short: "恩津加去世", text: "恩津加去世；女性在接下來的一個世紀裡大多時間統治馬坦巴" },
];
export const koEventAt = y => { let e = null; for (const v of KO_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MPINDA = [12.4, -6.1];

// ---------- 1.11 global Africans: Portugal, the Atlantic islands and Iberia (CED EK 1.11) ----------
export const IB = { y0: 1440, y1: 1580 };
export const ibYear = c => IB.y0 + (IB.y1 - IB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const POSTS = [
  { key: 'lagos', name: "拉古什（葡萄牙）", y: 1444, lon: -8.67, lat: 37.1, pt: true, what: "在葡萄牙首次公開販售非洲俘虜" },
  { key: 'arguin', name: "阿爾金", y: 1448, lon: -16.5, lat: 20.6, what: "葡萄牙貿易堡壘" },
  { key: 'capeverde', name: "維德角", y: 1462, lon: -23.5, lat: 15.1, what: "殖民定居；棉花與靛藍種植園" },
  { key: 'elmina', name: "埃爾米納", y: 1482, lon: -1.35, lat: 5.08, what: "聖若熱達米納：黃金貿易" },
  { key: 'saotome', name: "聖多美", y: 1493, lon: 6.7, lat: 0.3, what: "殖民定居；甘蔗種植園" },
];
export const LISBON = [-9.14, 38.72], SEVILLE = [-5.98, 37.39];
// by 1500 about 50,000 enslaved Africans removed to the Atlantic islands and Europe (CED EK 1.11.B.2); Lisbon's African
// share in the 1500s: the CED says 20 percent; other estimates put it near 10 percent
// source: CED (2025) Topic 1.11, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const REMOVED_1500 = 50000, LISBON_SHARE = { ced: 0.2, low: 0.1 };
// the stack of figures on the Lisbon quay, one per 5,000 removed: schematic, rising to ten by 1500
export const removedFigures = y => 10 * clamp01((y - 1444) / (1500 - 1444)) ** 1.6;
export const IB_PEOPLE = [
  { key: 'panasco', name: "若昂·德·薩·帕納斯科", what: "聖地牙哥騎士團的非裔葡萄牙騎士，在《Chafariz d’El-Rey》中騎在馬上" },
  { key: 'latino', name: "胡安·拉蒂諾", what: "約 1518 年生於非洲，曾被奴役，後獲自由；在格拉納達大教堂學校教授拉丁文" },
];
export const IB_EVENTS = [
  { y: 1444, short: "拉古什", text: "來自非洲海岸的俘虜在葡萄牙的拉古什被販售" },
  { y: 1448, short: "阿爾金", text: "葡萄牙在阿爾金建造貿易堡壘" },
  { y: 1462, short: "維德角", text: "葡萄牙人殖民維德角：由被奴役的非洲人耕作的種植園" },
  { y: 1482, short: "埃爾米納", text: "葡萄牙為黃金貿易建造聖若熱達米納（埃爾米納）" },
  { y: 1493, short: "聖多美", text: "葡萄牙人殖民聖多美：甘蔗種植園，美洲的範本" },
  { y: 1500, short: '50,000', text: "約 50,000 名被奴役的非洲人被帶到這些島嶼與歐洲（CED）" },
  { y: 1570, short: "噴泉", text: "《Chafariz d’El-Rey》畫作呈現里斯本的非洲人工作與休閒的情景（1570–1580）" },
];
export const ibEventAt = y => { let e = null; for (const v of IB_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
