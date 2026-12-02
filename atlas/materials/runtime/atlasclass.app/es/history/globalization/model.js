// Globalization, c. 1900–present: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Sources are noted series by series; the
// present is dated (most series end in 2023 or 2024), and where estimates differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[year, value], …] read at any year, straight between its points and held at its ends
export const at = (S, y) => {
  if (y <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (y - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, y) => S.find(r => r[0] === y)[1];
export const NOW = 2024;          // the last year most series reach; statements about the present are "as of" it
export const PERIOD = { from: 1900, to: NOW };
// every scene's year: from → to over 0.04–0.8 of its run, held, and back to `from` over the run's last tenth
export const RUN = 30;
export const yearOf = (c, from, to) => from + (to - from) * arc(frac(c / RUN));

// ---------- the period's events (Britannica, the institutions' own histories; the day where it matters) ----------
// kind: tech (technology and the economy), inst (institutions and rights), ill (disease and the environment), war,
// resist (resistance). tl: on the 9.9 timeline.
export const EVENTS = [
  { y: 1901, kind: 'tech', short: "Marconi", tl: 1, text: "Guglielmo Marconi recibe una señal de radio a través del Atlántico (12 de diciembre)" },
  { y: 1914, kind: 'war', short: "Primera Guerra Mundial", text: "Comienza la Primera Guerra Mundial (hasta 1918)" },
  { y: 1918, kind: 'ill', short: 'influenza', tl: 1, text: "Comienza la pandemia de influenza de 1918–1920" },
  { y: 1919, kind: 'tech', short: "Alcock y Brown", text: "Alcock y Brown vuelan sin escalas a través del Atlántico (14–15 de junio)" },
  { y: 1928, kind: 'ill', short: 'penicillin', tl: 1, text: "Alexander Fleming descubre la penicilina" },
  { y: 1929, kind: 'tech', short: "Depresión", tl: 1, text: "El crac de Wall Street; la Gran Depresión" },
  { y: 1944, kind: 'inst', short: "Bretton Woods", tl: 1, text: "La conferencia de Bretton Woods planea el FMI y el Banco Mundial" },
  { y: 1945, kind: 'inst', short: "Naciones Unidas", tl: 1, text: "Se fundan las Naciones Unidas (24 de octubre)" },
  { y: 1947, kind: 'inst', short: 'GATT', text: "Se firma el Acuerdo General sobre Aranceles Aduaneros y Comercio (GATT)" },
  { y: 1948, kind: 'inst', short: "derechos humanos", tl: 1, text: "La ONU adopta la Declaración Universal de los Derechos Humanos (10 de diciembre); se funda la OMS" },
  { y: 1955, kind: 'ill', short: "vacuna contra la polio", tl: 1, text: "La vacuna contra la polio de Jonas Salk obtiene licencia en Estados Unidos" },
  { y: 1956, kind: 'tech', short: "buque portacontenedores", text: "El Ideal X de Malcom McLean transporta los primeros contenedores, de Newark a Houston" },
  { y: 1957, kind: 'inst', short: "Tratado de Roma", text: "El Tratado de Roma funda la Comunidad Económica Europea" },
  { y: 1958, kind: 'tech', short: 'jets', text: "Los aviones de reacción comerciales inician el servicio regular a través del Atlántico" },
  { y: 1962, kind: 'ill', short: "Primavera silenciosa", tl: 1, text: "Rachel Carson publica Primavera silenciosa" },
  { y: 1966, kind: 'tech', short: "arroz IR8", text: "El Instituto Internacional de Investigación del Arroz lanza el IR8, un arroz de alto rendimiento" },
  { y: 1967, kind: 'inst', short: 'ASEAN', text: "Se funda la ASEAN" },
  { y: 1970, kind: 'resist', short: "Día de la Tierra", tl: 1, text: "El primer Día de la Tierra (22 de abril); Norman Borlaug gana el Premio Nobel de la Paz" },
  { y: 1971, kind: 'resist', short: "Greenpeace", text: "Greenpeace zarpa de Vancouver contra las pruebas nucleares; se funda Médicos Sin Fronteras" },
  { y: 1973, kind: 'resist', short: "Chipko", text: "Comienza el movimiento Chipko en las estribaciones del Himalaya, en la India" },
  { y: 1977, kind: 'resist', short: "Cinturón Verde", text: "Wangari Maathai funda el Movimiento Cinturón Verde en Kenia" },
  { y: 1978, kind: 'tech', short: "Reformas de Deng", tl: 1, text: "Deng Xiaoping inicia la “reforma y apertura” de China" },
  { y: 1979, kind: 'tech', short: "Thatcher", text: "Margaret Thatcher se convierte en primera ministra británica" },
  { y: 1980, kind: 'ill', short: "viruela erradicada", tl: 1, text: "La Asamblea Mundial de la Salud declara erradicada la viruela (8 de mayo)" },
  { y: 1981, kind: 'ill', short: 'AIDS', tl: 1, text: "Se informa de los primeros casos de sida (junio); Ronald Reagan se convierte en presidente de Estados Unidos" },
  { y: 1986, kind: 'ill', short: "Chernóbil", text: "El desastre nuclear de Chernóbil (26 de abril)" },
  { y: 1987, kind: 'inst', short: "Protocolo de Montreal", tl: 1, text: "Se firma el Protocolo de Montreal para proteger la capa de ozono" },
  { y: 1991, kind: 'tech', short: "la Web", tl: 1, text: "La World Wide Web se abre al público; termina la Unión Soviética (diciembre)" },
  { y: 1992, kind: 'ill', short: "Río", text: "La Cumbre de la Tierra en Río de Janeiro" },
  { y: 1993, kind: 'inst', short: "Unión Europea", text: "El Tratado de Maastricht crea la Unión Europea" },
  { y: 1994, kind: 'resist', short: "TLCAN, zapatistas", tl: 1, text: "El TLCAN entra en vigor y los zapatistas se levantan en Chiapas (1 de enero); primeras elecciones multirraciales de Sudáfrica (abril)" },
  { y: 1995, kind: 'inst', short: 'WTO', tl: 1, text: "La Organización Mundial del Comercio reemplaza al GATT (1 de enero)" },
  { y: 1997, kind: 'ill', short: "Kioto", text: "El Protocolo de Kioto sobre gases de efecto invernadero" },
  { y: 1999, kind: 'resist', short: "Seattle", tl: 1, text: "Las protestas paralizan la apertura de la reunión de la OMC en Seattle (30 de noviembre)" },
  { y: 2001, kind: 'tech', short: "China en la OMC", tl: 1, text: "China ingresa a la OMC (11 de diciembre)" },
  { y: 2008, kind: 'tech', short: "crisis de 2008", tl: 1, text: "La crisis financiera global" },
  { y: 2011, kind: 'resist', short: "Occupy", text: "Occupy Wall Street" },
  { y: 2015, kind: 'ill', short: "Acuerdo de París", tl: 1, text: "El Acuerdo de París sobre el cambio climático (diciembre)" },
  { y: 2016, kind: 'resist', short: "Voto del Brexit", text: "Gran Bretaña vota por salir de la Unión Europea (23 de junio)" },
  { y: 2020, kind: 'ill', short: 'COVID-19', tl: 1, text: "La OMS declara pandemia la COVID-19 (11 de marzo)" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- the cover: a world joined up ----------
// world population, billions: Our World in Data (HYDE, Gapminder and the UN's World Population Prospects 2024)
export const POP = [[1900, 1.627], [1910, 1.767], [1920, 1.895], [1927, 2.015], [1930, 2.072], [1940, 2.292], [1950, 2.493], [1960, 3.015], [1970, 3.695],
  [1974, 3.996], [1980, 4.448], [1987, 5.050], [1990, 5.328], [1999, 6.089], [2000, 6.172], [2010, 7.022], [2011, 7.111], [2020, 7.887], [2023, 8.092]];
// the years the world reached each billion (UN; 8 billion on 15 November 2022 by the UN's reckoning)
export const BILLIONS = [[1, 1804], [2, 1927], [3, 1960], [4, 1974], [5, 1987], [6, 1999], [7, 2011], [8, 2022]];
// the links that shrank the Atlantic and then the world, each drawn from the year it opened; pts [lon, lat]
// (Britannica; the Ideal X and the Fairland: Levinson, The Box, 2006; TAT-1: AT&T; CERN for the Web)
export const LINKS = [
  { key: 'radio', y: 1901, name: "radio a través del Atlántico", who: "Marconi: de Poldhu, Cornualles, a St. John’s, Terranova", pts: [[-5.25, 50.0], [-20, 52.5], [-40, 51.5], [-52.7, 47.6]] },
  { key: 'flight', y: 1919, name: "primer vuelo sin escalas", who: "Alcock y Brown: de St. John’s a Clifden, Irlanda", pts: [[-52.7, 47.6], [-35, 52], [-20, 54], [-10.0, 53.5]] },
  { key: 'cable', y: 1956, name: "cable telefónico", who: "TAT-1: de Oban, Escocia, a Clarenville, Terranova", pts: [[-5.5, 56.4], [-25, 56], [-42, 52], [-54, 48.2]] },
  { key: 'box', y: 1966, name: "buques portacontenedores", who: "El Fairland de Sea-Land: de Nueva Jersey a Róterdam", pts: [[-74.1, 40.7], [-50, 42], [-25, 47], [-8, 49], [4.3, 51.9]] },
  { key: 'jet', y: 1958, name: "aviones de reacción comerciales", who: "Boeing 707 y Comet: de Nueva York a París y Londres", pts: [[-73.8, 40.6], [-55, 47], [-30, 51], [-10, 50], [2.5, 49.0]] },
  { key: 'suez', y: 1975, name: "Ruta de contenedores Asia–Europa", who: "De Asia oriental a Róterdam, por el Canal de Suez (reabierto en 1975)", pts: [[121.5, 31.2], [114, 20], [104, 1.3], [80, 6], [52, 12.5], [43.5, 12.5], [38, 20], [32.5, 30], [25, 34], [10, 38], [-6, 36], [-10, 43], [-4, 48], [4.3, 51.9]] },
  { key: 'web', y: 1991, name: "la World Wide Web", who: "desde el CERN, Ginebra; dibujado hasta Bangalore, el centro de software de la India, que creció con ella", pts: [[6.05, 46.23], [30, 40], [60, 33], [77.6, 13]] },
];
export const COVER = { from: 1900, to: NOW };
export const coverYear = c => yearOf(c, COVER.from, COVER.to);

// ---------- 9.1 technology: the shrinking Atlantic; the Green Revolution ----------
// the fastest regular crossings of their day, hours (approximate: Lusitania's Blue Riband run, October 1907, 4 days
// 19 h 52 min; Alcock and Brown, 1919, about 16 h; a Boeing 707, New York–Paris, about 8 h; Concorde, London–New York
// from 1977, about 3½ h). n: crossings a run, the hours' ratio to the liner's, rounded, so the loop closes.
export const CROSS = [
  { key: 'liner', name: "transatlántico", who: "RMS Lusitania", y: 1907, h: 116 },
  { key: 'prop', name: "primer vuelo sin escalas", who: "El Vickers Vimy de Alcock y Brown", y: 1919, h: 16 },
  { key: 'jet', name: "avión de reacción comercial", who: "Boeing 707", y: 1958, h: 8 },
  { key: 'sst', name: "avión comercial supersónico", who: "Concorde", y: 1977, h: 3.5 },
].map(r => ({ ...r, n: Math.round(116 / r.h) }));
export const TECH = { run: RUN, signal: 6 };   // a radio signal crosses six times a run, in an instant each
export const crossU = (c, k) => frac(CROSS[k].n * c / TECH.run);
// world cereal yield, tonnes per hectare: FAO, via Our World in Data
export const YIELD = [[1961, 1.353], [1970, 1.766], [1980, 2.161], [1990, 2.758], [2000, 3.059], [2010, 3.561], [2020, 4.114], [2023, 4.228]];
export const yieldYear = c => yearOf(c, 1961, 2023);
export const GREEN = { borlaug: 1970, ir8: 1966 };
// share of the world's people using the internet, %: ITU, via the World Bank (IT.NET.USER.ZS)
export const INTERNET = [[2005, 15.6], [2010, 28.4], [2015, 39.9], [2020, 60.1], [2024, 71.2]];
// adults who can read and write, %: van Zanden et al. (2014) for 1900, an estimate; UNESCO after (via Our World in Data)
export const LITERACY = [[1900, 21], [1980, 67.8], [2000, 81.1], [2023, 87.6]];

// ---------- 9.2 disease: life expectancy and child mortality ----------
// world life expectancy at birth, years: Our World in Data (Riley 2005 before 1950; UN WPP 2024 after). Before 1950 there
// are only the estimates for 1900 and 1913; 1960's dip is the famine of China's Great Leap Forward; 2021's, COVID-19.
export const LIFE = [[1900, 32.0], [1913, 34.1], [1950, 46.4], [1955, 50.2], [1958, 51.6], [1960, 47.8], [1962, 53.2], [1970, 56.3], [1980, 60.5], [1990, 64.0],
  [2000, 66.4], [2010, 70.1], [2019, 72.6], [2021, 70.9], [2023, 73.2]];
// share of children who die before age five, %: Gapminder and the UN IGME, via Our World in Data. 1918 is the influenza year.
export const CHILD = [[1900, 40.9], [1910, 36.4], [1917, 35.3], [1918, 37.6], [1919, 35.7], [1920, 34.4], [1930, 31.6], [1940, 27.9], [1950, 24.7], [1960, 20.2],
  [1970, 14.2], [1980, 11.9], [1990, 9.35], [2000, 7.67], [2010, 5.06], [2020, 3.92], [2024, 3.74]];
export const healthYear = c => yearOf(c, 1900, NOW);
// pins on the life-expectancy curve: [year, short name, red (a threat) or blue (a cure)]
export const HEALTH = [
  { y: 1918, name: "influenza de 1918", pal: 'red', what: "unos 50 millones de muertos (las estimaciones van de 17 a 100 millones)" },
  { y: 1928, name: "penicilina", pal: 'blue', what: "descubierta por Fleming; producida en masa desde la década de 1940" },
  { y: 1955, name: "vacuna contra la polio", pal: 'blue', what: "La vacuna de Salk obtiene licencia; le siguió la vacuna oral de Sabin" },
  { y: 1980, name: "viruela erradicada", pal: 'blue', what: "el último caso natural fue en Somalia en 1977" },
  { y: 1981, name: "VIH/sida", pal: 'red', what: "unos 42 millones de muertos hasta 2023 (ONUSIDA)" },
  { y: 2014, name: "Ébola", pal: 'red', what: "África Occidental, 2014–2016: unos 11,300 muertos (OMS)" },
  { y: 2020, name: "COVID-19", pal: 'red', what: "más de 7 millones de muertes notificadas hasta 2024 (OMS); las muertes en exceso fueron mucho más altas" },
];
export const HIV = { dead: 42.3, living: 39.9, year: 2023 };   // millions: UNAIDS fact sheet 2024
export const FLU = { dead: 50, lo: 17, hi: 100 };              // millions, estimates
// the diseases of poverty, deaths in 2023: WHO World Malaria Report 2024; WHO Global Tuberculosis Report 2024
export const POOR = { malaria: 597000, tb: 1.25, year: 2023 };   // tb in millions
export const SMALLPOX = { deaths20c: 300, last: 1977, declared: 1980 };   // millions killed in the 20th century, an estimate

// ---------- 9.3 the environment: carbon dioxide ----------
// CO₂ from fossil fuels and industry, billion tonnes a year: Global Carbon Budget, via Our World in Data
export const CO2 = [[1900, 1.96], [1910, 3.05], [1913, 3.52], [1920, 3.55], [1930, 3.96], [1940, 4.88], [1950, 5.93], [1960, 9.39], [1970, 14.90], [1980, 19.41],
  [1990, 22.73], [2000, 25.51], [2010, 33.32], [2019, 37.09], [2020, 35.16], [2024, 38.60]];
// CO₂ in the atmosphere, parts per million: ice cores, then Mauna Loa and the global mean (NOAA, via Our World in Data).
// Before industry it was about 280.
export const PPM = [[1900, 294.2], [1950, 312.8], [1960, 313.1], [1970, 324.6], [1980, 338.9], [1990, 354.1], [2000, 369.0], [2010, 388.8], [2020, 412.4], [2024, 422.8]];
export const PREIND = 280;
export const WARM = { y: 2024, c: 1.55 };   // °C above 1850–1900: WMO, 2024 the warmest year on record
export const envYear = c => yearOf(c, 1900, NOW);
export const ENV = { puffs: 6 };            // smoke puffs in flight at once

// ---------- 9.4 economics: trade as a share of world output ----------
// exports plus imports as % of world GDP. 1870–1945: Klasing and Milionis (2014); 1950–1960: Penn World Table; 1970 on:
// World Bank (NE.TRD.GNFS.ZS). All via Our World in Data; the series are joined, so read the long run, not the decimals.
export const TRADE = [[1870, 17.6], [1900, 24.4], [1913, 29.0], [1920, 21.7], [1929, 18.8], [1938, 13.0], [1945, 10.1], [1950, 19.9], [1960, 22.4],
  [1970, 25.8], [1980, 38.6], [1990, 38.1], [2000, 50.1], [2008, 60.3], [2009, 51.9], [2015, 55.6], [2020, 51.9], [2022, 62.1], [2024, 56.7]];
export const tradeYear = c => yearOf(c, 1870, NOW);
// governments that turned to the market: [country (Natural Earth), year, who]
export const LIBERAL = [
  { country: "Chile", at: [-75, -38], y: 1975, who: "los “Chicago Boys” de Pinochet" },
  { country: 'China', at: [104, 34], y: 1978, who: "Deng Xiaoping" },
  { country: 'United Kingdom', at: [-2, 53.5], y: 1979, who: "Margaret Thatcher" },
  { country: 'USA', at: [-100, 40], y: 1981, who: "Ronald Reagan" },
  { country: 'Mexico', at: [-104, 24], y: 1986, who: "ingresa al GATT; TLCAN desde 1994" },
  { country: "India", at: [79, 21], y: 1991, who: "El presupuesto de Manmohan Singh" },
  { country: 'Russia', at: [96, 61], y: 1992, who: "“terapia de choque”" },
];
// manufacturing for export moves to Asia (blue): the decade each took off, approximately (South Korea and Taiwan under
// export-led plans in the 1960s; Vietnam from Đổi Mới, 1986)
export const MAKERS = [
  { country: "Corea del Sur", y: 1965 }, { country: "Taiwán", y: 1965 }, { country: "Malasia", y: 1975 }, { country: "Tailandia", y: 1980 },
  { country: "Vietnam", y: 1986 }, { country: "Bangladesh", y: 1985 }, { country: "Indonesia", y: 1980 },
];
export const econYear = c => yearOf(c, 1950, NOW);

// ---------- 9.5 rights: universal suffrage for men and women ----------
// the first year a country had universal suffrage for both men and women: the Lexical Index of Electoral Democracy
// (Skaaning, Gerring and Bartusevičius), via Our World in Data. Strict: the United States counts from the Voting Rights Act
// (1965), South Africa from 1994. Saudi Arabia, Qatar and the UAE never had it by 2024 and stay blank. Greenland and New
// Caledonia take Denmark's and France's dates.
export const SUFFRAGE = { "Canada": 1920, "Norway": 1913, "Russia": 1917, "USA": 1965, "Finland": 1906, "Sweden": 1919, "Iceland": 1915, "Estonia": 1917, "United Kingdom": 1928, "Denmark": 1915, "Latvia": 1918, "Lithuania": 1918, "Belarus": 1917, "Kazakhstan": 1917, "Ireland": 1918, "Netherlands": 1922, "Germany": 1919, "Poland": 1919, "China": 1947, "Belgium": 1949, "Ukraine": 1922, "Mongolia": 1924, "France": 1944, "Austria": 1918, "Slovakia": 1920, "Switzerland": 1971, "Italy": 1946, "Hungary": 1919, "Romania": 1946, "Croatia": 1945, "Bosnia and Herz.": 1945, "Serbia": 1945, "Uzbekistan": 1922, "Japan": 1952, "Spain": 1931, "Montenegro": 1945, "Bulgaria": 1945, "Georgia": 1917, "Kyrgyzstan": 1917, "Portugal": 1975, "Albania": 1946, "Greece": 1956, "Turkey": 1930, "Armenia": 1922, "Azerbaijan": 1917, "Turkmenistan": 1917, "North Korea": 1948, "Iran": 1963, "Tajikistan": 1917, "Algeria": 1962, "Tunisia": 1959, "Syria": 1953, "Iraq": 1958, "Afghanistan": 1964, "Pakistan": 1956, "South Korea": 1948, "Morocco": 1962, "India": 1950, "Mexico": 1953, "Libya": 1964, "Jordan": 1974, "Egypt": 1956, "Nepal": 1958, "Myanmar": 1948, "W. Sahara": 2008, "Mauritania": 1957, "Bangladesh": 1971, "Mali": 1960, "Taiwan": 1947, "Cuba": 1935, "Niger": 1957, "Chad": 1957, "Sudan": 1964, "Oman": 2003, "Vietnam": 1976, "Thailand": 1932, "Laos": 1956, "Guatemala": 1966, "Yemen": 1990, "Honduras": 1954, "Senegal": 1946, "Eritrea": 1952, "Philippines": 1973, "El Salvador": 1950, "Nicaragua": 1957, "Gambia": 1960, "Burkina Faso": 1957, "Nigeria": 1977, "Ethiopia": 1955, "Cambodia": 1956, "Venezuela": 1946, "Guinea": 1957, "Benin": 1956, "Djibouti": 1957, "Costa Rica": 1949, "Panama": 1946, "Colombia": 1957, "Sierra Leone": 1958, "Côte d'Ivoire": 1957, "Ghana": 1951, "Togo": 1957, "Cameroon": 1960, "Central African Rep.": 1957, "S. Sudan": 2012, "Somaliland": 2003, "Sri Lanka": 1932, "Guyana": 1952, "Liberia": 1947, "Suriname": 1949, "Kenya": 1963, "Somalia": 1958, "Indonesia": 1953, "Malaysia": 1955, "Brazil": 1985, "Congo": 1957, "Dem. Rep. Congo": 1967, "Uganda": 1962, "Ecuador": 1978, "Gabon": 1957, "Peru": 1979, "Burundi": 1961, "Tanzania": 1963, "Papua New Guinea": 1964, "Angola": 1975, "Solomon Is.": 1964, "Zambia": 1964, "Bolivia": 1952, "Mozambique": 1975, "Australia": 1901, "Malawi": 1964, "Madagascar": 1957, "Namibia": 1990, "Zimbabwe": 1979, "Paraguay": 1961, "Botswana": 1961, "Chile": 1970, "Argentina": 1947, "South Africa": 1994, "eSwatini": 1964, "Lesotho": 1965, "Uruguay": 1932, "New Zealand": 1893, "Greenland": 1915, "New Caledonia": 1944 };
export const NEVER = ["Arabia Saudita", 'Qatar', "Emiratos Árabes Unidos"];
export const sufLands = Object.keys(SUFFRAGE).length + NEVER.length;   // the countries and territories on the map
export const sufYear = c => yearOf(c, 1890, NOW);
export const sufCount = y => Object.values(SUFFRAGE).filter(v => v <= y).length;
// the reformers the page names (Britannica)
export const RIGHTS = { udhr: 1948, cedaw: 1979, apartheid: 1994, mandela: 1994, gutierrez: 1971, beauvoir: 1949, friedan: 1963, beijing: 1995, vra: 1965 };

// ---------- 9.6 culture: the World Cup goes round the world; where popular culture comes from ----------
// FIFA World Cup hosts (FIFA). 2002: Korea and Japan together; 2026: Canada, Mexico and the United States.
export const CUPS = [[1930, ["Uruguay"]], [1934, ["Italia"]], [1938, ["Francia"]], [1950, ["Brasil"]], [1954, ["Suiza"]], [1958, ["Suecia"]], [1962, ["Chile"]],
  [1966, ['United Kingdom']], [1970, ['Mexico']], [1974, ["Alemania"]], [1978, ["Argentina"]], [1982, ["España"]], [1986, ['Mexico']], [1990, ["Italia"]],
  [1994, ['USA']], [1998, ["Francia"]], [2002, ["Corea del Sur", 'Japan']], [2006, ["Alemania"]], [2010, ['South Africa']], [2014, ["Brasil"]], [2018, ['Russia']],
  [2022, ['Qatar']]];
export const CUP_HOST = { 1966: "Inglaterra", 1974: "Alemania Occidental", 2002: "Corea del Sur y Japón" };   // the host as it was called
export const cupYear = c => yearOf(c, 1926, NOW);
export const cupNow = y => { let k = null; for (const r of CUPS) if (r[0] <= y + 1e-6) k = r; return k; };
// where styles came from, with the year each went round the world (pal blue: they broadcast)
export const SOURCES = [
  { key: 'hollywood', name: "Hollywood", what: "Cine estadounidense: en la década de 1920 llenaba las pantallas del mundo", lon: -118.3, lat: 34.1, y: 1920 },
  { key: 'reggae', name: 'reggae', what: "Bob Marley and the Wailers, Kingston", lon: -76.8, lat: 18.0, y: 1973 },
  { key: 'bollywood', name: "Bollywood", what: "Cine en hindi de Bombay; la India produce más largometrajes que cualquier otro país", lon: 72.9, lat: 19.1, y: 1950 },
  { key: 'anime', name: 'anime', what: "Animación japonesa: Astro Boy en la televisión japonesa y estadounidense, 1963", lon: 139.7, lat: 35.7, y: 1963 },
  { key: 'kpop', name: "K-pop", what: "“Gangnam Style”, el primer video de YouTube visto mil millones de veces (2012)", lon: 127.0, lat: 37.6, y: 2012 },
  { key: 'telenovela', name: "telenovelas", what: "La brasileña Escrava Isaura (1976) se transmitió en decenas de países", lon: -43.2, lat: -22.9, y: 1976 },
];
export const GANGNAM = 2012;

// ---------- 9.7 resistance: movements against the costs of global integration ----------
// [lon, lat]; y: the year it began or happened (Britannica; the movements' own histories)
export const PROTESTS = [
  { key: 'greenpeace', name: "Greenpeace", y: 1971, lon: -123.1, lat: 49.3, what: "Vancouver: activistas navegan contra las pruebas nucleares de Estados Unidos en Alaska" },
  { key: 'chipko', name: "Chipko", y: 1973, lon: 79.3, lat: 30.3, what: "aldeanos, muchos de ellos mujeres, abrazan árboles para detener la tala comercial" },
  { key: 'greenbelt', name: "Cinturón Verde", y: 1977, lon: 36.8, lat: -1.3, what: "Las mujeres de Wangari Maathai plantan árboles contra la deforestación; se plantaron decenas de millones" },
  { key: 'zapatista', name: "Zapatistas", y: 1994, lon: -92.6, lat: 16.7, what: "Chiapas: el levantamiento el día en que entró en vigor el TLCAN" },
  { key: 'seattle', name: "Seattle", y: 1999, lon: -122.3, lat: 47.6, what: "decenas de miles protestan contra la OMC (estimaciones cercanas a 40,000)" },
  { key: 'occupy', name: "Occupy", y: 2011, lon: -74.0, lat: 40.7, what: "Nueva York: “Somos el 99%”, contra la desigualdad" },
];
export const SEATTLE = { y: 1999, crowd: 40000 };
export const resYear = c => yearOf(c, 1965, NOW);

// ---------- 9.8 institutions: the United Nations grows ----------
// members by year: the UN, "Growth in United Nations membership"
export const UNGROW = [[1945, 51], [1946, 55], [1947, 57], [1948, 58], [1949, 59], [1950, 60], [1955, 76], [1956, 80], [1957, 82], [1958, 82], [1960, 99], [1961, 104],
  [1962, 110], [1963, 113], [1964, 115], [1965, 117], [1966, 122], [1967, 123], [1968, 126], [1970, 127], [1971, 132], [1973, 135], [1974, 138], [1975, 144],
  [1976, 147], [1977, 149], [1978, 151], [1979, 152], [1980, 154], [1981, 157], [1983, 158], [1984, 159], [1990, 159], [1991, 166], [1992, 179], [1993, 184],
  [1994, 185], [1999, 188], [2000, 189], [2002, 191], [2006, 192], [2011, 193]];
// members as of the year (a step: the last count reached)
export const unAt = y => { let n = 0; for (const [a, k] of UNGROW) if (a <= y + 1e-6) n = k; return n; };
// each of today's states (Natural Earth names on the map) by the date the UN gives for its membership. Czechoslovakia and
// Yugoslavia were founding members; their successors carry the later dates. Russia holds the Soviet seat (1945); the two
// Germanys joined in 1973. Taiwan and Western Sahara are not members; Greenland is Denmark's, New Caledonia France's.
export const UNJOIN = { "Canada": 1945, "Norway": 1945, "Russia": 1945, "USA": 1945, "Finland": 1955, "Sweden": 1946, "Iceland": 1946, "Estonia": 1991, "United Kingdom": 1945, "Denmark": 1945, "Latvia": 1991, "Lithuania": 1991, "Belarus": 1945, "Kazakhstan": 1992, "Ireland": 1955, "Netherlands": 1945, "Germany": 1973, "Poland": 1945, "China": 1945, "Belgium": 1945, "Ukraine": 1945, "Mongolia": 1961, "France": 1945, "Austria": 1955, "Slovakia": 1993, "Switzerland": 2002, "Italy": 1955, "Hungary": 1955, "Romania": 1955, "Croatia": 1992, "Bosnia and Herz.": 1992, "Serbia": 2000, "Uzbekistan": 1992, "Japan": 1956, "Spain": 1955, "Montenegro": 2006, "Bulgaria": 1955, "Georgia": 1992, "Kyrgyzstan": 1992, "Portugal": 1955, "Albania": 1955, "Greece": 1945, "Turkey": 1945, "Armenia": 1992, "Azerbaijan": 1992, "Turkmenistan": 1992, "North Korea": 1991, "Iran": 1945, "Tajikistan": 1992, "Algeria": 1962, "Tunisia": 1956, "Syria": 1945, "Iraq": 1945, "Afghanistan": 1946, "Pakistan": 1947, "South Korea": 1991, "Morocco": 1956, "India": 1945, "Mexico": 1945, "Libya": 1955, "Jordan": 1955, "Egypt": 1945, "Saudi Arabia": 1945, "Nepal": 1955, "Myanmar": 1948, "Mauritania": 1961, "Qatar": 1971, "Bangladesh": 1974, "Mali": 1960, "United Arab Emirates": 1971, "Cuba": 1945, "Niger": 1960, "Chad": 1960, "Sudan": 1956, "Oman": 1971, "Vietnam": 1977, "Thailand": 1946, "Laos": 1955, "Guatemala": 1945, "Yemen": 1947, "Honduras": 1945, "Senegal": 1960, "Eritrea": 1993, "Philippines": 1945, "El Salvador": 1945, "Nicaragua": 1945, "Gambia": 1965, "Burkina Faso": 1960, "Nigeria": 1960, "Ethiopia": 1945, "Cambodia": 1955, "Venezuela": 1945, "Guinea": 1958, "Benin": 1960, "Djibouti": 1977, "Costa Rica": 1945, "Panama": 1945, "Colombia": 1945, "Sierra Leone": 1961, "Côte d'Ivoire": 1960, "Ghana": 1957, "Togo": 1960, "Cameroon": 1960, "Central African Rep.": 1960, "S. Sudan": 2011, "Somaliland": 1960, "Sri Lanka": 1955, "Guyana": 1966, "Liberia": 1945, "Suriname": 1975, "Kenya": 1963, "Somalia": 1960, "Indonesia": 1950, "Malaysia": 1957, "Brazil": 1945, "Congo": 1960, "Dem. Rep. Congo": 1960, "Uganda": 1962, "Ecuador": 1945, "Gabon": 1960, "Peru": 1945, "Burundi": 1962, "Tanzania": 1961, "Papua New Guinea": 1975, "Angola": 1976, "Solomon Is.": 1978, "Zambia": 1964, "Bolivia": 1945, "Mozambique": 1975, "Australia": 1945, "Malawi": 1964, "Madagascar": 1960, "Namibia": 1990, "Zimbabwe": 1980, "Paraguay": 1945, "Botswana": 1966, "Chile": 1945, "Argentina": 1945, "South Africa": 1945, "eSwatini": 1968, "Lesotho": 1966, "Uruguay": 1945, "New Zealand": 1945, "Greenland": 1945, "New Caledonia": 1945 };
export const unYear = c => yearOf(c, 1940, 2015);
// the institutions the page names: [founded, name, kind] (the organizations' own histories)
export const ORGS = [
  { y: 1863, name: "Cruz Roja", kind: 'aid' }, { y: 1944, name: "FMI y Banco Mundial", kind: 'econ' }, { y: 1945, name: "Naciones Unidas", kind: 'un' },
  { y: 1946, name: "UNICEF", kind: 'aid' }, { y: 1947, name: "GATT", kind: 'econ' }, { y: 1948, name: "OMS", kind: 'aid' }, { y: 1949, name: "OTAN", kind: 'region' },
  { y: 1957, name: "CEE", kind: 'region' }, { y: 1961, name: "Amnistía Internacional", kind: 'aid' }, { y: 1963, name: "OUA", kind: 'region' }, { y: 1967, name: "ASEAN", kind: 'region' },
  { y: 1971, name: "Médicos Sin Fronteras", kind: 'aid' }, { y: 1991, name: "Mercosur", kind: 'region' }, { y: 1993, name: "Unión Europea", kind: 'region' },
  { y: 1994, name: "TLCAN", kind: 'region' }, { y: 1995, name: "OMC", kind: 'econ' }, { y: 2002, name: "Unión Africana", kind: 'region' },
];
// multinational corporations the CED names, by founding (company histories)
export const MNC = [{ name: "Royal Dutch Shell", y: 1907, home: "Países Bajos y Gran Bretaña" }, { name: "Coca-Cola", y: 1892, home: "Estados Unidos" }, { name: "Sony", y: 1946, home: 'Japan' }];

// ---------- 9.9 the period on one strip ----------
export const TIME = { from: 1895, to: 2030 };
export const timeYear = c => yearOf(c, TIME.from, NOW + 1);
export const SPANS = [
  { a: 1914, b: 1918, name: "Primera Guerra Mundial", kind: 'war' }, { a: 1929, b: 1939, name: "la Depresión", kind: 'tech' }, { a: 1939, b: 1945, name: "Segunda Guerra Mundial", kind: 'war' },
  { a: 1947, b: 1991, name: "la Guerra Fría", kind: 'war' }, { a: 1945, b: 1975, name: "el apogeo de la descolonización", kind: 'inst' },
];
