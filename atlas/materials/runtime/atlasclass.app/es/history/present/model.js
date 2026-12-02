// Period 9 (1980–present) model: every number the pages quote and the figure draws, each with its source. Pure
// functions of the clock (seconds); every scene has a run, and each scene's year runs forward once per run.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a date as a decimal year ('1989-11-09' → 1989.86)
export const yr = d => { const [y, m, dd] = d.split('-').map(Number); return y + ((m - 1) * 30.44 + dd - 1) / 365.25; };
// a piecewise-linear series [[x, y], …] read at x (held flat past its ends)
export const lerpSeries = (S, x) => {
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [x0, y0] = S[i - 1], [x1, y1] = S[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
  return S[S.length - 1][1];
};
// the value of a step series [[from, value], …] at x
export const stepAt = (S, x) => { let v = S[0][1]; for (const [a, b] of S) if (x >= a) v = b; return v; };
// a scene's year: from a to b over most of the run, holding a little at each end (where the figure fades in and out)
const yearOf = (c, run, a, b, hold = 0.08) => { const u = frac(c / run); return a + (b - a) * smooth(hold, 1 - hold, u); };

// ---------- the cover (9.1): the world, 1980–2020: the Soviet bloc breaks up, the links of a global economy grow ----------
export const COVER = { run: 58, from: 1980, to: 2020 };
export const coverU = c => frac(c / COVER.run);
export const coverYear = c => yearOf(c, COVER.run, COVER.from, COVER.to);

// ---------- 9.2 Reagan and conservatism ----------
// Elections: National Archives, Electoral College results (archives.gov/electoral-college); popular vote, Office of the
// Clerk / FEC. Carter's 1980 states (+ DC); Mondale's 1984 (+ DC). Alaska and Hawaii are off the map.
export const ELECTIONS = [
  { year: 1980, r: "Ronald Reagan", d: "Jimmy Carter", ev: [489, 49], pop: [50.7, 41.0], third: ["John Anderson", 6.6], dStates: ['GA', 'MN', 'MD', 'WV', 'RI', 'HI'], states: [44, 6] },
  { year: 1984, r: "Ronald Reagan", d: "Walter Mondale", ev: [525, 13], pop: [58.8, 40.6], dStates: ['MN'], states: [49, 1] },
];
// top federal income-tax rate, % (IRS SOI historical table 23; Tax Policy Center): ERTA 1981 cut 70 → 50 (in force
// 1982); the Tax Reform Act of 1986 cut it to 38.5 (1987) and 28 (1988); 31 in 1991 (Bush), 39.6 in 1993 (Clinton)
export const TOP_RATE = [[1980, 70], [1981, 69.125], [1982, 50], [1986, 50], [1987, 38.5], [1988, 28], [1990, 28], [1991, 31], [1992, 31], [1993, 39.6]];
// gross federal debt, $ billion, end of fiscal year (OMB via FRED, series FYGFD)
export const DEBT = [[1980, 909.0], [1981, 994.8], [1982, 1137.3], [1983, 1371.7], [1984, 1564.6], [1985, 1817.4], [1986, 2120.5], [1987, 2346.0], [1988, 2601.1], [1989, 2867.8]];
// federal budget deficit, $ billion (OMB via FRED, FYFSD): FY1980 and its 1980s peak, FY1986
export const DEFICIT = { y1980: 73.8, peak: 221.2, peakYear: 1986 };
// federal defense spending, national accounts, $ billion a year (BEA via FRED, FDEFX)
export const DEFENSE = { y1980: 183.4, y1989: 391.2 };
export const REAGAN = { run: 30, from: 1980, to: 1990, quote: "el gobierno no es la solución a nuestro problema; el gobierno es el problema" };
export const reaganYear = c => yearOf(c, REAGAN.run, REAGAN.from, REAGAN.to);
export const topRate = y => stepAt(TOP_RATE, Math.floor(y));
// the same rate for the figure: each change eased over a few weeks after the new year, so the dot slides down a step
export const topRateS = y => TOP_RATE.reduce((a, [x, v], i) => i ? a + (v - TOP_RATE[i - 1][1]) * smooth(x, x + 0.12, y) : v, 0);
// the two tax laws, signed (Reagan Library): the Economic Recovery Tax Act, 13 Aug 1981; the Tax Reform Act, 22 Oct 1986
export const TAX_LAWS = [['ERTA', yr('1981-08-13')], ["Ley de Reforma Fiscal", yr('1986-10-22')]];
export const debtAt = y => lerpSeries(DEBT, y);
// which election the map shows: 1980 until the 1984 vote, then 1984
export const electionAt = y => (y < 1984.85 ? ELECTIONS[0] : ELECTIONS[1]);

// ---------- 9.3 the end of the Cold War: the Soviet bloc, country by country (Office of the Historian; Britannica) ----------
// [country (Natural Earth name), date the communist regime fell or the republic declared independence, what happened]
export const BREAK = [
  ["Polonia", '1989-06-04', "Solidaridad arrasa en la elección semilibre"],
  ["Hungría", '1989-10-23', "se proclama una república democrática"],
  ["Alemania Oriental", '1989-11-09', "se abre el Muro de Berlín"],
  ["Bulgaria", '1989-11-10', "Zhivkov es depuesto"],
  ["Chequia", '1989-11-17', "comienza la Revolución de Terciopelo"],
  ["Eslovaquia", '1989-11-17', "comienza la Revolución de Terciopelo"],
  ["Rumania", '1989-12-22', "Ceaușescu es derrocado"],
  ["Lituania", '1990-03-11', "declara su independencia"],
  ["Georgia", '1991-04-09', "declara su independencia"],
  ["Estonia", '1991-08-20', "declara su independencia"],
  ["Letonia", '1991-08-21', "declara su independencia"],
  ["Ucrania", '1991-08-24', "declara su independencia"],
  ["Bielorrusia", '1991-08-25', "declara su independencia"],
  ["Moldavia", '1991-08-27', "declara su independencia"],
  ["Azerbaiyán", '1991-08-30', "declara su independencia"],
  ["Kirguistán", '1991-08-31', "declara su independencia"],
  ["Uzbekistán", '1991-08-31', "declara su independencia"],
  ["Tayikistán", '1991-09-09', "declara su independencia"],
  ["Armenia", '1991-09-21', "vota por la independencia"],
  ["Turkmenistán", '1991-10-27', "declara su independencia"],
  ["Kazajistán", '1991-12-16', "declara su independencia"],
  ['Russia', '1991-12-26', "se disuelve la Unión Soviética"],
].map(([country, date, what]) => ({ country, date, what, t: yr(date) }));
export const SATELLITES = ["Polonia", "Hungría", "Alemania Oriental", "Bulgaria", "Chequia", "Eslovaquia", "Rumania"];   // the Warsaw Pact's members beyond the USSR
export const breakOf = country => BREAK.find(b => b.country === country);
export const COLDWAR = { run: 30, from: 1988.8, to: 1992.2 };
export const coldYear = c => yearOf(c, COLDWAR.run, COLDWAR.from, COLDWAR.to);
// the Wall (Berlin Wall Memorial; NPS): built 13 Aug 1961; opened 9 Nov 1989; at least 140 people killed at it
export const WALL = { built: 1961, open: yr('1989-11-09'), dead: 140, reunify: yr('1990-10-03'), soviet: yr('1991-12-26') };
// the treaties: INF (8 Dec 1987) banned a whole class of missiles; START I (31 Jul 1991)
export const COLD_DATES = [
  ['1983', "Reagan llama a la URSS “imperio del mal”; propone la IDE; invade Granada"],
  ['1985', "Gorbachov llega al poder: glásnost y perestroika"],
  ['1987', "“¡Derribe este muro!”; se firma el Tratado INF"],
  ['1989', "Caen los regímenes comunistas de Europa del Este; se abre el Muro"],
  ['1990', "Alemania se reunifica (3 de octubre)"],
  ['1991', "START I; Guerra del Golfo; se disuelve la URSS (26 de diciembre)"],
];
// country names as the page shows them
export const nameOf = c => ({ Czechia: "Checoslovaquia", Slovakia: "Checoslovaquia" })[c] || c;
export const leftBy = y => { const seen = new Set(); for (const b of BREAK) if (b.t <= y) seen.add(nameOf(b.country)); return seen.size; };
export const lastBreak = y => { let b = null; for (const x of BREAK) if (x.t <= y) b = x; return b; };

// ---------- 9.4 a changing economy (BLS) ----------
// manufacturing's share of nonfarm jobs, % (BLS CES via FRED: MANEMP / PAYEMS, annual averages)
export const MFG = [[1980, 20.7], [1982, 19.4], [1984, 19.0], [1986, 17.6], [1988, 17.0], [1990, 16.2], [1992, 15.4], [1994, 14.9], [1996, 14.4], [1998, 13.9], [2000, 13.1], [2002, 11.7], [2004, 10.9], [2006, 10.4], [2008, 9.8], [2009, 9.0], [2010, 8.8], [2014, 8.8], [2018, 8.5], [2020, 8.5], [2024, 8.1]];
// service-providing share of nonfarm jobs, % (FRED: SRVPRD / PAYEMS)
export const SERV = [[1980, 73.2], [1984, 75.2], [1988, 77.3], [1992, 79.7], [1996, 80.5], [2000, 81.3], [2004, 83.4], [2008, 84.5], [2010, 86.4], [2016, 86.3], [2020, 85.9], [2024, 86.3]];
// union members, % of wage and salary workers (BLS, Union Members, series LUU0204899600; first year of the series 1983)
export const UNION = [[1983, 20.1], [1985, 18.0], [1990, 16.0], [1992, 15.7], [2000, 13.4], [2003, 12.9], [2005, 12.5], [2008, 12.4], [2010, 11.9], [2012, 11.3], [2019, 10.3], [2020, 10.8], [2022, 10.1], [2023, 10.0], [2024, 9.9]];
// manufacturing jobs: the 1979 peak and 2010 (thousands, annual averages; FRED MANEMP)
export const MFG_JOBS = { peakYear: 1979, peak: 19428, y2010: 11514 };
// jobs, millions, annual averages (FRED: MANEMP manufacturing; SRVPRD service-providing)
export const MFG_N = [[1980, 18.7], [1984, 17.9], [1988, 17.9], [1992, 16.8], [1996, 17.2], [2000, 17.3], [2004, 14.3], [2008, 13.4], [2010, 11.5], [2012, 11.9], [2016, 12.3], [2020, 12.1], [2024, 12.8]];
export const SERV_N = [[1980, 66.3], [1984, 71.1], [1988, 81.5], [1992, 86.7], [1996, 96.4], [2000, 107.4], [2004, 109.9], [2008, 115.9], [2010, 112.6], [2012, 115.8], [2016, 124.6], [2020, 122.2], [2024, 136.1]];
export const ECON = { run: 30, from: 1980, to: 2024 };
export const econYear = c => yearOf(c, ECON.run, ECON.from, ECON.to);
// the diorama's people: one figure for every this many million jobs, in front of the factory and the tower
export const JOBS_PER_FIGURE = 5;
export const MILESTONES = [
  [1981, "IBM PC"], [1991, "World Wide Web"], [1994, 'NAFTA'], [2001, "China en la OMC"], [2007, 'iPhone'],
];

// ---------- 9.5 migration and immigration ----------
// House seats by state after each census, 1980–2020 (Census Bureau, apportionment tables). Each column sums to 435.
export const CENSUS = [1980, 1990, 2000, 2010, 2020];
export const SEATS = {
  AL: [7, 7, 7, 7, 7], AK: [1, 1, 1, 1, 1], AZ: [5, 6, 8, 9, 9], AR: [4, 4, 4, 4, 4], CA: [45, 52, 53, 53, 52], CO: [6, 6, 7, 7, 8], CT: [6, 6, 5, 5, 5],
  DE: [1, 1, 1, 1, 1], FL: [19, 23, 25, 27, 28], GA: [10, 11, 13, 14, 14], HI: [2, 2, 2, 2, 2], ID: [2, 2, 2, 2, 2], IL: [22, 20, 19, 18, 17], IN: [10, 10, 9, 9, 9],
  IA: [6, 5, 5, 4, 4], KS: [5, 4, 4, 4, 4], KY: [7, 6, 6, 6, 6], LA: [8, 7, 7, 6, 6], ME: [2, 2, 2, 2, 2], MD: [8, 8, 8, 8, 8], MA: [11, 10, 10, 9, 9],
  MI: [18, 16, 15, 14, 13], MN: [8, 8, 8, 8, 8], MS: [5, 5, 4, 4, 4], MO: [9, 9, 9, 8, 8], MT: [2, 1, 1, 1, 2], NE: [3, 3, 3, 3, 3], NV: [2, 2, 3, 4, 4],
  NH: [2, 2, 2, 2, 2], NJ: [14, 13, 13, 12, 12], NM: [3, 3, 3, 3, 3], NY: [34, 31, 29, 27, 26], NC: [11, 12, 13, 13, 14], ND: [1, 1, 1, 1, 1], OH: [21, 19, 18, 16, 15],
  OK: [6, 6, 5, 5, 5], OR: [5, 5, 5, 5, 6], PA: [23, 21, 19, 18, 17], RI: [2, 2, 2, 2, 2], SC: [6, 6, 6, 7, 7], SD: [1, 1, 1, 1, 1], TN: [9, 9, 9, 9, 9],
  TX: [27, 30, 32, 36, 38], UT: [3, 3, 3, 4, 4], VT: [1, 1, 1, 1, 1], VA: [10, 11, 11, 11, 11], WA: [8, 9, 9, 10, 10], WV: [4, 3, 3, 3, 2], WI: [9, 9, 8, 8, 8], WY: [1, 1, 1, 1, 1],
};
export const SUNBELT = ['AL', 'AZ', 'CA', 'FL', 'GA', 'LA', 'MS', 'NV', 'NM', 'NC', 'SC', 'TN', 'TX', 'AR', 'OK'];   // a common definition: the South and Southwest
export const RUSTBELT = ['IL', 'IN', 'MI', 'NY', 'OH', 'PA', 'WI', 'WV', 'NJ', 'MA'];
// seats a state gained (+) or lost (−) since 1980 at census k (0–4), or between censuses, fractional k
export const seatChange = (st, k) => { const s = SEATS[st]; if (!s) return 0; const i = Math.min(Math.floor(k), 3), f = k - i; return (k >= 4 ? s[4] : s[i] + (s[i + 1] - s[i]) * f) - s[0]; };
export const movedBy = k => Object.keys(SEATS).reduce((a, st) => a + Math.max(0, Math.round(seatChange(st, k))), 0);
// foreign-born residents, millions and % of the population (Census: decennial 1980–2000; ACS 2010, 2022)
export const FOREIGN = [[1980, 14.1, 6.2], [1990, 19.8, 7.9], [2000, 31.1, 11.1], [2010, 40.0, 12.9], [2022, 46.2, 13.9]];
// Hispanic or Latino residents (Census 1980–2020): millions, % of the population
export const HISPANIC = [[1980, 14.6, 6.4], [2000, 35.3, 12.5], [2010, 50.5, 16.3], [2020, 62.1, 18.7]];
// Asian Americans (Census): 1980 Asian and Pacific Islander; 2020 Asian alone or in combination
export const ASIAN = [[1980, 3.5, 1.5], [2020, 24.0, 7.2]];
// IRCA 1986 (USCIS): about 2.7 million people gained legal status
export const IRCA = { year: 1986, legalized: 2.7 };
export const MIG = { run: 32 };
export const SEAT_LIFT = 0.08;                                              // the figure: height of a state's tiles per seat gained or lost
// census index 0 → 4 in four steps, each census held a moment so its map can be read, then a hold, then the fade
export const migK = c => { const u = frac(c / MIG.run); return [0.1, 0.27, 0.44, 0.61].reduce((a, t) => a + smooth(t, t + 0.11, u), 0); };
export const migYear = c => CENSUS[0] + 10 * migK(c);

// ---------- 9.6 challenges of the 21st century ----------
// 9/11: 2,977 killed (9/11 Memorial & Museum). Afghanistan from 7 Oct 2001 to 30 Aug 2021; Iraq from 20 Mar 2003, US combat
// forces out 18 Dec 2011. US troop peaks: about 170,000 in Iraq (2007 surge), about 100,000 in Afghanistan (2010–11)
// (Brookings; CRS). US military deaths: nearly 4,500 in Iraq, about 2,400 in Afghanistan (DoD casualty reports).
export const TERROR = { dead911: 2977, afgStart: yr('2001-10-07'), afgEnd: yr('2021-08-30'), iraqStart: yr('2003-03-20'), iraqEnd: yr('2011-12-18'),
  iraqPeak: 170000, afgPeak: 100000, iraqDead: "casi 4,500", afgDead: "cerca de 2,400", binLaden: yr('2011-05-02') };
// the unemployment rate, %, annual averages (BLS via FRED, UNRATE), and the Great Recession's monthly peak
export const UNEMP = [[2000, 4.0], [2001, 4.7], [2002, 5.8], [2003, 6.0], [2004, 5.5], [2005, 5.1], [2006, 4.6], [2007, 4.6], [2008, 5.8], [2009, 9.3], [2010, 9.6], [2011, 8.9], [2012, 8.1], [2013, 7.4], [2014, 6.2], [2015, 5.3], [2016, 4.9], [2017, 4.4], [2018, 3.9], [2019, 3.7], [2020, 8.1], [2021, 5.4]];
export const CRISIS = { lehman: yr('2008-09-15'), tarp: 700, arra: 787, peak: 10.0, peakMonth: "octubre de 2009", recession: ["diciembre de 2007", "junio de 2009"] };
// US troops deployed, thousands: a schematic of the levels (CRS R40682 and RS22449, from DoD "boots on the ground"
// counts; Brookings Afghanistan and Iraq Index). The figure sizes each force by it; the text quotes only the peaks.
export const IRAQ_K = [[2003.2, 0], [2003.4, 150], [2004, 130], [2005, 155], [2006, 140], [2007.6, 170], [2008.5, 150], [2009.5, 130], [2010.7, 50], [2011.96, 0]];
export const AFG_K = [[2001.8, 0], [2002.5, 8], [2004, 18], [2007, 25], [2008.5, 32], [2009.9, 70], [2010.7, 100], [2011.5, 100], [2012.7, 68], [2013.9, 40], [2014.9, 11], [2016, 9], [2017.9, 14], [2020, 9], [2021, 3], [2021.66, 0]];
export const WAR = { run: 34, from: 2000.6, to: 2021.9 };
// the scene's clock runs slow through the autumn of 2001 and the run-up to Iraq, so 9/11 and each force's deployment
// can be followed: [share of the run's moving stretch, year]
const WAR_PACE = [[0, 2000.6], [0.04, 2001.6], [0.16, 2001.9], [0.22, 2002.3], [0.28, 2002.95], [0.36, 2003.4], [1, 2021.9]];
export const warYear = c => lerpSeries(WAR_PACE, smooth(0.08, 0.92, frac(c / WAR.run)));
// the national emergency over COVID-19, declared 13 March 2020 (Proclamation 9994)
export const COVID = yr('2020-03-13');
export const unempAt = y => lerpSeries(UNEMP.map(([a, b]) => [a + 0.5, b]), y);   // an annual average sits mid-year

// ---------- 9.7 causation: the period on one line ----------
// [year, short name, row (0 politics, 1 the world, 2 economy and society), its cause (index) or −1]
export const EVENTS = [
  [1980, "Reagan es elegido", 0, -1],
  [1981, "recortes de impuestos (ERTA)", 0, 0],
  [1983, "acumulación de armas, IDE", 1, 0],
  [1985, "Gorbachov", 1, -1],
  [1986, 'IRCA', 2, -1],
  [1989, "se abre el Muro", 1, 3],
  [1991, "se disuelve la URSS", 1, 5],
  [1994, 'NAFTA', 2, 6],
  [1994, "Contrato con América", 0, 1],
  [2000, "estallido de las puntocom", 2, -1],
  [2001, '9/11', 1, -1],
  [2001, 'Afghanistan', 1, 10],
  [2001, "Ley Patriota", 0, 10],
  [2003, 'Iraq', 1, 10],
  [2008, "crisis financiera", 2, -1],
  [2010, 'Dodd–Frank', 0, 14],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1978, to: 2014 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to, 0.06);
export const PRESIDENTS = [[1981, 1989, "Reagan"], [1989, 1993, "G. H. W. Bush"], [1993, 2001, "Clinton"], [2001, 2009, "G. W. Bush"], [2009, 2017, "Obama"]];
