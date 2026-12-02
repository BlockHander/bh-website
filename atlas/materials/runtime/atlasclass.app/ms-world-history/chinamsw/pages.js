// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Ancient China', sub: 'from the Yellow River to the Han empire',
    body: `
      <p class="lede">Chinese civilization grew up along the Huang He, the Yellow River, more than 3,000 years ago, and it has lasted, changing but unbroken, to today.</p>
      <p>For most of its history China was ruled by <b>dynasties</b>, families that passed power from parent to child. This chapter follows the first four: the Shang, the Zhou, the Qin and the Han. Under them China gained its writing, its great teachers, its first emperor and an empire as large as Rome’s.</p>
      <p>The figure shows the land each dynasty held, in <span style="color:var(--red)">red</span>, as the years pass from about ${yr(D.shang.a)} to ${yr(D.han.b)}. Watch the Zhou break apart into warring states, and the Qin and Han join them into one empire.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: 'The dynasties of ancient China',
  },
  {
    kicker: '6.1', title: 'The land', sub: 'two rivers, and walls of mountains and desert',
    body: `
      <p class="lede">China’s first civilization grew up on the North China Plain, along the <b>Huang He</b>, about ${k(M.RIVERS.huang.km)} km long.</p>
      <ul class="rules">
        <li>The river carries yellow silt called <b>loess</b>, blown in from the deserts. Spread by floods, it made the soil rich for growing millet and wheat.</li>
        <li>Its floods also killed many people and washed away villages, so it was called “China’s Sorrow.” Building dikes and canals to control it took the work of many people, organized by rulers.</li>
        <li>To the south, the <b>Yangtze</b> (Chang Jiang), about ${k(M.RIVERS.yangtze.km)} km long and the longest river in Asia, watered rice fields.</li>
      </ul>
      <p>The Himalayas, the high Plateau of Tibet, the Taklamakan and Gobi deserts and the Pacific Ocean cut China off from other early civilizations. Isolated, the Chinese developed their own ways and came to think of their land as the <b>Middle Kingdom</b>, the center of the world.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: 'Two rivers, ringed by barriers',
  },
  {
    kicker: '6.2', title: 'The Shang and the Zhou', sub: 'oracle bones and the Mandate of Heaven',
    body: `
      <p class="lede">The <b>Shang</b> dynasty ruled the Huang He valley from about ${span(D.shang.a, D.shang.b)}. Its kings were also priests.</p>
      <ul class="rules">
        <li>To ask their ancestors about the future, Shang priests carved questions on turtle shells and the shoulder bones of oxen, heated them until they cracked, and read the cracks. These <b>oracle bones</b> hold the oldest known Chinese writing, and many of its characters are still used.</li>
        <li>Shang craftworkers cast beautiful vessels of <b>bronze</b> for ceremonies.</li>
      </ul>
      <p>In about ${yr(D.zhou.a)} the <b>Zhou</b> overthrew the Shang. To explain why, they taught that heaven gives a good ruler the right to rule, the <b>Mandate of Heaven</b>, and takes it away from a bad one. Floods, famines and revolts were signs it had been lost.</p>
      <p>This idea explains the <b>dynastic cycle</b> in the figure, repeated through Chinese history. The Zhou ruled longer than any other dynasty, until ${yr(D.zhou.end)}, but in its last centuries its lords fought each other in the <b>Warring States</b> period (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: 'The dynastic cycle',
  },
  {
    kicker: '6.3', title: 'Confucius and other thinkers', sub: 'how to bring back order',
    body: `
      <p class="lede">In the troubled late Zhou years, thinkers asked how to bring back peace. The most important was <b>Confucius</b> (${span(...M.CONFUCIUS)}), a teacher whose sayings his students later collected in the <i>Analects</i>.</p>
      <ul class="rules">
        <li><b>Confucianism</b>: society is in order when everyone does their duty in five relationships, shown in the figure. The one above should be kind and set a good example; the one below should be loyal and respectful. Children owe their parents <b>filial piety</b>, deep respect and obedience. Rulers should govern by good example, not by force.</li>
        <li><b>Daoism</b>, said to come from the teacher Laozi, who may be a legend: live simply and in harmony with nature and the <b>Dao</b>, “the way.” Do not fight what cannot be changed.</li>
        <li><b>Legalism</b>: people are selfish, so the state needs strict laws, harsh punishments and a strong ruler. The Qin ruled this way.</li>
      </ul>
      <p>Confucian ideas shaped Chinese government, family life and schools for more than 2,000 years.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: 'The five relationships',
  },
  {
    kicker: '6.4', title: 'The first emperor', sub: 'the Qin unify China',
    body: `
      <p class="lede">In ${yr(M.QIN.unify)} the ruler of the Qin state conquered the last of his rivals and united China. He took a new title, <b>Shi Huangdi</b>, “first emperor.” The name China probably comes from Qin.</p>
      <ul class="rules">
        <li>He ruled by Legalist ideas: strict laws, harsh punishments, and the burning of books he disliked.</li>
        <li>He made everything the same across the empire: one way of <b>writing</b> characters, one <b>coin</b> (round, with a square hole), and one set of <b>weights and measures</b>.</li>
        <li>Huge crews of forced laborers joined older walls into a long wall to keep out nomads from the north. Today’s brick Great Wall was built much later, but it follows the same idea.</li>
        <li>Near his tomb he was buried with an army of life-size clay soldiers, each with its own face: about ${k(M.QIN.army)}, by estimate. Farmers digging a well found it in ${M.QIN.found}.</li>
      </ul>
      <p>Many hated his harsh rule. Soon after he died in ${yr(M.QIN.emperor[1])}, revolts broke out, and the Qin fell in ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: 'Wall, army and coin',
  },
  {
    kicker: '6.5', title: 'The Han dynasty and the Silk Road', sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede">The <b>Han</b> kept the Qin’s united empire but ruled more gently, and lasted more than four centuries. Most Chinese people today still call themselves the Han.</p>
      <ul class="rules">
        <li>The emperor <b>Wudi</b> (ruled ${span(...M.HAN.wudi)}) made Confucianism the teaching of the government and set up an academy in ${yr(M.HAN.academy)} to train officials. Officials were chosen more and more for their learning, tested on Confucian books, and less for their family.</li>
        <li>Han inventions included <b>paper</b> (an official, Cai Lun, reported a way to make it in ${yr(M.HAN.paper)}), the wheelbarrow and a seismograph to detect earthquakes.</li>
        <li>A count of the people in ${yr(M.HAN.census)} recorded about ${M.HAN.people} million.</li>
      </ul>
      <p>From ${yr(M.HAN.zhang)}, the envoy <b>Zhang Qian</b> traveled to Central Asia. His reports opened trade routes later called the <b>Silk Road</b>. Silk went west; horses, glass, gold and new foods came east, and later Buddhism came along the same roads.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: 'The Han and the Silk Road',
  },
];

export const PLATES = {
  land: { text: 'East Asia. China’s heartland lies between the two great rivers, cut off by mountains, deserts and the sea.', facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: 'The land the ruling dynasty held. Outlines are simplified.', facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: 'The Huang He (Yellow River) and the Yangtze (Chang Jiang).', facts: () => Object.values(M.RIVERS).map(r => [r.name, `about ${k(r.km)} km`]) },
  cities: { text: 'Capitals of the early dynasties, and stops on the Silk Road.', facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: 'The Silk Road: a network of trade routes from the Han capital west across Central Asia.', facts: () => [['to the west', M.SILK.west.join(', ')], ['to the east', M.SILK.east.join(', ')]] },
  ring: { text: 'The dynastic cycle: dynasties rise, rule well, decline and fall, and a new one takes the Mandate of Heaven.', facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: 'The stage of the cycle shown now.', facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: 'The Mandate of Heaven: the belief that heaven lets a good ruler rule and takes that right from a bad one.', facts: () => [['first used by', 'the Zhou, to explain overthrowing the Shang']] },
  above: { text: 'In each relationship the one above should be kind and set a good example.', facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `over the ${b}`]) },
  below: { text: 'The one below should be loyal and respectful. Friends owe each other trust as equals.', facts: () => [] },
  upward: { text: 'What the one below owes the one above.', facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: 'What the one above owes the one below.', facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: 'The northern frontier, where farmland met the grasslands of nomadic herders.', facts: () => [] },
  wall: { text: 'The Qin joined older walls into one long wall, mostly of rammed earth, to keep out northern nomads.', facts: s => [['sections built', `${M.secsUp(s.c)} of ${M.WALL_N} (figure)`]] },
  army: { text: 'The terracotta army: life-size clay soldiers that guard the first emperor’s tomb.', facts: () => [['soldiers (estimate)', `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: 'Before the Qin, each state had its own money, shaped like spades, knives, shells or rings.', facts: () => [['kinds shown', M.COINS.join(', ')]] },
  coin: { text: 'The Qin’s coin: one round bronze coin with a square hole, used across the empire.', facts: () => [['from', yr(M.QIN.unify)]] },
};
