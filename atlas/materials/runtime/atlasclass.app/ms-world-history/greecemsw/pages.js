// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Ancient Greece', sub: 'city-states, democracy and big ideas',
    body: `
      <p class="lede">Ancient Greece was never one country. It was hundreds of small, independent city-states that shared a language, gods, stories and the Olympic Games, and often fought each other.</p>
      <p>Between about 800 and 300 BCE, these small cities produced ideas the world still uses: <b>democracy</b>, history writing, theater, philosophy and new kinds of science, art and building.</p>
      <p>The figure shows the Greek world in <span style="color:var(--red)">red</span>: the Greek mainland, the islands of the Aegean Sea and the coast of Asia Minor (today’s Turkey), with ships carrying settlers to new colonies.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: 'The Greek world',
  },
  {
    kicker: '7.1', title: 'Mountains, sea and the polis', sub: 'why Greece was many cities, not one',
    body: `
      <p class="lede">Greece is a land of rocky mountains, short rivers, little flat farmland and hundreds of islands. Mountains and sea cut communities off from each other, so each grew into its own <b>polis</b>, or city-state.</p>
      <ul class="rules">
        <li>A polis was a city and the farmland around it, with its own government, laws and army. At its center was a high, fortified hill, the <b>acropolis</b>, and a market and meeting place, the <b>agora</b>.</li>
        <li>Since good farmland was scarce, Greeks turned to the sea to fish and trade olive oil, wine and pottery.</li>
        <li>When a polis grew too crowded, it sent settlers to found <b>colonies</b> around the Mediterranean and Black Sea, such as Syracuse (about ${yr(M.COLONIES[0].y)}) and Byzantium (about ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Earlier peoples had lived here too: the <b>Minoans</b> on the island of Crete (about ${span(...M.EARLY.minoan)}) and the warlike <b>Mycenaeans</b> on the mainland (about ${span(...M.EARLY.mycenae)}). Later Greeks told stories of their age, like the Trojan War in Homer’s <i>Iliad</i>. The first Olympic Games, by tradition, were held in ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: 'City-states and colonies',
  },
  {
    kicker: '7.2', title: 'Athens', sub: 'the first democracy',
    body: `
      <p class="lede">Early Greek cities were ruled by kings, then by a few rich families. In ${yr(M.ATHENS.cleisthenes)}, a leader of Athens named <b>Cleisthenes</b> gave power to the citizens. This was the start of <b>democracy</b>, “rule by the people.”</p>
      <ul class="rules">
        <li>It was a <b>direct democracy</b>: citizens voted on laws themselves in the <b>Assembly</b>, which met about ${M.ATHENS.meetings} times a year on a hill called the Pnyx. Any citizen could speak.</li>
        <li>A <b>Council of ${M.ATHENS.council}</b>, chosen each year by lot from the ${M.ATHENS.tribes} tribes, prepared the Assembly’s business. Juries of hundreds of citizens decided trials.</li>
        <li>Once a year, the Assembly could <b>ostracize</b> a dangerous leader, sending him away for ten years, if at least ${k(M.ATHENS.quorum)} votes were cast.</li>
      </ul>
      <p>But only free adult men whose parents were Athenian (after ${yr(M.ATHENS.citizenLaw)}, both parents) were citizens. Women, enslaved people and foreigners living in Athens, together most of its people, could not vote. In the figure, the <span style="color:var(--red)">red</span> citizens vote; the people behind them cannot.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: 'The Assembly votes',
  },
  {
    kicker: '7.3', title: 'Sparta', sub: 'a city built for war',
    body: `
      <p class="lede">Sparta, in the south of Greece, made itself the strongest army in Greece, and built its whole way of life around it.</p>
      <ul class="rules">
        <li>Sparta was ruled by <b>${M.SPARTA.kings} kings</b>, who led the army, a <b>council of ${M.SPARTA.elders} elders</b> over age ${M.SPARTA.elderAge}, and <b>${M.SPARTA.ephors} ephors</b> elected each year to run daily affairs. An assembly of Spartan men approved or rejected the council’s plans.</li>
        <li>At age ${M.SPARTA.school}, boys left home to train as soldiers. They lived hard lives, with little food, to make them tough and obedient. Men served in the army for most of their lives.</li>
        <li>Spartan women were expected to be fit and strong. They could own land and had more freedom than women in Athens.</li>
        <li>The work was done by <b>helots</b>, enslaved people who farmed Sparta’s land. They far outnumbered the Spartans, who feared they would revolt.</li>
      </ul>
      <p>Athens valued trade, art and debate; Sparta valued discipline, obedience and war.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: 'Kings, elders, soldiers and helots',
  },
  {
    kicker: '7.4', title: 'Wars with Persia, and with each other', sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede">The <b>Persian Empire</b>, the largest empire of its day, ruled the Greek cities of Asia Minor. When they rebelled with help from Athens, Persia invaded Greece.</p>
      <ul class="rules">
        <li><b>Marathon</b>, ${yr(B.marathon.y)}: King Darius’s army landed near Athens, and the outnumbered Athenians defeated it. Legend says a runner carried the news to Athens.</li>
        <li><b>Thermopylae</b>, ${yr(B.thermopylae.y)}: Darius’s son Xerxes invaded with a huge army. In a narrow pass, about 300 Spartans and their allies held it back for days before they were killed.</li>
        <li><b>Salamis</b>, ${yr(B.salamis.y)}: the Athenian navy trapped and sank much of the Persian fleet. A year later, at Plataea, the Greeks won on land, and Persia gave up.</li>
      </ul>
      <p>Afterward Athens led an alliance of cities, the <b>Delian League</b> (${yr(M.WAR.league)}), and grew rich and powerful from it. Sparta and its allies feared Athens, and in ${yr(M.WAR.pelop[0])} the <b>Peloponnesian War</b> began. It lasted until ${yr(M.WAR.pelop[1])}, when Sparta won. The long war left the Greek cities weak.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: 'The Persian Wars',
  },
  {
    kicker: '7.5', title: 'The golden age', sub: 'Pericles, the Parthenon and the philosophers',
    body: `
      <p class="lede">In the years after the Persian Wars, under the leader <b>Pericles</b> (who led Athens from about ${span(...M.PARTH.pericles)}), Athens had a golden age.</p>
      <ul class="rules">
        <li>Athens rebuilt its temples. The <b>Parthenon</b>, a temple to Athena, was built ${span(...M.PARTH.built)}, with ${M.PARTH.cols} columns across each end and ${M.PARTH.side} down each side, as in the figure.</li>
        <li>Writers invented <b>tragedy</b> and <b>comedy</b> for the theater. Herodotus wrote one of the first histories, of the Persian Wars, and Hippocrates taught that diseases have natural causes, not curses.</li>
      </ul>
      <p>Greek <b>philosophers</b>, “lovers of wisdom,” used reason to ask how people should live:</p>
      <table class="data">
        <tr><th>who</th><th>lived</th><th>known for</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Socrates was put on trial and sentenced to death in ${yr(-399)}. His student Plato wrote down his ideas, and Plato’s student Aristotle taught a young prince of Macedonia: Alexander.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: 'The Parthenon rises',
  },
  {
    kicker: '7.6', title: 'Alexander the Great', sub: 'Greek culture spreads east',
    body: `
      <p class="lede">North of Greece lay the kingdom of <b>Macedonia</b>. Its king, Philip II, conquered the weakened Greek cities at the battle of Chaeronea in ${yr(M.ALEX.chaeronea)}.</p>
      <p>His son <b>Alexander</b> became king at 20 and ruled ${span(...M.ALEX.reign)}. In ${yr(M.MARCH[0][3])} he invaded the Persian Empire. In about ten years of war he conquered it all, from Egypt to the edge of India, and never lost a battle. His tired soldiers refused to go farther, and he died at Babylon in ${yr(M.ALEX.reign[1])}, at age ${M.ALEX.age}.</p>
      <p>His generals split the empire into kingdoms, but Greek culture spread across them. This blend of Greek, Persian, Egyptian and Indian ways is called <b>Hellenistic</b> culture. Its greatest city was <b>Alexandria</b> in Egypt, with a huge library, where Euclid wrote his geometry.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: 'Alexander’s march',
  },
];

export const PLATES = {
  sealand: { text: 'The eastern Mediterranean: mountains, islands and sea.', facts: () => [] },
  greeks: { text: 'Greek lands: the mainland, the Aegean islands and the coast of Asia Minor.', facts: () => [['city-states', 'hundreds, each independent']] },
  persia: { text: 'The Persian Empire, which ruled from Asia Minor and Egypt to India.', facts: () => [['kings who invaded Greece', 'Darius I, Xerxes']] },
  poleis: { text: 'Some of the leading city-states.', facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: 'Greek colonies: new cities founded by settlers from older ones.', facts: () => M.COLONIES.map(c => [c.name, `from ${c.from}, about ${yr(c.y)}`]) },
  armies: { text: 'The Persian invasions: Darius by sea in 490 BCE, Xerxes by land and sea in 480 BCE.', facts: () => [] },
  battles: { text: 'The great battles of the Persian Wars.', facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: 'Citizens: free adult men with Athenian parents. Only they voted in the Assembly.', facts: () => [['Assembly meetings', `about ${M.ATHENS.meetings} a year`]] },
  speaker: { text: 'Any citizen could speak to the Assembly from the platform.', facts: () => [] },
  hands: { text: 'The Assembly voted by a show of hands; the majority decided.', facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: 'Women, enslaved people and foreigners: most of the people in Athens, and none of them could vote.', facts: () => [] },
  kings: { text: 'Sparta had two kings at once, from two royal families. They led the army.', facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: 'The council of elders proposed laws and judged serious crimes.', facts: () => [['members', `${M.SPARTA.elders} men over ${M.SPARTA.elderAge}, plus the kings`]] },
  ephors: { text: 'The ephors, elected each year, ran daily affairs and could even put a king on trial.', facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: 'Spartan hoplites, foot soldiers who fought in a tight block called a phalanx.', facts: () => [['training began at age', `${M.SPARTA.school}`]] },
  helots: { text: 'Helots: enslaved farmers who grew Sparta’s food and far outnumbered the Spartans.', facts: () => [] },
  parthenon: { text: 'The Parthenon, temple of Athena, on the Acropolis of Athens.', facts: s => [['built', span(...M.PARTH.built)], ['columns up (figure)', `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: 'A column going up, built of stacked drums of marble.', facts: s => [['columns up', `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: 'The frieze, pediments and roof, carved with gods and heroes under the sculptor Phidias.', facts: () => [] },
  teachers: { text: 'A chain of teachers: each taught the next.', facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: 'The lands from Greece to India.', facts: () => [] },
  persempire: { text: 'The Persian Empire before Alexander conquered it.', facts: () => [] },
  empire: { text: 'Alexander’s empire, growing as he marched.', facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: 'Alexander’s march, from Macedonia to India and back to Babylon.', facts: () => [['reign', span(...M.ALEX.reign)], ['died at age', `${M.ALEX.age}`]] },
  alexcities: { text: 'Cities on the march. Alexander founded many cities named Alexandria.', facts: () => [] },
};
