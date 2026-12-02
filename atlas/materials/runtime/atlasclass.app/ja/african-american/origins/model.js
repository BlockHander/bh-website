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
export const AFRICA = new Set(["アルジェリア", "チュニジア", 'Morocco', "リビア", "エジプト", "西サハラ", "モーリタニア", "マリ", "ニジェール", "チャド", "スーダン", "エリトリア",
  "セネガル", "ブルキナファソ", 'Ethiopia', "ガンビア", 'Nigeria', "カメルーン", 'Guinea-Bissau', "ギニア", "ジブチ", "ベナン", "南スーダン", "ソマリア", "ガーナ",
  "トーゴ", "ソマリランド", "コートジボワール", "中央アフリカ", "シエラレオネ", "リベリア", 'Kenya', "コンゴ民主共和国", "ウガンダ", "コンゴ共和国", "赤道ギニア",
  "ガボン", "サントメ・プリンシペ", "ルワンダ", "タンザニア", "ブルンジ", "アンゴラ", "ザンビア", "マラウイ", 'Mozambique', 'Madagascar', 'Zimbabwe', 'Namibia',
  'Botswana', 'South Africa', 'eSwatini', "レソト"]);
const HORN = ["ソマリア", "ソマリランド", "ジブチ", "エリトリア"];
// the Sahel's edges, wavering a little with longitude rather than running dead straight
const N13 = t => 13.5 + 0.9 * Math.sin(t.lon * 0.31), N17 = t => 17.5 + 1.1 * Math.sin(t.lon * 0.23 + 1)
// a schematic of the zones by latitude and place (a climate map, much simplified): the first zone that claims a tile wins
export const ZONES = [
  { key: 'med', name: "地中海", pal: 'dark', lift: 0.05, life: "小麦、オリーブ、ブドウの栽培。地中海の港",
    where: t => (['Morocco', "アルジェリア", "チュニジア", "リビア"].includes(t.country) && t.lat >= 32.5) || (t.country === 'Morocco' && t.lat >= 30.5 && t.lon < -6.5) || (t.country === 'South Africa' && t.lon < 21 && t.lat < -32.5) },
  { key: 'forest', name: "熱帯雨林", pal: 'blue', lift: 0.3, life: "コーラの木とヤムイモ。金は北へ交易される",
    where: t => (((t.lon - 19.5) / 11) ** 2 + ((t.lat - 0.3) / 5) ** 2 < 1) || (t.lat > 4 && t.lat < 8.3 && t.lon > -13.5 && t.lon < -1.5) || (t.lat > 4 && t.lat < 7 && t.lon > 3.5 && t.lon < 9.5) || (t.country === 'Madagascar' && t.lon > 48.6) },
  { key: 'desert', name: 'desert', pal: 'paper', lift: 0, life: "食べ物と水を求めて移動する遊牧民。塩は南へ交易される",
    where: t => (t.lat >= N17(t) && !HORN.includes(t.country)) || (t.country === 'Namibia' && t.lon < 16.5) },
  { key: 'sahel', name: "半乾燥地(サヘル)", pal: 'base', lift: 0.08, life: "牧畜。家畜が交易される",
    where: t => (t.lat >= N13(t) && t.lat < N17(t)) || HORN.includes(t.country) || (t.country === 'Ethiopia' && t.lon > 42) || (t.country === 'Kenya' && t.lat > 1.5 && t.lon > 36.5)
      || t.country === 'Botswana' || t.country === 'Namibia' || (t.country === 'South Africa' && t.lon < 26 && t.lat > -32.5) },
  { key: 'savanna', name: "サバンナの草原", pal: 'red', lift: 0.16, life: "穀物(キビ、ソルガム)と牛", where: () => true },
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
  { key: 'nile', name: "ナイル川", km: 6650, pts: [[33.2, 0.4], [32.4, 3.6], [31.6, 9.5], [32.5, 15.6], [34.0, 17.7], [33.3, 19.5], [30.5, 19.2], [31.3, 21.8], [32.9, 24.1], [32.6, 25.7], [31.2, 30.0], [31.0, 31.4]] },
  { key: 'niger', name: "ニジェール", km: 4180, pts: [[-10.3, 9.1], [-8.0, 12.6], [-6.3, 13.4], [-4.2, 14.5], [-3.0, 16.7], [0.0, 16.3], [2.1, 13.5], [4.6, 10.0], [6.7, 7.8], [6.0, 4.6]] },
  { key: 'congo', name: "コンゴ共和国", km: 4700, pts: [[26.5, -11.0], [26.0, -6.0], [25.2, 0.5], [22.0, 2.0], [18.3, 0.0], [16.0, -2.5], [15.3, -4.3], [12.3, -6.0]] },
  { key: 'zambezi', name: "ザンベジ川", km: 2574, pts: [[24.0, -11.5], [23.4, -16.0], [25.9, -17.9], [28.8, -16.5], [33.6, -16.2], [36.3, -18.8]] },
  { key: 'orange', name: "Orange", km: 2200, pts: [[29.0, -29.4], [24.7, -29.6], [21.0, -28.6], [16.5, -28.6]] },
];
export const CONTINENT = { mkm2: 30.37, rank: 'second-largest', seas: ["紅海", "地中海", "大西洋", "インド洋"] };

// ---------- 1.3 the Bantu expansion, 1500 BCE – 500 CE (CED EK 1.3.A.2) ----------
// three waves, each spreading from its seed between d0 and d1 (schematic; the dates follow the common textbook account:
// out of the Nigeria–Cameroon borderland, down the Atlantic side through the forest; round its north and east to the Great
// Lakes; then south to southern Africa). Lands of other language families (the Horn, the Khoisan southwest) stay out.
export const BANTU = { home: [10.5, 6.2], y0: -1500, y1: 500, languages: 'hundreds', africaLangs: "約2,000" };
const notBantu = t => !AFRICA.has(t.country) || t.lat > 6.5 - 0.12 * Math.max(t.lon - 10, 0) || HORN.includes(t.country) || t.country === 'Ethiopia' || t.country === 'Madagascar'
  || (t.country === 'Kenya' && t.lat > 0.5 && t.lon > 37) || (t.country === 'Namibia' && t.lon < 19) || (t.country === 'Botswana' && t.lon < 24.5)
  || (t.country === 'South Africa' && (t.lon < 25 || t.lat < -33.5)) || (t.lat > 4.5 && t.lon < 8.5);
export const WAVES = [
  { key: 'west', name: "西へ、そして熱帯雨林を通って", d0: -1500, d1: -500, seed: [10.5, 6.2], where: t => t.lon < 26 && t.lat > -12 },
  { key: 'east', name: "東の大湖地域へ", d0: -1000, d1: 0, seed: [29.5, -1.5], where: t => t.lon >= 26 && t.lat > -12 },
  { key: 'south', name: "南の南部アフリカへ", d0: -300, d1: 500, seed: [28.5, -11], where: t => t.lat <= -12 },
].map(w => ({ ...w, where: (f => t => !notBantu(t) && f(t))(w.where) }));
// the streams as arrows (paths the waves took, simplified)
export const STREAMS = [
  { key: 'w', name: "西の流れ", d0: -1500, d1: -400, pts: [[10.5, 6.2], [11.2, 1.5], [13.0, -3.5], [14.2, -8.5], [15.5, -13.0]] },
  { key: 'e', name: "東の流れ", d0: -1300, d1: 400, pts: [[10.5, 6.2], [17.0, 4.6], [24.0, 3.4], [29.5, -0.5], [33.0, -4.5], [34.0, -10.0], [31.5, -17.0], [30.5, -25.0]] },
];
export const bantuYear = c => BANTU.y0 + (BANTU.y1 - BANTU.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const BANTU_TECH = ["鉄の道具(くわ、斧)", 'bananas', 'yams', "穀物(キビ、ソルガム)"];
export const BANTU_TODAY = ["スワヒリ語", "キコンゴ語", "コサ語", "ズールー語"];

// ---------- 1.4 ancient societies: the Nile valley, Aksum and Nok on one strip ----------
export const ANC = { from: -3200, to: 1000 };
export const ancYear = c => ANC.from + (ANC.to - ANC.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
// spans (c.): soc 'egypt' dark, 'nubia' red, 'aksum' blue, 'nok' ink. Nok: the CED's image range; ironworking from c. 500 BCE
export const SPANS = [
  { a: -3100, b: -30, name: "王朝時代のエジプト", soc: 'egypt' },
  { a: -2500, b: -1500, name: "ケルマ(ヌビア)", soc: 'nubia' },
  { a: -747, b: -656, name: "クシュのファラオ(第25王朝)", soc: 'nubia' },
  { a: -300, b: 350, name: "Meroë", soc: 'nubia' },
  { a: -900, b: 200, name: "Nok", soc: 'nok' },
  { a: -100, b: 940, name: "アクスム", soc: 'aksum' },
];
export const ANC_EVENTS = [
  { y: -3000, soc: 'nubia', short: "エジプトとヌビア", text: "エジプトとヌビアがナイル川沿いに生まれる(紀元前3000年ごろ)" },
  { y: -747, soc: 'nubia', short: "Piye", text: "クシュ(ヌビア)がエジプトを征服:第25王朝の「黒いファラオ」(紀元前750年ごろ)" },
  { y: -656, soc: 'nubia', short: "クシュへ戻る", text: "クシュの王たちは約1世紀後にエジプトから撤退する" },
  { y: -500, soc: 'nok', short: "ノクの鉄", text: "現在のナイジェリアにあるノク:鉄の精錬とテラコッタの彫刻(紀元前500年ごろから)" },
  { y: -300, soc: 'nubia', short: "Meroë", text: "メロエがクシュの首都になり、独自の文字を生み出す" },
  { y: -100, soc: 'aksum', short: "アクスム", text: "アクスムが現在のエリトリアとエチオピアに興る(紀元前100年ごろ)" },
  { y: 270, soc: 'aksum', short: 'coins', text: "アクスムが金、銀、青銅の独自の貨幣を鋳造する(200年代後半から)" },
  { y: 340, soc: 'aksum', short: "Ezana", text: "エザナ王がキリスト教を採り入れる(330〜340年ごろ);ゲエズ語の碑文" },
];
export const ancEventAt = y => { let e = null; for (const v of ANC_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MEROE = { pyramids: 200, script: "メロエ文字" };   // about 200 pyramids at Meroë (UNESCO, Island of Meroë)
export const AKSUM = { stela: 24, greatStela: 33, coinsFrom: 270, ezana: 340 };   // m: the Obelisk of Aksum (returned from Rome 2005), the fallen Great Stele; source: https://en.wikipedia.org/wiki/Obelisk_of_Axum

// ---------- 1.5 the Sudanic empires (CED EK 1.5.A.1: Ghana 7th–13th c., Mali 13th–17th, Songhai 15th–16th) ----------
export const SUD = { y0: 650, y1: 1620 };
export const sudYear = c => SUD.y0 + (SUD.y1 - SUD.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// each empire at its height, approximate; it grows out from its capital over `grow` years after d0 and shrinks back to it
// over `fade` years before d1. pal: Ghana dark, Mali red, Songhai blue
export const EMPIRES = [
  { key: 'ghana', name: "ガーナ", d0: 700, d1: 1240, grow: 150, fade: 120, pal: 'dark', capital: "Koumbi Saleh", seed: [-7.96, 15.66],
    poly: [[-12.6, 14.2], [-12.2, 17.4], [-9.5, 18.6], [-6.5, 18.2], [-4.6, 16.6], [-5.6, 14.4], [-8.2, 13.2], [-11.2, 13.4]] },
  { key: 'mali', name: "マリ", d0: 1235, d1: 1600, grow: 90, fade: 160, pal: 'red', capital: "ニアニ(場所は議論がある)", seed: [-8.4, 11.4],
    poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] },
  { key: 'songhai', name: "ソンガイ", d0: 1464, d1: 1591, grow: 60, fade: 12, pal: 'blue', capital: "ガオ", seed: [-0.04, 16.27],
    poly: [[-12.2, 14.4], [-11.6, 17.0], [-8.0, 18.4], [-4.5, 20.4], [0.5, 21.2], [4.5, 19.6], [8.5, 17.4], [9.0, 14.2], [5.0, 12.0], [2.0, 12.0], [-1.0, 13.0], [-4.0, 12.4], [-7.5, 12.2], [-10.5, 13.2]] },
];
export const TOWNS = [
  { key: 'koumbi', name: "Koumbi Saleh", lon: -7.96, lat: 15.66, what: "おそらくガーナの首都" },
  { key: 'niani', name: "ニアニ", lon: -8.4, lat: 11.4, what: "マリの首都と考えられる(場所には議論がある)" },
  { key: 'timbuktu', name: "トンブクトゥ", lon: -3.0, lat: 16.77, what: "ニジェール川の港、交易と学問" },
  { key: 'gao', name: "ガオ", lon: -0.04, lat: 16.27, what: "ソンガイの首都" },
  { key: 'djenne', name: "ジェンネ", lon: -4.55, lat: 13.9, what: "ニジェール川内陸デルタの市場町" },
  { key: 'taghaza', name: "タガザ", lon: -4.98, lat: 23.6, what: "サハラの岩塩鉱山" },
  { key: 'sijilmasa', name: "シジルマサ", lon: -4.27, lat: 31.28, what: "隊商路の北の終点、モロッコ" },
];
export const TOWN = Object.fromEntries(TOWNS.map(t => [t.key, [t.lon, t.lat]]));
export const CARAVANS = [
  { key: 'west', name: "シジルマサ – タガザ – トンブクトゥ", pts: [TOWN.sijilmasa, [-4.6, 27.5], TOWN.taghaza, [-4.0, 20.0], TOWN.timbuktu] },
  { key: 'ghana', name: "Sijilmasa – Awdaghust – Koumbi Saleh", pts: [TOWN.sijilmasa, [-7.5, 27.0], [-10.4, 21.0], [-10.0, 17.6], TOWN.koumbi] },
  { key: 'east', name: "ガオ – タデメッカ – ガダメス – トリポリ", pts: [TOWN.gao, [1.4, 19.0], [5.5, 24.5], [9.5, 30.1], [13.2, 32.9]] },
];
export const GOODS = { south: ['salt', 'copper', 'horses', 'cloth', 'books'], north: ['gold', 'ivory', "コーラの実", "奴隷にされた人びと"] };
export const SUD_EVENTS = [
  { y: 700, short: "ガーナ", text: "ガーナがサハラ縦断の金の交易で栄える(7〜13世紀)" },
  { y: 1068, short: 'al-Bakri', text: "コルドバのアル=バクリーが、ガーナの王とその金について記す" },
  { y: 1235, short: "スンジャータ", text: "スンジャータ・ケイタがマリ帝国を建てる(1235年ごろ)" },
  { y: 1324, short: 'hajj', text: "マリのマンサ・ムーサが、カイロ経由でメッカへハッジを行う(1324年)" },
  { y: 1352, short: 'Ibn Battuta', text: "イブン・バットゥータがマリを訪れる(1352–1353)" },
  { y: 1375, short: "カタラン地図", text: "アブラハム・クレスケスのカタラン地図は、金の冠と球を持つマンサ・ムーサを描く" },
  { y: 1468, short: "Sunni Ali", text: "ソンガイのソンニ・アリがトンブクトゥを奪う" },
  { y: 1493, short: "Askia", text: "アスキア・ムハンマドがソンガイを治める(1493〜1528年)" },
  { y: 1591, short: "Tondibi", text: "モロッコ軍がトンディビでソンガイを破る(1591年)" },
];
export const sudEventAt = y => { let e = null; for (const v of SUD_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const empireAt = y => EMPIRES.filter(e => y >= e.d0 && y < e.d1).map(e => e.name);
export const MUSA = { hajj: 1324, reign: "1312〜1337年ごろ" };
export const CATALAN = { y: 1375, by: "Abraham Cresques", place: "マヨルカ島" };

// ---------- 1.6–1.7 learning traditions; cosmologies and syncretism ----------
export const LEARN = { djinguereber: 1327, leo: 1510, leoPub: 1550, pory: 1600, ibnMali: 1352 };
// CED EK 1.7.A.2: about a quarter of the enslaved Africans who reached North America came from Christian societies in
// Africa, and about a quarter from Muslim societies
export const FAITH = { christian: 0.25, muslim: 0.25 };
export const SYNC = ["ルイジアナのブードゥー", "ハイチのヴォドゥン", "キューバのレグラ・デ・オチャ=イファ", "ブラジルのカンドンブレ"];
// the braid: the two strands draw in over [0.05, 0.6] of the run, hold, and are taken back at the end
export const braidU = c => { const u = frac(c / RUN); return smooth(0.05, 0.6, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 1.8 Great Zimbabwe and the Swahili Coast ----------
// Great Zimbabwe (UNESCO; Britannica): 12th–15th centuries; the Great Enclosure's outer wall about 250 m round, up to
// 11 m high and 5 m thick, of dry-laid granite blocks; the conical tower about 10 m high
// source: https://www.metmuseum.org/essays/great-zimbabwe (11 m); https://www.worldhistory.org/Great_Zimbabwe/ (tower 10 m)
export const ZIMB = { from: 1100, to: 1450, wall: 250, h: 11, thick: 5, tower: 10, pop: "10,000〜18,000(推定にはばらつきがある)" };
export const SWAHILI = [
  { key: 'mogadishu', name: "モガディシュ", lon: 45.34, lat: 2.04 },
  { key: 'malindi', name: "Malindi", lon: 40.12, lat: -3.22 },
  { key: 'mombasa', name: "モンバサ", lon: 39.67, lat: -4.05 },
  { key: 'zanzibar', name: "ザンジバル", lon: 39.19, lat: -6.16 },
  { key: 'kilwa', name: "キルワ", lon: 39.51, lat: -8.96 },
  { key: 'sofala', name: "ソファラ", lon: 34.8, lat: -20.2 },
];
export const PORTS = [
  { key: 'aden', name: "アデン", lon: 45.0, lat: 12.8 }, { key: 'hormuz', name: "ホルムズ", lon: 56.3, lat: 27.1 },
  { key: 'cambay', name: "カンベイ", lon: 72.6, lat: 22.3 }, { key: 'calicut', name: "カリカット", lon: 75.78, lat: 11.25 },
];
export const GZ = [30.93, -20.27];   // Great Zimbabwe
export const DHOWS = [
  { key: 'india', name: "キルワ – カリカット", pts: [[39.8, -8.9], [41.5, -4.5], [48.0, 2.0], [60.0, 7.5], [72.0, 10.5], [75.4, 11.25]] },
  { key: 'arabia', name: "モンバサ – アデン – ホルムズ", pts: [[39.9, -4.1], [44.0, 1.0], [51.5, 11.8], [45.4, 12.4], [52.0, 14.5], [58.5, 21.0], [56.6, 26.4]] },
];
export const GOLD_PATH = [GZ, [32.5, -20.0], [34.6, -20.1]];   // overland to Sofala, then by sea north to Kilwa
export const GOLD_SEA = [[35.2, -20.2], [37.0, -17.5], [40.4, -14.0], [40.0, -10.5], [39.7, -9.0]];
export const SWA = { from: 1000, to: 1500, gama: 1498, kilwaSacked: 1505, mombasaSacked: 1505, fortJesus: 1593, name: "sawahil" };
// source: https://en.wikipedia.org/wiki/Battle_of_Mombasa_(1505) (Almeida sacked Kilwa and Mombasa, 1505); https://whc.unesco.org/en/list/1295 (Fort Jesus, 1593–1596)
export const MONSOON = { out: "北東のモンスーン、おおよそ11月〜3月", home: "南西のモンスーン、おおよそ4月〜9月" };
export const SWA_GOODS = { out: ['gold', 'ivory', 'copper', "牛の皮"], in: ["綿布", 'beads', "中国の磁器", 'glassware'] };

// ---------- 1.9–1.10 Kongo; kinship and leadership ----------
export const KO = { y0: 1480, y1: 1665 };
export const koYear = c => KO.y0 + (KO.y1 - KO.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// the kingdoms (approximate) and when each is drawn; pal red: African states; blue: Portugal's colony from Luanda
export const STATES = [
  { key: 'kongo', name: "コンゴ", d0: 1300, d1: 9999, seed: [14.24, -6.27], box: [12.2, 17.2, -8.4, -4.6] },
  { key: 'ndongo', name: 'Ndongo', d0: 1300, d1: 1626, seed: [15.0, -9.3], box: [14.0, 17.4, -10.6, -8.4] },
  { key: 'matamba', name: "Matamba", d0: 1631, d1: 9999, seed: [16.9, -9.0], box: [16.2, 18.8, -10.4, -7.2] },
  { key: 'benin', name: "ベナン", d0: 1300, d1: 9999, seed: [5.62, 6.34], box: [4.6, 7.0, 5.4, 7.6] },
];
export const ANGOLA = { luanda: 1576, seed: [13.23, -8.84], box: [13.0, 16.4, -10.4, -8.4], by: 1650 };   // Portuguese Angola up the Kwanza, 1576–1650
export const KONGO = { baptism: 1491, joao: "Nzinga a Nkuwu (João I)", afonso: "Nzinga Mbemba (Afonso I)", afonsoReign: '1509–1542', letter: 1526, capital: "Mbanza Kongo (São Salvador)",
  goods: ['ivory', 'salt', 'copper', 'textiles'], toUS: 0.25 };
export const IDIA = { oba: "Esigie", war: "1515〜1516年ごろ", festac: 1977, mask: "16世紀" };
export const NJINGA = { born: 1583, queen: 1624, matamba: 1631, treaty: 1656, died: 1663, war: 30, after: 100, virginia: 1619 };
// source: https://en.wikipedia.org/wiki/Nzinga_of_Ndongo_and_Matamba (b. c. 1583; Ndongo 1624; Matamba 1631; treaty 1656; d. 1663)
export const KO_EVENTS = [
  { y: 1483, short: "Diogo Cão", text: "ディオゴ・カン率いるポルトガルの船がコンゴ川に着く" },
  { y: 1491, short: 'baptism', text: "コンゴ王ンジンガ・ア・ンクウがジョアン1世として洗礼を受け、息子のンジンガ・ムベンバはアフォンソとなる" },
  { y: 1509, short: "Afonso I", text: "アフォンソ1世がコンゴ王になる(1509〜1542年)" },
  { y: 1515, short: "Idia", text: "ベニン最初のイヨバであるイディア王妃が、息子のオバ・エシギのイダ戦争での勝利を助ける(1515〜1516年ごろ)" },
  { y: 1526, short: 'letter', text: "アフォンソ1世が、奴隷貿易についてポルトガルのジョアン3世に手紙を書く" },
  { y: 1576, short: "ルアンダ", text: "ポルトガルがルアンダを建設し、ンドンゴと戦う" },
  { y: 1619, short: "バージニアへ", text: "ンドンゴの捕虜が、イギリス領バージニアに連れてこられた最初のアフリカ人に含まれる" },
  { y: 1624, short: "Njinga", text: "ンジンガがンドンゴの女王になる" },
  { y: 1631, short: "Matamba", text: "ンジンガがマタンバを奪い、そこから統治する" },
  { y: 1656, short: 'treaty', text: "ンジンガがポルトガルと和平を結ぶ" },
  { y: 1663, short: "ンジンガが死去する", text: "ンジンガが死去。その後の約1世紀のあいだ、女性がマタンバを治める" },
];
export const koEventAt = y => { let e = null; for (const v of KO_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MPINDA = [12.4, -6.1];

// ---------- 1.11 global Africans: Portugal, the Atlantic islands and Iberia (CED EK 1.11) ----------
export const IB = { y0: 1440, y1: 1580 };
export const ibYear = c => IB.y0 + (IB.y1 - IB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const POSTS = [
  { key: 'lagos', name: "Lagos (Portugal)", y: 1444, lon: -8.67, lat: 37.1, pt: true, what: "ポルトガルで初めてのアフリカ人捕虜の公開販売" },
  { key: 'arguin', name: "アルギン", y: 1448, lon: -16.5, lat: 20.6, what: "ポルトガルの交易砦" },
  { key: 'capeverde', name: "Cabo Verde", y: 1462, lon: -23.5, lat: 15.1, what: "入植地;綿と藍のプランテーション" },
  { key: 'elmina', name: "エルミナ", y: 1482, lon: -1.35, lat: 5.08, what: "サン・ジョルジェ・ダ・ミナ:金の交易" },
  { key: 'saotome', name: "サントメ", y: 1493, lon: 6.7, lat: 0.3, what: "入植地;砂糖のプランテーション" },
];
export const LISBON = [-9.14, 38.72], SEVILLE = [-5.98, 37.39];
// by 1500 about 50,000 enslaved Africans removed to the Atlantic islands and Europe (CED EK 1.11.B.2); Lisbon's African
// share in the 1500s: the CED says 20 percent; other estimates put it near 10 percent
// source: CED (2025) Topic 1.11, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const REMOVED_1500 = 50000, LISBON_SHARE = { ced: 0.2, low: 0.1 };
// the stack of figures on the Lisbon quay, one per 5,000 removed: schematic, rising to ten by 1500
export const removedFigures = y => 10 * clamp01((y - 1444) / (1500 - 1444)) ** 1.6;
export const IB_PEOPLE = [
  { key: 'panasco', name: "João de Sá Panasco", what: "サンティアゴ騎士団のアフリカ系ポルトガル人騎士。王の泉(Chafariz d’El-Rey)で馬に乗る姿が描かれる" },
  { key: 'latino', name: "Juan Latino", what: "1518年ごろにアフリカで生まれ、奴隷にされ、のちに解放された。グラナダの大聖堂付属学校でラテン語を教えた" },
];
export const IB_EVENTS = [
  { y: 1444, short: "Lagos", text: "アフリカの海岸から来た捕虜が、ポルトガルのラゴスで売られる" },
  { y: 1448, short: "アルギン", text: "ポルトガルがアルギンに交易砦を築く" },
  { y: 1462, short: "Cabo Verde", text: "ポルトガルがカーボベルデに入植:奴隷にされたアフリカ人が働くプランテーション" },
  { y: 1482, short: "エルミナ", text: "ポルトガルが金の交易のためにサン・ジョルジェ・ダ・ミナ(エルミナ)を築く" },
  { y: 1493, short: "サントメ", text: "ポルトガルがサントメに入植:砂糖のプランテーション、南北アメリカの手本" },
  { y: 1500, short: '50,000', text: "約50,000人の奴隷にされたアフリカ人が、島々とヨーロッパに連れていかれた(CED)" },
  { y: 1570, short: "Chafariz", text: "絵画「王の泉(Chafariz d’El-Rey)」は、リスボンで働き、くつろぐアフリカ人を描く(1570〜1580年)" },
];
export const ibEventAt = y => { let e = null; for (const v of IB_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
