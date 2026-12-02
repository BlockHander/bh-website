// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Early humans and the farming revolution', sub: 'from the first people to the first towns',
    body: `
      <p class="lede">For almost all of the human story, there were no farms, no towns and no writing. People lived by hunting animals and gathering wild plants, moving with the seasons.</p>
      <p>Our species, <i>Homo sapiens</i>, appeared in Africa about ${k(M.SAPIENS)} years ago. Between about ${k(M.LEAVE[0])} and ${k(M.LEAVE[1])} years ago, small groups began to spread out of Africa. In time they reached every continent but Antarctica.</p>
      <p>Then, about ${k(-M.FARMS[0].y + 2000)} years ago, people in a few places began to farm. Farming changed everything that came after: it let people stay in one place, store food, build towns, and, in the end, build cities and civilizations.</p>
      <p>The figure shows the spread: <span style="color:var(--blue)">blue</span> is Africa, our species’ home, and <span style="color:var(--red)">red</span> marks the lands people reach as the years go by.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: 'Our species spreads out of Africa',
  },
  {
    kicker: '1.1', title: 'How we know about the past', sub: 'artifacts, layers and sources',
    body: `
      <p class="lede">The time before people kept written records is called <b>prehistory</b>. To learn about it, we study what people left behind.</p>
      <ul class="rules">
        <li><b>Archaeologists</b> dig up and study <b>artifacts</b>, things people made, such as tools, pottery and jewelry. <b>Fossils</b> are the preserved remains of living things, such as bones.</li>
        <li>Soil builds up in <b>layers</b>. Unless something has disturbed them, the deeper a layer is, the older it is. The figure digs down through ${M.LAYERS.length} layers, from today to about ${k(M.LAYERS.at(-1).ya)} years ago.</li>
        <li><b>Carbon-14</b> in once-living things, such as wood, bone or seeds, slowly breaks down. Half of it is gone after about ${k(M.C14)} years, so the amount left tells how old the thing is.</li>
      </ul>
      <p>Once people wrote, historians could also read <b>primary sources</b>: records made at the time by people who were there, such as letters, laws and carvings. A <b>secondary source</b>, like this book, is written later by someone studying the past.</p>
      <p>Dates count from the start of the <b>Common Era</b>. Years before it are <b>BCE</b> (“before the Common Era”) and count down toward it: ${bce(-3000)} came before ${bce(-2000)}. Years after it are <b>CE</b>.</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: 'The deeper, the older',
  },
  {
    kicker: '1.2', title: 'The Old Stone Age', sub: 'hunter-gatherers',
    body: `
      <p class="lede">The <b>Paleolithic Era</b>, or Old Stone Age, lasted until about ${k(M.ICE_END)} years ago, when the last ice age ended. In it, people were <b>hunter-gatherers</b>.</p>
      <ul class="rules">
        <li>They lived in small bands of a few dozen people and moved to follow herds and find ripe plants.</li>
        <li>They made tools of stone, bone and wood: spear points, scrapers and needles for sewing clothes from hides.</li>
        <li>They used <b>fire</b> to cook, to keep warm and to keep animals away.</li>
        <li>They had <b>language</b>, which let them plan hunts and pass on what they knew.</li>
        <li>They made art. The paintings of horses, deer and bulls in the Lascaux cave in France are about ${k(M.LASCAUX)} years old.</li>
      </ul>
      <p>Men and women often did different work, but every member of a band had to help find food. There was no way to store much of it, so there were few rich or poor.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: 'Africa, our species’ home',
  },
  {
    kicker: '1.3', title: 'Peopling the world', sub: 'out of Africa',
    body: `
      <p class="lede">Groups of hunter-gatherers spread from Africa across the world over tens of thousands of years. No one set out to cross a continent: each generation moved a little farther, following animals and coasts.</p>
      <table class="data">
        <tr><th>region</th><th>people there by about</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} years ago</td></tr>`).join('')}
      </table>
      <p>In the ice age, so much water was locked in ice that the seas were lower than today. A wide land bridge, <b>Beringia</b>, joined Siberia to Alaska, and people crossed it into the Americas. Many scientists date one of the oldest sites there, Monte Verde in Chile, to about ${k(M.ARRIVE.at(-1)[1] - 500)} years ago, though some now argue it is much younger.</p>
      <p>The figure’s dates are rounded, and scientists still argue about some of them as new sites are found.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: 'Every continent but Antarctica',
  },
  {
    kicker: '1.4', title: 'The farming revolution', sub: 'the Neolithic Era',
    body: `
      <p class="lede">As the ice age ended, people in a few places began to plant seeds and raise animals instead of only gathering and hunting. This change is called the <b>Neolithic Revolution</b> (Neolithic means “New Stone Age”).</p>
      <p>Over many generations, farmers chose the seeds of the best plants and bred the tamest animals. Plants and animals changed to depend on people: they were <b>domesticated</b>. Dogs had been tamed even earlier, while people still hunted.</p>
      <table class="data">
        <tr><th>where</th><th>began by about</th><th>what was grown and raised</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>Farming began first in the <b>Fertile Crescent</b> of Southwest Asia and was invented again, separately, in the other places. From each, it spread to neighbors.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: 'Farming begins, again and again',
  },
  {
    kicker: '1.5', title: 'Villages and surplus', sub: 'staying in one place',
    body: `
      <p class="lede">Farmers had to stay near their fields, so they built lasting homes and settled in <b>villages</b>.</p>
      <p>Farming could grow more food than a family needed. Extra food is a <b>surplus</b>. In the figure, the village harvests ${M.VILLAGE.harvest} baskets of grain a year and eats ${M.VILLAGE.eat}, so ${M.SURPLUS} are stored each year (made-up numbers).</p>
      <ul class="rules">
        <li>A surplus fed people who did not farm, so some could become <b>specialists</b>: potters, toolmakers, weavers, priests.</li>
        <li>Villages traded their surplus for things they lacked. Çatalhöyük, in what is now Turkey, traded the sharp volcanic glass called obsidian.</li>
        <li>With more food, populations grew. With property to protect, people built walls: Jericho had a stone wall and tower by about ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, settled around ${bce(M.CATAL)}, was home to several thousand people. Its mud-brick houses were packed so tightly that people walked across the roofs and climbed in by ladders, as in the figure.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: 'A farming village and its surplus',
  },
  {
    kicker: '1.6', title: 'What makes a civilization', sub: 'from village to city',
    body: `
      <p class="lede">Over thousands of years, some farming villages grew into cities. A <b>civilization</b> is a complex society built around cities.</p>
      <p>Most historians look for these features: ${list(M.FEATURES)}.</p>
      <p>Each one grows from the surplus. Leaders were needed to organize big projects, like walls and canals, and to settle quarrels. Priests led worship at temples. People with different jobs and different amounts of wealth formed <b>social classes</b>. Keeping track of grain, taxes and trade led to <b>writing</b>, probably first in Sumer about ${bce(M.WRITING)}.</p>
      <p>Writing marks the end of prehistory. The first civilizations grew up in fertile river valleys: the Tigris and Euphrates, the Nile, the Indus and the Yellow River. They are the next four chapters.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: 'A village becomes a town',
  },
];

export const PLATES = {
  land: { text: 'The world with today’s coastlines. In the ice age, seas were lower and some land bridges were dry.', facts: () => [] },
  home: { text: 'Africa: where our species first appeared. The oldest fossils of Homo sapiens, from Jebel Irhoud in Morocco, are about 300,000 years old.', facts: () => [['oldest fossils', `about ${k(M.SAPIENS)} years ago`]] },
  people: { text: 'The lands people have reached by this time.', facts: s => [['years ago (rounded)', M.ya500(M.yaOf(s.c))], ['latest region reached', M.regionNow(s.c)]] },
  paths: { text: 'The routes of the spread, drawn simply: along coasts, rivers and land bridges.', facts: s => [['years ago (rounded)', M.ya500(M.yaOf(s.c))]] },
  layers: { text: 'Layers of soil build up over time. Undisturbed, the deeper one is the older one.', facts: () => M.LAYERS.map(L => [L.name, L.ya ? `about ${k(L.ya)} years ago` : 'today']) },
  finds: { text: 'Artifacts: things people made and left behind. Each is dated by the layer it lies in, and by carbon-14 if it was once alive.', facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: 'The find being uncovered now.', facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `about ${k(L.ya)} years` : 'today']]; } },
  archaeologist: { text: 'An archaeologist records exactly where each artifact lies before lifting it out: its place is the evidence.', facts: () => [] },
  farmland: { text: 'The world, showing where farming began on its own.', facts: () => [] },
  centers: { text: 'The places where farming was invented on its own, and the land it spread to.', facts: s => [['year', M.bce(M.farmYear(s.c))], ['places farming so far', `${M.farmsBy(s.c).length}`]] },
  fields: { text: 'Fields of grain, planted, grown and harvested every year.', facts: s => [['now', M.season(s.c)]] },
  houses: { text: 'Mud-brick houses packed wall to wall, entered by ladders through the roof, as at Çatalhöyük.', facts: () => [] },
  surplus: { text: 'The surplus: food beyond what the village eats, stored or traded.', facts: s => [['harvest a year', `${M.VILLAGE.harvest} baskets`], ['eaten a year', `${M.VILLAGE.eat} baskets`], ['stored now', `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: 'Farmers: most people in a farming village worked in the fields.', facts: () => [] },
  specialists: { text: 'Specialists: people the surplus could feed, free to make pots, tools and cloth, or to lead worship.', facts: () => [['jobs here', M.JOBS.join(', ')]] },
  town: { text: 'As a village grows into a city, it needs walls, temples, and leaders to organize the work.', facts: () => [] },
};
