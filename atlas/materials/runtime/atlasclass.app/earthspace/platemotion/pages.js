// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Earth’s interior and plate tectonics', sub: 'a hot, layered planet whose surface is always moving',
    body: `
      <p class="lede">Beneath your feet the ground seems still, but Earth is a heat engine. Heat from its interior keeps the mantle slowly churning, and that motion carries the plates of its outer shell across the surface, opening oceans, raising mountains and setting off earthquakes and volcanoes.</p>
      <p>The figure cuts Earth open. A thin rocky <b>crust</b> sits on a thick <b>mantle</b>; at the center is a <b>core</b> of iron and nickel, its outer part liquid (red), its inner part solid. No one has drilled deeper than about 12 km; almost everything we know about the deep interior comes from earthquake waves passing through it.</p>
      <p>This chapter goes from that structure to the convection that drives the plates, what happens where plates meet, and how processes inside Earth and on its surface together shape the land over very different times and distances.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: 'Inside Earth',
  },
  {
    kicker: '5.1', title: 'Inside Earth', sub: 'crust, mantle, outer core and inner core',
    body: `
      <p class="lede">Earth is layered by density: the heaviest material sank to the center while the planet was young and hot, and the lightest rose to the top.</p>
      <table class="data">
        <tr><th>layer</th><th>depth (km)</th><th>state</th><th>density (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>The crust is thin: about ${L.crust.bot} km on average under the continents (up to about 70 km under high mountains) and about ${M.OCEAN_CRUST} km under the oceans. In the figure it is drawn four times thicker than it is, or it would not show. The crust and the stiff top of the mantle together form the <b>lithosphere</b>, about ${M.LITHO} km thick, which is broken into plates.</p>
      <p><b>A dense interior.</b> Earth’s mass, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, divided by its volume (radius <i>R</i> = ${k(M.R_E)} km) gives its average density:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>That is about twice the density of crustal rock (${M.RHO_CRUST} g/cm³), so the deep interior must be much denser: an iron core, like the iron meteorites left over from the solar system’s birth.</p>
      <p><b>Heat.</b> Temperature rises with depth, to about ${L.inner.T.replace('about ', '')} at the center, near the Sun’s surface temperature. The outer core is liquid, and currents of its molten iron generate Earth’s <b>magnetic field</b> (the moving red flecks), which shields the surface from the solar wind. The inner core stays solid because the pressure there is so high.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: 'Earth’s layers',
  },
  {
    kicker: '5.2', title: 'Seismic waves reveal the interior', sub: 'how earthquakes let us see inside the planet',
    body: `
      <p class="lede">An earthquake sends waves through the whole Earth. <b>P waves</b> (primary) push and pull the rock along their direction of travel, like sound; they are fastest and pass through solids, liquids and gases. <b>S waves</b> (secondary) shake the rock side to side; they are slower and travel only through solids.</p>
      <p><b>The figure.</b> Waves leave the earthquake at the top. Seismometers up to ${M.SHADOW.s}° around Earth from it record both P and S waves. Beyond ${M.SHADOW.s}° no S waves arrive at all: something in their way is liquid. That is the <b>S-wave shadow zone</b>, and its size gives the radius of the liquid outer core, about ${k(M.CMB_R)} km. P waves do cross the core, but they slow and bend as they enter it, leaving a ring from ${M.SHADOW.p0}° to ${M.SHADOW.p1}° where almost no direct P waves arrive: the <b>P-wave shadow zone</b>. Faint P waves in that zone, reflected off something solid, revealed the inner core in 1936 (Inge Lehmann).</p>
      <p>Waves also speed up and bend as rock gets denser with depth, which is why their paths curve. Timing thousands of earthquakes at thousands of stations lets seismologists map the interior in 3D.</p>
      <p><b>Locating an earthquake.</b> S waves arrive after P waves, and the gap grows with distance. In the upper crust, with P at about ${M.WAVE.vp} km/s and S at about ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>An S−P gap of ${M.EX_LAG} s puts the earthquake ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km away. Three stations’ distances, drawn as circles on a map, cross at the epicenter.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: 'Seismic rays and shadow zones',
  },
  {
    kicker: '5.3', title: 'Mantle convection', sub: 'the heat engine under the plates',
    body: `
      <p class="lede">Heat flows out of Earth’s interior at about ${M.HEAT_TW} trillion watts (terawatts). Roughly half comes from the decay of radioactive uranium, thorium and potassium in the rock; the rest is heat left over from Earth’s formation and from the core.</p>
      <p>That heat moves through the mantle mostly by <b>convection</b>. The mantle is solid rock, but over millions of years it flows like very thick putty. Rock heated at the bottom expands, becomes less dense and slowly rises; near the top it spreads out, cools, becomes denser and sinks again. <b>The figure</b> shows two such rolls: hot rock rising beneath a ridge (red), cold rock sinking at the sides (blue).</p>
      <p><b>What moves the plates.</b> The plates are the cold top of this system. Where a plate is old, cold and dense, it sinks into the mantle at a subduction zone and pulls the rest of the plate after it (<b>slab pull</b>, the largest force). At ridges, hot rock rising lifts the sea floor, and plates slide away downhill (<b>ridge push</b>). Plates move about ${M.CONV_RATE[0]} to ${M.CONV_RATE[1]} cm a year, roughly as fast as fingernails grow.</p>
      <p>Convection is also how the outer core works: its liquid iron churns as heat escapes, which keeps the magnetic field going. Without its internal heat, Earth would be geologically dead, like the Moon.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: 'Convection in the mantle',
  },
  {
    kicker: '5.4', title: 'Plate boundaries', sub: 'where plates part, collide and slide past',
    body: `
      <p class="lede">Most earthquakes, volcanoes and mountain ranges are found along the edges of plates. What forms there depends on how the two plates move.</p>
      <table class="data">
        <tr><th>boundary</th><th>motion</th><th>what forms</th><th>examples</th></tr>
        <tr><td>divergent</td><td>apart</td><td>mid-ocean ridges and new sea floor; rift valleys on land</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>convergent</td><td>together</td><td>trenches and volcanoes where a plate subducts; mountain ranges where continents collide</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>transform</td><td>sliding past</td><td>faults and earthquakes; crust neither made nor destroyed</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>The figure.</b> Left: two plates part and magma fills the gap. Middle: a dense ocean plate dives under a continent at a trench; water carried down with it melts the mantle above, feeding volcanoes. Right: seen from above, two plates grind past along a fault, and a road built across it is torn apart, as roads across the San Andreas Fault are.</p>
      <p>Plates don’t slide smoothly. Friction locks them until the strain built up overcomes it, and the rock snaps: an <b>earthquake</b>. The largest earthquakes happen at subduction zones, such as Chile in 1960 and Japan in 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: 'Three kinds of plate boundary',
  },
  {
    kicker: '5.5', title: 'Building and wearing down the land', sub: 'inner forces raise it, surface forces tear it down',
    body: `
      <p class="lede">The shape of the land is a contest. Processes driven by Earth’s internal heat (volcanoes, uplift, plate collisions) build it up; processes driven by the Sun and gravity (weathering, erosion by water, ice and wind, landslides) wear it down. They work on very different scales, from a single landslide in seconds to a mountain range over tens of millions of years.</p>
      <p><b>The figure</b> is a <b>hot spot</b>: a plume of hot mantle that stays put while a plate moves over it. Each volcano grows over the plume, is carried off, goes extinct, and is worn down by rain and waves and sinks as the plate under it cools. Hawaii formed this way; the bend in the Hawaiian–Emperor chain records a change in the Pacific Plate’s direction about ${M.HAWAII_BEND} million years ago.</p>
      <p><b>Example</b> (hypothetical chain). The oldest lava on each island:</p>
      <table class="data">
        <tr><th>distance from hot spot (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>age (million years)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>The plate moved ${M.CHAIN.at(-1)[0]} km in ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} million years: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> yr ≈ ${F(M.RATE)} cm a year.</p>
      <p><b>Mountains</b> work the same way. A range rising ${M.UPLIFT.up} mm a year while erosion strips ${M.UPLIFT.down} mm a year (hypothetical rates) gains ${M.UPLIFT.up - M.UPLIFT.down} mm a year, ${M.NET_KM_PER_MYR} km in a million years. When uplift stops, erosion wins: the Appalachians, once perhaps as high as the Himalayas, are now worn-down remnants.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: 'A hot spot under a moving plate',
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: 'Liquid iron in the outer core, kept moving by heat escaping and by Earth’s spin. The moving metal acts as a dynamo, making Earth’s magnetic field.', facts: () => [] },
  // 5.2
  globe: { text: 'Earth in cross-section: rock mantle and crust around the liquid outer core.', facts: () => [['core radius', `${k(M.CMB_R)} km`]] },
  quake: { text: 'The earthquake’s focus, where the rock first broke. The point on the surface above it is the epicenter.', facts: () => [] },
  swave: { text: 'S waves: side-to-side shaking that only solids can carry. They stop at the outer core.', facts: () => [['speed (upper crust)', `about ${M.WAVE.vs} km/s`]] },
  pwave: { text: 'P waves: push-pull waves, the first to arrive. They cross the core but bend as they enter and leave it.', facts: () => [['speed (upper crust)', `about ${M.WAVE.vp} km/s`]] },
  shadow: { text: 'Where waves don’t arrive. No S waves beyond 104° (the core is liquid); no direct P waves from 104° to 140° (the core bends them).', facts: () => [['S shadow', `beyond ${M.SHADOW.s}°`], ['P shadow', `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: 'A slice of the mantle, nearly 2,900 km deep, drawn much flatter than it is.', facts: () => [] },
  cells: { text: 'Convection rolls: the same rock goes around, rising when hot and sinking when cold, over tens of millions of years.', facts: () => [['heat flow out of Earth', `about ${M.HEAT_TW} TW`]] },
  flow: { text: 'Hot rock is less dense, so it rises; cold rock is denser, so it sinks.', facts: () => [] },
  plates2: { text: 'The plates: carried apart where rock rises, and pulled down where cold plate sinks.', facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/yr`]] },
  // 5.4
  divergent: { text: 'A divergent boundary: the plates pull apart and rising magma makes new crust.', facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: 'A convergent boundary: here an ocean plate subducts under a continent, making a trench and a line of volcanoes.', facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: 'A transform boundary, seen from above: the plates slide past, and anything built across the fault is offset.', facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: 'An ocean plate moving over a fixed hot spot.', facts: () => [['speed', `about ${F(M.RATE)} cm/yr`]] },
  sea5: { text: 'Sea level. Old islands erode and sink below it, becoming seamounts.', facts: () => [] },
  plume: { text: 'A mantle plume: hot rock rising from deep in the mantle, melting as it nears the surface.', facts: () => [] },
  islands: { text: 'Each island is built over the plume, then carried away, worn down by erosion and sunk as the plate cools.', facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} million years`]) },
  motion5: { text: 'The plate’s motion: the islands get older in the direction it moves.', facts: () => [] },
};
