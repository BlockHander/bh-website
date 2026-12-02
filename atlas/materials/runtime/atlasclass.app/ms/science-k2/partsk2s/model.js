// Plant and animal parts model (NGSS 1-LS1-1, 1-LS1-2, 1-LS3-1): every number the chapter shows and every pose the
// figure draws comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 9;                           // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- opener and 5.1: the parts of a plant, and what each does ----------
export const PARTS = [
  { key: 'roots', name: "Akar", job: "menyerap air dan memegang tumbuhan dalam tanah" },
  { key: 'stem', name: "Batang", job: "menyokong tumbuhan dan membawa air" },
  { key: 'leaves', name: "Daun-daun", job: "menggunakan cahaya matahari untuk membuat makanan" },
  { key: 'flower', name: "Bunga", job: "menghasilkan biji benih" },
];
export const grow0 = c => 0.45 + 0.55 * hold(U(c), 0.04, 0.6, 0.9, 0.99);   // the plant's height, as a share of full
export const showPart0 = c => Math.min(Math.floor(U(c) * PARTS.length), PARTS.length - 1);   // the part named now
export const DROPS1 = 6;                          // water drops riding up the stem at once
export const drop1 = (c, i) => frac(U(c) * 4 + i / DROPS1);   // 0 at the roots → 1 at the leaves, 4 trips a run

// ---------- 5.2 animal parts: legs to move, eyes and ears to sense, a shell to stay safe ----------
export const STRIDES2 = 8;                        // steps the walking animal takes a run
export const walk2 = c => U(c) * STRIDES2;
export const hide2 = c => hold(U(c), 0.4, 0.5, 0.75, 0.85);   // the turtle pulls its head in, then out

// ---------- 5.3 copying a plant: a burr's hooks catch on fur; people made hook-and-loop tape the same way ----------
export const IDEA_YEAR3 = 1941;                   // George de Mestral's walk with his dog (Velcro company history)
export const stick3 = c => hold(U(c), 0.1, 0.35, 0.85, 0.97);   // the burr comes onto the fur, and is pulled off
export const close3 = c => hold(U(c), 0.45, 0.65, 0.85, 0.97);  // the tape's two sides press together

// ---------- 5.4 parents help their young: chicks call, the parent brings food ----------
export const CHICKS4 = 3;
export const fly4 = c => hold(U(c), 0.1, 0.4, 0.62, 0.92);      // the parent flies to the nest and back out
export const beg4 = c => U(c) < 0.45 ? 1 : 0;                   // the chicks call with open beaks until fed
export const FLAPS4 = 16;                         // wing beats a run

// ---------- 5.5 young are like their parents, but not exactly alike ----------
export const PUPS5 = 3;
export const PUP_SIZE5 = 0.55;                    // the young's size, as a share of the parent's
// each pup: the colour of its coat and whether its ears stand up or flop (made-up litter)
export const LITTER5 = [{ coat: 'paper', ears: 'up' }, { coat: 'dark', ears: 'up' }, { coat: 'paper', ears: 'flop' }];
export const look5 = c => Math.min(Math.floor(U(c) * (PUPS5 + 1)), PUPS5);   // 0: the parent, then each pup in turn
