// The early republic (US History and Civics, chapter 6): every date, number and quotation the pages use and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the first five presidents: [name, from, to, party] ----------
export const PRESIDENTS = [["जॉर्ज वॉशिंगटन", 1789, 1797, 'none'], ["जॉन एडम्स", 1797, 1801, "संघवादी"], ["थॉमस जेफ़रसन", 1801, 1809, 'Democratic-Republican'],
  ["जेम्स मैडिसन", 1809, 1817, 'Democratic-Republican'], ["जेम्स मुनरो", 1817, 1825, 'Democratic-Republican']];
export const INAUG = { date: "30 अप्रैल 1789", city: "न्यूयॉर्क शहर" };
export const CABINET = [["विदेश मंत्री", "थॉमस जेफ़रसन"], ["वित्त मंत्री", "अलेक्ज़ेंडर हैमिल्टन"], ["युद्ध मंत्री", "हेनरी नॉक्स"], ["अटॉर्नी जनरल", "एडमंड रैंडोल्फ़"]];
export const FAREWELL = 1796, WHISKEY = 1794, BANK = 1791;
export const PRES = { y0: 1789, y1: 1825, run: 24, a: 0.04, b: 0.84 };
export const presU = c => frac(c / PRES.run);
export const presYear = c => PRES.y0 + (PRES.y1 - PRES.y0) * smooth(PRES.a, PRES.b, presU(c));
export const presFade = c => 1 - smooth(0.94, 1, presU(c));
export const presNow = c => PRESIDENTS.filter(p => p[1] <= presYear(c)).pop();

// ---------- Marbury v. Madison, February 24, 1803 (Chief Justice John Marshall; the Library of Congress / Cornell text) ----------
export const MARBURY = { date: "24 फ़रवरी 1803", chief: "जॉन मार्शल", act: "1789 का न्यायपालिका अधिनियम" };
export const SAY = "यह कहना कि कानून क्या है, निश्चित रूप से न्यायिक विभाग का क्षेत्र और कर्तव्य है।";
export const SCALE = { run: 14 };
export const scaleU = c => frac(c / SCALE.run);
// the beam tips as the Constitution is set on its pan (0 → 1), then the law that conflicts with it is struck (falls away)
export const tip = c => smooth(0.12, 0.35, scaleU(c)) * (1 - smooth(0.9, 1, scaleU(c)));
export const struck = c => smooth(0.5, 0.7, scaleU(c)) * (1 - smooth(0.9, 0.96, scaleU(c)));

// ---------- the Louisiana Purchase and Lewis and Clark ----------
// National Archives: the treaty was signed April 30, 1803; about 828,000 square miles for $15 million; it nearly doubled
// the nation's size. Lewis and Clark left Camp Dubois May 14, 1804, reached the Pacific in November 1805, and returned
// to St. Louis September 23, 1806.
export const LP = { date: "30 अप्रैल 1803", sqmi: 828000, cost: 15000000, run: 22 };
export const perSqMi = () => LP.cost / LP.sqmi;                     // about $18 a square mile
export const ACRES_PER_SQMI = 640;
export const perAcre = () => LP.cost / (LP.sqmi * ACRES_PER_SQMI);  // about 3 cents an acre
export const LC = { left: "14 मई 1804", pacific: "नवंबर 1805", back: "23 सितंबर 1806" };
// the route as [lon, lat]: up the Missouri, over the mountains, down the Columbia
export const ROUTE = [[-90.2, 38.8], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-100.4, 44.4], [-101.3, 47.3], [-106.6, 47.8], [-111.3, 47.5], [-111.5, 45.9],
  [-113.4, 45.0], [-114.6, 46.6], [-117.0, 46.4], [-119.3, 46.2], [-121.2, 45.6], [-123.9, 46.1]];
export const lpU = c => frac(c / LP.run);
export const buy = c => smooth(0.04, 0.2, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const trek = c => smooth(0.24, 0.86, lpU(c)) * (1 - smooth(0.94, 1, lpU(c)));
export const TREK_STEPS = [[0, "खरीद, 1803"], [0.24, "मिज़ूरी नदी के ऊपर, 1804"], [0.48, "फ़ोर्ट मैंडन में सर्दी, 1804–1805"], [0.6, "रॉकी पर्वतों के पार, 1805"], [0.78, "कोलंबिया नदी से नीचे प्रशांत महासागर तक, नवंबर 1805"]];
export const trekStep = c => stepOf(TREK_STEPS, lpU(c));

// ---------- the War of 1812: [date, name, lon, lat, winner 'US' | 'GB'] ----------
export const WAR = { declared: "18 जून 1812", ghent: "24 दिसंबर 1814", orleans: "8 जनवरी, 1815", burned: "24 अगस्त, 1814" };
export const BATTLES = [["अगस्त 1812", "डेट्रॉइट का आत्मसमर्पण", -83.05, 42.33, 'GB'], ["सितंबर 1813", "एरी झील", -82.8, 41.65, 'US'], ["अक्टूबर 1813", "थेम्स", -81.9, 42.55, 'US'],
  ["अगस्त 1814", "वाशिंगटन जला", -77.04, 38.9, 'GB'], ["सितंबर 1814", "फ़ोर्ट मैकहेनरी", -76.58, 39.26, 'US'], ["सितंबर 1814", "प्लैट्सबर्ग", -73.45, 44.7, 'US'],
  ["जनवरी 1815", "न्यू ऑरलियन्स", -90.0, 29.95, 'US']];

// ---------- the Monroe Doctrine, December 2, 1823 (National Archives) ----------
export const MONROE = { date: "2 दिसंबर 1823" };
export const DOCTRINE = "the American continents, by the free and independent condition which they have assumed and maintain, are henceforth not to be considered as subjects for future colonization by any European powers";
export const DOC = { run: 12 };
export const docU = c => frac(c / DOC.run);
// arrows from Europe push out, are stopped mid-ocean, and draw back
export const push = c => { const u = docU(c); return smooth(0.08, 0.45, u) * (1 - smooth(0.62, 0.92, u)); };
