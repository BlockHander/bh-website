// West and Central Asia, 500 BCE–1980 CE: every number the pages quote and the figure draws. Works, dates and media are
// the CED's (works.js); places are the works' sites (lon, lat, rounded); sizes are the published ones cited beside each.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, basin: 24, bahram: 16, ardabil: 24, kaaba: 56, jowo: 24, isfahan: 24, gayumars: 18, petra: 18, bamiyan: 20, dome: 24, quran: 18 };
export const STILL = { map: 23, basin: 3, bahram: 10, ardabil: 19, kaaba: 13, jowo: 8, isfahan: 21, gayumars: 15, petra: 12, bamiyan: 6, dome: 19, quran: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the unit ----------
export const UNIT = { share: '~4%', works: 11, from: 181, to: 191 };
// each work's site, [lon, lat], for the cover map. Two have no single place: the basin is Mamluk, made in Egypt or Syria
// (pinned at Damascus), and the Qur'an folio is Abbasid, its place unknown (pinned at Baghdad, the Abbasid capital).
export const SITE = {
  181: [35.44, 30.33],  // Petra, Jordan
  182: [67.83, 34.83],  // Bamiyan, Afghanistan
  183: [39.83, 21.42],  // Mecca
  184: [91.13, 29.65],  // Lhasa, the Jokhang
  185: [35.24, 31.78],  // Jerusalem
  186: [51.68, 32.66],  // Isfahan
  187: [44.36, 33.31],  // Baghdad (Abbasid; the folio's place is unknown)
  188: [36.29, 33.51],  // Damascus (Mamluk Egypt or Syria)
  189: [46.29, 38.08],  // Tabriz, the Il-Khanid court
  190: [46.29, 38.08],  // Tabriz, the Safavid court
  191: [48.29, 38.25],  // Ardabil, the shrine of Shaykh Safi al-Din
};
export const MAP = { from: -450, to: 1560 };
export const mapYear = u => Math.round(MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.84, u));
export const fmtYear = y => y < 0 ? `${-y} BCE` : `${y} CE`;

// ---------- 7.1 the basin (Baptistère de St. Louis): Louvre LP 16 ----------
// about 22 cm high, 50.2 cm across at the rim; hammered brass inlaid with silver and gold; signed six times by Muhammad
// ibn al-Zain; outside, a frieze of twenty figures on foot broken by four roundels with horsemen. Used to baptize Louis XIII
// in 1606 and Napoleon III's son in 1856, the last time.
export const BASIN = { h: 22, d: 50.2, signed: 6, onFoot: 20, roundels: 4, louis13: 1606, last: 1856, saintDied: 1270 };

// ---------- 7.1 Bahram Gur: the Great Il-Khanid (Great Mongol) Shahnama, Harvard Art Museums 1960.190 ----------
// folio 41.5 × 30 cm; 57 paintings survive of the manuscript; Bahram V ruled the Sasanian empire 420–438
export const BAHRAM = { h: 41.5, w: 30, survive: 57, reign: [420, 438] };

// ---------- 7.1 the Ardabil Carpet: V&A 272-1893 ----------
// 1044 × 535.5 cm (middle length, width at the inscription end); silk warp and weft, wool pile in ten colours; an average of
// 5,300 asymmetrical knots per square decimetre (340 per square inch); a central medallion with 16 oval pendants; dated
// AH 946 (1539–40); one of a pair (the other in LACMA); bought by the museum in 1893.
export const CARPET = { l: 1044, w: 535.5, perDm2: 5300, perIn2: 340, colours: 10, pendants: 16, ah: 946, bought: 1893 };
export const knotsTotal = (CARPET.l / 10) * (CARPET.w / 10) * CARPET.perDm2;
// the loom: the carpet is woven row by row from one end; then the viewer at the end with the smaller lamp
export const weaveU = u => smooth(0.03, 0.6, u) * (1 - smooth(0.94, 1, u));
export const sightU = u => smooth(0.64, 0.72, u) * (1 - smooth(0.9, 0.94, u));
// where the lamps hang on the long axis (fractions of the length from the viewer's end) and their sizes (fraction of the
// width): the far lamp is drawn larger, so from the near end the two subtend about the same angle (schematic sizes)
export const LAMPS = [{ v: 0.27, s: 0.07, name: "La lámpara más pequeña" }, { v: 0.73, s: 0.1, name: "La lámpara más grande" }];

// ---------- 7.2 the Kaaba ----------
// a cube of granite masonry, published sizes vary: about 13–15 m high, its sides about 12 m and 10.5 m; the kiswa, black
// silk with a band of gold-embroidered Qur'anic text (the hizam) about two-thirds of the way up, is replaced every year.
// Tawaf: seven circuits, counterclockwise, starting from the corner of the Black Stone (the eastern corner).
export const KAABA = { h: [13, 15], w: 12, d: 10.5, band: 2 / 3, circuits: 7, conquest: 630 };
// for the drawing (Wikipedia, 'Kaaba'): the door in the northeast wall, about 2.13 m above the pavement, near the Black
// Stone's corner; the Black Stone about 1.5 m up; the Hijr Ismail's low wall about 1.3 m high, reaching about 8 m out
// from the northwest wall; the Maqam Ibrahim about 11 m out in front of the door
export const KAABA_AT = { doorUp: 2.13, doorH: 3.1, doorW: 1.7, doorFromCorner: 3, stoneUp: 1.5, hijrH: 1.3, hijrOut: 8, maqam: 11 };
export const circuitOf = u => Math.min(Math.floor(u * KAABA.circuits) + 1, KAABA.circuits);

// ---------- 7.2 the Jowo Rinpoche in the Jokhang ----------
// brought to Tibet, tradition says, by the Tang princess Wencheng in 641 (the CED's date); the Jokhang's oldest part 652;
// crowned by Tsongkhapa in 1409; three pilgrim circuits, all clockwise: the Nangkhor inside the temple, the Barkhor (about
// 1 km) round it, the Lingkhor round the old city.
export const JOWO = { brought: 641, temple: 652, crowned: 1409, barkhorKm: 1, rings: 3 };

// ---------- 7.2 the Great Mosque of Isfahan: the stages of its plan ----------
// c. 771 a first mosque (Abbasid); 840–41 a hypostyle around a court; 1086–87 Nizam al-Mulk's dome over the mihrab;
// 1088–89 Taj al-Mulk's north dome; in the early 12th century (after the fire of 1121–22), before 1230, four iwans; 1310 Uljaytu's stucco mihrab;
// 17th century the Safavid minarets and tiles
export const STAGES = [
  { when: '840–41', key: 'hypo', name: "Una sala hipóstila de pilares de ladrillo alrededor de un patio (abasí)" },
  { when: '1086–87', key: 'south', name: "La cúpula de Nizam al-Mulk sobre el mihrab (selyúcida)" },
  { when: '1088–89', key: 'north', name: "La cúpula norte de Taj al-Mulk (selyúcida)" },
  { when: "principios del siglo 12", key: 'iwans', name: "Cuatro iwanes en el patio (selyúcidas)" },
  { when: "siglo 17", key: 'tiles', name: "Minaretes a los lados del iwan sur (safávidas)" },
];
export const STAGE_U = [0.06, 0.24, 0.36, 0.5, 0.7];
export const stageOf = u => STAGES.filter((_, i) => u >= STAGE_U[i]).length - 1;
// the hypostyle of 840–41: bays deep on each side of the court (two on the sides, four opposite the qibla, six on the qibla side)
export const BAYS = { side: 2, back: 4, qibla: 6 };
export const MOSQUE = { first: 771, hypo: 841, fire: 1122, mihrab: 1310, unesco: 2012 };

// ---------- 7.2 the Court of Gayumars: Aga Khan Museum AKM165 ----------
// 45 × 30 cm; folio 20 verso of the 258 paintings in Shah Tahmasp's Shahnama; Gayumars ruled thirty years; the Shahnama
// was finished in 1010; the manuscript went to the Ottoman sultan Selim II in 1568
export const GAYU = { h: 45, w: 30, paintings: 258, reign: 30, poem: 1010, gift: 1568 };

// ---------- 7.3 Petra: the Treasury (al-Khazneh) ----------
// cut from the sandstone cliff, early 1st century CE (probably a tomb, perhaps of Aretas IV); about 24 m wide and close to
// 40 m high; Rome annexed Nabataea in 106 CE
export const PETRA = { w: 24, h: 39, rome: 106, burckhardt: 1812 };
export const cutU = u => smooth(0.05, 0.6, u) * (1 - smooth(0.92, 1, u));

// ---------- 7.3 the Bamiyan Buddhas ----------
// the western 55 m, the eastern 38 m (niches 58 and 38 m); radiocarbon: eastern 544–595, western 591–644 CE;
// Xuanzang saw them in 630; destroyed by the Taliban in March 2001
export const BAMIYAN = { west: 55, east: 38, nicheW: 58, eastC14: [544, 595], westC14: [591, 644], xuanzang: 630, destroyed: 2001, person: 1.7 };
export const goneU = u => smooth(0.5, 0.62, u) * (1 - smooth(0.9, 0.98, u));

// ---------- 7.3 the Dome of the Rock ----------
// the dome about 20.2 m across and 20.5 m high (Holy Sepulchre's 20.9 m across, Creswell); on a drum carried by 16
// supports (4 piers, 12 columns), inside an octagonal arcade of 24 (8 piers, 16 columns); gilded aluminium-bronze in
// 1965, re-gilded 1993; Ottoman tiles under Suleiman (16th century)
export const DOME = { d: 20.2, h: 20.5, sepulchre: 20.9, drum: 16, drumPiers: 4, arcade: 24, arcadePiers: 8, alloy: 1965, gold: 1993, collapse: 1015 };
export const planU = u => smooth(0.04, 0.24, u);
export const riseU = u => smooth(0.26, 0.48, u);
export const capU = u => smooth(0.5, 0.66, u);
export const endU = u => 1 - smooth(0.92, 1, u);

// ---------- 7.3 the Qur'an folio: Kufic script on parchment ----------
// horizontal pages; in Smarthistory's example (the Morgan Library bifolium, given to the Great Mosque of Damascus in
// AH 298, 911 CE) nine lines a page, a text block 2 high to 3 wide whose width about equals the page's height
export const FOLIO = { lines: 9, block: [2, 3], gift: 911, ah: 298 };
export const penU = u => smooth(0.04, 0.86, u);
