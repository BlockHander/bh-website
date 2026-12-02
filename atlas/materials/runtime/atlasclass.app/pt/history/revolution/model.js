// Revolution and the Constitution, 1754–1800: every date, number and name the pages, figure, readout, plates and
// questions use. Pure functions of the clock; each scene has a run (seconds) and every loop closes on itself.
// Dates are decimal years (yr(1776, 7, 4)); places are [lon, lat].
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const yr = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
// a decimal year back to a month and year ('June 1788')
export const monthOf = y => `${MON[Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
export const fmt = n => n.toLocaleString('en-US');
// the step of a list [[date, …], …] in force at time y (the last one begun)
export const at = (list, y) => { let s = null; for (const e of list) if (y >= e[0]) s = e; return s; };
// a path of keyframes [[year, lon, lat], …] at year y: [lon, lat], or null outside it
export function along(keys, y) {
  if (y < keys[0][0] || y > keys[keys.length - 1][0]) return null;
  for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) {
    const [a, b] = [keys[i - 1], keys[i]], u = b[0] > a[0] ? smooth(0, 1, (y - a[0]) / (b[0] - a[0])) : 1;
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  }
  return [keys[keys.length - 1][1], keys[keys.length - 1][2]];
}

// ---------- page 0, the cover: Franklin's “Join, or Die” (Pennsylvania Gazette, May 9, 1754) ----------
// the woodcut's eight pieces, head to tail (Delaware went with Pennsylvania; Georgia was left off)
export const SNAKE = { date: "9 de maio de 1754", paper: "Pennsylvania Gazette", run: 14,
  parts: ['N.E.', 'N.Y.', 'N.J.', 'P.', 'M.', 'V.', 'N.C.', 'S.C.'],
  names: ["Nova Inglaterra", "Nova York", "Nova Jersey", "Pensilvânia", "Maryland", "Virgínia", "Carolina do Norte", "Carolina do Sul"] };
export const snakeU = c => frac(c / SNAKE.run);
// piece k (0 the head) joins in turn from the head down, and comes apart again tail first: 0 cut apart, 1 joined
export const snakePiece = (c, k) => { const u = snakeU(c); return smooth(0.1 + 0.045 * k, 0.32 + 0.045 * k, u) * (1 - smooth(0.8 + 0.012 * (7 - k), 0.9 + 0.012 * (7 - k), u)); };
export const snakeJoin = c => Math.min(...SNAKE.parts.map((_, k) => snakePiece(c, k)));   // the whole snake: joined only when every piece is
// the chapter's arc in one table (page 0)
export const ARC = [
  ['1754–1763', "Guerra dos Sete Anos: a Grã-Bretanha expulsa a França da América do Norte"],
  ['1763–1775', "A Grã-Bretanha tributa e policia suas colônias; os colonos resistem"],
  ['1775–1783', "Guerra de Independência; independência declarada em 1776"],
  ['1781–1789', "os Artigos da Confederação"],
  ['1787–1791', "a Constituição escrita, ratificada e emendada (a Declaração de Direitos)"],
  ['1789–1800', "Washington e Adams constroem o novo governo; os primeiros partidos"],
];

// ---------- 3.2 the Seven Years' War in North America ----------
// claims are drawn by rules over the map's tiles (world.js), along these two lines. The divide is approximate: the
// Appalachian crest, which the Proclamation of 1763 made the limit of settlement.
export const DIVIDE = [[30.5, -82.2], [32.0, -82.9], [33.5, -83.5], [34.8, -83.3], [36.0, -82.0], [37.2, -80.6], [38.6, -79.6], [40.0, -78.7],
  [41.0, -77.6], [42.0, -76.0], [43.0, -74.8], [44.0, -73.6], [45.0, -71.6], [45.6, -70.5], [46.3, -69.4], [47.5, -68.0]];   // [lat, lon]
export const MISSISSIPPI = [[29.0, -89.3], [30.0, -91.2], [31.0, -91.6], [33.0, -91.1], [35.0, -90.1], [37.0, -89.2], [39.0, -90.4], [41.0, -91.0],
  [43.0, -91.2], [45.0, -92.9], [47.2, -95.2], [53, -95.2]];
export const lonAt = (line, lat) => {
  if (lat <= line[0][0]) return line[0][1];
  for (let i = 1; i < line.length; i++) if (lat <= line[i][0]) { const [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]); }
  return line[line.length - 1][1];
};
export const SYW = { from: yr(1754, 5, 1), to: yr(1763, 12, 1), run: 40,
  debt: [75, 130],           // British national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133)
  troops: 10000,             // the standing army Britain kept in North America after 1763
};
export const sywYear = c => sweep(c, SYW.from, SYW.to, SYW.run);
// when territory changed hands (for the tiles that did)
export const TRANSFER = { louisbourg: yr(1758, 7, 26), duquesne: yr(1758, 11, 25), niagara: yr(1759, 7, 26), quebec: yr(1759, 9, 13),
  montreal: yr(1760, 9, 8), fontainebleau: yr(1762, 11, 3), paris: yr(1763, 2, 10), proclamation: yr(1763, 10, 7) };
// where each transfer spread from (the tiles that changed hands turn over outward from here): [lon, lat]
export const TRANSFER_AT = { louisbourg: [-60.0, 45.9], duquesne: [-80.0, 40.44], niagara: [-79.06, 43.26], quebec: [-71.21, 46.81], montreal: [-73.57, 45.5],
  fontainebleau: [-90.07, 29.95], paris: [-80.0, 40.44] };
// British campaigns drawn on the map: [lon, lat] waypoints; set out (from), arrive, and the end (a defeat, a surrender)
export const CAMPAIGNS = [
  { name: "Braddock, 1755", kind: 'army', from: yr(1755, 5, 29), arrive: yr(1755, 7, 9), to: yr(1755, 7, 9),            // from Fort Cumberland to the Monongahela
    pts: [[-78.76, 39.65], [-79.2, 39.8], [-79.6, 40.1], [-79.87, 40.41]] },
  { name: "Forbes, 1758", kind: 'army', from: yr(1758, 7, 1), arrive: yr(1758, 11, 25), to: yr(1758, 11, 25),           // (about) Carlisle, Raystown, Loyalhanna, the forks of the Ohio
    pts: [[-77.19, 40.2], [-78.5, 40.02], [-79.24, 40.24], [-80.0, 40.44]] },
  { name: "Wolfe, 1759", kind: 'ship', from: yr(1759, 6, 4), arrive: yr(1759, 6, 27), to: yr(1759, 9, 13),             // Louisbourg up the St. Lawrence to Quebec; the siege to September 13
    pts: [[-60.0, 45.9], [-60.4, 47.2], [-64.3, 49.1], [-67.6, 48.9], [-70.0, 47.6], [-71.21, 46.81]] },
  { name: "Amherst, 1760", kind: 'army', from: yr(1760, 8, 10), arrive: yr(1760, 9, 6), to: TRANSFER.montreal,          // Oswego down the St. Lawrence to Montreal
    pts: [[-76.51, 43.46], [-75.8, 44.3], [-74.8, 44.95], [-73.57, 45.5]] },
];
export const SYW_EVENTS = [
  [yr(1754, 5, 28), "Jumonville Glen e Fort Necessity", -79.6, 39.85, "A milícia da Virgínia, sob o jovem George Washington, embosca um grupo francês (28 de maio); os franceses o forçam a entregar Fort Necessity (3 de julho). A guerra começa."],
  [yr(1754, 6, 19), "Congresso de Albany", -73.76, 42.65, "Sete colônias se reúnem; o Plano de União de Albany, de Franklin, para um conselho comum, é rejeitado por todas as assembleias coloniais e pela Grã-Bretanha."],
  [yr(1755, 7, 9), "Derrota de Braddock", -79.87, 40.41, "Forças francesas e indígenas põem em debandada o exército britânico do general Braddock perto de Fort Duquesne."],
  [TRANSFER.louisbourg, "Louisbourg", -60.0, 45.9, "Os britânicos tomam a fortaleza francesa na ilha do Cabo Bretão (julho de 1758), abrindo o São Lourenço."],
  [TRANSFER.duquesne, "Fort Duquesne", -80.0, 40.44, "Os franceses abandonam o forte na confluência do Ohio; os britânicos o reconstroem como Fort Pitt."],
  [TRANSFER.quebec, "Quebec", -71.21, 46.81, "Wolfe derrota Montcalm nas Planícies de Abraão (13 de setembro de 1759); Quebec se rende."],
  [TRANSFER.montreal, "Montreal", -73.57, 45.5, "Montreal se rende (setembro de 1760): a Nova França cai para a Grã-Bretanha."],
  [TRANSFER.paris, "Tratado de Paris", null, null, "A França cede à Grã-Bretanha o Canadá e suas terras a leste do Mississippi; a Espanha cede à Grã-Bretanha a Flórida. A França já havia entregado à Espanha a Louisiana a oeste do rio, e Nova Orleans (1762)."],
  [yr(1763, 5, 7), "Guerra de Pontiac", -83.05, 42.33, "Pontiac (ottawa) e nações aliadas atacam fortes britânicos em torno dos Grandes Lagos, a partir de maio de 1763."],
  [TRANSFER.proclamation, "Proclamação de 1763", null, null, "A Coroa proíbe o povoamento colonial a oeste do divisor de águas dos Apalaches."],
];

// ---------- 3.3 taxation without representation: the acts and the answers, 1763–1775 ----------
// kind: 'act' a British measure (red), 'resp' a colonial response (blue)
export const ACTS = [
  { key: 'sugar', y: yr(1764, 4, 5), kind: 'act', name: "Lei do Açúcar", note: "reduziu a taxa sobre o melaço estrangeiro de 6 para 3 pence por galão, mas passou a aplicá-la; contrabandistas julgados em tribunais de vice-almirantado, sem júri" },
  { key: 'stamp', y: yr(1765, 3, 22), kind: 'act', name: "Lei do Selo", note: "um imposto direto sobre papel impresso: jornais, documentos legais, licenças, baralhos; em vigor a partir de 1 de novembro de 1765" },
  { key: 'stampcongress', y: yr(1765, 10, 7), kind: 'resp', name: "Congresso da Lei do Selo", note: "nove colônias; sua Declaração de Direitos e Queixas (19 de outubro) negou que o Parlamento pudesse tributá-las" },
  { key: 'declaratory', y: yr(1766, 3, 18), kind: 'act', name: "Revogação; Lei Declaratória", note: "a Lei do Selo foi revogada, no mesmo dia em que o Parlamento declarou poder obrigar as colônias “em todos os casos”" },
  { key: 'townshend', y: yr(1767, 6, 29), kind: 'act', name: "Leis Townshend", note: "taxas sobre vidro, chumbo, tinta, papel e chá importados, para pagar governadores e juízes reais" },
  { key: 'boycott', y: yr(1768, 8, 1), kind: 'resp', name: "Não importação", note: "acordos de comerciantes para não importar produtos britânicos; as Filhas da Liberdade fiam tecido caseiro" },
  { key: 'massacre', y: yr(1770, 3, 5), kind: 'resp', name: "Massacre de Boston", note: "soldados atiram contra uma multidão: cinco mortos, entre eles Crispus Attucks" },
  { key: 'committees', y: yr(1772, 11, 2), kind: 'resp', name: "Comitês de Correspondência", note: "o comitê de Boston (1772), depois os intercoloniais (1773): as notícias e os planos das colônias, compartilhados" },
  { key: 'tea', y: yr(1773, 12, 16), kind: 'resp', name: "Festa do Chá de Boston", note: "342 caixas de chá da Companhia das Índias Orientais jogadas no porto de Boston" },
  { key: 'coercive', y: yr(1774, 3, 31), kind: 'act', name: "Leis Coercitivas", note: "o porto de Boston fechado; o governo da carta de Massachusetts reduzido; julgamentos de oficiais transferidos; tropas alojadas" },
  { key: 'continental', y: yr(1774, 9, 5), kind: 'resp', name: "Primeiro Congresso Continental", note: "doze colônias (sem a Geórgia); a Associação Continental: um boicote imposto por comitês locais" },
  { key: 'lexington', y: yr(1775, 4, 19), kind: 'resp', name: "Lexington e Concord", note: "a milícia enfrenta tropas britânicas enviadas para apreender armas: a guerra começa" },
];
export const TAX = { from: 1763.6, to: 1775.7, run: 30, chests: 342, killed: 5, sugarOld: 6, sugarNew: 3, colonies: 9,
  soldiers: 8 };   // the soldiers of the 29th Regiment under Captain Preston who fired on King Street (all eight tried; two convicted of manslaughter)
export const taxYear = c => TAX.from + (TAX.to - TAX.from) * smooth(0.02, 0.86, frac(c / TAX.run));

// ---------- 3.4 the ideas: Common Sense and the Declaration ----------
export const PRESS = { run: 10, pulls: 5,                       // pulls of the press per loop
  cs: { date: "10 de janeiro de 1776", pages: 47, claim: 120000, claimMonths: 3, low: 75000 },   // Paine's claim; skeptics' upper limit (Loughran 2007, Raphael 2013)
  dunlap: { date: "4–5 de julho de 1776", printed: 200, survive: 26 },   // the first printing of the Declaration: about 200 broadsides (Library of Congress)
  books: [["Locke", "Dois Tratados sobre o Governo", 1689], ["Montesquieu", "O Espírito das Leis", 1748], ['Paine', "Common Sense", 1776]] };
export const pressU = c => frac(c / PRESS.run * PRESS.pulls);   // within one pull
export const pulls = c => Math.floor(c / PRESS.run * PRESS.pulls);
export const DECL = { adopted: "4 de julho de 1776", lee: "2 de julho de 1776", grievances: 27 };

// ---------- 3.5 the Revolutionary War, 1775–1781 ----------
export const WAR = { from: yr(1775, 4, 1), to: yr(1781, 11, 10), run: 64,
  yorktown: { surrendered: 8000 },        // Cornwallis's soldiers and sailors, October 19, 1781, about (7,087 officers and men, with ~900 seamen)
  valley: { died: 2000, of: 12000 },      // deaths at Valley Forge, winter 1777–78 (NPS: “almost 2,000”)
  charleston: 5000,                       // Patriots captured at Charleston, May 1780 (about)
  loyalists: [60000, 80000],              // Loyalists who left the United States (estimates; Jasanoff 2011: ~60,000 with 15,000 enslaved people)
};
export const warYear = c => sweep(c, WAR.from, WAR.to, WAR.run);
// British-held ground: [name, lon, lat, radius°, from, to]
export const OCCUPIED = [
  ["Boston", -71.06, 42.36, 0.32, WAR.from, yr(1776, 3, 17)],
  ["Nova York", -73.97, 40.72, 0.55, yr(1776, 8, 27), yr(1783, 11, 25)],
  ["Newport", -71.31, 41.49, 0.28, yr(1776, 12, 8), yr(1779, 10, 25)],
  ["Filadélfia", -75.16, 39.95, 0.42, yr(1777, 9, 26), yr(1778, 6, 18)],
  ["Geórgia", -81.6, 32.4, 1.25, yr(1778, 12, 29), yr(1782, 7, 11)],
  ["Charleston", -79.93, 32.78, 0.6, yr(1780, 5, 12), yr(1782, 12, 14)],
  ["Interior da Carolina do Sul", -80.9, 34.2, 1.25, yr(1780, 6, 1), yr(1781, 6, 15)],
  ["Virgínia", -76.6, 37.15, 0.5, yr(1781, 5, 20), yr(1781, 10, 19)],
];
export const occupiedAt = (lon, lat, y) => OCCUPIED.some(([, a, b, r, f, t]) => y >= f && y < t && Math.hypot((lon - a) * Math.cos(lat * Math.PI / 180), lat - b) < r);
export const BATTLES = [
  [yr(1775, 4, 19), "Lexington e Concord", -71.32, 42.46],
  [yr(1775, 5, 10), "Ticonderoga", -73.39, 43.84],
  [yr(1775, 6, 17), "Bunker Hill", -71.06, 42.38],
  [yr(1775, 12, 31), "Quebec", -71.21, 46.81],
  [yr(1776, 8, 27), "Long Island", -73.95, 40.64],
  [yr(1776, 12, 26), "Trenton", -74.76, 40.22],
  [yr(1777, 9, 11), "Brandywine", -75.59, 39.88],
  [yr(1777, 10, 17), "Saratoga", -73.64, 43.01],
  [yr(1777, 12, 19), "Valley Forge", -75.45, 40.1],
  [yr(1778, 6, 28), "Monmouth", -74.32, 40.26],
  [yr(1778, 12, 29), "Savannah", -81.09, 32.08],
  [yr(1780, 5, 12), "Charleston", -79.93, 32.78],
  [yr(1780, 8, 16), "Camden", -80.6, 34.25],
  [yr(1780, 10, 7), "Kings Mountain", -81.39, 35.14],
  [yr(1781, 1, 17), "Cowpens", -81.82, 35.14],
  [yr(1781, 3, 15), "Guilford Courthouse", -79.84, 36.13],
  [yr(1781, 9, 5), "os Capes (naval)", -75.85, 36.95],
  [yr(1781, 10, 19), "Yorktown", -76.51, 37.24],
];
export const WAR_NOTES = [
  [WAR.from, "Lexington e Concord: a guerra começa"],
  [yr(1775, 6, 17), "Bunker Hill; Washington assume o comando em Cambridge"],
  [yr(1776, 3, 17), "os britânicos deixam Boston"],
  [yr(1776, 7, 4), "independência declarada"],
  [yr(1776, 8, 27), "Long Island: Howe toma Nova York"],
  [yr(1776, 12, 26), "Trenton: Washington atravessa o Delaware"],
  [yr(1777, 9, 26), "Howe toma a Filadélfia"],
  [yr(1777, 10, 17), "Saratoga: Burgoyne se rende"],
  [yr(1777, 12, 19), "inverno em Valley Forge"],
  [yr(1778, 2, 6), "aliança com a França"],
  [yr(1778, 6, 18), "os britânicos deixam a Filadélfia"],
  [yr(1778, 12, 29), "a estratégia sulista: Savannah tomada"],
  [yr(1780, 5, 12), "Charleston cai"],
  [yr(1780, 10, 7), "Kings Mountain"],
  [yr(1781, 1, 17), "Cowpens"],
  [yr(1781, 5, 20), "Cornwallis marcha para a Virgínia"],
  [yr(1781, 8, 19), "Washington e Rochambeau marcham para o sul"],
  [yr(1781, 9, 5), "a frota francesa controla a Chesapeake"],
  [yr(1781, 10, 19), "Cornwallis se rende em Yorktown"],
];
// armies and fleets: keyframes [year, lon, lat]
export const MOVES = {
  washington: [[WAR.from, -71.12, 42.38], [yr(1776, 3, 17), -71.12, 42.38], [yr(1776, 4, 13), -73.98, 40.76], [yr(1776, 9, 15), -73.98, 40.8], [yr(1776, 10, 28), -73.76, 41.03],
    [yr(1776, 11, 25), -74.4, 40.55], [yr(1776, 12, 10), -74.95, 40.2], [yr(1776, 12, 26), -74.76, 40.22], [yr(1777, 1, 6), -74.48, 40.8], [yr(1777, 7, 20), -74.48, 40.8],
    [yr(1777, 9, 11), -75.59, 39.88], [yr(1777, 10, 4), -75.18, 40.05], [yr(1777, 12, 19), -75.45, 40.1], [yr(1778, 6, 19), -75.45, 40.1], [yr(1778, 6, 28), -74.32, 40.26],
    [yr(1778, 8, 10), -73.96, 41.39], [yr(1781, 8, 19), -73.96, 41.39], [yr(1781, 9, 2), -75.16, 39.95], [yr(1781, 9, 9), -76.08, 39.55], [yr(1781, 9, 26), -76.7, 37.27], [WAR.to, -76.55, 37.2]],
  howe: [[WAR.from, -71.06, 42.36], [yr(1776, 3, 17), -71.06, 42.36], [yr(1776, 4, 10), -65.2, 43.6], [yr(1776, 6, 10), -65.2, 43.6], [yr(1776, 7, 3), -74.1, 40.58],
    [yr(1776, 9, 15), -73.98, 40.76], [yr(1777, 7, 23), -73.98, 40.72], [yr(1777, 8, 5), -74.0, 38.6], [yr(1777, 8, 25), -75.85, 39.55], [yr(1777, 9, 11), -75.59, 39.88],
    [yr(1777, 9, 26), -75.16, 39.95], [yr(1778, 6, 18), -75.16, 39.95], [yr(1778, 6, 28), -74.32, 40.26], [yr(1778, 7, 6), -73.98, 40.72], [WAR.to, -73.98, 40.72]],
  burgoyne: [[yr(1777, 6, 13), -73.3, 45.2], [yr(1777, 7, 6), -73.39, 43.84], [yr(1777, 7, 30), -73.58, 43.27], [yr(1777, 9, 19), -73.64, 43.01], [yr(1777, 10, 17), -73.64, 43.01]],
  cornwallis: [[yr(1780, 5, 12), -79.93, 32.78], [yr(1780, 8, 16), -80.6, 34.25], [yr(1780, 9, 26), -80.84, 35.23], [yr(1781, 1, 10), -81.0, 34.9], [yr(1781, 3, 15), -79.84, 36.13],
    [yr(1781, 4, 7), -77.94, 34.23], [yr(1781, 5, 20), -77.4, 37.22], [yr(1781, 8, 2), -76.51, 37.24], [yr(1781, 10, 19), -76.51, 37.24]],
  greene: [[yr(1780, 12, 2), -80.84, 35.23], [yr(1781, 2, 14), -79.6, 36.55], [yr(1781, 3, 15), -79.84, 36.13], [yr(1781, 4, 25), -80.6, 34.27], [yr(1781, 9, 8), -80.06, 33.4], [WAR.to, -80.06, 33.4]],
  rochambeau: [[yr(1780, 7, 11), -71.31, 41.49], [yr(1781, 6, 10), -71.31, 41.49], [yr(1781, 7, 6), -73.85, 41.1], [yr(1781, 8, 19), -73.85, 41.1], [yr(1781, 9, 3), -75.2, 39.9],
    [yr(1781, 9, 10), -76.1, 39.5], [yr(1781, 9, 26), -76.78, 37.3], [WAR.to, -76.6, 37.22]],
  degrasse: [[yr(1781, 8, 15), -70.5, 32.2], [yr(1781, 8, 30), -76.0, 36.98], [WAR.to, -76.0, 36.98]],
  graves: [[yr(1781, 8, 31), -73.8, 40.3], [yr(1781, 9, 5), -75.6, 36.92], [yr(1781, 9, 13), -74.6, 37.8], [yr(1781, 9, 20), -73.9, 40.35], [WAR.to, -73.9, 40.35]],
};

// ---------- 3.6 the Revolution's ideals at home: slavery ended in the North, state by state ----------
// year it was abolished or put on a path to abolition, and how (Vermont was not yet a state)
export const ABOLITION = [
  ['VT', yr(1777, 7, 8), "constituição de 1777 (adultos)"],
  ['PA', yr(1780, 3, 1), "lei de abolição gradual"],
  ['MA', yr(1783, 4, 1), "decisões judiciais (casos Quock Walker, 1781–83)"],
  ['NH', yr(1783, 6, 1), "constituição interpretada como a extinguindo; a escravidão diminuiu"],
  ['CT', yr(1784, 3, 1), "lei de abolição gradual"],
  ['RI', yr(1784, 3, 1), "lei de abolição gradual"],
  ['NY', yr(1799, 3, 29), "lei de abolição gradual"],
  ['NJ', yr(1804, 2, 15), "lei de abolição gradual"],
];
export const ABOL = { from: 1776.0, to: 1805.0, run: 30, nwo: yr(1787, 7, 13), pa: yr(1780, 3, 1), ny: 1827 };
export const abolYear = c => sweep(c, ABOL.from, ABOL.to, ABOL.run);
export const SLAVE_STATES = ['DE', 'MD', 'VA', 'WV', 'KY', 'NC', 'TN', 'SC', 'GA'];
export const GLOBAL = [
  ["França", 1789, "Declaração dos Direitos do Homem e do Cidadão (agosto de 1789); Lafayette, veterano da guerra americana, a redigiu com os conselhos de Jefferson"],
  ['Haiti', 1791, "os escravizados de Saint-Domingue se rebelam (1791); Toussaint Louverture; independência em 1804, a primeira república negra"],
  ["América Latina", 1810, "movimentos de independência contra a Espanha, décadas de 1810 e 1820; Simón Bolívar"],
];

// ---------- 3.7 the Articles of Confederation and the western lands ----------
export const ARTICLES = { adopted: yr(1777, 11, 15), ratified: yr(1781, 3, 1), major: 9, amend: 13, states: 13, run: 20 };
export const STATES13 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
export const IMPOST = { rate: 5, year: 1781, refused: 'RI', refusedYear: 1782 };   // a 5% import duty for Congress; Rhode Island alone said no
// the loop: an amendment (needs 13) then an ordinary major measure (needs 9); k states vote yes in turn
export const artU = c => frac(c / ARTICLES.run);
export function artVote(c) {
  const u = artU(c), half = u < 0.5, v = half ? u / 0.5 : (u - 0.5) / 0.5;
  const need = half ? ARTICLES.amend : ARTICLES.major, cast = half ? 12 : ARTICLES.major;   // the impost: all but Rhode Island
  const k = Math.min(cast, Math.floor(smooth(0.05, 0.75, v) * (cast + 0.999)));
  return { half, v, need, cast, yes: k, kf: smooth(0.05, 0.75, v) * (cast + 0.999), done: v > 0.78, passed: k >= need };   // kf: the count, continuous
}
export const LAND = { year: 1785, township: 6, sections: 36, acres: 640, school: 16, price: 1, run: 20 };   // Land Ordinance, May 20, 1785
export const NWO = { date: "13 de julho de 1787", assembly: 5000, statehood: 60000, states: [3, 5] };
export const SHAYS = { from: yr(1786, 8, 29), armory: "25 de janeiro de 1787", place: "Springfield" };   // courts closed from August 1786; the attack on the federal arsenal

// ---------- 3.8 the Convention and ratification ----------
export const CONVENTION = { opened: "25 de maio de 1787", signed: "17 de setembro de 1787", delegates: 55, signers: 39, compromise: "16 de julho de 1787", slaveTrade: 1808 };
// the House as the Constitution first allotted it (Art. I, §2), until a census: 65 seats
export const HOUSE_1787 = { NH: 3, MA: 8, RI: 1, CT: 5, NY: 6, NJ: 4, PA: 8, DE: 1, MD: 6, VA: 10, NC: 5, SC: 5, GA: 3 };
export const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
// ratification: [state, date, yes, no] (Documentary History of the Ratification; NARA)
export const RATIFY = [
  ['DE', yr(1787, 12, 7), 30, 0], ['PA', yr(1787, 12, 12), 46, 23], ['NJ', yr(1787, 12, 18), 38, 0], ['GA', yr(1788, 1, 2), 26, 0],
  ['CT', yr(1788, 1, 9), 128, 40], ['MA', yr(1788, 2, 6), 187, 168], ['MD', yr(1788, 4, 28), 63, 11], ['SC', yr(1788, 5, 23), 149, 73],
  ['NH', yr(1788, 6, 21), 57, 47], ['VA', yr(1788, 6, 25), 89, 79], ['NY', yr(1788, 7, 26), 30, 27], ['NC', yr(1789, 11, 21), 194, 77], ['RI', yr(1790, 5, 29), 34, 32],
];
export const RATIFY_DAY = ["7 de dezembro de 1787", "12 de dezembro de 1787", "18 de dezembro de 1787", "2 de janeiro de 1788", "9 de janeiro de 1788", "6 de fevereiro de 1788", "28 de abril de 1788",
  "23 de maio de 1788", "21 de junho de 1788", "25 de junho de 1788", "26 de julho de 1788", "21 de novembro de 1789", "29 de maio de 1790"];
// refusals before they ratified: North Carolina's first convention adjourned without ratifying; Rhode Island's voters rejected it
export const REFUSED = { NC: yr(1788, 8, 2), RI: yr(1788, 3, 24) };
export const RAT = { from: yr(1787, 11, 15), to: yr(1790, 7, 1), run: 36, needed: 9, inForce: "4 de março de 1789", billProposed: "25 de setembro de 1789", billRatified: "15 de dezembro de 1791" };
export const ratYear = c => sweep(c, RAT.from, RAT.to, RAT.run);
export const ratifiedBy = y => RATIFY.filter(r => y >= r[1]).length;
export const FEDERALIST = { essays: 85, hamilton: 51, madison: 29, jay: 5, from: 1787, to: 1788 };

// ---------- 3.9 the Constitution: the House as first apportioned by the census, the Senate, the checks ----------
// 1790 census, total and enslaved, by the states of 1792 (Massachusetts with Maine; Census Bureau)
export const CENSUS_1790 = {
  NH: [141885, 158], MA: [475327, 0], RI: [68825, 948], CT: [237946, 2764], VT: [85539, 0], NY: [340120, 21324], NJ: [184139, 11423], PA: [434373, 3737],
  DE: [59094, 8887], MD: [319728, 103036], VA: [747610, 292627], KY: [73677, 12430], NC: [393751, 100572], SC: [249073, 107094], GA: [82548, 29264],
};
export const RATIO = 33000;                                       // one representative per 33,000 (Apportionment Act of 1792)
export const fedPop = ([tot, sl]) => tot - sl + 0.6 * sl;          // free persons and three-fifths of “all other Persons”
export const SEATS = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, p]) => [s, Math.floor(fedPop(p) / RATIO)]));
export const SEATS_FREE = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, [t, sl]]) => [s, Math.floor((t - sl) / RATIO)]));   // had the enslaved not been counted
export const EXTRA = Object.fromEntries(Object.keys(SEATS).map(s => [s, SEATS[s] - SEATS_FREE[s]]));
export const HOUSE_1792 = sum(SEATS), EXTRA_ALL = sum(EXTRA), SENATE_1792 = 2 * Object.keys(SEATS).length;
export const CHECKS = [
  ['veto', "o Presidente pode vetar um projeto de lei", 'exec', 'legis'],
  ['override', "o Congresso pode derrubar um veto por dois terços das duas casas", 'legis', 'exec'],
  ['nominate', "o Presidente indica os juízes", 'exec', 'jud'],
  ['confirm', "o Senado os confirma ou rejeita (e ratifica tratados por dois terços)", 'legis', 'jud'],
  ['impeach', "a Câmara faz o impeachment e o Senado julga o Presidente ou os juízes", 'legis', 'exec'],
  ['review', "os tribunais podem anular leis (controle judicial; afirmado em Marbury v. Madison, 1803)", 'jud', 'legis'],
];
export const CON = { run: 24, override: '2/3', amend: ["2/3 das duas casas", "3/4 dos estados"], justices: 6 };
export const checkAt = c => Math.floor(frac(c / CON.run) * CHECKS.length);

// ---------- 3.10 shaping a new republic: Hamilton's plan, and the 1790s ----------
// Report on the Public Credit (January 1790), $ millions (rounded)
export const DEBT = { foreign: 12, domestic: 40, state: 25, assumed: 21.5, run: 18 };
export const DEBT_ALL = DEBT.foreign + DEBT.domestic + DEBT.state;
export const BANK = { chartered: "25 de fevereiro de 1791", years: 20, capital: 10, gov: 2 };   // the Bank of the United States
export const WHISKEY = { excise: 1791, rising: 1794, militia: 12950 };
export const debtU = c => frac(c / DEBT.run);
export const NEUTRAL = { proclamation: "22 de abril de 1793", jay: 1794, jaySenate: [20, 10], pinckney: 1795, farewell: "19 de setembro de 1796", xyz: 1797, alien: 1798, naturalize: [5, 14] };
export const ELECTION_1796 = [["Adams", 71], ["Jefferson", 68], ["Thomas Pinckney", 59], ["Burr", 30]];
export const ELECTION_1800 = [["Jefferson", 73], ["Burr", 73], ["Adams", 65], ["C. C. Pinckney", 64], ["Jay", 1]];
export const HOUSE_BALLOTS = 36;                                   // the House chose Jefferson on its 36th ballot, February 17, 1801

// ---------- 3.11 an American identity: a Federal-style building, and the books ----------
export const BANKHALL = { done: 1797, city: "Filadélfia", columns: 6, run: 18 };   // the First Bank of the United States
export const BUILD = [[0, "os degraus"], [0.14, "as paredes"], [0.3, "seis colunas"], [0.46, "o entablamento"], [0.58, "o frontão"], [0.7, "concluído, 1797"]];
export const identU = c => frac(c / BANKHALL.run);
export const WORKS = [
  ["Crèvecoeur", "Letters from an American Farmer", 1782, "“O que é, então, o americano, esse homem novo?”"],
  ["Noah Webster", "a “cartilha de capa azul”", 1783, "ortografia americana, para escolas americanas"],
  ["Charles Brockden Brown", "Wieland", 1798, "um romance gótico americano"],
];
export const PEALE = 1789;

// ---------- 3.12 movement in the early republic, 1783–1800 ----------
export const WEST = { from: 1783.5, to: 1800.5, run: 40, peace: yr(1783, 9, 3), pinckney: yr(1795, 10, 27), greenville: yr(1795, 8, 3), jay: yr(1796, 6, 1),
  missionsBy1800: 18, missionsAll: 21, firstMission: 1769, lastMission: 1823 };
export const westYear = c => sweep(c, WEST.from, WEST.to, WEST.run);
export const ADMITTED = [['VT', yr(1791, 3, 4), "Vermont"], ['KY', yr(1792, 6, 1), "Kentucky"], ['TN', yr(1796, 6, 1), "Tennessee"]];
export const POP = { 1790: 3929214, 1800: 5308483 };                               // census totals (Census Bureau)
export const POP_W = { KY: [73677, 220955], TN: [35691, 105602] };                 // 1790 (TN: the Southwest Territory), 1800
export const ENSLAVED = { 1790: 697681, 1800: 893602 };
// the Greenville line: the land the western confederacy ceded (most of present Ohio), [lon, lat]
export const GREENVILLE = [[-81.7, 41.5], [-81.4, 40.6], [-84.8, 40.4], [-85.2, 38.75], [-84.5, 39.1], [-82.6, 38.4], [-80.6, 40.6], [-80.52, 42.0]];
export const WEST_EVENTS = [
  [yr(1785, 1, 21), "Fort McIntosh", -80.3, 40.7, "tratados com nações do Ohio, rejeitados pela maioria delas"],
  [yr(1788, 4, 7), "Marietta", -81.45, 39.42, "o primeiro povoado sob a Portaria do Noroeste"],
  [yr(1790, 10, 22), "Derrota de Harmar", -85.14, 41.08, "a Confederação Ocidental derrota um exército dos EUA em Kekionga"],
  [yr(1791, 11, 4), "Derrota de St. Clair", -84.78, 40.41, "Little Turtle (miami) e Blue Jacket (shawnee) destroem o exército de St. Clair: cerca de 1,600 homens"],
  [yr(1793, 6, 1), "o descaroçador de algodão", -81.2, 32.1, "o descaroçador de Eli Whitney (patenteado em 1794) torna o algodão de terras altas lucrativo: a escravidão avança para o interior"],
  [yr(1794, 8, 20), "Fallen Timbers", -83.69, 41.55, "Anthony Wayne derrota a confederação; os britânicos em Fort Miamis lhe fecham os portões"],
  [yr(1794, 8, 1), "Rebelião do Uísque", -80.1, 40.2, "agricultores do oeste da Pensilvânia se rebelam contra o imposto sobre o uísque"],
  [WEST.greenville, "Tratado de Greenville", -84.63, 40.1, "a confederação cede a maior parte do atual Ohio"],
  [WEST.pinckney, "Tratado de Pinckney", -90.07, 29.95, "a Espanha abre o Mississippi e o porto de Nova Orleans aos americanos; fronteira em 31°N"],
  [yr(1798, 4, 7), "Território do Mississippi", -90.5, 32.3, "organizado pelo Congresso, com a escravidão permitida"],
];
// Spain's missions in Alta California founded by 1800 (Serra founded the first nine)
export const MISSIONS = [
  ["San Diego", 1769, -117.11, 32.78], ["San Carlos (Carmel)", 1770, -121.92, 36.54], ["San Antonio", 1771, -121.25, 36.01], ["San Gabriel", 1771, -118.11, 34.1],
  ["San Luis Obispo", 1772, -120.66, 35.28], ["São Francisco", 1776, -122.43, 37.76], ["San Juan Capistrano", 1776, -117.66, 33.5], ["Santa Clara", 1777, -121.94, 37.35],
  ["San Buenaventura", 1782, -119.3, 34.28], ["Santa Barbara", 1786, -119.71, 34.44], ["La Purísima", 1787, -120.42, 34.67], ["Santa Cruz", 1791, -122.03, 36.98],
  ["Soledad", 1791, -121.36, 36.4], ["San José", 1797, -121.92, 37.53], ["San Juan Bautista", 1797, -121.54, 36.85], ["San Miguel", 1797, -120.69, 35.75],
  ["San Fernando", 1797, -118.46, 34.27], ["San Luis Rey", 1798, -117.32, 33.23],
];
export const ROUTES = {
  wilderness: [[-79.4, 37.4], [-81.6, 36.7], [-83.68, 36.6], [-84.0, 37.2], [-84.5, 38.05]],          // Virginia → Cumberland Gap → Kentucky
  ohio: [[-80.0, 40.44], [-80.7, 39.95], [-81.45, 39.42], [-82.4, 38.6], [-83.4, 38.65], [-84.51, 39.1]],   // Pittsburgh → Marietta → Cincinnati
  tennessee: [[-80.2, 36.2], [-82.2, 36.3], [-83.9, 35.96], [-85.5, 36.1], [-86.78, 36.16]],           // North Carolina → Knoxville → Nashville
};
export const SPAIN_SOUTH = 31;            // the 1795 border; Spain had claimed up to about 32°28′N (the Yazoo strip)
export const YAZOO = 32.47;

// ---------- 3.13 continuity and change: population and events, 1750–1800 ----------
// British mainland colonies, then the United States (Historical Statistics, series Z 1; censuses of 1790 and 1800), millions
export const POPS = [[1750, 1.171], [1760, 1.594], [1770, 2.148], [1780, 2.780], [1790, 3.929], [1800, 5.308]];
export const popAt = y => {
  if (y <= POPS[0][0]) return POPS[0][1];
  for (let i = 1; i < POPS.length; i++) if (y <= POPS[i][0]) { const [a, b] = [POPS[i - 1], POPS[i]]; return a[1] * (b[1] / a[1]) ** ((y - a[0]) / (b[0] - a[0])); }
  return POPS[POPS.length - 1][1];
};
export const SYN = { from: 1754, to: 1800.9, run: 44 };
export const synYear = c => sweep(c, SYN.from, SYN.to, SYN.run);
export const SPANS = [[1754, 1763, "Guerra dos Sete Anos", 'red', 0], [1775, 1783, "Guerra de Independência", 'red', 0], [1781, 1789, "Artigos", 'blue', 1], [1789, 1800.9, "Constituição", 'blue', 1]];
export const SYN_EVENTS = [
  [1754.4, "Plano de Albany"], [1763.1, "Tratado de Paris; Proclamação"], [1765.2, "Lei do Selo"], [1770.2, "Massacre de Boston"], [1773.9, "Festa do Chá"],
  [1776.5, "Declaração de Independência"], [1777.8, "Saratoga"], [1781.8, "Yorktown"], [1783.7, "Tratado de Paris"], [1786.9, "Rebelião de Shays"],
  [1787.4, "Convenção Constitucional"], [1789.3, "Posse de Washington"], [1791.9, "Declaração de Direitos"], [1794.6, "Rebelião do Uísque"], [1795.6, "Greenville, Pinckney"],
  [1796.7, "Discurso de Despedida"], [1798.5, "Leis de Estrangeiros e Sedição"], [1800.9, "Jefferson eleito"],
];
