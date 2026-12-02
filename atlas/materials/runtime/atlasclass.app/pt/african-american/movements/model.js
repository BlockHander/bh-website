// Movements and Debates, 1940s–2000s (AP African American Studies, Unit 4): every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run
// (30 s). Sources are noted line by line; numbers marked "CED" are the course framework's own (AP African American
// Studies CED, effective Fall 2024, Unit 4), checked 2026-11-13.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;
export const PERIOD = { from: 1940, to: 2000 };

// ---------- 4.1–4.2 the diaspora and decolonization (Britannica, country by country; CED EK 4.2.C.2: "In 1960, also
// known as the 'Year of Africa,' 17 African nations declared their independence") ----------
export const WORLD = { from: 1930, to: 1990 };
export const worldYear = c => WORLD.from + (WORLD.to - WORLD.from) * arc(frac(c / RUN), 0.04, 0.82, 0.92);
// independence from European rule (names as the map's data spells them). Somaliland joined Somalia in 1960.
export const INDEPENDENCE = {
  Libya: 1951, Sudan: 1956, Morocco: 1956, Tunisia: 1956, Ghana: 1957, Guinea: 1958,
  Cameroon: 1960, Togo: 1960, Madagascar: 1960, 'Dem. Rep. Congo': 1960, Somalia: 1960, Benin: 1960, Niger: 1960,
  'Burkina Faso': 1960, "Côte d'Ivoire": 1960, Chad: 1960, 'Central African Rep.': 1960, Congo: 1960, Gabon: 1960,
  Senegal: 1960, Mali: 1960, Nigeria: 1960, Mauritania: 1960,
  'Sierra Leone': 1961, Tanzania: 1961, Algeria: 1962, Uganda: 1962, Rwanda: 1962, Burundi: 1962, Jamaica: 1962,
  Kenya: 1963, Malawi: 1964, Zambia: 1964, Gambia: 1965, Botswana: 1966, Guyana: 1966, 'Eq. Guinea': 1968,
  Bahamas: 1973, 'Guinea-Bissau': 1974, Angola: 1975, Mozambique: 1975, Suriname: 1975, Djibouti: 1977,
  Zimbabwe: 1980, Namibia: 1990,
};
export const YEAR_OF_AFRICA = 1960;
export const yearOfAfrica = () => Object.entries(INDEPENDENCE).filter(([k, y]) => y === YEAR_OF_AFRICA).map(([k]) => k);
export const independentBy = y => Object.values(INDEPENDENCE).filter(v => v <= y).length;
// Black states independent long before: Haiti (1804), Liberia (1847), Ethiopia (never colonized; occupied by Italy 1936–1941)
export const OLD_STATES = { Haiti: 1804, Liberia: 1847, Ethiopia: "nunca colonizada" };
// the hubs and the links between them. y: the year a link is drawn (Hughes in Havana, 1930; Paris, the Négritude
// journal L’Étudiant noir, 1935; Ghana's independence, 1957; Joe Louis's delegation to Havana, 1960; the Accra petition, 1963)
// King to Nixon in Accra (“where we are seeking the same kind of freedom…”), source: https://kinginstitute.stanford.edu/ghana-trip
export const HUBS = [
  { key: 'harlem', name: "Harlem", note: "o movimento do Novo Negro", lon: -73.94, lat: 40.81 },
  { key: 'paris', name: "Paris", note: "Négritude", lon: 2.35, lat: 48.86 },
  { key: 'havana', name: "Havana", note: "Negrismo", lon: -82.37, lat: 23.11 },
  { key: 'martinique', name: "Martinica", note: "Aimé Césaire", lon: -61.0, lat: 14.6 },
  { key: 'dakar', name: "Dacar", note: "Léopold Senghor", lon: -17.45, lat: 14.7 },
  { key: 'accra', name: "Acra", note: "Gana, independente em 1957", lon: -0.19, lat: 5.6 },
];
export const LINKS = [
  { a: 'harlem', b: 'havana', y: 1930, what: "Langston Hughes visita Havana e conhece Nicolás Guillén" },
  { a: 'harlem', b: 'paris', y: 1935, what: "Paris: Césaire, Senghor e Damas lançam L’Étudiant noir; escritores do Novo Negro na cidade" },
  { a: 'paris', b: 'martinique', y: 1939, what: "Diário de um retorno ao país natal, de Césaire" },
  { a: 'paris', b: 'dakar', y: 1948, what: "a antologia de Senghor da nova poesia negra e malgaxe em francês" },
  { a: 'harlem', b: 'accra', y: 1957, what: "A independência de Gana: King, Du Bois, Murray, Angelou e outros visitam o país" },
];
export const linkNow = y => { let l = null; for (const v of LINKS) if (v.y <= y) l = v; return l; };
export const DISCOURSE = 1955;           // Césaire, Discourse on Colonialism (CED source)
export const GHANA = 1957;

// ---------- 4.3 the Double V campaign and the G.I. Bill ----------
export const WAR = {
  served: "mais de 2 milhões",          // CED EK 4.3.A.1: over two million registered for the draft or enlisted
  veterans: 1.2,                 // millions of Black veterans (CED EK 4.3.C.1)
  letter: 1942,                  // James G. Thompson's letter, Pittsburgh Courier, 31 January 1942 (CED)
  giBill: 1944, bn6888: 855,     // the 6888th Central Postal Directory Battalion: 855 women (US Army; CED: "over 800")
};
// VA-guaranteed home, business and farm loans in 13 Mississippi cities in 1947: 3,229, of which 2 went to Black
// veterans. An Ebony magazine survey (1947), cited in Ira Katznelson, When Affirmative Action Was White (2005), p. 140.
// source: https://news.vanderbilt.edu/2012/12/20/democracys-proving-ground/ (Ebony, 1947: 2 of 3,229 loans in 13 Mississippi cities)
export const LOANS = { total: 3229, black: 2, year: 1947, cities: 13 };
export const LOAN_COLS = 57;                                   // the wall: 57 × 57 = 3,249 places, 3,229 filled
export const loansShown = c => Math.round(LOANS.total * arc(frac(c / RUN), 0.04, 0.7, 0.92));
export const PLANE = 10;                                       // s per lap of the Tuskegee trainer: three a run

// ---------- 4.4 segregation and Brown v. Board of Education (Britannica; National Archives; NPS Little Rock) ----------
export const BROWN = { from: 1890, to: 1970 };
export const brownYear = c => BROWN.from + (BROWN.to - BROWN.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const LAW = [
  { y: 1896, short: "Plessy v. Ferguson", side: 'seg', text: "a Suprema Corte mantém o “separados mas iguais”" },
  { y: 1909, short: "fundação da NAACP", side: 'cr', text: "a NAACP é fundada; seus advogados vão atacar a segregação nos tribunais" },
  { y: 1938, short: "Gaines", side: 'cr', text: "Missouri ex rel. Gaines: um estado deve admitir um estudante negro em sua faculdade de direito ou criar uma igual" },
  { y: 1947, short: "teste das bonecas", side: 'cr', text: "Gordon Parks fotografa o teste das bonecas dos Clark no Harlem" },
  { y: 1950, short: "Sweatt v. Painter", side: 'cr', text: "uma faculdade de direito separada para estudantes negros no Texas é considerada desigual" },
  { y: 1954, short: "Brown v. Board", side: 'cr', text: "Brown v. Board of Education: a segregação escolar viola a Décima Quarta Emenda" },
  { y: 1956, short: "Manifesto Sulista", side: 'seg', text: "o Manifesto Sulista: 101 membros do Congresso prometem resistir a Brown" },
  { y: 1957, short: 'Little Rock Nine', side: 'cr', text: "os Nove de Little Rock entram na Central High sob proteção de tropas federais" },
  { y: 1959, short: "escolas fechadas", side: 'seg', text: "o condado de Prince Edward, na Virgínia, fecha suas escolas públicas em vez de integrá-las (até 1964)" },
  { y: 1960, short: "Ruby Bridges", side: 'cr', text: "Ruby Bridges integra a escola William Frantz, em Nova Orleans" },
  { y: 1964, short: "Lei dos Direitos Civis", side: 'cr', text: "a Lei dos Direitos Civis proíbe a segregação em locais públicos" },
];
export const lawAt = y => { let e = null; for (const v of LAW) if (v.y <= y + 1e-6) e = v; return e; };
export const PLESSY = 1896, BROWN_Y = 1954, LITTLE_ROCK = 9;

// ---------- 4.5 redlining (HOLC maps, 1935–1940; "Mapping Inequality", University of Richmond) ----------
export const GRADES = [
  { g: 'A', name: "Melhor", pal: 'blue', h: 0.9 },
  { g: 'B', name: "Ainda desejável", pal: 'blue', h: 0.55 },
  { g: 'C', name: "Em declínio definitivo", pal: 'dark', h: 0.3 },
  { g: 'D', name: "Perigoso", pal: 'red', h: 0.08 },
];
export const HOLC = { maps: '1935–1940', philadelphia: 1937, fhaManual: 1938, fairHousing: 1968, raisin: 1959 };
// a schematic city, 8 × 8 blocks: the core by the river and rail graded D, the rings out to A on the edge
export const CITY = 8;
export const gradeOf = (i, j) => { const d = Math.hypot(i - 1.5, j - 3.5); return d < 2.3 ? 3 : d < 4.1 ? 2 : d < 5.6 ? 1 : 0; };
export const cityU = c => frac(c / RUN);
export const equity = (g, u) => 1 + [0.9, 0.55, 0.15, 0][g] * smooth(0.3, 0.85, u) * (1 - smooth(0.92, 1, u));   // values grow where loans flow

// ---------- 4.6 the major civil rights organizations (CED source notes; King Center, SNCC Digital Gateway) ----------
export const ORGS = { from: 1940, to: 1970 };
export const orgYear = c => ORGS.from + (ORGS.to - ORGS.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const BIG4 = [
  { key: 'naacp', name: "NAACP", y: 1909, how: "processos judiciais e lobby (Brown, 1954); seções locais" },
  { key: 'core', name: "CORE", y: 1942, how: "ação direta não violenta; as Viagens da Liberdade (Freedom Rides) (1961)" },
  { key: 'sclc', name: "SCLC", y: 1957, how: "igrejas negras; King; Birmingham (1963), Selma (1965)" },
  { key: 'sncc', name: "SNCC", y: 1960, how: "estudantes; sit-ins, registro de eleitores, Verão da Liberdade (1964)" },
];
export const CR_EVENTS = [
  { y: 1955, short: "boicote de Montgomery" }, { y: 1960, short: 'sit-ins' }, { y: 1961, short: "Freedom Rides (Viagens da Liberdade)" },
  { y: 1963, short: "Birmingham; Marcha sobre Washington" }, { y: 1964, short: "Verão da Liberdade; Lei dos Direitos Civis" }, { y: 1965, short: "Selma; Lei dos Direitos de Voto" },
];
export const MARCH = { y: 1963, crowd: 250000 };   // CED: over 250,000 participants
export const FREEDOM_SCHOOLS = 41;                 // CED EK 4.6.B.3
// Black voter registration, % of voting-age Black residents, before (March 1965) and after (1967) the Voting Rights Act.
// US Commission on Civil Rights, Political Participation (1968), as tabled by the Department of Justice ("Introduction
// to Federal Voting Rights Laws: The Effect of the Voting Rights Act", justice.gov).
// source: US Commission on Civil Rights, Political Participation (1968), Appendix VII (checked against the scan): https://www.crmvet.org/docs/ccr_voting_south_6805.pdf
export const REG = [
  { st: 'Ala.', name: "Alabama", before: 19.3, after: 51.6 },
  { st: 'Ga.', name: "Geórgia", before: 27.4, after: 52.6 },
  { st: 'La.', name: "Louisiana", before: 31.6, after: 58.9 },
  { st: 'Miss.', name: "Mississippi", before: 6.7, after: 59.8 },
  { st: 'N.C.', name: "Carolina do Norte", before: 46.8, after: 51.3 },
  { st: 'S.C.', name: "Carolina do Sul", before: 37.3, after: 51.2 },
  { st: 'Va.', name: "Virgínia", before: 38.3, after: 55.6 },
];
export const VRA = 1965;

// ---------- 4.7 Black women's leadership and grassroots organizing ----------
export const WOMEN = { snccFounded: 1960, heightYears: 40, boycott: 1964, boycotters: 464000, cambridge: 1963 };   // CED EK 4.7.A–B
export const BOYCOTT_PER = 1000;                    // one figure per 1,000 students
export const boycottShown = c => Math.round(WOMEN.boycotters / BOYCOTT_PER * arc(frac(c / RUN), 0.05, 0.6, 0.92));
export const NET = { n: 8, pulse: 5 };              // eight organizers; a message every 5 s (six a run)

// ---------- 4.8 the arts, music and the politics of freedom (CED 4.8) ----------
export const SONGS = { littleRock: 1957, guillen: 1958, mingus: 1960, overcome: 1966, call: 3 };   // call and response: a phrase every 3 s (ten a run)
export const callU = c => frac(c / SONGS.call);
export const MARCHERS = 14, LAP = 15;                // marchers on a loop: two laps a run

// ---------- 4.9–4.12 Black Power (CED 4.9–4.12) ----------
export const POWER = { noi: 1930, elijah: 1934, ballot: 1964, malcolmDies: 1965, panthers: 1966, kwanzaa: 1966, bam: [1965, 1975], catlett: 1969, afrocentricity: '1970s' };
export const ROWS = [
  { key: 'goal', name: 'goal', cr: "integração e direitos iguais", bp: "autodeterminação e instituições dirigidas por negros" },
  { key: 'method', name: 'method', cr: "ação direta não violenta", bp: "autodefesa onde a lei não protege" },
  { key: 'programs', name: 'programs', cr: "registro de eleitores, processos judiciais, leis federais", bp: "programas de sobrevivência: cafés da manhã gratuitos, clínicas, assistência jurídica" },
  { key: 'culture', name: 'culture', cr: "canções da liberdade da igreja negra", bp: "Black is Beautiful; o movimento da Arte Negra" },
];
export const rowU = (c, i) => { const u = frac(c / RUN); return smooth(0.03 + 0.14 * i, 0.12 + 0.14 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const rowNow = c => { const u = frac(c / RUN); let k = 0; ROWS.forEach((r, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return ROWS[k]; };

// ---------- 4.13–4.14 Black feminism and interlocking systems (CED 4.13–4.14) ----------
export const AXES = [{ key: 'race', name: 'race' }, { key: 'gender', name: 'gender' }, { key: 'class', name: 'class' }];
export const TERMS = [
  { y: 1977, what: "a Declaração do Coletivo do Rio Combahee" }, { y: 1983, what: "Alice Walker: “womanist”" },
  { y: 1989, what: "Kimberlé Crenshaw: “interseccionalidade”" }, { y: 1990, what: "Patricia Hill Collins: “sistemas de opressão entrelaçados”" },
];
export const COMBAHEE = { raid: 1863, freed: 700 };   // Tubman's Combahee River raid freed over 700 (CED EK 4.13.A.2)
export const BROOKS = { pulitzer: 1950, maud: 1953 };
export const meet = c => arc(frac(c / RUN), 0.06, 0.45, 0.88);   // how far the three discs have slid together

// ---------- 4.15–4.16 economic growth, representation, diversity (all from the CED, which cites the Federal
// Reserve's Survey of Consumer Finances 2016, the Joint Center for Political and Economic Studies, Pew Research Center 2021) ----------
export const WEALTH = { y: 2016, black: 17150, white: 171000 };
// source: CED EK 4.15.B.2, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const OFFICIALS = [[1970, 1500], [2006, 9000]];          // "about 1,500 to 9,000", a sixfold increase
export const OFFICIALS_FOLD = OFFICIALS[1][1] / OFFICIALS[0][1];
export const BIGGEST_YEAR = 1971;
export const DEGREE = { y: 2019, pct: 23 };
export const POP = { from: 2000, to: 2019, growth: 30, millions: 47, share: 14 };
export const FAITH = { protestant: 66.7, none: 20 };            // two-thirds Protestant, 20% unaffiliated
export const FIRSTS = [
  { y: 1968, who: "Shirley Chisholm", what: "primeira mulher negra eleita para o Congresso" }, { y: 1971, who: "Bancada Negra do Congresso", what: 'founded' },
  { y: 2001, who: "Colin Powell", what: "primeiro secretário de Estado negro" }, { y: 2005, who: "Condoleezza Rice", what: "primeira mulher negra secretária de Estado" },
  { y: 2008, who: "Barack Obama", what: "eleito o primeiro presidente negro" }, { y: 2020, who: "Kamala Harris", what: "eleita a primeira vice-presidente negra" },
];
export const barsU = c => arc(frac(c / RUN), 0.04, 0.55, 0.9);

// ---------- 4.17–4.19 music, stage and screen, sports (CED 4.17–4.19; Britannica for genre dates) ----------
export const MUSIC = { from: 1850, to: 2000 };
// a genre's roots: where it sits on the strip (y: decade it took shape), its lane, its parents; out: a genre it shaped beyond
export const GENRES = [
  { key: 'spirituals', name: 'spirituals', y: 1850, lane: 0, from: [] },   // sung in slavery, long before: placed at the strip's start
  { key: 'blues', name: 'blues', y: 1895, lane: 1, from: ['spirituals'] },
  { key: 'jazz', name: 'jazz', y: 1915, lane: -1, from: ['blues'] },
  { key: 'gospel', name: 'gospel', y: 1930, lane: 0, from: ['spirituals', 'blues'] },
  { key: 'rnb', name: "R&B", y: 1945, lane: 1, from: ['blues', 'gospel', 'jazz'] },
  { key: 'latin', name: "jazz latino", y: 1947, lane: -2, from: ['jazz'], out: true },
  { key: 'rock', name: "rock and roll", y: 1954, lane: 2, from: ['rnb', 'gospel'], out: true },
  { key: 'soul', name: 'soul', y: 1960, lane: 0, from: ['gospel', 'rnb'] },
  { key: 'funk', name: 'funk', y: 1967, lane: 1, from: ['soul', 'rnb'] },
  { key: 'hiphop', name: "hip-hop", y: 1973, lane: 0, from: ['funk', 'soul'] },
];
export const musicYear = c => MUSIC.from + (MUSIC.to - MUSIC.from) * arc(frac(c / RUN), 0.03, 0.8, 0.92);
export const SPORTS = { derby: 1875, lewis: "Oliver Lewis", hockey: 1895, owens: 1936, golds: 4, robinson: 1947, ali: 1967, mexico: 1968, kneel: 2016 };
export const SCREEN = { micheaux: 50, soulTrain: 1971, fences: 1987 };   // Micheaux: nearly 50 films (CED)
export const HIPHOP = 1973;   // DJ Kool Herc's back-to-school party, 1520 Sedgwick Avenue, the Bronx, 11 August 1973

// ---------- 4.20–4.21 science, Black studies and Afrofuturism (CED 4.20–4.21; NASA; Britannica) ----------
export const FUTURE = { from: 1700, to: 2030 };
export const futureYear = c => FUTURE.from + (FUTURE.to - FUTURE.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const SCI = [
  { y: 1721, short: "Onesimus", text: "o conhecimento de Onesimus sobre a variolação ajuda Boston a combater a varíola", fut: false },
  { y: 1792, short: "Almanaque de Banneker", text: "o primeiro Almanaque e Efemérides de Benjamin Banneker, para o ano de 1792", fut: true },
  { y: 1893, short: "Daniel Hale Williams", text: "Daniel Hale Williams opera o coração no Provident Hospital (fundado em 1891)", fut: false },
  { y: 1896, short: "Carver em Tuskegee", text: "George Washington Carver ingressa no Instituto Tuskegee", fut: false },
  { y: 1904, short: "Light Ahead for the Negro", text: "o romance de Edward A. Johnson, uma obra afrofuturista pioneira", fut: true },
  { y: 1962, short: "Katherine Johnson", text: "Katherine Johnson confere a órbita do voo de John Glenn", fut: false },
  { y: 1966, short: "Uhura", text: "Nichelle Nichols interpreta a tenente Uhura em Star Trek (1966–1969)", fut: true },
  { y: 1974, short: "Space Is the Place", text: "o filme Space Is the Place, de Sun Ra", fut: true },
  { y: 1990, short: 'ADA', text: "a Lei dos Americanos com Deficiência", fut: false },
  { y: 1992, short: "Mae Jemison", text: "Mae Jemison, a primeira mulher afro-americana no espaço", fut: false },
  { y: 2018, short: "Pantera Negra", text: "o filme Pantera Negra", fut: true },
  { y: 2020, short: "Kizzmekia Corbett", text: "o trabalho de Kizzmekia Corbett na vacina da Moderna contra a COVID-19", fut: false },
];
export const sciAt = y => { let e = null; for (const v of SCI) if (v.y <= y + 1e-6) e = v; return e; };
export const ORBIT = 7.5;   // s per orbit: four a run
export const JEMISON = { y: 1992, mission: 'STS-47' };   // Endeavour, 12–20 September 1992 (NASA)
