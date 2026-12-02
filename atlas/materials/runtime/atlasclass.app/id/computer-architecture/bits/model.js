// Bits and numbers: every number the pages quote and the figure draws, computed here from the bit patterns, never
// typed twice. The formats are the standard ones: unsigned binary, two's complement (every current processor), ASCII,
// and IEEE 754 binary32 (single precision: 1 sign bit, 8 exponent bits with bias 127, 23 fraction bits). Each scene
// reads one clock (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { byte: 15, place: 18, hex: 12, add: 20, wrap: 16, twos: 18, sovf: 16, shift: 16, float: 20, gaps: 16 };
export const STILL = { byte: 6.2, place: 13.5, hex: 7, add: 15, wrap: 11, twos: 13, sovf: 11, shift: 5.5, float: 15, gaps: 10 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const N = 8;                                   // the figure's word: one byte
export const SPAN = 2 ** N;                           // 256 patterns
export const bitsOf = (x, n = N) => Array.from({ length: n }, (_, i) => (x >>> (n - 1 - i)) & 1);
export const valueOf = bits => bits.reduce((v, b) => v * 2 + b, 0);
export const signed = (x, n = N) => (x & (1 << (n - 1))) ? x - 2 ** n : x;     // two's complement reading
export const wrap = (x, n = N) => ((x % 2 ** n) + 2 ** n) % 2 ** n;            // keep n bits
export const bin = (x, n = N) => bitsOf(x, n).map((b, i) => (i && (n - i) % 4 === 0 ? ' ' : '') + b).join('');
export const hex = (x, n = 2) => '0x' + (x >>> 0).toString(16).toUpperCase().padStart(n, '0');
export const WEIGHTS = Array.from({ length: N }, (_, i) => 2 ** (N - 1 - i));  // 128 … 1

// ---------- opener: one byte, three readings ----------
export const BYTE = 0b01000001;
export const BYTE_CHAR = String.fromCharCode(BYTE);   // ASCII 65 is 'A'
export const READINGS = [["bilangan bulat tanpa tanda", String(BYTE)], ["karakter ASCII", `'${BYTE_CHAR}'`], ['hexadecimal', hex(BYTE)]];
export const byteAt = t => { const u = t / RUN.byte; return { k: Math.min(2, Math.floor(u * 3)), w: frac(u * 3) }; };

// ---------- 1.1 place value ----------
export const PLACE = 0b10110110;
export const PLACE_BITS = bitsOf(PLACE);
export const PLACE_TERMS = WEIGHTS.filter((w, i) => PLACE_BITS[i]);              // 128 + 32 + 16 + 4 + 2
// the running sum, bit by bit from the left; the last one closes the loop at the full value
export const placeAt = t => { const u = t / RUN.place, k = Math.min(N, Math.max(0, Math.floor((u - 0.06) / 0.08) + 1)), fade = 1 - ss(0.9, 0.98, u);
  return { k: u < 0.06 ? 0 : k, sum: WEIGHTS.slice(0, u < 0.06 ? 0 : k).reduce((s, w, i) => s + w * PLACE_BITS[i], 0), fade }; };
// decimal → binary by repeated division by 2: the remainders, read bottom to top
export const divisions = x => { const out = []; while (x > 0) { out.push([x, Math.floor(x / 2), x % 2]); x = Math.floor(x / 2); } return out; };
export const DIVS = divisions(PLACE);

// ---------- 1.2 hexadecimal: a nibble per digit ----------
export const NIBBLES = [PLACE >> 4, PLACE & 15];
export const HEX_DIGIT = n => n.toString(16).toUpperCase();
export const hexAt = t => { const u = t / RUN.hex; return { split: gb(u, 0.12, 0.3, 0.86, 0.98), dig: gb(u, 0.32, 0.45, 0.86, 0.98) }; };
export const RGB = [0x3D, 0x63, 0xA8];   // the book's blue as a web colour, three bytes

// ---------- 1.3 binary addition: carries ripple right to left ----------
export const ADD = { a: 0b01101001, b: 0b01011011 };
ADD.sum = ADD.a + ADD.b;
// carry into each column, least significant first (column 0 is the rightmost)
export const carries = (a, b, n = N) => { const c = [0]; for (let i = 0; i < n; i++) c.push((((a >> i) & 1) + ((b >> i) & 1) + c[i]) >> 1); return c; };
export const ADD_C = carries(ADD.a, ADD.b);
// columns done so far (right to left)
export const addAt = t => { const u = t / RUN.add; return { k: Math.min(N, Math.max(0, Math.floor((u - 0.05) / 0.09) + 1)) * (u > 0.05 ? 1 : 0), fade: 1 - ss(0.92, 0.99, u) }; };

// ---------- 1.4 unsigned overflow: the number wheel ----------
export const WRAP = { a: 200, b: 100 };
WRAP.true = WRAP.a + WRAP.b; WRAP.kept = wrap(WRAP.true); WRAP.carry = WRAP.true >> N;
// the pointer walks b steps round the wheel from a, holds, and jumps home at the loop's end
export const wrapAt = t => { const u = t / RUN.wrap, go = ss(0.1, 0.62, u), back = ss(0.9, 0.99, u); return { v: wrap(Math.round(WRAP.a + WRAP.b * go * (1 - back))), go: go * (1 - back), passed: go * WRAP.b > SPAN - WRAP.a && back < 0.5 }; };

// ---------- 1.5 two's complement: negate by inverting and adding 1 ----------
export const NEG = 42;
export const NEG_INV = (~NEG) & 0xFF, NEG_OUT = wrap(NEG_INV + 1);
export const RANGE = [-(2 ** (N - 1)), 2 ** (N - 1) - 1];                       // −128 … 127
// stages: 0 the number, 1 inverted, 2 plus one
export const twosAt = t => { const u = t / RUN.twos; return { stage: u < 0.25 ? 0 : u < 0.55 ? 1 : u < 0.92 ? 2 : 0, flip: ss(0.25, 0.32, u) * (1 - ss(0.92, 0.99, u)) }; };

// ---------- 1.6 signed overflow ----------
export const SOVF = { a: 100, b: 50 };
SOVF.true = SOVF.a + SOVF.b; SOVF.kept = wrap(SOVF.true); SOVF.read = signed(SOVF.kept);
// a second sum that crosses the wheel's bottom (from −1 to 0) and is fine
export const SOK = { a: -30, b: 70 };
SOK.kept = wrap(SOK.a + SOK.b); SOK.read = signed(SOK.kept);
export const sovfAt = t => { const u = t / RUN.sovf, go = ss(0.1, 0.62, u), back = ss(0.9, 0.99, u); return { v: wrap(Math.round(SOVF.a + SOVF.b * go * (1 - back))), go: go * (1 - back) }; };

// ---------- 1.7 shifts ----------
export const SHL = { x: 13, k: 2 }; SHL.out = wrap(SHL.x << SHL.k);
export const SRA = { x: wrap(-NEG), k: 1 }; SRA.out = wrap((signed(SRA.x) >> SRA.k));   // −42 >> 1 = −21, the sign bit copied in
export const SRL = { x: SRA.x, k: 1 }; SRL.out = SRA.x >>> SRL.k;                         // a logical shift brings in a 0
export const shiftAt = t => { const u = t / RUN.shift; return { a: gb(u, 0.08, 0.3, 0.44, 0.5), b: gb(u, 0.56, 0.78, 0.92, 0.98) }; };

// ---------- 1.8 IEEE 754 single precision ----------
export const F = { sign: 1, exp: 8, frac: 23, bias: 127 };
export const f32bits = x => { const dv = new DataView(new ArrayBuffer(4)); dv.setFloat32(0, x); return dv.getUint32(0); };
export const f32 = x => Math.fround(x);
export const FLT = -6.25;
export const FLT_BITS = f32bits(FLT);
export const FLT_S = FLT_BITS >>> 31, FLT_E = (FLT_BITS >>> 23) & 0xFF, FLT_M = FLT_BITS & 0x7FFFFF;
export const FLT_POW = FLT_E - F.bias, FLT_SIG = 1 + FLT_M / 2 ** F.frac;            // 2, 1.5625
export const floatAt = t => { const u = t / RUN.float; return { s: gb(u, 0.06, 0.14, 0.92, 0.99), e: gb(u, 0.26, 0.34, 0.92, 0.99), m: gb(u, 0.48, 0.56, 0.92, 0.99), all: gb(u, 0.7, 0.78, 0.92, 0.99) }; };

// ---------- 1.9 the gaps grow: a toy float with 3 fraction bits, and binary32 near 2^24 ----------
export const TOY = { frac: 3, e: [0, 1, 2, 3] };
export const TOY_VALS = TOY.e.flatMap(e => Array.from({ length: 2 ** TOY.frac }, (_, f) => (1 + f / 2 ** TOY.frac) * 2 ** e));
export const GAP = e => 2 ** (e - TOY.frac);
export const BIG = 2 ** (F.frac + 1);                         // 16,777,216: past it binary32 skips odd integers
export const BIG_NEXT = f32(BIG + 1);                         // rounds back to BIG
export const TENTH = f32(0.1);                                // 0.100000001490116…
export const SUM = 0.1 + 0.2;                                 // in binary64: 0.30000000000000004
export const gapsAt = t => { const u = t / RUN.gaps; return { x: 1 + 14 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)) }; };
