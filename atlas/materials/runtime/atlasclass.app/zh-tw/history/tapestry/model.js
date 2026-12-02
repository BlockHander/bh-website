// The global tapestry, c. 1200–1450: every date, ruler, state and region the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Regions are drawn on the hex maps as
// rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a schematic of who ruled where, not a
// survey. A state's tiles can spread from a seed between two dates (d0 at the seed, d1 at `far` degrees from it).
// Dates are Britannica's unless noted; "c." dates are traditional or disputed and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1200, to: 1450 };
export const EXAM = '8–10%';

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
// each rule may carry cs (the countries it can hold) and bb ([lon0, lon1, lat0, lat1]), so a map's tiles are sorted
// against fifty rules quickly (pass, below)
const tag = (f, cs, bb) => Object.assign(f, cs && { cs: new Set(cs) }, bb && { bb });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat), null, [Math.min(...poly.map(p => p[0])), Math.max(...poly.map(p => p[0])), Math.min(...poly.map(p => p[1])), Math.max(...poly.map(p => p[1]))]);
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r, null, [lon - 3 * r, lon + 3 * r, lat - r, lat + r]);
const is = (c, f) => tag(t => t.country === c && f(t), [c], f.bb);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]),
  fs.every(f => f.bb) && [Math.min(...fs.map(f => f.bb[0])), Math.max(...fs.map(f => f.bb[1])), Math.min(...fs.map(f => f.bb[2])), Math.max(...fs.map(f => f.bb[3]))]);
// a quick test a tile must pass before a rule's own
export const pass = (w, t) => (!w.cs || w.cs.has(t.country)) && (!w.bb || (t.lon >= w.bb[0] && t.lon <= w.bb[1] && t.lat >= w.bb[2] && t.lat <= w.bb[3]));

// ---------- the period's events, by region (ea East Asia, di Dar al-Islam, sa South and Southeast Asia, am the Americas,
// af Africa, eu Europe). c: the date is approximate or traditional ----------
export const EVENTS = [
  { y: 1204, r: 'eu', short: "第四次十字軍", text: "第四次十字軍洗劫君士坦丁堡" },
  { y: 1206, r: 'ea', short: "成吉思汗", text: "鐵木真被擁立為蒙古人的成吉思汗" },
  { y: 1206, r: 'sa', short: "德里蘇丹國", text: "古突卜丁·艾貝克建立德里蘇丹國" },
  { y: 1212, r: 'di', short: "拉斯納瓦斯", text: "基督教諸王在拉斯納瓦斯擊敗阿爾摩哈德王朝" },
  { y: 1215, r: 'eu', short: "大憲章", text: "貴族迫使約翰王接受《大憲章》" },
  { y: 1215, r: 'ea', short: "中都", text: "蒙古人攻占金朝首都中都(北京)" },
  { y: 1219, r: 'di', short: "花剌子模", text: "蒙古人入侵花剌子模(1219–1221)" },
  { y: 1220, r: 'am', c: 1, short: "馬雅潘", text: "馬雅潘成為馬雅人的首要城市" },
  { y: 1227, r: 'ea', short: "西夏", text: "蒙古人滅西夏;成吉思汗去世" },
  { y: 1234, r: 'ea', short: "金朝滅亡", text: "金朝亡於蒙古人" },
  { y: 1235, r: 'af', c: 1, short: "松迪亞塔", text: "松迪亞塔·凱塔擊敗蘇蘇並建立馬利" },
  { y: 1236, r: 'di', short: "哥多華", text: "卡斯提爾攻占哥多華" },
  { y: 1237, r: 'ea', short: "高麗大藏經", text: "高麗開始雕刻高麗大藏經" },
  { y: 1248, r: 'di', short: "塞維亞", text: "卡斯提爾攻占塞維亞;伊比利亞的穆斯林勢力縮至格拉納達" },
  { y: 1250, r: 'di', short: "馬木路克", text: "馬木路克軍人在埃及奪權" },
  { y: 1258, r: 'di', short: "巴格達", text: "旭烈兀洗劫巴格達;最後一位哈里發被殺" },
  { y: 1260, r: 'di', short: "艾因賈魯特", text: "馬木路克在艾因賈魯特擊敗蒙古人" },
  { y: 1270, r: 'af', short: "所羅門王朝", text: "葉庫諾·阿姆拉克建立衣索比亞的所羅門王朝" },
  { y: 1271, r: 'ea', short: "元", text: "忽必烈宣布建立元朝" },
  { y: 1274, r: 'ea', short: "日本,1274", text: "蒙古對日本的入侵失敗" },
  { y: 1279, r: 'ea', short: "宋亡", text: "最後的南宋軍隊在崖山被消滅" },
  { y: 1281, r: 'ea', short: "日本,1281", text: "颱風摧毀蒙古對日本的第二次入侵" },
  { y: 1288, r: 'ea', short: "白藤江", text: "大越在白藤江擊敗蒙古人" },
  { y: 1290, r: 'eu', short: "驅逐", text: "愛德華一世將猶太人逐出英格蘭" },
  { y: 1291, r: 'di', short: "阿克", text: "馬木路克攻占阿卡,十字軍最後的據點" },
  { y: 1293, r: 'sa', short: "滿者伯夷", text: "拉登·維查耶在爪哇建立滿者伯夷" },
  { y: 1293, r: 'ea', short: "大運河", text: "大運河通到元朝首都大都" },
  { y: 1295, r: 'di', short: "合贊", text: "伊兒汗合贊改信伊斯蘭教" },
  { y: 1297, r: 'sa', short: "帕賽", text: "帕賽的穆斯林統治者馬立克·薩利赫去世" },
  { y: 1299, r: 'di', c: 1, short: "奧斯曼", text: "奧斯曼在安那托利亞的國家:最早的鄂圖曼人" },
  { y: 1310, r: 'sa', short: "馬立克·卡弗爾", text: "德里的軍隊向南襲擊至馬杜賴(1310–1311)" },
  { y: 1313, r: 'di', short: "月即別", text: "月即別使伊斯蘭教成為金帳汗國的信仰" },
  { y: 1315, r: 'ea', short: 'exams', text: "元朝恢復科舉考試" },
  { y: 1324, r: 'af', short: 'hajj', text: "曼薩·穆薩前往麥加途中抵達開羅" },
  { y: 1325, r: 'am', c: 1, short: "特諾奇提特蘭", text: "墨西卡人建立特諾奇提特蘭" },
  { y: 1326, r: 'di', short: "布爾薩", text: "鄂圖曼人攻占布爾薩" },
  { y: 1331, r: 'af', short: "基爾瓦", text: "伊本·巴圖塔造訪斯瓦希里海岸的基爾瓦" },
  { y: 1336, r: 'sa', short: "毗奢耶那伽羅", text: "哈里哈拉與布卡建立毗奢耶那伽羅" },
  { y: 1336, r: 'ea', short: "足利", text: "日本的足利幕府開始" },
  { y: 1337, r: 'eu', short: "百年戰爭", text: "英格蘭與法國展開百年戰爭" },
  { y: 1347, r: 'eu', short: "黑死病", text: "黑死病傳入歐洲(1347–1351)" },
  { y: 1347, r: 'sa', short: "巴曼尼", text: "巴曼尼蘇丹國在德干脫離獨立" },
  { y: 1350, r: 'am', c: 1, short: "卡霍基亞", text: "卡霍基亞大致被廢棄" },
  { y: 1352, r: 'af', short: "伊本·巴圖塔", text: "伊本·巴圖塔造訪馬利(1352–1353)" },
  { y: 1354, r: 'di', short: "加利波利", text: "鄂圖曼人在加利波利進入歐洲" },
  { y: 1368, r: 'ea', short: "明", text: "朱元璋建立明朝;元朝逃離" },
  { y: 1370, r: 'di', short: "帖木兒", text: "帖木兒成為中亞的主人" },
  { y: 1378, r: 'eu', short: "大分裂", text: "天主教會大分裂:對立的教宗(1378–1417)" },
  { y: 1381, r: 'eu', short: "農民起義", text: "英格蘭的農民起義" },
  { y: 1389, r: 'di', short: "科索沃", text: "鄂圖曼人在科索沃擊敗塞爾維亞人" },
  { y: 1390, r: 'af', c: 1, short: "剛果", text: "剛果王國建立" },
  { y: 1392, r: 'ea', short: "朝鮮", text: "李成桂建立朝鮮王朝" },
  { y: 1398, r: 'sa', short: "帖木兒在德里", text: "帖木兒洗劫德里" },
  { y: 1400, r: 'sa', c: 1, short: "麻六甲", text: "拜里迷蘇剌建立麻六甲" },
  { y: 1402, r: 'di', short: "安卡拉", text: "帖木兒在安卡拉擊敗鄂圖曼人" },
  { y: 1405, r: 'ea', short: "鄭和", text: "鄭和首次下西洋(1405–1433)" },
  { y: 1421, r: 'ea', short: "北京", text: "明朝首都遷往北京" },
  { y: 1428, r: 'am', short: "三方同盟", text: "特諾奇提特蘭組成三方同盟" },
  { y: 1431, r: 'sa', c: 1, short: "吳哥", text: "阿瑜陀耶洗劫吳哥" },
  { y: 1433, r: 'af', short: "廷巴克圖", text: "圖阿雷格襲擊者從馬利手中奪取廷巴克圖" },
  { y: 1438, r: 'am', c: 1, short: "帕查庫特克", text: "帕查庫特克展開印加的征服" },
  { y: 1441, r: 'am', c: 1, short: "馬雅潘陷落", text: "馬雅潘被摧毀" },
  { y: 1443, r: 'ea', short: "諺文", text: "世宗大王的學者們創制諺文" },
  { y: 1450, r: 'af', c: 1, short: "大辛巴威", text: "大辛巴威被廢棄" },
  { y: 1470, r: 'am', c: 1, short: "奇穆", text: "印加征服奇穆" },
  { y: 1493, r: 'am', short: "瓦伊納·卡帕克", text: "瓦伊納·卡帕克使印加帝國達到極盛" },
  { y: 1502, r: 'am', short: "蒙特蘇馬二世", text: "蒙特蘇馬二世成為墨西卡人的統治者" },
];
export const eventIn = (r, y) => { let e = null; for (const v of EVENTS) if ((!r || r.includes(v.r)) && v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- who ruled where, by the faith of the rulers: islam, asian (Buddhist, Hindu or Confucian), christ, mongol
// (Mongol rulers before they turned Muslim), local (rulers of local faiths). The first rule that holds for a tile at a
// year wins, so conquests come first. Shared by the cover (all of Afro-Eurasia), 1.2 (Dar al-Islam), 1.3 (South and
// Southeast Asia) and 1.5 (Africa); each colours the faiths its own way. r: a region a scene may leave out. ----------
export const FAITH = { islam: "穆斯林統治者", asian: "佛教、印度教或儒家統治者", christ: "基督教統治者", mongol: "蒙古統治者(改信伊斯蘭教之前)", local: "信奉地方宗教的統治者" };
const EUROPE = ["挪威", "瑞典", "芬蘭", "愛沙尼亞", "拉脫維亞", 'United Kingdom', "愛爾蘭", "丹麥", "德國", "波蘭", "荷蘭", "比利時",
  "盧森堡", "法國", "捷克", "奧地利", "瑞士", "義大利", "斯洛維尼亞", "克羅埃西亞", "波士尼亞與赫塞哥維納", "塞爾維亞", "蒙特內哥羅", "科索沃", "阿爾巴尼亞",
  "馬其頓", "希臘", "保加利亞", "羅馬尼亞", "摩爾多瓦", "匈牙利", "斯洛伐克", "賽普勒斯", "北賽普勒斯", "喬治亞", "亞美尼亞", "西班牙", "葡萄牙", "白俄羅斯", "烏克蘭"];
const HORDE = any(is("哈薩克", t => t.lon < 75 && t.lat > 45.5), is('Russia', t => t.lon > 38 && t.lon < 75 && (t.lat < 52 || (t.lat < 56.5 && t.lon > 46 && t.lon < 53))), is("烏克蘭", t => t.lat < 47.5));
const IBERIA_S = tag(t => t.lat < 39.3, ["西班牙", "葡萄牙"]);
const CRUSADER = [[34.75, 32.0], [35.1, 32.0], [35.3, 33.1], [35.95, 34.6], [36.1, 35.6], [36.5, 36.3], [36.3, 36.6], [35.7, 36.6], [35.7, 35.6], [35.6, 34.5], [35.1, 33.1], [34.7, 32.3]];
const BAHMANI = [[73.2, 18.6], [74.5, 20.0], [77.5, 20.2], [79.8, 19.6], [81.0, 17.6], [79.5, 16.2], [77.5, 15.7], [75.2, 15.7], [73.8, 16.4], [73.3, 17.3]];
const MEWAR = [[73.0, 24.0], [73.4, 25.8], [75.0, 25.9], [75.6, 24.6], [74.6, 23.7]];
export const RULERS = [
  { key: 'constantinople', f: 'christ', where: near(28.97, 41.01, 0.7) },                                              // Byzantine to 1453
  { key: 'trebizond', f: 'christ', where: is("土耳其", t => t.lat > 40.2 && t.lon > 37.5 && t.lon < 41.8) },           // the empire of Trebizond, 1204–1461
  { key: 'ottomanEurope', f: 'islam', seed: [26.67, 40.41], d0: 1354, d1: 1430, far: 6.5,                                 // from Gallipoli, 1354
    where: any(C("保加利亞", "馬其頓", "科索沃"), is("希臘", t => t.lat > 39), is("土耳其", t => t.lon < 29.6 && t.lat > 40.4), is("塞爾維亞", t => t.lat < 43.6)) },
  { key: 'crusader', f: 'christ', b: 1291, where: P(CRUSADER) },                                                        // the crusader coast, to the fall of Acre
  { key: 'cilicia', f: 'christ', b: 1375, where: is("土耳其", t => t.lat > 36.5 && t.lat < 38.3 && t.lon > 33.8 && t.lon < 36.4) },   // Armenian Cilicia, to 1375
  { key: 'anatoliaWest', f: 'islam', seed: [31.2, 39.3], d0: 1280, d1: 1340, far: 3.8, where: is("土耳其", t => t.lon < 31) },   // Turkish beyliks take Byzantine Anatolia
  { key: 'byzantium', f: 'christ', where: is("土耳其", t => t.lon < 31 || (t.lon < 29.6 && t.lat > 40.4)) },
  { key: 'anatolia', f: 'islam', where: C("土耳其") },                                                                  // Seljuks of Rum, then beyliks and Ottomans
  { key: 'granada', f: 'islam', where: is("西班牙", t => t.lat < 37.7 && t.lon > -5.4 && t.lon < -1.9) },               // the Nasrid kingdom, 1232–1492
  { key: 'reconquista', f: 'christ', seed: [-3.7, 40.0], d0: 1212, d1: 1250, far: 4.8, where: IBERIA_S },
  { key: 'andalus', f: 'islam', where: IBERIA_S },
  { key: 'lithuania', f: 'local', b: 1387, where: C("立陶宛") },                                                    // pagan grand dukes, to 1387
  { key: 'volga', f: 'islam', b: 1236, where: is('Russia', t => t.lat > 52 && t.lat < 56.5 && t.lon > 46 && t.lon < 53) },   // Volga Bulgaria, Muslim since the 900s
  { key: 'horde', f: 'mongol', a: 1237, b: 1313, where: HORDE },                                                        // the Golden Horde, until Özbeg made Islam its faith
  { key: 'hordeIslam', f: 'islam', a: 1313, where: HORDE },
  { key: 'rus', f: 'christ', where: is('Russia', t => t.lon < 60) },
  { key: 'europe', f: 'christ', where: C(...EUROPE) },
  { key: 'mongolCA', f: 'mongol', seed: [68.3, 42.85], d0: 1219, d1: 1222, far: 10, b: 1330,                            // from Otrar, 1219; the Chagatai khans turned Muslim c. 1330
    where: any(C("烏茲別克", "塔吉克", "吉爾吉斯"), is("哈薩克", t => t.lat <= 45.5 && t.lon < 75)) },
  { key: 'mongolIran', f: 'mongol', seed: [61.8, 37.6], d0: 1220, d1: 1240, far: 12, b: 1295, where: C('Iran', "土庫曼", "阿富汗", "亞塞拜然") },
  { key: 'mongolIraq', f: 'mongol', a: 1258, b: 1295, where: C("伊拉克") },
  { key: 'islamCore', f: 'islam', where: any(C('Iran', "伊拉克", "阿富汗", "亞塞拜然", "土庫曼", "烏茲別克", "塔吉克", "吉爾吉斯", "巴基斯坦", "敘利亞",
    "約旦", "黎巴嫩", "以色列", "巴勒斯坦", "沙烏地阿拉伯", "葉門", "阿曼", "阿拉伯聯合大公國", "卡達", "科威特", "巴林", "埃及", "摩洛哥", "突尼西亞"),
    is("哈薩克", t => t.lat <= 45.5 && t.lon < 75), is("阿爾及利亞", t => t.lat > 28), is("利比亞", t => t.lat > 28), is("西撒哈拉", t => t.lat > 24)) },
  { key: 'nubiaNorth', f: 'islam', a: 1320, where: is("蘇丹", t => t.lat > 16) },                                      // Makuria under a Muslim king from c. 1320
  { key: 'nubia', f: 'christ', where: is("蘇丹", t => t.lat > 12.5) },
  { key: 'adal', f: 'islam', where: any(C("吉布地", "索馬利蘭", "索馬利亞"), is("衣索比亞", t => t.lon > 41.5 && t.lat > 7)) },   // Ifat, then Adal
  { key: 'ethiopia', f: 'christ', where: any(C("厄利垂亞"), is("衣索比亞", t => t.lat > 8)) },
  { key: 'swahili', f: 'islam', where: any(near(40.12, -3.22, 0.75), near(39.67, -4.05, 0.75), near(39.2, -6.16, 0.75), near(39.51, -8.96, 0.85), near(41.1, -2.1, 0.6), near(34.8, -20.2, 0.75)) },
  { key: 'mali', f: 'islam', seed: [-8.4, 11.4], d0: 1235, d1: 1300, far: 9.5,
    where: tag(t => t.lat > 10.3 && t.lat < 17.5 && t.lon < 0.8, ["馬利", "塞內加爾", "甘比亞", "茅利塔尼亞", "幾內亞", 'Guinea-Bissau', "布吉納法索", "尼日"]) },
  { key: 'kanem', f: 'islam', where: any(is("查德", t => t.lat > 12 && t.lat < 16.5 && t.lon < 19.5), is("尼日", t => t.lon > 11 && t.lat > 12.5 && t.lat < 15.5), is('Nigeria', t => t.lon > 11.5 && t.lat > 10.5), is("喀麥隆", t => t.lat > 10.5)) },
  { key: 'hausa', f: 'islam', a: 1360, where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("尼日", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },   // Kano's rulers Muslim from Yaji (1349–1385)
  { key: 'hausaCities', f: 'local', where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("尼日", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },
  { key: 'greatZimbabwe', f: 'local', seed: [30.93, -20.27], d0: 1220, d1: 1290, far: 4.5, b: 1450,
    where: any(is("辛巴威", t => t.lat < -17.6), is("波札那", t => t.lon > 26.5 && t.lat > -22.5), is("莫三比克", t => t.lon < 33.4 && t.lat < -18 && t.lat > -22.5), is("南非", t => t.lat > -23 && t.lon > 29)) },
  { key: 'mutapa', f: 'local', seed: [31.0, -16.6], d0: 1430, d1: 1450, far: 3.5, where: any(is("辛巴威", t => t.lat >= -18.5), is("莫三比克", t => t.lon < 34 && t.lat > -18.5 && t.lat < -15)) },
  { key: 'kongo', f: 'local', seed: [14.25, -6.27], d0: 1390, d1: 1430, far: 3.5, where: any(is("安哥拉", t => t.lat > -9.5 && t.lon < 17), is("剛果民主共和國", t => t.lon < 16.5 && t.lat < -4), is("剛果", t => t.lat < -4)) },
  { key: 'benin', f: 'local', where: is('Nigeria', t => t.lon > 5 && t.lon < 6.8 && t.lat > 5.7 && t.lat < 7.4) },     // Edo kingdom of Benin
  { key: 'ife', f: 'local', where: any(is('Nigeria', t => t.lon > 2.7 && t.lon <= 5 && t.lat > 7 && t.lat < 9), is("貝南", t => t.lon > 2.4 && t.lat > 7.5 && t.lat < 9)) },   // Ife and the Yoruba towns
  // South Asia
  { key: 'bahmani', f: 'islam', a: 1347, where: is("印度", P(BAHMANI)) },
  { key: 'vijayanagara', f: 'asian', seed: [76.46, 15.33], d0: 1336, d1: 1380, far: 7.5, where: is("印度", t => t.lat < 16.2) },
  { key: 'mewarLate', f: 'asian', a: 1326, where: is("印度", P(MEWAR)) },                                             // Mewar regained Chittor c. 1326
  { key: 'kashmir', f: 'islam', a: 1339, where: tag(t => t.lat > 32.8 && t.lon > 73.5 && t.lon < 77.5, ["印度", "巴基斯坦"]) },
  { key: 'delhiSouth', f: 'islam', a: 1310, b: 1336, where: is("印度", t => t.lat < 21.5 && t.lon < 81.5) },          // raids from 1310, revolts from 1335–1336
  { key: 'mewarEarly', f: 'asian', b: 1303, where: is("印度", P(MEWAR)) },                                            // Alauddin Khalji takes Chittor, 1303
  { key: 'delhiCentral', f: 'islam', seed: [76.0, 23.2], d0: 1297, d1: 1310, far: 6, where: is("印度", t => t.lat >= 21.5 && t.lat < 24.6 && t.lon < 85.5) },   // Gujarat 1299, Malwa 1305
  { key: 'delhi', f: 'islam', seed: [77.2, 28.6], d0: 1192, d1: 1215, far: 9, where: any(is("印度", t => t.lat >= 24.6 && t.lat <= 32.8 && t.lon < 85.5), C("巴基斯坦")) },
  { key: 'bengal', f: 'islam', seed: [88.14, 24.87], d0: 1204, d1: 1225, far: 4, where: any(is("印度", t => t.lon >= 85.5 && t.lat >= 21.5 && t.lat < 27.2 && !(t.lat > 25.5 && t.lon > 89.8)), is("孟加拉", t => t.lon < 91.3)) },
  { key: 'india', f: 'asian', where: C("印度", "尼泊爾", "不丹", "斯里蘭卡", "孟加拉") },
  // Southeast Asia
  { key: 'pasai', f: 'islam', a: 1290, where: is("印尼", t => t.lon < 98.5 && t.lat > 3.4) },
  { key: 'malacca', f: 'islam', a: 1414, where: is("馬來西亞", t => t.lon < 104 && t.lat < 3.2 && t.lat > 1.2) },      // Malacca's ruler took up Islam c. 1414 (dates vary)
  { key: 'seAsia', f: 'asian', where: any(C("緬甸", "泰國", "柬埔寨", "寮國", "越南"), is("馬來西亞", t => t.lon < 104.5), is("印尼", t => t.lon < 106.2 || (t.lat < -5.8 && t.lon < 116))) },
  // East Asia (the cover only)
  { key: 'mongolia', f: 'mongol', r: 'ea', a: 1206, where: any(C("蒙古"), is('China', t => t.lat > 41.5 && t.lon < 120 && t.lon > 96)) },
  { key: 'eastAsia', f: 'asian', r: 'ea', where: any(is('China', t => !(t.lon < 96 && t.lat > 35) && !(t.lat > 41.5 && t.lon < 120)), C("北韓", "南韓", "日本")) },
];

// ---------- the scenes' clocks: each runs its period once a run (the arc), then eases back ----------
export const RUN = 30;
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// ---------- the cover: cities of the period (pins), rising when founded ----------
export const CITIES = [
  { key: 'hangzhou', name: 'Hangzhou', lon: 120.2, lat: 30.25 }, { key: 'karakorum', name: "哈剌和林", lon: 102.8, lat: 47.2, y: 1220 }, { key: 'delhi', name: "德里", lon: 77.2, lat: 28.6 },
  { key: 'baghdad', name: "巴格達", lon: 44.4, lat: 33.3 }, { key: 'cairo', name: "開羅", lon: 31.24, lat: 30.04 }, { key: 'constantinople', name: "君士坦丁堡", lon: 28.97, lat: 41.01 },
  { key: 'venice', name: "威尼斯", lon: 12.33, lat: 45.44 }, { key: 'timbuktu', name: "廷巴克圖", lon: -3.0, lat: 16.77 }, { key: 'kilwa', name: "基爾瓦", lon: 39.51, lat: -8.96 },
  { key: 'great-zimbabwe', name: "大辛巴威", lon: 30.93, lat: -20.27, end: 1450 }, { key: 'angkor', name: "吳哥", lon: 103.87, lat: 13.41 }, { key: 'malacca', name: "麻六甲", lon: 102.25, lat: 2.2, y: 1400 },
  { key: 'samarkand', name: "撒馬爾罕", lon: 66.96, lat: 39.65 },
];

// ---------- 1.1 East Asia: the dynasties of China (pow: song and ming Chinese, yuan the Mongols, jin the Jurchen Jin and
// Tangut Xi Xia). The Huai River line: the Song–Jin border from 1142 ----------
const SONG = [[103.5, 32.5], [104.5, 33.1], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 31],
  [122.5, 29.5], [121, 26], [118, 23], [115, 22], [111, 20.8], [110.5, 18], [109, 17.8], [108, 20], [108, 21.5], [106.5, 22.3], [105.8, 23], [105.5, 24.5], [104.5, 25.5],
  [103.5, 27], [102.5, 28.5], [102, 30], [102.5, 31.5]];
const JIN = [[104, 33], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 34], [123, 39], [125, 40],
  [130.5, 42.5], [131, 45], [134.5, 48], [128, 50], [121, 49], [118, 45], [113, 42.5], [110, 41.5], [108, 39], [106, 36.5], [104.5, 35]];
const XIA = [[97, 39.5], [99, 41.5], [104, 42.2], [108, 40.5], [108, 38.5], [106.5, 36.2], [104.5, 35.4], [102.5, 36], [100, 37.5]];
const china = t => t.country === 'China';
const inSong = t => china(t) && inPoly(SONG, t.lon, t.lat), inJin = t => china(t) && inPoly(JIN, t.lon, t.lat) && !inPoly(XIA, t.lon, t.lat);
const inXia = t => china(t) && inPoly(XIA, t.lon, t.lat), inDali = t => china(t) && !inSong(t) && t.lon > 97.5 && t.lon < 105.5 && t.lat > 21 && t.lat < 29;
const chinaProper = t => china(t) && t.lon > 98.5 && !(t.lon < 103 && t.lat > 28.5 && t.lat < 37) && !(t.lat > 41 && t.lon < 118) && !(t.lat > 43.5);
export const CHINA = [
  { key: 'ming', pow: 'ming', seed: [118.8, 32.05], d0: 1356, d1: 1388, far: 14, where: chinaProper },                // from Nanjing, taken 1356; Yunnan 1382, Liaodong 1387
  { key: 'mongolia', pow: 'yuan', seed: [108.5, 47.5], d0: 1200, d1: 1206, far: 9, where: any(C("蒙古"), is('China', t => t.lat > 41 && t.lon < 121 && t.lon > 96)) },
  { key: 'mXia', pow: 'yuan', seed: [106, 41.5], d0: 1209, d1: 1227, far: 9, where: inXia },
  { key: 'mJin', pow: 'yuan', seed: [114, 43], d0: 1211, d1: 1234, far: 11, where: inJin },                                // Zhongdu 1215, Kaifeng 1233, Caizhou 1234
  { key: 'mDali', pow: 'yuan', a: 1253, where: inDali },
  { key: 'mSong', pow: 'yuan', seed: [112.1, 32.0], d0: 1268, d1: 1279, far: 13, where: inSong },                          // from Xiangyang (siege 1268–1273) to Yamen
  { key: 'xia', pow: 'jin', where: inXia },
  { key: 'jin', pow: 'jin', where: inJin },
  { key: 'song', pow: 'song', where: inSong },
];
export const DYN = [
  { key: 'song', name: "南宋", who: "漢人", a: 1127, b: 1279, cap: "臨安(杭州)" },
  { key: 'jin', name: "金", who: "女真", a: 1115, b: 1234, cap: "中都(北京),後遷開封" },
  { key: 'xia', name: "西夏", who: "党項", a: 1038, b: 1227, cap: "興慶(銀川)" },
  { key: 'yuan', name: "元", who: "蒙古", a: 1271, b: 1368, cap: "大都(北京)" },
  { key: 'ming', name: "明", who: "漢人", a: 1368, b: 1644, cap: "南京;1421 年起為北京" },
];
export const dynNow = y => y < 1234 ? "南方為南宋;北方為金" : y < 1271 ? "南宋;蒙古人掌控北方" : y < 1279 ? "元朝征服宋朝" : y < 1368 ? "元(蒙古)統治" : "明朝";
export const NEIGHBORS = [
  { place: "日本", a: "鎌倉幕府", da: '1185–1333', b: "足利幕府", db: '1336–1573' },
  { place: "韓戰", a: "高麗", da: '918–1392', b: "朝鮮", db: '1392–1897' },
  { place: "越南(大越)", a: "陳朝", da: '1225–1400', b: "明朝占領,之後為黎朝", db: '1407–1427; 1428–1789' },
];
// the Grand Canal: the southern reaches the Song used, and the Yuan's cut north to Dadu (1283–1293)
export const CANAL = {
  south: [[120.2, 30.25], [120.6, 31.3], [119.4, 32.4], [119.0, 33.5]],
  north: [[119.0, 33.5], [117.2, 34.3], [116.6, 35.4], [115.7, 36.85], [116.3, 37.45], [117.2, 39.1], [116.4, 39.9]],
  cut: [1283, 1293],
};
export const BARGE = 10;      // s per leg of the grain barge on the canal: three round trips a run
export const IRON = { y: 1078, tons: 125000 };                    // Hartwell's estimate of Song iron output
export const TRIPITAKA = { blocks: 81258, from: 1237, to: 1248 };   // UNESCO
export const CHAMPA = 1012;                                       // Emperor Zhenzong has Champa rice distributed
export const EXAMS = { yuan: 1315 };
export const capital = y => y < 1215 ? "中都(金)" : y < 1267 ? "中都(蒙古)" : y < 1368 ? "大都(元朝首都)" : y < 1421 ? "北平(明)" : "北京(明朝首都)";

// ---------- 1.2 Dar al-Islam ----------
export const STATES_DI = [
  { name: "魯姆塞爾柱", a: 1077, b: 1308, where: "安那托利亞", note: "突厥蘇丹;自 1243 年起為蒙古的附庸" },
  { name: "阿尤布王朝", a: 1171, b: 1250, where: "埃及、敘利亞", note: "薩拉丁的王朝;與十字軍作戰" },
  { name: "德里蘇丹國", a: 1206, b: 1526, where: "北印度", note: "統治印度教多數人口的突厥蘇丹" },
  { name: "納斯里德王朝的格拉納達", a: 1232, b: 1492, where: "西班牙南部", note: "伊比利亞最後的穆斯林國家" },
  { name: "馬木路克蘇丹國", a: 1250, b: 1517, where: "埃及、敘利亞、希賈茲", note: "奴隸兵出身的蘇丹" },
  { name: "伊兒汗國", a: 1256, b: 1335, where: "伊朗、伊拉克", note: "蒙古;自 1295 年起為穆斯林" },
  { name: "鄂圖曼人", a: 1299, b: 1922, where: "安那托利亞、巴爾幹", note: "由加齊組成的突厥邊境國家" },
  { name: "帖木兒王朝", a: 1370, b: 1507, where: "中亞、伊朗", note: "帖木兒的征服及其後裔" },
];
export const SCHOLARS = [
  { name: "伊本·魯世德(阿威羅伊)", life: '1126–1198', what: "亞里斯多德評注,在歐洲以拉丁文閱讀" },
  { name: "納西爾丁·圖西", life: '1201–1274', what: "三角學;行星模型;馬拉蓋天文台(1259)" },
  { name: "魯米", life: '1207–1273', what: "蘇菲派詩人;其追隨者創立了梅芙拉維教團" },
  { name: "伊本·巴圖塔", life: "1304–約 1369", what: "遊歷從摩洛哥到中國的穆斯林世界,1325–1354" },
  { name: "伊本·赫勒敦", life: '1332–1406', what: "《歷史緒論》(1377):關於王朝如何興衰的理論" },
];
// Hülegü's march on Baghdad, 1256–1258: Samarkand, Merv, Tus, Rey, Hamadan, Baghdad
export const HULEGU = { pts: [[66.96, 39.65], [61.8, 37.6], [59.6, 36.3], [55.0, 35.9], [51.4, 35.6], [48.5, 34.8], [46.2, 34.2], [44.4, 33.3]], from: 1256, to: 1258 };
export const DI_PLACES = [
  { key: 'baghdad', name: "巴格達", lon: 44.4, lat: 33.3, sub: "1258 年遭洗劫" }, { key: 'cairo', name: "開羅", lon: 31.24, lat: 30.04, sub: "馬木留克王朝的首都" },
  { key: 'maragheh', name: "馬拉蓋", lon: 46.27, lat: 37.39, y: 1259, sub: "圖西的天文台" }, { key: 'konya', name: "科尼亞", lon: 32.48, lat: 37.87, sub: "塞爾柱首都;魯米" },
  { key: 'bursa', name: "布爾薩", lon: 29.06, lat: 40.18, y: 1326, sub: "鄂圖曼最早的首都" }, { key: 'granada', name: "格拉納達", lon: -3.6, lat: 37.18, sub: "納斯里德王國" },
  { key: 'delhi', name: "德里", lon: 77.2, lat: 28.6, sub: "德里蘇丹國" }, { key: 'samarkand', name: "撒馬爾罕", lon: 66.96, lat: 39.65, y: 1370, sub: "帖木兒的首都" },
  { key: 'mecca', name: "麥加", lon: 39.83, lat: 21.42, sub: "朝覲" },
];

// ---------- 1.3 South and Southeast Asia ----------
export const STATES_SA = [
  { name: "德里蘇丹國", faith: 'Muslim', dates: '1206–1526', how: "突厥騎兵;授予軍官的土地(伊克塔);對非穆斯林徵收的吉茲亞稅" },
  { name: "毗奢耶那伽羅", faith: "印度教", dates: '1336–1646', how: "戰士國王、對寺廟的庇護與貢賦;與巴曼尼蘇丹交戰" },
  { name: "拉傑普特諸王國", faith: "印度教", dates: "約 700 年起", how: "戰士氏族據守拉賈斯坦的堡壘,抵抗德里" },
  { name: "室利佛逝", faith: "佛教", dates: "約 650–約 1300", how: "對麻六甲海峽船隻徵收通行費" },
  { name: "滿者伯夷", faith: 'Hindu-Buddhist', dates: "1293–約 1527", how: "爪哇的稻米與海上貿易;島嶼的貢賦" },
  { name: "高棉帝國", faith: "先為印度教,後為佛教", dates: '802–1431', how: "吳哥周圍的灌溉稻作;神王" },
  { name: "僧伽羅諸王國", faith: "佛教", dates: "約西元前 400 年代–1815", how: "斯里蘭卡的上座部佛教國王" },
];
export const ANGKOR = { built: "約 1113–1150", king: "蘇利耶跋摩二世", god: "毗濕奴", ha: 160, jvii: "約 1181–1218", sacked: 1431 };   // site area: about 160 hectares
// a merchant ship's round trip, Gujarat to Malacca and back: how Islam crossed the Bay of Bengal
export const VOYAGE = { pts: [[72.6, 21.6], [72.2, 17], [74.6, 12.5], [75.8, 9.6], [77.6, 7.4], [80.6, 5.6], [86, 5.6], [92, 5.6], [95.6, 5.9], [98.4, 4.6], [100.6, 3.4], [102.25, 2.05]], leg: 7.5 };   // s per leg: two round trips a run
export const SA_PLACES = [
  { key: 'delhi', name: "德里", lon: 77.2, lat: 28.6, pal: 'red' }, { key: 'hampi', name: "亨比", lon: 76.46, lat: 15.33, y: 1336, pal: 'blue' },
  { key: 'pagan', name: "蒲甘", lon: 94.86, lat: 21.17, pal: 'blue' }, { key: 'palembang', name: "巨港", lon: 104.75, lat: -2.99, pal: 'blue' },
  { key: 'trowulan', name: "特羅烏蘭", lon: 112.38, lat: -7.56, y: 1293, pal: 'blue' }, { key: 'malacca', name: "麻六甲", lon: 102.25, lat: 2.2, y: 1400, pal: 'red' },
  { key: 'pasai', name: "帕賽", lon: 97.15, lat: 5.15, y: 1290, pal: 'red' },
];

// ---------- 1.4 the Americas (pow: aztec the Mexica and their allies, inca, other: the Maya, Tarascans, Tlaxcala, Chimú) ----------
export const AM = { from: 1200, to: 1525 };
const AZTEC = [[-101.0, 21.6], [-98.0, 22.4], [-97.0, 21.2], [-96.0, 19.5], [-94.5, 18.2], [-94.0, 16.3], [-92.5, 15.4], [-92.1, 14.5], [-93.5, 15.6], [-96.0, 15.6],
  [-98.5, 16.3], [-100.6, 17.2], [-101.5, 18.3], [-100.6, 19.2]];
const INCA = [[-81, -3], [-80.5, 1.5], [-77.5, 2.5], [-76.5, 1.5], [-77.3, -1], [-76, -5], [-74.5, -9], [-72.5, -11.5], [-69.5, -12.5], [-67.5, -14.5], [-64.2, -17.5],
  [-63.6, -22], [-64.5, -27], [-66, -31], [-68.3, -34], [-70, -36], [-73.2, -36], [-71.6, -30], [-70.2, -18], [-72, -17], [-76, -14], [-78, -10], [-80, -6.5], [-81.2, -5]];
export const AMER = [
  { key: 'tlaxcala', pow: 'other', where: near(-98.2, 19.35, 0.5) },                                                  // never conquered
  { key: 'tarascan', pow: 'other', a: 1300, where: is('Mexico', t => t.lon < -100.6 && t.lon > -103.8 && t.lat > 18.2 && t.lat < 20.8) },
  { key: 'aztecCity', pow: 'aztec', a: 1325, where: near(-99.13, 19.43, 0.45) },
  { key: 'aztec', pow: 'aztec', seed: [-99.13, 19.43], d0: 1428, d1: 1515, far: 7.5, where: is('Mexico', P(AZTEC)) },   // the Triple Alliance from 1428; Soconusco by c. 1500
  { key: 'maya', pow: 'other', where: any(is('Mexico', t => t.lon > -91.6 && t.lat > 17.6), C("貝里斯"), is("瓜地馬拉", t => t.lat > 15.4)) },
  { key: 'incaCity', pow: 'inca', where: near(-72, -13.5, 1.3) },                                                     // the kingdom of Cuzco, before Pachacuti
  { key: 'inca', pow: 'inca', seed: [-72, -13.5], d0: 1438, d1: 1527, far: 22, where: tag(P(INCA), ["秘魯", "厄瓜多", "玻利維亞", "智利", "阿根廷", "哥倫比亞"]) },
  { key: 'chimu', pow: 'other', b: 1470, where: is("秘魯", t => t.lat > -10.5 && t.lat < -3.6 && t.lon < -77.6) },
];
export const MEXICA = { founded: 1325, alliance: 1428, provinces: 38, city: '150,000–250,000' };   // Codex Mendoza (1540s): 38 tributary provinces; Tenochtitlan's population: estimates vary
export const INCA_FACTS = { pachacuti: '1438–1471', topa: '1471–1493', huayna: '1493–1527', roads: 30000 };   // UNESCO, Qhapaq Ñan: about 30,000 km
// the Inca roads from Cuzco: the highland road north to Quito and south toward Santiago, grown with the empire
export const ROADS = {
  north: [[-72, -13.5], [-74.0, -13.6], [-75.5, -11.8], [-76.6, -9.9], [-78.5, -7.16], [-79.0, -2.9], [-78.5, -0.22]],
  south: [[-72, -13.5], [-69.5, -15.8], [-67.5, -18.5], [-65.7, -21.4], [-66.3, -24.5], [-67.6, -28.5], [-69.0, -32.0], [-70.65, -33.45]],
};
export const AM_PLACES = [
  { key: 'mayapan', name: "馬雅潘", lon: -89.46, lat: 20.63, y: 1220, end: 1441, pal: 'dark' }, { key: 'tzintzuntzan', name: "青春昌", lon: -101.58, lat: 19.63, y: 1320, pal: 'dark' },
  { key: 'chan-chan', name: "昌昌", lon: -79.07, lat: -8.1, pal: 'dark' }, { key: 'quito', name: "基多", lon: -78.5, lat: -0.22, y: 1490, pal: 'blue' },
];

// ---------- 1.5 Africa ----------
export const MALI = { founded: 1235, musa: "約1312–1337年", hajj: 1324, mosque: 1327, battuta: 1352 };   // Mansa Musa's reign: dates vary
export const ZIMBABWE = { from: "約 1200", to: "約 1450", wall: 250, height: 11, tower: 10, people: '10,000–20,000' };   // Great Enclosure: about 250 m round, up to 11 m high; conical tower about 10 m
export const LALIBELA = { churches: 11, reign: "約 1181–1221", solomonic: 1270 };   // UNESCO: 11 rock-hewn churches
// Mansa Musa's road to Mecca (schematic): Niani, across the Sahara to Cairo, then by the pilgrim road to Mecca
export const HAJJ = { pts: [[-8.4, 11.4], [-6.0, 14.6], [-3.0, 16.77], [-0.5, 21.0], [0.3, 27.9], [8.5, 30.0], [18.0, 29.4], [25.5, 29.2], [31.24, 30.04], [34.0, 28.8], [36.6, 26.0], [39.0, 23.5], [39.83, 21.42]],
  grow: [1324, 1336], walk: 15 };   // s for the caravan's trip: two a run
export const AF_PLACES = [
  { key: 'niani', name: "尼亞尼", lon: -8.4, lat: 11.4, y: 1235, pal: 'red' }, { key: 'kano', name: "卡諾", lon: 8.52, lat: 12.0, pal: 'blue' },
  { key: 'kilwa', name: "基爾瓦", lon: 39.51, lat: -8.96, pal: 'red' }, { key: 'mombasa', name: "蒙巴薩", lon: 39.67, lat: -4.05, pal: 'red' }, { key: 'mogadishu', name: "摩加迪休", lon: 45.34, lat: 2.04, pal: 'red' },
  { key: 'mbanza-kongo', name: "姆班扎剛果", lon: 14.25, lat: -6.27, y: 1390, pal: 'blue' }, { key: 'benin', name: "貝南", lon: 5.62, lat: 6.34, pal: 'blue' },
  { key: 'cairo', name: "開羅", lon: 31.24, lat: 30.04, pal: 'red' }, { key: 'mecca', name: "麥加", lon: 39.83, lat: 21.42, pal: 'red' },
];

// ---------- 1.6 Europe: the manor's three fields in rotation, a year at a time (three years a run) ----------
export const MANOR = { run: 30, years: 3 };
export const FIELDS = ["北田", "東田", "南田"];
export const ROLES = [
  { key: 'winter', name: "冬季穀物(小麥、黑麥)", short: "冬季穀物", h: 1 },
  { key: 'spring', name: "春季作物(燕麥、大麥、豌豆、豆類)", short: "春季作物", h: 0.62 },
  { key: 'fallow', name: "休耕,放牧並施肥", short: 'fallow', h: 0 },
];
export const roleOf = (field, year) => (field + year) % 3;       // a field goes winter → spring → fallow → winter
export const manorNow = c => { const v = 3 * frac(c / MANOR.run), k = Math.floor(v); return { k, w: v - k, roles: [0, 1, 2].map(i => roleOf(i, k)) }; };
export const CROPPED = { two: 1 / 2, three: 2 / 3 };              // the share of arable in crops each year
export const FEUDAL = [
  { key: 'serfs', name: "農民與農奴", pal: 'red', n: 12, owes: "向領主提供勞動、地租與貢納", gets: "可耕的土地、保護" },
  { key: 'knights', name: 'knights', pal: 'paper', n: 6, owes: "兵役", gets: "一塊封地(一座莊園)" },
  { key: 'lords', name: "領主與主教", pal: 'blue', n: 4, owes: "忠誠、騎士,以及對國王的諮議", gets: "大片封地" },
  { key: 'king', name: "國王", pal: 'blue', n: 1, owes: "保護;由教會膏立", gets: "忠誠與服務" },
];
export const PLAGUE = { from: 1347, to: 1351, share: "三分之一到二分之一" };

// ---------- 1.7 comparison: states on one strip, by region; f is the rulers' faith (as on the cover) ----------
export const ROWS = [
  { key: 'ea', name: "東亞" }, { key: 'di', name: "伊斯蘭世界" }, { key: 'sa', name: "南亞、東南亞" },
  { key: 'am', name: "美洲" }, { key: 'af', name: "非洲" }, { key: 'eu', name: "歐洲" },
];
export const BARS = [
  { r: 'ea', name: "南宋", a: 1127, b: 1279, f: 'asian' }, { r: 'ea', name: "元", a: 1271, b: 1368, f: 'mongol' }, { r: 'ea', name: "明", a: 1368, b: 1644, f: 'asian' },
  { r: 'di', name: "阿拔斯王朝", a: 750, b: 1258, f: 'islam' }, { r: 'di', name: "馬木路克", a: 1250, b: 1517, f: 'islam' }, { r: 'di', name: "伊兒汗國", a: 1256, b: 1335, f: 'mongol' },
  { r: 'di', name: "鄂圖曼人", a: 1299, b: 1922, f: 'islam' },
  { r: 'sa', name: "德里蘇丹國", a: 1206, b: 1526, f: 'islam' }, { r: 'sa', name: "高棉", a: 802, b: 1431, f: 'asian' },
  { r: 'sa', name: "滿者伯夷", a: 1293, b: 1527, f: 'asian' }, { r: 'sa', name: "毗奢耶那伽羅", a: 1336, b: 1646, f: 'asian' },
  { r: 'am', name: "馬雅潘", a: 1220, b: 1441, f: 'local' }, { r: 'am', name: "奇穆", a: 900, b: 1470, f: 'local' }, { r: 'am', name: "墨西卡", a: 1325, b: 1521, f: 'local' },
  { r: 'am', name: "印加帝國", a: 1438, b: 1533, f: 'local' },
  { r: 'af', name: "大辛巴威", a: 1220, b: 1450, f: 'local' }, { r: 'af', name: "馬利", a: 1235, b: 1600, f: 'islam' }, { r: 'af', name: "所羅門王朝的衣索比亞", a: 1270, b: 1974, f: 'christ' },
  { r: 'eu', name: "拜占庭", a: 330, b: 1453, f: 'christ' }, { r: 'eu', name: "神聖羅馬帝國", a: 962, b: 1806, f: 'christ' }, { r: 'eu', name: "納斯里德王朝的格拉納達", a: 1232, b: 1492, f: 'islam' },
];
export const TIME = { from: 1200, to: 1450 };
