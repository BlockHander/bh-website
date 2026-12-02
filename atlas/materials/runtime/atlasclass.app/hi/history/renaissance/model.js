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
  { pow: 'mon', name: "ग्रेनाडा", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "नवारा", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "आरागोन का राजमुकुट", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "कास्तील", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "कोर्सिका (जेनोआ)", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "सवॉय", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "अल्सास", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "फ़्रांश-कोंते", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "लोरेन", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "बर्गंडी", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "प्रोवांस", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "ब्रिटनी", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "गैस्कनी", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "स्कॉटलैंड", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "इंग्लैंड और वेल्स", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "पवित्र रोमन साम्राज्य", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["जर्मनी", "ऑस्ट्रिया", "चेकिया", "स्विट्ज़रलैंड", "नीदरलैंड", "बेल्जियम", "स्लोवेनिया"].includes(t.country) },
  { pow: 'div', name: "इतालवी राज्य", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "उस्मानी रूमेलिया और अनातोलिया", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["तुर्की", "बुल्गारिया", "मैसेडोनिया"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "बोस्निया", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "क्रीमिया", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "सीरिया", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["सीरिया", "लेबनान", "जॉर्डन"].includes(t.country) },
  { pow: 'ott', name: "अल्जीयर्स", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "तूनिस", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "एक नई राजशाही", div: "विभाजित भूमियाँ", ott: "उस्मानी साम्राज्य" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "उस्मानी कॉन्स्टेंटिनोपल ले लेते हैं; सौ वर्षीय युद्ध समाप्त होता है" },
  { y: 1455, text: "गुटेनबर्ग बाइबिल माइंज़ में छपती है (लगभग 1455)" },
  { y: 1469, text: "कास्तील की इसाबेला का आरागोन के फ़र्डिनेंड से विवाह" },
  { y: 1477, text: "फ़्रांस का लुई ग्यारहवाँ बर्गंडी ले लेता है" },
  { y: 1485, text: "हेनरी सप्तम ट्यूडर राजवंश की स्थापना करता है" },
  { y: 1492, text: "ग्रेनाडा गिरता है; कोलंबस कास्तील के लिए रवाना होता है" },
  { y: 1494, text: "फ़्रांस इटली पर आक्रमण करता है; तोरदेसिय्यास की संधि" },
  { y: 1498, text: "वास्को द गामा समुद्र के रास्ते भारत पहुँचता है" },
  { y: 1513, text: "मैकियावेली द प्रिंस लिखता है" },
  { y: 1517, text: "लूथर अपने पंचानबे शोध-प्रबंध लगाता है" },
  { y: 1526, text: "उस्मानी मोहाच में जीतते हैं" },
  { y: 1534, text: "सर्वोच्चता अधिनियम: हेनरी अष्टम इंग्लैंड के चर्च का प्रमुख बनता है" },
  { y: 1555, text: "ऑग्सबर्ग की शांति" },
  { y: 1571, text: "उस्मानी साइप्रस ले लेते हैं; लेपांतो" },
  { y: 1588, text: "स्पेनी आर्मडा विफल होता है" },
  { y: 1598, text: "नांत का आदेश-पत्र" },
  { y: 1603, text: "स्कॉटलैंड का जेम्स षष्ठम इंग्लैंड का जेम्स प्रथम बनता है" },
  { y: 1609, text: "एम्सटर्डम का बैंक स्थापित होता है" },
  { y: 1618, text: "तीस वर्षीय युद्ध शुरू होता है" },
  { y: 1648, text: "वेस्टफ़ेलिया की शांति" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "फ़्लोरेंस", y: 1450, lon: 11.25, lat: 43.77, what: "मेदिची बैंक और पुनर्जागरण" },
  { key: 'mainz', name: "माइंज़", y: 1455, lon: 8.27, lat: 50.0, what: "गुटेनबर्ग का छापाख़ाना (लगभग 1455)" },
  { key: 'venice', name: "वेनिस ", y: 1494, lon: 12.34, lat: 45.44, what: "एल्डीन प्रेस (लगभग 1494 से)" },
  { key: 'lisbon', name: "लिस्बन", y: 1497, lon: -9.14, lat: 38.72, what: "वास्को द गामा भारत के लिए रवाना होता है, 1497" },
  { key: 'seville', name: "सेविया", y: 1503, lon: -5.98, lat: 37.39, what: "कासा दे कोंत्राताथियोन, 1503" },
  { key: 'rome', name: "रोम", y: 1506, lon: 12.48, lat: 41.9, what: "नया सेंट पीटर्स शुरू हुआ, 1506" },
  { key: 'antwerp', name: "एंटवर्प", y: 1531, lon: 4.4, lat: 51.22, what: "इसका नया बाज़ार-भवन, 1531" },
  { key: 'london', name: "लंदन", y: 1600, lon: -0.13, lat: 51.5, what: "ईस्ट इंडिया कंपनी, 1600" },
  { key: 'amsterdam', name: "एम्स्टर्डम", y: 1609, lon: 4.9, lat: 52.37, what: "एम्सटर्डम का बैंक, 1609" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "स्पेनी धर्म-न्यायालय (इनक्विज़िशन)", y: 1478, lon: -5.98, lat: 37.39, text: "फ़र्डिनेंड और इसाबेला के अनुरोध पर पोप के आदेश-पत्र से स्थापित, 1478; इसका पहला न्यायाधिकरण सेविल में बैठा, 1480" },
  { key: 'granada', name: "ग्रेनाडा का पतन", y: 1492, lon: -3.6, lat: 37.18, text: "स्पेन का अंतिम मुस्लिम राज्य गिरता है; बपतिस्मा से इनकार करने वाले यहूदी उसी वर्ष निष्कासित किए जाते हैं" },
  { key: 'bologna', name: "बोलोन्या का समझौता (कॉनकॉर्डैट)", y: 1516, lon: 11.34, lat: 44.49, text: "पोप लियो दशम फ़्रांसिस प्रथम को फ़्रांस के बिशप और मठाधीश नामित करने देता है" },
  { key: 'prince', name: "द प्रिंस", y: 1513, lon: 11.25, lat: 43.77, text: "फ़्लोरेंस में पद से बाहर मैकियावेली सत्ता की अपनी पुस्तिका लिखता है (छपी 1532)" },
  { key: 'supremacy', name: "सर्वोच्चता अधिनियम", y: 1534, lon: -0.13, lat: 51.5, text: "संसद हेनरी अष्टम को इंग्लैंड के चर्च का सर्वोच्च प्रमुख बनाती है" },
  { key: 'augsburg', name: "ऑग्सबर्ग की शांति", y: 1555, lon: 10.9, lat: 48.37, text: "हर जर्मन राजकुमार अपनी भूमि के लिए लूथरवाद या कैथोलिक मत चुनता है" },
  { key: 'bodin', name: "बोदां की छह पुस्तकें", y: 1576, lon: 2.35, lat: 48.85, text: "ज़ां बोदां संप्रभुता को परिभाषित करता है: राष्ट्रमंडल की निरपेक्ष और स्थायी शक्ति" },
  { key: 'nantes', name: "नांत का आदेश-पत्र", y: 1598, lon: -1.55, lat: 47.22, text: "हेनरी चतुर्थ ह्यूगनॉटों को निर्धारित स्थानों में पूजा की स्वतंत्रता देता है" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "पेट्रार्क", text: "कवि और विद्वान जिसने खोए हुए लैटिन ग्रंथों को खोज निकाला" },
  { key: 'schism', a: 1378, b: 1417, name: "महान विभेद", text: "दो, फिर तीन प्रतिद्वंद्वी पोप; कॉन्स्टेंस की परिषद में समाप्त" },
  { key: 'dome', a: 1420, b: 1436, name: "ब्रुनेलेस्की का गुंबद", text: "फ़्लोरेंस के गिरजाघर का गुंबद" },
  { key: 'bible', a: 1454, b: 1455, name: "गुटेनबर्ग बाइबिल", text: "यूरोप में चल धातु-टाइप से छपी पहली बड़ी पुस्तक" },
  { key: 'david', a: 1501, b: 1504, name: "माइकलएंजेलो का डेविड", text: "फ़्लोरेंस गणराज्य के लिए तराशा गया" },
  { key: 'sistine', a: 1508, b: 1512, name: "सिस्टीन की छत", text: "पोप जूलियस द्वितीय के लिए माइकलएंजेलो द्वारा चित्रित" },
  { key: 'utopia', a: 1516, b: 1516, name: "यूटोपिया; यूनानी नया नियम", text: "थॉमस मोर का यूटोपिया और इरैस्मस का यूनानी नया नियम" },
  { key: 'luther', a: 1517, b: 1521, name: "लूथर", text: "पंचानबे शोध-प्रबंध, 1517; बहिष्कृत 1521" },
  { key: 'trent', a: 1545, b: 1563, name: "ट्रेंट की परिषद", text: "कैथोलिक चर्च प्रोटेस्टेंटों को उत्तर देता है" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "सौ वर्षीय युद्ध", text: "इंग्लैंड और फ़्रांस" },
  { key: 'plague', a: 1347, b: 1351, name: "ब्लैक डेथ ", text: "शायद यूरोप की एक-तिहाई जनसंख्या मरती है (अनुमान अलग-अलग हैं)" },
  { key: 'const', a: 1453, b: 1453, name: "कॉन्स्टेंटिनोपल का पतन", text: "उस्मानी बाइज़ेंटाइन साम्राज्य का अंत करते हैं" },
  { key: 'columbus', a: 1492, b: 1493, name: "कोलंबस", text: "कास्तील के लिए अटलांटिक के पार पहली यात्रा" },
  { key: 'italian', a: 1494, b: 1559, name: "इतालवी युद्ध", text: "फ़्रांस और स्पेन इटली के लिए लड़ते हैं" },
  { key: 'mexico', a: 1519, b: 1521, name: "मेक्सिको की विजय", text: "कोर्तेस और उसके मूल निवासी सहयोगी तेनोचतित्लान ले लेते हैं" },
  { key: 'augsburg', a: 1555, b: 1555, name: "ऑग्सबर्ग की शांति", text: "जर्मन राजकुमार अपनी भूमि का धर्म चुनते हैं" },
  { key: 'dutch', a: 1568, b: 1648, name: "डच विद्रोह", text: "उत्तरी नीदरलैंड स्पेन से अलग होते हैं" },
  { key: 'thirty', a: 1618, b: 1648, name: "तीस वर्षीय युद्ध", text: "वेस्टफ़ेलिया की शांति से समाप्त" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "शायद एक-तिहाई", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "पेट्रार्क", life: '1304–1374', work: "सिसरो के पत्र इकट्ठे और नक़ल किए; मानवतावाद का पिता कहा गया" },
  { name: "लेओनार्दो ब्रूनी", life: "लगभग 1370–1444", work: "फ़्लोरेंस का चांसलर; फ़्लोरेंसवासियों का इतिहास; नागरिक मानवतावाद" },
  { name: "लेओन बतिस्ता अल्बर्टी", life: '1404–1472', work: "चित्रकला पर (1435): परिप्रेक्ष्य के नियम" },
  { name: "लोरेंत्सो वाल्ला", life: "लगभग 1407–1457", work: "कॉन्स्टेंटाइन के दानपत्र को जाली सिद्ध किया (1440)" },
  { name: "मार्सिलियो फ़िचिनो", life: '1433–1499', work: "मेदिची के लिए प्लेटो का लैटिन में अनुवाद किया" },
  { name: "पिको देला मिरांदोला", life: '1463–1494', work: "मनुष्य की गरिमा पर भाषण (1486)" },
  { name: "बाल्दासारे कास्तिल्योने", life: '1478–1529', work: "दरबारी की पुस्तक (1528)" },
];
export const ARTISTS = [
  { name: "फ़िलिप्पो ब्रुनेलेस्की", life: '1377–1446', work: "फ़्लोरेंस के गिरजाघर का गुंबद; रेखीय परिप्रेक्ष्य दिखाया (लगभग 1415–1420)" },
  { name: "दोनातेल्लो", life: "लगभग 1386–1466", work: "काँसे का डेविड, प्राचीन काल के बाद पहली स्वतंत्र खड़ी नग्न मूर्ति" },
  { name: "मसाचियो", life: '1401–1428', work: "पवित्र त्रिदेव (लगभग 1427), कठोर परिप्रेक्ष्य में चित्रित" },
  { name: "लियोनार्दो दा विंची", life: '1452–1519', work: "अंतिम भोज (लगभग 1495–1498)" },
  { name: "माइकलएंजेलो", life: '1475–1564', work: "डेविड (1501–1504); सिस्टीन चैपल की छत (1508–1512)" },
  { name: "राफ़ाएल", life: '1483–1520', work: "एथेंस का विद्यालय (1509–1511), पोप जूलियस द्वितीय के लिए" },
  { name: "आंद्रेया पल्लादियो", life: '1508–1580', work: "रोमन आदर्शों पर विलाएँ; वास्तुकला की चार पुस्तकें (1570)" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "फ़्लोरेंस", side: 'it', lon: 11.25, lat: 43.77, who: "जहाँ यह शुरू हुआ" },
  { key: 'n-venice', name: "वेनिस ", side: 'it', lon: 12.34, lat: 45.44, who: "छापाख़ाने वाले, चित्रकार, एल्डीन प्रेस" },
  { key: 'n-rome', name: "रोम", side: 'it', lon: 12.48, lat: 41.9, who: "पुनर्जागरण के पोप" },
  { key: 'n-bruges', name: "ब्रुग्स", side: 'no', lon: 3.22, lat: 51.21, who: "यान फ़ान आइक (मृत्यु 1441): तैल-चित्रकला, बारीकी से देखा विवरण" },
  { key: 'n-nuremberg', name: "नूर्नबर्ग", side: 'no', lon: 11.08, lat: 49.45, who: "अल्ब्रेख़्त ड्यूरर (1471–1528): उत्कीर्णन और काष्ठ-छापे" },
  { key: 'n-rotterdam', name: "रॉटरडैम", side: 'no', lon: 4.48, lat: 51.92, who: "इरैस्मस (लगभग 1466–1536) का जन्म यहीं हुआ" },
  { key: 'n-basel', name: "बेज़ल", side: 'no', lon: 7.59, lat: 47.56, who: "इरैस्मस का यूनानी नया नियम, फ़्रोबेन द्वारा छापा गया, 1516" },
  { key: 'n-london', name: "लंदन", side: 'no', lon: -0.13, lat: 51.5, who: "थॉमस मोर, यूटोपिया (1516)" },
  { key: 'n-antwerp', name: "एंटवर्प", side: 'no', lon: 4.4, lat: 51.22, who: "पीटर ब्रूगेल द एल्डर (लगभग 1525–1569): किसान जीवन" },
  { key: 'n-alcala', name: "अल्काला", side: 'no', lon: -3.36, lat: 40.48, who: "कार्डिनल सिस्नेरोस का विश्वविद्यालय; कॉम्प्लूटेंसियन बहुभाषी बाइबिल (छपी 1514–1517)" },
  { key: 'n-bordeaux', name: "बोर्दो", side: 'no', lon: -0.58, lat: 44.84, who: "मोन्तेन, निबंध (1580)" },
  { key: 'n-amsterdam', name: "एम्स्टर्डम", side: 'no', lon: 4.9, lat: 52.37, who: "रेम्ब्रांट (1606–1669): प्रकाश और छाया में साधारण लोग" },
];
export const TRAVELS = [
  { key: 'durer', who: "ड्यूरर", text: "न्यूरेम्बर्ग से वेनिस, 1494–1495 (और फिर 1505–1507)", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "इरैस्मस", text: "इटली, 1506–1509 (वेनिस में छापाख़ाने वाले आल्दुस के साथ, 1508), फिर लंदन, 1509", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "जर्मन छापाख़ाने वाले", text: "राइनलैंड से रोम के पास सुबियाको तक, 1465: इटली का पहला छापाख़ाना", pal: 'blue', u: [0.6, 0.86],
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
export const pressPhase = u => u < 0.18 ? "टाइप पर स्याही लगाना" : u < 0.32 ? "काग़ज़ की चादर बिछाना" : u < 0.42 ? "तल को अंदर सरकाना" : u < 0.62 ? "छड़ खींचना" : u < 0.74 ? "तल को बाहर सरकाना" : "छपी चादर उठाना";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "माइंज़", y: '1450s', who: "योहानेस गुटेनबर्ग" }, { town: "सुबियाको", y: '1465', who: "स्वाइनहाइम और पन्नार्त्स, जर्मनी से" },
  { town: "रोम", y: '1467', who: "वही साझेदार" }, { town: "वेनिस ", y: '1469', who: "श्पायर का योहान" },
  { town: "पेरिस", y: '1470', who: "सोरबोन में एक छापाख़ाना" }, { town: "क्राकोव", y: '1473', who: '' },
  { town: "वेस्टमिंस्टर", y: '1476', who: "विलियम कैक्स्टन, इंग्लैंड का पहला छापाख़ाने वाला" }, { town: "लिस्बन", y: '1489', who: '' },
];
export const PRINT = { bible: "लगभग 1455", towns: "लगभग 240 से 270", copies: "20 मिलियन से अधिक", impressions: "1,500 से 3,600", caxtonChaucer: "लगभग 1476" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "चुंबकीय कंपास", from: "चीन (लगभग 1100 तक समुद्र में प्रयोग)", use: "हर मौसम में दिशा-सूचक" },
  { key: 'rudder', name: "पिछले स्तंभ की पतवार", from: "पहले चीन में; उत्तरी यूरोप में लगभग 1200 तक", use: "पीछे से भारी ढाँचे को दिशा देना" },
  { key: 'lateen', name: "लैटीन पाल", from: "हिंद महासागर और भूमध्य सागर", use: "तिकोने पाल जो हवा के और निकट चल सकते हैं" },
  { key: 'astrolabe', name: "एस्ट्रोलैब और चतुर्थांश (क्वाड्रैंट)", from: "यूनानी, फिर इस्लामी, खगोलविज्ञान", use: "सूर्य या ध्रुव तारे की ऊँचाई: अक्षांश" },
  { key: 'portolan', name: "पोर्टोलान नक़्शे", from: "भूमध्यसागरीय नक़्शानवीस, 1200 के दशक के उत्तरार्ध से", use: "तट, बंदरगाह और कुतुबनुमा के दिशा-कोण" },
  { key: 'guns', name: "बंदूकें और बारूद", from: "बारूद चीन से; यूरोप में ढले तोप", use: "समुद्र में और क़िलों के विरुद्ध मारक शक्ति" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "बार्टोलोमेउ दियास", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "केप ऑफ़ गुड होप का चक्कर लगाता है",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "क्रिस्टोफ़र कोलंबस", pow: "कास्तील", side: 'ib', years: '1492–1493', y: 1492, what: "पश्चिम की ओर एशिया के लिए चलते हुए कैरिबियन पहुँचता है",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "जॉन काबोट", pow: "इंग्लैंड", side: 'at', years: '1497', y: 1497, what: "न्यूफ़ाउंडलैंड या केप ब्रेटन पहुँचता है",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "वास्को दा गामा", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "अफ़्रीका का चक्कर लगाकर भारत के कालीकट पहुँचता है",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "पेद्रो अल्वारेस काब्राल", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "भारत के लिए निकला, ब्राज़ील में उतरता है",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "फ़र्डिनेंड मैगलन और ख़ुआन सेबास्तियान एल्कानो", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "विश्व की पहली परिक्रमा",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "जैक कार्टियर", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "सेंट लॉरेंस नदी में ऊपर जाता है",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "हेनरी हडसन", pow: "डच ईस्ट इंडिया कंपनी", side: 'at', years: '1609', y: 1609, what: "एशिया का मार्ग खोजता है; हडसन नदी में ऊपर तक जाता है",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "हिस्पानिओला और क्यूबा", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["क्यूबा", "हैती", "डोमिनिकन गणराज्य", "जमैका", "प्यूर्टो रिको"].includes(t.country) },
  { side: 'ib', name: "न्यू स्पेन", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["ग्वाटेमाला", "अल सल्वाडोर", "होंडुरास", "निकारागुआ", "कोस्टा रिका", "पनामा"].includes(t.country) },
  { side: 'ib', name: "पेरू", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["पेरू", "इक्वाडोर", "बोलीविया", "कोलंबिया", "वेनेज़ुएला"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "रियो दे ला प्लाता", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "फ़िलीपींस", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "फ़्लोरिडा", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "न्यू फ़्रांस", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "वर्जीनिया", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "न्यू इंग्लैंड", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "न्यू नीदरलैंड", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "डच जावा", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "एल्मिना", y: 1482, lon: -1.35, lat: 5.1 }, { name: "लुआंडा", y: 1576, lon: 13.2, lat: -8.8 }, { name: "मोज़ाम्बिक", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "गोवा", y: 1510, lon: 73.8, lat: 15.5 }, { name: "मलक्का ", y: 1511, lon: 102.25, lat: 2.2 }, { name: "होर्मुज़ ", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "मकाऊ", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "अंग्रेज़ी ईस्ट इंडिया कंपनी", y: 1600 }, { name: "डच ईस्ट इंडिया कंपनी (VOC)", y: 1602 }, { name: "डच वेस्ट इंडिया कंपनी", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "टमाटर", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "आलू", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "घोड़े", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "सूअर", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "मक्का (भुट्टा)", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "चेचक", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "टर्की", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "लिस्बन", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "सेविया", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "एंटवर्प", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "एम्स्टर्डम", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "लंदन", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "ब्रिस्टल", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "वेनिस ", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "जेनोआ", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "शायद 90 प्रतिशत", within: "लगभग एक सदी", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "पश्चिम-मध्य अफ़्रीका (लुआंडा)", to: "ब्राज़ील (साल्वाडोर)", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "बाइट ऑफ़ बेनिन", to: "ब्राज़ील (पेर्नाम्बूको)", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "गोल्ड कोस्ट (एल्मिना)", to: "स्पेनी अमेरिका (कार्टाहेना)", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "सेनेगैम्बिया", to: "कैरिबियन (हिस्पानिओला)", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "ब्राज़ील का चीनी तट", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "स्पेनी कैरिबियन", d0: 1510, seed: [-70, 19], where: t => ["क्यूबा", "हैती", "डोमिनिकन गणराज्य", "जमैका", "प्यूर्टो रिको"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["शीतकालीन अनाज (गेहूँ या राई)", "वसंतकालीन फसल (जौ, जई, मटर, फलियाँ)", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "दोहरी प्रविष्टि बही-खाता", when: "इतालवी व्यापारी; लूका पाचोली द्वारा छापा गया, 1494" },
  { name: "मेदिची बैंक", when: "1397–1494, लंदन से रोम तक शाखाएँ" },
  { name: "फ़ुगर घराना", when: "ऑग्सबर्ग; याकोब फ़ुगर (1459–1525) ने हैब्सबर्गों को कर्ज़ दिया" },
  { name: "एंटवर्प का बाज़ार", when: "इसका नया विनिमय-भवन, 1531" },
  { name: "अंग्रेज़ी ईस्ट इंडिया कंपनी", when: "1600 में चार्टर मिला" },
  { name: "डच ईस्ट इंडिया कंपनी", when: "1602 में चार्टर मिला; इसके शेयर एम्सटर्डम में बिकते थे" },
  { name: "एम्स्टर्डम का बैंक", when: "1609 में स्थापित" },
];
export const ECON = { priceRise: "लगभग छह गुना", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "बीसवें दशक के मध्य" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "प्राचीन ग्रंथों की पुनर्प्राप्ति", sub: "पेट्रार्क की खोज; 1453 के बाद यूनानी विद्वान" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "समृद्ध, प्रतिद्वंद्वी नगर-राज्य", sub: "संरक्षक: मेदिची, पोप" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "छापाखाना", sub: "माइंज़, 1450 का दशक" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "मसाला व्यापार के बिचौलिए", sub: "वेनिस और मुस्लिम व्यापारी मुनाफ़ा ले जाते थे" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "नई राजशाहियाँ होड़ करती हैं", sub: "सोना, यश, ईश्वर" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "जहाज़ और उपकरण", sub: "कारवेल, कुतुबनुमा, एस्ट्रोलैब, बंदूकें" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "पुनर्जागरण", sub: "मानवतावाद; कला में प्रकृतिवाद" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "अन्वेषण का युग", sub: "यात्राएँ, साम्राज्य, व्यापार" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "धर्म-सुधार आंदोलन", sub: "ईसाई मानवतावादी बाइबिल को यूनानी में पढ़ते हैं और चर्च की आलोचना करते हैं" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "राज्य के बारे में धर्मनिरपेक्ष विचार", sub: "मैकियावेली, बोदां" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "कोलंबियन एक्सचेंज", sub: "फसलें, पशु, रोग" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "अटलांटिक दास-व्यापार", sub: "बागानों के लिए" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "शक्ति अटलांटिक की ओर खिसकती है", sub: "एंटवर्प, एम्सटर्डम, लंदन" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
