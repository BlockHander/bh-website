// Needs, wants, goods and services model: every price, coin and count the chapter shows comes from here. Pure
// functions, no three.js. Prices are made up (the text says so); coin values are US Mint's (Math K–2's coins.js).
import { COINS } from '../coins.js';

// ---------- the clock: every scene loops on one run ----------
export const RUN = 24;                            // seconds
export const STILL = 15;                          // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const ends = u => smooth(0.02, 0.08, u) * (1 - smooth(0.92, 0.98, u));
export const VALUE = Object.fromEntries(Object.entries(COINS).map(([k, c]) => [k, c.cents]));
export const money = c => (c >= 100 ? `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}` : `${c}¢`);

// ---------- opener: buying an apple at a market stand ----------
export const PRICE0 = 25;                         // cents: one apple, paid with one quarter
export const pay0 = c => smooth(0.2, 0.42, U(c)) * (1 - smooth(0.9, 0.97, U(c)));    // the quarter going to the seller
export const apple0 = c => smooth(0.5, 0.72, U(c)) * (1 - smooth(0.9, 0.97, U(c)));  // the apple going to the buyer

// ---------- D2.Eco.2.K-2 needs and wants ----------
export const ITEMS1 = [['food', 'need'], ['a toy', 'want'], ['water', 'need'], ["một trò chơi điện tử", 'want'], ['clothes', 'need'], ['a home', 'need']];
export const NEEDS1 = ITEMS1.filter(([, k]) => k === 'need').map(([n]) => n);
export const WANTS1 = ITEMS1.filter(([, k]) => k === 'want').map(([n]) => n);
export const sorted1 = c => stepsDone(U(c), ITEMS1.length, 0.06, 0.78) * (U(c) < 0.94 ? 1 : 0);   // items put in a bin
export const slot1 = (c, i) => smooth(0.06 + i * 0.12, 0.06 + i * 0.12 + 0.1, U(c));                // item i's move, 0 → 1

// ---------- D2.Eco.3.K-2 goods and services ----------
export const LOAVES2 = 4, BOARDS2 = 6;            // loaves the baker makes; fence boards the painter paints
export const loaves2 = c => stepsDone(U(c), LOAVES2, 0.08, 0.72) * (U(c) < 0.94 ? 1 : 0);
export const painted2 = c => stepsDone(U(c), BOARDS2, 0.08, 0.72) * (U(c) < 0.94 ? 1 : 0);

// ---------- D2.Eco.1.K-2 scarcity: enough money for one, not both ----------
export const HAVE3 = 50, BALL3 = 50, BOOK3 = 50;  // cents
export const HAND3 = ['quarter', 'quarter'];      // the 50¢, as coins
export const choose3 = c => smooth(0.3, 0.55, U(c)) * (1 - smooth(0.88, 0.96, U(c)));   // the coins going to the ball

// ---------- D2.Eco.6.K-2 earning money: work, then pay ----------
export const BOXES4 = 4, PAY4 = VALUE.quarter;    // boxes moved; cents earned for each box
export const moved4 = c => stepsDone(U(c), BOXES4, 0.06, 0.6) * (U(c) < 0.94 ? 1 : 0);
export const earned4 = c => moved4(c) * PAY4;
export const box4 = (c, i) => { const s = (0.6 - 0.06) / BOXES4, a = 0.06 + i * s; return smooth(a, a + s * 0.8, U(c)); };   // box i's carry, 0 → 1

// ---------- D2.Eco.10.K-2 saving: the same coin each week, until there is enough ----------
export const SAVE5 = VALUE.quarter, KITE5 = 150;  // cents saved each week; the kite's price
export const WEEKS5 = KITE5 / SAVE5;
export const week5 = c => stepsDone(U(c), WEEKS5, 0.06, 0.72) * (U(c) < 0.94 ? 1 : 0);
export const saved5 = c => week5(c) * SAVE5;
