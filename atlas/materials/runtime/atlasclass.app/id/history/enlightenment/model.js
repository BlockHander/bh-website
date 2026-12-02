// Scientific, philosophical and political developments, c. 1648–1815: every date, number, work and state the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Regions are drawn on the hex map as rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a
// schematic of who ruled where, not a survey. Dates are Britannica's unless noted; population figures are the
// historians' estimates named beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1648, to: 1815 };
export const EXAM = '10–15%';
export const RUN = 30;                                   // every scene's run, s
export const STILL = 24;                                 // the reduced-motion moment: late in each run, all drawn
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
const tag = (f, cs) => Object.assign(f, cs && { cs: new Set(cs) });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat));
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r);
const is = (c, f) => tag(t => t.country === c && f(t), [c]);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]));
const and = (a, f) => tag(t => a(t) && f(t), a.cs && [...a.cs]);
export const pass = (w, t) => !w.cs || w.cs.has(t.country);

// ---------- the cover: royal and national academies and societies of science, by the year each was founded ----------
export const ACADEMIES = [
  { key: 'leopoldina', name: "Leopoldina", city: "Schweinfurt", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "Accademia del Cimento", city: "Firenze", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "Royal Society", city: "London", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "Académie des sciences", city: "Paris", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "Perhimpunan Ilmu Pengetahuan Berlin", city: "Berlin", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "Perhimpunan Ilmu Pengetahuan Kerajaan", city: "Uppsala", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "Institut Ilmu Pengetahuan", city: "Bologna", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "Akademi Ilmu Pengetahuan", city: "St Petersburg", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "Akademi Ilmu Pengetahuan Kerajaan Swedia", city: "Stockholm", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "Akademi Kerajaan Denmark", city: "Kopenhagen", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "Akademi Göttingen", city: "Göttingen", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "Perhimpunan Ilmu Pengetahuan Holland", city: "Haarlem", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "Akademi Bavaria", city: "München", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "Perhimpunan Kerajaan Norwegia", city: "Trondheim", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "Akademi Pfalz", city: "Mannheim", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "Akademi Kerajaan Ilmu Pengetahuan dan Seni", city: "Barcelona", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "Akademi Kekaisaran dan Kerajaan", city: "Brussel", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "Akademi Ilmu Pengetahuan", city: "Lisboa", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "Akademi Kerajaan Ilmu Pengetahuan", city: "Turin", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "Royal Society of Edinburgh", city: "Edinburgh", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "Perhimpunan Kerajaan Bohemia", city: "Praha", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "Akademi Kerajaan Irlandia", city: "Dublin", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "Gutenberg mencetak Alkitab dengan huruf lepas (sekitar 1455)" },
  { y: 1492, k: 'ctx', short: "Kolumbus", text: "Columbus tiba di Karibia" },
  { y: 1517, k: 'ctx', short: "Luther", text: "Sembilan Puluh Lima Dalil Luther" },
  { y: 1543, k: 'sci', short: "Copernicus", text: "Copernicus, Perihal Revolusi Bola-Bola Langit" },
  { y: 1543, k: 'sci', short: "Vesalius", text: "Vesalius, Perihal Susunan Tubuh Manusia" },
  { y: 1609, k: 'sci', short: "Kepler", text: "Kepler, Astronomi Baru: orbit Mars berbentuk elips" },
  { y: 1610, k: 'sci', short: "Galileo", text: "Galileo, Sang Pembawa Kabar Bintang: bulan-bulan Jupiter" },
  { y: 1620, k: 'sci', short: "Bacon", text: "Bacon, Novum Organum: induksi dari eksperimen" },
  { y: 1628, k: 'sci', short: "Harvey", text: "Harvey, Perihal Gerak Jantung dan Darah" },
  { y: 1637, k: 'sci', short: "Descartes", text: "Descartes, Wacana tentang Metode: deduksi" },
  { y: 1648, k: 'ctx', short: "Westfalen", text: "Perdamaian Westfalen mengakhiri Perang Tiga Puluh Tahun" },
  { y: 1687, k: 'sci', short: "Newton", text: "Newton, Principia: gravitasi universal" },
  { y: 1689, k: 'enl', short: "Locke", text: "Locke, Dua Risalah tentang Pemerintahan" },
  { y: 1748, k: 'enl', short: "Montesquieu", text: "Montesquieu, Semangat Hukum" },
  { y: 1751, k: 'enl', short: "Encyclopédie", text: "Jilid pertama Encyclopédie" },
  { y: 1762, k: 'enl', short: "Rousseau", text: "Rousseau, Kontrak Sosial dan Emile" },
  { y: 1764, k: 'enl', short: "Beccaria", text: "Beccaria, Perihal Kejahatan dan Hukuman" },
  { y: 1776, k: 'enl', short: "Smith", text: "Smith, Kekayaan Bangsa-Bangsa" },
  { y: 1792, k: 'enl', short: "Wollstonecraft", text: "Wollstonecraft, Pembelaan atas Hak-Hak Perempuan" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "perubahan sebelumnya", sci: "Revolusi Ilmiah", enl: "Pencerahan" };

// ---------- 4.2 the two models of the heavens, and Harvey's circulation ----------
// Periods are rounded so the loop closes: Earth 7.5 s a year, Mars 15 s (two years; the real Mars year is 1.88), so
// Earth laps Mars once every 15 s and Mars loops back once a lap. Orbits are circles; radii in astronomical units.
export const SKY = { earth: 7.5, mars: 15, rE: 1, rM: 1.52, marsYear: 1.88, t0: STILL };   // t0: an opposition (Earth between Sun and Mars)
export const angE = c => TAU * (c - SKY.t0) / SKY.earth, angM = c => TAU * (c - SKY.t0) / SKY.mars;
export const earthAt = c => [SKY.rE * Math.cos(angE(c)), SKY.rE * Math.sin(angE(c))];
export const marsAt = c => [SKY.rM * Math.cos(angM(c)), SKY.rM * Math.sin(angM(c))];
// Mars as seen from Earth: the geocentric picture is the same motion with Earth held still (deferent + epicycle)
export const marsFromEarth = c => { const e = earthAt(c), m = marsAt(c); return [m[0] - e[0], m[1] - e[1]]; };
export const marsLon = c => { const [x, y] = marsFromEarth(c); return Math.atan2(y, x); };
export const retrograde = c => { let d = marsLon(c + 0.01) - marsLon(c - 0.01); d = (d + 3 * Math.PI) % TAU - Math.PI; return d < 0; };
export const HEART = { lap: 10 };                       // s for blood to go round both loops: three laps a run
export const SCIENTISTS = [
  { name: "Nicolaus Copernicus", life: '1473–1543', work: "Perihal Revolusi Bola-Bola Langit", y: 1543, idea: "Matahari, bukan Bumi, di pusat" },
  { name: "Tycho Brahe", life: '1546–1601', work: "pengamatan di Uraniborg", y: '1576–1597', idea: "pengukuran planet dengan mata telanjang yang paling tepat" },
  { name: "Johannes Kepler", life: '1571–1630', work: "Astronomi Baru", y: 1609, idea: "planet bergerak dalam elips, lebih cepat saat dekat Matahari" },
  { name: "Galileo Galilei", life: '1564–1642', work: "Sang Pembawa Kabar Bintang; Dialog tentang Dua Sistem Dunia Utama", y: '1610; 1632', idea: "teleskop: bulan-bulan Jupiter, fase-fase Venus" },
  { name: "Isaac Newton", life: '1642–1727', work: "Prinsip-Prinsip Matematis Filsafat Alam (Principia)", y: 1687, idea: "tiga hukum gerak dan gravitasi universal" },
  { name: "Andreas Vesalius", life: '1514–1564', work: "Perihal Susunan Tubuh Manusia", y: 1543, idea: "anatomi dari pembedahan, mengoreksi Galen" },
  { name: "William Harvey", life: '1578–1657', work: "Perihal Gerak Jantung dan Darah", y: 1628, idea: "jantung memompa darah mengelilingi sirkuit tertutup" },
  { name: "Francis Bacon", life: '1561–1626', work: "Novum Organum", y: 1620, idea: "induksi: hukum umum dari banyak pengamatan" },
  { name: "René Descartes", life: '1596–1650', work: "Wacana tentang Metode", y: 1637, idea: "deduksi: bernalar turun dari prinsip-prinsip pertama yang pasti" },
];
export const GALILEO = { trial: 1633, dialogue: 1632, messenger: 1610 };

// ---------- 4.3 the salon and the Encyclopédie ----------
export const SALON = { turn: 5, guests: 5 };            // s each speaker holds the floor: the hostess and five guests, one round a run
export const ENCY = { from: 1751, to: 1772, textVols: 17, plateVols: 11, articles: '72,000', banned: 1759 };
// text volumes 1–7 came out one a year, 1751–1757; the privilege was revoked in 1759 and volumes 8–17 appeared together
// in 1765. The plates' eleven volumes came out 1762–1772 (spread evenly here: a schematic).
export const TEXT_YEARS = [1751, 1752, 1753, 1754, 1755, 1756, 1757, ...Array(10).fill(1765)];
export const PLATE_YEARS = Array.from({ length: 11 }, (_, i) => 1762 + i);
export const encyBy = y => ({ text: TEXT_YEARS.filter(v => v <= y).length, plates: PLATE_YEARS.filter(v => v <= y).length });
export const ENCY_RUN = { from: 1748, to: 1774 };
export const PHILOSOPHES = [
  { name: "John Locke", life: '1632–1704', work: "Dua Risalah tentang Pemerintahan; Esai tentang Pemahaman Manusia", y: 1689, idea: "hak alamiah atas hidup, kebebasan dan harta; pemerintahan atas persetujuan rakyat; pikiran sebagai kertas kosong" },
  { name: "Montesquieu", life: '1689–1755', work: "The Spirit of the Laws", y: 1748, idea: "pemisahan kekuasaan: legislatif, eksekutif, yudikatif" },
  { name: "Voltaire", life: '1694–1778', work: "Surat-Surat tentang Orang Inggris; Candide; Risalah tentang Toleransi", y: '1734; 1759; 1763', idea: "toleransi beragama, kebebasan berbicara, serangan terhadap kekuasaan Gereja" },
  { name: "Denis Diderot", life: '1713–1784', work: "Encyclopédie (bersama d’Alembert)", y: '1751–1772', idea: "seluruh pengetahuan ditata dengan akal, untuk khalayak luas" },
  { name: "Jean-Jacques Rousseau", life: '1712–1778', work: "Kontrak Sosial; Emile", y: 1762, idea: "kehendak umum; kedaulatan rakyat; ruang yang terpisah bagi perempuan" },
  { name: "Cesare Beccaria", life: '1738–1794', work: "Perihal Kejahatan dan Hukuman", y: 1764, idea: "menentang penyiksaan dan hukuman mati" },
  { name: "François Quesnay", life: '1694–1774', work: "Tableau économique", y: 1758, idea: "kaum fisiokrat: tanah sumber kekayaan; laissez-faire" },
  { name: "Adam Smith", life: '1723–1790', work: "The Wealth of Nations", y: 1776, idea: "perdagangan bebas, pembagian kerja, “tangan tak terlihat” pasar" },
  { name: "David Hume", life: '1711–1776', work: "Risalah tentang Sifat Manusia; Dialog tentang Agama Alamiah", y: '1739–1740; 1779', idea: "skeptisisme: keraguan terhadap mukjizat dan sebab-akibat" },
  { name: "Mary Wollstonecraft", life: '1759–1797', work: "A Vindication of the Rights of Woman", y: 1792, idea: "perempuan bernalar seperti laki-laki dan berhak atas pendidikan yang sama" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "lobak (pakan musim dingin)", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "semanggi (pakan; mengikat nitrogen)", h: 0.2, fodder: true },
];
export const FIELDS4 = ["petak 1", "petak 2", "petak 3", "petak 4"];
export const cropOf = (field, year) => (field + year) % 4;
export const farmNow = c => { const v = 4 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k, crops: [0, 1, 2, 3].map(i => cropOf(i, k)) }; };
export const CROPPED = { three: 2 / 3, four: 1 };        // the share of arable in crops each year
// England's population (Wrigley and Schofield, The Population History of England, 1981), millions
export const ENGLAND = [[1701, 5.06], [1751, 5.77], [1801, 8.66]];
// London's population (E. A. Wrigley's estimates), people
export const LONDON = [[1700, 575000], [1750, 675000], [1801, 959000]];
export const TOWN = { from: 1700, to: 1801, houses: 30, walk: 10 };   // houses at the 1801 size; s for a migrant's walk: three a run
export const lerpData = (d, y) => { if (y <= d[0][0]) return d[0][1]; for (let i = 1; i < d.length; i++) if (y <= d[i][0]) return d[i - 1][1] + (d[i][1] - d[i - 1][1]) * (y - d[i - 1][0]) / (d[i][0] - d[i - 1][0]); return d[d.length - 1][1]; };
export const latest = (d, y) => { let r = null; for (const p of d) if (p[0] <= y + 1e-6) r = p; return r; };
export const MARSEILLE = { y: 1720, dead: '50,000', of: '90,000' };   // the last great plague of western Europe, 1720–1722: about 50,000 of Marseille's 90,000 people died (estimates vary)
export const MARRIAGE = { women: '25–26', men: '27–28', never: '10–20%' };   // the European marriage pattern, west of the Hajnal line: ages at first marriage; share never marrying
export const INOCULATION = { montagu: 1721, jenner: 1796 };

// ---------- 4.5 culture, the press and readers ----------
// signatures in French marriage registers (the Maggiolo survey, as Furet and Ozouf give it), percent able to sign
export const LITERACY = { periods: ['1686–1690', '1786–1790'], men: [29, 47], women: [14, 27] };
export const PRESS = { pull: 5 };                      // s per sheet: six a run
export const ART = [
  { name: "Gian Lorenzo Bernini", what: "Baldachin (1623–1634) dan kolonade (1656–1667) Santo Petrus", style: 'Baroque' },
  { name: "Diego Velázquez", what: "Las Meninas (1656), dilukis untuk Philip IV dari Spanyol", style: 'Baroque' },
  { name: "J. S. Bach dan G. F. Handel", what: "kantata dan passion gereja; Messiah karya Handel (1742)", style: 'Baroque' },
  { name: "Rembrandt dan Vermeer", what: "potret, potret kelompok dan adegan rumah tangga Belanda untuk pembeli dari kalangan saudagar", style: 'Dutch Golden Age' },
  { name: "Jacques-Louis David", what: "Sumpah Para Horatius (1784)", style: 'Neoclassical' },
  { name: "Jacques-Germain Soufflot", what: "gereja Sainte-Geneviève, Paris (dimulai 1757), dijadikan Panthéon pada 1791", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "Daniel Defoe", what: "Robinson Crusoe", y: 1719 }, { who: "Samuel Richardson", what: "Pamela", y: 1740 },
  { who: "Henry Fielding", what: "Tom Jones", y: 1749 }, { who: "J. W. von Goethe", what: "Penderitaan Werther Muda", y: 1774 },
  { who: "Jane Austen", what: "Pride and Prejudice", y: 1813 },
];

// ---------- 4.6 enlightened absolutism and the partitions of Poland (pow: prussia, habsburg, russia, poland) ----------
export const POWER = { from: 1740, to: 1800 };
// Poland-Lithuania in 1772, Courland (its vassal) and Polish Livonia with it
const PL1772 = [[16.9, 54.6], [18.4, 54.8], [19.4, 54.4], [19.5, 53.9], [19.8, 53.4], [21.0, 53.2], [22.0, 53.3], [22.8, 53.9], [22.8, 55.05], [21.3, 55.25],
  [21.1, 55.9], [21.0, 56.5], [21.6, 57.4], [22.6, 57.75], [23.5, 57.05], [24.0, 56.85], [25.85, 56.5], [26.4, 56.7], [27.2, 57.1], [28.2, 56.7], [28.3, 56.1],
  [28.8, 55.8], [30.8, 55.6], [31.6, 55.0], [31.3, 54.0], [31.8, 53.0], [31.0, 52.0], [30.5, 51.3], [30.5, 50.4], [31.3, 49.5], [31.0, 48.6], [29.5, 48.0],
  [28.0, 48.2], [26.5, 48.3], [24.8, 48.6], [23.0, 49.0], [22.4, 49.2], [20.5, 49.4], [19.3, 49.5], [18.9, 49.9], [18.6, 50.6], [18.3, 51.2], [17.5, 51.3],
  [16.6, 51.6], [16.0, 52.1], [15.6, 52.6], [16.0, 53.2], [16.6, 53.5]];
const EAST_PRUSSIA = [[19.4, 54.4], [19.9, 54.6], [20.5, 54.95], [21.1, 55.7], [21.3, 55.25], [22.8, 55.05], [22.8, 53.9], [22.0, 53.3], [21.0, 53.2], [19.8, 53.4], [19.5, 53.9]];
const BRANDENBURG = [[10.6, 52.0], [11.0, 52.9], [11.6, 53.1], [12.3, 53.3], [13.3, 53.6], [13.8, 53.9], [14.3, 54.0], [15.5, 54.25], [16.8, 54.65], [17.7, 54.8],
  [17.6, 54.2], [16.9, 54.6], [16.6, 53.5], [16.0, 53.2], [15.6, 52.6], [16.0, 52.1], [15.1, 51.9], [14.7, 51.6], [14.0, 51.6], [13.2, 51.7], [12.3, 51.8], [11.5, 51.8], [10.9, 51.8]];
// Poland's Ukrainian palatinates reach a little past the polygon's edge on the hex grid (Bukovina and Transcarpathia excepted)
const inPL = t => inPoly(PL1772, t.lon, t.lat) || (t.country === 'Ukraine' && t.lon < 29.5 && t.lat > 48.0 && !(t.lon < 24.6 && t.lat < 48.65) && !(t.lon > 25.0 && t.lon < 26.6 && t.lat < 48.6));
const pl = f => tag(t => inPL(t) && f(t));
const DANZIG = [18.65, 54.35], THORN = [18.6, 53.01];
const z72P = pl(t => t.lat > 52.9 && t.lon < 19.8 && dist(t, ...DANZIG) > 0.35 && dist(t, ...THORN) > 0.3);
const z72A = pl(t => t.lon > 19.4 && t.lon < 26.3 && t.lat < (t.lon < 21.4 ? 50.05 : 50.8));
const z72R = pl(t => (t.lat > 55.4 && t.lon > 25.8) || (t.lon > 29.3 && t.lat > 54.0) || (t.lon > 30.0 && t.lat > 52.4));
const z93P = pl(t => t.lon < 20.5 && t.lat > 50.6);
const z93R = pl(t => t.lon > 26.0);
const z95P = pl(t => t.lat > 52.0 && t.lat < 55.05 && t.lon < 23.6);
const z95A = pl(t => t.lat <= 52.0 && t.lon < 24.0);
const SILESIA = is('Poland', t => !inPL(t) && t.lat < 51.8 && t.lon > 14.9 && t.lon < 19.2);
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("Rumania", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("Belarus", t => !inPL(t))) },
  { key: 'p93', pow: 'prussia', a: 1793, where: z93P }, { key: 'r93', pow: 'russia', a: 1793, where: z93R },
  { key: 'p95', pow: 'prussia', a: 1795, where: z95P }, { key: 'a95', pow: 'habsburg', a: 1795, where: z95A }, { key: 'r95', pow: 'russia', a: 1795, where: pl(() => true) },
  { key: 'poland', pow: 'poland', where: pl(() => true) },
  { key: 'silesiaP', pow: 'prussia', seed: [16.9, 51.1], d0: 1740.95, d1: 1742, far: 2.6, where: SILESIA },   // invaded December 1740; ceded 1742
  { key: 'silesiaH', pow: 'habsburg', where: SILESIA },
  { key: 'eastPrussia', pow: 'prussia', where: P(EAST_PRUSSIA) },
  { key: 'brandenburg', pow: 'prussia', where: tag(t => (t.country === 'Germany' || t.country === 'Poland') && inPoly(BRANDENBURG, t.lon, t.lat) || (t.country === 'Poland' && !inPL(t) && t.lat >= 51.8), ['Germany', 'Poland']) },
  { key: 'westlands', pow: 'prussia', where: any(near(7.5, 51.45, 0.55), near(6.2, 51.75, 0.4), near(8.9, 52.3, 0.4)) },   // Mark, Cleves, Minden
  { key: 'eastFrisia', pow: 'prussia', a: 1744, where: near(7.3, 53.4, 0.5) },
  { key: 'bukovina', pow: 'habsburg', a: 1775, where: BUKOVINA },
  { key: 'habsburg', pow: 'habsburg', where: any(C("Austria", "Ceko", "Slovakia", "Hungaria", "Slovenia", "Kroasia", "Belgia", "Luksemburg"),
    is("Rumania", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("Serbia", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("Italia", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("Estonia"), is("Latvia", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("Finlandia", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "Monarki Habsburg", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "Frederick William I", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "“raja prajurit”: membangun tentara hingga sekitar 80,000 orang dan birokrasi yang efisien dan hemat" },
  { key: 'f2', name: "Frederick II (Agung)", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "merebut Silesia; menghapus sebagian besar penyiksaan dalam peradilan; toleransi beragama; sekolah; menyebut dirinya “pelayan pertama” negara; mempertahankan perbudakan tani dan hak istimewa kaum Junker" },
  { key: 'mt', name: "Maria Theresia", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "mereformasi pajak, tentara dan birokrasi setelah kehilangan Silesia; memulai sekolah dasar negeri (1774); membatasi robot (kerja paksa) yang harus ditanggung petani" },
  { key: 'j2', name: "Joseph II", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "Dekret Toleransi (1781); membebaskan para petani hamba dari ikatan pribadi (1781); menutup biara-biara kontemplatif; bahasa Jerman sebagai bahasa pemerintahan" },
  { key: 'c2', name: "Catherine II (Agung)", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "berkirim surat dengan Voltaire dan Diderot; Instruksi (Nakaz, 1767) bersumber dari Montesquieu dan Beccaria; setelah pemberontakan Pugachev (1773–1775) memperkuat kaum bangsawan dan perbudakan tani" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "Inggris", what: "Undang-Undang Toleransi: ibadah bagi kaum Protestan pembangkang" },
  { y: 1781, where: 'Habsburg monarchy', what: "Dekret Toleransi Joseph II bagi kaum Lutheran, Calvinis dan Ortodoks" },
  { y: 1782, where: "Wina dan Austria Hilir", what: "Dekret Toleransi Joseph II bagi kaum Yahudi" },
  { y: 1787, where: "Prancis", what: "Dekret Versailles: status sipil bagi kaum Protestan" },
  { y: 1791, where: "Prancis", what: "kewarganegaraan penuh bagi kaum Yahudi" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "Berlin", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "Wina", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "St Petersburg", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "Warsawa", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "Moskow", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "humanisme Renaisans dan naskah kuno yang ditemukan kembali" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "mesin cetak" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "pelayaran penjelajahan: tanah, tumbuhan dan bangsa baru" },
  { key: 'reform', short: "Reformasi", col: 0, row: 3, name: "Reformasi memecah otoritas Gereja" },
  { key: 'method', short: "metode baru", col: 1, row: 0.8, name: "pengamatan, eksperimen dan matematika" },
  { key: 'laws', short: "hukum alam", col: 1, row: 2.2, name: "hukum alam: alam semesta Newton yang teratur" },
  { key: 'society', short: "akal dan masyarakat", col: 2, row: 0.5, name: "akal diterapkan pada pemerintahan, hukum dan ekonomi" },
  { key: 'religion', short: "deisme dan toleransi", col: 2, row: 1.5, name: "deisme, skeptisisme dan pembelaan atas toleransi" },
  { key: 'public', short: "khalayak pembaca", col: 2, row: 2.5, name: "salon, kedai kopi dan cetakan: khalayak pembaca" },
  { key: 'absolutists', short: "absolutisme tercerahkan", col: 3, row: 0, name: "absolutisme tercerahkan" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "toleransi terhadap minoritas agama" },
  { key: 'market', short: "perdagangan bebas", col: 3, row: 2, name: "perdagangan bebas melawan merkantilisme" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "Revolusi Amerika dan Prancis" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
