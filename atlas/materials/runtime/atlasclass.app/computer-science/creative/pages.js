// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>inputs</th><th>total after the loop</th><th>displayed</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (input)</th><th>expected</th><th>actual</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : '<b>fail</b>'}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>max after</th><th>DISPLAY shows</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Creative development', sub: 'collaboration, design and debugging',
    body: `
      <p class="lede">Programs are not written in one pass. They are investigated, designed, built in rough, tested, and revisited, lap after lap, until they do what their users need.</p>
      <p>The figure runs one common development process: <b>${list(M.PHASES)}</b>. The red ball is the work in hand; at every station it can send the team back to an earlier phase. Each lap leaves the program (blue) more complete: version ${M.LAPS} after ${M.LAPS} laps.</p>
      <p>A process can be ordered and intentional, following phases on a plan, or exploratory, trying ideas and keeping what works. There are many processes; these four phases are common to most of them.</p>
      <p>This chapter is Big Idea 1 of AP Computer Science Principles, <b>Creative Development</b>: ${M.EXAM.weight} of the multiple-choice exam. It covers working together (1.1), what a program does and with what inputs and outputs (1.2), how programs are designed, built and documented (1.3), and how errors are found and fixed (1.4). It is also the work of the <b>Create performance task</b>, the last page of the chapter.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: 'The development process, lap by lap',
  },
  {
    kicker: '1.1', title: 'Computing innovations', sub: 'and the perspectives that improve them',
    body: `
      <p class="lede">A <b>computing innovation</b> includes a program as an integral part of its function.</p>
      <p>It can be <b>physical</b>, like a self-driving car; <b>nonphysical computing software</b>, like picture-editing software; or a <b>nonphysical computing concept</b>, like e-commerce.</p>
      <p>Innovations are improved through <b>collaboration</b>. Effective collaboration produces an innovation that reflects the diversity of talents and perspectives of the people who designed it, and <b>diverse perspectives help avoid bias</b>: a team whose members all share one experience will tend to build for that experience.</p>
      <p>The figure is a hypothetical team listing the cases its app must handle. ${M.PEOPLE[0].name} alone thinks of ${M.ALONE} of the ${M.CASES}. Three developers together think of ${M.TEAM}. The rest come from <b>consulting the users</b>: ${M.ALL} of ${M.CASES}.</p>
      <p>That is why consultation and communication with users matter. Information gathered from potential users helps developers understand the program’s purpose from diverse perspectives, and build a program that fully incorporates them.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: 'Perspectives, added together',
  },
  {
    kicker: '1.1', title: 'Working together', sub: 'pair programming, online tools, interpersonal skills',
    body: `
      <p class="lede">Groups develop innovations with common models of collaboration. One is <b>pair programming</b>.</p>
      <p>Two programmers share one computer. The <b>driver</b> (red) types the code; the <b>navigator</b> (blue) reviews each line as it is written, catches mistakes and thinks ahead. Halfway through the figure they swap: the role goes with the keyboard, not the person. The program they are writing is the one on the next page.</p>
      <p><b>Online tools</b> support collaboration by letting programmers share ideas and documents and give feedback on them, whether or not they work in the same room.</p>
      <p>Effective teams practice <b>interpersonal skills</b>, including but not limited to:</p>
      <ul><li><b>communication</b>: saying clearly what you are doing and why, and listening;</li>
      <li><b>consensus building</b>: arriving at a decision the whole team can support;</li>
      <li><b>conflict resolution</b>: settling disagreements about the work without damaging the team;</li>
      <li><b>negotiation</b>: trading off what different members want to reach an agreement.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: 'Driver and navigator',
  },
  {
    kicker: '1.2', title: 'Programs and code segments', sub: 'what a program does, and how',
    body: `
      <p class="lede">A <b>program</b> is a collection of program statements that performs a specific task when run by a computer. A program is often referred to as <b>software</b>.</p>
      ${pre(M.AVG)}
      <p>A <b>code segment</b> is a collection of program statements that is part of a program: here, the loop on lines ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (blue in the figure).</p>
      <p>A program can be described <b>broadly</b>, by what it does: “it displays the average of three numbers the user types.” Or <b>in more detail</b>, by what it does and how its statements do it: “it sets <code>total</code> to 0; three times, it reads a number into <code>n</code> and adds it to <code>total</code>; then it displays <code>total / 3</code>.”</p>
      <p>A program needs to <b>work for a variety of inputs</b> and situations. The figure runs it twice:</p>
      ${avgTable}
      <p>Its <b>behavior</b> is how it functions during execution, often described by how a user interacts with it: the user types three numbers, and one number appears.</p>
      <p>Every innovation has a <b>purpose</b>: to solve a problem, or to pursue an interest through creative expression. Developers who understand the purpose are better able to develop the program.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: 'A program, run on two sets of inputs',
  },
  {
    kicker: '1.2', title: 'Inputs and outputs', sub: 'data in, data out, in many forms',
    body: `
      <p class="lede"><b>Program inputs</b> are data sent to a computer for processing by a program. <b>Program outputs</b> are any data sent from a program to a device.</p>
      <p>Both come in a variety of forms: <b>tactile</b> (a touch, a vibration), <b>audio</b> (a spoken word, a sound), <b>visual</b> (a camera image, the screen) or <b>text</b>. The figure sends one input of each form in turn into a program, and one output of each form out of it.</p>
      <p>Input can come from a <b>user</b> or from <b>other programs</b>; the text output at the bottom right goes to another program, for which it is input.</p>
      <p>Inputs usually affect the output a program produces. And output is usually based on the program’s input <b>or its prior state</b>: values it has stored. This program keeps a count (blue) of the inputs it has received, so the same touch on the screen can produce a different output the second time.</p>
      <p>In the average program on the last page, the three calls to <code>INPUT()</code> were its inputs, and <code>DISPLAY</code> sent its output to the screen.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: 'Inputs in, outputs out',
  },
  {
    kicker: '1.2', title: 'Events', sub: 'statements run when triggered',
    body: `
      <p class="lede">An <b>event</b> is associated with an action and supplies input data to a program.</p>
      <p>Events are generated when a key is pressed, a mouse is clicked, a program is started, or any other defined action occurs that affects the flow of execution.</p>
      <p>In <b>event-driven programming</b>, program statements are executed when triggered rather than through the sequential flow of control. Nothing runs line after line from the top: each event runs the procedure that handles it, and the program waits for the next.</p>
      ${pre(M.EV_LINES)}
      <p>The exam reference sheet has no event syntax, so here each handler is a procedure and a hypothetical environment calls it when its event happens. In the figure the program starts, the button is clicked three times, a key is pressed and the button is clicked once more. The displayed values are ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
      <p><code>count</code> belongs to the whole program, so each click’s output depends on the events before it.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: 'Events and their handlers',
  },
  {
    kicker: '1.3', title: 'Development processes', sub: 'iterative and incremental',
    body: `
      <p class="lede">A development process can be ordered and intentional, or exploratory in nature. There are many; most use phases of <b>investigating and reflecting</b>, <b>designing</b>, <b>prototyping</b> and <b>testing</b>.</p>
      <p>A process that is <b>iterative</b> requires refinement and revision based on feedback, testing or reflection throughout the process. This may require revisiting earlier phases. In the bottom row the whole program exists from the first pass, rough; each round of feedback (red) sends it back, and every part comes out more complete.</p>
      <p>A process that is <b>incremental</b> breaks the problem into smaller pieces and makes sure each piece works before adding it to the whole. In the top row one piece is built and tested at a time, and joins the whole only when its test passes.</p>
      <p>The two are not opposites. Most teams do both: they build piece by piece, and revise each piece, and the whole, as feedback arrives.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: 'Incremental and iterative',
  },
  {
    kicker: '1.3', title: 'Investigation and design', sub: 'requirements, specification, storyboard, modules',
    body: `
      <p class="lede">The design of a program begins with <b>investigation</b>, to determine its <b>requirements</b>.</p>
      <p>Investigation identifies the program’s constraints, and the concerns and interests of the people who will use it. It can be done by ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
      <p><b>Program requirements</b> describe how a program functions, and may include a description of the user interactions it must provide. A program’s <b>specification</b> defines its requirements. For a hypothetical app that books library study rooms: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
      <p>The <b>design phase</b> outlines how to accomplish the specification. It may include:</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>The figure draws two of them: a <b>storyboard</b> of the interface, one screen per step, with the user’s tap carrying them from screen to screen; and the program organized into <b>modules</b>, one per requirement.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: 'From investigation to design',
  },
  {
    kicker: '1.3', title: 'Documentation', sub: 'and acknowledging code from others',
    body: `
      <p class="lede"><b>Program documentation</b> is a written description of the function of a code segment, event, procedure or program, and of how it was developed.</p>
      <p><b>Comments</b> are a form of documentation written into the program to be read by people; they do not affect how the program runs. Not all programming environments support comments, and the exam reference sheet has none, so in the figure each procedure’s documentation sits beside it instead.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> returns ${M.average(M.DOC_EX)}. Documentation is written <b>throughout development</b>: the card for <code>average</code> grows with its code. It helps in developing and maintaining correct programs, alone or in a team, because the next reader (often the writer, later) can see what each part is for.</p>
      <p>It is important to <b>acknowledge</b> any code segment developed collaboratively or by another source. The acknowledgment can be in the program documentation, and should include the <b>origin or the original author’s name</b>. In the figure, <code>isEven</code> (blue) comes from another source, and its card says so.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: 'Documentation and an acknowledgment',
  },
  {
    kicker: '1.4', title: 'Syntax, run-time and logic errors', sub: 'when each one shows itself',
    body: `
      <p class="lede">Three programs, each meant to display every score in <code>[${M.SCORES.join(', ')}]</code>; each has one mistake.</p>
      <p>A <b>syntax error</b> is a mistake in the program where the rules of the programming language are not followed. In the first program, line ${M.LANES[0].bad + 1} is missing its closing parenthesis. The program does not run at all: no line runs, and nothing is displayed.</p>
      <p>A <b>run-time error</b> is a mistake that occurs during the execution of a program; programming languages define their own run-time errors. The second program adds 1 to <code>i</code> before it displays, so it displays ${L1.out.join(' and ')}, then asks for <code>scores[${M.SCORES.length + 1}]</code>. On the reference sheet, an index less than 1 or greater than the length of the list is an error, and the program terminates.</p>
      <p>A <b>logic error</b> is a mistake in the algorithm or program that causes it to behave incorrectly or unexpectedly. The third program repeats one time too few. Nothing stops it: it ran to the end, but displayed ${L2.out.length} of ${M.SCORES.length} scores. Only comparing its output with the expected output shows the error.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Corrected, line 3 is <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: 'Three kinds of error',
  },
  {
    kicker: '1.4', title: 'Overflow errors', sub: 'a number outside the range',
    body: `
      <p class="lede">An <b>overflow error</b> occurs when a computer attempts to handle a number that is outside the defined range of values.</p>
      <p>Many programming languages store integers in a fixed number of bits, which limits the range of values. Take a hypothetical language that stores whole numbers in ${M.BITS} bits: the largest it can hold is ${M.bits(M.BIG)}, which is ${M.BIG}.</p>
      <p>The figure counts up from ${M.OV_FROM}. Each step flips the bits that change. At ${M.BIG}, adding 1 needs a fifth bit (${M.BIG + 1} is ${(M.BIG + 1).toString(2)}), and the store has only ${M.BITS}: an overflow. What happens next depends on the language: some stop with an error, others keep the bits that fit and carry on with a wrong value (here, 0).</p>
      <p>Real languages use more bits, so their limits are far larger, but they are limits all the same. The language on the exam reference sheet is different: there, the size of an integer is limited only by the computer’s memory.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: 'A 4-bit store overflows',
  },
  {
    kicker: '1.4', title: 'Testing', sub: 'defined inputs, expected outputs',
    body: `
      <p class="lede"><b>Testing</b> uses defined inputs to make sure an algorithm or program produces the expected outcomes. Programmers use the results to revise it.</p>
      <p>A hypothetical theater’s <b>requirement</b>: under ${T.child}, or ${T.senior} and over, a ticket costs $${T.low}; everyone else pays $${T.full}. The requirement is what tells the tester which inputs to try and what to expect for each.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Good test inputs demonstrate the <b>different expected outcomes</b> and sit <b>at or just beyond the extremes</b> (the minimum and maximum) of the input data, where mistakes cluster: here ${T.child - 1} and ${T.child} either side of one boundary, ${T.senior - 1} and ${T.senior} either side of the other, and the smallest age, 0.</p>
      ${testTable}
      <p>The test at ${M.FAILS.join(', ')} fails: the code says <code>age ≥ ${T.senior - 1}</code> where the requirement means <code>age ≥ ${T.senior}</code>, a logic error. A test at a typical age like 40 would never have found it.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: 'Test cases for price(age)',
  },
  {
    kicker: '1.4', title: 'Finding and fixing errors', sub: 'tracing, visualizing, debugging, displaying',
    body: `
      <p class="lede">Effective ways to find and correct errors: <b>test cases</b>, <b>hand tracing</b>, <b>visualizations</b>, <b>debuggers</b>, and <b>adding extra output statements</b>.</p>
      <p><code>findMax</code> should return the largest number in a list. Tested on <code>[${M.MAX_IN.join(', ')}]</code> it returns ${num(M.MAX_RET[0])}, not ${num(M.MAX_WANT)}. To see why, the programmer adds <code>DISPLAY(max)</code> inside the loop (blue): an extra output statement.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p><b>Hand tracing</b> it, one row per element:</p>
      ${traceTable}
      <p><code>max</code> never changes: no element is greater than 0. A <b>debugger</b> shows the same thing by pausing the program and showing its variables (the cells in the figure, a <b>visualization</b> of its state). The error is on line ${M.MAX_BAD + 1}: <code>max</code> starts at 0, larger than every element of an all-negative list.</p>
      <p>The fix is <code>${esc(M.MAX_FIX.trim())}</code>: start from an element of the list. Run again, the extra output shows ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}, and it returns ${num(M.MAX_RET[1])}. Then the extra <code>DISPLAY</code> comes out.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: 'Debugging findMax',
  },
  {
    kicker: '1.1–1.4', title: 'The Create performance task', sub: 'your own program, and questions about it',
    body: `
      <p class="lede">The <b>Create performance task</b> is this chapter put to work: a program of your own choice, developed with the process, documentation and testing of 1.1–1.4.</p>
      <p>You submit three things in the <b>AP Digital Portfolio</b>: your <b>program code</b>, a <b>video</b> of it running, and a <b>Personalized Project Reference (PPR)</b>. You are given at least ${M.EXAM.ptHours} hours of class time for it. Your program must include certain elements, such as lists and procedures.</p>
      <p>On exam day comes the <b>written response</b>: ${M.EXAM.wrMin} minutes, ${M.EXAM.wrQs} questions about the code in your own PPR, which you can see while you answer.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>The task and the written response together are ${M.EXAM.ptShare} of the AP score; the multiple-choice exam (${M.EXAM.mcq} questions in ${M.EXAM.mcqMin} minutes) is the other ${M.EXAM.mcqShare}.</p>
      <p>So the questions of this chapter come back about your own program: what is its purpose and function, what are its inputs and outputs, what did you test and with which inputs, and what error did you find and fix.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: 'Submitted, then answered',
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `One common development process: ${list(M.PHASES)}. Any phase can send the work back to an earlier one.`, facts: s => [['phase now', lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: 'The work in hand, moving from phase to phase. Feedback from testing and reflection sends it round again.', facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: 'The program, more complete after each lap: a rough prototype first, refined by what testing and reflection find.', facts: s => [['versions built', `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} needs and situations a hypothetical app must handle (blue once someone has thought of them).`, facts: () => [['one developer', `${M.ALONE} of ${M.CASES}`], ['three developers', `${M.TEAM} of ${M.CASES}`], ['with users consulted', `${M.ALL} of ${M.CASES}`]] },
  team: { text: 'Three developers with different experience, and the users they consulted. Each adds cases the others missed: diverse perspectives help avoid bias.', facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: 'One computer, one keyboard, shared by the pair.', facts: s => [['lines written', `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: 'Pair programming: the driver writes, the navigator reviews each line and thinks ahead. They swap roles regularly.', facts: s => [['driving now', M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: 'A program: statements that perform a specific task when run. This one displays the average of three numbers the user types.', facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: 'A code segment: statements that are part of a program. This one is the loop that reads three inputs and keeps a running total.', facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: 'The variables as the program runs: total, the running sum, and n, the input just read.', facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: 'Its inputs, typed by the user and read by INPUT(); its output, displayed on the screen.', facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: 'A program receiving inputs and sending outputs. It keeps a count of inputs received: its output depends on that stored state, not only on the input.', facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: 'Inputs, in their forms: tactile, audio, visual and text. Input can come from a user or from another program.', facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: 'Outputs: data sent from the program to a device, in the same forms.', facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: 'Data traveling: input to the program for processing, output from it to a device.', facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: 'Three procedures, each run when its event happens rather than in order from the top: event-driven programming.', facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: 'Actions that generate events: the program starting, a mouse click, a key press.', facts: () => [['events in the loop', `${M.EVENTS.length}`]] },
  event: { text: 'An event: associated with an action, it supplies input to the program and triggers its handler.', facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: 'count, which every handler shares, and the values displayed so far.', facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: 'Incremental: the problem broken into pieces; each is made to work, and tested, before it joins the whole.', facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: 'Iterative: the whole program, refined and revised on each pass after feedback, testing or reflection.', facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} of 4` : '—']]; } },
  feedback: { text: 'Feedback: what testing, users and reflection find, sending the work back to an earlier phase.', facts: () => [] },
  investigate: { text: 'Investigation: finding the requirements, the constraints, and the concerns and interests of the people who will use the program.', facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: 'The specification: it defines the requirements, which describe how the program must function and the interactions it must provide.', facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: 'A storyboard: the user interface drawn screen by screen, in the order a user meets it.', facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: 'The program organized into modules: functional components, one for each requirement.', facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: 'Two procedures. The first written by the team; the second (blue) adapted from another source.', facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: 'Documentation: what each procedure does and how it was developed, written while the code is.', facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: 'Code from another source. Using it is fine; acknowledging it, with its origin or original author, is required.', facts: () => [['acknowledged in', 'the documentation']] },
  syntax: { text: 'A syntax error: the language’s rules are broken (a missing parenthesis). The program does not run at all.', facts: () => [['displays', 'nothing']] },
  runtime: { text: 'A run-time error: it happens while the program runs. Here a list index beyond the end of the list stops the program.', facts: () => [['displayed before it stopped', L1.out.join(' ')]] },
  expect: { text: 'What all three programs were meant to display: every score, in order.', facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: 'A logic error: the program runs to the end but behaves incorrectly. Only comparing with the expected output reveals it.', facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `A store of ${M.BITS} bits holds the whole numbers 0 to ${M.BIG}. Blue tiles are 1s.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (does not fit)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, which needs ${M.BITS + 1} bits: outside the range the store can hold.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: 'The procedure under test. Line 3 has a logic error at the senior boundary.', facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ['should be', M.PRICE_FIX.trim()]] },
  tests: { text: 'Test cases: defined inputs, each with the output the requirement expects. Blue passes; red fails.', facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: 'findMax, with an extra DISPLAY (blue) added to watch max change. In the second run, line 3 is fixed.', facts: s => [['line 3', (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: 'The test input. The element being looked at is red.', facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: 'num and max as the procedure runs: what a debugger shows when it pauses a program.', facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: 'What the extra DISPLAY(max) shows after each element: the error made visible.', facts: () => [['as written', M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: 'The Create performance task: your program code, a video of it running, and your Personalized Project Reference.', facts: () => [['class time', `at least ${M.EXAM.ptHours} hours`]] },
  portfolio: { text: 'The AP Digital Portfolio, where the task is submitted.', facts: () => [['task + written response', `${M.EXAM.ptShare} of the score`]] },
  written: { text: 'The end-of-course written response: questions about the code in your own PPR, which you see while answering.', facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
