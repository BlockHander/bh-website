// Informative and narrative writing (English 6–8, chapter 7): the essay plan and the story the chapter builds, and the
// clock of every scene. Both are original, written for this book. The sea turtle facts are general ones found in any
// field guide (NOAA Fisheries' sea turtle pages): they breathe air; the shell is part of the skeleton; females lay eggs
// in beach sand; hatchlings crawl to the sea; floating plastic bags can look like jellyfish to a turtle; and bright
// lights near beaches can lead hatchlings the wrong way. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { organize: 18, support: 18, sequence: 16, pacing: 16, shift: 18 };
export const STILL = { organize: 15, support: 15, sequence: 13, pacing: 9, shift: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 7.1 an informative essay: facts sorted into sections ----------
export const TOPIC = "Sea turtles";
export const SECTIONS = ["their bodies", "their life cycle", "the dangers they face"];
export const FACTS = [
  { text: "they breathe air with lungs", sec: 0 },
  { text: "females lay eggs in beach sand", sec: 1 },
  { text: "plastic bags can look like jellyfish", sec: 2 },
  { text: "the shell is part of the skeleton", sec: 0 },
  { text: "hatchlings crawl to the sea", sec: 1 },
  { text: "bright lights can lead hatchlings the wrong way", sec: 2 },
];
export const sortU = (u, i) => smooth(0.04 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 7.2 developing a topic: kinds of support ----------
export const SUPPORT = [
  { kind: 'fact', ex: "a sea turtle breathes air, so it must come up to the surface" },
  { kind: 'definition', ex: "a hatchling is a turtle that has just come out of its egg" },
  { kind: 'concrete detail', ex: "the hatchlings scramble over the sand toward the waves" },
  { kind: 'example', ex: "a plastic bag drifting in the water, which a turtle may mistake for food" },
  { kind: 'quotation', ex: "las palabras de un experto, entre comillas, con la fuente nombrada" },
];
export const supportAt = u => Math.min(4, Math.floor(smooth(0.03, 0.9, u) * 5));

// ---------- 7.3 a narrative: the story's events in order ----------
export const STORY = [
  "Maya encuentra un perro empapado bajo el refugio del autobús",
  "lee la placa: “Scout, 14 Alder Lane”",
  "Alder Lane no tiene número 14",
  "un vecino dice que la familia se mudó a Birch Street",
  "una niña abre la puerta y el perro salta",
];
export const NARRATOR = "primera persona: Maya lo cuenta como “I” (yo)";
export const seqAt = u => STORY.length * smooth(0.04, 0.85, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 7.4 pacing: the key moment slowed down, the rest summarized ----------
// each event's share of the page: even at first, then the door scene stretched (pacing)
export const EVEN = [1, 1, 1, 1, 1];
export const PACED = [0.6, 0.6, 0.5, 0.5, 2.8];
export const paceU = u => smooth(0.2, 0.45, u) * (1 - smooth(0.8, 0.95, u));
export const SLOW = ["the dripping porch light", "the click of the lock", "“Scout?” the girl whispered", "the dog’s whole body shaking"];

// ---------- 7.5 shifts in time: a flashback, and the transitions that signal it ----------
export const SHIFTS = [
  { when: 'now', at: "the bus shelter", words: "The rain had not stopped all afternoon." },
  { when: 'past', at: "Maya a los siete años, la noche en que su gato se escapó", words: "Four years earlier, I had stood on our porch calling for Pepper." },
  { when: 'now', at: "Birch Street", words: "Now, on a stranger’s porch, I knocked twice." },
];
export const shiftU = u => 3 * smooth(0.05, 0.85, u);
