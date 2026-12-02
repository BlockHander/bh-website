// Indigenous Americas, 1000 BCE–1980 CE: every number the pages quote and the figure draws. Works, dates and media are
// the CED's (works.js); places are the sites (lon, lat, rounded), or for a work with no find site its maker's city; sizes
// are the published ones cited beside each. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, mesa: 24, yax: 18, machu: 16, bag: 18, hide: 24, head: 16, cusco: 24, maize: 18, tunic: 20, pot: 24, templo: 21, mask: 14, chavin: 20, serpent: 20 };
export const STILL = { map: 23, mesa: 3, yax: 9, machu: 9, bag: 14, hide: 6, head: 7, cusco: 10, maize: 12, tunic: 13, pot: 21, templo: 17, mask: 6, chavin: 13, serpent: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n = 1) => 2 * Math.PI * n * U(s, key);
export const fmtYear = y => y < 0 ? `${Math.abs(Math.round(y / 10) * 10)} BCE` : `${Math.round(y)} CE`;

// ---------- the unit ----------
export const UNIT = { share: '~6%', works: 14, from: 153, to: 166 };
// sites, [lon, lat]; works with no find site sit at their makers' capital (the headdress at Tenochtitlan; the maize and
// the tunic at Cusco), nudged apart so the pins don't stack
export const SITE = {
  153: [-77.18, -9.59],    // Chavín de Huántar, Áncash
  154: [-108.49, 37.17],   // Cliff Palace, Mesa Verde
  155: [-90.96, 16.9],     // Yaxchilán, on the Usumacinta
  156: [-83.43, 39.03],    // Serpent Mound, Adams County, Ohio
  157: [-99.13, 19.43],    // Templo Mayor, Mexico City
  158: [-97.6, 18.6],      // the headdress: made in Tenochtitlan (pin nudged)
  159: [-71.98, -13.53],   // Cusco
  160: [-70.4, -14.6],     // the maize cobs: Cusco's Qorikancha (pin nudged)
  161: [-72.55, -13.16],   // Machu Picchu
  162: [-70.9, -12.2],     // the tunic: Cusco (pin nudged)
  163: [-75.2, 40.5],      // the Lenape homeland, the Delaware River valley
  164: [-124.6, 50.6],     // Kwakwaka’wakw territory, northern Vancouver Island and the coast opposite
  165: [-108.9, 43.0],     // Wind River Reservation
  166: [-106.11, 35.89],   // San Ildefonso Pueblo
};
// the cover's clock: 1000 BCE → 1980 CE, linear
export const MAP = { from: -1000, to: 1980 };
export const mapYear = u => MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.84, u);

// ---------- 5.1 Mesa Verde: Cliff Palace, and the sun over the alcove through a year ----------
// NPS: 150 rooms and 23 kivas; about 100 people. Built c. 1190–1260 (tree-ring dates). Latitude 37.2° N.
export const MESA = { rooms: 150, kivas: 23, people: 100, lat: 37.2 };
export const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
// u = 0 midwinter (December 21), 0.5 midsummer (June 21)
export const monthOf = u => MONTHS[Math.floor(frac(u + 11.67 / 12) * 12)];
export const noonAlt = u => 90 - MESA.lat - 23.44 * Math.cos(2 * Math.PI * u);
// the alcove (figure units): back wall at z = −2, overhang's lip 3.5 units out at z = 1.5, its underside 3 up; the
// rooms' fronts at z = −0.5, 1 up. The noon sun reaches them while it is lower than the line from them to the lip.
export const ALCOVE = { back: -2, lip: 1.5, under: 3, room: -0.5, roomY: 1 };
export const cutoff = Math.atan2(ALCOVE.under - ALCOVE.roomY, ALCOVE.lip - ALCOVE.room) * 180 / Math.PI;
export const sunlit = u => noonAlt(u) < cutoff;

// ---------- 5.1 Yaxchilán: Structure 23 and its three carved lintels ----------
export const YAX = { lintels: [24, 25, 26], dedicated: 726 };
export const liftU = u => smooth(0.12, 0.32, u) * (1 - smooth(0.82, 0.97, u));

// ---------- 5.1 Machu Picchu: a terrace in section, rain draining through its layers ----------
// Wright and Valencia Zegarra, Machu Picchu: A Civil Engineering Marvel (2000): topsoil over sand, gravel, then large
// stones; up to about 60% of the work is underground (Wright, NOVA). Altitude about 2,430 m (UNESCO).
export const MACHU = { alt: 2430, under: 60, terraces: 6 };
export const LAYERS = [
  { key: 'stones', name: "Batu-batu besar (dasar)", h: 0.55 },
  { key: 'gravel', name: "Kerikil", h: 0.3 },
  { key: 'sand', name: "Pasir dan kerikil", h: 0.2 },
  { key: 'soil', name: "Tanah lapisan atas (bedeng tanam)", h: 0.35 },
];
export const DROPS = 18;

// ---------- 5.1 the bandolier bag ----------
export const BAG = { beads: 28 };
export const beadU = u => smooth(0.08, 0.7, u) * (1 - smooth(0.9, 1, u));

// ---------- 5.1 the painted elk hide: the Sun Dance at the centre, the hunt around it ----------
export const HIDE = { dancers: 10, riders: 6, bison: 6 };

// ---------- 5.2 the feather headdress ----------
// Weltmuseum Wien: 116 cm high and 175 cm across; hundreds of quetzal tail feathers, more than a thousand gold plaques.
export const HEAD = { h: 116, w: 175, drawn: 41 };
export const fanU = u => smooth(0.06, 0.32, u) * (1 - smooth(0.8, 0.98, u));

// ---------- 5.2 Cusco: the Qorikancha's Inka walls, the convent on them, and the earthquakes ----------
export const CUSCO = { built: 1440, convent: [1550, 1650], quakes: [1650, 1950] };
// the clock: 1440 → 2000 CE
export const cuscoYear = u => 1440 + (2000 - 1440) * smooth(0.03, 0.9, u);
export const shake = y => CUSCO.quakes.reduce((a, q) => a + Math.max(0, 1 - Math.abs(y - q) / 12), 0);

// ---------- 5.2 maize cobs: kernels raised from the back of a metal sheet ----------
export const MAIZE = { rows: 11, per: 12 };
export const raiseU = u => smooth(0.05, 0.75, u) * (1 - smooth(0.9, 1, u));

// ---------- 5.2 the All-T’oqapu tunic ----------
// Dumbarton Oaks PC.B.518: 90.2 × 77.15 cm; 98–108 wefts per cm. The figure's grid is a schematic of the squares, not a count of them.
export const TUNIC = { h: 90.2, w: 77.15, wefts: [98, 108], cols: 12, rows: 15 };
export const weaveU = u => smooth(0.04, 0.7, u) * (1 - smooth(0.92, 1, u));

// ---------- 5.2 the black-on-black vessel: build, polish, paint, smother-fire ----------
export const POT = { coils: 7 };
export const STAGES = [
  { key: 'coil', name: "Penggulungan", at: [0, 0.22] },
  { key: 'polish', name: "Pelapisan slip dan penggosokan dengan batu", at: [0.22, 0.42] },
  { key: 'paint', name: "Melukis motif dengan slip doff", at: [0.42, 0.58] },
  { key: 'fire', name: "Pembakaran, ditimbun kotoran hewan", at: [0.58, 0.8] },
  { key: 'done', name: "Hitam di atas hitam", at: [0.8, 1] },
];
export const stageOf = u => STAGES.find(s => u >= s.at[0] && u < s.at[1]) || STAGES[STAGES.length - 1];

// ---------- 5.3 the Templo Mayor: seven enlargements, each around the last ----------
export const TEMPLO = { phases: 7, founded: 1325, found: 1978 };
export const phaseU = u => Math.min(TEMPLO.phases, Math.floor(smooth(0.02, 0.8, u) * TEMPLO.phases + 1));

// ---------- 5.3 the transformation mask ----------
export const openU = u => smooth(0.18, 0.36, u) * (1 - smooth(0.68, 0.86, u));
export const POTLATCH = { ban: 1884, lifted: 1951 };

// ---------- 5.4 Chavín: the walk through the dark galleries to the Lanzón ----------
export const CHAVIN = { lanzon: 4.5, alt: 3150 };
export const walkU = u => smooth(0.05, 0.75, u) * (1 - smooth(0.9, 1, u));

// ---------- 5.4 the Great Serpent Mound ----------
// Ohio History Connection: about 1,348 ft (411 m) long, about 3 ft high. The summer solstice sunset at 39° N sets about
// 301° from north (west-northwest): cos A = sin 23.44° / cos 39°.
export const SERPENT = { ft: 1348, m: 411, lat: 39.03 };
export const sunsetAz = 360 - Math.acos(Math.sin(23.44 * Math.PI / 180) / Math.cos(SERPENT.lat * Math.PI / 180)) * 180 / Math.PI;
export const drawU = u => smooth(0.03, 0.45, u) * (1 - smooth(0.93, 1, u));
export const sunU = u => smooth(0.5, 0.8, u);
