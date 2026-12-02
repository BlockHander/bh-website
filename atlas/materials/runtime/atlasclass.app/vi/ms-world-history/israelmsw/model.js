// Ancient Israel and Judaism (World History 6–7, chapter 4; the usual grade 6 unit on the Hebrews, e.g. CA HSS 6.3):
// every date, place and number the pages, plates, readouts and figure use, and the clock of each scene. Pure functions
// of the clock (seconds); every loop closes on its scene's run. Negative years are BCE.
// Religious tradition is told as the Hebrew Bible tells it (Abraham, Moses, the Exodus: Genesis 11–25, Exodus 1–20,
// Deuteronomy 5); dates are historians' and approximate where they say "about". Sources: Britannica (biblical
// literature: the divided monarchy from Solomon's death, given there as 922 BCE and by many others as about 930 BCE;
// Israel's fall to Assyria 722–721 BCE; Jerusalem and the First Temple destroyed by Babylon 586 BCE, a date some
// scholars give as 587); the Merneptah Stele, about 1208 BCE, the earliest known mention of "Israel" outside the Bible;
// Cyrus takes Babylon 539 BCE and lets exiles return; the Second Temple finished about 516 BCE (Ezra 6, "the sixth year
// of Darius"); Rome destroys the Second Temple 70 CE; the Bar Kokhba revolt 132–135 CE; "diaspora", Greek for
// "scattering". The kingdoms' borders are drawn as simple outlines, a schematic of where each ruled, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const yr = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- places ([lon, lat]) ----------
export const PL = {
  ur: [46.1, 30.96], harran: [39.03, 36.86], shechem: [35.28, 32.21], jerusalem: [35.23, 31.78], samaria: [35.19, 32.28],
  babylon: [44.42, 32.54], memphis: [31.25, 29.85], nineveh: [43.15, 36.36], damascus: [36.29, 33.51],
  alexandria: [29.92, 31.2], rome: [12.5, 41.9], antioch: [36.16, 36.2], cordoba: [-4.78, 37.88], susa: [48.25, 32.19],
};
// Canaan, the land between the Jordan River and the Mediterranean; Israel (north) and Judah (south) after the split
export const CANAAN = [[34.2, 31.0], [35.3, 30.6], [36.2, 31.0], [36.3, 33.4], [35.6, 33.6], [34.9, 33.1]];
export const ISRAEL = [[34.5, 32.0], [36.4, 32.0], [36.4, 33.5], [35.6, 33.6], [34.7, 33.1]];
export const JUDAH = [[34.2, 31.0], [35.3, 30.6], [35.9, 30.8], [36.0, 32.0], [34.5, 32.0]];

// the great rivers on either side ([lon, lat]): the lower Nile, the Euphrates and the Tigris
export const RIVERS = {
  nile: [[32.6, 25.7], [31.9, 26.6], [31.2, 27.2], [30.9, 28.5], [31.2, 30.0], [30.9, 30.8], [30.4, 31.4]],
  euphrates: [[38.8, 38.9], [38.0, 36.8], [39.0, 36.0], [40.1, 35.3], [41.4, 34.4], [42.8, 33.6], [44.3, 32.6], [45.4, 31.6], [46.4, 31.0], [47.4, 30.9]],
  tigris: [[40.2, 37.9], [42.2, 37.3], [43.1, 36.3], [43.6, 35.0], [44.4, 33.3], [45.6, 32.5], [46.9, 31.6], [47.4, 31.0]],
};

// ---------- 4.1 Abraham's journey, as Genesis tells it: Ur to Harran to Canaan ----------
export const ABRAHAM_ROUTE = [PL.ur, [44.4, 33.0], [42, 34.5], [40.2, 35.8], PL.harran, [37.2, 36.2], [36.8, 34.6], PL.damascus, PL.shechem];
export const ABE = { run: 14 };
export const abeU = c => smooth(0.06, 0.7, frac(c / ABE.run)) * (1 - smooth(0.9, 0.98, frac(c / ABE.run)));
export const STELE = -1208;           // the Merneptah Stele: "Israel" in an Egyptian inscription
// ---------- 4.2 the Ten Commandments ----------
// the Ten Commandments (Exodus 20, Deuteronomy 5), shortened; Jewish and Christian traditions group them a little differently
export const TEN = [
  "Chỉ thờ một Đức Chúa duy nhất",
  "Không làm ngẫu tượng để thờ",
  "Không dùng tên Đức Chúa một cách bất kính",
  "Giữ ngày Sabbath là ngày thánh",
  "Hãy hiếu kính cha mẹ",
  "Không giết người",
  "Chung thủy trong hôn nhân",
  "Không trộm cắp",
  "Không nói dối về người khác",
  "Không ghen tị với những gì người khác có",
];
export const TAB = { run: 20 };
export const tabStep = c => Math.min(TEN.length - 1, Math.floor(frac(c / TAB.run) * TEN.length));

// ---------- 4.3 the Torah: five books on one scroll, and the three parts of the Hebrew Bible ----------
export const BOOKS = ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"];
export const TANAKH = [["Torah", "Lời Dạy: năm cuốn sách của Moses"], ['Nevi’im', "các Ngôn sứ"], ["Ketuvim", "các Tác phẩm: Thi Thiên, Châm Ngôn và nhiều sách khác"]];
export const SCROLL = { run: 20 };
// the scroll unrolls to each book in turn and back: u ∈ [0, 1] across the five
export const scrollU = c => { const u = frac(c / SCROLL.run); return u < 0.5 ? smooth(0, 0.45, u) : 1 - smooth(0.55, 1, u); };
export const bookAt = c => Math.min(BOOKS.length - 1, Math.floor(scrollU(c) * BOOKS.length * 0.999));

// ---------- 4.4 the kingdoms: united, split, Israel falls ----------
export const DAVID = -1000, SOLOMON = -950, SPLIT = -930, ASSYRIA = -722;
export const KING = { run: 18, from: -1020, to: -700 };
export const kingYear = c => KING.from + (KING.to - KING.from) * clamp01((frac(c / KING.run) - 0.04) / 0.84);
export const kingStage = y => y < SPLIT ? "một vương quốc dưới thời David và Solomon" : y < ASSYRIA ? "hai vương quốc: Israel và Judah" : "Assyria đã chinh phục Israel";

// ---------- 4.5 exile and return ----------
export const EXILE = { first: -597, fall: -586, cyrus: -539, temple2: -516, run: 18, from: -600, to: -510 };
export const EXILE_ROUTE = [PL.jerusalem, [35.9, 32.9], PL.damascus, [36.6, 34.9], [37.6, 36.1], [38.9, 35.9], [40.4, 34.6], [42.5, 33.7], PL.babylon];
export const exYear = c => EXILE.from + (EXILE.to - EXILE.from) * clamp01((frac(c / EXILE.run) - 0.04) / 0.84);
// the exiles' march: out by 586 BCE, back after 539 BCE (u along the route, 0 at Jerusalem)
export const exU = y => y < EXILE.fall ? smooth(EXILE.first, EXILE.fall, y) : y < EXILE.cyrus ? 1 : 1 - smooth(EXILE.cyrus, EXILE.cyrus + 12, y);
export const exStage = y => y < EXILE.fall ? "Babylon chiếm Jerusalem; những người bị lưu đày đầu tiên" : y < EXILE.cyrus ? "bị lưu đày ở Babylon" : y < EXILE.temple2 ? "Cyrus cho những người bị lưu đày về quê" : "Đền thờ Thứ hai được hoàn thành";

// ---------- 4.6 the diaspora: Jewish communities around the Mediterranean and beyond (Roman times, schematic) ----------
export const TEMPLE_FALL = 70, BAR_KOKHBA = [132, 135];
export const COMMUNITIES = [["Babylon", 'babylon'], ["Alexandria", 'alexandria'], ["Antioch", 'antioch'], ["Roma", 'rome'], ["Susa", 'susa'], ["Córdoba", 'cordoba']];
export const DIA = { run: 16 };
export const diaU = (i, c) => { const u = frac(c / DIA.run); return smooth(0.05 + i * 0.1, 0.25 + i * 0.1, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 4.7 roots: Judaism, then Christianity and Islam, which grew from it ----------
export const FAITHS = [
  { name: 'Judaism', from: -1000, what: "một Đức Chúa duy nhất; Torah; giao ước với Abraham và Moses" },
  { name: "Kitô giáo", from: 30, what: "phát triển từ lời dạy của Jesus, một người Do Thái; giữ Kinh Thánh Hebrew làm Cựu Ước của mình" },
  { name: "Hồi giáo", from: 610, what: "tôn vinh Abraham và Moses là các nhà tiên tri của một Đức Chúa duy nhất" },
];
// (the loop starts 4.5 s in, so the reduced-motion still, at 9 s, shows all three faiths)
export const ROOTS = { run: 15, from: -1200, to: 800, off: 4.5 };
export const rootsYear = c => ROOTS.from + (ROOTS.to - ROOTS.from) * clamp01((frac((c + ROOTS.off) / ROOTS.run) - 0.04) / 0.84);
