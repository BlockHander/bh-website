// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Systems and sustainability', sub: 'perspectives, systems and the limits of one planet',
    body: `
      <p class="lede">Environmental science studies how people and nature act on each other. This chapter sets out the three ideas the rest of the course is built on: perspectives, systems and sustainability.</p>
      <p><b>Perspectives</b> (1.1): people judge the same forest, river or policy differently, because they hold different environmental value systems.</p>
      <p><b>Systems</b> (1.2): a lake, a farm or the whole Earth can be studied as storages joined by flows, held steady or pushed away by feedback, and sometimes tipped into a new state.</p>
      <p><b>Sustainability</b> (1.3): using natural capital no faster than it renews, across environmental, social and economic needs, and measured with footprints, planetary boundaries and the doughnut in the figure: a ring between what people need and what the planet can bear.</p>
      <p>This chapter is written for IB Environmental Systems and Societies (topic 1, foundation).</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: 'The doughnut',
  },
  {
    kicker: '1.1 · IB ESS', title: 'Perspectives', sub: 'environmental value systems',
    body: `
      <p class="lede">A <b>perspective</b> is how a person sees an issue. Underneath it is a <b>worldview</b>, and in environmental questions an <b>environmental value system</b> (EVS): the set of beliefs and values that shapes how a person or society treats the environment.</p>
      <p>An EVS behaves like a system itself. Its <b>inputs</b> are education, culture, religion, the media, family, economic and political circumstances and personal experience; its <b>outputs</b> are decisions, actions and opinions. EVSs can change over a lifetime, and whole societies shift (as many did after the oil spills, smog and pesticide scares of the 1960s and 1970s).</p>
      <p><b>The spectrum</b> in the figure runs from <b>ecocentric</b> to <b>technocentric</b>:</p>
      <ul>
        <li><b>Ecocentric:</b> nature first; it has value of its own. ${M.EVS[0].name} hold that ${M.EVS[0].view}. ${M.EVS[1].name} favor ${M.EVS[1].view}.</li>
        <li><b>Anthropocentric:</b> people at the center, but needing nature: ${M.EVS[2].name.toLowerCase()} believe ${M.EVS[2].view}.</li>
        <li><b>Technocentric:</b> technology and growth will solve problems. ${M.EVS[3].name} think ${M.EVS[3].view}.</li>
      </ul>
      <p>Few people sit at one point for every issue. The same person can be ecocentric about a local wood and technocentric about energy. Indigenous value systems, and religious ideas of stewardship, often join spiritual, social and ecological values in one view.</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: 'The spectrum of environmental value systems',
  },
  {
    kicker: '1.2 · IB ESS', title: 'Systems', sub: 'open, closed and isolated',
    body: `
      <p class="lede">A <b>system</b> is a set of interacting parts that together form a whole: storages of matter and energy joined by flows. <b>Systems thinking</b> looks at how the parts work together, rather than at each part alone.</p>
      <p>Every system has a <b>boundary</b>, chosen by whoever studies it. What crosses it decides its kind:</p>
      <ul>
        <li><b>${M.KINDS[0].name}:</b> energy and matter both cross. Almost every ecosystem is open: ${M.KINDS[0].eg}. Sunlight comes in; water, nutrients and animals come and go.</li>
        <li><b>${M.KINDS[1].name}:</b> energy crosses but matter does not, so matter must cycle inside. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: sunlight in, heat out, but almost no matter gained or lost (a few meteorites, a little gas escaping to space).</li>
        <li><b>${M.KINDS[2].name}:</b> neither crosses. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
      </ul>
      <p>Systems sit inside systems: a pond inside a forest inside a biome inside the biosphere. The <b>scale</b> chosen (a leaf, a field, the planet) depends on the question asked.</p>
      <p>In the figure, energy is red and matter blue. In the closed box, matter goes round and round; in the isolated one, energy does too.</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: 'Open, closed and isolated systems',
  },
  {
    kicker: '1.2 · IB ESS', title: 'Storages and flows', sub: 'transfers and transformations',
    body: `
      <p class="lede">A system diagram draws <b>storages</b> (stocks) as boxes and <b>flows</b> as arrows, labeled as inputs and outputs, with arrow widths in proportion to their size where the data allow.</p>
      <p>Flows are of two kinds:</p>
      <ul>
        <li>A <b>transfer</b> moves matter or energy to a new place without changing it: a river carrying water, a herbivore eating a plant (the matter moves up the chain).</li>
        <li>A <b>transformation</b> changes its state or form: evaporation (liquid to gas), photosynthesis (light energy to chemical energy), decomposition.</li>
      </ul>
      <p><b>The figure</b> (a hypothetical lake, thousand m³ a day). In: the river ${L.river}, rain ${L.rain} on average. Out: the outlet stream ${L.outflow}, evaporation ${L.evap}. Inputs ${L.inputs} = outputs ${L.outputs}, so over a year the storage holds steady about ${k(L.V)}: a <b>steady-state equilibrium</b>. Rain rises and falls through the year, and the stock swings ${k(L.swing)} either side of its mean, then comes back.</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>A dry month.</b> If rain falls to ${D.rain} for ${D.days} days, the net flow is ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} a day, and the lake loses ${k(-D.change)} thousand m³.</p>
      <p><b>Residence time</b> is how long, on average, matter stays in a storage: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} days for this lake’s water.</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: 'A lake’s water budget',
  },
  {
    kicker: '1.2 · IB ESS', title: 'Feedback', sub: 'negative and positive',
    body: `
      <p class="lede"><b>Feedback</b> is when a change in a system sets off effects that come back round and act on the change itself.</p>
      <p><b>Negative feedback</b> counteracts the change and returns the system toward where it was: it <b>stabilizes</b>. A predator–prey pair: more hares feed more lynx, which eat more hares, so the hares fall back. Body temperature, held by sweating and shivering, is another.</p>
      <p><b>Positive feedback</b> amplifies the change and pushes the system further away: it <b>destabilizes</b>. Warming melts sea ice; dark open water absorbs more sunlight than ice; that warms the water further and melts more ice. Thawing permafrost releasing methane is another.</p>
      <p><b>The figure, in numbers.</b> A change of ${Lo.d0} goes round a loop ${Lo.n} times. Where each pass returns ${Lo.neg} times the change (negative feedback), it shrinks: ${ser(Lo.neg)}. Where each pass returns ${Lo.pos} times the change (positive feedback), it grows: ${ser(Lo.pos)}.</p>
      <p>The ball in a bowl rolls back to the bottom: stable. The ball on a hilltop, once nudged, rolls away ever faster: unstable. Real systems usually hold both kinds of loop, and their balance decides what happens.</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: 'Negative and positive feedback',
  },
  {
    kicker: '1.2 · IB ESS', title: 'Equilibria and tipping points', sub: 'stable states, and flips between them',
    body: `
      <p class="lede">An <b>equilibrium</b> is a tendency of a system to stay as it is. Natural systems are in <b>steady-state equilibrium</b>: inputs and outputs keep flowing, and the system wobbles about an average. A <b>static equilibrium</b>, with nothing flowing (a rock on a table), is rare in nature.</p>
      <p>An equilibrium is <b>stable</b> if negative feedback brings the system back after a disturbance, <b>unstable</b> if it does not. Some systems have more than one stable state.</p>
      <p>A <b>tipping point</b> is a threshold where a small further change flips the system into a new state, often driven by positive feedback, and often hard to reverse.</p>
      <p><b>The figure</b> (a model, in arbitrary units). A shallow lake can be clear, with rooted plants holding the mud, or turbid, thick with algae. The landscape <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> has a valley for each state, and the nutrient load <i>p</i> tilts it. As phosphorus rises the clear valley grows shallow and vanishes at a load of ${r0(P.up)}: the lake tips to turbid. Cutting the load back to where it was does not bring it back. Only below ${r0(P.down)} does the turbid valley vanish and the lake flip clear. That lag is <b>hysteresis</b>.</p>
      <p>Tipping points in the Earth system include the Amazon rainforest turning to savanna, coral reefs dying back, and the Greenland ice sheet melting past recovery.</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: 'A lake with two stable states',
  },
  {
    kicker: '1.2 · IB ESS', title: 'Models', sub: 'simplified versions of systems',
    body: `
      <p class="lede">A <b>model</b> is a simplified version of a system, used to understand it and to predict how it will change. Models can be physical (a tank of water), diagrams (boxes and arrows), mathematical (equations), or computer simulations (climate models).</p>
      <p><b>The figure</b> (hypothetical). Deer reach an island with no predators. A <b>logistic model</b> says they grow at ${De.r} a year when few, slowing as they near a carrying capacity of ${De.K}:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>Starting from ${De.N0}, it predicts ${r0(De.t6)} deer after 6 years and reaches half the carrying capacity in year ${f(De.half, 1)}. The yearly counts (blue) scatter about the curve: a hard winter, a count missed.</p>
      <p><b>Strengths:</b> models make complex systems easier to grasp, let us test “what if” without harming the real system, and predict the future. <b>Limitations:</b> they leave things out, rest on assumptions, and are only as good as their data; different models can give different answers, and none is the system itself. Models are judged by how well they match observations, and improved when they do not.</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: 'A model and its data',
  },
  {
    kicker: '1.3 · IB ESS', title: 'Sustainability', sub: 'natural capital and natural income',
    body: `
      <p class="lede"><b>Sustainability</b> is the use of resources in a way that lets them be renewed, so that the system goes on producing them. <b>Sustainable development</b> meets the needs of the present without compromising the ability of future generations to meet their own (the Brundtland Report, 1987).</p>
      <p><b>Natural capital</b> is the stock of natural resources that can produce goods and services: a forest, a fish population, fertile soil, an aquifer. <b>Natural income</b> is the yield it gives: the year’s new wood, the fish born, the water recharged. Living sustainably means living off the income, never the capital.</p>
      <p><b>The figure</b> (hypothetical). A forest holds ${k(Fo.S0)} m³ of timber and grows ${Fo.g * 100}% a year: a natural income of ${k(Fo.income)} m³. Harvesting ${Fo.low} m³ a year takes exactly the income, and the stock stays at ${k(Fo.S0)}. Harvesting ${Fo.high} m³ a year eats into the capital; growth falls as the stock shrinks, and after ${Fo.years} years ${k(Fo.end)} m³ are left, the red stumps.</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>Natural capital also gives <b>ecosystem services</b> that are not harvested: flood control, pollination, clean water, climate regulation. Some capital renews quickly (crops), some slowly (soil), and some not at all on human timescales (fossil fuels, minerals).</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: 'Natural capital and natural income',
  },
  {
    kicker: '1.3 · IB ESS', title: 'Three pillars and the SDGs', sub: 'environmental, social and economic',
    body: `
      <p class="lede">Sustainability has three <b>pillars</b>, and all three must stand:</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>A project that makes money but destroys a wetland, or protects a forest by evicting the people who live in it, is not sustainable. In the figure, as the environmental pillar weakens, the whole roof tips.</p>
      <p>The UN’s <b>Sustainable Development Goals</b> (SDGs) are ${M.SDGS.length} goals with 169 targets, agreed by every member state in 2015 for the year 2030. They join the pillars: ending poverty and hunger (goals 1 and 2), health and education, clean water (6), clean energy (7), sustainable cities (11), responsible consumption (12), climate action (13), life below water (14) and on land (15).</p>
      <p>The goals are useful for setting shared targets and measuring progress. Critics note that some conflict (growth, goal 8, against climate action, goal 13), that they are not binding, and that progress by 2025 was well behind schedule on most targets.</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: 'Three pillars and seventeen goals',
  },
  {
    kicker: '1.3 · IB ESS', title: 'Footprint and biocapacity', sub: 'what we use against what renews',
    body: `
      <p class="lede">The <b>ecological footprint</b> is the area of biologically productive land and water needed to supply the resources a population uses and to absorb its wastes, in <b>global hectares</b> (gha): hectares of world-average productivity. <b>Biocapacity</b> is the area actually available to supply them.</p>
      <p>If the footprint is larger than the biocapacity, the population runs an <b>ecological deficit</b>: it imports resources, or uses up its natural capital, or dumps carbon dioxide into the atmosphere.</p>
      <p><b>The figure</b> (a hypothetical country of ${La.pop} million). The footprint per person is ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: ${f(La.per, 1)} gha in all. Biocapacity is ${f(La.bio, 1)} gha a person.</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>For the whole country, ${f(La.deficit, 1)} × ${La.pop} million = ${k(La.total)} million gha. The world’s biocapacity is about ${W.bio} gha a person, so if everyone lived like this we would need ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Earths. Humanity as a whole uses about ${W.per} gha a person: ${f(W.earths, 1)} Earths (Global Footprint Network).</p>
      <p>The carbon footprint, the forest that would be needed to absorb our CO<sub>2</sub>, is the largest part for most rich countries. Footprints are easy to grasp, but they leave out some impacts (toxic pollution, water use) and rest on many estimates.</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: 'Footprint against biocapacity',
  },
  {
    kicker: '1.3 · IB ESS', title: 'Planetary boundaries', sub: 'a safe operating space for humanity',
    body: `
      <p class="lede">The <b>planetary boundaries</b> model (Rockström and others, 2009, updated by Richardson and others, 2023) names nine Earth-system processes and, for each, a limit beyond which the risk of large, abrupt or irreversible change rises sharply.</p>
      <p>Inside the boundaries lies a <b>safe operating space</b>: Earth as it was through the Holocene, the stable 10,000 years in which farming and cities developed.</p>
      <p>The nine: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
      <p>The 2023 assessment found ${M.CROSSED} of the nine crossed (red in the figure): climate change, biosphere integrity, land-system change, freshwater change, biogeochemical flows of nitrogen and phosphorus, and novel entities (synthetic chemicals and plastics). Ocean acidification was close to its boundary, and a 2025 update judged it crossed as well. The ozone layer is recovering inside its boundary thanks to the Montreal Protocol.</p>
      <p><b>Strengths:</b> it sets global, science-based limits and shows how processes interact. <b>Limitations:</b> some boundaries are hard to measure, they are global averages that hide regional harm, and they say nothing about how fairly the safe space is shared, which the next page adds.</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: 'Nine planetary boundaries',
  },
  {
    kicker: '1.3 · IB ESS', title: 'Doughnut economics', sub: 'a safe and just space',
    body: `
      <p class="lede"><b>Doughnut economics</b> (Kate Raworth, 2017) draws the goal of an economy as a ring. The inner edge is a <b>social foundation</b>: ${M.SOCIAL.length} essentials no one should fall short of. The outer edge is an <b>ecological ceiling</b>: the ${M.ECOLOGICAL.length} planetary boundaries.</p>
      <p>Between them is the <b>safe and just space for humanity</b>. Falling inside the foundation is <b>shortfall</b> (blue in the figure): people without enough food, water, energy, education or a political voice. Pushing past the ceiling is <b>overshoot</b> (red): climate change, biodiversity loss, nitrogen and phosphorus loading.</p>
      <p>Today humanity is in both at once: billions short on basic needs, and several limits already crossed. The model asks for an economy that is <b>regenerative</b> (working with natural cycles, as a circular economy does) and <b>distributive</b> (sharing value fairly), rather than one that needs endless growth.</p>
      <p>Cities, including Amsterdam in 2020, have used the doughnut to set local policy. Critics say it describes a goal without a full plan to reach it, and some dimensions are hard to measure.</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: 'The safe and just space',
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [['on the spectrum', M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : 'no energy'} and ${x.matter ? 'matter' : 'no matter'} cross the boundary.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: 'Environmental value systems lie along a spectrum, from ecocentric to technocentric.', facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% of the way`]) },
  ...EV,
  pointer: { text: 'One person’s EVS, shaped by culture, religion, education, the media and experience. It can move over a lifetime.', facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% toward technocentric`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: 'The lake: a storage of water.', facts: s => [['stored now', `${k(M.storeAt(M.U(s, 'flows')))} thousand m³`], ['residence time', `${f(L.residence, 0)} days`]] },
  river: { text: 'The river: a transfer. Water moves into the lake without changing state.', facts: () => [['flow', `${L.river} thousand m³ a day`]] },
  outflow: { text: 'The outlet stream: a transfer out.', facts: () => [['flow', `${L.outflow} thousand m³ a day`]] },
  rain: { text: 'Rain: an input that rises and falls with the seasons.', facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} thousand m³ a day`], ['mean', `${L.rain}`]] },
  evap: { text: 'Evaporation: a transformation. Liquid water becomes vapor, taking energy with it.', facts: () => [['flow', `${L.evap} thousand m³ a day`]] },
  bowl: { text: 'Negative feedback: each pass round the loop reverses and shrinks the change.', facts: s => [['loop gain', `${Lo.neg}`], ['change now', `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: 'Positive feedback: each pass round the loop adds to the change.', facts: s => [['loop gain', `${Lo.pos}`], ['change now', `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: 'The stability landscape. Each valley is a stable state; the nutrient load tilts the ground.', facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: 'The lake’s state: it rests at the floor of whichever valley it is in.', facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: 'The lake: clear with rooted plants, or turbid with algae.', facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: 'The nutrient load, with the two tipping points.', facts: () => [['flips to turbid', `above ${r0(P.up)}`], ['flips back to clear', `below ${r0(P.down)}`]] },
  deermodel: { text: 'The logistic model: fast growth when few, slowing toward the carrying capacity.', facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: 'The yearly counts. They scatter about the model, as real data do.', facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: 'The same system as a diagram: one storage, one input, one output.', facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: 'Harvest equal to the natural income: the capital is untouched.', facts: () => [['harvest', `${Fo.low} m³ a year`], ['income', `${k(Fo.income)} m³ a year`]] },
  over: { text: 'Harvest above the income: the capital itself is spent.', facts: s => [['harvest', `${Fo.high} m³ a year`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `The environmental pillar: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `The social pillar: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `The economic pillar: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: 'Sustainability rests on all three pillars.', facts: () => [] },
  sdgs: { text: 'The 17 Sustainable Development Goals, agreed in 2015 for 2030.', facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: 'The ecological footprint per person, by component.', facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: 'Biocapacity per person: what the country’s land and water can renew.', facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: 'How many Earths everyone would need at this footprint.', facts: () => [['this country', f(La.earths, 2)], ['the world today', f(W.earths, 1)]] },
  bounds: { text: 'Nine planetary boundaries, drawn schematically; red ones are crossed.', facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: 'The safe operating space: inside every boundary.', facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: 'The safe and just space: between the social foundation and the ecological ceiling.', facts: () => [] },
  foundation: { text: 'The social foundation: the essentials everyone needs.', facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: 'The ecological ceiling: the planetary boundaries.', facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: 'Shortfall: needs not met for everyone.', facts: () => [['examples', 'food, water, energy, political voice']] },
  overshoot: { text: 'Overshoot: limits already crossed.', facts: () => [['examples', 'climate change, biodiversity loss, nitrogen and phosphorus']] },
};
