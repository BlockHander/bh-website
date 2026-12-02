// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Life cycles and traits', sub: 'how living things grow, inherit and survive',
    body: `
      <p class="lede">Every living thing is born, grows, makes young of its own and dies. That loop is its <b>life cycle</b>.</p>
      <p>Living things also get <b>traits</b> from their parents, and some traits help them survive where they live. This chapter starts with a butterfly going round its life cycle.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: 'A butterfly’s life cycle',
  },
  {
    kicker: '2.1 · Grade 3', title: 'Life cycles', sub: 'born, grow, reproduce, die',
    body: `
      <p class="lede">A butterfly’s life has ${M.BUTTERFLY.length} stages: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Egg:</b> an adult lays it on a leaf.</li>
        <li><b>Caterpillar</b> (larva): it hatches, eats leaves and grows fast.</li>
        <li><b>Chrysalis</b> (pupa): inside, its body changes into a butterfly.</li>
        <li><b>Adult:</b> the butterfly flies, mates and lays eggs. The cycle starts again.</li>
      </ul>
      <p>Other living things have different stages, but every life cycle has birth, growth, reproduction and death.</p>
      ${rows(['frog', 'bean plant'], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: 'Four stages, round and round',
  },
  {
    kicker: '2.2 · Grade 3', title: 'Traits from parents', sub: 'alike, but not the same',
    body: `
      <p class="lede">A <b>trait</b> is something about a living thing, like fur color, eye color or the shape of a leaf.</p>
      <p>Many traits are <b>inherited</b>: they are passed from parents to their young. In the figure, a grey mother cat and a white father cat have ${M.KITTENS} kittens. Some kittens are grey like their mother, and some are white like their father.</p>
      <p>Young look like their parents, but not exactly. Brothers and sisters differ from each other too. These differences are called <b>variation</b>.</p>
      <p>Some things are learned, not inherited. A cat learns where its food bowl is; a person learns to ride a bike.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: 'A cat family',
  },
  {
    kicker: '2.3 · Grade 3', title: 'Traits and the environment', sub: 'where you live changes you too',
    body: `
      <p class="lede">The <b>environment</b> can change a living thing’s traits.</p>
      <p>Two bean seeds come from the same packet. Both sit in the same sunny window, in the same soil. One is watered every day; the other hardly at all. After ${M.WEEKS} weeks (made-up results):</p>
      ${rows(['plant', 'height'], [['watered every day', `${M.WET_CM} cm`], ['hardly watered', `${M.DRY_CM} cm`]])}
      <p>The watered plant is ${M.GAP_CM} cm taller. Only the water was different, so the water made the difference.</p>
      <p>Animals change too. A dog that eats too much and does not run grows heavy. A plant with too little light grows thin and pale.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: 'Two bean plants, one watered',
  },
  {
    kicker: '2.4 · Grade 3', title: 'Living in groups', sub: 'safer and stronger together',
    body: `
      <p class="lede">Some animals live in <b>groups</b>. Being in a group helps them survive.</p>
      <ul class="rules">
        <li><b>Staying safe:</b> a school of fish swims together. A hunter has trouble picking out just one fish, and many eyes watch for danger.</li>
        <li><b>Finding food:</b> wolves hunt in a pack, so they can catch animals bigger than one wolf could.</li>
        <li><b>Sharing work:</b> in an ant colony or a beehive, each insect has a job.</li>
        <li><b>Staying warm:</b> penguins huddle close together in the cold.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: 'A school of fish and a hunter',
  },
  {
    kicker: '2.5 · Grade 3', title: 'Differences that help survival', sub: 'variation can be an advantage',
    body: `
      <p class="lede">Living things of one kind are not all the same. Sometimes a difference helps one survive.</p>
      <p>Moths rest on a tree with dark bark. Birds eat moths they can see. At the start of a summer there are ${M.MOTHS.dark} dark moths and ${M.MOTHS.light} light ones (made-up numbers). By the end:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>Dark moths blend in with the bark. This is <b>camouflage</b>, so more of them survive and lay eggs.</p>
      <p>Other helpful differences: a plant with longer thorns is eaten less; a rabbit that runs faster escapes more often.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: 'Moths on dark bark',
  },
  {
    kicker: '2.6 · Grade 3', title: 'Fossils and changing habitats', sub: 'clues to the past, and what happens when a place changes',
    body: `
      <p class="lede">A <b>fossil</b> is what is left of a living thing from long ago, kept in rock.</p>
      <p>Fossils tell us what places were like. Sea shells in the rock of a dry hill show that a sea once covered it. Fossil trees found in Antarctica show that it was once warm enough for forests.</p>
      <p>In any habitat, some living things survive well, some less well, and some cannot survive at all. In a hot, dry desert:</p>
      ${rows(['living thing', 'in the desert'], M.DESERT.map(([a, b]) => [a, b]))}
      <p>When a habitat changes, like a pond drying up, some living things move away, some die, and new kinds move in.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: 'Sea shells in a dry hill',
  },
];

export const PLATES = {
  ring1: { text: 'The life cycle: four stages, and then it starts over.', facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: 'An egg, laid on a leaf the young caterpillar can eat.', facts: () => [['stage', '1 of 4']] },
  larva1: { text: 'The caterpillar, or larva: it eats and grows.', facts: () => [['stage', '2 of 4']] },
  pupa1: { text: 'The chrysalis, or pupa: inside, the body is rebuilt into a butterfly.', facts: () => [['stage', '3 of 4']] },
  adult1: { text: 'The adult butterfly: it mates and lays eggs.', facts: () => [['stage', '4 of 4']] },
  now1: { text: 'The red marker goes round the cycle, one stage at a time.', facts: s => [['stage now', M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: 'The floor where the cat family sits.', facts: () => [] },
  parents2: { text: 'The parents: a grey mother and a white father.', facts: () => [] },
  kittens2: { text: `${M.KITTENS} kittens. Each is like one parent in fur color, and each is a little different in size.`, facts: s => [['kittens so far', String(M.kitShown(s.c))]] },
  lines2: { text: 'Red lines show which parent each kitten got its fur color from.', facts: () => [['grey kittens', String(M.KIT_FUR.filter(p => p === 'dark').length)], ['white kittens', String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: 'A sunny windowsill: both plants get the same light.', facts: () => [] },
  wet3: { text: 'The plant watered every day (made-up results).', facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: 'The plant hardly watered (made-up results).', facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: 'Water: the one thing that was different.', facts: () => [] },
  sea4: { text: 'Open water, with nowhere to hide.', facts: () => [] },
  school4: { text: 'A school of fish swimming as one. A hunter cannot pick out a single fish.', facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: 'A big fish hunting. It comes close, then gives up.', facts: () => [] },
  tree5: { text: 'A tree with dark bark, where the moths rest.', facts: () => [] },
  dark5: { text: 'Dark moths: hard for birds to see on dark bark.', facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: 'Light moths: easy for birds to spot.', facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: 'How many moths are left as the summer goes (made-up numbers).', facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: 'Layers of rock. The lowest layers are the oldest.', facts: () => [] },
  shells6: { text: 'Fossil sea shells. They show that this place was once under the sea.', facts: () => [] },
  sea6: { text: 'The sea that covered this place long ago.', facts: () => [] },
  land6: { text: 'Today the place is dry land, with grass on top.', facts: () => [] },
};
