// Musical styles and form: every section, chord, date and count the pages quote and the figure draws. The standards
// are the National Core Arts Standards (2014), music: MU:Re7.2 (how the elements of music relate to the structure of
// contrasting pieces) and MU:Cn11 (relate music to its cultural and historical context). "Twinkle, Twinkle" is the
// French tune "Ah! vous dirai-je, maman" (printed by 1761), in C major; Mozart's Twelve Variations on it are K. 265,
// written about 1781–82. The variation played here is written for this book, not Mozart's. Era dates are the usual
// rounded textbook ones (Baroque about 1600–1750, Classical about 1750–1820, Romantic about 1820–1900); genre dates
// are when each took shape (the blues in the late 1800s and early 1900s in the American South; jazz in New Orleans in
// the early 1900s; rock and roll in the 1950s; hip-hop in the Bronx, New York, in the 1970s).
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { open: 18, binary: 16, rondo: 24, song: 24, blues: 24, eras: 24 };
export const STILL = { open: 8, binary: 12, rondo: 4, song: 9, blues: 14, eras: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
// a list of sections played one after another across a run: which one, and how far through it
export const through = (s, key, n) => cycle(s, key, n);

// ---------- the opener: Twinkle, Twinkle in three sections ----------
export const TW = {
  A: "C4q C4q G4q G4q | A4q A4q G4h | F4q F4q E4q E4q | D4q D4q C4h",
  B: "G4q G4q F4q F4q | E4q E4q D4h | G4q G4q F4q F4q | E4q E4q D4h",
};
export const TW_FORM = ['A', 'B', 'A'];
export const TW_WORDS = { A: "Twinkle, twinkle, little star, / how I wonder what you are", B: "Up above the world so high, / like a diamond in the sky" };
export const tokens = form => form.map(l => TW[l]).join(' | ');

// ---------- 8.1 binary and ternary ----------
export const FORMS = [['binary', ['A', 'B'], "dua bagian yang kontras"], ['ternary', ['A', 'B', 'A'], "sebuah bagian, sebuah kontras, lalu bagian pertama lagi"]];
export const formAt = s => cycle(s, 'binary', FORMS.length);

// ---------- 8.2 rondo, and theme and variations ----------
export const RONDO = ['A', 'B', 'A', 'C', 'A'];
export const VARS = ['A', 'A1', 'A2', 'A3'];
export const LONG = [['rondo', RONDO, "tema utama terus kembali di antara bagian-bagian baru"], ["tema dan variasi", VARS, "satu tema, lalu versi-versi yang diubah darinya, secara berurutan"]];
export const longAt = s => cycle(s, 'rondo', LONG.length);
// a variation of Twinkle's first line: each quarter note becomes two eighths, the note and the step above it
const up = { C4: 'D4', G4: 'A4', A4: 'B4', F4: 'G4', E4: 'F4', D4: 'E4' };
export const VARIATION = TW.A.split(' ').map(t => t === '|' ? '|' : t.endsWith('h') ? t : `${t.slice(0, -1)}e ${up[t.slice(0, -1)]}e`).join(' ');

// ---------- 8.3 verse–chorus song form ----------
export const SONG = [['intro', 'I', 1], ["bait 1", 'V', 2], ['chorus', 'C', 2], ["bait 2", 'V', 2], ['chorus', 'C', 2], ['bridge', 'B', 1.5], ['chorus', 'C', 2], ['outro', 'O', 1]];   // name, kind, relative length
export const KINDS = { I: "intro: membangun suasana sebelum bernyanyi", V: "bait: musik yang sama, dengan kata-kata baru setiap kali", C: "refrein: musik dan kata-kata yang sama setiap kali, bagian yang paling melekat", B: "jembatan: sesuatu yang baru, sekali saja, sebelum refrein terakhir", O: "outro: mengakhiri lagu perlahan-lahan" };
export const SONG_LEN = SONG.reduce((a, s) => a + s[2], 0);
export const songAt = s => { const t = U(s, 'song') * SONG_LEN; let a = 0; for (let i = 0; i < SONG.length; i++) { if (t < a + SONG[i][2]) return { k: i, u: (t - a) / SONG[i][2] }; a += SONG[i][2]; } return { k: SONG.length - 1, u: 1 }; };
export const choruses = SONG.filter(s => s[1] === 'C').length;

// ---------- 8.4 the 12-bar blues ----------
export const BLUES = ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'I'];
export const BLUES_CHORDS = { I: ['C3', 'E3', 'G3', 'Bb3'], IV: ['F3', 'A3', 'C4', 'Eb4'], V: ['G3', 'B3', 'D4', 'F4'] };   // the blues often adds a 7th to each chord
export const barAt = s => cycle(s, 'blues', BLUES.length);
export const bluesTokens = () => BLUES.map(c => `[${BLUES_CHORDS[c].join(' ')}]w`).join(' | ');
export const bars = c => BLUES.filter(x => x === c).length;

// ---------- 8.5 eras and genres ----------
export const ERAS = [["Barok", 1600, 1750, "Bach, Vivaldi, Handel"], ["Klasik", 1750, 1820, "Haydn, Mozart"], ["Romantik", 1820, 1900, "Chopin, Tchaikovsky, Verdi"], ["Abad ke-20 dan sesudahnya", 1900, 2000, "Stravinsky, Copland"]];
export const GENRES = [['the blues', 1900, "Amerika Serikat bagian selatan"], ['jazz', 1910, "New Orleans"], ["rock and roll", 1955, "Amerika Serikat"], ['hip-hop', 1973, "Bronx, New York"]];
export const eraAt = s => cycle(s, 'eras', ERAS.length + GENRES.length);
export const Y0 = 1600, Y1 = 2000;
