// Setting: every number the pages quote and the figures draw, and each scene's clock. The exam facts are the CED's
// (Fall 2024); the passages' dates are first publication. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL), chosen to show the idea.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { contrast: 20, nest: 16, slope: 18, usher: 16, heath: 16, room: 16, tree: 18, city: 20, fog: 16, woods: 18, stage: 16, claim: 16 };
export const STILL = { contrast: 6.4, nest: 12, slope: 9, usher: 13, heath: 9.5, room: 13, tree: 15.5, city: 6, fog: 11, woods: 9, stage: 11, claim: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, effective Fall 2024) ----------
export const EXAM = { mcq: 55, mcqMin: 60, mcqPct: 45, frq: 3, frqMin: 120, frqPct: 55, points: 6 };
export const WEIGHT = { setting: [3, 6], character: [16, 20], structure: [16, 20], narration: [21, 26] };   // % of the MCQ

// ---------- the opener and SET-1.F: Catherine leaves the Heights for the Grange and comes back another girl ----------
// walk out (red, wild), five weeks inside (hidden), walk home (blue, a lady)
export const contrastU = u => ({ out: smooth(0.04, 0.34, u), inside: smooth(0.4, 0.46, u) * (1 - smooth(0.56, 0.62, u)), back: smooth(0.62, 0.92, u), changed: u > 0.5 && u < 0.97 });
export const GRANGE_WEEKS = 5;   // “Cathy stayed at Thrushcross Grange five weeks: till Christmas.” (Wuthering Heights, ch. 7)

// ---------- SET-1.A Araby: place from the city down to one room; time from the season down to the hour ----------
export const PLACES = ["Dublín", "North Richmond Street", "our house", "el salón de atrás"];
export const TIMES = ["Dublín en la década de 1890", 'winter', "el anochecer, antes de terminar la cena"];
// each tier rises in turn, then the sun sets early and the lamps come up
export const nestU = u => ({ tier: PLACES.map((_, i) => smooth(0.04 + i * 0.1, 0.12 + i * 0.1, u)), sun: smooth(0.44, 0.74, u), lamps: smooth(0.7, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- SET-1.B and SET-1.E The Garden Party: up the rise, the Sheridans; at the bottom, the lane ----------
export const COTTAGES = 5;
export const slopeU = u => ({ walk: smooth(0.06, 0.78, u), dusk: smooth(0.02, 0.5, u), out: smooth(0.92, 1, u) });
export const SMOKE_P = 6;   // seconds per puff; divides the run

// ---------- SET-1.C Usher: five marked phrases, each darkening one part of the scene; the narrator's gloom ----------
export const USHER_MARKS = 5;
export const usherU = u => ({ go: smooth(0.04, 0.84, u) * USHER_MARKS, out: smooth(0.92, 1, u) });

// ---------- SET-1.C Egdon Heath: the heath goes dark half an hour ahead of the sky ----------
// time in minutes after 3:30 p.m.; brightness 0..1; the heath's curve is the sky's, moved earlier by LEAD minutes
export const HEATH = { span: 120, lead: 30, fall: 70, width: 26 };   // ponytail: a picture of Hardy's “half an hour”, not measured light
export const skyB = t => 1 / (1 + Math.exp((t - HEATH.fall) / (HEATH.width / 4)));
export const heathB = t => skyB(t + HEATH.lead);
export const heathT = u => HEATH.span * smooth(0.04, 0.86, u);

// ---------- SET-1.D The Yellow Wallpaper: four things in the room, four things it tells about her ----------
export const ROOM = [
  { key: 'bars', what: "ventanas con barrotes", says: "tratada como una niña" },
  { key: 'rings', what: "argollas en las paredes", says: "un cuarto de niños, no una habitación de enfermo" },
  { key: 'paper', what: "papel arrancado", says: "alguien ya ha forcejeado aquí" },
  { key: 'bed', what: "la cama clavada al suelo", says: "sin poder para cambiar su habitación" },
];
export const roomU = u => ({ go: smooth(0.05, 0.85, u) * ROOM.length, out: smooth(0.93, 1, u) });

// ---------- SET-1.G A White Heron: up the oak, across, and round and round the pine to the top ----------
export const treeU = u => ({ climb: smooth(0.04, 0.7, u), view: smooth(0.7, 0.8, u), out: smooth(0.92, 1, u) });

// ---------- SET-1.H the same city from two speakers: Wordsworth at morning, Blake at midnight ----------
export const cityU = u => ({ morn: smooth(0.02, 0.12, u) * (1 - smooth(0.42, 0.5, u)), night: smooth(0.52, 0.62, u) * (1 - smooth(0.92, 1, u)), sun: smooth(0.02, 0.45, u), moon: smooth(0.5, 0.95, u) });
export const POEM_YEARS = { blake: 1794, wordsworth: 1807 };

// ---------- FIG-1.AB Bleak House: fog everywhere, densest at the court ----------
export const FOG_N = 160;
export const fogU = u => ({ thick: smooth(0.02, 0.6, u), sym: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- FIG-1.AC Frost's woods: snow falls; the rider stops; then the road ----------
export const SNOW_N = 160, SNOW_P = 6;   // flakes; seconds to fall (divides the run)
export const woodsU = u => ({ arrive: smooth(0.02, 0.2, u), stop: u > 0.2 && u < 0.7, leave: smooth(0.7, 0.96, u) });

// ---------- Trifles: the men go to the stove; the women stay by the door ----------
export const stageU = u => ({ men: smooth(0.06, 0.36, u), women: smooth(0.3, 0.5, u), look: smooth(0.5, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- writing it: detail → function → claim ----------
export const CLAIM_MARKS = 3;
export const claimU = u => ({ go: smooth(0.04, 0.5, u) * CLAIM_MARKS, fn: smooth(0.52, 0.64, u), claim: smooth(0.66, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- the leaves: the passages' own lines (Project Gutenberg line breaks), so the bars are their real lengths ----------
// Poe, “The Fall of the House of Usher” (1839), https://www.gutenberg.org/cache/epub/932/pg932.txt
export const USHER_LINES = [
  "During the whole of a dull, dark, and soundless day in the",
  "autumn of the year, when the clouds hung oppressively low in the",
  "heavens, I had been passing alone, on horseback, through a",
  "singularly dreary tract of country; and at length found myself,",
  "as the shades of the evening drew on, within view of the",
  "melancholy House of Usher.  I know not how it was—but, with the",
  "first glimpse of the building, a sense of insufferable gloom",
  "pervaded my spirit.",
];
// the marked phrases, in order, and the part of the scene each one darkens; the last goes to the narrator
export const USHER_PHRASES = [
  { line: 0, words: "dull, dark, and soundless", to: 'sky' },
  { line: 1, words: "oppressively low", to: 'clouds' },
  { line: 3, words: "singularly dreary", to: 'ground' },
  { line: 4, words: "the shades of the evening", to: 'sun' },
  { line: 5, words: "melancholy House", to: 'house' },
];
export const USHER_GLOOM = { line: 6, words: "insufferable gloom" };
// Wharton, Ethan Frome (1911), https://www.gutenberg.org/cache/epub/4517/pg4517.txt
export const FROME_LINES = [
  "answered, except in monosyllables, the questions I put, or such slight",
  "pleasantries as I ventured. He seemed a part of the mute melancholy",
  "landscape, an incarnation of its frozen woe, with all that was warm",
  "and sentient in him fast bound below the surface; but there was nothing",
  "unfriendly in his silence. I simply felt that he lived in a depth of",
  "moral isolation too remote for casual access, and I had the sense that",
  "his loneliness was not merely the result of his personal plight, tragic",
  "as I guessed that to be, but had in it, as Harmon Gow had hinted, the",
  "profound accumulated cold of many Starkfield winters.",
];
export const FROME_MARKS = [{ line: 1, words: "mute melancholy landscape" }, { line: 3, words: "fast bound below the surface" }, { line: 8, words: "accumulated cold of many Starkfield winters" }];
