// Later Europe and Americas, 1750–1980 CE: every number the pages quote and the figure draws. Works, dates and media are
// the CED's (works.js); sizes, counts and dates beside them are the owning museum's or the published ones, cited in a
// comment. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// a staged drawing: 0 before a, 1 after b, back to 0 over the loop's last tenth so it closes
export const stage = (u, a, b) => smooth(a, b, u) * (1 - smooth(0.92, 1, u));
export const RUN = { cover: 24, orrery: 16, swing: 8, monticello: 18, muybridge: 12, burghers: 18, goldfish: 16, savoye: 20, fallingwater: 18, seagram: 18, carson: 18, jetty: 24, narcissus: 24, migration: 20, lipstick: 16, fountain: 16 };
export const STILL = { cover: 23, orrery: 5, swing: 2, monticello: 14, muybridge: 7, burghers: 6, savoye: 16, fallingwater: 14, seagram: 14, carson: 14, jetty: 10, narcissus: 18, migration: 14, lipstick: 10, fountain: 6 };
export const run = key => RUN[key] ?? 16;
export const clk = (s, key) => s.reduced ? (STILL[key] ?? 0.75 * run(key)) : s.c;
export const U = (s, key) => frac(clk(s, key) / run(key));
export const turn = (s, key) => 2 * Math.PI * U(s, key);

// ---------- the unit: its four topics and their works, in page order (a work suggested twice goes under the first;
// 123, Gauguin, is suggested under no topic and sits in 4.1 beside the other Post-Impressionists) ----------
export const UNIT = { share: '~21%', works: 54, from: 99, to: 152 };
export const TOPICS = [
  { t: '4.1', name: "Tương tác trong và giữa các nền văn hóa", works: [99, 100, 101, 102, 103, 104, 105, 107, 108, 112, 113, 116, 118, 120, 121, 122, 123, 125, 126, 128, 130, 131, 132, 133, 136, 142, 152] },
  { t: '4.2', name: "Mục đích và đối tượng", works: [106, 109, 111, 115, 119, 134, 135, 137, 138, 141, 143, 144, 145, 150] },
  { t: '4.3', name: "Chất liệu, quy trình và kĩ thuật", works: [110, 114, 117, 124, 127, 129, 139, 146, 147, 149] },
  { t: '4.4', name: "Lí thuyết và diễn giải", works: [140, 148, 151] },
];
// the scene key of each work, in the same order
export const SCENE = { 99: 'sorjuana', 100: 'orrery', 101: 'swing', 102: 'monticello', 103: 'horatii', 104: 'washington', 105: 'vigee', 107: 'odalisque', 108: 'liberty', 112: 'westminster', 113: 'stonebreakers', 116: 'lazare', 118: 'velasco', 120: 'starry', 121: 'coiffure', 122: 'scream', 123: 'gauguin', 125: 'victoire', 126: 'demoiselles', 128: 'klimt', 130: 'portuguese', 131: 'goldfish', 132: 'kandinsky', 133: 'kirchner', 136: 'mondrian', 142: 'jungle', 152: 'newcastle',
  106: 'goya', 109: 'oxbow', 111: 'slaveship', 115: 'olympia', 119: 'burghers', 134: 'kollwitz', 135: 'savoye', 137: 'stepanova', 138: 'fur', 141: 'migration', 143: 'alameda', 144: 'fountain', 145: 'woman', 150: 'lipstick',
  110: 'daguerre', 114: 'nadar', 117: 'muybridge', 124: 'carson', 127: 'steerage', 129: 'brancusi', 139: 'fallingwater', 146: 'seagram', 147: 'marilyn', 149: 'bay',
  140: 'fridas', 148: 'narcissus', 151: 'jetty' };
export const ORDER = TOPICS.flatMap(t => t.works);
export const topicOf = n => TOPICS.find(t => t.works.includes(n)).t;

// ---------- the cover: a timeline, 1750 → 1980, each work rising in its year ----------
export const TL = { from: 1750, to: 1980 };
// the loop starts half way, so a reader arriving on the cover sees all the works risen; they rise again over its second half
export const tlYear = u => TL.from + (TL.to - TL.from) * smooth(0.03, 0.5, frac(u + 0.52));
// the movements the CED names, with rough spans, for the timeline's labels
export const ISMS = [["Chủ nghĩa Tân cổ điển", 1765], ["Chủ nghĩa lãng mạn", 1815], ["Chủ nghĩa Hiện thực", 1848], ["Chủ nghĩa Ấn tượng", 1874], ['Post-Impressionism', 1888], ["Chủ nghĩa Lập thể", 1909], ["Chủ nghĩa Siêu thực", 1928], ["Chủ nghĩa Biểu hiện trừu tượng", 1948], ["Pop", 1962], ["Nghệ thuật đất (Earthworks)", 1970]];

// ---------- 4.1 ----------
export const SORJUANA = { died: 1695, painted: 1750 };
// The Oath of the Horatii: commissioned for the Crown in 1784, shown at the Salon of 1785; three brothers, three swords
export const HORATII = { salon: 1785, brothers: 3 };
// Houdon's Washington: commissioned by Virginia's General Assembly in 1784; Houdon at Mount Vernon in October 1785; the
// fasces of 13 rods for the 13 states (Virginia State Capitol)
export const HOUDON = { asked: 1784, visit: 1785, rods: 13 };
// Monticello: begun 1768, remodelled and enlarged 1796–1809 (Thomas Jefferson Foundation)
export const MONTICELLO = { begun: 1768, remodel: 1796, done: 1809, columns: 4 };
// Vigée Le Brun left France in October 1789
export const VIGEE = { fled: 1789 };
// La Grande Odalisque: Kératry's 'three vertebrae too many' (Salon of 1819); the figure draws the extra length
export const ODALISQUE = { salon: 1819, extra: 0.22 };
// the July Revolution: 27–29 July 1830, the 'Three Glorious Days'
export const JULY = { days: 3, year: 1830 };
// Westminster: the old palace burned on 16 October 1834; Barry won the competition of 1836
export const WESTMINSTER = { fire: 1834, won: 1836, built: [1840, 1870] };
// The Stone Breakers: destroyed in 1945 in the Second World War
export const STONE = { lost: 1945, figures: 2 };
// Monet's Saint-Lazare: about a dozen canvases in 1877; several shown at the third Impressionist exhibition that year
export const LAZARE = { canvases: 12, show: 1877 };
// The Starry Night: eleven stars and a crescent moon (MoMA); painted at Saint-Rémy, June 1889
export const STARRY = { stars: 11 };
// Cassatt: a set of ten color prints, after the 1890 show of Japanese prints at the École des Beaux-Arts
export const CASSATT = { set: 10, show: 1890 };
// Gauguin: about 139 × 375 cm (MFA Boston)
export const GAUGUIN = { h: 139, w: 375 };
// Cézanne painted Mont Sainte-Victoire more than 60 times, in oil and watercolor
export const CEZANNE = { times: 60 };
// Les Demoiselles d'Avignon: 243.9 × 233.7 cm (MoMA); five figures
export const DEMOISELLES = { h: 243.9, w: 233.7, figures: 5, shown: 1916 };
// Klimt's Kiss: 180 × 180 cm (Belvedere)
export const KLIMT = { cm: 180 };
// Matisse's Goldfish: four fish
export const GOLDFISH = { fish: 4 };

// ---------- 4.2 ----------
// The Disasters of War: 80 plates in the first edition, published in 1863, 35 years after Goya's death (1828)
export const GOYA = { plates: 80, died: 1828, published: 1863 };
// the Zong, 1781: about 133 enslaved Africans thrown overboard so the owners could claim insurance
export const ZONG = { year: 1781, dead: 133, ra: 1840 };
// Olympia: painted 1863, shown at the Salon of 1865; Titian's Venus of Urbino, 1538
export const OLYMPIA = { salon: 1865, titian: 1538 };
// the Burghers: six men, the siege of Calais 1346–1347; commissioned 1884, unveiled 1895
export const BURGHERS = { men: 6, siege: 1347, asked: 1884, unveiled: 1895, plinth: 1.6 };
// Liebknecht murdered 15 January 1919
export const KOLLWITZ = { murdered: 1919 };
// Le Corbusier's five points (1926)
export const FIVE = ["Pilotis", "Mặt bằng tự do", "Mặt tiền tự do", "Cửa sổ băng ngang", "Vườn mái"];
// the First Five-Year Plan, 1928–1932, declared fulfilled in four years and three months
export const PLAN = { from: 1928, to: 1932 };
// Lawrence: 60 panels; the odd numbers at the Phillips Collection, the even at MoMA
export const MIGRATION = { panels: 60, n: 49, colors: 6 };
// Rivera's Alameda fresco: 4.17 × 15.67 m (Museo Mural Diego Rivera)
export const ALAMEDA = { h: 4.2, w: 15.7 };
// Fountain: submitted in 1917; the second version made in 1950
export const FOUNTAIN = { first: 1917, second: 1950 };
// Oldenburg's Lipstick: installed at Yale on 15 May 1969, remade in steel in 1974; about 24 ft (7.3 m) tall
export const LIPSTICK = { installed: 1969, remade: 1974, ft: 24 };

// ---------- 4.3 ----------
// the daguerreotype: shown 1837, made public in Paris in August 1839
export const DAGUERRE = { made: 1837, public: 1839 };
// Nadar's first aerial photographs, 1858
export const NADAR = { aerial: 1858 };
// Muybridge, 1878: twelve cameras tripped by threads across the track
export const MUYBRIDGE = { cameras: 12 };
// Carson, Pirie, Scott: twelve stories as extended (1903–04)
export const CARSON = { floors: 12 };
// Fallingwater: 1936–1939, for Edgar J. Kaufmann
export const FALLING = { terraces: 3 };
// Seagram: 38 stories, about 157 m (516 ft), set back about 27 m (90 ft; some sources say 100 ft) from Park Avenue behind its plaza
export const SEAGRAM = { floors: 38, m: 157, back: 27 };
// Marilyn Diptych: 50 images, two panels of 25 (5 × 5)
export const MARILYN = { per: 25, side: 5 };

// ---------- 4.4 ----------
// Narcissus Garden: 1,500 mirror balls at the 1966 Venice Biennale, offered at 1,200 lire each
export const NARCISSUS = { balls: 1500, lire: 1200, year: 1966 };
// Spiral Jetty: about 1,500 ft (457 m) long, 15 ft (4.6 m) wide, about 6,650 tons of basalt and earth; April 1970
export const JETTY = { ft: 1500, wide: 15, tons: 6650, built: 1970 };
// the lake's level over a run: high water drowns the coil, low water leaves it white with salt
export const lakeLevel = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
