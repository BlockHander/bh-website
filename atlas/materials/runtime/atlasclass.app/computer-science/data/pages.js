// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>position</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>place value</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>place value</th><th>remaining</th><th>fits?</th><th>bit</th><th>left after</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Data', sub: 'bits, compression and information',
    body: `
      <p class="lede">Everything a computer holds, a number, a name, a photo, a song, is at bottom a pattern of bits.</p>
      <p>A <b>bit</b> (short for <b>binary digit</b>) is either 0 or 1. Computing devices represent data <b>digitally</b>: the lowest-level components of any value are bits.</p>
      <p>The figure counts in binary. Each tile is one bit, paper side for 0 and red side for 1, under its place value, ${M.PV(8).join(', ')}. Each step adds 1: the rightmost bit flips, and wherever a 1 flips to 0 the carry ripples one place left, as when ${M.toBin(7, 8)} (7) becomes ${M.toBin(8, 8)} (8).</p>
      <p>Programs keep data values in <b>variables</b>, in <b>lists</b> of items, or as standalone <b>constants</b>, and pass them as input to procedures and get them back as output. Whatever the form, the values are stored as bits, and programs translate them into a form people can read.</p>
      <p>This chapter is Big Idea 2 of AP Computer Science Principles, Data, 17–22% of the multiple-choice exam: binary numbers (2.1), data compression (2.2), extracting information from data (2.3) and using programs with data (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: 'Counting in binary',
  },
  {
    kicker: '2.1', title: 'One pattern, many meanings', sub: 'bits grouped into abstractions',
    body: `
      <p class="lede">A <b>byte</b> is 8 bits. On its own, a byte means nothing: its meaning depends on what the program reading it takes it to be.</p>
      <p><b>Abstraction</b> is the process of reducing complexity by focusing on the main idea. By hiding details irrelevant to the question at hand and bringing together related and useful details, abstraction lets you think about the idea instead of the bits.</p>
      <p>Bits are grouped to represent abstractions, including (but not limited to) <b>numbers</b>, <b>characters</b> and <b>color</b>. The figure reads one byte, <code>${M.BYTE.bits}</code>, three ways:</p>
      <table class="data"><tr><th>read as</th><th>it means</th></tr>
        <tr><td>a binary number</td><td>${M.BYTE.v}</td></tr>
        <tr><td>a character (ASCII and Unicode code ${M.BYTE.v})</td><td>the letter ${M.BYTE.char}</td></tr>
        <tr><td>a pixel’s brightness, 0 (black) to 255 (white)</td><td>a dark gray</td></tr></table>
      <p>So <b>the same sequence of bits may represent different types of data in different contexts</b>. A color image commonly stores three such numbers per pixel, one each for red, green and blue: 3 bytes, 24 bits.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: 'One byte, three readings',
  },
  {
    kicker: '2.1', title: 'Binary to decimal', sub: 'place values, numbered from 0 on the right',
    body: `
      <p class="lede">Number bases, including binary and decimal, are used to represent data. <b>Decimal</b> (base 10) uses only the digits 0–9; <b>binary</b> (base 2) uses only 0 and 1.</p>
      <p>As in decimal, a digit’s <b>position</b> sets its value: the numeric value is the digit times the <b>place value</b> of its position. The place value is the base raised to the power of the position, and positions are numbered from <b>0 at the rightmost</b>, increasing by 1 to the left. In decimal, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>In binary each place is worth twice the one to its right. For <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Add the place values where the bit is 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. A 0 bit adds nothing. The figure reads left to right; each 1 drops its place value into the sum.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} in decimal`,
  },
  {
    kicker: '2.1', title: 'Decimal to binary', sub: 'take the largest place value that fits',
    body: `
      <p class="lede">To write a positive whole number in binary, work from the largest place value down: where the place value fits in what remains, write 1 and take it away; where it does not, write 0.</p>
      <p>For ${D.v} with eight bits:</p>
      ${d2bTable}
      <p>So ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Leading zeros change nothing, so <code>${D.bits}</code> and <code>${D.bits.replace(/^0+/, '')}</code> are the same number.</p>
      <p>A second method: divide by 2 again and again, and read the remainders from the last to the first. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} r ${d.r}`).join('; ')}. Read upward: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>In the figure the blue bar is what remains of ${D.v}; each 1 breaks its place value off the bar and turns its tile red.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} in binary`,
  },
  {
    kicker: '2.1', title: 'n bits, 2ⁿ values', sub: 'and comparing binary numbers',
    body: `
      <p class="lede">One bit has 2 patterns. Each extra bit doubles the count: every old pattern once with a 0 in front, and again with a 1. So <b><i>n</i> bits have 2<sup><i>n</i></sup> patterns</b>.</p>
      <p>The figure builds them: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. A byte has 2<sup>8</sup> = ${M.VALUES(8)} patterns, the whole numbers 0 to ${M.VALUES(8) - 1}. The largest <i>n</i>-bit number is all 1s: 2<sup><i>n</i></sup> − 1.</p>
      <p>How many bits does it take to give each of ${N26} letters its own pattern? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} is too few; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} is enough: <b>${M.bitsFor(N26)} bits</b>.</p>
      <p><b>Comparing and ordering.</b> Give both numbers the same number of bits (pad with leading zeros) and scan from the left. The first position where they differ decides: the number with the 1 there is larger, because that one place value is worth more than all the places to its right together (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> and <code>${M.CMP.b}</code> first differ at position ${cmpPos}, the ${2 ** cmpPos}s place, where the first has the 1: ${CA} &gt; ${CB}, whatever the bits after it.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: 'Each bit doubles the patterns',
  },
  {
    kicker: '2.1', title: 'The limits of fixed bits', sub: 'overflow and round-off',
    body: `
      <p class="lede">In many programming languages, integers are represented by a fixed number of bits. That limits the range of integer values and the math done on them, and can cause <b>overflow</b> or other errors.</p>
      <p>The figure’s counter (hypothetical) has ${M.REG.bits} bits: it holds 0 to ${M.REG.max}. Adding 1 to ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) needs a fifth bit; the carry has nowhere to go, and the counter shows 0. That is overflow.</p>
      <p>Other languages provide an abstraction in which the size of integers is limited only by the size of the computer’s memory. <b>The language on the exam reference sheet is one of these</b>: its integers do not overflow.</p>
      <p>Real numbers (with fractional parts) are also stored in a fixed number of bits, which limits their range and the math done on them and can cause <b>round-off</b> and other errors: <b>some real numbers are stored only as approximations</b>. With ${M.FRAC.bits} fraction bits (the figure, hypothetical) only multiples of 1/${2 ** M.FRAC.bits} = ${M.FRAC.q} exist; ${M.TENTH.x} is stored as ${M.TENTH.st}, off by ${M.TENTH.err.toFixed(3)}.</p>
      <p>Real languages use many more bits, so the error is far smaller but not gone: in many of them <code>0.1 + 0.2</code> evaluates to <code>${M.POINT3}</code>. The specific range limits for real numbers are outside the scope of the course and the exam.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: 'Overflow and round-off',
  },
  {
    kicker: '2.1', title: 'Analog data, sampled', sub: 'a digital approximation',
    body: `
      <p class="lede"><b>Analog data</b> have values that change smoothly, rather than in discrete intervals, over time: the pitch and volume of music, the colors of a painting, the position of a sprinter during a race.</p>
      <p>A computer stores bits, so it can only approximate analog data. Using digital data to approximate real-world analog data is an example of <b>abstraction</b>.</p>
      <p>Analog data can be closely approximated digitally by <b>sampling</b>: measuring the values of the analog signal at regular intervals, called <b>samples</b>. Each sample is measured to work out the exact bits needed to store it.</p>
      <p>The figure samples the same smooth signal twice. First ${PA.n} samples, each rounded to one of ${PA.levels} levels (${PA.b} bits): ${PA.n} × ${PA.b} = ${PA.total} bits, a coarse staircase. Then ${PB.n} samples at ${PB.levels} levels (${PB.b} bits): ${PB.n} × ${PB.b} = ${PB.total} bits, and the staircase hugs the curve more closely (its average distance from the signal falls by ${pc(1 - PB.err / PA.err)}).</p>
      <p>More samples and more bits per sample give a closer approximation, and cost more bits to store or send. No finite number of samples makes it exact.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: 'Sampling a smooth signal',
  },
  {
    kicker: '2.2', title: 'Lossless compression', sub: 'smaller, and back exactly',
    body: `
      <p class="lede"><b>Data compression</b> can reduce the size (number of bits) of transmitted or stored data. A <b>lossless</b> algorithm can usually reduce it while guaranteeing complete reconstruction of the original data.</p>
      <p>The figure’s row has ${R.before} pixels, one byte each: ${R.before} bytes (hypothetical). <b>Run-length encoding</b> stores each run of one color as a count and a color: <code>${R.code}</code>, ${R.runs.length} runs × 2 bytes = ${R.after} bytes.</p>
      <p>Decoding writes ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: exactly the original row, pixel for pixel. Nothing was lost, so <b>fewer bits does not necessarily mean less information</b>.</p>
      <p>The amount of size reduction depends on both <b>the amount of redundancy</b> in the original data and <b>the compression algorithm</b> applied. Long runs compress well. A row that alternates colors every pixel (<code>${R.alt.slice(0, 6)}…</code>) has ${R.alt.length} runs of 1: encoded, it takes ${R.altAfter} bytes, more than the ${R.alt.length} it started with.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: 'Run-length encoding',
  },
  {
    kicker: '2.2', title: 'Lossy compression', sub: 'smaller still, but only an approximation',
    body: `
      <p class="lede">A <b>lossy</b> algorithm can significantly reduce the number of bits stored or sent, but allows reconstruction of only an <b>approximation</b> of the original.</p>
      <p>The figure’s ${L.v.length} pixels (hypothetical brightnesses, a byte each) keep only the average of each pair: ${L.kept.length} bytes, half the size. Decoding gives each pixel its pair’s average: ${L.changed} of the ${L.v.length} come back different, by up to ${L.maxErr}. The gray ghosts are the originals, and nothing in the ${L.kept.length} bytes can bring them back: the pairs ${L.v[0]}, ${L.v[1]} and ${L.kept[0]}, ${L.kept[0]} both average to ${L.kept[0]}.</p>
      <p>Lossy algorithms can usually reduce the number of bits <b>more</b> than lossless ones. Which to choose depends on the situation:</p>
      <table class="data"><tr><th>what matters most</th><th>typically chosen</th></tr>
        <tr><td>quality, or the ability to reconstruct the original exactly (a program file, a text document)</td><td>lossless</td></tr>
        <tr><td>minimizing data size or transmission time (streaming video over a slow connection)</td><td>lossy</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: 'Averaging pairs of pixels',
  },
  {
    kicker: '2.3', title: 'Information from data', sub: 'patterns, and what they do not prove',
    body: `
      <p class="lede"><b>Information</b> is the collection of facts and patterns extracted from data. Data provide opportunities for identifying trends, making connections and addressing problems.</p>
      <p>The figure plots ${C.n} hypothetical days in a beach town: ice creams sold against sunburn cases. As one rises, so does the other: a strong <b>correlation</b> (the correlation coefficient <i>r</i> = ${C.r.toFixed(2)}; 1 would be a perfect straight line).</p>
      <p>Ice cream does not cause sunburn. Color the days by temperature and the reason shows: the ${C.hotN} hot days (red, ${C.hot} °C or more) bring both more ice cream and more sun. <b>A correlation found in data does not necessarily indicate that a causal relationship exists</b>; additional research is needed to understand the exact nature of the relationship.</p>
      <p>Here the sales records alone could not show it. Often a single source does not contain the data needed to draw a conclusion, and data from several sources (sales, clinic visits, weather records) must be <b>combined</b>.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: 'Correlated, not causal',
  },
  {
    kicker: '2.3', title: 'Metadata', sub: 'data about data',
    body: `
      <p class="lede"><b>Metadata</b> are data about data. The photo is the data; its metadata may include the date it was created, its file size, its dimensions and its tags.</p>
      <p><b>Changes and deletions made to metadata do not change the primary data.</b> In the figure the tag “sunset” is deleted; not one of the ${Mt.w * Mt.h} pixels changes.</p>
      <p>Metadata are used for <b>finding, organizing and managing</b> information: a photo library can list every photo taken on ${Mt.date}, or every one tagged “beach”, without looking at a single pixel. Metadata increase the effective use of data by providing additional information, and allow data to be structured and organized.</p>
      <p>On the exam, a scenario gives the data and metadata collected and asks what can be found. Ask what each field records. A library with only dates and tags can answer “how many photos were taken in June?” but not “where was this photo taken?”: no field records a place.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: 'A photo and its metadata',
  },
  {
    kicker: '2.3', title: 'Cleaning data', sub: 'uniform, without changing the meaning',
    body: `
      <p class="lede">Data sets pose challenges regardless of size: the need to <b>clean</b> data, <b>incomplete</b> data, <b>invalid</b> data, and the need to <b>combine</b> data sources. The ability to process data depends on the capabilities of the users and their tools.</p>
      <p>Depending on how data were collected, they may not be uniform. When users type into an open field, the way they abbreviate, spell or capitalize varies from user to user. The figure’s sign-up form (hypothetical) has ${Cl.before} different spellings of ${Cl.after} cities.</p>
      <p><b>Cleaning</b> makes the data uniform without changing their meaning, by replacing all equivalent abbreviations, spellings and capitalizations with the same word: ${Cl.changed} entries are rewritten, and ${Cl.before} spellings become ${Cl.after}. Now a program counting sign-ups per city counts correctly.</p>
      <p>Cleaning cannot invent what is missing. One row has no age (incomplete) and one gives ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (invalid); they are flagged, to be checked or left out of the analysis, not guessed.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: 'Cleaning an open-field form',
  },
  {
    kicker: '2.3', title: 'Bias and scale', sub: 'more data is not better data',
    body: `
      <p class="lede">Problems of <b>bias</b> are often created by the type or source of data being collected. <b>Bias is not eliminated by simply collecting more data.</b></p>
      <p>The figure’s poll (hypothetical) only reaches the left side of the population, say the readers of one website. In the whole population ${pc(Bi.pop)} hold the red opinion. After ${half} answers the poll says ${pc(M.biasShare(half))}; after ${Bi.max}, ${pc(M.biasShare(Bi.max))}. Twice the answers, the same wrong picture, because every answer comes from the same unrepresentative source.</p>
      <p>Size still matters: the size of a data set affects the amount of information that can be extracted from it. But <b>large data sets are difficult to process using a single computer</b> and may require <b>parallel systems</b>, many processors working on parts of the data at once.</p>
      <p><b>Scalability</b> of systems is an important consideration when working with data sets, as the computational capacity of a system affects how data sets can be processed and stored.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: 'A poll that reaches only some',
  },
  {
    kicker: '2.4', title: 'Filtering and transforming', sub: 'programs that process lists',
    body: `
      <p class="lede">Programs can be used to process data to acquire information. <b>Search tools</b> are useful for efficiently finding information, and <b>data filtering systems</b> are important tools for finding information and recognizing patterns in data.</p>
      <p><b>Filtering</b> keeps only the elements that meet a condition, such as keeping only the positive numbers from a list, or only the students who signed up for band:</p>
      ${code(M.FILTER_CODE)}
      <p>The figure runs it with the running line in red. Each <code>n</code> is tested; only those with <code>n &gt; 0</code> are appended. <code>positives</code> ends as ${list(F.out)}; 0 is not kept, because <code>0 &gt; 0</code> is false.</p>
      <p><b>Transforming</b> changes every element, such as doubling every element in a list, or adding a parent’s email to every student record. With <code>doubled ← []</code> first:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> ends as ${list(F.doubled)}. Insight can come from translating and transforming data, and <b>patterns can emerge when data are transformed</b> using programs. Programmers also use programs to filter and clean data.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: 'Filtering a list',
  },
  {
    kicker: '2.4', title: 'Combining and visualizing', sub: 'one number from many, and a chart',
    body: `
      <p class="lede"><b>Combining or comparing</b> data reduces many values to an answer: adding up a list of numbers, or finding the student with the highest GPA. <b>Visualizing</b> shows a data set as a chart, graph or other visual representation.</p>
      <p>A club records sign-ups for ${Ch.weeks.length} weeks (hypothetical): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>It displays <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} weeks, ${Ch.total} sign-ups in all, ${Ch.most} in the best week. <code>most</code> starts at <code>signups[1]</code>, the first value, not 0, so it would still work if every value were negative. As it runs, the figure draws each week as a bar: the chart forms as the data are read.</p>
      <p>Tables, diagrams, text and other visual tools can be used to communicate insight and knowledge gained from data. Programs such as <b>spreadsheets</b> help efficiently organize and find trends in information.</p>
      <p>Programs are used in an <b>iterative and interactive</b> way: see the chart, ask a new question, filter or transform again. Combining data sources, <b>clustering</b> data (grouping similar items) and <b>classifying</b> data (sorting items into categories) are parts of using programs to gain insight and knowledge from data.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: 'A total, the most, and a chart',
  },
];

export const PLATES = {
  rail: { text: 'In binary each position is worth twice the one to its right: 2<sup>0</sup> = 1 at the right, up to 2<sup>7</sup> = 128 at the left of a byte.', facts: () => [['places', M.PV(8).join(', ')], ['sum of all eight', M.VALUES(8) - 1]] },
  tiles: { text: 'Eight bits, a byte. Counting up, the rightmost bit flips every step; a 1 turning to 0 carries into the next place, so carries ripple to the left.', facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ['bits that flipped', [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: 'The decimal value is the sum of the place values where the bit is 1: the same data, translated for people to read.', facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: 'Eight bits. The pattern by itself says nothing about whether it is a number, a letter or a color: the program reading it decides.', facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: 'Read with binary place values, the byte is a whole number.', facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: 'Character codes give each character a number. In ASCII, and in Unicode, which extends it, the code for the capital letter A is 65.', facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: 'Read as a brightness from 0 (black) to 255 (white), the byte is one gray pixel. Color pixels commonly use three bytes: red, green and blue.', facts: () => [['brightness', `${M.BYTE.v} of 255`]] },
  b2dbits: { text: 'The binary number being converted. Positions are numbered from 0 at the right.', facts: () => [['bits', B.bits], ['1 bits', B.terms.length]] },
  reader: { text: 'One position at a time: the bit times its place value. A 0 contributes nothing.', facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ['place value', M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: 'The decimal value: the place values of the 1 bits, added.', facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [['sum so far', M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: 'The bits being written, from the largest place value down.', facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['written so far', D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: 'What is left to write. Each place value that fits is taken from it; when it reaches 0 every remaining bit is 0.', facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ['started at', D.v]]; } },
  patterns: { text: 'Every pattern of 1, 2, 3 and 4 bits. Each column is the one before it twice over, once with a 0 in front and once with a 1, so the count doubles.', facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : '1 bit', `${M.VALUES(n)} patterns`]) },
  reg: { text: `A hypothetical counter with a fixed ${M.REG.bits} bits: values 0 to ${M.REG.max}, no more.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} needs a fifth bit. There is none, so the carry is lost and the counter reads 0: overflow.`, facts: () => [[`${M.REG.max} + 1 needs`, `${M.toBin(M.REG.max + 1, 5)} (5 bits)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `With ${M.FRAC.bits} fraction bits only multiples of ${M.FRAC.q} can be stored, the tick marks.`, facts: () => [['step', M.FRAC.q], ['values from 0 to 1', 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: 'The real number we meant to store.', facts: s => [['true value', M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: 'The nearest value the bits can hold. The gap is the round-off error.', facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ['round-off error', Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: 'An analog signal: its value changes smoothly, with no steps.', facts: () => [['kind', 'analog']] },
  samples: { text: 'Samples: the signal measured at regular intervals, each rounded to the nearest level the bits allow. The staircase is the digital approximation.', facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ['bits per sample', P.b], ['levels', P.levels], ['total bits', P.total]]; } },
  scanner: { text: 'The sampler takes one measurement per interval, at regular steps.', facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} of the signal`]]; } },
  row: { text: `${R.before} pixels, one byte each (hypothetical). Long runs of one color are redundancy that compression can remove.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: 'Each run stored as a count and a color. Decoding repeats each color count times: exactly the original row.', facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: 'Pixels in a row; a bar’s height is the pixel’s brightness.', facts: () => [['pixels', L.v.length]] },
  orig: { text: 'The original brightnesses, kept here only as gray ghosts to compare with. The compressed data no longer hold them.', facts: () => [['values', L.v.join(', ')]] },
  approx: { text: 'One average stored per pair; decoded, both pixels of a pair get the average.', facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ['pixels changed', L.changed], ['largest change', L.maxErr]] },
  points: { text: `${C.n} hypothetical days. Red days were ${C.hot} °C or hotter, blue days cooler.`, facts: s => [['days shown', M.corrAt(M.U(s, 'corr')).k], ['hot days', C.hotN]] },
  trend: { text: 'The trend: more ice cream, more sunburn. A correlation, not a cause: the heat drives both.', facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: 'The primary data: the pixels of the photo.', facts: () => [['pixels', Mt.w * Mt.h], ['pixel data', `${Mt.bytes} bytes (3 per pixel)`]] },
  tag: { text: 'Data about the photo: its name, date, size and tags. Editing or deleting it leaves the pixels untouched.', facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ['pixels changed', 0]] },
  table: { text: 'Entries typed into open fields: the same city spelled, abbreviated and capitalized several ways.', facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [['rows cleaned', `${n} of ${Cl.rows.length}`], ['spellings before', Cl.before], ['after', Cl.after]]; } },
  flags: { text: 'A missing value (incomplete) and an impossible one (invalid). Cleaning flags them; it does not make up a value.', facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `age “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: 'The cleaning pass replaces each equivalent spelling with one standard word. The meaning does not change.', facts: () => [['entries rewritten', Cl.changed]] },
  pop: { text: 'The whole population (hypothetical). Each dot is a person; red and blue are two opinions.', facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: 'The only people the poll can reach. However many of them answer, the sample comes from the same source, so its bias stays.', facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ['red in the answers', n ? pc(M.biasShare(n)) : '—'], ['red in the population', pc(Bi.pop)]]; } },
  data: { text: 'The list being filtered. FOR EACH visits its items in order, first to last.', facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: 'The result: only the items for which n > 0 was true, in their original order.', facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: 'The loop variable: each item of data in turn, a copy of its value.', facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: 'The chart: one bar per week, drawn as the program reads each value.', facts: s => [['weeks drawn', Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: 'The largest value seen so far. Each new value is compared with it and replaces it if larger.', facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: 'total adds every value; most keeps the largest. Two ways of combining many values into one.', facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
