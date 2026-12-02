// Plot, conflict and character (English 6–8, chapter 1): the story the chapter reads, every line the pages quote and
// the figure draws, and the clock of every scene. "The Kite" is an original story written for this book. The
// tension heights are a reading of the plot, not a measurement, and the pages say so. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { arc: 21, conflict: 16, interact: 18, change: 15, dialogue: 16 };
export const STILL = { arc: 13.5, conflict: 9, interact: 5, change: 13, dialogue: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- the plot arc: x is where the event falls in the story (0 to 10), t its tension (0 to 10, a reading) ----------
export const EVENTS = [
  { x: 0.8, t: 1.5, part: 'exposition', what: "Nadia construye un papalote con los viejos planos de su abuelo" },
  { x: 2.4, t: 3.4, part: "acción ascendente", what: "Theo se ríe del papalote anticuado" },
  { x: 4.0, t: 5.2, part: "acción ascendente", what: "el viento aumenta antes de la final" },
  { x: 5.6, t: 7.4, part: "acción ascendente", what: "una ráfaga hace que el papalote caiga en picada hacia el lago" },
  { x: 7.0, t: 9.4, part: 'climax', what: "ella suelta hilo en lugar de jalar, y el papalote sube" },
  { x: 8.4, t: 4.6, part: "acción descendente", what: "Theo admite que su papalote voló más alto" },
  { x: 9.6, t: 1.8, part: 'resolution', what: "ella clava los planos sobre su escritorio" },
];
export const PARTS = ['exposition', "acción ascendente", 'climax', "acción descendente", 'resolution'];
export const CLIMAX = EVENTS.findIndex(e => e.part === 'climax');
// the tension curve through the events (a smooth line through each, flat at both ends)
export function tension(x) {
  const P = [{ x: 0, t: EVENTS[0].t }, ...EVENTS, { x: 10, t: EVENTS.at(-1).t }];
  let i = 0; while (i < P.length - 2 && x > P[i + 1].x) i++;
  const a = P[i], b = P[i + 1], u = (x - a.x) / (b.x - a.x);
  return a.t + (b.t - a.t) * smooth(0, 1, u);
}
// the reader's place in the story: sweeps 0 → 10 over most of the run, then rests at the end
export const readAt = u => 10 * smooth(0.04, 0.86, u);
export const eventAt = x => { let k = -1; EVENTS.forEach((e, i) => { if (x >= e.x - 0.05) k = i; }); return k; };

// ---------- conflict: four kinds, each shown pressing on Nadia in turn ----------
export const CONFLICTS = [
  { kind: 'character vs. character', key: 'cc', what: "Theo se burla de su papalote y quiere ganar" },
  { kind: 'character vs. self', key: 'cs', what: "ella teme no ser lo bastante buena para hacerlo volar" },
  { kind: 'character vs. nature', key: 'cn', what: "el viento racheado empuja el papalote hacia el lago" },
  { kind: 'character vs. society', key: 'cy', what: "una regla impide que los menores de 14 años entren al campo principal" },
];
export const conflictAt = u => Math.min(3, Math.floor(u * 4));
export const push = u => { const k = frac(u * 4); return smooth(0.1, 0.4, k) * (1 - smooth(0.8, 0.98, k)); };
export const INTERNAL = ['cs'];   // the conflict inside a character; the rest are external

// ---------- how setting, character and plot shape one another (the story's three links, shown in turn) ----------
export const ELEMENTS = { setting: "una colina ventosa sobre un lago", character: "Nadia: cuidadosa, insegura de sí misma", plot: "el papalote cae en picada y luego sube" };
export const LINKS = [
  { from: 'setting', to: 'plot', how: "las ráfagas de la colina hacen caer el papalote: el ambiente causa la crisis" },
  { from: 'character', to: 'plot', how: "su decisión de soltar hilo convierte la caída en ascenso" },
  { from: 'plot', to: 'character', how: "ganar con el viento que temía cambia cómo se ve a sí misma" },
];
export const linkAt = u => Math.min(2, Math.floor(u * 3));

// ---------- how characters change: confidence, from 0 to 10 (a reading), at each event ----------
export const NADIA = [2, 1.5, 2.5, 3.5, 8.5, 9, 9.5];   // dynamic: she changes
export const ORTIZ = [7, 7, 7, 7, 7, 7, 7];              // Mrs. Ortiz, the strict judge: static, the same from first to last
export const changeAt = u => smooth(0.05, 0.85, u) * (EVENTS.length - 1);
export const level = (arr, p) => { const i = Math.min(Math.floor(p), arr.length - 2), f = p - i; return arr[i] + (arr[i + 1] - arr[i]) * smooth(0, 1, f); };

// ---------- dialogue that moves the story: the passage, and what each marked line does ----------
export const DIALOGUE = [
  "“Pull it in!” Theo shouted. “You’ll lose it in the lake!”",
  "Nadia’s hands burned on the line. Her grandfather’s voice",
  "came back to her, slow and sure: “When a kite dives, give it room.”",
  "“It’s going down,” Theo said.",
  "“No,” she said. “It’s going to climb.” She opened her fingers,",
  "and the line ran out.",
];
export const PARAS = [[0], [1, 2], [3], [4, 5]];   // the passage's paragraphs, as lines
export const ROLES = [
  { line: 0, role: "impulsa la acción", why: "El grito de Theo aumenta lo que está en juego: el papalote podría perderse" },
  { line: 2, role: "revela el carácter", why: "el consejo recordado muestra lo que le enseñó su abuelo y en qué confía ella" },
  { line: 4, role: "provoca una decisión", why: "“No” es el momento en que ella decide, y actúa de inmediato" },
];
export const roleAt = u => Math.min(2, Math.floor(u * 3));
