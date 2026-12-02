// The American Revolution: every date, number and place the pages, figure, readouts and plates use. Pure functions of
// the clock. C3 indicators taught (not shown to students): D2.His.1.3-5 (events in order), D2.His.2.3-5 and 14.3-5
// (causes and effects), D2.His.4.3-5 (why people saw events differently), D2.Civ.3.3-5 (founding documents). Sources:
// NPS (Boston Massacre, March 5, 1770, five killed; Lexington and Concord, April 19, 1775; Saratoga, 1777; Valley
// Forge, winter 1777–78; Yorktown, October 19, 1781); Massachusetts Historical Society and the Boston Tea Party
// Museum (December 16, 1773, 342 chests); National Archives (the Declaration, adopted July 4, 1776, 56 signers, its
// text quoted from the Archives' transcription; the Treaty of Paris, September 3, 1783); Office of the Historian,
// US Department of State (the 1763 treaty and the Proclamation of 1763); Library of Congress (the Tea Act laid no new
// tax: the Townshend duty on tea stayed).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);
export const yearOf = (c, a, b) => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.58, 0.96, u); return a + (b - a) * w; };

// ---------- the timeline, 1754–1783 ----------
export const EVENTS = [
  [1754, "Comienza la Guerra Franco-india"],
  [1763, "Gran Bretaña gana la guerra"],
  [1765, "La Ley del Timbre"],
  [1770, "La Masacre de Boston"],
  [1773, "El Motín del Té de Boston"],
  [1775, "Combates en Lexington y Concord"],
  [1776, "La Declaración de Independencia"],
  [1777, "Victoria en Saratoga"],
  [1781, "Victoria en Yorktown"],
  [1783, "El Tratado de París: la independencia"],
];
export const FROM = 1754, TO = 1783;
export const lineYear = c => yearOf(c, FROM - 1, TO + 1);
export const eventAt = y => { let e = null; for (const x of EVENTS) if (y >= x[0]) e = x; return e; };

// ---------- 5.1 the French and Indian War: who held what, 1754 and after 1763 ----------
export const WAR = { from: 1754, to: 1763 };
export const warYear = c => yearOf(c, 1752, 1766);
// a tile of the na map: 'brit' | 'france' | 'spain' | null, before (y < 1763) or after
export function holder({ country, state, lon, lat }, y) {
  const coast = country === 'USA' && ['NH', 'MA', 'ME', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'].includes(state) && lon > -80.3 + Math.max(0, lat - 40) * 0.6;
  const canada = country === 'Canada' && lon > -95 && lat < 52;
  const valley = country === 'USA' && !coast && lon > -97 && lat > 29.5 && lat < 49 && state !== 'FL' && state !== 'TX';
  if (coast) return 'brit';
  if (y < WAR.to) return canada || valley ? 'france' : country === 'Mexico' || state === 'FL' || state === 'TX' ? 'spain' : null;
  if (canada || (valley && lon > -90.5) || state === 'FL') return 'brit';
  if (valley || country === 'Mexico' || state === 'TX') return 'spain';
  return null;
}
// the Proclamation Line of 1763 along the Appalachians: no colonists west of it [lon, lat]
export const PROCLAMATION = [[-84.6, 30.9], [-83.3, 34.9], [-81.5, 36.6], [-79.8, 38.6], [-78.5, 40.4], [-77.5, 42.0], [-75.4, 43.4], [-73.4, 45.0]];

// ---------- 5.2 taxes and the Boston Tea Party ----------
export const TAXES = [[1765, "Ley del Timbre", "papel: periódicos, documentos, naipes"], [1767, "Leyes Townshend", "vidrio, plomo, pintura, papel y té"], [1773, "Ley del Té", "ningún impuesto nuevo: mantuvo el viejo impuesto al té y dejó que una sola compañía británica vendiera té"]];
export const MASSACRE = { date: "5 de marzo de 1770", killed: 5 };
export const PARTY = { date: "16 de diciembre de 1773", chests: 342 };
export const CRATES = 12;                                       // chests drawn on the deck
export const dumped = c => CRATES * smooth(0.04, 0.8, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // how many are over the side

// ---------- 5.3 Lexington and Concord, April 19, 1775: the British march out and back [lon, lat] ----------
export const BATTLE = { date: "19 de abril de 1775" };
export const MARCH = [[-71.06, 42.36], [-71.12, 42.39], [-71.16, 42.41], [-71.23, 42.45], [-71.3, 42.46], [-71.35, 42.46]];
export const PLACES = [["Boston", -71.06, 42.36], ["Lexington", -71.23, 42.45], ["Concord", -71.35, 42.46]];
export const march = c => { const u = U(c); return u < 0.5 ? smooth(0.04, 0.44, u) : 1 - smooth(0.56, 0.96, u); };

// ---------- 5.4 the Declaration of Independence ----------
export const DECL = { date: "4 de julio de 1776", place: "Filadelfia", author: "Thomas Jefferson", signers: 56 };
export const QUOTE = "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.";
export const signed = c => Math.round(DECL.signers * smooth(0.05, 0.8, U(c)) * (1 - smooth(0.92, 0.99, U(c))));

// ---------- 5.5 winning independence: the United States of 1783 ----------
export const WIN = { saratoga: 1777, france: 1778, yorktown: "19 de octubre de 1781", treaty: "3 de septiembre de 1783" };
export const YORKTOWN = [-76.51, 37.24];
const EAST = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'OH', 'KY', 'TN', 'IN', 'IL', 'MI', 'WI'];
// a tile inside the United States of 1783 (to the Mississippi; Florida was Spain's; the Gulf coast strip too)
export const in1783 = ({ state: s, lon, lat }) => s === 'MN' ? lon > -93.3 : (s === 'AL' || s === 'MS') ? lat >= 31 : EAST.includes(s);
export const grow1783 = c => smooth(0.1, 0.5, U(c)) * (1 - smooth(0.9, 0.99, U(c)));
