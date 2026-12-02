// Age of Reformation, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard textbook
// chronology. The Thirty Years' War's toll: Britannica ("The Thirty Years' War and the Peace of Westphalia": a fall of
// 15–20 percent, from about 20 million to 16 or 17 million). Witch trials: Brian Levack, The Witch-Hunt in Early Modern
// Europe, 3rd ed. (2006): about 90,000 prosecutions and 45,000 executions, about three-quarters of the accused women.
// Luther in print: Mark U. Edwards Jr., Printing, Propaganda, and Martin Luther (1994). The territories are schematic:
// the official faith of each ruler, by modern country and a few lines of latitude and longitude, each spreading from a
// seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1648, examShare: '10–15%' };
export const TOPICS = [
  ['2.1', "16世紀・17世紀の課題と展開の背景"], ['2.2', "ルターとプロテスタント宗教改革"],
  ['2.3', "プロテスタント改革の継続"], ['2.4', "宗教戦争"], ['2.5', "カトリック改革"],
  ['2.6', "16世紀の社会と政治"], ['2.7', "16世紀の美術：マニエリスムとバロック美術"],
  ['2.8', "宗教改革の時代と宗教戦争における因果関係"],
];

// ---------- the dates the pages quote ----------
export const LUTHER = { born: 1483, theses: 1517, leipzig: 1519, treatises: 1520, bull: 1520, excommunicated: 1521, worms: 1521, testament: 1522, bible: 1534, married: 1525, died: 1546 };
export const GERMANY = { peasants: [1524, 1525], twelveArticles: 1525, confession: 1530, schmalkaldic: 1531, war: [1546, 1547], muhlberg: 1547, augsburg: 1555 };
export const SWISS = { zurich: 1523, kappel: 1531, marburg: 1529, institutes: 1536, geneva: 1541, ordinances: 1541, servetus: 1553, calvinDied: 1564, grebel: 1525, schleitheim: 1527, munster: [1534, 1535] };
export const ENGLAND = { supremacy: 1534, dissolution: [1536, 1541], prayerBook: 1549, mary: [1553, 1558], settlement: 1559, articles: 1563, scotland: 1560, tyndale: 1526, kingJames: 1611 };
export const FRANCE = { placards: 1534, vassy: 1562, wars: [1562, 1598], bartholomew: 1572, henrys: [1585, 1589], henry4: 1589, converts: 1593, nantes: 1598, henry4Died: 1610 };
export const HABSBURG = { charlesEmperor: 1519, charlesAbdicates: 1556, spain: 1516, pavia: 1525, mohacs: 1526, sackRome: 1527, vienna: 1529, cateau: 1559, lepanto: 1571, armada: 1588, portugal: [1580, 1640] };
export const DUTCH = { revolt: 1568, brill: 1572, utrecht: 1579, abjuration: 1581, truce: [1609, 1621], recognized: 1648 };
export const POLAND = { warsaw: 1573 };
export const THIRTY = { prague: 1618, whiteMountain: 1620, danish: [1625, 1629], restitution: 1629, gustavus: 1630, breitenfeld: 1631, lutzen: 1632, nordlingen: 1634, praguePeace: 1635, france: 1635, rocroi: 1643, westphalia: 1648 };
export const CATHOLIC = { consilium: 1537, ursulines: 1535, jesuits: 1540, inquisition: 1542, index: 1559, tridentineIndex: 1564, teresa: 1562, xavier: 1542, japan: 1549, gesu: 1584 };
export const SOCIETY = { pizan: 1405, malleus: 1486, carolina: 1532, poorLaw: 1601, bruegel: 1559 };
export const ART = [
  { key: 'parmigianino', who: "パルミジャニーノ", what: "長い首の聖母", when: "1535〜1540年頃", style: 'Mannerist' },
  { key: 'greco', who: "エル・グレコ", what: "オルガス伯の埋葬", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "カラヴァッジョ", what: "聖マタイの召命", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "アルテミジア・ジェンティレスキ", what: "ホロフェルネスの首を切るユディト", when: "1620年頃", style: 'Baroque' },
  { key: 'rubens', who: "ピーテル・パウル・ルーベンス", what: "マリー・ド・メディシスの生涯連作", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "ジャン・ロレンツォ・ベルニーニ", what: "サン・ピエトロ大聖堂のバルダッキーノ", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "ジャン・ロレンツォ・ベルニーニ", what: "聖テレサの法悦", when: '1647–1652', style: 'Baroque' },
];
export const art = k => ART.find(a => a.key === k);

// ---------- the war's toll in the Holy Roman Empire (Britannica), and the witch trials (Levack) ----------
export const TOLL = { before: 20, after: [16, 17], pct: [15, 20] };   // million people; percent
export const WITCH = { peak: [1580, 1650], tried: 90000, executed: 45000, women: 0.75, oldExecuted: 60000 };
export const PRINT = { rivals: 17, span: [1518, 1525] };   // Edwards: Luther's German works outnumbered those of the next 17 publicists combined

// ---------- the map tiles ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
const sparse = t => (t.r + 2 * t.c) % 3 === 0;   // every third tile: a mixed land (nobles, towns, pockets), drawn scattered
const westGer = t => t.lon < 8.6 && t.lat < 52.6;   // the Rhineland prince-bishops: Cologne, Trier, Mainz, Münster
const transyl = t => t.country === 'Romania' && t.lat >= 45.6 && t.lon < 25.8;
const crimea = t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5;
const palat = t => t.country === 'Germany' && IN(t, 7.5, 8.95, 49, 50.1);
const franche = t => t.country === 'France' && IN(t, 5.2, 7.2, 46.2, 47.9);
const milan = t => t.country === 'Italy' && IN(t, 8.5, 10.4, 44.7, 46.6);
const naples = t => t.country === 'Italy' && ((t.lat < 41.9 && t.lon > 13.3) || (t.lat < 41.2 && t.lon > 12.5) || t.lat < 38.4 || (t.lon < 10 && t.lat < 41.4));   // with Sicily and Sardinia
const royalHungary = t => ["スロバキア", "クロアチア"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "プロテスタント", title: "プロテスタント諸教会", sub: "1517年から地域ごとに確立" },
  cath: { name: "カトリック", title: "カトリック教会", sub: "1500年の西方キリスト教世界全体" },
  orth: { name: "正教会", title: "正教会キリスト教", sub: "モスクワ国家と、オスマン帝国支配下のキリスト教徒" },
  islam: { name: "ムスリム", title: "オスマン帝国とイスラーム教徒の地域", sub: "スルタンの帝国と北アフリカ" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "ザクセンとドイツ北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "プロイセン公領", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "チューリヒ、ベルン、バーゼル、ジュネーヴ", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "リヴォニア(リガ、タリン)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("エストニア", "ラトビア") },
  { creed: 'prot', name: "スウェーデンとフィンランド", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("スウェーデン", "フィンランド") },
  { creed: 'prot', name: "ヴュルテンベルクとプファルツ", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "イングランドとウェールズ", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "デンマークとノルウェー", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("デンマーク", "ノルウェー") },
  { creed: 'prot', name: "スコットランド", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "オランダ共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("オランダ") },
  { creed: 'prot', name: "ボヘミア", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "オーストリアの貴族", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "ユグノーのフランス", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "ポーランドとリトアニアの貴族", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "リトアニア"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "トランシルヴァニアとハンガリー東部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "西方キリスト教世界", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "ポルトガル", 'France', 'Italy', 'Belgium', "オランダ", "アイルランド", 'Germany', 'Austria', 'Switzerland', 'Czechia', "スロバキア", 'Poland', "リトアニア", "ラトビア", "エストニア", 'United Kingdom', "デンマーク", "ノルウェー", "スウェーデン", "フィンランド", "クロアチア", "スロベニア", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "正教会の地域", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "ベラルーシ", 'Ukraine', 'Moldova', 'Romania', "ブルガリア", "セルビア", "マケドニア", 'Greece', "モンテネグロ", "ジョージア", "アルメニア", "キプロス", "北キプロス"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "イスラーム教徒の地域", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "アルバニア", "ボスニア・ヘルツェゴビナ", "コソボ", "モロッコ", 'Algeria', "チュニジア", "シリア", "レバノン", "ヨルダン", "イラク", 'Iran', "アゼルバイジャン", "カザフスタン"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "ローマ", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "ヴィッテンベルク", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "チューリヒ", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "ジュネーヴ", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "トリエント", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "アウクスブルク", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "ミュンスター", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "ハプスブルク", title: "ハプスブルク家領", sub: "カール5世の相続領、皇帝1519〜1556年" },
  fra: { name: 'France', title: "フランス王国", sub: "ヴァロワ朝の王たち、ハプスブルク家の敵対者" },
  ott: { name: "オスマン", title: "オスマン帝国", sub: "スレイマン1世、スルタン1520〜1566年" },
};
export const RULE = [
  { pow: 'hab', name: "オーストリア（ハプスブルク家の世襲領）", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "スロベニア") },
  { pow: 'hab', name: "ブルゴーニュ公国のネーデルラント", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("オランダ", 'Belgium') },
  { pow: 'hab', name: "フランシュ＝コンテ", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "スペイン、ナポリ、シチリア、サルデーニャ", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "ボヘミアと王領ハンガリー", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "ミラノ", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "ブルターニュ", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "アナトリア、トラキア、ギリシア、ブルガリア", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "ブルガリア", "マケドニア"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "セルビア、ボスニア、アルバニア", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("セルビア", "コソボ", "ボスニア・ヘルツェゴビナ", "アルバニア", "モンテネグロ") },
  { pow: 'ott', name: "クリミア(属国のハン国)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "ワラキアとモルダヴィア(属国)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "東アナトリアとシリア", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "シリア", "レバノン", "ヨルダン"].includes(t.country) },
  { pow: 'ott', name: "アルジェ", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "ロドス島", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "ハンガリー中部", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "イラク", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("イラク") },
  { pow: 'ott', name: "トランシルヴァニア（属国）", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "ヴォルムス", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "皇帝の前のルター" },
  { key: 'pavia', name: "パヴィア", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "カール5世の軍がフランソワ1世を捕らえる" },
  { key: 'mohacs', name: "モハーチ", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "スレイマンがハンガリー軍を撃破する" },
  { key: 'rome', name: "ローマ", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "カール5世の給料未払いの軍がこの都市を略奪する" },
  { key: 'vienna', name: "ウィーン", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "オスマン軍の包囲が失敗する" },
];
export const ctxEvent = y => { let e = null; for (const v of CTX_SITES) if (v.y <= y + 1e-6) e = v; return e; };
export const ruledNow = (pow, y) => RULE.filter(r => r.pow === pow && r.d0 > CTX.from && r.d0 <= y).map(r => r.name);

// ---------- 2.2 Luther: the indulgence, the theses, the press ----------
export const PRESS = { run: 24, coins: 3, sheets: 6 };   // three coins drop each run; the press pulls a sheet every 4 s
export const coinU = (c, k) => frac(PRESS.coins * c / PRESS.run + k / PRESS.coins);
export const pullU = c => frac(PRESS.sheets * c / PRESS.run);
export const sheetU = (c, k) => frac(c / PRESS.run + k / PRESS.sheets);
// the year shown: 1517 → 1525 over the run, the pamphlets multiplying
export const pressYear = c => LUTHER.theses + (PRINT.span[1] - LUTHER.theses) * arc(frac(c / PRESS.run), 0.04, 0.85, 0.92);
export const DOCTRINE = [
  { key: 'faith', name: "信仰のみによる救い", old: "信仰と善行、秘跡とともに" },
  { key: 'scripture', name: "聖書のみ", old: "聖書と教会の伝統。教皇と公会議が解釈する" },
  { key: 'priesthood', name: "万人祭司", old: "特別に選ばれ、恵みを仲介する司祭" },
  { key: 'sacraments', name: "二つの秘跡：洗礼と聖餐", old: "七つの秘跡" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "ルター派", title: "ルター派の教会", sub: "ドイツ、スカンディナヴィア、バルト地域" },
  ref: { name: "改革派", title: "改革派（カルヴァン派）の教会", sub: "チューリヒとジュネーヴから外へ" },
  ang: { name: "英国国教会", title: "イングランド国教会", sub: "君主が最高統治者" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "ザクセンとドイツ北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "プロイセン公領", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "リヴォニア", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("エストニア", "ラトビア") },
  { br: 'lut', name: "スウェーデンとフィンランド", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("スウェーデン", "フィンランド") },
  { br: 'lut', name: "ヴュルテンベルク", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "デンマークとノルウェー", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("デンマーク", "ノルウェー") },
  { br: 'ref', name: "チューリヒ、ベルン、バーゼル、ジュネーヴ", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "トランシルヴァニアとハンガリー東部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "ポーランドとリトアニアの貴族", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "リトアニア"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "フランスのユグノー", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "スコットランド", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "プファルツ", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "オランダ共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("オランダ") },
  { br: 'ang', name: "イングランドとウェールズ", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "ヴィッテンベルク", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "チューリヒ", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "最初の成人洗礼", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "シュライトハイム", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "ミュンスター", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "ジュネーヴ", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "エディンバラ", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "ワルシャワ", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "ハプスブルク", title: "ハプスブルク家領", sub: "スペイン系とオーストリア系の分家。カトリックの統一の擁護者" },
  dut: { name: "オランダ", title: "オランダ共和国", sub: "1568年からフェリペ2世に対して反乱、1648年に独立" },
  ott: { name: "オスマン", title: "オスマン帝国", sub: "陸と海でハプスブルク家と交戦" },
};
export const WAR_RULE = [
  { side: 'hab', name: "スペイン、ナポリ、シチリア、サルデーニャ、ミラノ", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "スペイン領ネーデルラントとフランシュ＝コンテ", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "北ネーデルラント", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("オランダ") },
  { side: 'hab', name: "ポルトガル", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("ポルトガル") },
  { side: 'hab', name: "オーストリア、ボヘミア、王領ハンガリー", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "スロベニア", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "ネーデルラント連邦共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("オランダ") },
  { side: 'ott', name: "オスマン帝国の領土", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "ブルガリア", "マケドニア", "セルビア", "コソボ", "ボスニア・ヘルツェゴビナ", "アルバニア", "モンテネグロ", "シリア", "レバノン", "ヨルダン", "イラク"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "キプロス", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("キプロス", "北キプロス") },
  { side: 'ott', name: "チュニス", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("チュニジア") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "ヴァシー", lon: 4.95, lat: 48.5, win: null, war: "フランスの宗教戦争", note: "ギーズ公の兵が礼拝中のユグノーを殺害する。フランスの宗教戦争が始まる" },
  { key: 'heiligerlee', y: 1568, name: "ヘイリヘルレー", lon: 7.0, lat: 53.15, win: 'pro', war: "オランダ独立戦争", note: "ナッサウ公ルイの反乱軍がスペイン軍を破る：オランダ独立戦争の最初の勝利" },
  { key: 'lepanto', y: 1571, name: "レパント", lon: 21.0, lat: 38.25, win: 'cat', war: "ハプスブルク＝オスマン戦争", note: "スペインとヴェネツィアが率いる神聖同盟のガレー船団がオスマン艦隊を壊滅させる" },
  { key: 'bartholomew', y: 1572, name: "聖バルテルミーの日", lon: 2.35, lat: 48.86, win: null, war: "フランスの宗教戦争", note: "宮廷にあおられたカトリックの暴徒が、パリで、のちには地方でユグノーを虐殺する" },
  { key: 'armada', y: 1588, name: "無敵艦隊", lon: 1.6, lat: 50.9, win: 'pro', war: "英西戦争", note: "フェリペ2世の艦隊は軍をイングランドに運ぶのに失敗し、帰路のスコットランドとアイルランドの沖で難破する" },
  { key: 'nantes', y: 1598, name: "ナント", lon: -1.55, lat: 47.22, win: null, war: "フランスの宗教戦争", note: "アンリ4世の勅令が、ユグノーに一定の場所と城塞都市での礼拝の自由を認める" },
  { key: 'prague', y: 1618, name: "プラハ", lon: 14.42, lat: 50.09, win: null, war: "三十年戦争", note: "ボヘミアのプロテスタント貴族が、皇帝の代官二人とその書記官をプラハ城の窓から投げ落とす：反乱が始まる" },
  { key: 'whitemountain', y: 1620, name: "白山", lon: 14.32, lat: 50.08, win: 'cat', war: "三十年戦争", note: "皇帝とカトリック連盟の軍がボヘミアの反乱軍を壊滅させる。ボヘミアは再びカトリックにされる" },
  { key: 'lutter', y: 1626, name: "ルッター", lon: 10.27, lat: 51.98, win: 'cat', war: "三十年戦争", note: "ティリーのカトリック連盟軍がデンマークのクリスチャン4世を破る" },
  { key: 'breitenfeld', y: 1631, name: "ブライテンフェルト", lon: 12.37, lat: 51.4, win: 'pro', war: "三十年戦争", note: "カトリックのフランスから一部資金を得たスウェーデンのグスタフ・アドルフが、ティリーを敗走させる" },
  { key: 'lutzen', y: 1632, name: "リュッツェン", lon: 12.14, lat: 51.24, win: 'pro', war: "三十年戦争", note: "スウェーデン軍はヴァレンシュタインを破るが、グスタフ・アドルフは戦死する" },
  { key: 'nordlingen', y: 1634, name: "ネルトリンゲン", lon: 10.49, lat: 48.85, win: 'cat', war: "三十年戦争", note: "スペイン軍と皇帝軍がスウェーデン軍を壊滅させる。フランスは1635年に公然と参戦する" },
  { key: 'rocroi', y: 1643, name: "ロクロワ", lon: 4.52, lat: 49.93, win: 'pro', war: "仏西戦争", note: "カトリックのフランスがスペイン歩兵を破る：カトリックの大国がハプスブルク家を打ち負かす" },
  { key: 'westphalia', y: 1648, name: "ウェストファリア", lon: 7.85, lat: 52.12, win: null, war: "三十年戦争", note: "ミュンスターとオスナブリュックで調印された条約が、三十年戦争と八十年戦争を終わらせる" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "1545年12月13日", closed: "1563年12月4日" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "パウルス3世" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "ユリウス3世" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "ピウス4世" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "聖書と伝統。ラテン語のウルガタ訳聖書が公認の聖書" },
  { s: 6, y: 1547.03, name: "義認：神の恵みによって、信仰において受け取られ、善行において実現される" },
  { s: 7, y: 1547.17, name: "七つの秘跡" },
  { s: 13, y: 1551.78, name: "聖餐：全実体変化" },
  { s: 22, y: 1562.7, name: "ミサは犠牲" },
  { s: 23, y: 1563.54, name: "司祭を養成するため、すべての司教区に神学校を置く" },
  { s: 25, y: 1563.92, name: "煉獄、聖人、聖像、免罪符（売買の悪用は非難された）" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["アジア（ゴア1542年、日本1549年）", "アメリカ大陸", "プロテスタントのヨーロッパ"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "冬：屋内での糸紡ぎと脱穀" }, { a: 1.2, b: 2, name: "四旬節の前の謝肉祭" }, { a: 2, b: 3.4, name: "四旬節：断食、祝宴なし" },
  { a: 3.4, b: 5.5, name: "復活祭と種まき" }, { a: 5.5, b: 6, name: "聖ヨハネ祭前夜（夏至祭）のかがり火" }, { a: 6, b: 7, name: "干し草づくり" },
  { a: 7, b: 9, name: "収穫" }, { a: 9, b: 10.5, name: "収穫の祝宴と教区の守護聖人の祝日" }, { a: 10.5, b: 12, name: "待降節、そしてクリスマス" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "第一身分：聖職者", n: 2, note: "教会裁判所、十分の一税、多くの税の免除" },
  { key: 'nobles', name: "第二身分：貴族", n: 4, note: "土地、爵位、官職、直接税の免除" },
  { key: 'commons', name: "第三身分：それ以外のすべての人々", n: 9, note: "農民（大多数）、職人、商人：税を払った" },
];

// ---------- 2.7 art: Renaissance balance, Mannerist distortion, Baroque drama ----------
export const ARTS = { run: 24 };
export const stretch = c => sweep(c, 1, 1.55, ARTS.run);   // the Mannerist figure elongates and returns
export const twist = c => sweep(c, 0, 0.9, ARTS.run);       // and twists
export const rise = c => arc(frac(c / ARTS.run), 0.05, 0.6, 0.9);   // the baldachin's canopy comes down onto its columns

// ---------- 2.8 causation: causes, the Reformation, its effects ----------
export const CAUSE = { run: 24, pulses: 3 };
// col: 0 the long-term causes, 1 the break, 2 the effects, 3 the outcome. kind: 'rel' (red) religious, 'pol' (blue) political and economic
export const NODES = [
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "教会の腐敗", note: "免罪符、聖職売買、不在で世俗的な聖職者、ルネサンスの教皇たち" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "キリスト教人文主義", note: "エラスムスのギリシア語新約聖書（1516年）：原典へ帰れ" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "印刷機", note: "安価なパンフレットと各国語の聖書が思想を急速に広めた" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "諸侯の野心", note: "教会領、収入、そして皇帝と教皇からの独立" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "ハプスブルク家の敵対者", note: "フランスとオスマン帝国のせいで、カール5世はルター派を叩き潰せなかった" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "ルターの決別、1517〜1521年", note: "論題、1520年の三つの論文、ヴォルムス帝国議会" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "国家教会", note: "諸侯、王、都市参事会が宗教を掌握する" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "急進派と反乱", note: "再洗礼派。ドイツ農民戦争、1524〜1525年" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "カトリック改革", note: "トリエントとイエズス会：分裂を固定した刷新" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "宗教戦争", note: "フランス、ネーデルラント、三十年戦争" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "ウェストファリア、1648年", note: "主権国家。ひとつのキリスト教世界という理想の終わり" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
