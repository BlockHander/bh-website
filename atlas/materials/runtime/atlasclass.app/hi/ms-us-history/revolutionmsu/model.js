// The American Revolution (US History and Civics, chapter 3): every date and number the pages quote and the figure
// draws. Pure functions of the clock; every loop closes on its run.
import { frac, smooth, stepOf } from '../lines.js';
export { frac, smooth };

// ---------- the Declaration ----------
// Common Sense: January 10, 1776. Congress voted for independence July 2, 1776 (the Lee resolution) and adopted the
// Declaration July 4, 1776; most of its 56 signers signed the engrossed copy on August 2, 1776 (National Archives).
export const DECL = { cs: "10 जनवरी, 1776", lee: "2 जुलाई, 1776", adopted: "4 जुलाई, 1776", signed: "2 अगस्त 1776", signers: 56, grievances: 27 };
// the preamble's second paragraph, as the National Archives transcript gives it
export const TRUTHS = "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.";
export const CONSENT = "That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed";
export const SIGN = { run: 16, a: 0.12, b: 0.82 };
export const signU = c => frac(c / SIGN.run);
export const signed = c => Math.floor(DECL.signers * smooth(SIGN.a, SIGN.b, signU(c)) * (1 - smooth(0.94, 1, signU(c))) + 1e-6);

// ---------- who took which side (an illustration, not a count) ----------
// Black soldiers: an estimated 5,000 served on the Patriot side (Museum of the American Revolution, NPS). Lord Dunmore's
// proclamation (November 7, 1775) promised freedom to people enslaved by Patriots who joined the British.
export const SIDES = { blackPatriots: 5000, dunmore: "7 नवंबर 1775", run: 18 };
export const sideU = c => frac(c / SIDES.run);
// Abigail Adams to John Adams, March 31, 1776 (Massachusetts Historical Society, Adams Family Papers)
export const LADIES = "Remember the Ladies, and be more generous and favourable to them than your ancestors.";

// ---------- the war on the map: [year, battle, lon, lat, winner 'P' (Patriots and allies) | 'B' (British)] ----------
const yr = (y, m, d) => y + (m - 1 + (d - 1) / 31) / 12;
export const BATTLES = [
  [yr(1775, 4, 19), "लेक्सिंगटन और कॉनकॉर्ड", -71.32, 42.46, 'P'],
  [yr(1775, 6, 17), "बंकर हिल", -71.06, 42.38, 'B'],
  [yr(1776, 8, 27), "लॉन्ग आइलैंड", -73.95, 40.64, 'B'],
  [yr(1776, 12, 26), "ट्रेंटन", -74.76, 40.22, 'P'],
  [yr(1777, 9, 11), "ब्रैंडीवाइन", -75.59, 39.88, 'B'],
  [yr(1777, 10, 17), "सरटोगा", -73.64, 43.01, 'P'],
  [yr(1778, 12, 29), "सवाना", -81.09, 32.08, 'B'],
  [yr(1780, 5, 12), "चार्ल्सटन", -79.93, 32.78, 'B'],
  [yr(1780, 8, 16), "कैमडेन", -80.6, 34.25, 'B'],
  [yr(1780, 10, 7), "किंग्स माउंटेन", -81.39, 35.14, 'P'],
  [yr(1781, 1, 17), "काउपेंस", -81.82, 35.14, 'P'],
  [yr(1781, 10, 19), "यॉर्कटाउन", -76.51, 37.24, 'P'],
];
export const NOTES = [
  [1775.3, "लेक्सिंगटन और कॉनकॉर्ड: युद्ध शुरू"], [1776.5, "स्वतंत्रता की घोषणा"], [1776.65, "अंग्रेज़ न्यूयॉर्क ले लेते हैं"],
  [1776.98, "ट्रेंटन: वाशिंगटन डेलावेयर पार करता है"], [1777.79, "सैराटोगा: एक अंग्रेज़ सेना आत्मसमर्पण करती है"], [1777.96, "वैली फ़ोर्ज में सर्दी"],
  [1778.1, "फ़्रांस के साथ गठबंधन"], [1778.99, "अंग्रेज़ दक्षिण की ओर मुड़ते हैं: सवाना"], [1780.36, "चार्ल्सटन गिरता है"], [1781.05, "काउपेंस"],
  [1781.8, "यॉर्कटाउन: कॉर्नवालिस आत्मसमर्पण करता है"],
];
export const TURN = { saratoga: "17 अक्टूबर 1777", france: "6 फ़रवरी, 1778", trenton: "26 दिसंबर 1776", valley: { died: 2000, of: 12000 } };
export const YORK = { date: "19 अक्टूबर 1781", surrendered: 8000, at: [-76.51, 37.24], bay: [-76.1, 37.3] };   // about 8,000 soldiers and sailors
export const WAR = { y0: 1775.2, y1: 1781.95, run: 26, a: 0.04, b: 0.84 };
export const warU = c => frac(c / WAR.run);
export const warYear = c => WAR.y0 + (WAR.y1 - WAR.y0) * smooth(WAR.a, WAR.b, warU(c));
export const warFade = c => 1 - smooth(0.94, 1, warU(c));
export const note = c => stepOf([[0, NOTES[0][1]], ...NOTES.map(([y, t]) => [y, t])], warYear(c));
export const wins = (c, w) => BATTLES.filter(b => b[4] === w && b[0] <= warYear(c)).length;
export const monthOf = y => `${["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"][Math.min(11, Math.floor((y % 1) * 12))]} ${Math.floor(y)}`;

// ---------- the Treaty of Paris, September 3, 1783 ----------
export const PEACE = { date: "3 सितंबर 1783", run: 16 };
export const peaceU = c => frac(c / PEACE.run);
// the new nation fills in from the coast west to the Mississippi: a tile at `d` (0 coast → 1 river) rises at its time
export const peaceRise = (c, d) => smooth(0.08 + 0.45 * d, 0.16 + 0.45 * d, peaceU(c)) * (1 - smooth(0.92, 1, peaceU(c)));
