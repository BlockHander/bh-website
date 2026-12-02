// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = 'December 15, 1791';
export const AMEND = [
  ['I', 'Religion, speech, press, assembly, petition', 'Congress may not establish a religion or prohibit its free exercise, nor abridge freedom of speech or of the press, the right to assemble peaceably, or to petition the government.'],
  ['II', 'Keep and bear arms', 'An individual right to keep and bear arms (Heller, 2008), binding on the states (McDonald, 2010).'],
  ['III', 'No quartering of soldiers', 'No soldier may be quartered in a house in peacetime without the owner’s consent. Never incorporated: no Supreme Court case has arisen.'],
  ['IV', 'Searches and seizures', 'No unreasonable searches and seizures; warrants need probable cause. Evidence seized illegally is excluded (Mapp, 1961).'],
  ['V', 'Grand jury, double jeopardy, self-incrimination, due process, takings', 'No one may be tried twice for the same offense, compelled to be a witness against himself, or deprived of life, liberty or property without due process of law.'],
  ['VI', 'Speedy public trial, jury, counsel', 'In criminal cases: a speedy and public trial by an impartial jury, to confront witnesses, and the assistance of counsel (Gideon, 1963).'],
  ['VII', 'Jury in civil suits', 'A jury trial in federal civil suits over more than twenty dollars. Never incorporated.'],
  ['VIII', 'No excessive bail or fines, no cruel and unusual punishment', 'Excessive bail and fines, and cruel and unusual punishments, are forbidden. The fines clause binds the states since Timbs (2019).'],
  ['IX', 'Rights retained by the people', 'Listing some rights does not deny others the people keep.'],
  ['X', 'Powers reserved to the states or the people', 'Powers not delegated to the United States, nor prohibited to the states, are reserved to the states or the people.'],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: 'Everson v. Board of Education', short: 'Everson', year: 1947, x: -0.45, row: 0, act: 'New Jersey repays parents’ bus fares, church-school pupils included', out: 'upheld: a general benefit, like police and fire protection' },
  { name: 'Engel v. Vitale', short: 'Engel', year: 1962, x: -1, row: 1, act: 'New York’s Regents write a prayer for public-school classes to recite each day', out: 'struck down, 6–1: government-written prayer is an establishment of religion' },
  { name: 'Lemon v. Kurtzman', short: 'Lemon', year: 1971, x: -1, row: 2, act: 'states pay part of church-school teachers’ salaries', out: 'struck down: excessive entanglement (the Lemon test)' },
  { name: 'Wisconsin v. Yoder', short: 'Yoder', year: 1972, x: 1, row: 0, act: 'Wisconsin requires Amish children to attend school past eighth grade', out: 'struck down as applied, 7–0 (Douglas dissenting in part): it burdens the Amish way of life' },
  { name: 'Employment Division v. Smith', short: 'Smith', year: 1990, x: 0.45, row: 1, act: 'Oregon denies jobless benefits to two men fired for religious peyote use', out: 'upheld, 6–3: a neutral law that applies to everyone' },
  { name: 'Kennedy v. Bremerton', short: 'Kennedy', year: 2022, x: 1, row: 2, act: 'a school district disciplines a coach for praying alone at midfield after games', out: 'struck down, 6–3: Lemon set aside for history and tradition' },
];
export const REL = { each: 3.5 };
REL.run = REL.each * RELIG.length;
export const relAt = c => { const t = frac(c, REL.run) * RELIG.length, k = Math.floor(t), u = t - k; return { k, go: ramp(0.05, 0.45, u) * (1 - ramp(0.82, 1, u)) }; };

// ---------- 3.3 Tinker: students through the schoolhouse gate ----------
export const TINKER = { year: 1969, vote: '7–2', run: 12, n: 8, bands: [1, 4, 6] };

// ---------- 3.3 from clear and present danger (Schenck, 1919) to imminent lawless action (Brandenburg, 1969) ----------
export const TESTS = { y0: 1919, y1: 1969, run: 14, R: 4, r0: 3.1, r1: 0.95 };
// the year shown at clock c: held at 1919, carried to 1969, held, carried back
export const testYear = c => { const u = frac(c, TESTS.run), w = ramp(0.12, 0.45, u) * (1 - ramp(0.8, 0.98, u)); return TESTS.y0 + (TESTS.y1 - TESTS.y0) * w; };
export const testR = y => TESTS.r0 + (TESTS.r1 - TESTS.r0) * (y - TESTS.y0) / (TESTS.y1 - TESTS.y0);
// four kinds of speech, at a distance from the centre that grows with how far the words are from causing harm now
export const PEGS = [
  { r: 0.45, a: 30, t: 'urging a crowd to attack a building, now' },
  { r: 1.75, a: 200, t: 'teaching that violence may one day be justified' },
  { r: 2.35, a: 320, t: 'a Klan leader’s rally speech (Brandenburg)' },
  { r: 2.8, a: 110, t: 'leaflets urging resistance to the draft (Schenck)' },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? 'clear and present danger' : 'imminent lawless action';

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ['June 13, 1971', 'June 15, 1971', 'June 30, 1971'] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: 'D.C. v. Heller', year: 2008, vote: '5–4', tiles: [[0, 0]], what: 'an individual right to keep a handgun at home, against federal law (the District of Columbia)' },
  { name: 'McDonald v. Chicago', year: 2010, vote: '5–4', tiles: [[1, 0]], what: 'the same right binds the states and cities, through the Fourteenth Amendment' },
  { name: 'NYSRPA v. Bruen', year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: 'the right extends to carrying a gun in public; a gun law must fit the nation’s historical tradition' },
  { name: 'United States v. Rahimi', year: 2024, vote: '8–1', tiles: [], what: 'upheld disarming a person under a domestic-violence restraining order: the right has limits history supports' },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: 'Schenck v. United States', year: 1919, side: -1, t: 'leaflets against the draft in wartime', w: 'order' },
  { name: 'Tinker v. Des Moines', year: 1969, side: 1, t: 'black armbands in school', w: 'liberty' },
  { name: 'New York Times v. United States', year: 1971, side: 1, t: 'publishing the Pentagon Papers', w: 'liberty' },
  { name: 'Texas v. Johnson', year: 1989, side: 1, t: 'burning a flag in protest', w: 'liberty' },
  { name: 'Morse v. Frederick', year: 2007, side: -1, t: 'a “BONG HiTS 4 JESUS” banner at a school event', w: 'order' },
  { name: 'United States v. Rahimi', year: 2024, side: -1, t: 'a gun, under a domestic-violence restraining order', w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', 'just compensation for takings', 'Chicago, B. & Q. R.R. v. Chicago', 1897],
  ['I', 'speech', 'Gitlow v. New York', 1925],
  ['I', 'press', 'Near v. Minnesota', 1931],
  ['I', 'assembly', 'De Jonge v. Oregon', 1937],
  ['I', 'free exercise', 'Cantwell v. Connecticut', 1940],
  ['I', 'establishment', 'Everson v. Board of Education', 1947],
  ['IV', 'exclusionary rule', 'Mapp v. Ohio', 1961],
  ['VIII', 'cruel and unusual punishment', 'Robinson v. California', 1962],
  ['VI', 'counsel', 'Gideon v. Wainwright', 1963],
  ['V', 'self-incrimination', 'Malloy v. Hogan', 1964],
  ['VI', 'jury in criminal trials', 'Duncan v. Louisiana', 1968],
  ['V', 'double jeopardy', 'Benton v. Maryland', 1969],
  ['II', 'keep and bear arms', 'McDonald v. Chicago', 2010],
  ['VIII', 'excessive fines', 'Timbs v. Indiana', 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', 'quartering of soldiers', 'no case'], ['V', 'grand jury indictment', 'Hurtado, 1884'], ['VII', 'civil jury', 'Bombolis, 1916']].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: 'evidence seized without a warrant or probable cause is excluded', kase: 'Mapp v. Ohio, 1961' },
  { am: 'V', at: 'questioning', what: 'before custodial questioning: the right to remain silent and to a lawyer', kase: 'Miranda v. Arizona, 1966' },
  { am: 'VI', at: 'trial', what: 'a lawyer, paid by the state if the accused cannot afford one', kase: 'Gideon v. Wainwright, 1963' },
  { am: 'VIII', at: 'sentence', what: 'no cruel and unusual punishment, no excessive fines', kase: 'Timbs v. Indiana, 2019' },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: 'Griswold v. Connecticut', year: 1965, t: 'a right of privacy: married couples may use contraceptives' },
  { name: 'Roe v. Wade', year: 1973, vote: '7–2', t: 'privacy, under the Fourteenth Amendment’s Due Process Clause, covers abortion; a trimester framework' },
  { name: 'Planned Parenthood v. Casey', year: 1992, t: 'Roe’s core kept; trimesters replaced by the undue-burden standard' },
  { name: 'Dobbs v. Jackson Women’s Health Organization', year: 2022, vote: '6–3 (5–4 to overrule)', t: 'Roe and Casey overruled: the Constitution confers no right to abortion; the question returns to the people and their elected representatives' },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: 'Birmingham campaign, 1963', law: 'Civil Rights Act, 1964', court: 'upheld: Heart of Atlanta Motel v. United States, 1964', short: 'upheld, 1964' },
  { move: 'Selma to Montgomery marches, 1965', law: 'Voting Rights Act, 1965', court: 'upheld: South Carolina v. Katzenbach, 1966; its coverage formula struck: Shelby County v. Holder, 2013', short: 'upheld, 1966; formula struck, 2013' },
  { move: 'women’s movement', law: 'Title IX, 1972', court: 'enforced through the courts and federal agencies', short: 'enforced in court' },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: 'Bill of Rights', L: 0 },
  { year: 1863, t: 'Emancipation Proclamation', red: true, L: 1, r: true },
  { year: 1865, t: '13th Amendment', red: true, L: 2, r: true },
  { year: 1868, t: '14th Amendment', L: 3 },
  { year: 1870, t: '15th Amendment', L: 2 },
  { year: 1896, t: 'Plessy v. Ferguson', grey: true, L: 0 },
  { year: 1920, t: '19th Amendment', L: 1 },
  { year: 1954, t: 'Brown v. Board', L: 0, r: true },
  { year: 1964, t: 'Civil Rights Act', L: 2, r: true },
  { year: 1965, t: 'Voting Rights Act', L: 3, r: true },
];
export const LNG = { y0: 1780, y1: 1975, run: 16 };
export const longYear = c => { const u = frac(c, LNG.run); return LNG.y0 + (LNG.y1 - LNG.y0) * ramp(0.03, 0.85, u); };

// ---------- 3.12 Shaw v. Reno: a hypothetical state of 12 × 8 precincts, four districts of 24 ----------
export const GRID = { w: 12, h: 8, run: 14 };
const band = x => Math.round(3 + 2.2 * Math.sin((x + 0.5) * 0.62));   // the lower row of the winding band
// the minority group lives along a winding band, with a few precincts elsewhere
export const MINOR = (() => {
  const s = new Set();
  for (let x = 0; x < GRID.w; x++) { const b = band(x); [b, b + 1].forEach((y, j) => { if ((x * 7 + j * 3) % 11 !== 4) s.add(`${x},${y}`); }); }
  [[1, 7], [10, 0], [5, 0], [9, 7]].forEach(([x, y]) => s.add(`${x},${y}`));
  return s;
})();
export const COMPACT = (() => { const s = new Set(); for (let x = 0; x < 3; x++) for (let y = 0; y < GRID.h; y++) s.add(`${x},${y}`); return s; })();
export const SNAKE = (() => { const s = new Set(); for (let x = 0; x < GRID.w; x++) { const b = band(x); s.add(`${x},${b}`); s.add(`${x},${b + 1}`); } return s; })();
const share = d => [...d].filter(k => MINOR.has(k)).length / d.size;
export const SH_COMPACT = share(COMPACT), SH_SNAKE = share(SNAKE), SH_ALL = MINOR.size / (GRID.w * GRID.h);
export const distU = c => { const u = frac(c, GRID.run); return ramp(0.15, 0.45, u) * (1 - ramp(0.7, 0.95, u)); };
export const SHAW = { year: 1993, vote: '5–4', callais: 2026 };

// ---------- 3.13 affirmative action: 100 seats ----------
export const SEATS = { n: 100, reserved: 16, bakke: 1978, grutter: 2003, sffa: 2023, run: 15 };
export const seatsAt = c => { const u = frac(c, SEATS.run); return { u, quota: 1 - ramp(0.25, 0.35, u), plus: ramp(0.3, 0.4, u) * (1 - ramp(0.62, 0.72, u)), year: u < 0.3 ? 1974 : u < 0.67 ? SEATS.bakke : SEATS.sffa, fade: ramp(0.92, 0.995, u) }; };
export const seatEra = y => y < SEATS.bakke ? 'a quota: 16 seats set aside' : y < SEATS.sffa ? 'race one factor among many (Bakke, Grutter)' : 'race-conscious admissions ended (SFFA)';
