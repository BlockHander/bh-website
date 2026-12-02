// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Forces and magnets', sub: 'pushes, pulls, balance and magnets',
    body: `
      <p class="lede">A <b>force</b> is a push or a pull. Forces start things moving, stop them, speed them up, slow them down and turn them.</p>
      <p>In the figure, two teams pull on a rope. While the pulls are equal, the rope stays still. When a fifth child joins one side, the rope moves that way.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: 'A tug of war',
  },
  {
    kicker: '1.1 · Grade 3', title: 'Pushes and pulls', sub: 'every force has a strength and a direction',
    body: `
      <p class="lede">Every force has a <b>strength</b> and a <b>direction</b>. We draw it as an arrow: the arrow points the way of the force, and a longer arrow means a stronger force.</p>
      <p>The ball rolls in a straight line. Nothing turns it until a push comes from the side. The push changes its <b>direction</b>, and it rolls off at about ${M.TURN}°.</p>
      <p>A push in the same direction the ball is moving would speed it up. A push against its motion would slow it down or stop it.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: 'A push turns a rolling ball',
  },
  {
    kicker: '1.2 · Grade 3', title: 'Balanced and unbalanced forces', sub: 'equal pulls cancel; unequal pulls move things',
    body: `
      <p class="lede">When forces on an object are equal and opposite, they are <b>balanced</b>. The object does not start moving.</p>
      <p>Here every child pulls just as hard. ${M.LEFT} pull left and ${M.RIGHT} pull right: balanced, and the flag stays over the middle line.</p>
      <p>Then a fifth child joins the right team. Now ${M.RIGHT2} pull right and only ${M.LEFT} pull left. The forces are <b>unbalanced</b>, so the rope moves to the right.</p>
      <p>A book on a table has balanced forces too: gravity pulls it down, and the table pushes it up just as hard.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: 'Four against four, then four against five',
  },
  {
    kicker: '1.3 · Grade 3', title: 'Motion in a pattern', sub: 'when motion repeats, you can predict it',
    body: `
      <p class="lede">Some motions repeat in a <b>pattern</b>. If you can see the pattern, you can predict what comes next.</p>
      <p>A swing on a chain about ${M.LEN} meter long goes out and back about once every ${M.PERIOD} seconds. It slows at each end, stops for a moment and comes back.</p>
      <p>So you can predict: ${M.PREDICT_N} swings take about ${M.PREDICT_T} seconds. Other patterns you can predict: a ball rolling down a ramp, a seesaw going up and down, a spinning top.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: 'A swing keeping its beat',
  },
  {
    kicker: '1.4 · Grade 3', title: 'Magnets and static electricity', sub: 'forces that act without touching',
    body: `
      <p class="lede">A <b>magnet</b> pulls on iron and steel without touching it. It does not pull on wood, plastic, paper, glass or aluminum.</p>
      <p>Every magnet has a <b>north pole</b> and a <b>south pole</b>. Opposite poles <b>attract</b> (pull together). The same poles <b>repel</b> (push apart). In the figure, the free magnet slides in, is turned around, and is pushed away.</p>
      <p>The force is stronger when the magnets are closer. A class tested one magnet through stacks of paper (made-up results):</p>
      ${rows(['gap', 'paper clips held'], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>Static electricity</b> also acts without touching. Rub a balloon on your hair, and the balloon pulls your hair toward it.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: 'Two bar magnets',
  },
  {
    kicker: '1.5 · Grade 3', title: 'Solving a problem with magnets', sub: 'criteria, constraints and tests',
    body: `
      <p class="lede">Engineers solve problems. First they list the <b>criteria</b> (what the design must do) and the <b>constraints</b> (the limits, like cost or materials).</p>
      <p>Problem: a cabinet door keeps swinging open. A class plans a magnet latch (made-up numbers).</p>
      <ul class="rules">
        <li>Criteria: strong enough to keep the door shut (holds at least ${M.NEED.min} paper clips), but easy for a child to open (holds no more than ${M.NEED.max}).</li>
        <li>Constraint: costs no more than $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', 'clips held', 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>They test each design the same way. Only design ${M.BEST} meets every criterion and the constraint.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: 'A magnet latch',
  },
];

export const PLATES = {
  floor1: { text: 'The ground, with a line marking the middle.', facts: () => [] },
  rope1: { text: 'The rope. Its red flag shows which way it moves.', facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m to the right`]] },
  left1: { text: `${M.LEFT} children pulling left, each just as hard.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: 'The right team. The red child joins halfway through.', facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: 'The two pulls as arrows. Equal arrows are balanced. A red arrow appears when one side is stronger.', facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: 'A flat floor. Nothing on it turns the ball.', facts: () => [] },
  ball2: { text: 'The ball keeps rolling straight until a force changes its motion.', facts: () => [['turned by the push', `${M.TURN}°`]] },
  path2: { text: 'Its path: a straight line, a turn where the push came, then a new straight line.', facts: () => [] },
  push2: { text: 'The push, from the side. Its direction sets which way the ball turns.', facts: () => [] },
  motion2: { text: 'The blue arrow shows which way the ball is moving.', facts: () => [] },
  frame3: { text: 'The swing set’s frame holds the top of the chain still.', facts: () => [] },
  bob3: { text: `A swing on a ${M.LEN} m chain. It keeps the same beat each time.`, facts: s => [['one swing', `about ${M.PERIOD} s`], ['swings so far', String(M.swingsDone(s.c))]] },
  ends3: { text: 'The two ends of the swing. It stops for a moment at each one.', facts: () => [['out from straight down', `${M.AMP}°`]] },
  table4: { text: 'A smooth table, so the magnet can slide.', facts: () => [] },
  magA4: { text: 'A bar magnet held still. Its north pole (red) faces right.', facts: () => [] },
  magB4: { text: 'A magnet free to slide. South facing north: it is pulled in. Turned around, north facing north: it is pushed away.', facts: s => [['poles facing', M.attracts(s.c) ? 'S and N' : 'N and N'], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: 'The magnetic force on the free magnet. It is stronger when the magnets are closer.', facts: () => M.CLIPS.map(([cm, n]) => [`${cm} cm gap`, `${n} clips`]) },
  cabinet5: { text: 'A cabinet whose door would not stay shut.', facts: () => [] },
  magnet5: { text: `The latch magnet, design ${M.BEST}: strong enough to hold the door, easy to open.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [['clips held', String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: 'The door. A steel plate on its edge is pulled to the magnet.', facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
