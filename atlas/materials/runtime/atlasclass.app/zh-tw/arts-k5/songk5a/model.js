// Musical form model: every song, section and moment the chapter shows comes from here. Pure functions, no three.js.
// The songs are traditional and in the public domain: "Twinkle, Twinkle, Little Star" (words by Jane Taylor, 1806, to a
// French melody), "Hot Cross Buns" and "Frère Jacques" ("Are You Sleeping"), all written here in C major.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 10.5;                        // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
// how far through [a, b] of the run u is, 0..1
export const span = (c, a, b) => clamp((U(c) - a) / (b - a), 0, 1);

// a note's height as steps of the scale (C4 = 28): letters climb C D E F G A B, then the octave number goes up
export const dia = n => 'CDEFGABC'.indexOf(n[0]) + 7 * +n.slice(-1);
// tokens ('C4q D4q E4h') → [{ n, d }] (d in beats: q 1, h 2, e ½, w 4); rests and bars skipped
export const notes = s => s.split(/\s+/).filter(t => /^[A-G]\d[whqe]$/.test(t)).map(t => ({ n: t.slice(0, 2), d: { w: 4, h: 2, q: 1, e: 0.5 }[t[2]] }));
export const beats = s => notes(s).reduce((t, x) => t + x.d, 0);

// ---------- opener: A, B, A ----------
export const OPEN = ['A', 'B', 'A'];
export const openShown = c => stepsDone(U(c), OPEN.length, 0.05, 0.6);

// ---------- MU:Re7 same and different: the six phrases of "Twinkle, Twinkle, Little Star" ----------
export const PHRASES = [
  { kind: 'a', words: "Twinkle, twinkle, little star,", play: "C4q C4q G4q G4q A4q A4q G4h" },
  { kind: 'b', words: "How I wonder what you are!", play: "F4q F4q E4q E4q D4q D4q C4h" },
  { kind: 'c', words: "Up above the world so high,", play: "G4q G4q F4q F4q E4q E4q D4h" },
  { kind: 'c', words: "Like a diamond in the sky.", play: "G4q G4q F4q F4q E4q E4q D4h" },
  { kind: 'a', words: "Twinkle, twinkle, little star,", play: "C4q C4q G4q G4q A4q A4q G4h" },
  { kind: 'b', words: "How I wonder what you are!", play: "F4q F4q E4q E4q D4q D4q C4h" },
];
export const TWINKLE = PHRASES.map(p => p.play).join(' ');
// the phrase playing now, and which of its 8 beats
export const phraseAt = c => { const u = span(c, 0, 1) * PHRASES.length; return { k: Math.min(Math.floor(u), PHRASES.length - 1), beat: Math.floor(frac(u) * 8) }; };
// the note sounding on a beat of a q q q q q q h phrase
export const noteOfBeat = b => Math.min(b, 6);

// ---------- MU:Pr4 repeat signs: "Hot Cross Buns", its first measure inside repeat signs ----------
export const HOT = { m1: "E4q D4q C4h", m2: "C4e C4e C4e C4e D4e D4e D4e D4e", m3: "E4q D4q C4h" };
export const HOT_PLAYED = [HOT.m1, HOT.m1, HOT.m2, HOT.m3].join(' ');            // what a player plays: m1 twice
export const PLAYED_BEATS = beats(HOT_PLAYED);
export const beatNow = c => span(c, 0.05, 0.85) * PLAYED_BEATS;
// which written measure (1, 2, 3) and pass (1 or 2) the player is in on beat b
export const whereHot = b => b < 4 ? { m: 1, pass: 1, at: b } : b < 8 ? { m: 1, pass: 2, at: b - 4 } : b < 12 ? { m: 2, pass: 1, at: b - 8 } : { m: 3, pass: 1, at: b - 12 };

// ---------- MU:Re7 AB form: a short tune made for this page ----------
export const AB = { A: "C4q E4q G4q E4q C4q E4q G4h", B: "F4e F4e A4e A4e G4e G4e B4e B4e C5q G4q C5h" };
export const abAt = c => span(c, 0.05, 0.85);                                     // the playhead, 0 → 1 across A then B

// ---------- MU:Re7 ABA form: "Twinkle, Twinkle" as A, B, A ----------
export const SECTIONS = [['A', PHRASES[0].play + ' ' + PHRASES[1].play], ['B', PHRASES[2].play + ' ' + PHRASES[3].play], ['A', PHRASES[4].play + ' ' + PHRASES[5].play]];
export const abaAt = c => span(c, 0.04, 0.84);
export const sectionAt = c => Math.min(Math.floor(abaAt(c) * 3), 2);

// ---------- MU:Pr4 a round: "Frère Jacques", each voice two measures behind the one before ----------
export const FRERE = ["C4q D4q E4q C4q", "C4q D4q E4q C4q", "E4q F4q G4h", "E4q F4q G4h", "G4e A4e G4e F4e E4q C4q", "G4e A4e G4e F4e E4q C4q", "C4q G3q C4h", "C4q G3q C4h"];
export const WORDS = ["Are you sleeping?", "Brother John,", "Morning bells are ringing,", "Ding, dang, dong."];
export const VOICES = 3, ENTRY = 2;                                                // a new voice every 2 measures
export const MEASURES = FRERE.length + ENTRY * (VOICES - 1);                     // 12 measures until the last voice ends
export const roundAt = c => span(c, 0.04, 0.9) * MEASURES;                       // measures played so far
// the measure of the song voice v is singing at measure t (−1 before it starts, 8 after it ends)
export const voiceMeasure = (v, t) => Math.floor(t) - ENTRY * v;
