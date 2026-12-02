// Renaissance, Reformation and exploration (World History 6–7, chapter 12): every date, place and number the pages,
// plates, readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes
// on its scene's run. Regions are rules on a map tile's country and [lon, lat]: a schematic, not a survey.
// Sources (Britannica unless noted): Cosimo de’ Medici (dominant in Florence from 1434), Lorenzo de’ Medici (died 1492);
// Brunelleschi's dome of Florence Cathedral (built 1420–1436); Leonardo da Vinci (1452–1519); Michelangelo's David
// (1501–1504) and Sistine Chapel ceiling (1508–1512); Gutenberg (printing with movable metal type at Mainz, c. 1450; the
// Gutenberg Bible, finished c. 1455, about 180 copies); printing in more than 200 European towns by 1500; Luther's
// Ninety-five Theses (Wittenberg, 1517; whether he nailed them to a church door is questioned) and the Diet of Worms (1521); Henry VIII's Act of Supremacy (1534); the Jesuits
// (approved 1540); Calvin in Geneva (from 1541); the Council of Trent (1545–1563); Zheng He's voyages (1405–1433); Dias
// round the Cape of Good Hope (1488); Columbus (landfall 12 October 1492); da Gama at Calicut (1498); Magellan's fleet
// (1519–1522; Magellan killed in the Philippines, 1521; Elcano brought the Victoria home with 18 men); Copernicus,
// On the Revolutions (1543); Galileo (telescope 1609, Jupiter's moons January 1610, trial 1633).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);

// ---------- 12.1 the Italian city-states ----------
export const CITIES = [
  { key: 'florence', name: "Firenze", at: [11.26, 43.77], what: "ngân hàng và len; trên thực tế do nhà Medici cai trị" },
  { key: 'venice', name: "Venice", at: [12.33, 45.44], what: "một nước cộng hòa trên biển buôn bán với phương Đông" },
  { key: 'milan', name: "Milan", at: [9.19, 45.46], what: "một công quốc giàu có nhờ thủ công và vũ khí" },
  { key: 'genoa', name: "Genoa", at: [8.93, 44.41], what: "một nước cộng hòa trên biển của các thương nhân và chủ ngân hàng" },
  { key: 'rome', name: "Roma", at: [12.5, 41.9], what: "thành phố của các giáo hoàng, những người bảo trợ nghệ thuật lớn" },
];
export const MEDICI = { cosimo: 1434, lorenzoDied: 1492 };
export const PL = { wittenberg: [12.65, 51.87], geneva: [6.14, 46.2], trent: [11.12, 46.07], mainz: [8.27, 50.0], london: [-0.13, 51.5], rome: [12.5, 41.9] };

// ---------- 12.2 Brunelleschi's dome, built ring by ring ----------
export const DOME = { from: 1420, to: 1436, rings: 12, run: 18 };
export const domeU = c => frac(c / DOME.run);
export const domeYear = c => DOME.from + (DOME.to - DOME.from) * clamp01((domeU(c) - 0.04) / 0.76);
// how many rings are up (0 … rings); all taken down at the run's end for the next loop
export const ringsUp = c => DOME.rings * clamp01((domeYear(c) - DOME.from) / (DOME.to - DOME.from)) * (1 - smooth(0.93, 0.99, domeU(c)));
export const ART = { leonardo: [1452, 1519], david: [1501, 1504], sistine: [1508, 1512] };

// ---------- 12.3 the printing press ----------
export const PRESS = { year: 1450, bible: 1455, copies: 180, towns: 200, run: 24, pulls: 4 };
export const pressU = c => frac(c / PRESS.run);
// one pull of the press: ink the type, slide the sheet in, screw the platen down, lift it, take the sheet off
export const pullU = c => frac(pressU(c) * PRESS.pulls);
export const platen = c => { const u = pullU(c); return smooth(0.3, 0.45, u) * (1 - smooth(0.55, 0.7, u)); };
export const sheetsDone = c => Math.floor(pressU(c) * PRESS.pulls + 0.15);   // a sheet joins the pile as it comes off

// ---------- 12.4 the Reformation: the main churches by about 1600 (schematic) ----------
export const THESES = 1517, WORMS = 1521, SUPREMACY = 1534, JESUITS = 1540, CALVIN = 1541, TRENT = [1545, 1563];
export const FAITHS = [
  { key: 'lutheran', name: "Luther", pal: 'red', from: PL.wittenberg, y0: 1520, far: 14, span: 40,
    where: t => ["Đan Mạch", "Na Uy", "Thụy Điển", "Phần Lan", "Estonia", "Latvia"].includes(t.country) || (t.country === 'Germany' && t.lat > 50.4 && t.lon > 7.5) },
  { key: 'reformed', name: "Cải cách (Calvin)", pal: 'blue', from: PL.geneva, y0: 1536, far: 16, span: 30,
    where: t => (t.country === 'Switzerland' && t.lat > 46.9) || (t.country === 'Switzerland' && t.lon < 7.2) || (t.country === 'Netherlands' && t.lat > 51.6) || (t.country === 'United Kingdom' && t.lat > 55.4 && t.lon > -7.6) },
  { key: 'anglican', name: "Giáo hội Anh", pal: 'dark', from: PL.london, y0: SUPREMACY, far: 6, span: 10,
    where: t => t.country === 'United Kingdom' && t.lat <= 55.4 && t.lon > -5.6 },
];
export const REF = { run: 20, from: 1510, to: 1600 };
export const refU = c => frac(c / REF.run);
export const refYear = c => REF.from + (REF.to - REF.from) * clamp01((refU(c) - 0.04) / 0.78);
export const faithOn = (F, t, c) => { const y = refYear(c), d0 = F.y0 + F.span * Math.min(dist(t, ...F.from) / F.far, 1); return smooth(d0 - 2, d0 + 2, y) * (1 - smooth(0.93, 0.99, refU(c))); };
export const REF_EVENTS = [[1517, "Luther viết Chín mươi lăm luận đề"], [1521, "Luther từ chối rút lại lời nói tại Worms"], [1534, "Henry VIII đứng đầu Giáo hội Anh"], [1540, "giáo hoàng chấp thuận dòng Tên"],
  [1541, "Calvin lãnh đạo Geneva"], [1545, "Công đồng Trent khai mạc"], [1563, "Công đồng Trent bế mạc"]];
export const refEvent = c => { const y = refYear(c); let e = null; for (const x of REF_EVENTS) if (x[0] <= y) e = x; return e; };

// ---------- 12.5 the voyages, one after another ----------
export const VOY = [
  { key: 'dias', who: "Bartolomeu Dias", years: '1487–1488', flag: "Bồ Đào Nha", what: "người châu Âu đầu tiên đi vòng qua mũi cực nam của châu Phi",
    legs: [[[-9.14, 38.72], [-17, 21], [-14, 5], [5, -6], [11, -17], [18.4, -34.6], [26.5, -33.8]]] },
  { key: 'columbus', who: "Christopher Columbus", years: '1492', flag: "Tây Ban Nha", what: "vượt Đại Tây Dương và đến được vùng Caribe",
    legs: [[[-6.9, 37.2], [-15.4, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24.1], [-77.5, 21.5]]] },
  { key: 'gama', who: "Vasco da Gama", years: '1497–1498', flag: "Bồ Đào Nha", what: "người đầu tiên đi thuyền từ châu Âu vòng qua châu Phi đến Ấn Độ",
    legs: [[[-9.14, 38.72], [-23.5, 15], [-25, -10], [-10, -30], [18.4, -34.8], [35, -24], [40.5, -15], [40.1, -3.2], [60, 6], [75.8, 11.25]]] },
  { key: 'magellan', who: "Ferdinand Magellan và Juan Sebastián Elcano", years: '1519–1522', flag: "Tây Ban Nha", what: "chuyến đi đầu tiên vòng quanh thế giới",
    // the Pacific crossing leaves the map's west edge and comes in at its east edge, so the route is drawn in two legs
    legs: [[[-6, 37.4], [-25, 10], [-34, -8], [-43, -23], [-60, -42], [-70, -53], [-78, -48], [-95, -30], [-130, -15], [-169, -5]],
      [[189, 2], [165, 10], [144.8, 13.4], [123.9, 10.3], [127.5, 0.8], [110, -10], [80, -25], [40, -36], [18.4, -35], [5, -15], [-20, 10], [-17, 28], [-6, 37.4]]] },
];
export const ZHENG = [1405, 1433];
export const VOYAGE = { run: 28 };
export const voyU = c => frac(c / VOYAGE.run);
// each voyage gets a quarter of the run: its route grows over most of it, and stays drawn until the run's end
export const voyNow = c => Math.min(VOY.length - 1, Math.floor(voyU(c) * VOY.length));
export const voyAlong = (i, c) => smooth(0.05, 0.85, voyU(c) * VOY.length - i) * (1 - smooth(0.95, 0.995, voyU(c)));
export const MAGELLAN = { crew: [270, 18], killed: 1521 };   // about 270 set out; 18 came home on the Victoria

// ---------- 12.6 the Columbian Exchange ----------
export const TO_AMERICAS = ['horses', 'cattle', 'pigs', 'wheat', 'sugarcane', "bệnh đậu mùa và bệnh sởi"];
export const TO_EUROPE = ['maize', 'potatoes', 'tomatoes', 'cacao', 'tobacco'];
export const EX = { run: 16, route: [[-6.9, 37.2], [-16, 28], [-40, 25], [-62, 20], [-74, 20]] };
export const exU = (c, j) => frac(c / EX.run + j / 2);

// ---------- 12.7 the sky: the Sun-centered system Copernicus proposed (speeds and sizes not to scale) ----------
export const COPERNICUS = 1543, GALILEO = { telescope: 1609, moons: 1610, trial: 1633 };
export const SKY = { run: 48 };
// [name, orbit radius, turns per run]: the inner planets in about their real order of speed; Jupiter and Saturn far too fast
export const PLANETS = [["Thủy ngân", 1.6, 16], ["Venus", 2.4, 6], ['Earth', 3.3, 4], ["Sao Hỏa", 4.3, 2], ['Jupiter', 5.8, 1], ['Saturn', 7.2, 1]];
export const angleOf = (turns, c, k = 0) => 2 * Math.PI * (turns * c / SKY.run + k * 0.17);
