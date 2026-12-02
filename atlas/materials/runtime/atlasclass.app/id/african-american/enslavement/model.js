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
export const FLAGS = [["Portugal dan Brasil", 5848266], ["Britania Raya", 3259441], ["Prancis", 1381404], ["Spanyol dan Uruguay", 1061524],
  ["Belanda", 554336], ["Amerika Serikat", 305326], ["Denmark dan Baltik", 111040]];
// where captives taken straight to what became the United States came from, % of arrivals (CED Topic 2.2 map, adapted
// from the Harvard Center for Geographic Analysis map for Henry Louis Gates Jr., from SlaveVoyages data). 2.7% unknown.
// port: a coast it was shipped from; where(t): the map tiles that stand for the region (present-day countries)
export const REGIONS = [
  { key: 'senegambia', name: "Senegambia", share: 23.6, port: [-17.4, 14.67], portName: "Gorée", where: t => ["Senegal", "Gambia", 'Guinea-Bissau'].includes(t.country) },
  { key: 'sierra', name: "Sierra Leone", share: 11.6, port: [-13.25, 8.5], portName: "Bunce Island", where: t => ["Sierra Leone", "Guinea"].includes(t.country) },
  { key: 'windward', name: "Liberia dan Pantai Gading", share: 5.6, port: [-10.8, 6.3], portName: "Pantai Windward", where: t => ["Liberia", "Pantai Gading"].includes(t.country) },
  { key: 'gold', name: "Ghana (Pantai Emas)", share: 11.6, port: [-1.25, 5.1], portName: "Cape Coast", where: t => t.country === 'Ghana' },
  { key: 'benin', name: "Benin (Teluk Benin)", share: 2.4, port: [2.08, 6.36], portName: "Ouidah", where: t => ["Togo", "Benin"].includes(t.country) },
  { key: 'biafra', name: "Nigeria (Teluk Biafra)", share: 16.7, port: [7.15, 4.43], portName: "Bonny", where: t => ['Nigeria', "Kamerun"].includes(t.country) },
  { key: 'angola', name: "Angola (Afrika Tengah Bagian Barat)", share: 23.8, port: [13.23, -8.84], portName: "Luanda", where: t => ["Angola", "Kongo", "Rep. Dem. Kongo", "Gabon"].includes(t.country) && t.lat < 2 },
  { key: 'mozambique', name: "Mozambik (Afrika Tenggara)", share: 2.0, port: [40.7, -15.0], portName: "Pulau Mozambik", where: t => t.country === 'Mozambique' },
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
export const GARRIDO = { born: "Kerajaan Kongo", florida: 1513 }, ESTEVANICO = { from: "Maroko", forced: 1528 };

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
  { key: 'march', name: "penangkapan dan pawai ke pantai", time: "berminggu-minggu sampai berbulan-bulan; lalu penjara pesisir" },
  { key: 'middle', name: "Jalur Tengah (Middle Passage)", time: `sampai ${BROOKS.days} hari; sekitar 15% meninggal` },
  { key: 'final', name: "“pelayaran terakhir”", time: "karantina, penjualan kembali, dan pengangkutan ke pedalaman" },
];
export const journeyNow = c => JOURNEY[Math.min(2, Math.floor(U(c) * 3))];
export const AMISTAD = { revolt: 1839, decision: 1841, leader: "Sengbe Pieh (Joseph Cinqué)", from: "Sierra Leone", people: "Mende" };
export const WHEATLEY = { published: 1773, title: "Poems on Various Subjects, Religious and Moral" }, EQUIANO = { published: 1789 };

// ---------- 2.5 the domestic slave trade: the "Second Middle Passage" ----------
export const DOM = { from: 1808, to: 1860, moved: 1000000 };   // "over one million" (CED EK 2.5.C.4)
export const DOM_RATIO = DOM.moved / TRADE.usArrived;          // the CED's "over two-and-a-half times"
// the CED's lower South (EK 2.5.C.2) and the upper South that sold people into it (EK 2.5.C.3, with Maryland, Delaware
// and North Carolina, which also sold more people south than they bought)
export const LOWER = ['SC', 'GA', 'FL', 'AL', 'MS', 'LA', 'TX'], UPPER = ['VA', 'MD', 'DE', 'NC', 'KY', 'TN', 'MO', 'AR'];
// the routes south: overland coffles from Richmond and from Kentucky to Natchez, and the coastal ships from Norfolk to New Orleans
export const COFFLES = [
  { key: 'richmond', name: "Richmond ke Natchez, berjalan kaki", pts: [[-77.44, 37.54], [-80.4, 36.6], [-83.9, 35.96], [-86.6, 34.73], [-88.7, 33.5], [-91.4, 31.56]] },
  { key: 'kentucky', name: "Kentucky ke Natchez, berjalan kaki", pts: [[-84.5, 38.05], [-86.78, 36.16], [-88.7, 34.3], [-90.18, 32.3], [-91.4, 31.56]] },
  { key: 'coast', name: "Norfolk ke New Orleans, dengan kapal", ship: true, pts: [[-76.29, 36.85], [-75.3, 34.5], [-78.5, 31.5], [-79.7, 27.5], [-80.6, 24.6], [-83.5, 24.4], [-86.5, 27.5], [-89.3, 29], [-90.07, 29.95]] },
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
  { key: 'gang', name: "sistem gang", crops: "kapas, tebu, tembakau", how: "berkelompok, dari matahari terbit sampai terbenam, di bawah mandor", culture: "lagu kerja dengan ritme sinkopasi" },
  { key: 'task', name: "sistem tugas", crops: "padi, nila", how: "sendirian, dengan kuota harian, lebih sedikit diawasi", culture: "Gullah, bahasa kreol di dataran rendah Carolina" },
];

// ---------- 2.7–2.8 the law: codes, cases and the inheritance of status ----------
// pal: red a law that bound slavery tighter; blue a challenge, a limit on the trade, or freedom
export const LAW = { run: RUN, from: 1650, to: 1870 };
export const LAWS = [
  { y: 1656, short: "Elizabeth Key memenangkan kebebasannya", pal: 'blue', text: "Elizabeth Key, putri seorang ibu yang diperbudak dan ayah Inggris yang merdeka, menggugat kebebasannya di Virginia dan menang" },
  { y: 1662, short: "partus: status sang ibu", pal: 'red', text: "Virginia: anak-anak adalah “bond or free only according to the condition of the mother”" },
  { y: 1705, short: "Undang-undang budak Virginia", pal: 'red', text: "Virginia menghimpun hukumnya menjadi undang-undang budak: orang yang diperbudak sebagai properti" },
  { y: 1724, short: "Code Noir Louisiana", pal: 'red', text: "Code Noir Louisiana Prancis: pengajaran Katolik, dan pembatasan seperti di Carolina Selatan" },
  { y: 1740, short: "Negro Act Carolina Selatan", pal: 'red', text: "Setelah Stono: dilarang berkumpul, menabuh drum, belajar membaca, atau bepergian tanpa izin" },
  { y: 1787, short: "Konstitusi", pal: 'red', text: "Pasal I menghitung “three fifths of all other Persons”; Pasal IV mengembalikan orang yang “held to Service or Labour”" },
  { y: 1793, short: "Undang-Undang Budak Buronan", pal: 'red', text: "Kongres membolehkan pemilik budak menangkap orang yang melarikan diri ke negara bagian lain" },
  { y: 1808, short: "larangan impor", pal: 'blue', text: "Kongres melarang memasukkan orang yang diperbudak dari luar negeri (perdagangan terus berlangsung secara ilegal, dan di dalam negeri)" },
  { y: 1841, short: "Putusan Amistad", pal: 'blue', text: "Mahkamah Agung membebaskan para tawanan Mende dari La Amistad" },
  { y: 1850, short: "Undang-Undang Budak Buronan", pal: 'red', text: "Undang-undang Kompromi 1850 mewajibkan pejabat dan warga Utara membantu menangkap kembali pencari kebebasan" },
  { y: 1857, short: "Dred Scott v. Sandford", pal: 'red', text: "Mahkamah Agung memutuskan bahwa orang kulit hitam, diperbudak atau merdeka, bukan dan tidak akan pernah bisa menjadi warga negara" },
  { y: 1865, short: "Amandemen ke-13", pal: 'blue', text: "Perbudakan dihapus, “except as a punishment for crime”; kata “slavery” muncul dalam Konstitusi untuk pertama kalinya" },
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
  { key: 'banjo', name: 'banjo', from: 'af', note: "badan dari labu dan kepala dari kulit, seperti kecapi Afrika Barat" },
  { key: 'drum', name: 'drum', from: 'af', note: "dilarang di Carolina Selatan setelah Stono (1740)" },
  { key: 'basket', name: "keranjang penampi padi", from: 'af', note: "rumput manis yang dililit, seperti di Senegambia; untuk menampi padi" },
  { key: 'quilt', name: 'quilt', from: 'am', note: "kain aplikasi: bercerita dan menjaga ingatan" },
  { key: 'jar', name: "guci penyimpanan, David Drake, 1858", from: 'am', note: "seorang pembuat tembikar yang menandatangani, memberi tanggal, dan menuliskan bait puisi pada gucinya" },
];
export const objU = (c, i) => smooth(0.04 + 0.12 * i, 0.14 + 0.12 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const objNow = c => { let k = 0; OBJECTS.forEach((o, i) => { if (U(c) >= 0.04 + 0.12 * i) k = i; }); return OBJECTS[k]; };
// names people of African descent in the US used for themselves, in the order they rose (approximate eras)
export const NAMES = [
  { name: "African", era: "sampai akhir 1820-an" }, { name: "Colored", era: "sejak 1830-an" }, { name: "Afro-American", era: "sejak 1880-an–1890-an" },
  { name: "Black", era: "dihidupkan kembali pada 1960-an" }, { name: "African American", era: "sejak akhir 1980-an" },
];
export const nameU = (c, i) => smooth(0.66 + 0.04 * i, 0.7 + 0.04 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const ACS = 1816, FREEDOMS_JOURNAL = 1827, CONVENTIONS = 1830;

// ---------- 2.11–2.13 revolts and refuges (the Atlantic map) ----------
// pal: red an uprising of enslaved people; blue a place of refuge or freedom. Places as given (Britannica; NPS for Fort Mose)
export const REV = { from: 1520, to: 1845 };
export const REVOLTS = [
  { y: 1526, name: "San Miguel de Gualdape", pal: 'red', lon: -81.3, lat: 31.4, text: "Orang Afrika yang dibawa dari Santo Domingo memberontak terhadap koloni Spanyol di pesisir Georgia–Carolina Selatan (lokasi tidak pasti) dan lari ke komunitas pribumi" },
  { y: 1738, name: 'Fort Mose', pal: 'blue', lon: -81.32, lat: 29.93, text: "Florida Spanyol mendirikan Gracia Real de Santa Teresa de Mose di bawah Francisco Menéndez: kota kulit hitam merdeka pertama yang diakui secara resmi di wilayah yang kini menjadi AS" },
  { y: 1739, name: "Stono", pal: 'red', lon: -80.15, lat: 32.8, text: "Jemmy memimpin hampir 100 orang yang diperbudak, banyak dari Kongo, ke selatan menuju kebebasan di Florida Spanyol", march: [[-80.15, 32.8], [-80.9, 32.1], [-81.3, 31.2], [-81.4, 30.3], [-81.32, 29.93]] },
  { y: 1791, name: "Saint-Domingue", pal: 'red', lon: -72.3, lat: 19.2, text: "Revolusi Haiti dimulai: pada 1804 Haiti menjadi republik kulit hitam yang bebas dari perbudakan" },
  { y: 1811, name: "German Coast", pal: 'red', lon: -90.6, lat: 30.1, text: "Charles Deslondes memimpin hingga 500 orang menuju New Orleans: pemberontakan terbesar di tanah AS", march: [[-90.6, 30.1], [-90.35, 30.0], [-90.07, 29.95]] },
  { y: 1822, name: 'Denmark Vesey', pal: 'red', lon: -79.93, lat: 32.78, text: "Rencana pemberontakan di Charleston, dikhianati sebelum dimulai; Vesey dan puluhan orang lain digantung" },
  { y: 1831, name: "Nat Turner", pal: 'red', lon: -77.1, lat: 36.7, text: "Pemberontakan Nat Turner di Southampton County, Virginia; negara-negara bagian Selatan memperketat undang-undangnya" },
  { y: 1841, name: "Creole", pal: 'blue', lon: -77.35, lat: 25.06, text: "Madison Washington merebut kapal budak yang menuju New Orleans dan membawanya ke Bahama: hampir 130 orang bebas", march: [[-76.3, 36.9], [-75.0, 33.0], [-76.5, 28.5], [-77.35, 25.06]] },
];
export const revYear = c => REV.from + (REV.to - REV.from) * arc(U(c), 0.03, 0.82, 0.9);
export const revAt = y => { let e = null; for (const v of REVOLTS) if (v.y <= y + 1e-6) e = v; return e; };
export const HAITI = { from: 1791, to: 1804, louisiana: 1803, indemnity: 1825, years: 122, abolished: [1794, 1802] };
export const STONO = { y: 1739, rebels: "hampir 100", code: 1740 }, MOSE = { y: 1738, destroyed: 1740 };
export const DESLONDES = { y: 1811, people: 500 }, CREOLE = { y: 1841, freed: "hampir 130", britishAbolition: 1833 };

// ---------- 2.14–2.15 free communities and maroons (the Atlantic map) ----------
export const MAROONS = [
  { key: 'dismal', name: "Great Dismal Swamp", lon: -76.45, lat: 36.6, r: 1.6, note: "Virginia–Carolina Utara" },
  { key: 'seminole', name: "Black Seminoles", lon: -81.8, lat: 28.6, r: 2.6, note: "Florida, di antara bangsa Seminole" },
  { key: 'jamaica', name: "Maroon Jamaika (Queen Nanny)", lon: -77.3, lat: 18.15, r: 1.8, note: "perang melawan Inggris, 1700-an" },
  { key: 'bayano', name: "Palenque Bayano", lon: -78.6, lat: 9.1, r: 1.6, note: "Panama, perang melawan Spanyol, 1500-an" },
  { key: 'suriname', name: "Maroon Suriname", lon: -55.5, lat: 4.2, r: 2.2, note: "perjanjian dengan Belanda, 1760-an" },
  { key: 'palmares', name: "Quilombo dos Palmares", lon: -36.3, lat: -9.2, r: 2.4, note: "Brasil, hampir 100 tahun" },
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
  { key: 'cuffee', y: 1815, name: "Freetown, Sierra Leone", who: "Paul Cuffee, 38 emigran", pal: 'blue', pts: [[-70.9, 41.5], [-55, 38], [-30, 24], [-13.23, 8.48]] },
  { key: 'liberia', y: 1822, name: "Liberia", who: "American Colonization Society", pal: 'dark', pts: [[-76.3, 36.9], [-55, 32], [-30, 18], [-10.8, 6.3]] },
  { key: 'haiti', y: 1824, name: 'Haiti', who: "sekitar 6,000 atas undangan Presiden Boyer", pal: 'blue', pts: [[-75.1, 39.9], [-73.5, 33], [-72.33, 18.6]] },
  { key: 'canada', y: 1850, name: "Kanada Barat", who: "puluhan ribu setelah Fugitive Slave Act", pal: 'blue', pts: [[-75.1, 39.9], [-78.9, 42.9], [-82.2, 42.4]] },
];
export const emigU = (c, i) => smooth(0.05 + 0.17 * i, 0.2 + 0.17 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const emigNow = c => { let k = 0; EMIG.forEach((m, i) => { if (U(c) >= 0.05 + 0.17 * i) k = i; }); return EMIG[k]; };
// Cuffee: 38 emigrants (the CED's EK 2.18.A.4 says 39); source: https://www.nps.gov/nebe/learn/historyculture/paulcuffe.htm, https://www.britannica.com/biography/Paul-Cuffe
export const DELANY = { book: 1852 }, CUFFEE = { y: 1815, people: 38 };

// ---------- 2.19–2.20 the Underground Railroad (the Atlantic map) ----------
export const UGRR = { reached: 30000, fsa: [1793, 1850], tubman: { trips: 19, people: 80, escaped: 1849, combahee: 1863, freed: "lebih dari 700" } };
// the free states of 1860 (with Canada and Mexico beyond them, free since 1834 and 1829)
export const FREE = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'OH', 'IN', 'IL', 'MI', 'WI', 'IA', 'MN', 'CA', 'OR'];
export const ROUTES = [
  { key: 'tubman', name: "Pesisir Timur Maryland ke St. Catharines", pts: [[-76.1, 38.5], [-75.55, 39.75], [-75.16, 39.95], [-74.0, 40.7], [-73.8, 42.65], [-76.15, 43.05], [-79.24, 43.16]] },
  { key: 'ohio', name: "Kentucky menyeberangi Ohio ke Detroit", pts: [[-84.5, 38.05], [-83.85, 38.75], [-83.0, 39.96], [-83.6, 41.65], [-83.05, 42.33]] },
  { key: 'mexico', name: "Texas ke Meksiko", pts: [[-95.4, 29.8], [-97.5, 28.0], [-99.5, 27.5], [-100.3, 25.7]] },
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
  { y: 1850, title: "Narrative of Sojourner Truth", who: "Sojourner Truth (didiktekan)", pal: 'red' },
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
  { m: 1, d: 1, y: 1863, name: "Hari Emansipasi", what: "Proklamasi Emansipasi berlaku", pal: 'red' },
  { m: 6, d: 19, y: 1865, name: "Juneteenth", what: "General Order No. 3 dibacakan di Galveston, Texas", pal: 'red' },
  { m: 7, d: 5, y: 1827, name: "Hari kebebasan New York", what: "penghapusan perbudakan di New York dirayakan", pal: 'red' },
  { m: 8, d: 1, y: 1834, name: "First of August", what: "perbudakan dihapus di Hindia Barat Britania", pal: 'blue' },
  { m: 12, d: 6, y: 1865, name: "Amendemen Ketiga Belas", what: "diratifikasi: perbudakan dihapus di Amerika Serikat", pal: 'red' },
];
const DAYS_IN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const dayOfYear = (m, d) => DAYS_IN.slice(0, m - 1).reduce((a, b) => a + b, 0) + d;   // 1–365
export const wheelDay = c => 1 + 364 * U(c);                  // the pointer runs once round the year per run
export const JUNETEENTH = { y: 1865, holiday: 2021, enslavedTexas: 250000 };
export const ENSLAVED_1865 = 4000000;
export const dayNow = c => { const t = wheelDay(c); let e = null; for (const v of [...DAYS].sort((a, b) => dayOfYear(a.m, a.d) - dayOfYear(b.m, b.d))) if (dayOfYear(v.m, v.d) <= t) e = v; return e; };
