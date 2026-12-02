// Consequences of industrialization (AP World History Unit 6), c. 1750–1900: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line; where historians disagree (deaths, migrant totals, output shares) the pages say
// "about" or "estimates vary". Regions of rule are drawn by modern country, spreading from a seed between two dates:
// a schematic of control, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };

export const UNIT = { n: 6, from: 1750, to: 1900, share: '12–15%' };
const C = (...names) => t => names.includes(t.country);

// ---------- the cover and 6.3: the scramble for Africa, 1870–1914 (Britannica, by country) ----------
// pow: br Britain, fr France, ot the other powers (Belgium's king, Germany, Portugal, Italy, Spain). The dates are the
// start of conquest or treaty and the year control was effective; a region's tiles fill from its seed between them.
export const AFR = { run: 30, from: 1870, to: 1914, resFrom: 1850, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = (c, res = 0) => yearOf(c, AFR.run, AFR.from + (AFR.resFrom - AFR.from) * res, AFR.to);
export const AFRICA = [
  // Britain
  { pow: 'br', name: "ケープ植民地、ナタール、のちボーア人の共和国", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("南アフリカ") },
  { pow: 'br', name: "バストランド(レソト)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("レソト") },
  { pow: 'br', name: "スワジランド", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "ベチュアナランド(ボツワナ)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("ボツワナ") },
  { pow: 'br', name: "南ローデシア(ジンバブエ)", d0: 1890, d1: 1897, seed: [29, -21], where: C("ジンバブエ") },
  { pow: 'br', name: "北ローデシア(ザンビア)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("ザンビア") },
  { pow: 'br', name: "ニヤサランド(マラウイ)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("マラウイ") },
  { pow: 'br', name: "エジプト", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("エジプト") },
  { pow: 'br', name: "英埃スーダン", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("スーダン", "南スーダン") },
  { pow: 'br', name: "ウガンダ", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("ウガンダ") },
  { pow: 'br', name: "イギリス領東アフリカ(ケニア)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("ケニア") },
  { pow: 'br', name: "イギリス領ソマリランド", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("ソマリランド") },
  { pow: 'br', name: "ラゴス、のちナイジェリア", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "ゴールドコーストとアシャンティ(ガーナ)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("ガーナ") },
  { pow: 'br', name: "シエラレオネ", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("シエラレオネ") },
  { pow: 'br', name: "ガンビア", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("ガンビア") },
  // France
  { pow: 'fr', name: "アルジェリア", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("アルジェリア") },
  { pow: 'fr', name: "チュニジア", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("チュニジア") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "セネガル", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("セネガル") },
  { pow: 'fr', name: "モーリタニア", d0: 1902, d1: 1912, seed: [-16, 18], where: C("モーリタニア") },
  { pow: 'fr', name: "フランス領スーダン(マリ)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("マリ") },
  { pow: 'fr', name: "ギニア", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("ギニア") },
  { pow: 'fr', name: "コートジボワール", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("コートジボワール") },
  { pow: 'fr', name: "オートボルタ(ブルキナファソ)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("ブルキナファソ") },
  { pow: 'fr', name: "ダホメ(ベナン)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("ベナン") },
  { pow: 'fr', name: "ニジェール", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("ニジェール") },
  { pow: 'fr', name: "チャド", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("チャド") },
  { pow: 'fr', name: "ウバンギ・シャリ(中央アフリカ共和国)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("中央アフリカ") },
  { pow: 'fr', name: "フランス領コンゴとガボン", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("コンゴ共和国", "ガボン") },
  { pow: 'fr', name: "マダガスカル", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("マダガスカル") },
  { pow: 'fr', name: "フランス領ソマリランド(ジブチ)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("ジブチ") },
  // the other powers
  { pow: 'ot', who: "ベルギー", name: "コンゴ自由国(レオポルド2世の領有)、1908年からベルギー領コンゴ", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("コンゴ民主共和国") },
  { pow: 'ot', who: "ドイツ", name: "トーゴランド", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("トーゴ") },
  { pow: 'ot', who: "ドイツ", name: "カメルーン", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("カメルーン") },
  { pow: 'ot', who: "ドイツ", name: "ドイツ領南西アフリカ", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("ナミビア") },
  { pow: 'ot', who: "ドイツ", name: "ドイツ領東アフリカ", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("タンザニア", "ルワンダ", "ブルンジ") },
  { pow: 'ot', who: "ポルトガル", name: "アンゴラ(沿岸)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "ポルトガル", name: "アンゴラ(内陸)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "ポルトガル", name: "モザンビーク", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("モザンビーク") },
  { pow: 'ot', who: "ポルトガル", name: "ポルトガル領ギニア", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "イタリア", name: "エリトリア", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("エリトリア") },
  { pow: 'ot', who: "イタリア", name: "イタリア領ソマリランド", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("ソマリア") },
  { pow: 'ot', who: "イタリア", name: "リビア(オスマン帝国から奪取)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("リビア") },
  { pow: 'ot', who: "スペイン", name: "スペイン領サハラ", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("西サハラ") },
  { pow: 'ot', who: "スペイン", name: "モロッコ北部", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "スペイン", name: "スペイン領ギニア", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("赤道ギニア") },
];
export const INDEPENDENT = ["エチオピア", "リベリア"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["アルジェリア", "チュニジア", 'Morocco', "リビア", "エジプト", "西サハラ", "モーリタニア", "マリ", "ニジェール", "チャド", "スーダン", "エリトリア", "セネガル", "ブルキナファソ", "エチオピア", "ガンビア", 'Nigeria',
  "カメルーン", 'Guinea-Bissau', "ギニア", "ジブチ", "ベナン", "南スーダン", "ソマリア", "ガーナ", "トーゴ", "ソマリランド", "コートジボワール", "中央アフリカ", "シエラレオネ", "リベリア", "ケニア",
  "コンゴ民主共和国", "ウガンダ", "コンゴ共和国", "赤道ギニア", "ガボン", "サントメ・プリンシペ", "ルワンダ", "タンザニア", "ブルンジ", 'Angola', "ザンビア", "マラウイ", "モザンビーク", "マダガスカル", "ジンバブエ",
  "ナミビア", "ボツワナ", "南アフリカ", 'eSwatini', "レソト"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "スエズ運河の開通" },
  { y: 1879, text: "スタンリー、レオポルド2世のためにコンゴを確保" },
  { y: 1882, text: "イギリスがエジプトを占領" },
  { y: 1884, text: "ベルリン会議、1884~1885年" },
  { y: 1885, text: "レオポルド2世のコンゴ自由国が承認される" },
  { y: 1896, text: "エチオピアがアドワでイタリアを破る(3月1日)" },
  { y: 1898, text: "オムドゥルマンの戦い、ファショダ事件" },
  { y: 1899, text: "南アフリカ(ボーア)戦争、1899~1902年" },
  { y: 1908, text: "ベルギーがレオポルド2世からコンゴを取り上げる" },
  { y: 1912, text: "モロッコの分割、イタリアがリビアを奪う" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "スエズ運河", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "ファショダ", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "キンバリー", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "コサ人の牛殺し", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "ノンカウセの予言:牛を殺せば死者がよみがえり、イギリス人は一掃される。数万人が餓死しました。" },
  { key: 'zulu', name: "ズールー王国、イサンドルワナ", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "ズールー軍は1879年1月22日、イサンドルワナでイギリス軍の縦隊を全滅させました。イギリスは同年7月のウルンディで勝利しました。" },
  { key: 'mahdi', name: "マフディー国家", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "ムハンマド・アフマド、すなわちマフディーは、エジプト軍とイギリス軍をスーダンから追い出し(ハルツーム、1885年)、その国家は1898年にオムドゥルマンで滅びました。" },
  { key: 'samori', name: "サモリ・トゥーレ", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "サモリ・トゥーレのワスル帝国は、1898年に捕らえられるまで16年間フランスと戦いました。" },
  { key: 'adwa', name: "エチオピア、アドワ", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "メネリク2世の軍は近代的な小銃で武装し、アドワでイタリアを破りました。エチオピアは独立を保ちました。" },
  { key: 'asante', name: "ヤア・アサンテワア", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "アシャンティの王母ヤア・アサンテワアは、黄金の床几戦争でイギリスと戦いました(1900年)。" },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "経済", what: "工業のための原料、市場、投資先" },
  { key: 'ideas', name: "思想", what: "「文明化の使命」、宣教師、社会ダーウィニズム" },
  { key: 'nation', name: "民族主義", what: "威信、競争、港と石炭補給基地" },
  { key: 'tools', name: "手段", what: "蒸気船、キニーネ、後装式ライフル、マキシム機関銃" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "ハーバート・スペンサー", y: 1864, what: "「適者生存」" },
  kipling: { who: "ラドヤード・キップリング", y: 1899, what: "「白人の責務」" },
  ferry: { y: 1885, who: "ジュール・フェリー" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "イギリス領インド", where: C("インド", "パキスタン", "バングラデシュ"), seeds: [
    [88.4, 22.6, 1757, "ベンガル(プラッシー)"], [85.5, 25.5, 1765, "ビハール"], [80.3, 13.1, 1792, "カルナータカ"], [76.6, 12.3, 1799, "マイソール"], [78.5, 10.5, 1801, "最南部"],
    [77.2, 28.6, 1803, "デリー"], [72.9, 19.1, 1818, "マラーター諸領"], [78.2, 22.5, 1818, "中央インド"], [74, 26.5, 1818, "ラージプタナ"], [92, 26.2, 1826, "アッサム"],
    [68.4, 25.4, 1843, "シンド"], [74.3, 31.5, 1849, "パンジャーブ"], [75, 34, 1846, "カシミール"], [81, 26.8, 1856, "アワド"], [70, 31, 1849, "辺境"]] },
  { pow: 'br', name: "セイロン", where: C("スリランカ"), seeds: [[79.9, 6.9, 1796, "セイロン"]] },
  { pow: 'br', name: "ビルマ", where: C("ミャンマー"), seeds: [[93.5, 20.2, 1826, "アラカン"], [98.4, 14, 1826, "テナセリム"], [96.2, 16.8, 1852, "下ビルマ"], [96.1, 21.9, 1885, "上ビルマ"], [97, 25.4, 1886, "北部"]] },
  { pow: 'br', name: "マラヤとボルネオ", where: t => ["マレーシア", "シンガポール", "ブルネイ"].includes(t.country), seeds: [[100.3, 5.4, 1786, "ペナン"], [103.8, 1.35, 1819, "シンガポール"], [101.7, 3.1, 1874, "マレー諸州"], [102.5, 5, 1909, "北部諸州"], [113, 3, 1888, "サラワク、ブルネイ、北ボルネオ"]] },
  { pow: 'fr', name: "フランス領インドシナ", where: C("ベトナム", "カンボジア", "ラオス"), seeds: [[106.7, 10.8, 1859, "サイゴン、コーチシナ"], [104.9, 11.6, 1863, "カンボジア"], [107.6, 16.5, 1883, "アンナン"], [105.8, 21, 1884, "トンキン"], [102.6, 18, 1893, "ラオス"]] },
  { pow: 'ot', who: "オランダ", name: "オランダ領東インド", where: C("インドネシア"), seeds: [[106.8, -6.2, 1750, "バタヴィア"], [110.4, -7.5, 1830, "ジャワ(ジャワ戦争後)"], [100.4, -0.9, 1838, "西スマトラ"], [104, -3, 1860, "南スマトラ"],
    [113, -1, 1860, "ボルネオ"], [128, -3.5, 1750, "モルッカ諸島"], [120, -2, 1905, "スラウェシ"], [95.3, 5.4, 1904, "アチェ"], [115.2, -8.5, 1908, "バリ"], [138, -4, 1898, "西ニューギニア"], [121, -9.5, 1910, "小スンダ列島"]] },
  { pow: 'ot', who: "ドイツとイギリス", name: "ニューギニア", where: C("パプアニューギニア"), seeds: [[147, -6, 1884, "ニューギニア"]] },
  { pow: 'ot', who: 'Russia', name: "ロシア領中央アジア", where: C("カザフスタン", "ウズベキスタン", "キルギス", "タジキスタン", "トルクメニスタン"), seeds: [[72, 50, 1822, "カザフ草原"], [76.9, 43.25, 1854, "ヴェルヌイ(アルマティ)"],
    [69.3, 41.3, 1865, "タシケント"], [67, 39.65, 1868, "サマルカンド"], [71.8, 40.4, 1876, "コーカンド"], [68.8, 38.6, 1868, "ブハラ(保護国)"], [61.8, 37.6, 1884, "メルヴ"], [74.6, 42.9, 1867, "キルギス人の地"]] },
  { pow: 'ot', who: 'Russia', name: "ロシア極東", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "アムール川流域"], [131.9, 43.1, 1860, "ウラジオストク"]] },
  { pow: 'ot', who: "日本", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "日本", name: "朝鮮", where: C("北朝鮮", "韓国"), seeds: [[126.98, 37.57, 1905, "朝鮮(1905年に保護国、1910年に併合)"]] },
  { pow: 'ot', who: "アメリカ合衆国", name: "フィリピン", where: C("フィリピン"), seeds: [[121, 14.6, 1898, "フィリピン"]] },
  { pow: 'old', who: "スペイン", name: "スペイン領フィリピン", where: C("フィリピン"), seeds: [[121, 14.6, 1571, "マニラ"]], until: 1898 },
  { pow: 'old', who: "ポルトガル", name: "ポルトガル領ティモール", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "ディリ"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "プラッシー", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "シンガポール", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "香港", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "メーラト、1857年", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "サイゴン", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "タシケント", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "ソウル", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "東インド会社がプラッシーで勝利" },
  { y: 1765, text: "会社がベンガルの徴税権を得る" },
  { y: 1799, text: "マイソールが陥落(ティプー・スルタンが戦死)" },
  { y: 1818, text: "マラーター勢力が敗北" },
  { y: 1825, text: "オランダ支配に対するジャワ戦争(1825~1830年)" },
  { y: 1830, text: "ジャワの強制栽培制度" },
  { y: 1849, text: "イギリスがパンジャーブを併合" },
  { y: 1857, text: "インド大反乱、1857~1858年" },
  { y: 1858, text: "インドの王権統治:ラージ" },
  { y: 1862, text: "フランスがコーチシナを奪う" },
  { y: 1865, text: "ロシアがタシケントを奪う" },
  { y: 1876, text: "ヴィクトリアがインド女帝となる" },
  { y: 1885, text: "イギリスが上ビルマを征服" },
  { y: 1887, text: "フランスがインドシナ連邦を成立させる" },
  { y: 1895, text: "日本が台湾を奪う" },
  { y: 1898, text: "アメリカ合衆国がハワイとフィリピンを奪う" },
  { y: 1910, text: "日本が韓国を併合" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "エジプト、インド、アメリカ合衆国南部", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["エジプト", "インド"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "コンゴ、アマゾン", at: [[23, -2], [-60, -3.1]], cty: ["コンゴ民主共和国"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "ブラジル" },
  { key: 'palm', name: "パーム油", where: "西アフリカ", at: [[7, 6]], cty: ['Nigeria', "ガーナ", "ベナン", "トーゴ", "コートジボワール", "シエラレオネ"] },
  { key: 'sugar', name: 'sugar', where: "キューバ、ハワイ、ジャワ", at: [[-79, 22], [110.4, -7.3]], cty: ["キューバ"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "インドネシア" },
  { key: 'wheat', name: "小麦と牛肉", where: "アルゼンチン、オーストラリア", at: [[-61, -34], [146, -33]], cty: ["アルゼンチン", "ウルグアイ"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "オーストラリア" },
  { key: 'guano', name: "グアノと硝石", where: "ペルー、チリ", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["ペルー", "チリ"] },
  { key: 'minerals', name: "金、ダイヤモンド、銅", where: "南アフリカ、チリ、ザンビア", at: [[28, -26.2], [24.77, -28.74]], cty: ["南アフリカ"] },
];
export const CORE = ['United Kingdom', "フランス", "ドイツ", "ベルギー", "オランダ"];
export const CORE_US = ['NY', 'PA', 'NJ', 'MA', 'CT', 'RI', 'OH', 'MI', 'IL', 'IN', 'WI', 'MD', 'DE', 'NH', 'VT', 'ME'];
export const LONDON = [-0.1, 51.5];
export const EX_T = { first: 0.04, step: 0.1, fly: 0.12, back: 0.8 };   // each commodity's slot in the run; finished goods go back out at 0.8
export const exportU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / ECON.run)); };
export const goodsU = c => smooth(EX_T.back, EX_T.back + 0.1, frac(c / ECON.run));
export const exportNow = c => { const u = frac(c / ECON.run); if (u >= EX_T.back) return null; let k = 0; EXPORTS.forEach((e, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return EXPORTS[k]; };
// shares of world manufacturing output, percent (Bairoch 1982, as tabulated by Paul Kennedy, The Rise and Fall of the
// Great Powers, 1987, table 6). Other historians think Asia's early shares too high, but the direction is not disputed.
export const MFG_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const MFG = {
  china: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2],
  india: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7],
  uk: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5],
  us: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6],
};
export const mfgAt = (k, y) => MFG[k][MFG_YEARS.indexOf(y)];
export const SUEZ = { opened: 1869, shares: 1875, egyptDebt: 1876 };   // Britain bought Egypt's canal shares in 1875; the Caisse de la Dette, 1876
export const KIMBERLEY = 1871, RAND = 1886, DEBEERS = 1888;

// ---------- 6.5 economic imperialism in China: opium in, silver out, the treaty ports, the spheres ----------
export const CHINA = { run: 30, from: 1800, to: 1900 };
export const chinaYear = c => yearOf(c, CHINA.run, CHINA.from, CHINA.to);
// opium chests imported a year: about 4,500 in 1800, about 10,000 in the 1820s, about 40,000 by 1838 (Britannica;
// estimates vary). Drawn one chest per thousand.
export const OPIUM = [[1800, 4500], [1825, 10000], [1838, 40000]];
export const opiumAt = y => y > 1839 ? null : Math.exp(lerpSeries(OPIUM.map(([a, b]) => [a, Math.log(b)]), y));
export const LIN = { y: 1839, chests: 20283, place: "虎門" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "第1", from: 1839, to: 1842, treaty: "南京条約(1842年)" }, { n: "第2", from: 1856, to: 1860, treaty: "天津条約(1858年)、北京条約(1860年)" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "香港" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "広州(広東)", y: 1842, lon: 113.26, lat: 23.13 }, { name: "厦門(アモイ)", y: 1842, lon: 118.08, lat: 24.48 }, { name: "福州", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "寧波", y: 1842, lon: 121.55, lat: 29.87 }, { name: "上海", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "天津", y: 1860, lon: 117.2, lat: 39.13 }, { name: "漢口", y: 1861, lon: 114.3, lat: 30.6 }, { name: "営口(牛荘)", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "イギリス:長江流域", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "フランス:雲南、広西、広州湾", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "ドイツ", name: "ドイツ:山東", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "ロシア:満洲", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "日本", name: "日本:福建", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "インド産アヘンが広東へ、代金は銀で支払い" },
  { y: 1839, text: "林則徐が20,283箱を廃棄" },
  { y: 1840, text: "第1次アヘン戦争(1839~1842年)" },
  { y: 1842, text: "南京条約:香港、5港" },
  { y: 1850, text: "太平天国の乱(1850~1864年)" },
  { y: 1856, text: "第2次アヘン戦争(1856~1860年)" },
  { y: 1860, text: "北京条約:さらに多くの港" },
  { y: 1895, text: "日本が中国に勝利、台湾を割譲" },
  { y: 1898, text: "列強が勢力圏を切り分ける" },
  { y: 1899, text: "アメリカ合衆国の「門戸開放」通牒" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "鉄道、港、鉱山、借款", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "ヨーロッパ人がアメリカ大陸へ", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "インド人と華南の中国人が東南アジア、インド洋沿岸、南太平洋へ", short: "インド人と華南の中国人が東南アジアへ", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "東北アジア人とロシア人が満洲、シベリア、中央アジアへ", short: "満洲、シベリア、中央アジアへ", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "年季契約のインド人", to: "モーリシャス、カリブ海、ナタール、フィジー", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "中国人契約労働者", to: "キューバとペルー", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "イギリスの流刑囚", to: "オーストラリア", y0: 1788, y1: 1868, routes: [
    [[-0.1, 51.5], [-20, 20], [0, -30], [20, -38], [80, -40], [115, -35], [151.2, -33.9]]] },
];
export const CONVICTS = 162000;   // transported to Australia, 1788–1868 (about)
export const CUBA_CHINESE = 125000, PERU_CHINESE = 100000;   // about, 1847–1874
export const INDIAN_INDENTURED = 1.3;   // millions, about (Northrup)
export const MIG = { run: 30 };
export const IRELAND = { c1841: 8175124, c1851: 6552385, died: 1, left: 1 };   // census of Ireland; the famine, 1845–1852: about a million died, a million or more emigrated
export const WORLDPOP = [[1800, 1.0], [1900, 1.6]];   // billions, about (UN estimates)
// 6.7: enclaves (red) and receiving societies' restrictions (blue), each rising in its year
export const ENCLAVES = [
  { key: 'chinatown-san-francisco', name: "チャイナタウン、サンフランシスコ", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "アイルランド系のボストンとニューヨーク", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "ブエノスアイレスのイタリア人", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "ナタールとトリニダードのインド人", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "シンガポールとマラヤの中国人", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "ハワイの日本人", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "中国人排斥法、アメリカ合衆国", y: 1882, lon: -77, lat: 38.9 },
  { name: "白豪主義(移民制限法)", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "プラッシー", 1, -1],
  [1769, "ワットの蒸気機関", 0, -1],
  [1780, "トゥパク・アマル2世", 1, -1],
  [1788, "オーストラリアへの流刑囚", 2, -1],
  [1830, "ジャワの強制栽培制度", 0, -1],
  [1834, "インド人の年季契約", 2, -1],
  [1839, "アヘン戦争", 1, 0],
  [1842, "条約港", 0, 6],
  [1845, "アイルランドの飢饉", 2, -1],
  [1857, "インド大反乱", 1, 0],
  [1858, "ラージ", 1, 9],
  [1869, "スエズ運河", 0, 1],
  [1876, "冷凍船", 0, 1],
  [1882, "中国人排斥法", 2, -1],
  [1884, "ベルリン会議", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "中国の勢力圏", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
