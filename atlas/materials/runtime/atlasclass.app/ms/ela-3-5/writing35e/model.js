// Informative and narrative writing model: the report and the story the chapter builds, and the clock. Pure functions.
// Both are written for Atlas. The octopus facts are checked against standard references (eight arms, three hearts,
// copper-based blue blood, ink and colour change for defense, crabs and clams for food).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 7.6;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 6.1 grouping facts by subtopic ----------
export const TOPIC = "Octopuses";
export const GROUPS = ['body', 'food', 'defense'];
export const FACTS = [
  ["has eight arms", 0], ["eats crabs", 1], ["squirts ink", 2], ["has three hearts", 0],
  ["eats clams", 1], ["changes color", 2], ["has blue blood", 0], ["hides in a den", 2],
];
export const sort1 = (c, i) => smooth(0.05 + 0.09 * i, 0.13 + 0.09 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 6.2 developing a topic ----------
export const KINDS = [
  ['fact', "An octopus has three hearts."],
  ['definition', "Camouflage means blending in with what is around you."],
  ['example', "For example, an octopus can turn the brown of a rock."],
  ['detail', "Its skin can even turn bumpy, like the rock’s surface."],
  ['quotation', "An aquarium guide told our class, “They are escape artists.”"],
];
export const grow2 = (c, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 6.3 precise words ----------
export const PRECISE = [
  ['said', 'whispered'], ['went', 'raced'], ['thing', 'sucker'], ['nice', 'gentle'], ['big', 'enormous'],
];
export const DOMAIN = ['sucker', 'camouflage', 'predator', 'prey'];
export const swap3 = (c, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 6.4 a story: events in order ----------
export const STORY = [
  ['beginning', "Maya climbs the ladder to the high dive."],
  ['middle', "She freezes at the edge and almost turns back."],
  ['middle', "She remembers her coach: “Look at the far wall, not the water.”"],
  ['end', "She jumps, and comes up laughing."],
];
export const walk4 = c => clamp(U(c) / 0.85, 0, 1) * (STORY.length - 1);

// ---------- 6.5 show, don't tell ----------
export const TELL = "Maya was nervous.";
export const SHOW = ["her knees shook on the ladder", "“Is it always this high?” she whispered", "she counted the steps out loud", "her toes curled over the edge"];
export const show5 = (c, i) => smooth(0.2 + 0.14 * i, 0.3 + 0.14 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
export const tell5 = c => 1 - smooth(0.06, 0.18, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 6.6 transitions: two lines of events, and the words that move between them ----------
export const TRACKS = [
  ["Maya climbs the ladder", "she freezes at the edge", "she jumps"],
  ["Dad is stuck in traffic", "he runs from the parking lot", "he sees her come up"],
];
export const HOPS = [['first', 0, 0], ['meanwhile', 1, 0], ["a minute later", 0, 1], ["at the same moment", 1, 1], ['finally', 0, 2], ["ketika itu", 1, 2]];
export const hop6 = c => Math.min(HOPS.length - 1, Math.floor(U(c) * HOPS.length));
export const ENDING = "Dad hugged her, still dripping. “Again?” he asked. Maya was already climbing.";
export const TRANSITIONS = [["mengikut turutan masa", "first, next, then, finally"], ["masa berlalu", "later, a minute later, the next day"], ["pada masa yang sama", "meanwhile, at the same moment"], ["sesuatu yang tiba-tiba", "suddenly, just then"]];
