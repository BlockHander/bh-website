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
  { pow: 'mon', name: "格拉納達", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "納瓦拉", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "亞拉岡王國", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "卡斯提亞", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "科西嘉（熱那亞）", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "薩伏依", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "阿爾薩斯", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "弗朗什–孔泰", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "洛林", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "勃艮第", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "普羅旺斯", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "布列塔尼", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "加斯科涅", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "蘇格蘭", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "英格蘭與威爾斯", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "神聖羅馬帝國", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["德國", "奧地利", "捷克", "瑞士", "荷蘭", "比利時", "斯洛維尼亞"].includes(t.country) },
  { pow: 'div', name: "義大利各邦", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "鄂圖曼的魯米利亞與安納托利亞", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["土耳其", "保加利亞", "馬其頓"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "波士尼亞", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "克里米亞", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "敘利亞", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["敘利亞", "黎巴嫩", "約旦"].includes(t.country) },
  { pow: 'ott', name: "阿爾及爾", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "突尼斯", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "一個新君主國", div: "分裂的領地", ott: "鄂圖曼帝國" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "鄂圖曼攻陷君士坦丁堡；百年戰爭結束" },
  { y: 1455, text: "古騰堡《聖經》在美因茨印行（約 1455 年）" },
  { y: 1469, text: "卡斯提爾的伊莎貝拉嫁給亞拉岡的斐迪南" },
  { y: 1477, text: "法國的路易十一取得勃艮第" },
  { y: 1485, text: "亨利七世建立都鐸王朝" },
  { y: 1492, text: "格拉納達陷落；哥倫布為卡斯提爾出航" },
  { y: 1494, text: "法國入侵義大利；《托爾德西利亞斯條約》" },
  { y: 1498, text: "達伽馬經海路抵達印度" },
  { y: 1513, text: "馬基維利撰寫《君王論》" },
  { y: 1517, text: "路德張貼《九十五條論綱》" },
  { y: 1526, text: "鄂圖曼在摩哈赤獲勝" },
  { y: 1534, text: "《至尊法案》：亨利八世成為英國國教會元首" },
  { y: 1555, text: "《奧格斯堡和約》" },
  { y: 1571, text: "鄂圖曼奪取塞浦路斯；勒班陀戰役" },
  { y: 1588, text: "西班牙無敵艦隊失敗" },
  { y: 1598, text: "《南特敕令》" },
  { y: 1603, text: "蘇格蘭的詹姆斯六世成為英格蘭的詹姆斯一世" },
  { y: 1609, text: "阿姆斯特丹銀行成立" },
  { y: 1618, text: "三十年戰爭爆發" },
  { y: 1648, text: "《西發里亞和約》" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "佛羅倫斯", y: 1450, lon: 11.25, lat: 43.77, what: "麥地奇銀行與文藝復興" },
  { key: 'mainz', name: "美因茨", y: 1455, lon: 8.27, lat: 50.0, what: "古騰堡的印刷機（約 1455 年）" },
  { key: 'venice', name: "威尼斯", y: 1494, lon: 12.34, lat: 45.44, what: "阿爾丁印刷所（約 1494 年起）" },
  { key: 'lisbon', name: "里斯本", y: 1497, lon: -9.14, lat: 38.72, what: "達伽馬啟航前往印度，1497 年" },
  { key: 'seville', name: "塞維亞", y: 1503, lon: -5.98, lat: 37.39, what: "貿易署（Casa de Contratación），1503 年" },
  { key: 'rome', name: "羅馬", y: 1506, lon: 12.48, lat: 41.9, what: "新聖彼得大教堂動工，1506 年" },
  { key: 'antwerp', name: "安特衛普", y: 1531, lon: 4.4, lat: 51.22, what: "其新交易所，1531 年" },
  { key: 'london', name: "倫敦", y: 1600, lon: -0.13, lat: 51.5, what: "東印度公司，1600 年" },
  { key: 'amsterdam', name: "阿姆斯特丹", y: 1609, lon: 4.9, lat: 52.37, what: "阿姆斯特丹銀行，1609 年" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "西班牙宗教裁判所", y: 1478, lon: -5.98, lat: 37.39, text: "1478 年應斐迪南與伊莎貝拉之請，由教宗詔書設立；第一個法庭於 1480 年在塞維利亞開庭" },
  { key: 'granada', name: "格拉納達陷落", y: 1492, lon: -3.6, lat: 37.18, text: "西班牙最後一個穆斯林王國覆亡；拒絕受洗的猶太人在同年被驅逐" },
  { key: 'bologna', name: "《博洛尼亞協約》", y: 1516, lon: 11.34, lat: 44.49, text: "教宗利奧十世讓法蘭西斯一世任命法國的主教與修道院長" },
  { key: 'prince', name: "《君王論》", y: 1513, lon: 11.25, lat: 43.77, text: "馬基維利在佛羅倫斯失勢後，寫下他的權力手冊（1532 年出版）" },
  { key: 'supremacy', name: "《至尊法案》", y: 1534, lon: -0.13, lat: 51.5, text: "議會確立亨利八世為英國國教會的最高元首" },
  { key: 'augsburg', name: "《奧格斯堡和約》", y: 1555, lon: 10.9, lat: 48.37, text: "每位德意志君侯為自己的領地選擇路德宗或天主教" },
  { key: 'bodin', name: "博丹的《國家六論》", y: 1576, lon: 2.35, lat: 48.85, text: "讓·博丹界定主權：國家絕對且永久的權力" },
  { key: 'nantes', name: "《南特敕令》", y: 1598, lon: -1.55, lat: 47.22, text: "亨利四世賦予胡格諾派在指定地點的信仰自由" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "佩脫拉克", text: "搜尋失傳拉丁文典籍的詩人與學者" },
  { key: 'schism', a: 1378, b: 1417, name: "大分裂", text: "兩位、後來三位教宗互相對立；於康斯坦茨大公會議結束" },
  { key: 'dome', a: 1420, b: 1436, name: "布魯內萊斯基的穹頂", text: "佛羅倫斯大教堂的穹頂" },
  { key: 'bible', a: 1454, b: 1455, name: "古騰堡《聖經》", text: "歐洲第一部以可動金屬活字印刷的巨著" },
  { key: 'david', a: 1501, b: 1504, name: "米開朗基羅的《大衛》", text: "為佛羅倫斯共和國雕成" },
  { key: 'sistine', a: 1508, b: 1512, name: "西斯汀禮拜堂天頂畫", text: "米開朗基羅為教宗儒略二世所繪" },
  { key: 'utopia', a: 1516, b: 1516, name: "《烏托邦》；希臘文《新約》", text: "湯瑪斯·摩爾的《烏托邦》與伊拉斯謨的希臘文《新約》" },
  { key: 'luther', a: 1517, b: 1521, name: "路德", text: "《九十五條論綱》，1517 年；1521 年被逐出教會" },
  { key: 'trent', a: 1545, b: 1563, name: "特倫托大公會議", text: "天主教會回應新教" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "百年戰爭", text: "英格蘭與法國" },
  { key: 'plague', a: 1347, b: 1351, name: "黑死病", text: "歐洲人口可能有三分之一死亡（估計不一）" },
  { key: 'const', a: 1453, b: 1453, name: "君士坦丁堡陷落", text: "鄂圖曼終結拜占庭帝國" },
  { key: 'columbus', a: 1492, b: 1493, name: "哥倫布", text: "首次橫越大西洋的航行，為卡斯提爾而行" },
  { key: 'italian', a: 1494, b: 1559, name: "義大利戰爭", text: "法國與西班牙爭奪義大利" },
  { key: 'mexico', a: 1519, b: 1521, name: "征服墨西哥", text: "科爾特斯與其原住民盟友攻下特諾奇提特蘭" },
  { key: 'augsburg', a: 1555, b: 1555, name: "《奧格斯堡和約》", text: "德意志君侯選擇其領地的宗教" },
  { key: 'dutch', a: 1568, b: 1648, name: "尼德蘭起義", text: "北尼德蘭脫離西班牙" },
  { key: 'thirty', a: 1618, b: 1648, name: "三十年戰爭", text: "以《西發里亞和約》告終" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "可能有三分之一", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "佩脫拉克", life: '1304–1374', work: "蒐集並抄寫西塞羅的書信；被稱為人文主義之父" },
  { name: "萊奧納爾多·布魯尼", life: "約 1370–1444 年", work: "佛羅倫斯的執政官；著有《佛羅倫斯人民史》；公民人文主義" },
  { name: "萊昂·巴蒂斯塔·阿爾貝蒂", life: '1404–1472', work: "《論繪畫》（1435 年）：透視法的規則" },
  { name: "洛倫佐·瓦拉", life: "約 1407–1457 年", work: "證明《君士坦丁獻土》為偽造（1440 年）" },
  { name: "馬爾西利奧·費奇諾", life: '1433–1499', work: "為麥地奇家族把柏拉圖譯成拉丁文" },
  { name: "皮科·德拉·米蘭多拉", life: '1463–1494', work: "《論人的尊嚴》（1486 年）" },
  { name: "巴爾達薩雷·卡斯蒂廖內", life: '1478–1529', work: "《廷臣論》（1528 年）" },
];
export const ARTISTS = [
  { name: "菲利波·布魯內萊斯基", life: '1377–1446', work: "佛羅倫斯大教堂的穹頂；展示線性透視法（約 1415–1420 年）" },
  { name: "多那太羅", life: "約 1386–1466 年", work: "一座青銅《大衛》，是古代以來第一座獨立站立的裸體雕像" },
  { name: "馬薩喬", life: '1401–1428', work: "《聖三位一體》（約 1427 年），以嚴格的透視法繪成" },
  { name: "李奧納多·達文西", life: '1452–1519', work: "《最後的晚餐》（約 1495–1498 年）" },
  { name: "米開朗基羅", life: '1475–1564', work: "《大衛》（1501–1504 年）；西斯汀禮拜堂天頂畫（1508–1512 年）" },
  { name: "拉斐爾", life: '1483–1520', work: "《雅典學院》（1509–1511 年），為教宗儒略二世所作" },
  { name: "安德烈亞·帕拉迪奧", life: '1508–1580', work: "仿羅馬樣式的別墅；《建築四書》（1570 年）" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "佛羅倫斯", side: 'it', lon: 11.25, lat: 43.77, who: "起源之地" },
  { key: 'n-venice', name: "威尼斯", side: 'it', lon: 12.34, lat: 45.44, who: "印刷商、畫家、阿爾丁印刷所" },
  { key: 'n-rome', name: "羅馬", side: 'it', lon: 12.48, lat: 41.9, who: "文藝復興時期的教宗" },
  { key: 'n-bruges', name: "布魯日", side: 'no', lon: 3.22, lat: 51.21, who: "揚·范艾克（卒於 1441 年）：油畫，細緻入微的細節" },
  { key: 'n-nuremberg', name: "紐倫堡", side: 'no', lon: 11.08, lat: 49.45, who: "阿爾布雷希特·杜勒（1471–1528 年）：雕版畫與木刻版畫" },
  { key: 'n-rotterdam', name: "鹿特丹", side: 'no', lon: 4.48, lat: 51.92, who: "伊拉斯謨（約 1466–1536 年）出生於此" },
  { key: 'n-basel', name: "巴塞爾", side: 'no', lon: 7.59, lat: 47.56, who: "伊拉斯謨的希臘文《新約》，由弗羅本印行，1516 年" },
  { key: 'n-london', name: "倫敦", side: 'no', lon: -0.13, lat: 51.5, who: "湯瑪斯·摩爾，《烏托邦》（1516 年）" },
  { key: 'n-antwerp', name: "安特衛普", side: 'no', lon: 4.4, lat: 51.22, who: "老彼得·布勒哲爾（約 1525–1569 年）：農民生活" },
  { key: 'n-alcala', name: "阿爾卡拉", side: 'no', lon: -3.36, lat: 40.48, who: "西斯內羅斯樞機主教的大學；《康普魯騰多語種聖經》（1514–1517 年印行）" },
  { key: 'n-bordeaux', name: "波爾多", side: 'no', lon: -0.58, lat: 44.84, who: "蒙田，《隨筆集》（1580 年）" },
  { key: 'n-amsterdam', name: "阿姆斯特丹", side: 'no', lon: 4.9, lat: 52.37, who: "林布蘭（1606–1669 年）：光影中的平凡人物" },
];
export const TRAVELS = [
  { key: 'durer', who: "杜勒", text: "從紐倫堡到威尼斯，1494–1495 年（及 1505–1507 年再度前往）", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "伊拉斯謨", text: "義大利，1506–1509 年（1508 年在威尼斯與印刷商阿爾杜斯合作），然後前往倫敦，1509 年", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "德意志印刷商", text: "從萊茵蘭到羅馬附近的蘇比亞科，1465 年：義大利的第一部印刷機", pal: 'blue', u: [0.6, 0.86],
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
export const pressPhase = u => u < 0.18 ? "為活字上墨" : u < 0.32 ? "鋪上紙張" : u < 0.42 ? "把印刷台推進去" : u < 0.62 ? "拉動壓桿" : u < 0.74 ? "把印刷台推出來" : "取起印好的紙張";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "美因茨", y: '1450s', who: "約翰內斯·古騰堡" }, { town: "蘇比亞科", y: '1465', who: "斯韋因海姆與帕納茨，來自德意志" },
  { town: "羅馬", y: '1467', who: "同一組夥伴" }, { town: "威尼斯", y: '1469', who: "施派爾的約翰" },
  { town: "巴黎", y: '1470', who: "索邦大學的一部印刷機" }, { town: "克拉科夫", y: '1473', who: '' },
  { town: "西敏", y: '1476', who: "威廉·卡克斯頓，英格蘭的第一位印刷商" }, { town: "里斯本", y: '1489', who: '' },
];
export const PRINT = { bible: "約 1455 年", towns: "約 240 至 270", copies: "超過 20 百萬", impressions: "1,500 至 3,600", caxtonChaucer: "約 1476 年" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "磁羅盤", from: "中國(約 1100 年已用於海上)", use: "任何天氣下都有的航向" },
  { key: 'rudder', name: "船尾舵", from: "最先出現於中國；約 1200 年時傳到北歐", use: "在船尾操控龐大的船身" },
  { key: 'lateen', name: "三角帆裝", from: "印度洋與地中海", use: "可以更貼近風向航行的三角帆" },
  { key: 'astrolabe', name: "星盤與象限儀", from: "希臘天文學，繼而伊斯蘭天文學", use: "太陽或北極星的高度：即緯度" },
  { key: 'portolan', name: "波特蘭海圖", from: "地中海的製圖師，自 1200 年代末起", use: "海岸、港口與羅盤方位" },
  { key: 'guns', name: "火砲與火藥", from: "火藥來自中國；歐洲鑄造大砲", use: "海上與攻擊要塞時的火力" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "巴爾托洛梅烏·迪亞士", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "繞過好望角",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "克里斯多福·哥倫布", pow: "卡斯提亞", side: 'ib', years: '1492–1493', y: 1492, what: "抵達加勒比海，原本是向西航行前往亞洲",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "約翰·卡博特", pow: "英國", side: 'at', years: '1497', y: 1497, what: "抵達紐芬蘭或布雷頓角",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "瓦斯科·達伽馬", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "繞過非洲航向印度的卡利卡特",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "佩德羅·阿爾瓦雷斯·卡布拉爾", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "原本駛向印度，卻在巴西登陸",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "斐迪南·麥哲倫與胡安·塞巴斯蒂安·埃爾卡諾", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "第一次環繞世界的航行",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "雅克·卡蒂埃", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "駛入聖勞倫斯河",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "亨利·哈德遜", pow: "荷蘭東印度公司", side: 'at', years: '1609', y: 1609, what: "尋找通往亞洲的航道;沿哈德遜河上溯",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "伊斯帕尼奧拉島與古巴", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["古巴", "海地", "多明尼加", "牙買加", "波多黎各"].includes(t.country) },
  { side: 'ib', name: "新西班牙", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["瓜地馬拉", "薩爾瓦多", "宏都拉斯", "尼加拉瓜", "哥斯大黎加", "巴拿馬"].includes(t.country) },
  { side: 'ib', name: "秘魯", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["秘魯", "厄瓜多", "玻利維亞", "哥倫比亞", "委內瑞拉"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "拉普拉塔河地區", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "菲律賓", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "佛羅里達", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "新法蘭西", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "維吉尼亞", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "新英格蘭", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "新尼德蘭", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "荷屬爪哇", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "埃爾米納", y: 1482, lon: -1.35, lat: 5.1 }, { name: "羅安達", y: 1576, lon: 13.2, lat: -8.8 }, { name: "莫三比克", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "果阿", y: 1510, lon: 73.8, lat: 15.5 }, { name: "麻六甲", y: 1511, lon: 102.25, lat: 2.2 }, { name: "荷莫茲", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "澳門", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "英國東印度公司", y: 1600 }, { name: "荷蘭東印度公司(VOC)", y: 1602 }, { name: "荷蘭西印度公司", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "番茄", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "馬鈴薯", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "馬", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "豬", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "玉米", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "天花", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "火雞", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "里斯本", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "塞維亞", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "安特衛普", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "阿姆斯特丹", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "倫敦", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "布里斯托", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "威尼斯", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "熱那亞", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "可能高達 90%", within: "約一個世紀", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "中西非（羅安達）", to: "巴西（薩爾瓦多）", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "貝寧灣", to: "巴西（伯南布哥）", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "黃金海岸（埃爾米納）", to: "西屬美洲（卡塔赫納）", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "塞內甘比亞", to: "加勒比海（伊斯帕尼奧拉島）", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "巴西的蔗糖海岸", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "西屬加勒比海", d0: 1510, seed: [-70, 19], where: t => ["古巴", "海地", "多明尼加", "牙買加", "波多黎各"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["冬季穀物（小麥或黑麥）", "春季作物（大麥、燕麥、豌豆、蠶豆）", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "複式簿記", when: "義大利商人；1494 年由盧卡·帕喬利印行" },
  { name: "麥地奇銀行", when: "1397–1494 年，分行從倫敦遍及羅馬" },
  { name: "富格爾商行", when: "奧格斯堡；雅各布·富格爾（1459–1525 年）借款給哈布斯堡家族" },
  { name: "安特衛普交易所", when: "其新建的交易所大樓，1531 年" },
  { name: "英國東印度公司", when: "1600 年特許設立" },
  { name: "荷蘭東印度公司", when: "1602 年特許設立；其股票在阿姆斯特丹交易" },
  { name: "阿姆斯特丹銀行", when: "1609 年創立" },
];
export const ECON = { priceRise: "大約六倍", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "二十幾歲中期" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "重新發現的古典文本", sub: "佩脫拉克的搜尋；1453 年後的希臘學者" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "富裕而互相競爭的城邦", sub: "贊助者：麥地奇家族、教宗" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "印刷術", sub: "美因茨，1450 年代" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "香料貿易的中間商", sub: "威尼斯與穆斯林商人賺取了利潤" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "新君主國互相競爭", sub: "黃金、榮耀、上帝" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "船隻與儀器", sub: "卡拉維爾帆船、羅盤、星盤、火砲" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "文藝復興", sub: "人文主義；藝術中的自然主義" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "大航海時代", sub: "航行、帝國、貿易" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "宗教改革", sub: "基督教人文主義者以希臘文閱讀《聖經》，並批評教會" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "世俗的國家觀念", sub: "馬基維利、博丹" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "哥倫布大交換", sub: "作物、動物、疾病" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "大西洋奴隸貿易", sub: "為了種植園" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "權力轉向大西洋", sub: "安特衛普、阿姆斯特丹、倫敦" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
