// Ancient Greece (World History 6–7, chapter 7): every date and number the pages, plates, readouts and figure use,
// and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run. Negative
// years are BCE. Sources (Britannica unless noted): Minoan Crete c. 2000–1450 BCE; Mycenae c. 1600–1100 BCE; the first
// Olympic Games, traditionally 776 BCE; colonies (Syracuse c. 733 BCE, Byzantium c. 660 BCE, Massalia and Neapolis c. 600 BCE);
// Cleisthenes' reforms 508/507 BCE; the Council of 500 chosen by lot; the Assembly's quorum of 6,000 for an ostracism;
// Pericles' citizenship law 451 BCE; Sparta's two kings, 28 elders over 60 and 5 ephors, boys trained from age 7;
// Marathon 490 BCE, Thermopylae and Salamis 480 BCE, Plataea 479 BCE; the Delian League 478 BCE; the Parthenon
// 447–432 BCE (8 by 17 Doric columns); the Peloponnesian War 431–404 BCE; Socrates' death 399 BCE; Aristotle 384–322
// BCE, tutor to Alexander; Chaeronea 338 BCE; Alexander r. 336–323 BCE, dead at Babylon at 32. Places by their
// modern [lon, lat].
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const k = x => Math.round(x).toLocaleString('en-US');
export const yr = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const span = (a, b) => `${-a}–${-b} SM`;

// ---------- 7.1 the Greek world: city-states and colonies ----------
export const POLEIS = [["Athena", 23.73, 37.98], ["Sparta", 22.43, 37.07], ["Korintus", 22.88, 37.91], ["Thebes", 23.32, 38.32], ["Delphi", 22.5, 38.48], ["Olympia", 21.63, 37.64], ["Miletus", 27.28, 37.53]];
export const COLONIES = [
  { name: "Syracuse", lon: 15.29, lat: 37.07, y: -733, from: "Korintus", pts: [[22.6, 37.6], [21.0, 37.9], [19.2, 38.0], [17.0, 37.6], [15.5, 37.1]] },
  { name: "Neapolis (Napoli)", lon: 14.25, lat: 40.85, y: -600, from: "Cumae, sebuah koloni Yunani", pts: [[22.6, 37.6], [20.6, 38.6], [18.8, 39.6], [16.3, 39.5], [15.4, 40.2], [14.3, 40.7]] },
  { name: "Massalia (Marseille)", lon: 5.37, lat: 43.3, y: -600, from: "Phocaea", pts: [[26.6, 38.5], [24.0, 37.0], [20.0, 37.3], [16.6, 38.6], [13.0, 40.5], [9.8, 42.0], [7.0, 43.0], [5.5, 43.2]] },
  { name: "Bizantium", lon: 28.98, lat: 41.01, y: -660, from: "Megara", pts: [[23.4, 38.1], [24.6, 39.0], [25.6, 40.2], [26.6, 40.5], [28.0, 40.9], [28.9, 41.0]] },
];
export const SEA = { run: 16 };
export const seaU = c => frac(c / SEA.run);
export const OLYMPICS = -776;
export const EARLY = { minoan: [-2000, -1450], mycenae: [-1600, -1100] };

// ---------- 7.4 the Persian Wars, on the same map ----------
export const BATTLES = [
  { key: 'marathon', name: "Marathon", lon: 23.97, lat: 38.15, y: -490, win: "Athena mengalahkan pasukan Darius", at: 0.36 },
  { key: 'thermopylae', name: "Thermopylae", lon: 22.54, lat: 38.8, y: -480, win: "300 orang Sparta dan sekutunya menahan celah itu, lalu gugur", at: 0.66 },
  { key: 'salamis', name: "Salamis", lon: 23.5, lat: 37.94, y: -480, win: "armada Athena menenggelamkan kapal-kapal Xerxes", at: 0.8 },
];
export const DARIUS = [[28.0, 38.5], [26.6, 38.4], [25.4, 37.6], [24.6, 37.9], [24.2, 38.1], [23.97, 38.15]];        // by sea, to Marathon
export const XERXES = [[28.0, 38.5], [26.8, 39.6], [26.4, 40.25], [25.5, 40.9], [23.5, 40.7], [22.5, 40.2], [22.4, 39.4], [22.54, 38.8], [23.2, 38.4], [23.73, 37.98]];
export const WAR = { run: 22, plataea: -479, league: -478, pelop: [-431, -404] };
export const warU = c => frac(c / WAR.run);
export const dariusU = c => smooth(0.05, 0.34, warU(c));
export const xerxesU = c => smooth(0.42, 0.78, warU(c));
export const warFade = c => 1 - smooth(0.92, 0.99, warU(c));
export const warYear = c => warU(c) < 0.4 ? -490 : -480;
export const battleOn = (b, c) => smooth(b.at - 0.02, b.at + 0.03, warU(c)) * warFade(c);

// ---------- 7.2 and 7.3 Athens and Sparta (the figure's crowds are a model, not a census) ----------
export const ATHENS = { cleisthenes: -508, council: 500, tribes: 10, quorum: 6000, meetings: 40, citizenLaw: -451, voters: 18, others: 26, run: 12 };
export const SPARTA = { kings: 2, elders: 28, elderAge: 60, ephors: 5, school: 7, helots: 30, soldiers: 12 };
export const polU = c => frac(c / ATHENS.run);
// the Assembly votes once a loop: hands go up for a share of the voters
export const YES = 11;
export const hands = c => smooth(0.3, 0.42, polU(c)) * (1 - smooth(0.72, 0.84, polU(c)));
export const voteCount = c => hands(c) > 0.5 ? { yes: YES, no: ATHENS.voters - YES } : null;

// ---------- 7.5 the golden age: the Parthenon, column by column ----------
export const PARTH = { cols: 8, side: 17, built: [-447, -432], pericles: [-461, -429], run: 24 };
export const COLS = 2 * PARTH.cols + 2 * (PARTH.side - 2);                   // 46 columns round the temple
export const parthU = c => frac(c / PARTH.run);
export const colUp = (i, c) => smooth(0.04 + 0.6 * i / COLS, 0.04 + 0.6 * (i + 1.5) / COLS, parthU(c)) * (1 - smooth(0.93, 0.99, parthU(c)));
export const roofUp = c => smooth(0.68, 0.8, parthU(c)) * (1 - smooth(0.93, 0.99, parthU(c)));
export const colsUp = c => Array.from({ length: COLS }, (_, i) => colUp(i, c)).filter(h => h > 0.5).length;
export const TEACHERS = [["Socrates", "c. 470–399 SM", "mengajukan pertanyaan untuk menguji gagasan"], ["Plato", "c. 428–348 SM", "mendirikan Akademi; menulis Republik"], ["Aristoteles", "384–322 SM", "mempelajari logika, sains, dan pemerintahan"], ["Alexander", "356–323 SM", "murid Aristoteles, kemudian menjadi raja"]];

// ---------- 7.6 Alexander's march: places and years, in order ----------
export const MARCH = [
  ["Pella", 22.52, 40.75, -334], ["Sungai Granicus", 27.3, 40.2, -334], ["Sardis", 28.0, 38.5, -334], ["Issus", 36.2, 36.8, -333], ["Tirus", 35.2, 33.27, -332],
  ["Aleksandria", 29.92, 31.2, -331], ["Gaugamela", 43.45, 36.36, -331], ["Babilonia", 44.42, 32.54, -331], ["Persepolis", 52.89, 29.93, -330], ["Ecbatana", 48.5, 34.8, -330],
  ["Bactra", 66.9, 36.75, -329], ["Maracanda (Samarkand)", 66.97, 39.65, -329], ["Sungai Hydaspes", 73.5, 32.9, -326], ["delta Indus", 68.4, 24.8, -325],
  ["Gedrosia", 62.3, 26.0, -325], ["Susa", 48.25, 32.19, -324], ["Babilonia", 44.42, 32.54, -323],
];
export const ALEX = { reign: [-336, -323], chaeronea: -338, age: 32, run: 26 };
export const alexU = c => frac(c / ALEX.run);
export const marchU = c => clamp01((alexU(c) - 0.04) / 0.78);
export const marchFade = c => 1 - smooth(0.93, 0.99, alexU(c));
// the stop reached at a share u of the march (stops evenly spaced along it)
export const stopAt = u => MARCH[Math.min(MARCH.length - 1, Math.floor(u * (MARCH.length - 1) + 1e-6))];
