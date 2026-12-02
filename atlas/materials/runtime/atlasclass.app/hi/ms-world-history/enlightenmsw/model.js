// The Scientific Revolution and the Enlightenment (World History 6–7, chapter 13; the usual grade 7 units on the
// Scientific Revolution and the Age of Reason, e.g. CA HSS 7.10 and 7.11): every date, place and number the pages,
// plates, readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop
// closes on its scene's run. Sources (Britannica unless noted): Copernicus, De revolutionibus, 1543; Kepler's
// Astronomia nova, 1609; Galileo's telescope 1609, Sidereus nuncius 1610, his trial 1633; Bacon's Novum organum 1620;
// Descartes's Discourse on Method 1637 ("I think, therefore I am"); Torricelli's barometer 1643;
// Newton's Principia 1687, and the cannon on a mountain he imagined in A Treatise of the System of the World
// (1728); Locke's Two Treatises of Government, 1689 (its title page says 1690), Second Treatise §123: "lives,
// liberties and estates, which I call by the general name, property"; Montesquieu's The Spirit of the Laws 1748;
// Voltaire 1694–1778, Treatise on Tolerance 1763; the first volume of Diderot's Encyclopedia 1751; Rousseau's The Social Contract 1762, opening "Man is born free, and everywhere he is in chains";
// the Declaration of Independence, 4 July 1776 (National Archives transcript); the Constitution signed 17 September
// 1787; the Bill of Rights ratified 1791; the French Declaration of the Rights of Man, August 1789; Madison, The
// Federalist No. 47, 1 February 1788: "The oracle who is always consulted and cited on this subject is the celebrated
// Montesquieu" (Avalon Project, Yale).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------- the map: where the new ideas were written ([lon, lat], the year, who) ----------
export const PLACES = [
  { key: 'frombork', name: "फ्रोम्बोर्क", lon: 19.68, lat: 54.36, y: 1543, who: "कोपरनिकस: केंद्र में सूर्य" },
  { key: 'prague', name: "प्राग", lon: 14.42, lat: 50.09, y: 1609, who: "केप्लर: कक्षाएँ दीर्घवृत्त होती हैं" },
  { key: 'padua', name: "पदुआ", lon: 11.88, lat: 45.41, y: 1610, who: "गैलीलियो: दूरबीन" },
  { key: 'london', name: "लंदन", lon: -0.13, lat: 51.51, y: 1620, who: "बेकन; बाद में न्यूटन और लॉक" },
  { key: 'leiden', name: "लाइडन", lon: 4.49, lat: 52.16, y: 1637, who: "देकार्त अपना Discourse प्रकाशित करते हैं" },
  { key: 'bordeaux', name: "बोर्दो", lon: -0.58, lat: 44.84, y: 1748, who: "मोंतेस्क्यू, कानूनों की आत्मा" },
  { key: 'geneva', name: "जिनेवा", lon: 6.14, lat: 46.2, y: 1762, who: "रूसो, यहीं जन्मे; The Social Contract" },
  { key: 'paris', name: "पेरिस", lon: 2.35, lat: 48.86, y: 1751, who: "दिदरो का विश्वकोश; वोल्तेयर और सैलोन" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["पारा", 1.3, 6], ["वीनस", 2.0, 4], ['Earth', 2.8, 3], ["मंगल", 3.7, 2]];
export const orbitAngle = (turns, c, k) => TAU * (turns * c / SKY.run + 0.21 * k);

// ---------- 13.2 Newton's cannon: faster shots fall farther round the Earth, until one never lands ----------
export const NEWTON = { principia: 1687, born: 1643, died: 1727, cannon: 1728 };
export const CANNON = { R: 3, H: 0.5, run: 20, shots: [0.55, 0.75, 0.9, 1.0] };   // launch speed as a share of the speed for an orbit
// a shot's path, integrated once at build time (GM = 1, launched sideways from the mountaintop); stops at the ground
// or after one full turn
export function path(f) {
  const r0 = CANNON.R + CANNON.H, v0 = f / Math.sqrt(r0), dt = 0.01, pts = [];
  let x = 0, y = r0, vx = v0, vy = 0, turned = 0, last = Math.PI / 2;
  for (let i = 0; i < 20000; i++) {
    pts.push([x, y]);
    const r = Math.hypot(x, y); if (r < CANNON.R) break;
    const a = -1 / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt;
    const ang = Math.atan2(y, x); let d = last - ang; if (d < -Math.PI) d += TAU; turned += d; last = ang;
    if (turned >= TAU) { pts.push([0, r0]); break; }
  }
  return pts;
}
export const shotOf = c => Math.min(CANNON.shots.length - 1, Math.floor(frac(c / CANNON.run) * CANNON.shots.length));
export const shotU = c => { const u = frac(frac(c / CANNON.run) * CANNON.shots.length); return smooth(0.05, 0.85, u); };
export const LAWS = [
  ["पहला नियम", "गतिमान वस्तु सीधी रेखा में गति करती रहती है, जब तक उस पर कोई बल न लगे"],
  ["दूसरा नियम", "बल वस्तु की गति बदलता है: बल जितना बड़ा, बदलाव उतना बड़ा"],
  ["तीसरा नियम", "हर धक्के का बराबर वापसी धक्का होता है"],
  ['gravity', "हर पिंड हर दूसरे पिंड को खींचता है: वही बल चंद्रमा को कक्षा में रखता है और सेब को गिराता है"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["एक प्रश्न पूछिए", "एक परिकल्पना बनाइए", "प्रयोग से उसे परखिए", "निरीक्षण करें और मापें", "निष्कर्ष निकालिए और उसे साझा कीजिए"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "निरीक्षण और<br>माप", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "जॉन लॉक", book: "सरकार पर दो निबंध", y: 1689, idea: "जीवन, स्वतंत्रता और संपत्ति के प्राकृतिक अधिकार; शासितों की सहमति से सरकार" },
  { name: "मॉन्टेस्क्यू", book: "क़ानूनों की आत्मा", y: 1748, idea: "सरकार की शक्तियों को बाँटो ताकि कोई एक सारी शक्तियाँ न रखे" },
  { name: "वोल्तेयर", book: "सहिष्णुता पर निबंध", y: 1763, idea: "भाषण और धर्म की स्वतंत्रता; सहिष्णुता" },
  { name: "ज्याँ-जाक रूसो", book: "सामाजिक अनुबंध", y: 1762, idea: "जिन क़ानूनों के अधीन लोग रहते हैं, उन्हें समग्र जनता को बनाना चाहिए" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "कानून बनाती है", "कांग्रेस"], ['executive', "क़ानूनों को लागू करता है", "राष्ट्रपति"], ['judicial', "क़ानूनों के अनुसार मामलों का फ़ैसला करता है", "न्यायालय"]];
export const CHECKS = [
  [1, 0, "राष्ट्रपति कांग्रेस द्वारा पारित क़ानून पर वीटो लगा सकता है"],
  [0, 1, "कांग्रेस वीटो को पलट सकती है, और राष्ट्रपति पर महाभियोग चला सकती है"],
  [1, 2, "राष्ट्रपति न्यायाधीशों को नियुक्त करता है"],
  [0, 2, "सीनेट को न्यायाधीशों को मंज़ूरी देनी होती है"],
  [2, 0, "न्यायालय फ़ैसला दे सकते हैं कि कोई क़ानून संविधान का उल्लंघन करता है"],
  [2, 1, "न्यायालय फ़ैसला दे सकते हैं कि राष्ट्रपति के कार्य क़ानून का उल्लंघन करते हैं"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "अंग्रेज़ी अधिकार-पत्र (English Bill of Rights)", what: "संसद अंग्रेज़ राजा की शक्ति सीमित करती है" },
  { y: 1776, name: "Declaration of Independence", what: "प्राकृतिक अधिकार; सहमति से सरकार" },
  { y: 1787, name: "अमेरिकी संविधान", what: "नियंत्रण और संतुलन के साथ तीन शाखाएँ" },
  { y: 1789, name: "मनुष्य के अधिकारों की घोषणा", what: "फ़्रांस: स्वतंत्रता, क़ानून के सामने समानता" },
  { y: 1791, name: "अमेरिकी अधिकार-पत्र (US Bill of Rights)", what: "भाषण, धर्म और प्रेस की स्वतंत्रता" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "कोपरनिकस: केंद्र में सूर्य"], [GALILEO.moons, "गैलीलियो बृहस्पति के चंद्रमा देखते हैं"], [BACON, "बेकन: प्रयोग से सीखो"],
  [DESCARTES, "देकार्त: “मैं सोचता हूँ, इसलिए मैं हूँ”"], [NEWTON.principia, "न्यूटन की Principia"], [1689, "लॉक की Two Treatises"],
  [1748, "मोंतेस्क्यू, कानूनों की आत्मा"], [1762, "रूसो, The Social Contract"], [1776, "स्वतंत्रता की घोषणा"],
  [1787, "अमेरिकी संविधान"], [1791, "अधिकार-पत्र (Bill of Rights)"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
