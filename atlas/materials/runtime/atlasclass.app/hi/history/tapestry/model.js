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
  { y: 1204, r: 'eu', short: "चौथा धर्मयुद्ध", text: "चौथे धर्मयुद्ध में कुस्तुनतुनिया की लूट" },
  { y: 1206, r: 'ea', short: "चिंगिस ख़ान ", text: "तेमुजिन को मंगोलों का चिंगिस ख़ान घोषित किया जाता है " },
  { y: 1206, r: 'sa', short: "दिल्ली सल्तनत", text: "क़ुतुबुद्दीन ऐबक दिल्ली सल्तनत की स्थापना करता है" },
  { y: 1212, r: 'di', short: "लास नवास", text: "ईसाई राजा लास नवास में अल-मुवाहिदों को हराते हैं" },
  { y: 1215, r: 'eu', short: "मैग्ना कार्टा", text: "सामंत राजा जॉन को मैग्ना कार्टा स्वीकार करने पर विवश करते हैं" },
  { y: 1215, r: 'ea', short: "चोंगदू ", text: "मंगोल जिन राजवंश की राजधानी चोंगदू (बीजिंग) पर अधिकार करते हैं" },
  { y: 1219, r: 'di', short: "ख़्वारज़्म", text: "मंगोल ख़्वारज़्म पर आक्रमण करते हैं (1219–1221)" },
  { y: 1220, r: 'am', c: 1, short: "मायापान", text: "मायापान प्रमुख माया नगर बन जाता है" },
  { y: 1227, r: 'ea', short: "शी श्या", text: "मंगोल शी श्या को नष्ट करते हैं; चंगेज़ ख़ान की मृत्यु" },
  { y: 1234, r: 'ea', short: "जिन का पतन", text: "जिन राजवंश मंगोलों के हाथों गिर जाता है" },
  { y: 1235, r: 'af', c: 1, short: "सुंदियाता", text: "सुंदियाता कीता सोसो को हराकर माली की स्थापना करता है" },
  { y: 1236, r: 'di', short: "कोर्दोबा", text: "कास्तीय कोर्दोबा पर अधिकार कर लेते हैं" },
  { y: 1237, r: 'ea', short: "त्रिपिटक कोरेआना", text: "कोरिया त्रिपिटक कोरेआना की नक़्क़ाशी शुरू करता है" },
  { y: 1248, r: 'di', short: "सेविया", text: "कास्तील सेविया ले लेता है; मुस्लिम इबेरिया सिमटकर ग्रेनाडा तक रह जाता है" },
  { y: 1250, r: 'di', short: "मामलूक", text: "मामलूक सैनिक मिस्र में सत्ता हथिया लेते हैं" },
  { y: 1258, r: 'di', short: "बग़दाद ", text: "हुलेगु बग़दाद को लूटता है; अंतिम ख़लीफ़ा मारा जाता है" },
  { y: 1260, r: 'di', short: "ऐन जालूत ", text: "मामलूक ऐन जालूत में मंगोलों को हराते हैं" },
  { y: 1270, r: 'af', short: "सुलैमानी", text: "येकुनो अमलाक इथियोपिया के सुलैमानी राजवंश की स्थापना करता है" },
  { y: 1271, r: 'ea', short: "युआन ", text: "कुबलाई ख़ान युआन राजवंश की घोषणा करता है " },
  { y: 1274, r: 'ea', short: "जापान, 1274", text: "जापान पर मंगोल आक्रमण विफल रहता है" },
  { y: 1279, r: 'ea', short: "सोंग का पतन ", text: "अंतिम सुंग सेनाएँ यामेन में नष्ट हो जाती हैं" },
  { y: 1281, r: 'ea', short: "जापान, 1281", text: "एक तूफ़ान जापान पर दूसरे मंगोल आक्रमण को तहस-नहस कर देता है" },
  { y: 1288, r: 'ea', short: "बाच दांग", text: "दाई वियत बाच दांग में मंगोलों को हराता है" },
  { y: 1290, r: 'eu', short: "निष्कासन", text: "एडवर्ड प्रथम यहूदियों को इंग्लैंड से निष्कासित करता है" },
  { y: 1291, r: 'di', short: "एकर ", text: "मामलूक अकर्र ले लेते हैं, जो धर्मयोद्धाओं का अंतिम गढ़ था" },
  { y: 1293, r: 'sa', short: "मजापहित", text: "रादेन विजया जावा में मजापहित की स्थापना करता है" },
  { y: 1293, r: 'ea', short: "ग्रैंड कैनाल", text: "ग्रैंड कैनाल युआन राजधानी दादू तक पहुँचती है" },
  { y: 1295, r: 'di', short: "ग़ाज़ान", text: "इलख़ान ग़ाज़ान इस्लाम स्वीकार करता है" },
  { y: 1297, r: 'sa', short: "पासाई", text: "पासाई के मुस्लिम शासक मलिक अल-सालिह की मृत्यु" },
  { y: 1299, r: 'di', c: 1, short: "उस्मान", text: "अनातोलिया में उस्मान का राज्य: पहले उस्मानी" },
  { y: 1310, r: 'sa', short: "मलिक काफ़ूर", text: "दिल्ली की सेनाएँ दक्षिण में मदुरै तक धावा बोलती हैं (1310–1311)" },
  { y: 1313, r: 'di', short: "ओज़बेग", text: "ओज़बेग इस्लाम को स्वर्ण गिरोह (गोल्डन होर्ड) का धर्म बना देता है" },
  { y: 1315, r: 'ea', short: 'exams', text: "युआन राजवंश सिविल सेवा परीक्षाएँ फिर शुरू करता है" },
  { y: 1324, r: 'af', short: 'hajj', text: "मनसा मूसा मक्का जाते हुए काहिरा पहुँचते हैं" },
  { y: 1325, r: 'am', c: 1, short: "तेनोच्तित्लान", text: "मेक्सिका तेनोच्तित्लान की स्थापना करते हैं" },
  { y: 1326, r: 'di', short: "बुर्सा", text: "उस्मानी बुर्सा पर अधिकार करते हैं" },
  { y: 1331, r: 'af', short: "किलवा ", text: "इब्न बतूता स्वाहिली तट पर किल्वा जाते हैं" },
  { y: 1336, r: 'sa', short: "विजयनगर", text: "हरिहर और बुक्का विजयनगर की स्थापना करते हैं" },
  { y: 1336, r: 'ea', short: "आशिकागा", text: "जापान में आशिकागा शोगुनी शासन शुरू होता है" },
  { y: 1337, r: 'eu', short: "सौ वर्षीय युद्ध", text: "इंग्लैंड और फ़्रांस सौ वर्षीय युद्ध शुरू करते हैं" },
  { y: 1347, r: 'eu', short: "ब्लैक डेथ ", text: "काली मौत यूरोप पहुँचती है (1347–1351)" },
  { y: 1347, r: 'sa', short: "बहमनी", text: "बहमनी सल्तनत दक्कन में अलग हो जाती है" },
  { y: 1350, r: 'am', c: 1, short: "काहोकिया", text: "काहोकिया लगभग छोड़ दिया जाता है" },
  { y: 1352, r: 'af', short: "इब्न बतूता ", text: "इब्न बतूता माली जाते हैं (1352–1353)" },
  { y: 1354, r: 'di', short: "गैलीपोली", text: "उस्मानी गैलीपोली से यूरोप में प्रवेश करते हैं" },
  { y: 1368, r: 'ea', short: "मिंग ", text: "झू युआनझांग मिंग राजवंश की स्थापना करते हैं; युआन भाग जाते हैं" },
  { y: 1370, r: 'di', short: "तैमूर", text: "तैमूर मध्य एशिया का स्वामी बन जाता है" },
  { y: 1378, r: 'eu', short: "महान विभेद", text: "महान विभेद: प्रतिद्वंद्वी पोप (1378–1417)" },
  { y: 1381, r: 'eu', short: "किसान विद्रोह", text: "इंग्लैंड में किसान विद्रोह" },
  { y: 1389, r: 'di', short: "कोसोवो", text: "उस्मानी कोसोवो में सर्बों को हराते हैं" },
  { y: 1390, r: 'af', c: 1, short: "कोंगो", text: "कोंगो राज्य की स्थापना होती है" },
  { y: 1392, r: 'ea', short: "जोसियन", text: "ई सोंग-ग्ये कोरिया में जोसियन राजवंश की स्थापना करते हैं" },
  { y: 1398, r: 'sa', short: "दिल्ली में तैमूर", text: "तैमूर दिल्ली को लूटता है" },
  { y: 1400, r: 'sa', c: 1, short: "मलक्का ", text: "परमेश्वर मलक्का की स्थापना करते हैं" },
  { y: 1402, r: 'di', short: "अंकारा", text: "तैमूर अंकारा में उस्मानियों को हराता है" },
  { y: 1405, r: 'ea', short: "झेंग हे ", text: "झेंग ह की पहली यात्रा (1405–1433)" },
  { y: 1421, r: 'ea', short: "बीजिंग", text: "मिंग राजधानी बीजिंग चली जाती है" },
  { y: 1428, r: 'am', short: "त्रिपक्षीय गठबंधन", text: "तेनोच्तित्लान त्रिपक्षीय गठबंधन बनाता है" },
  { y: 1431, r: 'sa', c: 1, short: "अंगकोर", text: "अयुत्थया अंगकोर को लूटता है" },
  { y: 1433, r: 'af', short: "टिम्बकटू ", text: "तुआरेग लुटेरे माली से तिम्बकटू छीन लेते हैं" },
  { y: 1438, r: 'am', c: 1, short: "पाचाकुती", text: "पाचाकुती इंका विजयें शुरू करता है" },
  { y: 1441, r: 'am', c: 1, short: "मायापान का पतन", text: "मायापान नष्ट हो जाता है" },
  { y: 1443, r: 'ea', short: "हंगुल", text: "राजा सेजोंग के विद्वान हंगुल की रचना करते हैं" },
  { y: 1450, r: 'af', c: 1, short: "ग्रेट ज़िम्बाब्वे", text: "ग्रेट ज़िम्बाब्वे छोड़ दिया जाता है" },
  { y: 1470, r: 'am', c: 1, short: "चिमू", text: "इंका चिमू को जीत लेते हैं" },
  { y: 1493, r: 'am', short: "वायना कापाक", text: "वायना कापाक इंका साम्राज्य को उसके शिखर पर पहुँचाता है" },
  { y: 1502, r: 'am', short: "मोक्तेसुमा द्वितीय", text: "मोक्तेसुमा द्वितीय मेक्सिका का शासक बनता है" },
];
export const eventIn = (r, y) => { let e = null; for (const v of EVENTS) if ((!r || r.includes(v.r)) && v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- who ruled where, by the faith of the rulers: islam, asian (Buddhist, Hindu or Confucian), christ, mongol
// (Mongol rulers before they turned Muslim), local (rulers of local faiths). The first rule that holds for a tile at a
// year wins, so conquests come first. Shared by the cover (all of Afro-Eurasia), 1.2 (Dar al-Islam), 1.3 (South and
// Southeast Asia) and 1.5 (Africa); each colours the faiths its own way. r: a region a scene may leave out. ----------
export const FAITH = { islam: "मुस्लिम शासक", asian: "बौद्ध, हिंदू या कन्फ़्यूशियाई शासक", christ: "ईसाई शासक", mongol: "मंगोल शासक (उनके मुसलमान बनने से पहले)", local: "स्थानीय धर्मों के शासक" };
const EUROPE = ["नॉर्वे", "स्वीडन", "फ़िनलैंड", "एस्टोनिया", "लातविया", 'United Kingdom', "आयरलैंड", "डेनमार्क", "जर्मनी", "पोलैंड", "नीदरलैंड", "बेल्जियम",
  "लक्ज़मबर्ग", "फ़्रांस", "चेकिया", "ऑस्ट्रिया", "स्विट्ज़रलैंड", "इटली", "स्लोवेनिया", "क्रोएशिया", "बोस्निया और हर्ज़े.", "सर्बिया", "मोंटेनेग्रो", "कोसोवो", "अल्बानिया",
  "मैसेडोनिया", "यूनान", "बुल्गारिया", "रोमानिया", "मोल्दोवा", "हंगरी", "स्लोवाकिया", "साइप्रस", "उत्तरी साइप्रस", "जॉर्जिया", "आर्मीनिया", "स्पेन", "पुर्तगाल", "बेलारूस", "यूक्रेन"];
const HORDE = any(is("कज़ाख़स्तान", t => t.lon < 75 && t.lat > 45.5), is('Russia', t => t.lon > 38 && t.lon < 75 && (t.lat < 52 || (t.lat < 56.5 && t.lon > 46 && t.lon < 53))), is("यूक्रेन", t => t.lat < 47.5));
const IBERIA_S = tag(t => t.lat < 39.3, ["स्पेन", "पुर्तगाल"]);
const CRUSADER = [[34.75, 32.0], [35.1, 32.0], [35.3, 33.1], [35.95, 34.6], [36.1, 35.6], [36.5, 36.3], [36.3, 36.6], [35.7, 36.6], [35.7, 35.6], [35.6, 34.5], [35.1, 33.1], [34.7, 32.3]];
const BAHMANI = [[73.2, 18.6], [74.5, 20.0], [77.5, 20.2], [79.8, 19.6], [81.0, 17.6], [79.5, 16.2], [77.5, 15.7], [75.2, 15.7], [73.8, 16.4], [73.3, 17.3]];
const MEWAR = [[73.0, 24.0], [73.4, 25.8], [75.0, 25.9], [75.6, 24.6], [74.6, 23.7]];
export const RULERS = [
  { key: 'constantinople', f: 'christ', where: near(28.97, 41.01, 0.7) },                                              // Byzantine to 1453
  { key: 'trebizond', f: 'christ', where: is("तुर्की", t => t.lat > 40.2 && t.lon > 37.5 && t.lon < 41.8) },           // the empire of Trebizond, 1204–1461
  { key: 'ottomanEurope', f: 'islam', seed: [26.67, 40.41], d0: 1354, d1: 1430, far: 6.5,                                 // from Gallipoli, 1354
    where: any(C("बुल्गारिया", "मैसेडोनिया", "कोसोवो"), is("यूनान", t => t.lat > 39), is("तुर्की", t => t.lon < 29.6 && t.lat > 40.4), is("सर्बिया", t => t.lat < 43.6)) },
  { key: 'crusader', f: 'christ', b: 1291, where: P(CRUSADER) },                                                        // the crusader coast, to the fall of Acre
  { key: 'cilicia', f: 'christ', b: 1375, where: is("तुर्की", t => t.lat > 36.5 && t.lat < 38.3 && t.lon > 33.8 && t.lon < 36.4) },   // Armenian Cilicia, to 1375
  { key: 'anatoliaWest', f: 'islam', seed: [31.2, 39.3], d0: 1280, d1: 1340, far: 3.8, where: is("तुर्की", t => t.lon < 31) },   // Turkish beyliks take Byzantine Anatolia
  { key: 'byzantium', f: 'christ', where: is("तुर्की", t => t.lon < 31 || (t.lon < 29.6 && t.lat > 40.4)) },
  { key: 'anatolia', f: 'islam', where: C("तुर्की") },                                                                  // Seljuks of Rum, then beyliks and Ottomans
  { key: 'granada', f: 'islam', where: is("स्पेन", t => t.lat < 37.7 && t.lon > -5.4 && t.lon < -1.9) },               // the Nasrid kingdom, 1232–1492
  { key: 'reconquista', f: 'christ', seed: [-3.7, 40.0], d0: 1212, d1: 1250, far: 4.8, where: IBERIA_S },
  { key: 'andalus', f: 'islam', where: IBERIA_S },
  { key: 'lithuania', f: 'local', b: 1387, where: C("लिथुआनिया") },                                                    // pagan grand dukes, to 1387
  { key: 'volga', f: 'islam', b: 1236, where: is('Russia', t => t.lat > 52 && t.lat < 56.5 && t.lon > 46 && t.lon < 53) },   // Volga Bulgaria, Muslim since the 900s
  { key: 'horde', f: 'mongol', a: 1237, b: 1313, where: HORDE },                                                        // the Golden Horde, until Özbeg made Islam its faith
  { key: 'hordeIslam', f: 'islam', a: 1313, where: HORDE },
  { key: 'rus', f: 'christ', where: is('Russia', t => t.lon < 60) },
  { key: 'europe', f: 'christ', where: C(...EUROPE) },
  { key: 'mongolCA', f: 'mongol', seed: [68.3, 42.85], d0: 1219, d1: 1222, far: 10, b: 1330,                            // from Otrar, 1219; the Chagatai khans turned Muslim c. 1330
    where: any(C("उज़्बेकिस्तान", "ताजिकिस्तान", "किर्गिज़स्तान"), is("कज़ाख़स्तान", t => t.lat <= 45.5 && t.lon < 75)) },
  { key: 'mongolIran', f: 'mongol', seed: [61.8, 37.6], d0: 1220, d1: 1240, far: 12, b: 1295, where: C('Iran', "तुर्कमेनिस्तान", "अफ़ग़ानिस्तान", "अज़रबैजान") },
  { key: 'mongolIraq', f: 'mongol', a: 1258, b: 1295, where: C("इराक़") },
  { key: 'islamCore', f: 'islam', where: any(C('Iran', "इराक़", "अफ़ग़ानिस्तान", "अज़रबैजान", "तुर्कमेनिस्तान", "उज़्बेकिस्तान", "ताजिकिस्तान", "किर्गिज़स्तान", "पाकिस्तान", "सीरिया",
    "जॉर्डन", "लेबनान", "इज़राइल", "फ़िलिस्तीन", "सऊदी अरब", "यमन", "ओमान", "संयुक्त अरब अमीरात", "क़तर", "कुवैत", "बहरीन", "मिस्र", "मोरक्को", "ट्यूनीशिया"),
    is("कज़ाख़स्तान", t => t.lat <= 45.5 && t.lon < 75), is("अल्जीरिया", t => t.lat > 28), is("लीबिया", t => t.lat > 28), is("प. सहारा", t => t.lat > 24)) },
  { key: 'nubiaNorth', f: 'islam', a: 1320, where: is("सूडान", t => t.lat > 16) },                                      // Makuria under a Muslim king from c. 1320
  { key: 'nubia', f: 'christ', where: is("सूडान", t => t.lat > 12.5) },
  { key: 'adal', f: 'islam', where: any(C("जिबूती", "सोमालीलैंड", "सोमालिया"), is("इथियोपिया", t => t.lon > 41.5 && t.lat > 7)) },   // Ifat, then Adal
  { key: 'ethiopia', f: 'christ', where: any(C("इरीट्रिया"), is("इथियोपिया", t => t.lat > 8)) },
  { key: 'swahili', f: 'islam', where: any(near(40.12, -3.22, 0.75), near(39.67, -4.05, 0.75), near(39.2, -6.16, 0.75), near(39.51, -8.96, 0.85), near(41.1, -2.1, 0.6), near(34.8, -20.2, 0.75)) },
  { key: 'mali', f: 'islam', seed: [-8.4, 11.4], d0: 1235, d1: 1300, far: 9.5,
    where: tag(t => t.lat > 10.3 && t.lat < 17.5 && t.lon < 0.8, ["माली", "सेनेगल", "गाम्बिया", "मॉरीतानिया", "गिनी", 'Guinea-Bissau', "बुर्किना फ़ासो", "नाइजर"]) },
  { key: 'kanem', f: 'islam', where: any(is("चाड", t => t.lat > 12 && t.lat < 16.5 && t.lon < 19.5), is("नाइजर", t => t.lon > 11 && t.lat > 12.5 && t.lat < 15.5), is('Nigeria', t => t.lon > 11.5 && t.lat > 10.5), is("कैमरून", t => t.lat > 10.5)) },
  { key: 'hausa', f: 'islam', a: 1360, where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("नाइजर", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },   // Kano's rulers Muslim from Yaji (1349–1385)
  { key: 'hausaCities', f: 'local', where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("नाइजर", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },
  { key: 'greatZimbabwe', f: 'local', seed: [30.93, -20.27], d0: 1220, d1: 1290, far: 4.5, b: 1450,
    where: any(is("ज़िम्बाब्वे", t => t.lat < -17.6), is("बोत्सवाना", t => t.lon > 26.5 && t.lat > -22.5), is("मोज़ाम्बिक", t => t.lon < 33.4 && t.lat < -18 && t.lat > -22.5), is("दक्षिण अफ्रीका", t => t.lat > -23 && t.lon > 29)) },
  { key: 'mutapa', f: 'local', seed: [31.0, -16.6], d0: 1430, d1: 1450, far: 3.5, where: any(is("ज़िम्बाब्वे", t => t.lat >= -18.5), is("मोज़ाम्बिक", t => t.lon < 34 && t.lat > -18.5 && t.lat < -15)) },
  { key: 'kongo', f: 'local', seed: [14.25, -6.27], d0: 1390, d1: 1430, far: 3.5, where: any(is("अंगोला", t => t.lat > -9.5 && t.lon < 17), is("लोकतांत्रिक गणराज्य कांगो", t => t.lon < 16.5 && t.lat < -4), is("कांगो", t => t.lat < -4)) },
  { key: 'benin', f: 'local', where: is('Nigeria', t => t.lon > 5 && t.lon < 6.8 && t.lat > 5.7 && t.lat < 7.4) },     // Edo kingdom of Benin
  { key: 'ife', f: 'local', where: any(is('Nigeria', t => t.lon > 2.7 && t.lon <= 5 && t.lat > 7 && t.lat < 9), is("बेनिन", t => t.lon > 2.4 && t.lat > 7.5 && t.lat < 9)) },   // Ife and the Yoruba towns
  // South Asia
  { key: 'bahmani', f: 'islam', a: 1347, where: is("भारत", P(BAHMANI)) },
  { key: 'vijayanagara', f: 'asian', seed: [76.46, 15.33], d0: 1336, d1: 1380, far: 7.5, where: is("भारत", t => t.lat < 16.2) },
  { key: 'mewarLate', f: 'asian', a: 1326, where: is("भारत", P(MEWAR)) },                                             // Mewar regained Chittor c. 1326
  { key: 'kashmir', f: 'islam', a: 1339, where: tag(t => t.lat > 32.8 && t.lon > 73.5 && t.lon < 77.5, ["भारत", "पाकिस्तान"]) },
  { key: 'delhiSouth', f: 'islam', a: 1310, b: 1336, where: is("भारत", t => t.lat < 21.5 && t.lon < 81.5) },          // raids from 1310, revolts from 1335–1336
  { key: 'mewarEarly', f: 'asian', b: 1303, where: is("भारत", P(MEWAR)) },                                            // Alauddin Khalji takes Chittor, 1303
  { key: 'delhiCentral', f: 'islam', seed: [76.0, 23.2], d0: 1297, d1: 1310, far: 6, where: is("भारत", t => t.lat >= 21.5 && t.lat < 24.6 && t.lon < 85.5) },   // Gujarat 1299, Malwa 1305
  { key: 'delhi', f: 'islam', seed: [77.2, 28.6], d0: 1192, d1: 1215, far: 9, where: any(is("भारत", t => t.lat >= 24.6 && t.lat <= 32.8 && t.lon < 85.5), C("पाकिस्तान")) },
  { key: 'bengal', f: 'islam', seed: [88.14, 24.87], d0: 1204, d1: 1225, far: 4, where: any(is("भारत", t => t.lon >= 85.5 && t.lat >= 21.5 && t.lat < 27.2 && !(t.lat > 25.5 && t.lon > 89.8)), is("बांग्लादेश", t => t.lon < 91.3)) },
  { key: 'india', f: 'asian', where: C("भारत", "नेपाल", "भूटान", "श्रीलंका", "बांग्लादेश") },
  // Southeast Asia
  { key: 'pasai', f: 'islam', a: 1290, where: is("इंडोनेशिया", t => t.lon < 98.5 && t.lat > 3.4) },
  { key: 'malacca', f: 'islam', a: 1414, where: is("मलेशिया", t => t.lon < 104 && t.lat < 3.2 && t.lat > 1.2) },      // Malacca's ruler took up Islam c. 1414 (dates vary)
  { key: 'seAsia', f: 'asian', where: any(C("म्यांमार", "थाईलैंड", "कंबोडिया", "लाओस", "वियतनाम"), is("मलेशिया", t => t.lon < 104.5), is("इंडोनेशिया", t => t.lon < 106.2 || (t.lat < -5.8 && t.lon < 116))) },
  // East Asia (the cover only)
  { key: 'mongolia', f: 'mongol', r: 'ea', a: 1206, where: any(C("मंगोलिया"), is('China', t => t.lat > 41.5 && t.lon < 120 && t.lon > 96)) },
  { key: 'eastAsia', f: 'asian', r: 'ea', where: any(is('China', t => !(t.lon < 96 && t.lat > 35) && !(t.lat > 41.5 && t.lon < 120)), C("उत्तर कोरिया", "दक्षिण कोरिया", "जापान")) },
];

// ---------- the scenes' clocks: each runs its period once a run (the arc), then eases back ----------
export const RUN = 30;
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// ---------- the cover: cities of the period (pins), rising when founded ----------
export const CITIES = [
  { key: 'hangzhou', name: 'Hangzhou', lon: 120.2, lat: 30.25 }, { key: 'karakorum', name: "क़राक़ोरम ", lon: 102.8, lat: 47.2, y: 1220 }, { key: 'delhi', name: "दिल्ली", lon: 77.2, lat: 28.6 },
  { key: 'baghdad', name: "बग़दाद ", lon: 44.4, lat: 33.3 }, { key: 'cairo', name: "काहिरा", lon: 31.24, lat: 30.04 }, { key: 'constantinople', name: "कुस्तुंतुनिया", lon: 28.97, lat: 41.01 },
  { key: 'venice', name: "वेनिस ", lon: 12.33, lat: 45.44 }, { key: 'timbuktu', name: "टिम्बकटू ", lon: -3.0, lat: 16.77 }, { key: 'kilwa', name: "किलवा ", lon: 39.51, lat: -8.96 },
  { key: 'great-zimbabwe', name: "ग्रेट ज़िम्बाब्वे", lon: 30.93, lat: -20.27, end: 1450 }, { key: 'angkor', name: "अंगकोर", lon: 103.87, lat: 13.41 }, { key: 'malacca', name: "मलक्का ", lon: 102.25, lat: 2.2, y: 1400 },
  { key: 'samarkand', name: "समरकंद", lon: 66.96, lat: 39.65 },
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
  { key: 'mongolia', pow: 'yuan', seed: [108.5, 47.5], d0: 1200, d1: 1206, far: 9, where: any(C("मंगोलिया"), is('China', t => t.lat > 41 && t.lon < 121 && t.lon > 96)) },
  { key: 'mXia', pow: 'yuan', seed: [106, 41.5], d0: 1209, d1: 1227, far: 9, where: inXia },
  { key: 'mJin', pow: 'yuan', seed: [114, 43], d0: 1211, d1: 1234, far: 11, where: inJin },                                // Zhongdu 1215, Kaifeng 1233, Caizhou 1234
  { key: 'mDali', pow: 'yuan', a: 1253, where: inDali },
  { key: 'mSong', pow: 'yuan', seed: [112.1, 32.0], d0: 1268, d1: 1279, far: 13, where: inSong },                          // from Xiangyang (siege 1268–1273) to Yamen
  { key: 'xia', pow: 'jin', where: inXia },
  { key: 'jin', pow: 'jin', where: inJin },
  { key: 'song', pow: 'song', where: inSong },
];
export const DYN = [
  { key: 'song', name: "दक्षिणी सुंग", who: "चीनी", a: 1127, b: 1279, cap: "लिनान (हांगझू)" },
  { key: 'jin', name: "जिन", who: "जुरचेन", a: 1115, b: 1234, cap: "चोंगदू (बीजिंग), फिर कैफ़ेंग" },
  { key: 'xia', name: "शी श्या", who: "तंगुत", a: 1038, b: 1227, cap: "शिंगचिंग (यिनचुआन)" },
  { key: 'yuan', name: "युआन ", who: "मंगोल", a: 1271, b: 1368, cap: "दादू (बीजिंग)" },
  { key: 'ming', name: "मिंग ", who: "चीनी", a: 1368, b: 1644, cap: "नानजिंग; 1421 से बीजिंग" },
];
export const dynNow = y => y < 1234 ? "दक्षिण में दक्षिणी सुंग; उत्तर में जिन" : y < 1271 ? "दक्षिणी सुंग; उत्तर मंगोलों के पास" : y < 1279 ? "युआन सुंग को जीत लेते हैं" : y < 1368 ? "युआन (मंगोल) शासन" : "मिंग";
export const NEIGHBORS = [
  { place: "जापान", a: "कामाकुरा शोगुनी शासन", da: '1185–1333', b: "आशिकागा शोगुनी शासन", db: '1336–1573' },
  { place: "कोरिया", a: "कोर्यो", da: '918–1392', b: "जोसियन", db: '1392–1897' },
  { place: "वियतनाम (दाई वियत)", a: "त्रान राजवंश", da: '1225–1400', b: "मिंग कब्ज़ा, फिर ले राजवंश", db: '1407–1427; 1428–1789' },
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
export const capital = y => y < 1215 ? "चोंगदू (जिन)" : y < 1267 ? "चोंगदू (मंगोल)" : y < 1368 ? "दादू (युआन की राजधानी)" : y < 1421 ? "बेइपिंग (मिंग)" : "बीजिंग (मिंग की राजधानी)";

// ---------- 1.2 Dar al-Islam ----------
export const STATES_DI = [
  { name: "रूम के सल्जूक", a: 1077, b: 1308, where: "अनातोलिया", note: "तुर्क सुल्तान; 1243 से मंगोलों के सामंत" },
  { name: "अय्यूबी", a: 1171, b: 1250, where: "मिस्र, सीरिया", note: "सलाहुद्दीन का राजवंश; धर्मयोद्धाओं से लड़ा" },
  { name: "दिल्ली सल्तनत", a: 1206, b: 1526, where: "उत्तर भारत", note: "हिंदू बहुसंख्या पर शासन करने वाले तुर्क सुल्तान" },
  { name: "नस्री ग्रेनाडा", a: 1232, b: 1492, where: "दक्षिणी स्पेन", note: "इबेरिया का अंतिम मुस्लिम राज्य" },
  { name: "मामलूक सल्तनत", a: 1250, b: 1517, where: "मिस्र, सीरिया, हिजाज़", note: "ग़ुलाम सैनिक जो सुल्तान बन गए" },
  { name: "इल-ख़ानत ", a: 1256, b: 1335, where: "ईरान, इराक़", note: "मंगोल; 1295 से मुसलमान" },
  { name: "ओटोमन ", a: 1299, b: 1922, where: "अनातोलिया, बाल्कन", note: "ग़ाज़ियों का एक तुर्क सीमांत राज्य" },
  { name: "तैमूरी", a: 1370, b: 1507, where: "मध्य एशिया, ईरान", note: "तैमूर की विजयें और उसके उत्तराधिकारी" },
];
export const SCHOLARS = [
  { name: "इब्न रुश्द (एवेरोज़)", life: '1126–1198', what: "अरस्तू पर टीकाएँ, जो यूरोप में लैटिन में पढ़ी गईं" },
  { name: "नसीरुद्दीन तूसी", life: '1201–1274', what: "त्रिकोणमिति; ग्रहों के मॉडल; मराग़ा वेधशाला (1259)" },
  { name: "रूमी", life: '1207–1273', what: "सूफ़ी कवि; उनके अनुयायियों ने मेवलेवी संप्रदाय की स्थापना की" },
  { name: "इब्न बतूता ", life: "1304–लगभग 1369", what: "मोरक्को से चीन तक मुस्लिम जगत की यात्रा की, 1325–1354" },
  { name: "इब्न ख़ल्दून", life: '1332–1406', what: "मुक़द्दिमा (1377): राजवंशों के उत्थान और पतन का एक सिद्धांत" },
];
// Hülegü's march on Baghdad, 1256–1258: Samarkand, Merv, Tus, Rey, Hamadan, Baghdad
export const HULEGU = { pts: [[66.96, 39.65], [61.8, 37.6], [59.6, 36.3], [55.0, 35.9], [51.4, 35.6], [48.5, 34.8], [46.2, 34.2], [44.4, 33.3]], from: 1256, to: 1258 };
export const DI_PLACES = [
  { key: 'baghdad', name: "बग़दाद ", lon: 44.4, lat: 33.3, sub: "1258 में लूटा गया" }, { key: 'cairo', name: "काहिरा", lon: 31.24, lat: 30.04, sub: "मामलूक राजधानी " },
  { key: 'maragheh', name: "मराग़ा", lon: 46.27, lat: 37.39, y: 1259, sub: "तूसी की वेधशाला" }, { key: 'konya', name: "कोन्या", lon: 32.48, lat: 37.87, sub: "सल्जूक राजधानी; रूमी" },
  { key: 'bursa', name: "बुर्सा", lon: 29.06, lat: 40.18, y: 1326, sub: "पहली उस्मानी राजधानी" }, { key: 'granada', name: "ग्रेनाडा", lon: -3.6, lat: 37.18, sub: "नस्री राज्य" },
  { key: 'delhi', name: "दिल्ली", lon: 77.2, lat: 28.6, sub: "दिल्ली सल्तनत" }, { key: 'samarkand', name: "समरकंद", lon: 66.96, lat: 39.65, y: 1370, sub: "तैमूर की राजधानी" },
  { key: 'mecca', name: "मक्का ", lon: 39.83, lat: 21.42, sub: "हज" },
];

// ---------- 1.3 South and Southeast Asia ----------
export const STATES_SA = [
  { name: "दिल्ली सल्तनत", faith: 'Muslim', dates: '1206–1526', how: "तुर्क घुड़सवार; अधिकारियों को भूमि अनुदान (इक़्ता); ग़ैर-मुसलमानों पर जज़िया कर" },
  { name: "विजयनगर", faith: "हिंदू", dates: '1336–1646', how: "योद्धा राजा, मंदिरों को संरक्षण और कर; बहमनी सुल्तानों से युद्ध" },
  { name: "राजपूत राज्य", faith: "हिंदू", dates: "लगभग 700 से", how: "राजस्थान के क़िलों को दिल्ली के विरुद्ध थामे रखने वाले योद्धा कुल" },
  { name: "श्रीविजय", faith: "बौद्ध", dates: "लगभग 650–लगभग 1300", how: "मलक्का जलडमरूमध्य में जहाज़ों से शुल्क" },
  { name: "मजापहित", faith: 'Hindu-Buddhist', dates: "1293–लगभग 1527", how: "जावा का चावल और समुद्री व्यापार; द्वीपों से कर" },
  { name: "खमेर साम्राज्य", faith: "हिंदू, फिर बौद्ध", dates: '802–1431', how: "अंगकोर के आसपास सिंचित चावल; देव-राजा" },
  { name: "सिंहल राज्य", faith: "बौद्ध", dates: "लगभग 400 ईसा पूर्व के दशकों–1815", how: "श्रीलंका के थेरवाद बौद्ध राजा" },
];
export const ANGKOR = { built: "लगभग 1113–1150", king: "सूर्यवर्मन द्वितीय", god: "विष्णु", ha: 160, jvii: "लगभग 1181–1218", sacked: 1431 };   // site area: about 160 hectares
// a merchant ship's round trip, Gujarat to Malacca and back: how Islam crossed the Bay of Bengal
export const VOYAGE = { pts: [[72.6, 21.6], [72.2, 17], [74.6, 12.5], [75.8, 9.6], [77.6, 7.4], [80.6, 5.6], [86, 5.6], [92, 5.6], [95.6, 5.9], [98.4, 4.6], [100.6, 3.4], [102.25, 2.05]], leg: 7.5 };   // s per leg: two round trips a run
export const SA_PLACES = [
  { key: 'delhi', name: "दिल्ली", lon: 77.2, lat: 28.6, pal: 'red' }, { key: 'hampi', name: "हम्पी", lon: 76.46, lat: 15.33, y: 1336, pal: 'blue' },
  { key: 'pagan', name: "पगान", lon: 94.86, lat: 21.17, pal: 'blue' }, { key: 'palembang', name: "पालेम्बांग", lon: 104.75, lat: -2.99, pal: 'blue' },
  { key: 'trowulan', name: "त्रोवुलान", lon: 112.38, lat: -7.56, y: 1293, pal: 'blue' }, { key: 'malacca', name: "मलक्का ", lon: 102.25, lat: 2.2, y: 1400, pal: 'red' },
  { key: 'pasai', name: "पासाई", lon: 97.15, lat: 5.15, y: 1290, pal: 'red' },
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
  { key: 'maya', pow: 'other', where: any(is('Mexico', t => t.lon > -91.6 && t.lat > 17.6), C("बेलीज़"), is("ग्वाटेमाला", t => t.lat > 15.4)) },
  { key: 'incaCity', pow: 'inca', where: near(-72, -13.5, 1.3) },                                                     // the kingdom of Cuzco, before Pachacuti
  { key: 'inca', pow: 'inca', seed: [-72, -13.5], d0: 1438, d1: 1527, far: 22, where: tag(P(INCA), ["पेरू", "इक्वाडोर", "बोलीविया", "चिली", "अर्जेंटीना", "कोलंबिया"]) },
  { key: 'chimu', pow: 'other', b: 1470, where: is("पेरू", t => t.lat > -10.5 && t.lat < -3.6 && t.lon < -77.6) },
];
export const MEXICA = { founded: 1325, alliance: 1428, provinces: 38, city: '150,000–250,000' };   // Codex Mendoza (1540s): 38 tributary provinces; Tenochtitlan's population: estimates vary
export const INCA_FACTS = { pachacuti: '1438–1471', topa: '1471–1493', huayna: '1493–1527', roads: 30000 };   // UNESCO, Qhapaq Ñan: about 30,000 km
// the Inca roads from Cuzco: the highland road north to Quito and south toward Santiago, grown with the empire
export const ROADS = {
  north: [[-72, -13.5], [-74.0, -13.6], [-75.5, -11.8], [-76.6, -9.9], [-78.5, -7.16], [-79.0, -2.9], [-78.5, -0.22]],
  south: [[-72, -13.5], [-69.5, -15.8], [-67.5, -18.5], [-65.7, -21.4], [-66.3, -24.5], [-67.6, -28.5], [-69.0, -32.0], [-70.65, -33.45]],
};
export const AM_PLACES = [
  { key: 'mayapan', name: "मायापान", lon: -89.46, lat: 20.63, y: 1220, end: 1441, pal: 'dark' }, { key: 'tzintzuntzan', name: "सिन्सुन्सान", lon: -101.58, lat: 19.63, y: 1320, pal: 'dark' },
  { key: 'chan-chan', name: "चान चान", lon: -79.07, lat: -8.1, pal: 'dark' }, { key: 'quito', name: "कीतो", lon: -78.5, lat: -0.22, y: 1490, pal: 'blue' },
];

// ---------- 1.5 Africa ----------
export const MALI = { founded: 1235, musa: "लगभग 1312–1337 ", hajj: 1324, mosque: 1327, battuta: 1352 };   // Mansa Musa's reign: dates vary
export const ZIMBABWE = { from: "लगभग 1200", to: "लगभग 1450", wall: 250, height: 11, tower: 10, people: '10,000–20,000' };   // Great Enclosure: about 250 m round, up to 11 m high; conical tower about 10 m
export const LALIBELA = { churches: 11, reign: "लगभग 1181–1221", solomonic: 1270 };   // UNESCO: 11 rock-hewn churches
// Mansa Musa's road to Mecca (schematic): Niani, across the Sahara to Cairo, then by the pilgrim road to Mecca
export const HAJJ = { pts: [[-8.4, 11.4], [-6.0, 14.6], [-3.0, 16.77], [-0.5, 21.0], [0.3, 27.9], [8.5, 30.0], [18.0, 29.4], [25.5, 29.2], [31.24, 30.04], [34.0, 28.8], [36.6, 26.0], [39.0, 23.5], [39.83, 21.42]],
  grow: [1324, 1336], walk: 15 };   // s for the caravan's trip: two a run
export const AF_PLACES = [
  { key: 'niani', name: "नियानी ", lon: -8.4, lat: 11.4, y: 1235, pal: 'red' }, { key: 'kano', name: "कानो", lon: 8.52, lat: 12.0, pal: 'blue' },
  { key: 'kilwa', name: "किलवा ", lon: 39.51, lat: -8.96, pal: 'red' }, { key: 'mombasa', name: "मोम्बासा ", lon: 39.67, lat: -4.05, pal: 'red' }, { key: 'mogadishu', name: "मोगादिशु ", lon: 45.34, lat: 2.04, pal: 'red' },
  { key: 'mbanza-kongo', name: "म्बांज़ा कोंगो", lon: 14.25, lat: -6.27, y: 1390, pal: 'blue' }, { key: 'benin', name: "बेनिन", lon: 5.62, lat: 6.34, pal: 'blue' },
  { key: 'cairo', name: "काहिरा", lon: 31.24, lat: 30.04, pal: 'red' }, { key: 'mecca', name: "मक्का ", lon: 39.83, lat: 21.42, pal: 'red' },
];

// ---------- 1.6 Europe: the manor's three fields in rotation, a year at a time (three years a run) ----------
export const MANOR = { run: 30, years: 3 };
export const FIELDS = ["उत्तरी खेत", "पूर्वी खेत", "दक्षिणी खेत"];
export const ROLES = [
  { key: 'winter', name: "शीतकालीन अनाज (गेहूँ, राई)", short: "शीतकालीन अनाज", h: 1 },
  { key: 'spring', name: "वसंत की फ़सलें (जई, जौ, मटर, सेम)", short: "वसंत की फ़सलें", h: 0.62 },
  { key: 'fallow', name: "परती, चराई और खाद वाली", short: 'fallow', h: 0 },
];
export const roleOf = (field, year) => (field + year) % 3;       // a field goes winter → spring → fallow → winter
export const manorNow = c => { const v = 3 * frac(c / MANOR.run), k = Math.floor(v); return { k, w: v - k, roles: [0, 1, 2].map(i => roleOf(i, k)) }; };
export const CROPPED = { two: 1 / 2, three: 2 / 3 };              // the share of arable in crops each year
export const FEUDAL = [
  { key: 'serfs', name: "किसान और भूदास", pal: 'red', n: 12, owes: "स्वामी को श्रम, लगान और शुल्क", gets: "खेती के लिए भूमि, सुरक्षा" },
  { key: 'knights', name: 'knights', pal: 'paper', n: 6, owes: "सैन्य सेवा", gets: "एक जागीर (एक मेनर)" },
  { key: 'lords', name: "स्वामी और बिशप", pal: 'blue', n: 4, owes: "राजा के प्रति निष्ठा, नाइट और परामर्श", gets: "बड़ी जागीरें" },
  { key: 'king', name: "राजा", pal: 'blue', n: 1, owes: "सुरक्षा; चर्च द्वारा अभिषिक्त", gets: "निष्ठा और सेवा" },
];
export const PLAGUE = { from: 1347, to: 1351, share: "एक-तिहाई से आधा" };

// ---------- 1.7 comparison: states on one strip, by region; f is the rulers' faith (as on the cover) ----------
export const ROWS = [
  { key: 'ea', name: "पूर्वी एशिया" }, { key: 'di', name: "दार अल-इस्लाम" }, { key: 'sa', name: "दक्षिण, दक्षिण-पूर्व एशिया" },
  { key: 'am', name: "अमेरिका" }, { key: 'af', name: "अफ़्रीका" }, { key: 'eu', name: "यूरोप" },
];
export const BARS = [
  { r: 'ea', name: "दक्षिणी सुंग", a: 1127, b: 1279, f: 'asian' }, { r: 'ea', name: "युआन ", a: 1271, b: 1368, f: 'mongol' }, { r: 'ea', name: "मिंग ", a: 1368, b: 1644, f: 'asian' },
  { r: 'di', name: "अब्बासी", a: 750, b: 1258, f: 'islam' }, { r: 'di', name: "मामलूक", a: 1250, b: 1517, f: 'islam' }, { r: 'di', name: "इल-ख़ानत ", a: 1256, b: 1335, f: 'mongol' },
  { r: 'di', name: "ओटोमन ", a: 1299, b: 1922, f: 'islam' },
  { r: 'sa', name: "दिल्ली सल्तनत", a: 1206, b: 1526, f: 'islam' }, { r: 'sa', name: "खमेर", a: 802, b: 1431, f: 'asian' },
  { r: 'sa', name: "मजापहित", a: 1293, b: 1527, f: 'asian' }, { r: 'sa', name: "विजयनगर", a: 1336, b: 1646, f: 'asian' },
  { r: 'am', name: "मायापान", a: 1220, b: 1441, f: 'local' }, { r: 'am', name: "चिमू", a: 900, b: 1470, f: 'local' }, { r: 'am', name: "मेक्सिका", a: 1325, b: 1521, f: 'local' },
  { r: 'am', name: "इंका साम्राज्य", a: 1438, b: 1533, f: 'local' },
  { r: 'af', name: "ग्रेट ज़िम्बाब्वे", a: 1220, b: 1450, f: 'local' }, { r: 'af', name: "माली", a: 1235, b: 1600, f: 'islam' }, { r: 'af', name: "सुलैमानी इथियोपिया", a: 1270, b: 1974, f: 'christ' },
  { r: 'eu', name: "बाइज़ेंटाइन साम्राज्य", a: 330, b: 1453, f: 'christ' }, { r: 'eu', name: "पवित्र रोमन साम्राज्य", a: 962, b: 1806, f: 'christ' }, { r: 'eu', name: "नस्री ग्रेनाडा", a: 1232, b: 1492, f: 'islam' },
];
export const TIME = { from: 1200, to: 1450 };
