// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: 'Chapter 13', title: 'The Scientific Revolution and the Enlightenment', sub: 'new ways to know, new ideas of government',
    body: `
      <p class="lede">For centuries, Europeans had answered big questions by turning to ancient writers and the Church. Between about ${M.COPERNICUS} and ${M.DOCS.at(-1).y}, more and more people began to answer them a new way: by observing, testing and reasoning for themselves.</p>
      <p>First came the <b>Scientific Revolution</b>, which changed how people saw the universe. Then came the <b>Enlightenment</b>, when thinkers used reason to ask how people should be governed. Their ideas helped shape the Declaration of Independence and the US Constitution.</p>
      <p>The figure shows, in ${red('red')}, cities where some of the great books of this time were written, as the years pass.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: 'Where the new ideas began',
  },
  {
    kicker: '13.1', title: 'The Sun at the center', sub: 'Copernicus, Kepler and Galileo',
    body: `
      <p class="lede">Since ancient Greek times, most Europeans believed the Earth stood still at the center of the universe, with the Sun, Moon, planets and stars circling it. The Church taught this view too.</p>
      <ul class="rules">
        <li>In ${M.COPERNICUS}, the Polish astronomer <b>Nicolaus Copernicus</b> published a book arguing that the ${red('Sun')} is at the center, and the ${blue('Earth')} is a planet that goes around it.</li>
        <li>In ${M.KEPLER}, <b>Johannes Kepler</b> showed with careful measurements that the planets move in ellipses (stretched circles), not perfect circles.</li>
        <li>From ${M.GALILEO.scope}, <b>Galileo Galilei</b> turned a telescope on the sky. He saw mountains on the Moon and, in ${M.GALILEO.moons}, moons circling Jupiter: proof that not everything goes around the Earth.</li>
      </ul>
      <p>Galileo’s support for Copernicus got him in trouble. In ${M.GALILEO.trial} a Church court forced him to take back his views, and he spent the rest of his life under house arrest.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: 'From the Earth at the center to the Sun',
  },
  {
    kicker: '13.2', title: 'Isaac Newton', sub: 'one set of laws for the heavens and the Earth',
    body: `
      <p class="lede">In ${M.NEWTON.principia}, the English scientist <b>Isaac Newton</b> published the <i>Principia</i>, one of the most important science books ever written.</p>
      ${rows(['Newton’s idea', 'what it says'], M.LAWS)}
      <p>One law of gravity explained falling apples and the planets alike. Newton imagined a cannon on a very tall mountain, shown in the figure. A slow shot falls back to the ground. A faster one lands farther away. Fire it fast enough, and it falls all the way around the Earth without ever landing: an <b>orbit</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: 'Newton’s cannon',
  },
  {
    kicker: '13.3', title: 'The scientific method', sub: 'Bacon and Descartes',
    body: `
      <p class="lede">The new scientists needed a reliable way to find out what is true. Two thinkers helped shape it.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, an English writer, argued in ${M.BACON} that people should learn about nature by observing and doing experiments, not just by trusting old books.</li>
        <li><b>René Descartes</b>, a French thinker, wrote in ${M.DESCARTES} that we should doubt everything until reason proves it. The one thing he could not doubt was that he was thinking: “I think, therefore I am.”</li>
      </ul>
      <p>Together their ideas grew into the <b>scientific method</b>, the cycle in the figure: ask a question, form a hypothesis, test it, observe and measure, and draw a conclusion others can check. New instruments helped, such as the microscope, the telescope and the barometer (${M.TORRICELLI}).</p>
      <p>Many of these scientists were religious. They believed they were discovering the laws by which God ran the world.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: 'The scientific method',
  },
  {
    kicker: '13.4', title: 'The Enlightenment', sub: 'reason applied to government and society',
    body: `
      <p class="lede">If reason could explain nature, thinkers asked, could it also show how people should live and be governed? This movement is called the <b>Enlightenment</b>.</p>
      ${rows(['thinker', 'big idea'], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>The key idea was <b>natural rights</b>, which every person is born with and no government may take away: in Locke’s words, “lives, liberties and estates.” Rousseau began his book: “Man is born free, and everywhere he is in chains.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: 'Where the thinkers wrote',
  },
  {
    kicker: '13.5', title: 'Separation of powers', sub: 'Montesquieu’s three branches',
    body: `
      <p class="lede">In ${L[1].y}, the French writer <b>Montesquieu</b> argued that liberty is safe only when the powers of government are separated, so no one person or group holds them all.</p>
      ${rows(['branch', 'its job', 'in the United States'], M.BRANCHES)}
      <p>Each branch can limit, or <b>check</b>, the others, so the three stay in <b>balance</b>. The figure shows the checks one at a time.</p>
      <p>The writers of the US Constitution studied Montesquieu closely. James Madison wrote in ${M.FED47}: “The oracle who is always consulted and cited on this subject is the celebrated Montesquieu.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: 'Checks and balances',
  },
  {
    kicker: '13.6', title: 'Ideas that built governments', sub: 'from the Enlightenment to the Constitution',
    body: `
      <p class="lede">The Enlightenment’s ideas did not stay in books. They were written into the laws of new governments.</p>
      <ul class="rules">
        <li>The <b>Declaration of Independence</b> (${M.DOCS[1].y}) echoes Locke: “all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.” Governments, it says, get their power from “the consent of the governed.”</li>
        <li>The <b>US Constitution</b> (${M.DOCS[2].y}) follows Montesquieu, splitting power among three branches. The <b>Bill of Rights</b> (${M.DOCS[4].y}) protects freedoms Voltaire defended, such as speech and religion.</li>
        <li>In ${M.DOCS[3].y}, the French Revolution’s <b>Declaration of the Rights of Man</b> declared that all men are born free and equal in rights.</li>
      </ul>
      <p>These promises were not kept for everyone at first: enslaved people and women were left out. But the ideas of natural rights and equality gave them words to demand those rights later.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: 'From books to founding documents',
  },
];

export const PLATES = {
  land: { text: 'Europe, where the Scientific Revolution and the Enlightenment began.', facts: () => [] },
  places: { text: 'Cities where some of the great books of the age were written.', facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: 'Orbits around the center. Sizes, distances and speeds are not to scale.', facts: () => [['Kepler', `${M.KEPLER}: ellipses, not circles`]] },
  center: { text: 'What sits at the center: the Earth in the old view, the Sun in Copernicus’s.', facts: s => [['now', M.helio(s.c) > 0.5 ? 'the Sun at the center' : 'the Earth at the center'], ['Copernicus', `${M.COPERNICUS}`]] },
  earth: { text: 'The Earth: a planet that turns each day and goes round the Sun each year.', facts: () => [] },
  planets: { text: 'The planets nearest the Sun.', facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: 'The Earth, pulling everything toward its center.', facts: () => [] },
  mountain: { text: 'Newton’s imagined mountain, so tall its top is above the air.', facts: () => [] },
  paths: { text: 'The paths of earlier shots: each faster one falls farther round the Earth.', facts: () => [] },
  ball: { text: 'The shot in flight: it falls toward the Earth the whole time, but moves sideways so fast that the ground curves away beneath it.', facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% of orbit speed`]] },
  cycle: { text: 'The scientific method: a cycle of questions and tests.', facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: 'The step the cycle is at.', facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: 'Reason and evidence: Bacon stressed experiments, Descartes reasoning.', facts: () => [['Bacon', `${M.BACON}`], ['Descartes', `${M.DESCARTES}`]] },
  branches: { text: 'Three branches of government, each with its own job.', facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: 'A check: one branch limiting another.', facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: 'The years from Copernicus to the Bill of Rights.', facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: 'Great books of science and ideas.', facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: 'Founding documents that put Enlightenment ideas into law.', facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: 'The year the timeline has reached.', facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
