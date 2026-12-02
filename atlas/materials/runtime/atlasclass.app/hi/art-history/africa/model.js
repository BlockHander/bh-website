// Africa, 1100–1980 CE: every number the pages quote and the figure draws. Works, dates and media are the CED's
// (works.js); places are the works' home regions (lon, lat, rounded: a people's heartland, not a find spot); sizes are
// the holding museum's or the published survey's, cited beside each. Each scene reads one clock (seconds); with reduced
// motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, djenne: 24, benin: 16, stool: 18, ndop: 18, nkisi: 20, pwo: 16, ikenga: 18, aka: 16, olowe: 18, mblo: 16, sowei: 16, lukasa: 20, byeri: 18, zimbabwe: 24 };
export const STILL = { map: 23, djenne: 6.5, benin: 12, stool: 12, ndop: 3, nkisi: 16, pwo: 2, ikenga: 3, aka: 2.5, olowe: 12, mblo: 4, sowei: 9, lukasa: 15, byeri: 3, zimbabwe: 19 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key) => 2 * Math.PI * U(s, key);

// ---------- the unit ----------
export const UNIT = { share: '~6%', works: 14, from: 167, to: 180 };
// home regions, [lon, lat], and a short name for the cover map
export const SITE = {
  167: [30.93, -20.27, "ग्रेट ज़िम्बाब्वे"],   // the ruins, Masvingo Province
  168: [-4.56, 13.91, "जेने "],            // the mosque, Djenné, Mali
  169: [5.62, 6.34, "बेनिन सिटी"],          // the Oba's palace, Benin City
  170: [-1.62, 6.69, "कुमासी"],             // Manhyia Palace, Kumasi, the Asante capital
  171: [21.3, -4.6, "कूबा"],                // Nsheng (Mushenge), the Kuba capital
  172: [12.9, -5.0, "कोंगो"],               // the Chiloango River region, Kongo peoples
  173: [20.5, -8.5, "चोक्वे"],              // Chokwe heartland, northeastern Angola and southwestern DR Congo
  174: [-5.0, 7.7, "बाउले"],                // central Côte d’Ivoire
  175: [-11.7, 7.95, "मेंदे"],              // Bo district, Sierra Leone
  176: [7.4, 5.9, "इग्बो"],                  // southeastern Nigeria
  177: [26.5, -8.5, "लुबा"],                // the Upemba depression, Katanga
  178: [10.4, 5.5, "बामिलेके"],             // the western grassfields, Cameroon
  179: [11.5, 2.4, "फ़ैंग"],                 // southern Cameroon
  180: [5.23, 7.5, "इकेरे"],                // Ikere-Ekiti, the Ogoga's palace
};
// the cover's clock: 1000 to 1980 CE, each work rising in its first year (works.js y[0]); it runs fast through the early
// centuries and slows near the present, where most of the works are
export const MAP = { from: 1000, to: 1980 };
export const mapYear = u => Math.round(MAP.from + (MAP.to - MAP.from) * Math.pow(smooth(0.04, 0.8, u), 0.3));

// ---------- 6.1 the Great Mosque of Djenné: a year of floods and the replastering ----------
// platform about 75 m square and 3 m above the market; walls of sun-dried mud brick (ferey), 41–61 cm thick; three towers on the qibla wall facing the market. The loop is one year: the town replasters the
// mosque in spring, before the rains (the crépissage); the Bani's flood surrounds the town in the rainy season.
export const DJENNE = { side: 75, plat: 3, wall: [41, 61], towers: 3, founded: 1200, rebuilt: [1906, 1907], lobbo: 1834, unesco: 1988,
  // drawn only: the prayer hall about 50 × 26 m (Wikipedia, after Bourgeois 1987), the courtyard behind it about 20 m deep,
  // the hall's walls about 10 m and the tallest of the three towers about 16 m high (rounded, from published elevations)
  hall: [50, 26], court: 20, wallH: 10, towerH: 16 };
export const MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
export const monthOf = u => MONTHS[Math.min(Math.floor(u * 12), 11)];
export const plasterU = u => smooth(0.22, 0.33, u);                       // April: fresh mud from the base up
export const floodU = u => smooth(0.58, 0.72, u) * (1 - smooth(0.86, 0.98, u));   // the rains: August to November

// ---------- 6.1 the Benin plaque: hierarchy of scale ----------
// Met 1990.332, "Plaque with Warrior and Attendants", 47.6 × 38.1 cm; about 850–900 plaques survive (the Met says
// nearly 900, Smarthistory more than 850). Figures' heights on the plaque as fractions of it
// (measured off the museum's photograph, rounded): the chief, the warriors flanking him, the small attendants.
export const PLAQUE = { cm: 47.6, w: 38.1, n: '850–900', looted: 1897 };
export const RANKS = [
  { key: 'chief', name: "योद्धा सरदार, केंद्र में", h: 0.92 },
  { key: 'warriors', name: "उसके दोनों ओर योद्धा", h: 0.7 },
  { key: 'attendants', name: "परिचारक", h: 0.36 },
];
export const rankU = (u, i) => smooth(0.08 + 0.18 * i, 0.22 + 0.18 * i, u) * (1 - smooth(0.9, 1, u));

// ---------- 6.1 the Golden Stool: down from the sky, onto its own stool ----------
// 46 cm high, its base 61 × 30 cm (published measurements); called down from the sky by Okomfo Anokye into the lap of
// Osei Tutu, c. 1700; Hodgson's demand to sit on it, 1900
export const STOOL = { cm: 46, w: 61, d: 30, war: 1900 };
export const descendU = u => smooth(0.04, 0.32, u);
export const tipU = u => smooth(0.36, 0.52, u);

// ---------- 6.1 the ndop: the head a third of the figure ----------
// Brooklyn Museum 61.33, 49.5 × 20.3 × 25.4 cm; collected 1909. The head is drawn at about a third of the figure, as
// it is carved
export const NDOP = { cm: 49.5, head: 1 / 3 };

// ---------- 6.1 the nkisi n'kondi: one nail for each oath ----------
// Detroit Institute of Arts 76.79, 46 in (116.8 cm) high, of the Mangaaka type from the Chiloango River region. The
// figure drives in `nails` over a loop: a drawing's count, not the sculpture's (no published count)
export const NKISI = { cm: 116.8, nails: 150 };
export const nailsIn = u => Math.floor(NKISI.nails * smooth(0.05, 0.85, u));

// ---------- 6.2 Lukasa: a reading, bead by bead ----------
export const LUKASA = { stops: 9 };
export const readU = u => smooth(0.05, 0.85, u);

// ---------- 6.3 Great Zimbabwe: the wall course by course, and the interpretations ----------
// Great Enclosure: outer wall about 250 m long, up to 11 m high and 5 m thick in places; conical tower about 9 m high and
// 5.5 m across (World History Encyclopedia gives 10 m and 5 m). UNESCO World Heritage, 1986
export const ZIMB = { len: 250, h: 11, thick: 5, tower: 9, towerD: 5.5, courses: 12, unesco: 1986 };
export const courseU = u => Math.ceil(ZIMB.courses * smooth(0.04, 0.5, u)) / ZIMB.courses;
// who said who built it, and when
export const READINGS = [
  { y: 1871, who: "कार्ल माउख़", said: "शीबा की रानी का महल, जिसे बाहरी लोगों ने बनाया" },
  { y: 1891, who: "जे. थियोडोर बेंट", said: "अरब से आई उत्तरी नस्ल, अफ़्रीकी नहीं" },
  { y: 1905, who: "डेविड रैंडल-मैकआइवर", said: "अफ़्रीकी और मध्यकालीन" },
  { y: 1929, who: "गर्ट्रूड कैटन-थॉम्पसन", said: "अफ़्रीकी, शोना लोगों के पूर्वजों द्वारा निर्मित" },
];
export const readingAt = u => READINGS[Math.min(Math.floor(smooth(0.5, 0.98, u) * READINGS.length), READINGS.length - 1)];

// ---------- 6.2 the byeri: lifted off its box for the rite, then set back ----------
export const byeriState = u => smooth(0.25, 0.4, u) * (1 - smooth(0.68, 0.82, u)) > 0.5 ? "अनुष्ठान के लिए उठाया हुआ" : "अवशेषों की रखवाली करते हुए";

// ---------- the other works' sizes (the holding museum's, or the example Smarthistory teaches) ----------
// Pwo: Smithsonian NMAfA 85-15-20, 39.1 cm. Aka: Met 1978.412.604, 116.8 cm. Olowe's post: Art Institute of Chicago
// 1984.550, 152.5 cm. Mblo of Moya Yanso by Owie Kimou: 36.2 cm (private collection). Lukasa: Brooklyn 76.20.4, 25.4 cm.
// Byeri: Brooklyn 51.3, 58.4 cm.
export const SIZE = { pwo: 39.1, aka: 116.8, olowe: 152.5, mblo: 36.2, lukasa: 25.4, byeri: 58.4 };
