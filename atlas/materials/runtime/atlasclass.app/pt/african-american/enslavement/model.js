// Freedom, Enslavement, and Resistance, 16th century–1865 (AP African American Studies, Unit 2): every date, number and
// name the pages, plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on
// its scene's run (30 s). Sources line by line: the CED (Unit 2, effective Fall 2024) for its own figures, SlaveVoyages
// (Trans-Atlantic Slave Trade Database estimates, legacy.slavevoyages.org/assessment/estimates), the Census Bureau
// (Population Division Working Paper 56, table 1) and the primary sources named at each quotation in pages.js.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;                 // every scene's loop, s
export const STILL = 25;               // the reduced-motion moment (u ≈ 0.83: everything drawn, nothing fading yet)
export const U = c => frac(c / RUN);
export const n = x => Math.round(x).toLocaleString('en-US');

// ---------- 2.1–2.2 the transatlantic trade and the trade to what became the United States ----------
// whole trade 1501–1866: embarked from Africa, landed alive in the Americas (SlaveVoyages estimates); voyages: CED EK 2.4.C.2
export const TRADE = { embarked: 12521337, landed: 10702656, voyages: 36000, years: [1501, 1866], usArrived: 388000, usShare: 0.05, charleston: 0.48 };
export const DIED = 1 - TRADE.landed / TRADE.embarked;     // ≈ 0.145, the CED's "about 15 percent"
// people embarked, by the flag of the carrying ship, 1501–1866 (SlaveVoyages estimates, the same table)
export const FLAGS = [["Portugal e Brasil", 5848266], ["Grã-Bretanha", 3259441], ["França", 1381404], ["Espanha e Uruguai", 1061524],
  ["os Países Baixos", 554336], ["os Estados Unidos", 305326], ["Dinamarca e o Báltico", 111040]];
// where captives taken straight to what became the United States came from, % of arrivals (CED Topic 2.2 map, adapted
// from the Harvard Center for Geographic Analysis map for Henry Louis Gates Jr., from SlaveVoyages data). 2.7% unknown.
// port: a coast it was shipped from; where(t): the map tiles that stand for the region (present-day countries)
export const REGIONS = [
  { key: 'senegambia', name: "Senegâmbia", share: 23.6, port: [-17.4, 14.67], portName: "Gorée", where: t => ["Senegal", "Gâmbia", 'Guinea-Bissau'].includes(t.country) },
  { key: 'sierra', name: "Serra Leoa", share: 11.6, port: [-13.25, 8.5], portName: "Ilha Bunce", where: t => ["Serra Leoa", "Guiné"].includes(t.country) },
  { key: 'windward', name: "Libéria e Costa do Marfim", share: 5.6, port: [-10.8, 6.3], portName: "a Costa do Barlavento", where: t => ["Libéria", "Costa do Marfim"].includes(t.country) },
  { key: 'gold', name: "Gana (a Costa do Ouro)", share: 11.6, port: [-1.25, 5.1], portName: "Cape Coast", where: t => t.country === 'Ghana' },
  { key: 'benin', name: "Benim (o Golfo do Benim)", share: 2.4, port: [2.08, 6.36], portName: "Ouidah", where: t => ["Togo", "Benin"].includes(t.country) },
  { key: 'biafra', name: "Nigéria (o Golfo de Biafra)", share: 16.7, port: [7.15, 4.43], portName: "Bonny", where: t => ['Nigeria', "Camarões"].includes(t.country) },
  { key: 'angola', name: "Angola (África Centro-Ocidental)", share: 23.8, port: [13.23, -8.84], portName: "Luanda", where: t => ["Angola", "Congo", "Rep. Dem. do Congo", "Gabão"].includes(t.country) && t.lat < 2 },
  { key: 'mozambique', name: "Moçambique (África Sudeste)", share: 2.0, port: [40.7, -15.0], portName: "Ilha de Moçambique", where: t => t.country === 'Mozambique' },
];
export const KNOWN = REGIONS.reduce((a, r) => a + r.share, 0);   // 97.3
export const CHARLESTON = [-79.93, 32.78];
// the crossings, from each port to Charleston (west across the Atlantic; Mozambique's round the Cape)
const via = (p, mid) => [p, ...mid, [-62, 25], [-74, 30.5], CHARLESTON];
export const CROSS = REGIONS.map(r => r.key === 'mozambique' ? via(r.port, [[37, -26], [22, -36.5], [12, -26], [-5, -10], [-30, 6]])
  : r.key === 'angola' ? via(r.port, [[5, -8], [-15, -2], [-38, 10]]) : via(r.port, [[r.port[0] - 6, r.port[1] + 1], [-32, 13]]));
// each region's route grows in its own slot of the run; all drawn by 0.82, wiped 0.9–0.98
export const TR = { start: 0.03, step: 0.095, grow: 0.09 };
export const crossU = (c, i) => smooth(TR.start + TR.step * i, TR.start + TR.step * i + TR.grow, U(c));
export const crossWipe = c => smooth(0.9, 0.98, U(c));
export const crossNow = c => { let k = 0; REGIONS.forEach((r, i) => { if (U(c) >= TR.start + TR.step * i) k = i; }); return REGIONS[k]; };
// early Africans in the Americas (CED 2.1)
export const GARRIDO = { born: "o Reino do Congo", florida: 1513 }, ESTEVANICO = { from: "Marrocos", forced: 1528 };

// ---------- 2.3–2.4 the journey and the slave ship ----------
// the Brooks print ("Description of a Slave Ship", London, 1789) drew 482 people; diagrams showed about half the number a
// ship carried (CED EK 2.4.B.1); a crossing could last up to 90 days (CED)
export const BROOKS = { drawn: 482, year: 1789, days: 90 };
// the plan as drawn: rows of people along the lower deck, bow to stern (a schematic of the print, not a copy of it)
export const DECK = { rows: 14, per: 34 };                     // 14 × 34 = 476 places on the platform …
export const SHIP_DRAWN = BROOKS.drawn;                         // … the last few at the bow
export const shipFill = c => Math.round(BROOKS.drawn * smooth(0.04, 0.55, U(c)) * (1 - smooth(0.92, 0.99, U(c))));
export const omitU = c => smooth(0.6, 0.72, U(c)) * (1 - smooth(0.9, 0.97, U(c)));   // what the print left out
export const JOURNEY = [
  { key: 'march', name: "a captura e a marcha até a costa", time: "semanas a meses; depois as masmorras da costa" },
  { key: 'middle', name: "a Passagem do Meio", time: `até ${BROOKS.days} dias; cerca de 15% morriam` },
  { key: 'final', name: "a “passagem final”", time: "quarentena, revenda e transporte para o interior" },
];
export const journeyNow = c => JOURNEY[Math.min(2, Math.floor(U(c) * 3))];
export const AMISTAD = { revolt: 1839, decision: 1841, leader: "Sengbe Pieh (Joseph Cinqué)", from: "Serra Leoa", people: "Mende" };
export const WHEATLEY = { published: 1773, title: "Poems on Various Subjects, Religious and Moral" }, EQUIANO = { published: 1789 };

// ---------- 2.5 the domestic slave trade: the "Second Middle Passage" ----------
export const DOM = { from: 1808, to: 1860, moved: 1000000 };   // "over one million" (CED EK 2.5.C.4)
export const DOM_RATIO = DOM.moved / TRADE.usArrived;          // the CED's "over two-and-a-half times"
// the CED's lower South (EK 2.5.C.2) and the upper South that sold people into it (EK 2.5.C.3, with Maryland, Delaware
// and North Carolina, which also sold more people south than they bought)
export const LOWER = ['SC', 'GA', 'FL', 'AL', 'MS', 'LA', 'TX'], UPPER = ['VA', 'MD', 'DE', 'NC', 'KY', 'TN', 'MO', 'AR'];
// the routes south: overland coffles from Richmond and from Kentucky to Natchez, and the coastal ships from Norfolk to New Orleans
export const COFFLES = [
  { key: 'richmond', name: "de Richmond a Natchez, a pé", pts: [[-77.44, 37.54], [-80.4, 36.6], [-83.9, 35.96], [-86.6, 34.73], [-88.7, 33.5], [-91.4, 31.56]] },
  { key: 'kentucky', name: "do Kentucky a Natchez, a pé", pts: [[-84.5, 38.05], [-86.78, 36.16], [-88.7, 34.3], [-90.18, 32.3], [-91.4, 31.56]] },
  { key: 'coast', name: "de Norfolk a Nova Orleans, de navio", ship: true, pts: [[-76.29, 36.85], [-75.3, 34.5], [-78.5, 31.5], [-79.7, 27.5], [-80.6, 24.6], [-83.5, 24.4], [-86.5, 27.5], [-89.3, 29], [-90.07, 29.95]] },
];
export const domYear = c => DOM.from + (DOM.to - DOM.from) * arc(U(c), 0.04, 0.8, 0.9);
export const COFFLE_WALK = 10;   // s per walk down a route: three a run

// ---------- 2.6 labor and economy: the census and cotton ----------
// [year, free Black people, enslaved people] (Census Bureau, Population Division Working Paper 56, table 1)
export const CENSUS = [[1790, 59527, 697681], [1800, 108435, 893602], [1810, 186446, 1191362], [1820, 233634, 1538022], [1830, 319599, 2009043],
  [1840, 386293, 2487355], [1850, 434495, 3204313], [1860, 488070, 3953760]];
// cotton, thousands of bales (Historical Statistics of the United States, 1789–1945; series differ, especially for 1850)
export const COTTON = [[1800, 73], [1810, 178], [1820, 335], [1830, 732], [1840, 1348], [1850, 2136]];
export const lerpSeries = (S, y, k = 1) => { if (y <= S[0][0]) return S[0][k]; for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const u = (y - S[i - 1][0]) / (S[i][0] - S[i - 1][0]); return S[i - 1][k] + (S[i][k] - S[i - 1][k]) * u; } return S.at(-1)[k]; };
export const ecoYear = c => 1790 + 70 * arc(U(c), 0.04, 0.8, 0.9);
export const GROWTH = CENSUS.at(-1)[2] / CENSUS[0][2];          // enslaved, 1860 ÷ 1790 ≈ 5.7
export const FREE_1860 = CENSUS.at(-1)[1] / (CENSUS.at(-1)[1] + CENSUS.at(-1)[2]);   // ≈ 0.11
export const GIN = 1793, IMPORT_BAN = 1808;
export const SYSTEMS = [
  { key: 'gang', name: "sistema de turmas (gang system)", crops: "algodão, açúcar, tabaco", how: "em grupos, do nascer ao pôr do sol, sob um feitor", culture: "canções de trabalho com ritmos sincopados" },
  { key: 'task', name: "sistema de tarefas (task system)", crops: "arroz, anil", how: "sozinho, com uma cota diária, menos vigiado", culture: "o gullah, o crioulo do litoral baixo da Carolina" },
];

// ---------- 2.7–2.8 the law: codes, cases and the inheritance of status ----------
// pal: red a law that bound slavery tighter; blue a challenge, a limit on the trade, or freedom
export const LAW = { run: RUN, from: 1650, to: 1870 };
export const LAWS = [
  { y: 1656, short: "Elizabeth Key ganha sua liberdade", pal: 'blue', text: "Elizabeth Key, filha de uma mãe escravizada e de um pai inglês livre, processa pela sua liberdade na Virgínia e ganha" },
  { y: 1662, short: "partus: a condição da mãe", pal: 'red', text: "Virgínia: os filhos são “bond or free only according to the condition of the mother”" },
  { y: 1705, short: "Código da escravidão da Virgínia", pal: 'red', text: "A Virgínia reúne suas leis em um código da escravidão: pessoas escravizadas como propriedade" },
  { y: 1724, short: "Code Noir da Luisiana", pal: 'red', text: "O Code Noir da Luisiana francesa: instrução católica e restrições como as da Carolina do Sul" },
  { y: 1740, short: "Negro Act da Carolina do Sul", pal: 'red', text: "Depois de Stono: proibido reunir-se, tocar tambor, aprender a ler ou viajar sem licença" },
  { y: 1787, short: "a Constituição", pal: 'red', text: "O Artigo I conta “three fifths of all other Persons”; o Artigo IV devolve as pessoas “held to Service or Labour”" },
  { y: 1793, short: "Lei do Escravo Fugitivo", pal: 'red', text: "O Congresso permite que os escravizadores capturem pessoas que fugiram para outros estados" },
  { y: 1808, short: "proibição da importação", pal: 'blue', text: "O Congresso proíbe a entrada de pessoas escravizadas vindas do exterior (o tráfico continua, ilegalmente e dentro do país)" },
  { y: 1841, short: "Decisão do caso Amistad", pal: 'blue', text: "A Suprema Corte liberta os cativos mendes do La Amistad" },
  { y: 1850, short: "Lei do Escravo Fugitivo", pal: 'red', text: "A lei do Compromisso de 1850 obriga autoridades e cidadãos do Norte a ajudar a recapturar quem buscava a liberdade" },
  { y: 1857, short: "Dred Scott v. Sandford", pal: 'red', text: "A Suprema Corte decide que os negros, escravizados ou livres, não são e jamais poderão ser cidadãos" },
  { y: 1865, short: "13ª Emenda", pal: 'blue', text: "A escravidão é abolida, “except as a punishment for crime”; “slavery” aparece na Constituição pela primeira vez" },
];
export const lawYear = c => LAW.from + (LAW.to - LAW.from) * arc(U(c), 0.03, 0.85, 0.9);
export const lawAt = y => { let e = null; for (const v of LAWS) if (v.y <= y + 1e-6) e = v; return e; };
export const DRED = { decided: 1857, vote: '7–2', chief: "Roger B. Taney", filed: 1846 };
// partus: three generations, each child taking the mother's status whatever the father's
export const FAMILY = [
  { gen: 'grandmother', status: 'enslaved' }, { gen: 'mother', status: 'enslaved', father: 'free' }, { gen: 'child', status: 'enslaved', father: 'free' },
];
export const genU = (c, i) => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));

// ---------- 2.9–2.10 culture and names ----------
// from: 'af' a form carried from West and Central Africa (red); 'am' a form made new in America (blue). Objects named
// in the CED (Topic 2.9 sources): the quilt (c. 1850, NMAAHC), David Drake's storage jar (1858), a rice fanner basket (c. 1863)
export const OBJECTS = [
  { key: 'banjo', name: 'banjo', from: 'af', note: "um corpo de cabaça e uma pele esticada, como os alaúdes da África Ocidental" },
  { key: 'drum', name: 'drum', from: 'af', note: "proibido na Carolina do Sul depois de Stono (1740)" },
  { key: 'basket', name: "cesto peneirador de arroz", from: 'af', note: "capim-doce trançado em espiral, como na Senegâmbia; para peneirar o arroz" },
  { key: 'quilt', name: 'quilt', from: 'am', note: "tecido aplicado: narrativa e guarda da memória" },
  { key: 'jar', name: "jarra de armazenamento, David Drake, 1858", from: 'am', note: "um ceramista que assinava, datava e inscrevia versos em suas jarras" },
];
export const objU = (c, i) => smooth(0.04 + 0.12 * i, 0.14 + 0.12 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const objNow = c => { let k = 0; OBJECTS.forEach((o, i) => { if (U(c) >= 0.04 + 0.12 * i) k = i; }); return OBJECTS[k]; };
// names people of African descent in the US used for themselves, in the order they rose (approximate eras)
export const NAMES = [
  { name: "African", era: "até o fim dos anos 1820" }, { name: "Colored", era: "a partir dos anos 1830" }, { name: "Afro-American", era: "a partir dos anos 1880–1890" },
  { name: "Black", era: "retomado nos anos 1960" }, { name: "African American", era: "a partir do fim dos anos 1980" },
];
export const nameU = (c, i) => smooth(0.66 + 0.04 * i, 0.7 + 0.04 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const ACS = 1816, FREEDOMS_JOURNAL = 1827, CONVENTIONS = 1830;

// ---------- 2.11–2.13 revolts and refuges (the Atlantic map) ----------
// pal: red an uprising of enslaved people; blue a place of refuge or freedom. Places as given (Britannica; NPS for Fort Mose)
export const REV = { from: 1520, to: 1845 };
export const REVOLTS = [
  { y: 1526, name: "San Miguel de Gualdape", pal: 'red', lon: -81.3, lat: 31.4, text: "Africanos trazidos de Santo Domingo se rebelam contra uma colônia espanhola na costa entre a Geórgia e a Carolina do Sul (local incerto) e fogem para comunidades indígenas" },
  { y: 1738, name: 'Fort Mose', pal: 'blue', lon: -81.32, lat: 29.93, text: "A Flórida espanhola funda Gracia Real de Santa Teresa de Mose sob Francisco Menéndez: a primeira cidade negra livre oficialmente reconhecida no que hoje são os EUA" },
  { y: 1739, name: "Stono", pal: 'red', lon: -80.15, lat: 32.8, text: "Jemmy lidera quase 100 pessoas escravizadas, muitas do Congo, rumo ao sul, em busca da liberdade na Flórida espanhola", march: [[-80.15, 32.8], [-80.9, 32.1], [-81.3, 31.2], [-81.4, 30.3], [-81.32, 29.93]] },
  { y: 1791, name: "Saint-Domingue", pal: 'red', lon: -72.3, lat: 19.2, text: "Começa a Revolução Haitiana: em 1804, o Haiti é uma república negra livre da escravidão" },
  { y: 1811, name: "Costa Alemã", pal: 'red', lon: -90.6, lat: 30.1, text: "Charles Deslondes lidera até 500 pessoas em direção a Nova Orleans: a maior revolta em solo americano", march: [[-90.6, 30.1], [-90.35, 30.0], [-90.07, 29.95]] },
  { y: 1822, name: 'Denmark Vesey', pal: 'red', lon: -79.93, lat: 32.78, text: "Uma insurreição planejada em Charleston, traída antes de começar; Vesey e dezenas de outros são enforcados" },
  { y: 1831, name: "Nat Turner", pal: 'red', lon: -77.1, lat: 36.7, text: "A rebelião de Nat Turner no condado de Southampton, Virgínia; os estados do Sul endurecem suas leis" },
  { y: 1841, name: "o Creole", pal: 'blue', lon: -77.35, lat: 25.06, text: "Madison Washington toma um navio negreiro com destino a Nova Orleans e o leva às Bahamas: quase 130 pessoas ficam livres", march: [[-76.3, 36.9], [-75.0, 33.0], [-76.5, 28.5], [-77.35, 25.06]] },
];
export const revYear = c => REV.from + (REV.to - REV.from) * arc(U(c), 0.03, 0.82, 0.9);
export const revAt = y => { let e = null; for (const v of REVOLTS) if (v.y <= y + 1e-6) e = v; return e; };
export const HAITI = { from: 1791, to: 1804, louisiana: 1803, indemnity: 1825, years: 122, abolished: [1794, 1802] };
export const STONO = { y: 1739, rebels: "quase 100", code: 1740 }, MOSE = { y: 1738, destroyed: 1740 };
export const DESLONDES = { y: 1811, people: 500 }, CREOLE = { y: 1841, freed: "quase 130", britishAbolition: 1833 };

// ---------- 2.14–2.15 free communities and maroons (the Atlantic map) ----------
export const MAROONS = [
  { key: 'dismal', name: "Great Dismal Swamp", lon: -76.45, lat: 36.6, r: 1.6, note: "Virgínia–Carolina do Norte" },
  { key: 'seminole', name: "Seminoles negros (Black Seminoles)", lon: -81.8, lat: 28.6, r: 2.6, note: "Flórida, entre os seminoles" },
  { key: 'jamaica', name: "Os maroons da Jamaica (Rainha Nanny)", lon: -77.3, lat: 18.15, r: 1.8, note: "guerras contra os ingleses, anos 1700" },
  { key: 'bayano', name: "O palenque de Bayano", lon: -78.6, lat: 9.1, r: 1.6, note: "Panamá, guerras contra a Espanha, anos 1500" },
  { key: 'suriname', name: "Os maroons do Suriname", lon: -55.5, lat: 4.2, r: 2.2, note: "tratados com os holandeses, anos 1760" },
  { key: 'palmares', name: "Quilombo dos Palmares", lon: -36.3, lat: -9.2, r: 2.4, note: "Brasil, quase 100 anos" },
];
export const maroonU = (c, i) => smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const maroonNow = c => { let k = 0; MAROONS.forEach((m, i) => { if (U(c) >= 0.05 + 0.1 * i) k = i; }); return MAROONS[k]; };
export const STEWART = { speech: 1832, place: "Franklin Hall, Boston" };

// ---------- 2.16–2.18 Brazil, Indigenous territory, emigration (the Atlantic map) ----------
// Brazil: about half of the ~10 million who survived the Middle Passage landed there (CED EK 2.16.A.1); abolition 1888
export const BRAZIL = { share: 0.5, abolished: 1888, male: 1835, palmares: [1605, 1694] };
export const SEMINOLE_WAR = [1835, 1842], REMOVAL = 1838, IT_ENSLAVED = 10000, IT_TREATIES = 1866;
// emigration and colonization: the destinations, from the US coast. pal blue (Black-led emigration) or dark (the
// white-led American Colonization Society's colony)
export const EMIG = [
  { key: 'cuffee', y: 1815, name: "Freetown, Serra Leoa", who: "Paul Cuffee, 38 emigrantes", pal: 'blue', pts: [[-70.9, 41.5], [-55, 38], [-30, 24], [-13.23, 8.48]] },
  { key: 'liberia', y: 1822, name: "Libéria", who: "a Sociedade Americana de Colonização", pal: 'dark', pts: [[-76.3, 36.9], [-55, 32], [-30, 18], [-10.8, 6.3]] },
  { key: 'haiti', y: 1824, name: 'Haiti', who: "cerca de 6,000, a convite do presidente Boyer", pal: 'blue', pts: [[-75.1, 39.9], [-73.5, 33], [-72.33, 18.6]] },
  { key: 'canada', y: 1850, name: "Canadá Ocidental", who: "dezenas de milhares depois da Lei do Escravo Fugitivo", pal: 'blue', pts: [[-75.1, 39.9], [-78.9, 42.9], [-82.2, 42.4]] },
];
export const emigU = (c, i) => smooth(0.05 + 0.17 * i, 0.2 + 0.17 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const emigNow = c => { let k = 0; EMIG.forEach((m, i) => { if (U(c) >= 0.05 + 0.17 * i) k = i; }); return EMIG[k]; };
// Cuffee: 38 emigrants (the CED's EK 2.18.A.4 says 39); source: https://www.nps.gov/nebe/learn/historyculture/paulcuffe.htm, https://www.britannica.com/biography/Paul-Cuffe
export const DELANY = { book: 1852 }, CUFFEE = { y: 1815, people: 38 };

// ---------- 2.19–2.20 the Underground Railroad (the Atlantic map) ----------
export const UGRR = { reached: 30000, fsa: [1793, 1850], tubman: { trips: 19, people: 80, escaped: 1849, combahee: 1863, freed: "mais de 700" } };
// the free states of 1860 (with Canada and Mexico beyond them, free since 1834 and 1829)
export const FREE = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'OH', 'IN', 'IL', 'MI', 'WI', 'IA', 'MN', 'CA', 'OR'];
export const ROUTES = [
  { key: 'tubman', name: "da Costa Leste de Maryland a St. Catharines", pts: [[-76.1, 38.5], [-75.55, 39.75], [-75.16, 39.95], [-74.0, 40.7], [-73.8, 42.65], [-76.15, 43.05], [-79.24, 43.16]] },
  { key: 'ohio', name: "do Kentucky, atravessando o Ohio, até Detroit", pts: [[-84.5, 38.05], [-83.85, 38.75], [-83.0, 39.96], [-83.6, 41.65], [-83.05, 42.33]] },
  { key: 'mexico', name: "do Texas ao México", pts: [[-95.4, 29.8], [-97.5, 28.0], [-99.5, 27.5], [-100.3, 25.7]] },
];
export const routeU = (c, i) => smooth(0.05 + 0.16 * i, 0.3 + 0.16 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));

// ---------- 2.21–2.22 the books and the photographs ----------
// red: by women; blue: by men (the CED's contrast in 2.22). y: first publication
export const BOOKS = [
  { y: 1773, title: "Poems on Various Subjects", who: "Phillis Wheatley", pal: 'red' },
  { y: 1789, title: "The Interesting Narrative", who: "Olaudah Equiano", pal: 'blue' },
  { y: 1829, title: "Appeal to the Coloured Citizens of the World", who: "David Walker", pal: 'blue' },
  { y: 1831, title: "The History of Mary Prince", who: "Mary Prince", pal: 'red' },
  { y: 1845, title: "Narrative of the Life of Frederick Douglass", who: "Frederick Douglass", pal: 'blue' },
  { y: 1850, title: "Narrative of Sojourner Truth", who: "Sojourner Truth (ditado)", pal: 'red' },
  { y: 1853, title: "Twelve Years a Slave", who: "Solomon Northup", pal: 'blue' },
  { y: 1861, title: "Incidents in the Life of a Slave Girl", who: "Harriet Jacobs", pal: 'red' },
];
export const bookU = (c, i) => smooth(0.04 + 0.09 * i, 0.12 + 0.09 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const bookNow = c => { let k = 0; BOOKS.forEach((b, i) => { if (U(c) >= 0.04 + 0.09 * i) k = i; }); return BOOKS[k]; };
export const JACOBS = { published: 1861, pseudonym: "Linda Brent", hidden: 7 };   // nearly seven years in her grandmother's garret

// ---------- 2.23 the Civil War ----------
export const USCT = { total: 200000, free: 50000, freed: 150000, per: 5000, payWhite: 13, payBlack: 7, equalPay: 1864 };
export const FIGS = USCT.total / USCT.per;                    // 40 figures, one per 5,000 men
export const soldierU = (c, k) => smooth(0.04 + 0.016 * k, 0.1 + 0.016 * k, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const soldiersIn = c => Math.round(USCT.total * Array.from({ length: FIGS }, (_, k) => soldierU(c, k)).reduce((a, b) => a + b, 0) / FIGS);
export const EMANCIPATION = 1863, FORT_WAGNER = 1863, DRAFT_RIOTS = 1863;

// ---------- 2.24 freedom days: the year's wheel ----------
// m: month (1–12), d: day; y: the year it marks. pal: red the United States, blue the diaspora (the British West Indies)
export const DAYS = [
  { m: 1, d: 1, y: 1863, name: "Dia da Emancipação", what: "a Proclamação de Emancipação entra em vigor", pal: 'red' },
  { m: 6, d: 19, y: 1865, name: "Juneteenth", what: "a Ordem Geral n.º 3 é lida em Galveston, Texas", pal: 'red' },
  { m: 7, d: 5, y: 1827, name: "o dia da liberdade de Nova York", what: "celebra-se a abolição em Nova York", pal: 'red' },
  { m: 8, d: 1, y: 1834, name: "o Primeiro de Agosto", what: "a escravidão é abolida nas Índias Ocidentais Britânicas", pal: 'blue' },
  { m: 12, d: 6, y: 1865, name: "a Décima Terceira Emenda", what: "ratificada: a escravidão é abolida nos Estados Unidos", pal: 'red' },
];
const DAYS_IN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const dayOfYear = (m, d) => DAYS_IN.slice(0, m - 1).reduce((a, b) => a + b, 0) + d;   // 1–365
export const wheelDay = c => 1 + 364 * U(c);                  // the pointer runs once round the year per run
export const JUNETEENTH = { y: 1865, holiday: 2021, enslavedTexas: 250000 };
export const ENSLAVED_1865 = 4000000;
export const dayNow = c => { const t = wheelDay(c); let e = null; for (const v of [...DAYS].sort((a, b) => dayOfYear(a.m, a.d) - dayOfYear(b.m, b.d))) if (dayOfYear(v.m, v.d) <= t) e = v; return e; };
