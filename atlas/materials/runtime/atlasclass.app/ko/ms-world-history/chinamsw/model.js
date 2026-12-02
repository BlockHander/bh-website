// Ancient China (World History 6–7, chapter 6): every date and number the pages, plates, readouts and figure use,
// and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run. Negative
// years are BCE. Sources (Britannica unless noted): Shang c. 1600–1046 BCE (1046 is the date most
// now use for the Zhou conquest; others are argued), oracle-bone writing; Zhou 1046–256 BCE and
// the Mandate of Heaven; the Warring States 475–221 BCE; Confucius 551–479 BCE; Qin unification 221 BCE, Shi Huangdi
// emperor 221–210 BCE, the dynasty's end 206 BCE, standard script, coins, weights and measures; the terracotta army
// (found 1974, some 8,000 figures estimated); Han 206 BCE–220 CE, Wudi r. 141–87 BCE, the imperial academy 124 BCE,
// Zhang Qian's mission from 138 BCE, Cai Lun's report on paper 105 CE; the Han census of 2 CE (about 59.6 million
// people). The Huang He about 5,460 km long, the Yangtze about 6,300 km. Dynasty borders are drawn as simple outlines,
// a schematic of where each ruled, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const k = x => Math.round(x).toLocaleString('en-US');
// a year as the book writes it: BCE or CE, a comma only from 10,000 up
export const yr = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const span = (a, b) => b < 0 ? `${-a}–${-b} BCE` : a < 0 ? `기원전 ${-a}년~기원후 ${b}년` : `${a}–${b}년`;

// ---------- the land ----------
export const RIVERS = {
  huang: { name: "황허(황하)", km: 5460, pts: [[96, 35], [101, 36], [104, 36.5], [106, 39], [108, 40.6], [111, 40.3], [111, 37], [110.5, 35], [113, 34.8], [116, 35.6], [118.9, 37.7]] },
  yangtze: { name: "창장(양쯔강)", km: 6300, pts: [[91, 33.5], [97, 32], [99, 28], [101, 26.5], [104, 28.7], [107, 29.6], [111, 30.6], [114.3, 30.6], [117, 31], [121.5, 31.5]] },
};
export const BARRIERS = [["히말라야산맥", 86, 28.5], ["티베트 고원", 88, 33.5], ["타클라마칸 사막", 83, 39], ["고비 사막", 105, 43.5]];

// ---------- the dynasties: when, and roughly where (outlines in [lon, lat]) ----------
export const DYN = [
  { key: 'shang', name: "상", a: -1600, b: -1046, c: true, poly: [[110, 33], [118, 33], [119, 37.5], [114, 39], [110, 36.5]] },
  // the Zhou's last king fell in 256 BCE, but the warring states it had split into fought on until 221 BCE (b)
  { key: 'zhou', name: "주", a: -1046, b: -221, end: -256, poly: [[104, 32], [111, 30], [121, 31], [122, 37], [118, 41], [111, 40.5], [104, 36.5]] },
  { key: 'qin', name: "진", a: -221, b: -206, poly: [[98, 36], [103.5, 30], [103, 24.5], [110, 21.5], [117, 23.5], [121, 28], [122, 32], [122, 39], [124, 41], [118, 42], [110, 41], [104, 38.5]] },
  { key: 'han', name: "한", a: -206, b: 220, poly: [[93, 40.5], [94, 38], [100, 35.5], [98, 30], [102, 24], [106, 20.5], [108, 17], [110, 19.5], [117, 23.5], [121, 28], [122, 32], [122, 37], [126, 37], [128, 39.5], [124, 42], [118, 42], [110, 41.5], [104, 39.5], [99, 40.5]] },
];
// the Warring States (475–221 BCE) between the Zhou's real power and the Qin: the Zhou outline, broken up
export const WARRING = [-475, -221];
export const MAP = { run: 30, from: -1700, to: 220 };
export const mapU = c => frac(c / MAP.run);
export const yearOf = c => MAP.from + (MAP.to - MAP.from) * clamp01((mapU(c) - 0.04) / 0.8);
// the dynasty ruling in year y (the Qin from 221 BCE; the Zhou stays the name until then)
export const dynAt = y => DYN.find(d => y >= d.a && y < d.b) ?? (y < DYN[0].a ? null : DYN.at(-1));
export const dynName = y => { const d = dynAt(y); if (!d) return "상 이전"; return d.key === 'zhou' && y >= WARRING[0] ? "전국 시대" : d.name; };
export const fadeOut = c => 1 - smooth(0.93, 0.99, mapU(c));

// ---------- the Silk Road under the Han ----------
export const SILK = { run: 16, pts: [[108.9, 34.3], [103.8, 36.1], [100.5, 38.9], [94.7, 40.1], [89.2, 42.9], [82, 41.7], [76, 39.5], [71.5, 40], [67, 39.7], [62, 37.6]],
  east: ['horses', 'glass', "금과 은", 'grapes'], west: ['silk', 'iron', 'lacquer', "종이(나중에)"] };
export const silkU = c => frac(c / SILK.run);
export const CITIES = [["장안(시안)", 108.9, 34.3], ["뤄양", 112.4, 34.6], ["안양", 114.4, 36.1], ["둔황", 94.7, 40.1], ["카슈가르", 76, 39.5]];

// ---------- the dynastic cycle (6.2) ----------
export const CYCLE = [
  "새 왕조가 천명을 받음",
  "평화: 운하, 성벽, 길을 만듦",
  "통치자가 약해지고 관리가 부패하며 세금이 오름",
  "홍수, 기근, 반란: 천명을 잃었다는 신호",
  "반란군이나 침략자가 왕조를 무너뜨림",
];
export const CYCLE_SHORT = ["새 왕조,<br>새 천명", "평화와<br>건설", "쇠퇴와<br>부패", "재난과<br>반란", 'overthrow'];
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * CYCLE.length) % CYCLE.length;

// ---------- Confucius's five relationships (6.3): [above, below, what the one above owes, what the one below owes] ----------
export const FIVE = [
  ['ruler', 'subject', 'kindness', 'loyalty'],
  ['father', 'son', 'kindness', 'respect'],
  ['husband', 'wife', 'goodness', 'obedience'],
  ["형, 오빠", "남동생", 'gentleness', 'respect'],
  ['friend', 'friend', 'trust', 'trust'],
];
export const CONFUCIUS = [-551, -479];
export const REL = { run: 10 };
export const relU = c => frac(c / REL.run);

// ---------- the Qin (6.4): the wall built section by section, the army, and one coin for all ----------
export const QIN = { unify: -221, emperor: [-221, -210], end: -206, run: 24, army: 8000, found: 1974 };
export const qinU = c => frac(c / QIN.run);
export const WALL_N = 10;                                            // sections of the wall in the figure
export const wallUp = (i, c) => smooth(0.04 + i * 0.06, 0.1 + i * 0.06, qinU(c)) * (1 - smooth(0.93, 0.99, qinU(c)));
export const secsUp = c => Array.from({ length: WALL_N }, (_, i) => wallUp(i, c)).filter(h => h > 0.5).length;
export const wallNow = c => { const u = qinU(c); for (let i = 0; i < WALL_N; i++) if (u < 0.1 + i * 0.06) return i; return -1; };
// before 221 BCE each state had its own money; after, one round coin with a square hole
export const COINS = ["삽 모양 화폐", "칼 모양 화폐", "조개 모양 화폐", "둥근 동전"];
export const coinMix = c => smooth(0.45, 0.6, qinU(c)) * (1 - smooth(0.93, 0.99, qinU(c)));

// ---------- the Han (6.5) ----------
export const HAN = { from: -206, to: 220, wudi: [-141, -87], academy: -124, zhang: -138, paper: 105, census: 2, people: 59.6 };
