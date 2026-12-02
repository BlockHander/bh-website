// Origins of the African Diaspora, ~900 BCE–16th century: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s). The CED
// (AP African American Studies, effective Fall 2024, topics 1.1–1.11) sets the content; dates are Britannica's and
// UNESCO's unless noted. Regions drawn on the maps are schematic (the pages and plates say so).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const yearText = y => y < 0 ? `${Math.round(-y)} BCE` : `${Math.round(y)}${y < 1000 ? ' CE' : ''}`;
export const RUN = 30;   // every scene's loop, s

// ---------- 1.1 the discipline (CED 1.1; SF State: the strike ran Nov 1968 – Mar 1969) ----------
export const FIELD = { strike: 1968, sfsu: 1968, campus: [1965, 1972], colleges: 1000, ncbs: 1975, hunter: 1972 };

// ---------- 1.2 the landscape: the CED's five climate zones (EK 1.2.A.1), and the five rivers (EK 1.2.A.2) ----------
// AFRICA: the countries of the continent, so Arabia and southern Europe on the same map stay plain land
export const AFRICA = new Set(["Argélia", "Tunísia", 'Morocco', "Líbia", "Egito", "Saara Ocid.", "Mauritânia", "Mali", "Níger", "Chade", "Sudão", "Eritreia",
  "Senegal", "Burkina Faso", 'Ethiopia', "Gâmbia", 'Nigeria', "Camarões", 'Guinea-Bissau', "Guiné", "Djibuti", "Benin", "Sudão do Sul", "Somália", "Gana",
  "Togo", "Somalilândia", "Costa do Marfim", "Rep. Centro-Africana", "Serra Leoa", "Libéria", 'Kenya', "Rep. Dem. do Congo", "Uganda", "Congo", "Guiné Eq.",
  "Gabão", "São Tomé e Príncipe", "Ruanda", "Tanzânia", "Burundi", "Angola", "Zâmbia", "Malaui", 'Mozambique', 'Madagascar', 'Zimbabwe', 'Namibia',
  'Botswana', 'South Africa', 'eSwatini', "Lesoto"]);
const HORN = ["Somália", "Somalilândia", "Djibuti", "Eritreia"];
// the Sahel's edges, wavering a little with longitude rather than running dead straight
const N13 = t => 13.5 + 0.9 * Math.sin(t.lon * 0.31), N17 = t => 17.5 + 1.1 * Math.sin(t.lon * 0.23 + 1)
// a schematic of the zones by latitude and place (a climate map, much simplified): the first zone that claims a tile wins
export const ZONES = [
  { key: 'med', name: "Mediterrâneo", pal: 'dark', lift: 0.05, life: "cultivo de trigo, oliveiras e videiras; portos no Mediterrâneo",
    where: t => (['Morocco', "Argélia", "Tunísia", "Líbia"].includes(t.country) && t.lat >= 32.5) || (t.country === 'Morocco' && t.lat >= 30.5 && t.lon < -6.5) || (t.country === 'South Africa' && t.lon < 21 && t.lat < -32.5) },
  { key: 'forest', name: "floresta tropical", pal: 'blue', lift: 0.3, life: "cola (noz-de-cola) e inhame; ouro comercializado para o norte",
    where: t => (((t.lon - 19.5) / 11) ** 2 + ((t.lat - 0.3) / 5) ** 2 < 1) || (t.lat > 4 && t.lat < 8.3 && t.lon > -13.5 && t.lon < -1.5) || (t.lat > 4 && t.lat < 7 && t.lon > 3.5 && t.lon < 9.5) || (t.country === 'Madagascar' && t.lon > 48.6) },
  { key: 'desert', name: 'desert', pal: 'paper', lift: 0, life: "pastores nômades que se deslocam em busca de comida e água; sal comercializado para o sul",
    where: t => (t.lat >= N17(t) && !HORN.includes(t.country)) || (t.country === 'Namibia' && t.lon < 16.5) },
  { key: 'sahel', name: "semiárido (Sahel)", pal: 'base', lift: 0.08, life: "pastoreio; gado comercializado",
    where: t => (t.lat >= N13(t) && t.lat < N17(t)) || HORN.includes(t.country) || (t.country === 'Ethiopia' && t.lon > 42) || (t.country === 'Kenya' && t.lat > 1.5 && t.lon > 36.5)
      || t.country === 'Botswana' || t.country === 'Namibia' || (t.country === 'South Africa' && t.lon < 26 && t.lat > -32.5) },
  { key: 'savanna', name: "savana", pal: 'red', lift: 0.16, life: "cereais (milheto, sorgo) e gado", where: () => true },
];
export const zoneOf = t => AFRICA.has(t.country) ? ZONES.find(z => z.where(t)).key : null;
// every zone stands throughout; each in turn rises higher for a moment (a slot of the run), then settles: the loop closes
const ZSLOT = i => 0.1 + 0.18 * i;
const zPulse = (u, i) => smooth(ZSLOT(i) - 0.07, ZSLOT(i), u) * (1 - smooth(ZSLOT(i) + 0.06, ZSLOT(i) + 0.13, u));
export const zoneU = (c, i) => 0.6 + 0.4 * zPulse(frac(c / RUN), i);
export const zoneNow = c => { const u = frac(c / RUN); let k = -1, best = 0.05; ZONES.forEach((z, i) => { const p = zPulse(u, i); if (p > best) { best = p; k = i; } }); return k < 0 ? null : ZONES[k]; };
// the five rivers of EK 1.2.A.2, [lon, lat] from source to sea (traced from a physical map, simplified)
// lengths: published figures vary by source (Zambezi 2,574–2,700 km, Orange 2,100–2,430 km); source: https://en.wikipedia.org/wiki/List_of_rivers_of_Africa
export const RIVERS = [
  { key: 'nile', name: "Nilo", km: 6650, pts: [[33.2, 0.4], [32.4, 3.6], [31.6, 9.5], [32.5, 15.6], [34.0, 17.7], [33.3, 19.5], [30.5, 19.2], [31.3, 21.8], [32.9, 24.1], [32.6, 25.7], [31.2, 30.0], [31.0, 31.4]] },
  { key: 'niger', name: "Níger", km: 4180, pts: [[-10.3, 9.1], [-8.0, 12.6], [-6.3, 13.4], [-4.2, 14.5], [-3.0, 16.7], [0.0, 16.3], [2.1, 13.5], [4.6, 10.0], [6.7, 7.8], [6.0, 4.6]] },
  { key: 'congo', name: "Congo", km: 4700, pts: [[26.5, -11.0], [26.0, -6.0], [25.2, 0.5], [22.0, 2.0], [18.3, 0.0], [16.0, -2.5], [15.3, -4.3], [12.3, -6.0]] },
  { key: 'zambezi', name: "Zambeze", km: 2574, pts: [[24.0, -11.5], [23.4, -16.0], [25.9, -17.9], [28.8, -16.5], [33.6, -16.2], [36.3, -18.8]] },
  { key: 'orange', name: "Orange", km: 2200, pts: [[29.0, -29.4], [24.7, -29.6], [21.0, -28.6], [16.5, -28.6]] },
];
export const CONTINENT = { mkm2: 30.37, rank: 'second-largest', seas: ["Mar Vermelho", "Mar Mediterrâneo", "Oceano Atlântico", "Índico"] };

// ---------- 1.3 the Bantu expansion, 1500 BCE – 500 CE (CED EK 1.3.A.2) ----------
// three waves, each spreading from its seed between d0 and d1 (schematic; the dates follow the common textbook account:
// out of the Nigeria–Cameroon borderland, down the Atlantic side through the forest; round its north and east to the Great
// Lakes; then south to southern Africa). Lands of other language families (the Horn, the Khoisan southwest) stay out.
export const BANTU = { home: [10.5, 6.2], y0: -1500, y1: 500, languages: 'hundreds', africaLangs: "cerca de 2,000" };
const notBantu = t => !AFRICA.has(t.country) || t.lat > 6.5 - 0.12 * Math.max(t.lon - 10, 0) || HORN.includes(t.country) || t.country === 'Ethiopia' || t.country === 'Madagascar'
  || (t.country === 'Kenya' && t.lat > 0.5 && t.lon > 37) || (t.country === 'Namibia' && t.lon < 19) || (t.country === 'Botswana' && t.lon < 24.5)
  || (t.country === 'South Africa' && (t.lon < 25 || t.lat < -33.5)) || (t.lat > 4.5 && t.lon < 8.5);
export const WAVES = [
  { key: 'west', name: "para o oeste e pela floresta tropical", d0: -1500, d1: -500, seed: [10.5, 6.2], where: t => t.lon < 26 && t.lat > -12 },
  { key: 'east', name: "para o leste até os Grandes Lagos", d0: -1000, d1: 0, seed: [29.5, -1.5], where: t => t.lon >= 26 && t.lat > -12 },
  { key: 'south', name: "para o sul até a África Austral", d0: -300, d1: 500, seed: [28.5, -11], where: t => t.lat <= -12 },
].map(w => ({ ...w, where: (f => t => !notBantu(t) && f(t))(w.where) }));
// the streams as arrows (paths the waves took, simplified)
export const STREAMS = [
  { key: 'w', name: "corrente ocidental", d0: -1500, d1: -400, pts: [[10.5, 6.2], [11.2, 1.5], [13.0, -3.5], [14.2, -8.5], [15.5, -13.0]] },
  { key: 'e', name: "corrente oriental", d0: -1300, d1: 400, pts: [[10.5, 6.2], [17.0, 4.6], [24.0, 3.4], [29.5, -0.5], [33.0, -4.5], [34.0, -10.0], [31.5, -17.0], [30.5, -25.0]] },
];
export const bantuYear = c => BANTU.y0 + (BANTU.y1 - BANTU.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const BANTU_TECH = ["ferramentas de ferro (enxadas, machados)", 'bananas', 'yams', "cereais (milheto, sorgo)"];
export const BANTU_TODAY = ["suaíli", "kikongo", "xhosa", "zulu"];

// ---------- 1.4 ancient societies: the Nile valley, Aksum and Nok on one strip ----------
export const ANC = { from: -3200, to: 1000 };
export const ancYear = c => ANC.from + (ANC.to - ANC.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
// spans (c.): soc 'egypt' dark, 'nubia' red, 'aksum' blue, 'nok' ink. Nok: the CED's image range; ironworking from c. 500 BCE
export const SPANS = [
  { a: -3100, b: -30, name: "Egito dinástico", soc: 'egypt' },
  { a: -2500, b: -1500, name: "Kerma (Núbia)", soc: 'nubia' },
  { a: -747, b: -656, name: "Faraós cuxitas (25.ª dinastia)", soc: 'nubia' },
  { a: -300, b: 350, name: "Méroe", soc: 'nubia' },
  { a: -900, b: 200, name: "Nok", soc: 'nok' },
  { a: -100, b: 940, name: "Axum", soc: 'aksum' },
];
export const ANC_EVENTS = [
  { y: -3000, soc: 'nubia', short: "Egito e Núbia", text: "O Egito e a Núbia surgem ao longo do Nilo (cerca de 3000 a.C.)" },
  { y: -747, soc: 'nubia', short: "Piye", text: "Cuxe (Núbia) conquista o Egito: os “Faraós Negros” da 25.ª dinastia (cerca de 750 a.C.)" },
  { y: -656, soc: 'nubia', short: "de volta a Cuxe", text: "Os reis cuxitas se retiram do Egito após cerca de um século" },
  { y: -500, soc: 'nok', short: "Ferro Nok", text: "Nok, na atual Nigéria: metalurgia do ferro e escultura em terracota (a partir de cerca de 500 a.C.)" },
  { y: -300, soc: 'nubia', short: "Méroe", text: "Meroë se torna a capital cuxita; desenvolve sua própria escrita" },
  { y: -100, soc: 'aksum', short: "Axum", text: "Axum surge nas atuais Eritreia e Etiópia (cerca de 100 a.C.)" },
  { y: 270, soc: 'aksum', short: 'coins', text: "Axum cunha suas próprias moedas de ouro, prata e bronze (a partir do final dos anos 200)" },
  { y: 340, soc: 'aksum', short: "Ezana", text: "O rei Ezana adota o cristianismo (cerca de 330–340); inscrições em ge’ez" },
];
export const ancEventAt = y => { let e = null; for (const v of ANC_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MEROE = { pyramids: 200, script: "Meroítico" };   // about 200 pyramids at Meroë (UNESCO, Island of Meroë)
export const AKSUM = { stela: 24, greatStela: 33, coinsFrom: 270, ezana: 340 };   // m: the Obelisk of Aksum (returned from Rome 2005), the fallen Great Stele; source: https://en.wikipedia.org/wiki/Obelisk_of_Axum

// ---------- 1.5 the Sudanic empires (CED EK 1.5.A.1: Ghana 7th–13th c., Mali 13th–17th, Songhai 15th–16th) ----------
export const SUD = { y0: 650, y1: 1620 };
export const sudYear = c => SUD.y0 + (SUD.y1 - SUD.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// each empire at its height, approximate; it grows out from its capital over `grow` years after d0 and shrinks back to it
// over `fade` years before d1. pal: Ghana dark, Mali red, Songhai blue
export const EMPIRES = [
  { key: 'ghana', name: "Gana", d0: 700, d1: 1240, grow: 150, fade: 120, pal: 'dark', capital: "Koumbi Saleh", seed: [-7.96, 15.66],
    poly: [[-12.6, 14.2], [-12.2, 17.4], [-9.5, 18.6], [-6.5, 18.2], [-4.6, 16.6], [-5.6, 14.4], [-8.2, 13.2], [-11.2, 13.4]] },
  { key: 'mali', name: "Mali", d0: 1235, d1: 1600, grow: 90, fade: 160, pal: 'red', capital: "Niani (localização debatida)", seed: [-8.4, 11.4],
    poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] },
  { key: 'songhai', name: "Songai", d0: 1464, d1: 1591, grow: 60, fade: 12, pal: 'blue', capital: "Gao", seed: [-0.04, 16.27],
    poly: [[-12.2, 14.4], [-11.6, 17.0], [-8.0, 18.4], [-4.5, 20.4], [0.5, 21.2], [4.5, 19.6], [8.5, 17.4], [9.0, 14.2], [5.0, 12.0], [2.0, 12.0], [-1.0, 13.0], [-4.0, 12.4], [-7.5, 12.2], [-10.5, 13.2]] },
];
export const TOWNS = [
  { key: 'koumbi', name: "Koumbi Saleh", lon: -7.96, lat: 15.66, what: "provavelmente a capital de Gana" },
  { key: 'niani', name: "Niani", lon: -8.4, lat: 11.4, what: "considerada a capital do Mali (seu local é debatido)" },
  { key: 'timbuktu', name: "Tombuctu", lon: -3.0, lat: 16.77, what: "porto do Níger, comércio e saber" },
  { key: 'gao', name: "Gao", lon: -0.04, lat: 16.27, what: "capital do Songai" },
  { key: 'djenne', name: "Djenné", lon: -4.55, lat: 13.9, what: "cidade de mercado do delta interior do Níger" },
  { key: 'taghaza', name: "Taghaza", lon: -4.98, lat: 23.6, what: "minas de sal no Saara" },
  { key: 'sijilmasa', name: "Sijilmasa", lon: -4.27, lat: 31.28, what: "extremidade norte das rotas das caravanas, Marrocos" },
];
export const TOWN = Object.fromEntries(TOWNS.map(t => [t.key, [t.lon, t.lat]]));
export const CARAVANS = [
  { key: 'west', name: "Sijilmasa – Taghaza – Tombuctu", pts: [TOWN.sijilmasa, [-4.6, 27.5], TOWN.taghaza, [-4.0, 20.0], TOWN.timbuktu] },
  { key: 'ghana', name: "Sijilmasa – Awdaghust – Koumbi Saleh", pts: [TOWN.sijilmasa, [-7.5, 27.0], [-10.4, 21.0], [-10.0, 17.6], TOWN.koumbi] },
  { key: 'east', name: "Gao – Tadmekka – Ghadames – Trípoli", pts: [TOWN.gao, [1.4, 19.0], [5.5, 24.5], [9.5, 30.1], [13.2, 32.9]] },
];
export const GOODS = { south: ['salt', 'copper', 'horses', 'cloth', 'books'], north: ['gold', 'ivory', "nozes de cola", "pessoas escravizadas"] };
export const SUD_EVENTS = [
  { y: 700, short: "Gana", text: "Gana floresce com o comércio transaariano de ouro (séculos 7–13)" },
  { y: 1068, short: 'al-Bakri', text: "Al-Bakri, em Córdoba, descreve o rei de Gana e seu ouro" },
  { y: 1235, short: "Sundiata", text: "Sundiata Keita funda o Império do Mali (cerca de 1235)" },
  { y: 1324, short: 'hajj', text: "Mansa Musa, do Mali, faz a hajj a Meca, passando pelo Cairo (1324)" },
  { y: 1352, short: 'Ibn Battuta', text: "Ibn Battuta visita Mali (1352–1353)" },
  { y: 1375, short: "Atlas Catalão", text: "O Atlas Catalão, de Abraham Cresques, mostra Mansa Musa com coroa e orbe de ouro" },
  { y: 1468, short: "Sunni Ali", text: "Sunni Ali, do Songai, toma Tombuctu" },
  { y: 1493, short: "Askia", text: "Askia Muhammad governa o Songai (1493–1528)" },
  { y: 1591, short: "Tondibi", text: "Um exército marroquino derrota o Songai em Tondibi (1591)" },
];
export const sudEventAt = y => { let e = null; for (const v of SUD_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const empireAt = y => EMPIRES.filter(e => y >= e.d0 && y < e.d1).map(e => e.name);
export const MUSA = { hajj: 1324, reign: "cerca de 1312–1337" };
export const CATALAN = { y: 1375, by: "Abraham Cresques", place: "Maiorca" };

// ---------- 1.6–1.7 learning traditions; cosmologies and syncretism ----------
export const LEARN = { djinguereber: 1327, leo: 1510, leoPub: 1550, pory: 1600, ibnMali: 1352 };
// CED EK 1.7.A.2: about a quarter of the enslaved Africans who reached North America came from Christian societies in
// Africa, and about a quarter from Muslim societies
export const FAITH = { christian: 0.25, muslim: 0.25 };
export const SYNC = ["Vodu da Louisiana", "Vodun haitiano", "Regla de Ocha-Ifá cubana", "Candomblé brasileiro"];
// the braid: the two strands draw in over [0.05, 0.6] of the run, hold, and are taken back at the end
export const braidU = c => { const u = frac(c / RUN); return smooth(0.05, 0.6, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 1.8 Great Zimbabwe and the Swahili Coast ----------
// Great Zimbabwe (UNESCO; Britannica): 12th–15th centuries; the Great Enclosure's outer wall about 250 m round, up to
// 11 m high and 5 m thick, of dry-laid granite blocks; the conical tower about 10 m high
// source: https://www.metmuseum.org/essays/great-zimbabwe (11 m); https://www.worldhistory.org/Great_Zimbabwe/ (tower 10 m)
export const ZIMB = { from: 1100, to: 1450, wall: 250, h: 11, thick: 5, tower: 10, pop: "10,000–18,000 (as estimativas variam)" };
export const SWAHILI = [
  { key: 'mogadishu', name: "Mogadíscio", lon: 45.34, lat: 2.04 },
  { key: 'malindi', name: "Malindi", lon: 40.12, lat: -3.22 },
  { key: 'mombasa', name: "Mombaça", lon: 39.67, lat: -4.05 },
  { key: 'zanzibar', name: "Zanzibar", lon: 39.19, lat: -6.16 },
  { key: 'kilwa', name: "Kilwa", lon: 39.51, lat: -8.96 },
  { key: 'sofala', name: "Sofala", lon: 34.8, lat: -20.2 },
];
export const PORTS = [
  { key: 'aden', name: "Áden", lon: 45.0, lat: 12.8 }, { key: 'hormuz', name: "Ormuz", lon: 56.3, lat: 27.1 },
  { key: 'cambay', name: "Cambaia", lon: 72.6, lat: 22.3 }, { key: 'calicut', name: "Calicute", lon: 75.78, lat: 11.25 },
];
export const GZ = [30.93, -20.27];   // Great Zimbabwe
export const DHOWS = [
  { key: 'india', name: "Quíloa – Calicute", pts: [[39.8, -8.9], [41.5, -4.5], [48.0, 2.0], [60.0, 7.5], [72.0, 10.5], [75.4, 11.25]] },
  { key: 'arabia', name: "Mombaça – Áden – Ormuz", pts: [[39.9, -4.1], [44.0, 1.0], [51.5, 11.8], [45.4, 12.4], [52.0, 14.5], [58.5, 21.0], [56.6, 26.4]] },
];
export const GOLD_PATH = [GZ, [32.5, -20.0], [34.6, -20.1]];   // overland to Sofala, then by sea north to Kilwa
export const GOLD_SEA = [[35.2, -20.2], [37.0, -17.5], [40.4, -14.0], [40.0, -10.5], [39.7, -9.0]];
export const SWA = { from: 1000, to: 1500, gama: 1498, kilwaSacked: 1505, mombasaSacked: 1505, fortJesus: 1593, name: "sawahil" };
// source: https://en.wikipedia.org/wiki/Battle_of_Mombasa_(1505) (Almeida sacked Kilwa and Mombasa, 1505); https://whc.unesco.org/en/list/1295 (Fort Jesus, 1593–1596)
export const MONSOON = { out: "monção de nordeste, de cerca de novembro a março", home: "monção de sudoeste, de cerca de abril a setembro" };
export const SWA_GOODS = { out: ['gold', 'ivory', 'copper', "couros de gado"], in: ["tecido de algodão", 'beads', "porcelana chinesa", 'glassware'] };

// ---------- 1.9–1.10 Kongo; kinship and leadership ----------
export const KO = { y0: 1480, y1: 1665 };
export const koYear = c => KO.y0 + (KO.y1 - KO.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// the kingdoms (approximate) and when each is drawn; pal red: African states; blue: Portugal's colony from Luanda
export const STATES = [
  { key: 'kongo', name: "Congo", d0: 1300, d1: 9999, seed: [14.24, -6.27], box: [12.2, 17.2, -8.4, -4.6] },
  { key: 'ndongo', name: 'Ndongo', d0: 1300, d1: 1626, seed: [15.0, -9.3], box: [14.0, 17.4, -10.6, -8.4] },
  { key: 'matamba', name: "Matamba", d0: 1631, d1: 9999, seed: [16.9, -9.0], box: [16.2, 18.8, -10.4, -7.2] },
  { key: 'benin', name: "Benin", d0: 1300, d1: 9999, seed: [5.62, 6.34], box: [4.6, 7.0, 5.4, 7.6] },
];
export const ANGOLA = { luanda: 1576, seed: [13.23, -8.84], box: [13.0, 16.4, -10.4, -8.4], by: 1650 };   // Portuguese Angola up the Kwanza, 1576–1650
export const KONGO = { baptism: 1491, joao: "Nzinga a Nkuwu (João I)", afonso: "Nzinga Mbemba (Afonso I)", afonsoReign: '1509–1542', letter: 1526, capital: "Mbanza Kongo (São Salvador)",
  goods: ['ivory', 'salt', 'copper', 'textiles'], toUS: 0.25 };
export const IDIA = { oba: "Esigie", war: "cerca de 1515–1516", festac: 1977, mask: "século 16" };
export const NJINGA = { born: 1583, queen: 1624, matamba: 1631, treaty: 1656, died: 1663, war: 30, after: 100, virginia: 1619 };
// source: https://en.wikipedia.org/wiki/Nzinga_of_Ndongo_and_Matamba (b. c. 1583; Ndongo 1624; Matamba 1631; treaty 1656; d. 1663)
export const KO_EVENTS = [
  { y: 1483, short: "Diogo Cão", text: "Navios portugueses sob o comando de Diogo Cão chegam ao rio Congo" },
  { y: 1491, short: 'baptism', text: "O rei do Congo, Nzinga a Nkuwu, é batizado como João I; seu filho Nzinga Mbemba passa a se chamar Afonso" },
  { y: 1509, short: "Afonso I", text: "Afonso I se torna rei do Congo (1509–1542)" },
  { y: 1515, short: "Idia", text: "A rainha Idia, a primeira iyoba do Benim, ajuda seu filho, o Oba Esigie, a vencer a guerra de Idah (cerca de 1515–1516)" },
  { y: 1526, short: 'letter', text: "Afonso I escreve a João III de Portugal sobre o tráfico de escravizados" },
  { y: 1576, short: "Luanda", text: "Portugal funda Luanda e entra em guerra com Ndongo" },
  { y: 1619, short: "para a Virgínia", text: "Cativos de Ndongo estão entre os primeiros africanos levados à Virgínia inglesa" },
  { y: 1624, short: "Njinga", text: "Njinga se torna rainha de Ndongo" },
  { y: 1631, short: "Matamba", text: "Njinga toma Matamba e governa a partir de lá" },
  { y: 1656, short: 'treaty', text: "Njinga faz a paz com Portugal" },
  { y: 1663, short: "Njinga morre", text: "Njinga morre; mulheres governam Matamba durante grande parte do século seguinte" },
];
export const koEventAt = y => { let e = null; for (const v of KO_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MPINDA = [12.4, -6.1];

// ---------- 1.11 global Africans: Portugal, the Atlantic islands and Iberia (CED EK 1.11) ----------
export const IB = { y0: 1440, y1: 1580 };
export const ibYear = c => IB.y0 + (IB.y1 - IB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const POSTS = [
  { key: 'lagos', name: "Lagos (Portugal)", y: 1444, lon: -8.67, lat: 37.1, pt: true, what: "primeira venda pública de cativos africanos em Portugal" },
  { key: 'arguin', name: "Arguin", y: 1448, lon: -16.5, lat: 20.6, what: "Forte comercial português" },
  { key: 'capeverde', name: "Cabo Verde", y: 1462, lon: -23.5, lat: 15.1, what: "povoada; plantações de algodão e anil" },
  { key: 'elmina', name: "Elmina", y: 1482, lon: -1.35, lat: 5.08, what: "São Jorge da Mina: o comércio do ouro" },
  { key: 'saotome', name: "São Tomé", y: 1493, lon: 6.7, lat: 0.3, what: "povoada; plantações de açúcar" },
];
export const LISBON = [-9.14, 38.72], SEVILLE = [-5.98, 37.39];
// by 1500 about 50,000 enslaved Africans removed to the Atlantic islands and Europe (CED EK 1.11.B.2); Lisbon's African
// share in the 1500s: the CED says 20 percent; other estimates put it near 10 percent
// source: CED (2025) Topic 1.11, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const REMOVED_1500 = 50000, LISBON_SHARE = { ced: 0.2, low: 0.1 };
// the stack of figures on the Lisbon quay, one per 5,000 removed: schematic, rising to ten by 1500
export const removedFigures = y => 10 * clamp01((y - 1444) / (1500 - 1444)) ** 1.6;
export const IB_PEOPLE = [
  { key: 'panasco', name: "João de Sá Panasco", what: "um cavaleiro afro-português da Ordem de Santiago, mostrado a cavalo no Chafariz d’El-Rey" },
  { key: 'latino', name: "Juan Latino", what: "nascido na África por volta de 1518, escravizado e depois libertado; ensinou latim na escola da catedral de Granada" },
];
export const IB_EVENTS = [
  { y: 1444, short: "Lagos", text: "Cativos da costa africana são vendidos em Lagos, em Portugal" },
  { y: 1448, short: "Arguin", text: "Portugal constrói um forte comercial em Arguim" },
  { y: 1462, short: "Cabo Verde", text: "Os portugueses povoam Cabo Verde: plantações trabalhadas por africanos escravizados" },
  { y: 1482, short: "Elmina", text: "Portugal constrói São Jorge da Mina (Elmina) para o comércio do ouro" },
  { y: 1493, short: "São Tomé", text: "Os portugueses povoam São Tomé: plantações de açúcar, o modelo para as Américas" },
  { y: 1500, short: '50,000', text: "Cerca de 50,000 africanos escravizados foram levados às ilhas e à Europa (CED)" },
  { y: 1570, short: "Chafariz", text: "A pintura Chafariz d’El-Rey mostra africanos trabalhando e se divertindo em Lisboa (1570–1580)" },
];
export const ibEventAt = y => { let e = null; for (const v of IB_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
