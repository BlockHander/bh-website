// Political patterns and processes (AP Human Geography, Unit 4): every date, number and name the pages, plates,
// readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted block by block (the UN, the EU, NATO, UNCLOS, the US Census Bureau, the Forum of Federations,
// Britannica for dates). Anything invented to show a model (the voters of 4.6, the forces of 4.10) is labelled hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;
export const runU = c => frac(c / RUN);
export const yearOf = (c, from, to) => from + (to - from) * arc(runU(c));
// a run cut into n equal turns: which turn it is and how far into it (0–1)
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
export const NOW = 2026;

// ---------- the world of states (the UN; the Montevideo Convention, 1933; the Peace of Westphalia, 1648) ----------
export const UN = { members: 193, observers: ["la Santa Sede", 'Palestine'], founded: 1945, founders: 51 };
export const WESTPHALIA = 1648, MONTEVIDEO = 1933;
export const CRITERIA = ["una población permanente", "un territorio definido", "un gobierno", "la capacidad de establecer relaciones con otros Estados"];
export const LANDER = 16;   // Germany's states since unity in 1990
// the cover lights the states the chapter visits, a turn each (Natural Earth names on the map)
export const COVER = [
  { country: 'Japan', name: 'Japan', what: "cercano a un Estado-nación" },
  { country: 'United Kingdom', name: "el Reino Unido", what: "un Estado multinacional de cuatro naciones" },
  { country: 'S. Sudan', name: "Sudán del Sur", what: "el miembro más reciente de la ONU, 2011" },
  { country: 'Germany', name: 'Germany', what: `un Estado federal de ${LANDER} Länder` },
  { country: 'France', name: 'France', what: "un Estado unitario, gobernado desde París" },
  { country: 'Indonesia', name: 'Indonesia', what: "un Estado fragmentado de miles de islas" },
];
export const coverNow = c => COVER[turn(c, COVER.length).k];

// ---------- 4.1 nations and states: the Kurds ----------
// The Kurds: estimates of their number vary widely (Britannica and the CIA World Factbook give figures from about 25 to
// 40 million); most live where Turkey, Iraq, Iran and Syria meet. The Kurdistan Region of Iraq is autonomous under Iraq's
// 2005 constitution; its non-binding independence referendum of 25 September 2017 returned 92.7% yes (Iraqi Kurdish
// electoral commission), and Baghdad rejected it.
export const KURDS = { lo: 25, hi: 40, states: ['Turkey', 'Iraq', 'Iran', 'Syria'], krg: 2005, vote: 2017, yes: 92.7 };
// approximate outlines [lon, lat]: Kurdish-majority lands (after common ethnographic maps) and the Kurdistan Region of Iraq
export const KURDISTAN = [[36.6, 36.8], [37.5, 37.9], [38.5, 38.9], [39.5, 39.6], [41.0, 40.0], [42.5, 40.3], [43.6, 39.9], [44.5, 39.5], [44.8, 38.6], [45.2, 37.9],
  [46.0, 36.9], [46.9, 36.0], [47.6, 34.9], [47.4, 33.9], [46.4, 33.6], [45.6, 34.3], [44.9, 34.6], [44.0, 35.2], [43.3, 35.9], [42.3, 36.3], [41.2, 36.6], [40.2, 36.8], [39.0, 36.6], [38.0, 36.7]];
export const KRG = [[42.4, 37.1], [43.0, 37.4], [44.3, 37.3], [44.9, 36.8], [45.9, 35.9], [46.2, 35.2], [45.7, 34.7], [45.0, 35.0], [44.3, 35.6], [43.4, 36.0], [42.8, 36.6]];
// the five kinds of fit between nation and state, as the diagrams draw them: platforms are states, pawns people
// (pal: the nation), a raised block an autonomous region
export const KINDS = [
  { key: 'nstate', name: "Estado-nación", eg: "Japón, Islandia", states: 1, nations: ['red'] },
  { key: 'multinational', name: "Estado multinacional", eg: "el Reino Unido, Rusia", states: 1, nations: ['red', 'blue', 'dark', 'paper'] },
  { key: 'multistate', name: "nación multiestatal", eg: "los coreanos en Corea del Norte y Corea del Sur", states: 2, nations: ['red'] },
  { key: 'stateless', name: "nación sin Estado", eg: "los kurdos, los vascos", states: 4, nations: ['red', 'paper'] },
  { key: 'autonomous', name: "región autónoma", eg: "la Región del Kurdistán de Irak, Groenlandia", states: 1, nations: ['blue', 'paper'] },
];
export const kindNow = c => KINDS[turn(c, KINDS.length).k];

// ---------- 4.2 colonialism and independence: Africa, 1914 to 2011 (Britannica; the dates are independence days) ----------
// The Berlin Conference (1884–1885) set the rules for the European partition. In 1914 only Ethiopia and Liberia were
// independent (Italy occupied Ethiopia 1936–1941); South Africa was a self-governing British dominion from 1910 (fully
// sovereign under the Statute of Westminster, 1931). `by` is the colonial power in 1914: German colonies passed to
// Britain, France, Belgium and South Africa as League of Nations mandates after World War I. Eritrea, an Italian colony
// to 1941, was joined to Ethiopia in 1952–1962 and won independence from it in 1993; South Sudan seceded from Sudan in
// 2011. Western Sahara, Spanish to 1975, is a non-self-governing territory, most of it held by Morocco. Somaliland
// (British) and Italian Somaliland became independent and united as Somalia in 1960. [power in 1914, independence, the
// holder after (a League mandate from 1919, or the African state it was part of: 'part')].
export const BERLIN = [1884, 1885];
export const AFRICA = {
  'Egypt': ["Gran Bretaña", 1922], 'Sudan': ["Gran Bretaña", 1956], 'Libya': ['Italy', 1951], 'Tunisia': ['France', 1956], 'Morocco': ['France', 1956], 'Algeria': ['France', 1962],
  'Ghana': ["Gran Bretaña", 1957], 'Guinea': ['France', 1958], 'Cameroon': ['Germany', 1960, 'France'], 'Togo': ['Germany', 1960, 'France'], 'Madagascar': ['France', 1960], 'Dem. Rep. Congo': ['Belgium', 1960],
  'Somalia': ['Italy', 1960], 'Somaliland': ["Gran Bretaña", 1960], 'Benin': ['France', 1960], 'Niger': ['France', 1960], 'Burkina Faso': ['France', 1960], "Côte d'Ivoire": ['France', 1960],
  'Chad': ['France', 1960], 'Central African Rep.': ['France', 1960], 'Congo': ['France', 1960], 'Gabon': ['France', 1960], 'Senegal': ['France', 1960], 'Mali': ['France', 1960],
  'Nigeria': ["Gran Bretaña", 1960], 'Mauritania': ['France', 1960], 'Sierra Leone': ["Gran Bretaña", 1961], 'Tanzania': ['Germany', 1961, "Gran Bretaña"], 'Uganda': ["Gran Bretaña", 1962], 'Rwanda': ['Germany', 1962, 'Belgium'],
  'Burundi': ['Germany', 1962, 'Belgium'], 'Kenya': ["Gran Bretaña", 1963], 'Malawi': ["Gran Bretaña", 1964], 'Zambia': ["Gran Bretaña", 1964], 'Gambia': ["Gran Bretaña", 1965], 'Botswana': ["Gran Bretaña", 1966],
  'Lesotho': ["Gran Bretaña", 1966], 'eSwatini': ["Gran Bretaña", 1968], 'Eq. Guinea': ['Spain', 1968], 'Guinea-Bissau': ['Portugal', 1974], 'Mozambique': ['Portugal', 1975], 'Angola': ['Portugal', 1975],
  'São Tomé and Principe': ['Portugal', 1975], 'Djibouti': ['France', 1977], 'Zimbabwe': ["Gran Bretaña", 1980], 'Namibia': ['Germany', 1990, 'South Africa'], 'Eritrea': ['Italy', 1993, 'Ethiopia', 1952, 'part'], 'S. Sudan': ["Gran Bretaña", 2011, 'Sudan', 1956, 'part'],
  'Ethiopia': [null, 0], 'Liberia': [null, 0], 'South Africa': ["Gran Bretaña", 1910], 'W. Sahara': ['Spain', Infinity],
};
// who held a territory in a year
// part of an independent African state before its own independence (Eritrea in Ethiopia, South Sudan in Sudan)
export const partOf = (c, y) => { const a = AFRICA[c]; return a[4] === 'part' && y >= a[3]; };
export const holder = (c, y) => { const a = AFRICA[c]; return a[2] && y >= (a[3] || 1919) ? a[2] : a[0]; };
export const EMPIRES = ["Gran Bretaña", 'France', 'Germany', 'Belgium', 'Portugal', 'Italy', 'Spain'];
// the states the counts are of: Somaliland is counted inside Somalia, Western Sahara never became a state
export const AF_STATES = Object.keys(AFRICA).filter(k => k !== 'Somaliland' && k !== 'W. Sahara');
export const afFree = y => AF_STATES.filter(k => AFRICA[k][1] <= y).length;
export const afYear = c => yearOf(c, 1914, 2014);
export const YEAR_OF_AFRICA = 1960;
export const inYear = y => AF_STATES.filter(k => AFRICA[k][1] === y);

// ---------- 4.3 power and territoriality: choke points (EIA, World Oil Transit Chokepoints) ----------
// [lon, lat]. Hormuz: about 20 million barrels of oil a day in 2024, about a fifth of world petroleum liquids
// consumption (EIA, 2025). Suez opened 1869, Panama 1914; the Ever Given blocked Suez for six days in March 2021.
export const CHOKE = [
  { key: 'hormuz', name: "Estrecho de Ormuz", lon: 56.4, lat: 26.5, what: "unos 20 millones de barriles de petróleo al día (2024), una quinta parte del consumo mundial; Irán en una orilla" },
  { key: 'malacca', name: "Estrecho de Malaca", lon: 100.5, lat: 3.0, what: "la ruta marítima más corta del océano Índico a Asia oriental" },
  { key: 'mandeb', name: "Bab el-Mandeb", lon: 43.4, lat: 12.6, what: "la entrada del mar Rojo; los ataques hutíes desde fines de 2023 enviaron a los barcos a rodear África" },
  { key: 'suez', name: "Canal de Suez", lon: 32.5, lat: 30.3, what: "inaugurado en 1869; Egipto lo nacionalizó en 1956; el Ever Given lo bloqueó seis días en 2021" },
  { key: 'bosporus', name: "Bósforo", lon: 29.0, lat: 41.1, what: "los puertos rusos del mar Negro llegan al mundo por el estrecho de Turquía" },
  { key: 'gibraltar', name: "Estrecho de Gibraltar", lon: -5.6, lat: 36.0, what: "la puerta atlántica del Mediterráneo" },
  { key: 'panama', name: "Canal de Panamá", lon: -79.7, lat: 9.1, what: "inaugurado en 1914; administrado por Estados Unidos hasta 1999, ahora por Panamá" },
];
export const HORMUZ = { mbd: 20, share: 20, year: 2024 };   // million barrels a day; % of world petroleum liquids consumption
export const chokeNow = c => CHOKE[turn(c, CHOKE.length).k];
// tanker routes [lon, lat], drawn through the choke points; ships: tankers on each at once, laps a run
export const ROUTES = [
  { key: 'east', name: "Golfo Pérsico a Asia oriental", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [60, 22], [70, 14], [80.5, 5.5], [94, 6], [100.5, 3.0], [104.2, 1.2], [110, 8], [116, 18], [121.8, 30.8]] },
  { key: 'west', name: "Golfo Pérsico a Europa", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [58, 21], [51, 13], [43.4, 12.6], [38.5, 20], [32.5, 30.3], [27, 33.5], [12, 37.5], [-5.6, 36.0], [-10, 41], [-6, 47.5], [4.0, 52.0]] },
  { key: 'panama', name: "Costa del Golfo de EE. UU. por Panamá", ships: 2, laps: 1, pts: [[-93.9, 29.6], [-88, 25.5], [-85.5, 21.8], [-80, 14], [-79.7, 9.1], [-84, 6], [-100, 12], [-128, 22]] },
];
// a shatterbelt: the Middle East, contested by outside powers (Saul Cohen); Natural Earth names on the world map
export const SHATTER = ['Egypt', 'Syria', 'Iraq', 'Jordan', 'Iran', 'Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar'];

// ---------- 4.4 boundary types: six panels, each a real boundary (map key, crop [lon0, lon1, lat0, lat1], sides) ----------
// US–Canada: the 49th parallel was set west from the Lake of the Woods in 1818 and to the Pacific in 1846, before most
// settlement. China–Vietnam: a boundary that grew with centuries of settlement, fixed by a treaty in 1999. India–
// Pakistan: the Radcliffe Line of 1947, drawn on religion (East Pakistan became Bangladesh in 1971). Korea: the 38th
// parallel, chosen by the United States and the Soviet Union in 1945 (today's line is the 1953 armistice line).
// Germany: the inner German border, 1949–1990, now a relic. Egypt–Sudan: the 22nd parallel, set in 1899.
export const BTYPES = [
  { key: 'antecedent', name: 'antecedent', eg: "Estados Unidos–Canadá", when: '1818–1846', note: "trazada antes de que la mayoría de la gente poblara la tierra", map: 'atlantic', crop: [-126, -84, 37, 60], red: ['USA'], blue: ['Canada'] },
  { key: 'subsequent', name: 'subsequent', eg: 'China–Vietnam', when: "tratado de 1999", note: "trazada después del poblamiento, mientras se formaban las culturas", map: 'asia', crop: [99, 113, 16, 27], red: ['Vietnam'], blue: ['China'] },
  { key: 'consequent', name: 'consequent', eg: 'India–Pakistan', when: '1947', note: "trazada para dividir a los pueblos por religión", map: 'islam', crop: [60, 92, 19, 37.5], red: ['India'], blue: ['Pakistan', 'Bangladesh'] },
  { key: 'superimposed', name: 'superimposed', eg: "Corea del Norte–Corea del Sur", when: '1945', note: "impuesta por potencias externas", map: 'asia', crop: [123, 132, 33, 43.5], red: ['North Korea'], blue: ['South Korea'] },
  { key: 'relic', name: 'relic', eg: "Alemania Oriental–Alemania Occidental", when: '1949–1990', note: "ya no funciona como frontera", map: 'europe', crop: [5.5, 15.5, 47, 55.2], red: ['east'], blue: ['west'] },
  { key: 'geometric', name: 'geometric', eg: 'Egypt–Sudan', when: '1899', note: "una línea recta: el paralelo 22", map: 'africa', crop: [19, 38, 16, 32.5], red: ['Egypt'], blue: ['Sudan'] },
];
// the former East Germany (approximate outline along the inner German border)
export const EAST_DE = [[10.9, 54.4], [10.75, 53.9], [10.6, 53.4], [11.3, 53.0], [11.0, 52.5], [10.6, 51.95], [10.2, 51.4], [9.9, 50.9], [10.1, 50.5], [10.8, 50.25],
  [11.9, 50.4], [12.3, 50.2], [15.1, 50.9], [14.8, 51.5], [14.6, 52.6], [14.2, 53.3], [14.3, 54.6]];
export const btypeNow = c => turn(c, BTYPES.length);
export const INNER = { from: 1949, to: 1990, wall: [1961, 1989] };
export const EGYPT_SUDAN = 22, US_CANADA = 49;

// ---------- 4.5 the function of boundaries: the four stages, and the zones of the sea (UNCLOS, 1982; in force 1994) ----------
export const STAGES = [
  { key: 'defined', name: 'defined', what: "escrita en un tratado, en lenguaje jurídico" },
  { key: 'delimited', name: 'delimited', what: "trazada en un mapa" },
  { key: 'demarcated', name: 'demarcated', what: "marcada en el terreno: postes, cercas, muros" },
  { key: 'administered', name: 'administered', what: "vigilada: puestos fronterizos, aduanas, pasaportes" },
];
export const stageNow = c => STAGES[turn(c, STAGES.length).k];
export const NMI = 1.852;   // km in a nautical mile (exact, by international agreement)
export const UNCLOS = { signed: 1982, force: 1994, terr: 12, contig: 24, eez: 200, shelf: 350 };
export const zoneAt = d => d <= UNCLOS.terr ? "mar territorial" : d <= UNCLOS.contig ? "zona contigua" : d <= UNCLOS.eez ? "zona económica exclusiva" : "alta mar";
// the ship sails out from the coast to 240 nmi once a run (and fades, to start again at the coast)
export const SEA = { far: 240 };
export const shipAt = c => SEA.far * smooth(0.04, 0.94, runU(c));

// ---------- 4.6 internal boundaries: one state, three maps (hypothetical voters) ----------
// 50 voters on a 10 × 5 grid: the four western columns vote red (20, 40%), the rest blue (30, 60%). Five districts of ten.
export const GRID = { cols: 10, rows: 5, seats: 5 };
export const voter = (r, c) => c < 4 ? 'red' : 'blue';
// each plan: the district (0–4) of every cell, row by row
const plan = f => Array.from({ length: GRID.rows }, (_, r) => Array.from({ length: GRID.cols }, (_, c) => f(r, c)));
const B = [
  '0000000044',
  '0011111144',
  '1111444444',
  '2222222233',
  '2233333333',
];
export const PLANS = [
  { key: 'fair', name: "distritos compactos", how: "dos columnas cada uno: los escaños siguen a los votos", d: plan((r, c) => Math.floor(c / 2)) },
  { key: 'pack', name: "el gerrymandering del rojo", how: "el azul concentrado en dos distritos, el rojo repartido para ganar tres", d: plan((r, c) => +B[r][c]) },
  { key: 'crack', name: "el gerrymandering del azul", how: "el rojo fragmentado entre los cinco distritos", d: plan(r => r) },
];
export function seats(P) {
  const n = Array.from({ length: GRID.seats }, () => ({ red: 0, blue: 0 }));
  P.d.forEach((row, r) => row.forEach((d, c) => n[d][voter(r, c)]++));
  return { districts: n, red: n.filter(x => x.red > x.blue).length, blue: n.filter(x => x.blue > x.red).length };
}
export const VOTES = { red: 20, blue: 30 };
export const planNow = c => turn(c, PLANS.length);
// US House: 435 seats reapportioned after every census (Census Bureau, 2020 apportionment)
export const HOUSE = { seats: 435, gained: { Texas: 2, Colorado: 1, Florida: 1, Montana: 1, 'North Carolina': 1, Oregon: 1 }, lost: ["California", "Illinois", "Míchigan", "Nueva York", "Ohio", "Pensilvania", "Virginia Occidental"] };
export const GERRY = 1812;

// ---------- 4.7 forms of governance (Forum of Federations; constitutions) ----------
// federations on the world map (Natural Earth names); Comoros, Micronesia and St Kitts and Nevis are too small for it
export const FEDERAL = ['USA', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Venezuela', 'Germany', 'Austria', 'Switzerland', 'Belgium', 'Bosnia and Herz.', 'Russia',
  'India', 'Pakistan', 'Nepal', 'Malaysia', 'Australia', 'Nigeria', 'Ethiopia', 'Sudan', 'S. Sudan', 'Somalia', 'Iraq', 'United Arab Emirates'];
export const FED_SMALL = ["Comoras", "Micronesia", "San Cristóbal y Nieves"];
// unitary states that have devolved power to regions of their own
export const DEVOLVED = [
  { country: 'United Kingdom', what: "parlamentos para Escocia y Gales y una asamblea para Irlanda del Norte, 1998–1999" },
  { country: 'Spain', what: "17 comunidades autónomas, a partir de la constitución de 1978" },
  { country: 'Italy', what: "20 regiones, 5 con autonomía especial" },
  { country: 'China', what: "5 regiones autónomas (Tíbet, Sinkiang …) y Hong Kong y Macao" },
  { country: 'Greenland', what: "autogobierno dentro de Dinamarca, 2009" },
];
// the two models: the centre and four regions; power runs along each link, down only (unitary) or both ways (federal)
export const GOV = { regions: 4, pulses: 3 };

// ---------- 4.8 devolutionary factors: Europe (Britannica; the referendums' official results) ----------
export const FACTORS = ["geografía física", "separatismo étnico", 'terrorism', "problemas económicos y sociales", 'irredentism'];
// poly: approximate outline [lon, lat]; in: the state(s) its tiles belong to; f: the factors (indices into FACTORS)
export const DEVO = [
  { key: 'scotland', name: "Escocia", in: ['United Kingdom'], f: [1, 3], what: "un parlamento desde 1999; la independencia perdió el referéndum de 2014, con 44.7% a favor y 55.3% en contra", poly: [[-7.8, 54.6], [-3.1, 54.95], [-2.0, 55.8], [-1.5, 58.9], [-7.8, 58.9]] },
  { key: 'nireland', name: "Irlanda del Norte", in: ['United Kingdom'], f: [1, 2], what: "el conflicto de Irlanda del Norte (the Troubles), 1968–1998: unos 3,500 muertos; terminó con el Acuerdo de Viernes Santo, 1998", poly: [[-8.3, 54.0], [-5.3, 54.0], [-5.3, 55.4], [-8.3, 55.4]] },
  { key: 'basque', name: "País Vasco", in: ['Spain', 'France'], f: [1, 2], what: "la campaña de ETA mató a más de 800 personas; se disolvió en 2018", poly: [[-3.5, 42.4], [-1.0, 42.4], [-1.0, 43.6], [-3.5, 43.6]] },
  { key: 'catalonia', name: "Cataluña", in: ['Spain'], f: [1, 3], what: "idioma propio; una región más rica que paga más de lo que recibe; un referéndum de 2017 declarado ilegal", poly: [[0.2, 40.5], [3.4, 40.5], [3.4, 42.9], [0.2, 42.9]] },
  { key: 'flanders', name: "Flandes", in: ['Belgium'], f: [1, 3], what: "de habla neerlandesa y más rica que la Valonia francófona; Bélgica se volvió federal en 1993", poly: [[2.4, 50.75], [6.0, 50.75], [6.0, 51.6], [2.4, 51.6]] },
  { key: 'corsica', name: "Córcega", in: ['France'], f: [0, 1], what: "una isla a 170 km de Francia con idioma propio; los atentados del FLNC desde 1976", poly: [[8.4, 41.2], [9.7, 41.2], [9.7, 43.1], [8.4, 43.1]] },
  { key: 'kosovo', name: 'Kosovo', in: ['Kosovo'], f: [1], what: "de mayoría albanesa; declaró su independencia de Serbia en 2008" },
  { key: 'crimea', name: "Crimea", in: ['Russia', 'Ukraine'], f: [4], what: "anexada por Rusia a Ucrania en 2014, reclamada por sus hablantes de ruso", poly: [[32.4, 44.3], [36.7, 44.3], [36.7, 46.2], [32.4, 46.2]] },
];
export const SCOT = { y: 2014, yes: 44.7, no: 55.3, parl: 1999 };
export const devoNow = c => turn(c, DEVO.length);

// ---------- 4.9 challenges to sovereignty: the EU grows; new states from the breakups (the EU; the UN) ----------
// EU (EEC to 1993) members by accession: the six from 1958 (the Treaty of Rome took effect 1 January); East Germany
// joined with German unity in 1990; the United Kingdom left on 31 January 2020. Luxembourg and Malta are too small for the map.
export const EU = { 1958: ['Belgium', 'France', 'Germany', 'Italy', 'Luxembourg', 'Netherlands'], 1973: ['Denmark', 'Ireland', 'United Kingdom'], 1981: ['Greece'],
  1986: ['Spain', 'Portugal'], 1995: ['Austria', 'Finland', 'Sweden'], 2004: ['Cyprus', 'Czechia', 'Estonia', 'Hungary', 'Latvia', 'Lithuania', 'Malta', 'Poland', 'Slovakia', 'Slovenia'],
  2007: ['Bulgaria', 'Romania'], 2013: ['Croatia'] };
export const LEFT = { 'United Kingdom': 2020 };
export const EAST_JOIN = 1990;
export const euJoin = Object.fromEntries(Object.entries(EU).flatMap(([y, cs]) => cs.map(c => [c, +y])));
export const euCount = y => Object.entries(euJoin).filter(([c, j]) => j <= y && !(LEFT[c] <= y)).length;
// the states born of the Soviet, Yugoslav and Czechoslovak breakups, by the year each became independent (on the map)
export const NEW = { 'Estonia': 1991, 'Latvia': 1991, 'Lithuania': 1991, 'Belarus': 1991, 'Ukraine': 1991, 'Moldova': 1991, 'Georgia': 1991, 'Armenia': 1991, 'Azerbaijan': 1991,
  'Kazakhstan': 1991, 'Slovenia': 1991, 'Croatia': 1991, 'Macedonia': 1991, 'Bosnia and Herz.': 1992, 'Czechia': 1993, 'Slovakia': 1993, 'Montenegro': 2006, 'Kosovo': 2008 };
export const USSR = { end: 1991, republics: 15 };
export const YUGO = { from: 1991, states: 7 };   // Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, North Macedonia, Kosovo
export const SSUDAN = { vote: 2011, yes: 98.83, free: 2011 };   // January 2011 referendum; independent 9 July 2011
export const euYear = c => yearOf(c, 1950, NOW);
export const newCount = y => Object.values(NEW).filter(v => v <= y).length;
// supranational organizations: founded, members as of 2026
export const SUPRA = [
  { key: 'un', name: "Naciones Unidas", y: 1945, n: 193 },
  { key: 'nato', name: "OTAN", y: 1949, n: 32, note: "Finlandia ingresó en 2023, Suecia en 2024" },
  { key: 'eu', name: "Unión Europea", y: 1993, n: 27, note: "la CEE desde 1958" },
  { key: 'asean', name: "ASEAN", y: 1967, n: 11, note: "Timor-Leste ingresó en 2025" },
  { key: 'au', name: "Unión Africana", y: 2002, n: 55, note: "la Organización de la Unidad Africana desde 1963" },
  { key: 'arctic', name: "Consejo Ártico", y: 1996, n: 8 },
];
export const supra = k => SUPRA.find(s => s.key === k);

// ---------- 4.10 centrifugal and centripetal forces (a hypothetical balance, to show the model) ----------
// each force's pull, on a 0–10 scale, swings with its own whole number of cycles a run, so the loop closes; the state
// cracks while the centrifugal pull outweighs the centripetal
export const FORCES = [
  { key: 'ethnic', name: "nacionalismo étnico", pal: 'red', base: 3.0, amp: 1.6, n: 1, ph: 0.0 },
  { key: 'uneven', name: "desarrollo desigual", pal: 'red', base: 2.8, amp: 1.0, n: 2, ph: 0.6 },
  { key: 'stateless', name: "naciones sin Estado, separatismo", pal: 'red', base: 2.4, amp: 1.2, n: 1, ph: 0.3 },
  { key: 'nationalism', name: "nacionalismo, una identidad compartida", pal: 'blue', base: 3.1, amp: 1.0, n: 1, ph: 3.4 },
  { key: 'infra', name: "infraestructura compartida", pal: 'blue', base: 2.9, amp: 0.6, n: 3, ph: 1.0 },
  { key: 'institutions', name: "instituciones compartidas: escuelas, tribunales, un ejército", pal: 'blue', base: 2.6, amp: 0.8, n: 2, ph: 2.0 },
];
export const pull = (f, c) => f.base + f.amp * Math.sin(TAU * f.n * c / RUN + f.ph);
export const sums = c => {
  let out = 0, inn = 0;
  for (const f of FORCES) (f.pal === 'red' ? (out += pull(f, c)) : (inn += pull(f, c)));
  return { out, inn, net: inn - out };
};
export const INTERSTATE = 1956;   // the Federal-Aid Highway Act
