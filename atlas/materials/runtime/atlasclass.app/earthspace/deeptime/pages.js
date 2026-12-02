// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Earth’s history', sub: 'reading the age of rocks, and 4.5 billion years of change',
    body: `
      <p class="lede">Earth is about ${M.EARTH_AGE} billion years old. No one was there to see it form, so how do we know? Rocks keep time: some of the atoms locked inside them decay at a steady, known rate, like sand running through an hourglass.</p>
      <p>The figure shows that clock. A tray holds 100 radioactive “parent” atoms (red). Each one decays into a “daughter” atom (blue) at a random moment, but on average half of them are gone after one <b>half-life</b>, half of the rest after the next, and so on. Count the parents and daughters in a rock and you can read how long ago it formed.</p>
      <p>This chapter uses that clock to date Earth and the solar system, to show that the ocean floor is young while parts of the continents are ancient, to lay out the geologic time scale, and to trace how life and the planet have changed each other.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: 'Atoms decaying',
  },
  {
    kicker: '4.1', title: 'Radiometric dating', sub: 'radioactive decay as a clock',
    body: `
      <p class="lede">A radioactive <b>parent</b> isotope decays into a stable <b>daughter</b> isotope. No one can say when a single atom will decay, but a large number of them decays at a steady, predictable rate, set by the <b>half-life</b>: the time for half of the parent atoms to decay. Heat, pressure and chemistry don’t change it.</p>
      <table class="data">
        <tr><th>parent</th><th>daughter</th><th>half-life</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>After <i>n</i> half-lives the fraction of parent left is ${tex.inline(String.raw`(1/2)^n`)}: half, a quarter, an eighth. <b>The figure</b> runs ${M.DECAY.halves} half-lives on ${M.DECAY.n} atoms; the counts wobble around the smooth curve because each atom decays at random.</p>
      <p><b>Reading the clock.</b> When a mineral crystallizes it traps parent atoms but (for the right minerals) no daughter. From then on, every daughter atom in it was once a parent. If a rock has 3 daughter atoms for every parent, a quarter of the original parent remains: ${tex.inline(String.raw`(1/2)^2`)}, so ${EX1n()} half-lives have passed. In general</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Example</b> (hypothetical). A zircon has 1 atom of lead-206 for every 7 of uranium-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} billion years.</p>
      <p>Each isotope suits a range of ages: uranium for the oldest rocks, potassium–argon for volcanic layers, and carbon-14 for once-living things up to about 50,000 years old. Geologists check one method against another and against the order of the rock layers.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: 'Half-lives',
  },
  {
    kicker: '4.2', title: 'The age of Earth', sub: 'dated from meteorites, the Moon and ancient crystals',
    body: `
      <p class="lede">Earth’s surface is constantly remade, so no rock survives from its birth. Its age comes from the rest of the solar system, which formed at the same time, and from the oldest pieces of Earth that remain.</p>
      <p><b>The figure</b> shows the oldest dated thing from each place (billions of years):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Meteorites</b> are leftover rubble from the solar system’s birth, never melted or recycled. Their oldest grains are ${A.cai.age} billion years old, and lead isotopes in meteorites and in Earth rocks give Earth’s age: ${M.EARTH_AGE} ± ${M.EARTH_ERR} billion years. Clair Patterson first got this number in 1956.</p>
      <p><b>The Moon and Mars</b> have no plate tectonics and the Moon has no weather, so their surfaces keep ancient rock and craters from the early solar system, when impacts were far more common. Apollo samples reach ${A.moon.age} billion years.</p>
      <p><b>On Earth</b> the oldest rock, the Acasta Gneiss, is ${A.acasta.age} billion years old, but tiny zircon crystals in younger rock in Australia are ${A.zircon.age} billion years old. Their chemistry hints that liquid water already existed then.</p>
      <p><b>Why so little of Earth is that old:</b> plate tectonics carries ocean floor down into the mantle, and weathering and erosion grind rock down and rebuild it, so most of Earth’s surface is far younger than the planet. The ocean floor is never older than about ${M.OLDEST_FLOOR} million years (page 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: 'The oldest things, dated',
  },
  {
    kicker: '4.3', title: 'Young ocean floor, old continents', sub: 'rock ages as evidence for plate tectonics',
    body: `
      <p class="lede">Dating rocks across the globe shows a pattern. The ocean floor is youngest at the mid-ocean ridges and gets steadily older, the same way on both sides, toward the continents. Nowhere is it older than about ${M.OLDEST_FLOOR} million years. The continents, though, hold rocks up to 4 billion years old.</p>
      <p><b>The figure.</b> New crust forms at the ridge (red) and is carried away on both sides, like two conveyor belts. A drill core’s age grows with its distance from the ridge. At a spreading rate of ${M.FLOOR.halfRate} cm a year on each side (hypothetical),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>for crust ${k(M.EDGE_KM)} km from the ridge. Ages that rise evenly with distance mean the sea floor has spread at a steady rate.</p>
      <p><b>Why the difference?</b> Ocean crust is dense basalt. Where it meets another plate it sinks back into the mantle at a subduction zone, so old ocean floor is always being destroyed. Continental crust is thicker and lighter, too buoyant to sink, so it survives, and pieces of very old crust (cratons) sit at the hearts of the continents.</p>
      <p>Along with mirror-image magnetic stripes on each side of the ridges, and sediment that gets thicker away from them, these ages were key evidence for plate tectonics in the 1960s (chapter 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: 'Ocean floor aging away from a ridge',
  },
  {
    kicker: '4.4', title: 'Deep time', sub: 'the geologic time scale on a 24-hour clock',
    body: `
      <p class="lede">Geologists divide Earth’s history into <b>eons</b>, then eras, periods and epochs, mostly marked by changes in the rocks and the fossils in them, and dated by radiometric methods.</p>
      <table class="data">
        <tr><th>eon</th><th>billions of years ago</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>The figure</b> squeezes all ${M.EARTH_AGE} billion years into one day, so each hour is about ${k(M.MYR_PER_HOUR)} million years:</p>
      <table class="data">
        <tr><th>event</th><th>time on the clock</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>For most of the day life was single cells. Animals appear only around 9 p.m., the dinosaurs die out about ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} minutes before midnight, and our species arrives in the last ${F(M.HUMAN_S)} seconds.</p>
      <p>The Phanerozoic (“visible life”) is split by mass extinctions, such as the end-Permian, ${EV['end-Permian extinction'] * 1000} million years ago, when most species in the sea died out, and the asteroid impact ${EV['dinosaurs die out'] * 1000} million years ago that ended the dinosaurs.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: 'Earth’s history in a day',
  },
  {
    kicker: '4.5', title: 'Life and Earth change together', sub: 'how living things remade the air, the oceans and the land',
    body: `
      <p class="lede">Life didn’t just adapt to Earth; it changed it, and those changes shaped what came next. Geologists call this <b>coevolution</b> of Earth’s systems and life.</p>
      <p><b>Oxygen.</b> Early Earth’s air had almost no free oxygen. Cyanobacteria, single cells that photosynthesize, were releasing oxygen by at least ${M.GOE[0]} billion years ago, and their layered mats left fossils called <b>stromatolites</b>, some about ${M.STROMATOLITE} billion years old. At first the oxygen was used up rusting dissolved iron, which settled as <b>banded iron formations</b>. Between about ${M.GOE[0]} and ${M.GOE[1]} billion years ago oxygen began to build up in the air: the <b>Great Oxidation Event</b>. <b>The figure</b> traces the rise (schematic: the exact levels are debated); today air is ${M.O2_NOW}% oxygen.</p>
      <p><b>What followed.</b> Oxygen let ozone form high in the atmosphere, shielding the surface from ultraviolet light; it made possible the energy-hungry cells of animals, which diversified rapidly in the Cambrian explosion about ${EV['Cambrian explosion'] * 1000} million years ago.</p>
      <p><b>Plants on land</b>, from about ${EV['plants on land'] * 1000} million years ago, changed the land itself: roots broke rock into <b>soil</b>, slowed erosion and changed how rivers flow, and the spread of forests drew carbon dioxide out of the air, cooling the climate. Their buried remains became coal.</p>
      <p>The feedback runs both ways today: limestone reefs built by corals, carbon stored in soils and the oxygen we breathe are all made by life, and changes in climate and ocean chemistry in turn decide which living things thrive.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: 'Oxygen in the air through time',
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: 'A hundred atoms of a radioactive isotope. The figure runs through four half-lives, then starts again.', facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ['parents left', `${M.parentsAt(n)}`]]; } },
  parent: { text: 'Parent atoms: unstable nuclei that will decay. Each has the same chance of decaying in any moment.', facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: 'Daughter atoms: the stable product. In a closed rock they pile up as the parent disappears.', facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: 'The fraction of parent left falls by half each half-life: (1/2)ⁿ.', facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} billion years`], ['from', a.where]] }])),
  // 4.3
  crust: { text: 'Ocean crust, carried away from the ridge on both sides. The stripes are equal steps of age.', facts: () => [['spreading', `${M.FLOOR.halfRate} cm/yr each side`]] },
  ridge: { text: 'A mid-ocean ridge, where new crust forms: the youngest ocean floor.', facts: () => [['age', '0']] },
  sea: { text: 'The ocean above. Older crust has cooled and shrunk, so the sea is deeper over it.', facts: () => [] },
  cont: { text: 'Continental crust: thick, light granite that floats high and resists subduction.', facts: () => [['oldest rock', `${A.acasta.age} billion years`]] },
  drill: { text: 'A drill core from the sea floor. The basalt at its bottom gives the crust’s age.', facts: s => { const km = M.probeKm(s.c); return [['from ridge', `${k(km)} km`], ['age', `${F(M.ageAt(km))} million years`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `The ${e.name} eon.`, facts: () => [['from', `${e.from} billion years ago`], ['to', `${e.to || 'today'}${e.to ? ' billion years ago' : ''}`], ['on the clock', `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: 'Milestones of Earth’s history, placed by their age.', facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: 'The hand sweeps from Earth’s formation at midnight to today at the next midnight.', facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ['billions of years ago', F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: 'Oxygen in the atmosphere, as a share of today’s 20.95%. A schematic: published reconstructions disagree, especially between 2 and 0.6 billion years ago.', facts: s => { const g = M.oxyGa(s.c); return [['billions of years ago', F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% of today`]]; } },
  goe: { text: 'The Great Oxidation Event: oxygen made by cyanobacteria finally outpaced what rocks and dissolved iron could soak up.', facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} billion years ago`]] },
  life: { text: 'Milestones in life’s history that changed the planet.', facts: () => [['stromatolites', `${M.STROMATOLITE} billion yr ago`], ['plants on land', `${EV['plants on land'] * 1000} million yr ago`]] },
};
