// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Bits and numbers', sub: 'how a machine of switches holds a number',
    body: `
      <p class="lede">Inside a computer there are only switches, each on or off. Everything it stores, from a song to a spreadsheet, is written in those two states.</p>
      <p>One switch holds one <b>bit</b>, a 0 or a 1. Eight bits make a <b>byte</b>, and a byte has 2${sup(M.N)} = ${M.SPAN} possible patterns. The figure holds one: ${c(M.bin(M.BYTE))}.</p>
      <p>What does it mean? The bits do not say. Read as an unsigned integer it is ${M.BYTE}. Read as text, ASCII maps ${M.BYTE} to the letter ${c(`'${M.BYTE_CHAR}'`)}. Written for people it is ${c(M.hex(M.BYTE))}. The meaning comes from the instruction that uses the bits, not from the bits.</p>
      <p>This chapter is about the patterns that hold numbers: positive integers, negative ones, and fractions. Each format has a fixed number of bits, and that limit is where the surprises are: sums that wrap round, positives that turn negative, and decimals that cannot be stored exactly.</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: 'One byte, three readings',
  },
  {
    kicker: '1.1', title: 'Binary place value', sub: 'each place is worth twice the one to its right',
    body: `
      <p class="lede">Decimal places are worth 1, 10, 100. Binary places are worth 1, 2, 4, 8 and so on: each is 2 times the one to its right.</p>
      <p>In an 8-bit number the places are worth ${M.WEIGHTS.join(', ')}. The leftmost is the <b>most significant bit</b>, the rightmost the <b>least significant</b>. The value is the sum of the weights where the bit is 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>The figure reads the bits left to right and adds each weight to the running total.</p>
      <p><b>Decimal to binary.</b> Divide by 2 again and again; the remainders, read from the last to the first, are the bits:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Read upward: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. With <i>n</i> bits the largest unsigned value is 2${sup('n')} − 1: ${M.SPAN - 1} for 8 bits, ${big(2 ** 16 - 1)} for 16, ${big(2 ** 32 - 1)} for 32.</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: 'Adding up the weights',
  },
  {
    kicker: '1.2', title: 'Hexadecimal', sub: 'four bits to a digit',
    body: `
      <p class="lede">Long rows of bits are hard to read and easy to miscopy. Hexadecimal, base 16, writes them four at a time.</p>
      <p>Four bits (a <b>nibble</b>) have 16 patterns, exactly the 16 hex digits: 0–9, then A, B, C, D, E, F for 10 to 15. So each hex digit stands for one nibble, and a byte is always two hex digits.</p>
      <p>Split ${c(M.bin(M.PLACE))} into ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} and ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} is ${c(M.HEX_DIGIT(M.NIBBLES[0]))} and ${M.NIBBLES[1]} is ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, so the byte is ${c(M.hex(M.PLACE))}. Check: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>The prefix ${c('0x')} marks a hex number in C, Java, Python and assembly. You meet hex wherever bits are shown to people: memory addresses (${c('0x7FFC0010')}), machine instructions, and web colors, where #3D63A8 is three bytes: red ${M.RGB[0]}, green ${M.RGB[1]}, blue ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: 'A byte as two hex digits',
  },
  {
    kicker: '1.3', title: 'Binary addition', sub: 'the carries ripple to the left',
    body: `
      <p class="lede">Binary addition is the column addition you learned in school, with only two digits.</p>
      <p>In each column add the two bits and the carry coming in. The four cases:</p>
      ${tbl(['sum of the column', 'write', 'carry out'], [['0', '0', '0'], ['1', '1', '0'], ['2 (binary 10)', '0', '1'], ['3 (binary 11)', '1', '1']])}
      <p>The figure adds ${A.a} and ${A.b}, column by column from the right. The carries (red) move left one column each step:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>That is the whole of addition in hardware. Chapter 2 builds it from logic gates: one small circuit per column, the <b>full adder</b>, with each carry wired into the next column. Because a carry can ripple through every column, a wide adder takes time to settle, which matters for how fast the processor can run.</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: 'Adding with carries',
  },
  {
    kicker: '1.4', title: 'Unsigned overflow', sub: 'past 255 the count starts again at 0',
    body: `
      <p class="lede">A register holds a fixed number of bits. When a sum needs one more, that bit has nowhere to go.</p>
      <p>Picture every 8-bit pattern round a wheel, 0 at the top and counting clockwise to ${M.SPAN - 1}. Adding moves clockwise. Past ${M.SPAN - 1} the next step is 0 again, like a car’s odometer.</p>
      <p>${W.a} + ${W.b} = ${W.true} needs 9 bits (${c(W.true.toString(2))}). The register keeps the low 8: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. The lost bit is the <b>carry out</b>.</p>
      <p>In general an <i>n</i>-bit sum is the true sum <b>mod 2${sup('n')}</b>: here ${W.true} − ${M.SPAN} = ${W.kept}. Unsigned overflow has happened exactly when there is a carry out of the top bit.</p>
      <p>C and C++ define unsigned arithmetic to wrap exactly this way; hardware reports it in a <b>carry flag</b> on processors that have flags (x86 and Arm do; RISC-V leaves it to a compare). Overflow is not an error to the circuit: it is what fixed width means.</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: 'The unsigned wheel',
  },
  {
    kicker: '1.5', title: 'Two’s complement', sub: 'negative numbers on the same wheel',
    body: `
      <p class="lede">To hold negative numbers, every modern processor uses <b>two’s complement</b>: the same wheel, with its left half read as negative.</p>
      <p>Going counterclockwise from 0 counts down: one step back from ${c('0000 0000')} is ${c('1111 1111')}, so that pattern means −1. The patterns from ${c('1000 0000')} to ${c('1111 1111')} are −128 to −1. An 8-bit signed number runs from <b>${minus(M.RANGE[0])} to ${M.RANGE[1]}</b>; with <i>n</i> bits, from −2${sup('n−1')} to 2${sup('n−1')} − 1.</p>
      <p>Two consequences. The top bit is 1 exactly when the number is negative, so it works as a <b>sign bit</b>. And the most significant place is worth −128 instead of 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>To negate</b>, invert every bit and add 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ['add 1', c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Why it works: a number plus its inversion is all 1s, which is −1, so the inversion is −<i>x</i> − 1, and adding 1 gives −<i>x</i>. The payoff is that the adder needs no changes: unsigned and signed addition are the same circuit. Only the reading differs.</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: 'Negating 42',
  },
  {
    kicker: '1.6', title: 'Signed overflow', sub: 'when two positives add to a negative',
    body: `
      <p class="lede">On the signed wheel the dangerous edge is not at the top but at the bottom, between ${M.RANGE[1]} and ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, beyond ${M.RANGE[1]}. The adder produces ${c(M.bin(O.kept))}, the same bits as unsigned ${O.kept}, but signed that is <b>${minus(O.read)}</b>. Two positive numbers have produced a negative one.</p>
      <p>The rule: <b>signed overflow happens only when both operands have the same sign and the result’s sign is different.</b> Adding a positive and a negative can never overflow: the result lies between them. Crossing the top of the wheel, from −1 to 0, is fine: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, with a carry out but no overflow.</p>
      ${tbl(['sum', 'carry out', 'signed overflow'], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>So the carry out signals unsigned overflow and the sign rule signals signed overflow; they are different events. In C, signed overflow is undefined behavior, and real bugs have come from it: a counter that grows past its type’s maximum turns negative.</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: 'Crossing the overflow line',
  },
  {
    kicker: '1.7', title: 'Shifts', sub: 'multiplying and dividing by powers of 2',
    body: `
      <p class="lede">Moving every bit one place left doubles a number, just as appending a 0 in decimal multiplies by 10.</p>
      <p><b>Shift left</b> by <i>k</i> (${c('<<')}) moves the bits <i>k</i> places left, brings in 0s on the right and multiplies by 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, which is ${M.SHL.x} × ${2 ** M.SHL.k}. Bits pushed off the left end are lost, so this too can overflow.</p>
      <p><b>Shift right</b> comes in two kinds, because of what to bring in on the left:</p>
      <ul><li><b>Logical</b> brings in 0s: right for unsigned numbers. ${c(M.bin(M.SRL.x))} becomes ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Arithmetic</b> copies the sign bit: right for signed numbers. The same ${c(M.bin(M.SRA.x))} (−${M.NEG}) becomes ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>An arithmetic shift right by <i>k</i> divides by 2${sup('k')} and rounds toward −∞: −7 ${c('>>')} 1 is −4, not −3. RISC-V has both: ${c('srl')} and ${c('sra')}.</p>
      <p>Compilers turn multiplications by constants into shifts and adds, because a shift is one cheap operation: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: 'Shifting left and right',
  },
  {
    kicker: '1.8', title: 'Floating point', sub: 'IEEE 754: scientific notation in binary',
    body: `
      <p class="lede">For fractions and for very large or very small numbers, processors use binary scientific notation, standardized as <b>IEEE 754</b>.</p>
      <p>A number is written as ±1.<i>f</i> × 2${sup('e')}, and a 32-bit <b>single-precision</b> float stores three fields:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, '0 positive, 1 negative'], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (the bias), so negative exponents need no sign`], ['fraction', M.F.frac, 'the bits after the binary point; the leading 1 is implied']])}
      <p><b>Encoding ${minus(M.FLT)}.</b> In binary, 6.25 is ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. So:</p>
      <ul><li>sign ${M.FLT_S} (negative);</li><li>exponent ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>fraction ${c('1001')} followed by 19 zeros.</li></ul>
      <p>All 32 bits: ${c(M.hex(M.FLT_BITS, 8))}. Decoding runs backward: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>The exponent’s all-0 and all-1 patterns are reserved: all 0s for zero and the tiny <b>subnormal</b> numbers, all 1s for ±infinity and NaN (“not a number”, the result of 0 ÷ 0). The 64-bit <b>double</b> has 11 exponent bits (bias 1023) and 52 fraction bits.</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: '−6.25 as a 32-bit float',
  },
  {
    kicker: '1.9', title: 'Rounding and precision', sub: 'the gaps between floats grow',
    body: `
      <p class="lede">A float has a fixed number of fraction bits, so between each power of 2 and the next it can hold only so many values, evenly spaced.</p>
      <p>The figure shows a toy float with ${M.TOY.frac} fraction bits: ${2 ** M.TOY.frac} values in each span from 2${sup('e')} to 2${sup('e+1')}. Between 1 and 2 they are ${M.GAP(0)} apart; between 8 and 16, ${M.GAP(3)} apart. The gap doubles with each power of 2, so the <b>relative</b> precision stays the same. A value asked for that falls between two is rounded to the nearer one.</p>
      <p>A single-precision float has 23 fraction bits, so 24 significant bits. Past 2${sup(24)} = ${big(M.BIG)} its gap is 2, and ${big(M.BIG + 1)} is stored as ${big(M.BIG_NEXT)}. That is about 7 decimal digits of precision; a double has about 16.</p>
      <p><b>Decimals are not exact.</b> 0.1 in binary repeats forever (${c('0.000110011001…')}), like 1/3 in decimal. A float stores the nearest value it can: ${M.TENTH.toPrecision(12)}…. That is why, in doubles, 0.1 + 0.2 gives ${M.SUM}, and why code should compare floats with a tolerance, never with ${c('==')}, and why money is counted in whole cents.</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: 'Values a float can hold',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `A byte: eight bits, ${M.SPAN} patterns. Its places are worth ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: 'The same bits read three ways. The instruction that uses them decides which.', facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: 'Each 1 contributes its place’s weight; each 0 contributes nothing.', facts: () => [['bits', M.bin(M.PLACE)], ['weights of the 1s', M.PLACE_TERMS.join(' + ')]] },
  sum: { text: 'The running total, on a scale from 0 to 256.', facts: s => [['so far', M.placeAt(at(s, 'place')).sum], ['all eight bits', M.PLACE]] },
  nibbles: { text: 'Four bits have 16 patterns: one hex digit.', facts: () => M.NIBBLES.map((n, h) => [h ? 'low nibble' : 'high nibble', `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: 'Hex digits 0–9 and A–F (10–15): two per byte.', facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: 'The two numbers to add.', facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: 'A column that adds to 2 or 3 writes its low bit and carries 1 into the next column.', facts: s => [['columns done', Math.min(M.addAt(at(s, 'add')).k, M.N)], ['carries of 1', M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: 'The sum, written column by column from the right.', facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `All ${M.SPAN} patterns of 8 bits. Adding moves clockwise; after ${M.SPAN - 1} comes 0.`, facts: () => [['range', `0 to ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: the pointer passes ${M.SPAN - 1} and lands on ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ['true sum', W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: 'The register keeps 8 bits. The ninth, the carry out, is lost (or kept in a flag).', facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ['carry out', w.passed ? 1 : 0]]; } },
  swheel: { text: `The same patterns read as two’s complement: ${minus(M.RANGE[0])} to ${M.RANGE[1]}. The top bit is 1 for every negative number.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: 'Negation: invert every bit, then add 1.', facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `Signed overflow is crossing the line between ${M.RANGE[1]} and ${minus(M.RANGE[0])}. Crossing from −1 to 0 is fine.`, facts: () => [['overflow when', 'same-sign operands, result of the other sign']] },
  opointer: { text: `${O.a} + ${O.b}: the true sum ${O.true} does not fit, and the bits read ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: 'Shift left by k: multiply by 2ᵏ, 0s in on the right.', facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: 'Arithmetic shift right: the sign bit is copied in, so a negative stays negative.', facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ['logical instead', `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: 'Single precision: 1 sign bit, 8 exponent bits, 23 fraction bits.', facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Value = (−1)^s × 1.f × 2^(exponent − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Every value of a toy float with ${M.TOY.frac} fraction bits: the gap doubles at each power of 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: 'A value asked for, and the nearest one the format holds.', facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
