// Medieval Europe and Japan (World History 6–7, chapter 11): every date, place and number the pages, plates, readouts
// and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's
// run. Regions are rules on a map tile's country and [lon, lat]: a schematic of who ruled where, not a survey.
// Sources (Britannica unless noted): Charlemagne (king of the Franks from 768, crowned emperor by Pope Leo III on
// Christmas Day 800, died 814); the Treaty of Verdun (843) splitting the empire among his three grandsons; the First
// Crusade (called by Pope Urban II at Clermont, 1095; Jerusalem taken in 1099; Saladin retook it in 1187); Magna Carta
// (sealed by King John at Runnymede, 1215); the Black Death (reached Sicily at Messina in October 1347, swept Europe
// to 1351, killing perhaps a third to a half of its people); Japan (Buddhism arrives from the Korean kingdom of Paekche
// in the mid-500s, 538 or 552; Prince Shotoku, 574–622, and his Seventeen-Article Constitution, 604, by tradition: some historians think the surviving text is later; Heian-kyo, now
// Kyoto, the capital from 794; Nara the capital from 710; The Tale of Genji by Murasaki Shikibu, early 1000s; Minamoto Yoritomo's shogunate at
// Kamakura from 1185, named shogun 1192; the Mongol invasions of 1274 and 1281). About three-quarters of Japan is
// mountainous (Britannica).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);

// ---------- 11.1 Charlemagne's empire, and its split at Verdun ----------
export const CHARLES = { king: 768, crowned: 800, died: 814, verdun: 843 };
// the empire at Charlemagne's death (schematic): the Franks' lands, northern Italy and the Spanish March
export const inEmpire = t => ['France', "벨기에", "네덜란드", "룩셈부르크", "스위스"].includes(t.country)
  || (t.country === 'Germany' && t.lon < 12.5) || (t.country === 'Austria' && t.lon < 14) || (t.country === 'Czechia' && t.lon < 13)
  || (t.country === 'Italy' && t.lat > 41.6) || (t.country === 'Spain' && t.lon > 0.4 && t.lat > 41) || (t.country === 'Slovenia');
// the three kingdoms of 843: 0 West Francia, 1 Middle Francia (with Italy), 2 East Francia
export const third = t => t.country === 'Italy' || (t.country === 'France' && t.lon > 8.4) ? 1 : t.lon < 4.8 ? 0 : t.lon < 7.8 && t.lat > 43 ? 1 : t.lon < 6.5 ? 1 : 2;
export const VERDUN = [["서프랑크", "대머리왕 샤를", 'red'], ["중프랑크", "로타르", 'dark'], ["동프랑크", "독일왕 루트비히", 'blue']];
export const SEED = [6.08, 50.78];   // Aachen, Charlemagne's capital
export const EMP = { run: 20, from: 760, to: 860 };
export const empU = c => frac(c / EMP.run);
export const empYear = c => EMP.from + (EMP.to - EMP.from) * clamp01((empU(c) - 0.04) / 0.76);
// a tile's height: the empire spreads out from Aachen between 768 and 800; everything sinks at the run's end
export const empOn = (t, c) => { const y = empYear(c), d0 = CHARLES.king + (CHARLES.crowned - CHARLES.king) * Math.min(dist(t, ...SEED) / 9, 1); return smooth(d0 - 4, d0 + 4, y) * (1 - smooth(0.93, 0.99, empU(c))); };
export const split = c => smooth(CHARLES.verdun - 3, CHARLES.verdun + 3, empYear(c));
export const EMP_EVENTS = [[768, "샤를마뉴가 프랑크 왕이 됨"], [800, "교황 레오 3세가 로마에서 황제로 대관함"], [814, "샤를마뉴가 세상을 떠남"], [843, "베르됭 조약으로 제국이 셋으로 갈라짐"]];
export const empEvent = c => { const y = empYear(c); let e = null; for (const x of EMP_EVENTS) if (x[0] <= y) e = x; return e; };

// ---------- 11.2, 11.7 the feudal pyramid: who owed what to whom ----------
export const RANKS = [
  { key: 'king', eu: 'king', euWhat: "이론상 모든 땅을 소유하고 영주에게 봉토를 줌", jp: "천황과 쇼군", jpWhat: "천황은 군림하고, 최고 장군인 쇼군이 다스림" },
  { key: 'lords', eu: "영주(귀족과 주교)", euWhat: "봉토를 가지고 있었고, 왕에게 군인과 조언을 바칠 의무가 있었음", jp: 'daimyo', jpWhat: "큰 땅의 주인들; 쇼군에게 병사를 바칠 의무가 있었다" },
  { key: 'knights', eu: 'knights', euWhat: "말을 탄 전사들; 땅을 받는 대가로 영주를 위해 싸웠다", jp: 'samurai', jpWhat: "영주를 섬기기로 맹세한 전사들" },
  { key: 'peasants', eu: "농민과 농노", euWhat: "땅을 일구었다; 영주에게 노동과 곡식을 바칠 의무가 있었다", jp: "농민, 장인, 상인", jpWhat: "농사를 짓고 물건을 만들었다; 영주에게 쌀을 바쳤다" },
];
export const FEUD = { run: 12 };
export const feudU = c => frac(c / FEUD.run);
// land (fiefs) passes down the pyramid in the first half of the run; service and loyalty go back up in the second
export const landDown = c => smooth(0.05, 0.45, feudU(c));
export const serviceUp = c => smooth(0.5, 0.9, feudU(c));
export const FEUD_STEPS = [[0, "땅은 아래로 내려간다: 가신마다 봉토 하나씩"], [0.48, "충성, 병사, 곡식은 위로 돌아간다"]];
export const feudStep = c => stepOf(FEUD_STEPS, feudU(c));

// ---------- 11.3 the manor: a year of the three-field system ----------
export const MANOR = { run: 24, years: 3 };
export const FIELDS = ["밀이나 호밀, 가을에 파종", "귀리, 완두나 콩, 봄에 파종", "휴경지: 쉬는 땅"];
export const manorU = c => frac(c / MANOR.run);
export const manorYear = c => Math.min(MANOR.years - 1, Math.floor(manorU(c) * MANOR.years));
// which crop each of the three fields carries in a year: the roles turn by one each year, so each field rests every third year
export const fieldRole = (field, year) => (field + year) % 3;
export const seasonU = c => frac(manorU(c) * MANOR.years);
export const growth = c => smooth(0.08, 0.6, seasonU(c)) * (1 - smooth(0.78, 0.9, seasonU(c)));
export const TITHE = 0.1;   // a tenth of the harvest owed to the Church

// ---------- 11.4 the First Crusade ----------
export const CRUSADE = { called: 1095, jerusalem: 1099, saladin: 1187, run: 16,
  route: [[3.08, 45.78], [6, 48], [11, 48.5], [16.4, 48.2], [21, 45.5], [26, 42.5], [28.98, 41.01], [30.5, 39.8], [33, 37.5], [36.16, 36.2], [35.5, 34], [35.21, 31.77]] };
export const PL = { clermont: [3.08, 45.78], constantinople: [28.98, 41.01], antioch: [36.16, 36.2], jerusalem: [35.21, 31.77], rome: [12.5, 41.9], aachen: [6.08, 50.78],
  runnymede: [-0.56, 51.44], messina: [15.55, 38.19], kyoto: [135.77, 35.01], kamakura: [139.55, 35.32], nara: [135.8, 34.69], paekche: [127.0, 36.5] };
export const crusU = c => frac(c / CRUSADE.run);
export const crusYear = c => CRUSADE.called + (CRUSADE.jerusalem + 0.6 - CRUSADE.called) * clamp01((crusU(c) - 0.04) / 0.8);
export const crusAlong = c => smooth(0.04, 0.84, crusU(c)) * (1 - smooth(0.93, 0.99, crusU(c)));

// ---------- 11.5 Magna Carta and the Black Death ----------
export const MAGNA = 1215;
export const PLAGUE = { from: 1346.5, to: 1352, run: 22, share: [1 / 3, 1 / 2],
  // where it came ashore, and when (years, as decimals): the spread runs about 7 degrees a year from each (schematic)
  seeds: [[15.55, 38.19, 1347.8], [5.37, 43.3, 1348.0], [-2.45, 50.6, 1348.5], [5.32, 60.39, 1349.4]], speed: 7 };
export const plagueU = c => frac(c / PLAGUE.run);
export const plagueYear = c => PLAGUE.from + (PLAGUE.to - PLAGUE.from) * clamp01((plagueU(c) - 0.04) / 0.78);
export const arrival = t => Math.min(...PLAGUE.seeds.map(([lo, la, y]) => y + dist(t, lo, la) / PLAGUE.speed));
export const plagueOn = (a, c) => smooth(a - 0.15, a + 0.15, plagueYear(c)) * (1 - smooth(0.93, 0.99, plagueU(c)));

// ---------- 11.6, 11.7 Japan ----------
export const JAPAN = { buddhism: 552, shotoku: [574, 622], constitution: 604, heian: 794, genji: 1000, kamakura: 1185, shogun: 1192, mongols: [1274, 1281], mountains: 0.75 };
export const JP = { run: 20, from: 500, to: 1300 };
export const jpU = c => frac(c / JP.run);
export const jpYear = c => JP.from + (JP.to - JP.from) * clamp01((jpU(c) - 0.04) / 0.8);
export const JP_EVENTS = [[552, "불교가 한국에서 들어온다(어떤 기록에는 538년)"], [604, "전승에 따르면 쇼토쿠 태자의 십칠조 헌법"], [794, "수도가 헤이안쿄(교토)로 옮겨진다"],
  [1000, "이 무렵 무라사키 시키부가 《겐지 이야기》를 쓴다"], [1185, "미나모토노 요리토모의 가마쿠라 정부"], [1192, "요리토모가 쇼군에 임명된다"], [1274, "첫 번째 몽골 침입이 실패한다"]];
export const jpEvent = c => { const y = jpYear(c); let e = null; for (const x of JP_EVENTS) if (x[0] <= y) e = x; return e; };
// the capital the figure lights: Nara, then Heian-kyo, then Kamakura
export const capital = c => { const y = jpYear(c); return y < 794 ? 'nara' : y < 1185 ? 'kyoto' : 'kamakura'; };
// Buddhism's crossing from Korea: drawn over the years 540–600
export const crossing = c => smooth(540, 600, jpYear(c)) * (1 - smooth(0.93, 0.99, jpU(c)));
