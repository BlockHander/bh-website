// Absolutism and constitutionalism, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout. Where historians' estimates differ (populations, the slave trade) the pages say "about" and name the source.
// The maps colour today's countries, so the historical states here are rules on a tile's country and position: a
// schematic of who held what, when, not a survey of the old borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const span = (y0, y1) => c => y0 + (y1 - y0) * arc(frac(c / RUN));
const latest = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };
// a box in degrees: lon0, lon1, lat0, lat1
const bx = (t, a, b, c, d) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
const is = (t, ...cs) => cs.includes(t.country);

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the cover: Europe's governments, 1610 → 1720. kind: abs an absolute monarchy (red), con a constitutional
// state or republic run by an assembly (blue), noble a monarchy the nobles' assembly ruled (dark) ----------
const BRANDENBURG = t => is(t, 'Germany', 'Poland') && bx(t, 11.2, 15.9, 51.6, 53.4);
const DUCAL = t => is(t, 'Poland', 'Russia', "Lituânia") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "Lituânia", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "os reis Habsburgos da Espanha, Filipe III e Filipe IV", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "Os Habsburgos austríacos", text: "a batalha da Montanha Branca: os Habsburgos esmagam os estamentos da Boêmia", where: t => is(t, "Áustria", "Tchéquia", "Eslovênia", "Eslováquia") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "A República Holandesa", text: "A Espanha reconhece a República Holandesa (Paz de Münster)", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "Polônia-Lituânia", text: "o primeiro liberum veto: um único deputado nobre dissolve o Sejm", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "Brandemburgo-Prússia", text: "o Grande Eleitor obtém de seus estamentos impostos para um exército permanente", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "Dinamarca-Noruega", text: "Frederico III torna-se rei absoluto hereditário (a Lei Régia, 1665)", where: t => is(t, "Dinamarca", "Noruega") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "Luís XIV inicia seu governo pessoal", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "Suécia", text: "o Riksdag aceita o governo absoluto de Carlos XI", where: t => is(t, "Suécia", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "Pedro I toma o poder", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "Inglaterra (Grã-Bretanha a partir de 1707)", text: "a Declaração de Direitos: a coroa sob o Parlamento", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "Praga", lon: 14.42, lat: 50.09, text: "a Defenestração de Praga: os estamentos protestantes da Boêmia desafiam os Habsburgos" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "La Rochelle", lon: -1.15, lat: 46.16, text: "Richelieu toma a fortaleza huguenote" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "Edimburgo", lon: -3.19, lat: 55.95, text: "o Pacto Nacional escocês desafia a Igreja de Carlos I" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "Barcelona", lon: 2.17, lat: 41.39, text: "a revolta dos catalães contra Filipe IV (1640–1652)" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "Lisboa", lon: -9.14, lat: 38.72, text: "Portugal se separa da coroa espanhola" },
  { key: 'dublin', y: 1641, kind: 'region', name: "Dublim", lon: -6.26, lat: 53.35, text: "a insurreição católica irlandesa" },
  { key: 'paris', y: 1648, kind: 'elite', name: "Paris", lon: 2.35, lat: 48.86, text: "a Fronda: juízes e nobres se erguem contra a regência (1648–1653)" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "Münster", lon: 7.63, lat: 51.96, text: "a Paz de Vestfália; reconhecimento da independência holandesa" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "Varsóvia", lon: 21.01, lat: 52.23, text: "o primeiro liberum veto no Sejm polonês" },
  { key: 'rennes', y: 1675, kind: 'region', name: "Bretanha", lon: -2.8, lat: 48.1, text: "a revolta do Papel Selado na Bretanha contra os impostos de Luís XIV" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "Hungria", lon: 21.0, lat: 47.9, text: "Os nobres húngaros se erguem sob Francisco II Rákóczi (1703–1711)" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "Jaime I", text: "Jaime VI da Escócia torna-se Jaime I da Inglaterra e reivindica o direito divino dos reis" },
  { y: 1625, tilt: -0.5, short: "Carlos I", text: "Carlos I torna-se rei" },
  { y: 1628, tilt: -0.2, short: "Petição de Direitos", text: "a Petição de Direitos do Parlamento: nenhum imposto sem seu consentimento, nenhuma prisão sem motivo" },
  { y: 1629, tilt: -0.85, short: "Governo Pessoal", text: "Carlos I dissolve o Parlamento e governa onze anos sem ele" },
  { y: 1640, tilt: -0.2, short: "Parlamento Longo", text: "a guerra com os escoceses obriga Carlos a convocar o Parlamento: o Parlamento Longo" },
  { y: 1642, tilt: 0, short: "Guerra civil", text: "guerra civil: realistas (Cavaleiros) contra parlamentaristas (Cabeças Redondas)" },
  { y: 1645, tilt: 0.4, short: "Naseby", text: "o Exército de Novo Modelo do Parlamento vence em Naseby" },
  { y: 1649, tilt: 0.85, short: "Execução de Carlos", text: "Carlos I é julgado e decapitado (30 de janeiro); a Inglaterra torna-se uma República (Commonwealth)" },
  { y: 1653, tilt: 0.1, short: "Protetorado", text: "Oliver Cromwell governa como Lorde Protetor, apoiado pelo exército" },
  { y: 1660, tilt: -0.3, short: "Restauração", text: "a Restauração: Carlos II volta como rei" },
  { y: 1679, tilt: -0.1, short: "Habeas Corpus", text: "a Lei de Habeas Corpus: ninguém pode ser preso sem ser levado perante um tribunal" },
  { y: 1685, tilt: -0.6, short: "Jaime II", text: "o católico Jaime II torna-se rei e forma um exército permanente" },
  { y: 1688, tilt: 0.3, short: "Revolução Gloriosa", text: "a Revolução Gloriosa: Jaime II foge; Guilherme III e Maria II são convidados a governar" },
  { y: 1689, tilt: 0.7, short: "Declaração de Direitos", text: "a Declaração de Direitos: nenhum imposto, lei suspensa ou exército em tempo de paz sem o Parlamento" },
  { y: 1701, tilt: 0.8, short: "Ato de Sucessão", text: "o Ato de Sucessão: o Parlamento fixa uma sucessão protestante" },
  { y: 1707, tilt: 0.8, short: "União", text: "o Ato de União reúne a Inglaterra e a Escócia como Grã-Bretanha" },
  { y: 1721, tilt: 0.9, short: "Walpole", text: "Robert Walpole chefia o governo: o primeiro primeiro-ministro" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "grãos para o pão, vendidos no mercado" },
  { key: 'turnips', name: 'turnips', role: "forragem de inverno: animais mantidos vivos durante o inverno, e seu esterco" },
  { key: 'barley', name: 'barley', role: "grãos para a cerveja e forragem" },
  { key: 'clover', name: 'clover', role: "pasto e feno; suas raízes fixam nitrogênio no solo" },
];
export const FARMYEAR = RUN / ROTATION.length;   // one farming year a quarter-run: the four-year cycle closes on the run
export const farmYear = c => Math.floor(frac(c / RUN) * ROTATION.length);
export const cropOf = (field, c) => ROTATION[(field + farmYear(c)) % ROTATION.length];
export const growth = c => { const u = frac(c / FARMYEAR); return smooth(0.03, 0.4, u) * (1 - smooth(0.92, 0.99, u)); };
// England's population, millions (Wrigley, Davies, Oeppen and Schofield, English Population History, 1997; 1801 the census year)
export const ENGLAND_POP = [[1701, 5.21], [1751, 5.92], [1801, 8.67]];
export const AGRI = { tull: 1701, townshend: 1730, bakewell: 1760, potatoPrussia: 1756 };
export const FINANCE = { wisselbank: 1609, voc: 1602, boe: 1694, lloyds: 1688, bubbles: 1720 };
// the merchant's round: two a run, three cottages, then the market
export const PUT = { per: RUN / 2, cottages: 3 };
export const putU = c => frac(c / PUT.per);

// ---------- 3.4 the Atlantic economy: the triangle trade ----------
// people embarked from Africa in the transatlantic slave trade, and landed alive in the Americas (SlaveVoyages,
// Trans-Atlantic Slave Trade Database estimates, 1501–1866)
export const SLAVE_CENTURY = [['1501–1600', 277506], ['1601–1700', 1875631], ['1701–1800', 6494619], ['1801–1866', 3873580]];
export const EMBARKED = 12521336, LANDED = 10702656;
export const SLAVE_FLAG = [["Portugal e Brasil", 5848266], ["Grã-Bretanha", 3259441], ['France', 1381404], ["Espanha e Uruguai", 1061524], ["os Países Baixos", 554336], ["os Estados Unidos", 305326], ["Dinamarca e o Báltico", 111040]];
export const LEGS = [
  { key: 'out', name: "Da Europa para a África", cargo: "tecidos, armas, ferro, aguardente", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "a Passagem do Meio", cargo: "africanos escravizados", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "as Américas para a Europa", cargo: "açúcar, tabaco, café, rum, algodão", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "De Luanda à Bahia", cargo: "africanos escravizados", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "Cuba", "Haiti", "Rep. Dominicana", "Jamaica", "Porto Rico", "Guiana", "Suriname") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "Portugal", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "Ambon", lon: 128.18, lat: -3.7, text: "o primeiro forte da VOC, tomado dos portugueses: cravo-da-índia" },
  { key: 'batavia', y: 1619, name: "Batávia", lon: 106.83, lat: -6.13, text: "Jan Pieterszoon Coen funda a sede asiática da VOC" },
  { key: 'zeelandia', y: 1624, name: "Forte Zeelandia", lon: 120.16, lat: 23.0, text: "uma base holandesa em Taiwan (perdida em 1662)" },
  { key: 'dejima', y: 1641, name: "Dejima", lon: 129.87, lat: 32.74, text: "os únicos europeus autorizados a comerciar com o Japão" },
  { key: 'malacca', y: 1641, name: "Malaca", lon: 102.25, lat: 2.19, text: "tomado dos portugueses: o estreito para a China" },
  { key: 'cape', y: 1652, name: "Cidade do Cabo", lon: 18.42, lat: -33.92, text: "o posto de Jan van Riebeeck para abastecer as frotas" },
  { key: 'colombo', y: 1656, name: "Colombo", lon: 79.86, lat: 6.93, text: "tomado dos portugueses: a canela do Ceilão" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "O comércio do Báltico", short: "grãos e madeira de Danzig", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "De Amsterdã ao Cabo", short: "de ida até o Cabo", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "A rota de Brouwer para Batávia", short: "para o leste, nos ventos de oeste", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "De Batávia a Dejima", short: "para o Japão", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "De Batávia a Malaca e ao Ceilão", short: "para o Ceilão", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "Amsterdã", text: "a Companhia Holandesa das Índias Orientais (VOC) recebe sua carta" }, { y: DUTCH.munster, name: "Münster", text: "A Espanha reconhece a República Holandesa" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "Rossilhão", treaty: "Tratado dos Pireneus", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "Artois", treaty: "Tratado dos Pireneus", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "Lille e a Flandres francesa", treaty: "Tratado de Aix-la-Chapelle", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "Cambrai e Valenciennes", treaty: "Tratado de Nimega", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "Franco-Condado", treaty: "Tratado de Nimega", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "Lorena", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "Córsega", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "Saboia", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "Nice", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "a Guerra da Devolução", treaty: "Aix-la-Chapelle, 1668", foes: ['Spain', "Bélgica"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "a Guerra da Holanda", treaty: "Nimega, 1678", foes: ['Netherlands', 'Spain', "Bélgica", "Áustria", "Tchéquia"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "a Guerra dos Nove Anos", treaty: "Ryswick, 1697", foes: ['Netherlands', 'United Kingdom', 'Spain', "Bélgica", "Áustria", "Tchéquia"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "a Guerra de Sucessão Espanhola", treaty: "Utrecht, 1713, e Rastatt, 1714", foes: ['Netherlands', 'United Kingdom', "Áustria", "Tchéquia", "Portugal"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "12 de setembro", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}: ${g.name} para a França` })), { y: STRASBOURG.y, text: "A França toma Estrasburgo" },
  { y: VIENNA.y, text: "Os otomanos são derrotados em Viena" }, { y: 1697, text: "Tratado de Ryswick: a França fica com Estrasburgo" }, { y: UTRECHT.y, text: "Paz de Utrecht: Filipe V fica com a Espanha, sem jamais uni-la à França" }].sort((a, b) => a.y - b.y);
export const balAt = y => latest(BAL_EVENTS, y);
export const MILITARY = { gustavus: [1611, 1632], breitenfeld: 1631, vauban: [1633, 1707] };

// ---------- 3.7 Versailles: the king's court, his intendants and his army ----------
export const VERSAILLES = { court: 1682, mirrors: 357, hall: [1678, 1684] };
export const HUGUENOTS = 200000;   // who left France after 1685: estimates run from about 150,000 to over 200,000
export const PETER = { born: 1672, tsar: 1682, sole: 1696, embassy: [1697, 1698], beards: 1698, stPete: 1703, poltava: 1709, capital: 1712, senate: 1711, synod: 1721, nystad: 1721, emperor: 1721, ranks: 1722, ranksN: 14, academy: 1724, died: 1725 };
export const CATHERINE = { from: 1762, to: 1796, pugachev: [1773, 1775], charter: 1785 };
export const HOHENZOLLERN = { elector: [1640, 1688], recess: 1653, kingdom: 1701, soldier: [1713, 1740], fred2: [1740, 1786], army1740: 80000 };
export const HABSBURG = { pragmatic: 1713, theresa: [1740, 1780], aix: 1748, sevenYears: [1756, 1763], diplomatic: 1756 };
// the court's round, in fractions of a run: nobles come in, intendants ride out and taxes come back
export const COURT = { provinces: 4, nobles: 10 };

// ---------- 3.8 the east, 1640 → 1795: Prussia (red), Russia (blue) and Austria (dark) grow; Poland-Lithuania is partitioned ----------
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "Áustria", "Tchéquia", "Eslovênia", "Eslováquia") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "Paz de Vestfália: a Pomerânia Ulterior para Brandemburgo", where: POMERANIA },
  { y: 1667, to: 'russia', text: "Trégua de Andrusovo: Smolensk, Kiev e a Ucrânia a leste do Dnieper para a Rússia", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "Tratado de Karlowitz: os otomanos cedem a Hungria e a Transilvânia", where: t => is(t, "Hungria", "Croácia") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "Tratado de Estocolmo: Estetino e o sul da Pomerânia sueca para a Prússia", where: STETTIN },
  { y: 1721, to: 'russia', text: "Tratado de Nystad: Estônia, Livônia, Ingria e parte da Carélia para a Rússia", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "Tratado de Berlim: Frederico II fica com a Silésia", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "Primeira Partilha: a Prússia Ocidental para a Prússia", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "Primeira Partilha: o leste da Bielorrússia e a Letgália para a Rússia", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "Primeira Partilha: a Galícia para a Áustria", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "A Rússia toma o litoral do Mar Negro e a Crimeia (1774–1792)", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "Segunda Partilha: Danzig, Toruń e a Grande Polônia para a Prússia", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "Segunda Partilha: o centro da Bielorrússia e a Ucrânia da margem direita para a Rússia", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "Terceira Partilha: Varsóvia para a Prússia", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "Terceira Partilha: Cracóvia e Lublin para a Áustria", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "Terceira Partilha: Lituânia, Curlândia e o resto para a Rússia; a Polônia desaparece", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "Prússia", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "Áustria", pal: 'dark' }, poland: { name: "Polônia-Lituânia", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "Frederico Guilherme, o Grande Eleitor, governa Brandemburgo-Prússia" }, { y: PETER.tsar, text: "Pedro I torna-se czar" },
  { y: HOHENZOLLERN.kingdom, text: "Frederico I é coroado rei na Prússia" }, { y: PETER.stPete, text: "Pedro funda São Petersburgo" }, { y: PETER.poltava, text: "Pedro derrota Carlos XII da Suécia em Poltava" },
  { y: 1740, text: "Frederico II invade a Silésia; guerra de sucessão de Maria Teresa" }, { y: CATHERINE.from, text: "Catarina II, a Grande, torna-se imperatriz" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "Primeira Partilha da Polônia" : s.y === 1793 ? "Segunda Partilha da Polônia" : s.y === 1795 ? "Terceira Partilha: a Polônia desaparece" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "São Petersburgo", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "Poltava", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "Königsberg", lon: 20.51, lat: 54.71, pal: 'red' },
];
