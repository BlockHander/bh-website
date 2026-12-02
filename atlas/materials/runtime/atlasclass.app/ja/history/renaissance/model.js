// Renaissance and exploration, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s unless said). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1648 };
export const EXAM = '10–15%';

// ---------- the cover and 1.5: Europe year by year on the europe map ----------
// pow: mon the new monarchies (red: Spain, France, England, Portugal); div the divided lands (blue: the Holy Roman
// Empire's many states and the Italian states); ott the Ottoman Empire (dark). Each region spreads from its seed between
// d0 and d1. Regions are modern countries cut by [lon, lat] boxes: a schematic of rule, not a survey. The first rule
// that holds a tile owns it, so the small regions come before the country that contains them.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const FR = (f) => t => t.country === 'France' && f(t), ES = f => t => t.country === 'Spain' && f(t), UK = f => t => t.country === 'United Kingdom' && f(t);
export const RULE = [
  // Spain: Castile and Aragon joined by the marriage of Isabella and Ferdinand (1469; Ferdinand king of Aragon 1479)
  { pow: 'mon', name: "グラナダ", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "ナバラ", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "アラゴン連合王国", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "カスティーリャ", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "コルシカ（ジェノヴァ領）", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "サヴォワ", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "アルザス", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "フランシュ＝コンテ", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "ロレーヌ", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "ブルゴーニュ", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "プロヴァンス", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "ブルターニュ", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "ガスコーニュ", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "スコットランド", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "イングランドとウェールズ", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "神聖ローマ帝国", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["ドイツ", "オーストリア", "チェコ", "スイス", "オランダ", "ベルギー", "スロベニア"].includes(t.country) },
  { pow: 'div', name: "イタリアの国々", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "オスマン帝国のルメリアとアナトリア", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["トルコ", "ブルガリア", "マケドニア"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "ボスニア", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "クリミア", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "シリア", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["シリア", "レバノン", "ヨルダン"].includes(t.country) },
  { pow: 'ott', name: "アルジェ", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "チュニス", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "新しい君主国", div: "分裂した土地", ott: "オスマン帝国" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "オスマン帝国がコンスタンティノープルを奪う。百年戦争が終わる" },
  { y: 1455, text: "グーテンベルク聖書がマインツで印刷される（1455年頃）" },
  { y: 1469, text: "カスティーリャのイサベルがアラゴンのフェルナンドと結婚する" },
  { y: 1477, text: "フランスのルイ十一世がブルゴーニュを奪う" },
  { y: 1485, text: "ヘンリー七世がテューダー朝を開く" },
  { y: 1492, text: "グラナダが陥落する。コロンブスがカスティーリャのために出航する" },
  { y: 1494, text: "フランスがイタリアに侵攻する。トルデシリャス条約" },
  { y: 1498, text: "ダ・ガマが海路でインドに到達する" },
  { y: 1513, text: "マキャヴェリが『君主論』を書く" },
  { y: 1517, text: "ルターが九十五か条の論題を掲げる" },
  { y: 1526, text: "オスマン帝国がモハーチで勝つ" },
  { y: 1534, text: "国王至上法：ヘンリー八世がイングランド国教会の首長になる" },
  { y: 1555, text: "アウクスブルクの和議" },
  { y: 1571, text: "オスマン帝国がキプロスを奪う。レパント" },
  { y: 1588, text: "スペイン無敵艦隊が敗れる" },
  { y: 1598, text: "ナントの勅令" },
  { y: 1603, text: "スコットランドのジェームズ六世がイングランドのジェームズ一世になる" },
  { y: 1609, text: "アムステルダム銀行が設立される" },
  { y: 1618, text: "三十年戦争が始まる" },
  { y: 1648, text: "ウェストファリア条約" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "フィレンツェ", y: 1450, lon: 11.25, lat: 43.77, what: "メディチ家の銀行とルネサンス" },
  { key: 'mainz', name: "マインツ", y: 1455, lon: 8.27, lat: 50.0, what: "グーテンベルクの印刷機（1455年頃）" },
  { key: 'venice', name: "ヴェネツィア", y: 1494, lon: 12.34, lat: 45.44, what: "アルド印刷所（1494年頃から）" },
  { key: 'lisbon', name: "リスボン", y: 1497, lon: -9.14, lat: 38.72, what: "ダ・ガマがインドへ出航、1497年" },
  { key: 'seville', name: "セビーリャ", y: 1503, lon: -5.98, lat: 37.39, what: "通商院、1503年" },
  { key: 'rome', name: "ローマ", y: 1506, lon: 12.48, lat: 41.9, what: "新サン・ピエトロの着工、1506年" },
  { key: 'antwerp', name: "アントワープ", y: 1531, lon: 4.4, lat: 51.22, what: "その新しい取引所、1531年" },
  { key: 'london', name: "ロンドン", y: 1600, lon: -0.13, lat: 51.5, what: "東インド会社、1600年" },
  { key: 'amsterdam', name: "アムステルダム", y: 1609, lon: 4.9, lat: 52.37, what: "アムステルダム銀行、1609年" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "スペイン異端審問", y: 1478, lon: -5.98, lat: 37.39, text: "フェルナンドとイサベルの要請により教皇勅書で設置、1478年。最初の法廷はセビリャで開かれた、1480年" },
  { key: 'granada', name: "グラナダの陥落", y: 1492, lon: -3.6, lat: 37.18, text: "スペイン最後のイスラームの王国が陥落する。洗礼を拒んだユダヤ人は同じ年に追放される" },
  { key: 'bologna', name: "ボローニャ協約", y: 1516, lon: 11.34, lat: 44.49, text: "教皇レオ十世が、フランソワ一世にフランスの司教と大修道院長の任命を認める" },
  { key: 'prince', name: "『君主論』", y: 1513, lon: 11.25, lat: 43.77, text: "フィレンツェで官職を失ったマキャヴェリが、権力の手引書を書く（1532年印刷）" },
  { key: 'supremacy', name: "国王至上法", y: 1534, lon: -0.13, lat: 51.5, text: "議会がヘンリー八世をイングランド国教会の最高首長とする" },
  { key: 'augsburg', name: "アウクスブルクの和議", y: 1555, lon: 10.9, lat: 48.37, text: "ドイツの各君主が、自領についてルター派かカトリックかを選ぶ" },
  { key: 'bodin', name: "ボダンの『国家六書』", y: 1576, lon: 2.35, lat: 48.85, text: "ジャン・ボダンが主権を定義する。国家の絶対的で永続的な権力" },
  { key: 'nantes', name: "ナントの勅令", y: 1598, lon: -1.55, lat: 47.22, text: "アンリ四世が、ユグノーに定められた場所での信仰の自由を認める" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "ペトラルカ", text: "失われたラテン語の文献を探し求めた詩人・学者" },
  { key: 'schism', a: 1378, b: 1417, name: "教会大分裂", text: "二人、次いで三人の対立教皇。コンスタンツ公会議で終結" },
  { key: 'dome', a: 1420, b: 1436, name: "ブルネレスキのドーム", text: "フィレンツェ大聖堂のドーム" },
  { key: 'bible', a: 1454, b: 1455, name: "グーテンベルク聖書", text: "ヨーロッパで金属の活字によって印刷された最初の大著" },
  { key: 'david', a: 1501, b: 1504, name: "ミケランジェロの『ダヴィデ』", text: "フィレンツェ共和国のために彫られた" },
  { key: 'sistine', a: 1508, b: 1512, name: "システィーナ礼拝堂の天井画", text: "教皇ユリウス二世のためにミケランジェロが描いた" },
  { key: 'utopia', a: 1516, b: 1516, name: "『ユートピア』。ギリシャ語新約聖書", text: "トマス・モアの『ユートピア』とエラスムスのギリシャ語新約聖書" },
  { key: 'luther', a: 1517, b: 1521, name: "ルター", text: "九十五か条の論題、1517年。破門、1521年" },
  { key: 'trent', a: 1545, b: 1563, name: "トリエント公会議", text: "カトリック教会がプロテスタントに応える" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "百年戦争", text: "イングランドとフランス" },
  { key: 'plague', a: 1347, b: 1351, name: "黒死病", text: "おそらくヨーロッパの人々の三分の一が死亡（推計は分かれる）" },
  { key: 'const', a: 1453, b: 1453, name: "コンスタンティノープルの陥落", text: "オスマン帝国がビザンツ帝国を終わらせる" },
  { key: 'columbus', a: 1492, b: 1493, name: "コロンブス", text: "カスティーリャのための、大西洋を渡る最初の航海" },
  { key: 'italian', a: 1494, b: 1559, name: "イタリア戦争", text: "フランスとスペインがイタリアをめぐって戦う" },
  { key: 'mexico', a: 1519, b: 1521, name: "メキシコの征服", text: "コルテスと先住民の同盟者がテノチティトランを奪う" },
  { key: 'augsburg', a: 1555, b: 1555, name: "アウクスブルクの和議", text: "ドイツの諸侯が自領の宗教を選ぶ" },
  { key: 'dutch', a: 1568, b: 1648, name: "オランダ独立戦争", text: "北ネーデルラントがスペインから離脱する" },
  { key: 'thirty', a: 1618, b: 1648, name: "三十年戦争", text: "ウェストファリア条約で終結" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "おそらく三分の一", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "ペトラルカ", life: '1304–1374', work: "キケロの書簡を集めて書き写した。人文主義の父と呼ばれる" },
  { name: "レオナルド・ブルーニ", life: "1370年頃–1444年", work: "フィレンツェの書記官長。『フィレンツェ国民史』。市民的人文主義" },
  { name: "レオン・バッティスタ・アルベルティ", life: '1404–1472', work: "『絵画論』（1435年）：遠近法の規則" },
  { name: "ロレンツォ・ヴァッラ", life: "1407年頃–1457年", work: "コンスタンティヌスの寄進状が偽造であることを証明（1440年）" },
  { name: "マルシリオ・フィチーノ", life: '1433–1499', work: "メディチ家のためにプラトンをラテン語に翻訳した" },
  { name: "ピコ・デッラ・ミランドラ", life: '1463–1494', work: "『人間の尊厳についての演説』（1486年）" },
  { name: "バルダッサーレ・カスティリオーネ", life: '1478–1529', work: "『宮廷人』（1528年）" },
];
export const ARTISTS = [
  { name: "フィリッポ・ブルネレスキ", life: '1377–1446', work: "フィレンツェ大聖堂のドーム。線遠近法を示した（1415–1420年頃）" },
  { name: "ドナテッロ", life: "1386年頃–1466年", work: "古代以来初めての自立した裸体像、青銅の『ダヴィデ』" },
  { name: "マサッチョ", life: '1401–1428', work: "『聖三位一体』（1427年頃）。厳密な遠近法で描かれた" },
  { name: "レオナルド・ダ・ヴィンチ", life: '1452–1519', work: "『最後の晩餐』（1495–1498年頃）" },
  { name: "ミケランジェロ", life: '1475–1564', work: "『ダヴィデ』（1501–1504年）。システィーナ礼拝堂の天井画（1508–1512年）" },
  { name: "ラファエロ", life: '1483–1520', work: "『アテネの学堂』（1509–1511年）、教皇ユリウス二世のため" },
  { name: "アンドレア・パラーディオ", life: '1508–1580', work: "ローマの様式による別荘。『建築四書』（1570年）" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "フィレンツェ", side: 'it', lon: 11.25, lat: 43.77, who: "始まりの地" },
  { key: 'n-venice', name: "ヴェネツィア", side: 'it', lon: 12.34, lat: 45.44, who: "印刷業者、画家、アルド印刷所" },
  { key: 'n-rome', name: "ローマ", side: 'it', lon: 12.48, lat: 41.9, who: "ルネサンスの教皇たち" },
  { key: 'n-bruges', name: "ブルッヘ", side: 'no', lon: 3.22, lat: 51.21, who: "ヤン・ファン・エイク（1441年没）：油彩画、細密な観察による描写" },
  { key: 'n-nuremberg', name: "ニュルンベルク", side: 'no', lon: 11.08, lat: 49.45, who: "アルブレヒト・デューラー（1471–1528年）：エングレーヴィングと木版画" },
  { key: 'n-rotterdam', name: "ロッテルダム", side: 'no', lon: 4.48, lat: 51.92, who: "エラスムス（1466年頃–1536年）はここで生まれた" },
  { key: 'n-basel', name: "バーゼル", side: 'no', lon: 7.59, lat: 47.56, who: "エラスムスのギリシャ語新約聖書、フローベン印刷、1516年" },
  { key: 'n-london', name: "ロンドン", side: 'no', lon: -0.13, lat: 51.5, who: "トマス・モア『ユートピア』（1516年）" },
  { key: 'n-antwerp', name: "アントワープ", side: 'no', lon: 4.4, lat: 51.22, who: "大ピーテル・ブリューゲル（1525年頃–1569年）：農民の暮らし" },
  { key: 'n-alcala', name: "アルカラ", side: 'no', lon: -3.36, lat: 40.48, who: "シスネロス枢機卿の大学。コンプルテンセ多言語聖書（1514–1517年印刷）" },
  { key: 'n-bordeaux', name: "ボルドー", side: 'no', lon: -0.58, lat: 44.84, who: "モンテーニュ『エセー』（1580年）" },
  { key: 'n-amsterdam', name: "アムステルダム", side: 'no', lon: 4.9, lat: 52.37, who: "レンブラント（1606–1669年）：光と影のなかの普通の人々" },
];
export const TRAVELS = [
  { key: 'durer', who: "デューラー", text: "ニュルンベルクからヴェネツィアへ、1494–1495年（そして再び1505–1507年）", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "エラスムス", text: "イタリア、1506–1509年（1508年にヴェネツィアで印刷業者アルドゥスとともに）、それからロンドンへ、1509年", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "ドイツの印刷業者", text: "ライン地方から、ローマ近郊のスビアコへ、1465年：イタリア最初の印刷機", pal: 'blue', u: [0.6, 0.86],
    pts: [[8.27, 50.0], [8.6, 47.4], [9.6, 45.5], [11.2, 43.8], [13.1, 41.92]] },
];
export const travelU = (c, i) => { const [a, b] = TRAVELS[i].u; return smooth(a, b, frac(c / RUN)); };
export const travelWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const travelNow = c => { const u = frac(c / RUN); let k = 0; TRAVELS.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return TRAVELS[k]; };
export const ERASMUS = { folly: 1511, greekNT: 1516 };

// ---------- 1.4 printing: a hand press, one impression per cycle ----------
// phases of a cycle (fractions): ink the type, lay the sheet, run the bed in, pull the bar, run out, lift the sheet
export const PRESS = { cycle: 10, run: 40 };
export const pressU = c => frac(c / PRESS.cycle);
export const pressPhase = u => u < 0.18 ? "活字にインクをつける" : u < 0.32 ? "紙をのせる" : u < 0.42 ? "台を押し入れる" : u < 0.62 ? "棒を引く" : u < 0.74 ? "台を押し出す" : "刷った紙を持ち上げる";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "マインツ", y: '1450s', who: "ヨハネス・グーテンベルク" }, { town: "スビアコ", y: '1465', who: "ドイツから来たスウェインハイムとパンナルツ" },
  { town: "ローマ", y: '1467', who: "同じ共同経営者たち" }, { town: "ヴェネツィア", y: '1469', who: "シュパイアーのヨハン" },
  { town: "パリ", y: '1470', who: "ソルボンヌの印刷機" }, { town: "クラクフ", y: '1473', who: '' },
  { town: "ウェストミンスター", y: '1476', who: "ウィリアム・キャクストン、イングランド最初の印刷業者" }, { town: "リスボン", y: '1489', who: '' },
];
export const PRINT = { bible: "1455年頃", towns: "約240〜270", copies: "20百万以上", impressions: "1,500〜3,600", caxtonChaucer: "1476年頃" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "磁気コンパス", from: "中国（1100年ごろまでに海上で使用）", use: "どんな天気でも針路がわかる" },
  { key: 'rudder', name: "船尾舵", from: "最初は中国。北ヨーロッパには1200年頃まで", use: "大きな船体を船尾から操る" },
  { key: 'lateen', name: "ラティーン帆の装備", from: "インド洋と地中海", use: "風上により近く帆走できる三角帆" },
  { key: 'astrolabe', name: "アストロラーベと四分儀", from: "ギリシャの、そしてイスラームの天文学", use: "太陽または北極星の高さ：緯度" },
  { key: 'portolan', name: "ポルトラーノ海図", from: "地中海の海図制作者、1200年代後半から", use: "海岸、港、羅針方位" },
  { key: 'guns', name: "大砲と火薬", from: "火薬は中国から。ヨーロッパでは鋳造砲", use: "海上と要塞に対する火力" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "バルトロメウ・ディアス", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "喜望峰を回る",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "クリストファー・コロンブス", pow: "カスティーリャ", side: 'ib', years: '1492–1493', y: 1492, what: "アジアを目指して西へ進み、カリブ海に到達",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "ジョン・カボット", pow: "イギリス", side: 'at', years: '1497', y: 1497, what: "ニューファンドランドまたはケープブレトンに到達",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "ヴァスコ・ダ・ガマ", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "アフリカを回ってインドのカリカットへ航海",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "ペドロ・アルヴァレス・カブラル", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "インドを目指して、ブラジルに上陸",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "フェルディナンド＝マゼランとフアン＝セバスティアン＝エルカーノ", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "最初の世界周航",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "ジャック・カルティエ", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "セントローレンス川をさかのぼる",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "ヘンリー＝ハドソン", pow: "オランダ東インド会社", side: 'at', years: '1609', y: 1609, what: "アジアへの航路を探してハドソン川をさかのぼる",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "イスパニョーラ島とキューバ", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["キューバ", "ハイチ", "ドミニカ共和国", "ジャマイカ", "プエルトリコ"].includes(t.country) },
  { side: 'ib', name: "ヌエバ・エスパーニャ", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["グアテマラ", "エルサルバドル", "ホンジュラス", "ニカラグア", "コスタリカ", "パナマ"].includes(t.country) },
  { side: 'ib', name: "ペルー", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["ペルー", "エクアドル", "ボリビア", "コロンビア", "ベネズエラ"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "ラプラタ川流域", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "フィリピン", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "フロリダ", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "ヌーベルフランス", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "バージニア", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "ニューイングランド", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "ニューネーデルラント", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "オランダ領ジャワ", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "エルミナ", y: 1482, lon: -1.35, lat: 5.1 }, { name: "ルアンダ", y: 1576, lon: 13.2, lat: -8.8 }, { name: "モザンビーク", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "ゴア", y: 1510, lon: 73.8, lat: 15.5 }, { name: "マラッカ", y: 1511, lon: 102.25, lat: 2.2 }, { name: "ホルムズ", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "マカオ", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "イギリス東インド会社", y: 1600 }, { name: "オランダ東インド会社（VOC）", y: 1602 }, { name: "オランダ西インド会社", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "トマト", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "ジャガイモ", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "馬", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "ブタ", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "トウモロコシ", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "天然痘", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "七面鳥", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "リスボン", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "セビーリャ", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "アントワープ", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "アムステルダム", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "ロンドン", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "ブリストル", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "ヴェネツィア", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "ジェノヴァ", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "おそらく90パーセント", within: "約一世紀", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "中西部アフリカ（ルアンダ）", to: "ブラジル（サルヴァドール）", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "ベニン湾", to: "ブラジル（ペルナンブーコ）", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "黄金海岸（エルミナ）", to: "スペイン領アメリカ（カルタヘナ）", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "セネガンビア", to: "カリブ海（イスパニョーラ島）", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "ブラジルの砂糖海岸", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "スペイン領カリブ海", d0: 1510, seed: [-70, 19], where: t => ["キューバ", "ハイチ", "ドミニカ共和国", "ジャマイカ", "プエルトリコ"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["冬穀物（小麦またはライ麦）", "春作物（大麦、カラス麦、エンドウ、ソラマメ）", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "複式簿記", when: "イタリアの商人。ルカ・パチョーリが印刷、1494年" },
  { name: "メディチ銀行", when: "1397–1494年、ロンドンからローマまで支店があった" },
  { name: "フッガー商会", when: "アウクスブルク。ヤーコプ・フッガー（1459–1525年）がハプスブルク家に貸し付けた" },
  { name: "アントワープの取引所", when: "その新しい取引所の建物、1531年" },
  { name: "イギリス東インド会社", when: "1600年に特許" },
  { name: "オランダ東インド会社", when: "1602年に特許。その株はアムステルダムで取引された" },
  { name: "アムステルダム銀行", when: "1609年に創設" },
];
export const ECON = { priceRise: "約六倍", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "二十代半ば" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "古典の文献の再発見", sub: "ペトラルカの探索。1453年以後のギリシャ人学者" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "豊かで、競い合う都市国家", sub: "パトロン：メディチ家、教皇たち" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "印刷術", sub: "マインツ、1450年代" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "香辛料貿易の仲介商人", sub: "ヴェネツィアとムスリムの商人が利益を取った" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "新しい君主国が競い合う", sub: "黄金、栄光、神" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "船と器具", sub: "カラベル船、羅針盤、アストロラーベ、大砲" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "ルネサンス", sub: "人文主義。芸術における自然主義" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "大航海時代", sub: "航海、帝国、貿易" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "宗教改革", sub: "キリスト教的人文主義者が聖書をギリシャ語で読み、教会を批判する" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "世俗的な国家観", sub: "マキャヴェリ、ボダン" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "コロンブス交換", sub: "作物、動物、病気" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "大西洋奴隷貿易", sub: "プランテーションのために" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "権力が大西洋へ移る", sub: "アントワープ、アムステルダム、ロンドン" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
