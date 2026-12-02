// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Water, rock and feedbacks', sub: 'how water shapes the planet, and how Earth’s systems push back',
    body: `
      <p class="lede">Earth’s surface is shaped by four interacting systems: the rock of the <b>geosphere</b>, the water of the <b>hydrosphere</b>, the air of the <b>atmosphere</b>, and the life of the <b>biosphere</b>. Water ties them together.</p>
      <p>The figure shows one small way. Water seeps into a crack in rock. When it freezes it expands and pries the crack wider; it thaws, seeps deeper, and freezes again. Over many winters this <b>frost wedging</b> splits boulders and builds slopes of broken rock below cliffs.</p>
      <p>This chapter starts with the properties that make water so unusual, follows it as it breaks rock, carries sediment and cycles between ocean, air, ice and ground, and ends with <b>feedbacks</b>: how a change in one system can set off changes in the others that amplify or dampen the first.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: 'Frost wedging',
  },
  {
    kicker: '6.1', title: 'Water’s unusual properties', sub: 'why ice floats and oceans steady the climate',
    body: `
      <p class="lede">A water molecule is bent, with a slightly negative oxygen end and slightly positive hydrogen ends, so water molecules cling to each other by <b>hydrogen bonds</b>. Nearly all of water’s unusual behavior comes from that.</p>
      <p><b>Ice floats.</b> Most substances are densest as solids. Water is densest as a liquid at 4 °C (the curve). As it freezes, hydrogen bonds lock the molecules into an open lattice, and the same mass takes up about ${pc(M.EXPAND)} more space. Ice (${M.ICE} g/cm³) floats with about ${pc(M.SUNK_FRESH)} of it below the surface in fresh water (about ${pc(M.SUNK_SEA)} in seawater). Lakes freeze from the top down, and the ice insulates the water below, so life survives the winter.</p>
      <p><b>Water stores heat.</b> Its specific heat is ${M.CP.water} J/(g·°C), about ${F(M.CP_RATIO)} times that of granite (${M.CP.granite}). The same sunlight warms rock five times as much as water, so the oceans warm and cool slowly and coastal climates are milder than inland ones. Melting ice takes ${M.LATENT.melt} J/g and evaporating water ${k(M.LATENT.boil)} J/g; that heat is released again when vapor condenses in clouds, powering storms and moving heat from the tropics toward the poles.</p>
      <p><b>Water dissolves.</b> Its charged ends pull ions out of minerals, which is why rivers carry dissolved salts to the sea, and why water so effectively weathers rock (page 6.2).</p>
      <p><b>Water flows and has surface tension.</b> It soaks into soil and cracks by capillary action, carries sediment, and when frozen in glaciers it grinds valleys into U shapes.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: 'Water’s density and floating ice',
  },
  {
    kicker: '6.2', title: 'Water breaks rock', sub: 'weathering, physical and chemical',
    body: `
      <p class="lede"><b>Weathering</b> breaks rock down where it sits. Water drives most of it.</p>
      <p><b>Physical weathering</b> breaks rock into smaller pieces without changing what it is made of. In <b>frost wedging</b> (the figure), water freezes in a crack and expands by about ${pc(M.EXPAND)}; the ice pushes the walls apart, and each freeze–thaw cycle opens the crack a little more. It is fastest where temperatures cross 0 °C often, on mountains and in cold-temperate climates. Water also wears rock by carrying grains that grind against it (abrasion), and plant roots wedge cracks open too.</p>
      <p><b>Chemical weathering</b> changes the minerals themselves. Rainwater absorbs carbon dioxide and becomes a weak acid, carbonic acid, which dissolves limestone:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>Over thousands of years this hollows out caves and sinkholes. Water also turns feldspar, the most common mineral in granite, into clay, and oxygen dissolved in water rusts iron-bearing minerals red (oxidation).</p>
      <p>The two work together. Physical weathering breaks rock into smaller pieces with more surface area, where water can attack it chemically. Chemical weathering is fastest where it is warm and wet, which is why tropical soils are so deep.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: 'Frost wedging',
  },
  {
    kicker: '6.3', title: 'Water moves and sorts sediment', sub: 'erosion, deposition and the rock cycle',
    body: `
      <p class="lede"><b>Erosion</b> carries weathered material away, by water, wind, ice and gravity. Running water does most of it, and how much it can carry depends on how fast it flows.</p>
      <table class="data">
        <tr><th>sediment</th><th>grain size (mm)</th><th>feels</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>The figure.</b> A fast, steep stream carries grains of every size. Where it enters a lake it slows, and it drops its load in order: gravel first, near the mouth; then sand; silt farther out; and the finest clay only where the water is almost still. This <b>sorting</b> builds deltas and layers sediment by size. A flood, flowing faster, can move boulders that sit still the rest of the year.</p>
      <p><b>The rock cycle.</b> Buried under more layers, sediment is pressed and cemented into <b>sedimentary rock</b>: conglomerate from gravel, sandstone from sand, shale from mud. Heat and pressure deep underground can turn any rock into <b>metamorphic rock</b> (shale into slate, limestone into marble), and rock that melts and cools again becomes <b>igneous rock</b>, such as granite or basalt. Uplift brings it all back to the surface to be weathered again. Plate tectonics drives the deep half of this cycle and water the surface half.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: 'A stream sorting its load',
  },
  {
    kicker: '6.4', title: 'The water cycle', sub: 'where Earth’s water is, and how it moves',
    body: `
      <p class="lede">Earth has about ${k(M.TOTAL / 1e6)} million km³ of water. Almost all of it is in the oceans; only about ${pc(M.FRESH, 1)} is fresh, and most of that is frozen or underground.</p>
      <table class="data">
        <tr><th>reservoir</th><th>km³</th><th>share</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>The figure</b> draws each reservoir as a cube whose volume matches its water, so the ocean dwarfs everything else. Sunlight evaporates water, mostly from the ocean; the vapor rises, cools and condenses into clouds, falls as rain and snow, and returns by rivers and groundwater.</p>
      <p><b>How fast?</b> Each year about ${k(M.FLOWS.oceanEvap * 1000)} km³ evaporates from the ocean and ${k(M.FLOWS.landEvap * 1000)} km³ from land and plants, while the air holds only ${k(S.air.km3)} km³ at any moment. So a water molecule stays in the air for about</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>The same reasoning gives a molecule’s average stay in the ocean as about ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} years. Rivers carry about ${k(M.FLOWS.runoff * 1000)} km³ a year from land back to the sea, balancing the extra rain that falls on land.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: 'The water cycle, to scale by volume',
  },
  {
    kicker: '6.5', title: 'Feedbacks in Earth’s systems', sub: 'changes that amplify or dampen themselves',
    body: `
      <p class="lede">A <b>feedback</b> is a loop: a change in one part of the Earth system causes changes elsewhere that come back and affect the first change. A <b>positive feedback</b> amplifies it; a <b>negative feedback</b> damps it down.</p>
      <p><b>Ice–albedo feedback</b> (positive), in the figure. <b>Albedo</b> is the share of sunlight a surface reflects: about ${pc(M.ALBEDO.snow)} for fresh snow, ${pc(M.ALBEDO.ice)} for sea ice, only ${pc(M.ALBEDO.ocean)} for open ocean. Under ${M.SUN_EX} W/m² of sunlight (hypothetical),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>so open water absorbs ${F(M.FEED_RATIO)} times as much. If the Arctic warms and some ice melts, the darker water absorbs more sunlight, which warms it more and melts more ice. The Arctic’s September sea ice has shrunk by roughly ${M.SEAICE_TREND}% per decade since satellite records began in 1979, and the Arctic is warming several times faster than the global average.</p>
      <p><b>Other feedbacks.</b> Warmer air holds more water vapor, itself a greenhouse gas (positive). Thawing permafrost releases carbon dioxide and methane (positive). Over hundreds of thousands of years, chemical weathering acts as a thermostat (negative): a warmer, wetter climate weathers rock faster, drawing carbon dioxide out of the air and cooling the planet.</p>
      <p><b>Systems interacting.</b> Feedbacks cross systems: the loss of plants to a drought (biosphere) bares soil to erosion (geosphere), which reduces how much rain soaks in (hydrosphere). Building dams, cutting forests or paving land sets off chains like these too.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: 'The ice–albedo feedback',
  },
];

export const PLATES = {
  // 6.1
  density: { text: 'The density of liquid water from 0 to 20 °C (CRC Handbook). It rises to a peak at 4 °C, then falls.', facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: 'Water is densest at 4 °C. In winter, 4 °C water sinks to the bottom of lakes while colder water and ice stay on top.', facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: 'Liquid water near 0 °C.', facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: 'Ice floats because its open crystal lattice makes it less dense than liquid water.', facts: () => [['density', `${M.ICE} g/cm³`], ['below the surface', pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: 'Rock split along a crack: each freeze opens it further.', facts: () => [] },
  wedge: { text: 'Liquid water seeping into the crack.', facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: 'Ice: the same water takes up about 9% more space, and pushes on the walls.', facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: 'A steep stream. Fast water can lift and roll larger grains.', facts: () => [] },
  lake: { text: 'Where the stream enters still water it slows and drops what it carries.', facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? 'The heaviest grains drop first, near the mouth.' : n === 'clay' ? 'The finest grains settle last, far out in still water.' : 'Settles between the coarser and finer grains.'}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: 'Water evaporates, condenses, falls as rain and snow, and runs back to the sea.', facts: () => [['ocean evaporation', `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ['time in the air', `about ${Math.round(M.AIR_DAYS)} days`]] },
  // 6.5
  ocean5: { text: 'Open ocean is dark: it absorbs most of the sunlight that hits it.', facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: 'Sea ice is bright: it reflects much of the sunlight back to space.', facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: 'Incoming sunlight, and the share each surface reflects (the returning arrows).', facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: 'The average energy absorbed. As ice retreats it rises, warming the water and melting more ice: a positive feedback.', facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
