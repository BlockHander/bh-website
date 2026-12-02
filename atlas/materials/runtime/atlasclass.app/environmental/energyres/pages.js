// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? 'natural gas' : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : 'lower than coal'}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Energy resources and consumption', sub: 'where our energy comes from, and what it costs',
    body: `
      <p class="lede">Almost everything people do runs on energy: heat for homes, fuel for vehicles, electricity for light and machines. This unit asks where that energy comes from and what using it does to the environment.</p>
      <p>The column in the figure is the world’s primary energy in 2023, ${M.MIX_TOTAL} EJ, to scale. Oil, coal and natural gas, the dark blocks, supplied about ${pct(M.FOSSIL_SHARE)} of it. The bars show how unevenly it is shared: a person in the United States uses about ${Math.round(P[0].y1 / P[3].y1)} times as much as a person in India.</p>
      <p>The chapter starts with the difference between nonrenewable and renewable resources and how the world uses them. It then follows each source in turn: fossil fuels and how they are extracted and burned, nuclear fission, biomass, solar, hydroelectric, geothermal, hydrogen fuel cells and wind, each with its trade-offs. It ends with the cheapest source of all: energy not used.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: 'The world’s energy',
  },
  {
    kicker: '6.1', title: 'Renewable and nonrenewable resources', sub: 'a fixed stock, or a flow that is replenished',
    body: `
      <p class="lede">An energy resource is <b>nonrenewable</b> if it exists in a fixed amount and cannot be replaced on a human time scale. It is <b>renewable</b> if natural processes replenish it at or near the rate we use it.</p>
      <p><b>Nonrenewable.</b> Coal, oil and natural gas formed from organisms buried for millions of years; uranium was made in stars before Earth formed. Once burned or split, the energy they held is gone, transformed to heat and waste. In the figure ${M.STOCK.mined} of the seam’s ${M.STOCK.blocks} blocks of coal are mined out in one loop: the seam only shrinks.</p>
      <p><b>Renewable.</b> Some renewable resources are <b>nondepletable</b>: sunlight, wind, moving water, tides and Earth’s internal heat are there whether or not we use them. Others are <b>depletable</b>: wood and other biomass regrow, but only if we harvest them no faster than they regrow. The woodlot in the figure loses one tree at a time and regrows it before the next is cut, so it holds steady. Cut faster than it regrows, it would run down just like the coal.</p>
      <table class="data">
        <tr><th>type</th><th>examples</th><th>what limits it</th></tr>
        <tr><td>nonrenewable</td><td>coal, oil, natural gas, uranium</td><td>the fixed amount in the ground</td></tr>
        <tr><td>renewable, depletable</td><td>wood, crops for ethanol, other biomass</td><td>the rate of regrowth</td></tr>
        <tr><td>renewable, nondepletable</td><td>solar, wind, hydroelectric, tidal, geothermal</td><td>where and when it is available</td></tr>
      </table>
      <p>Nuclear power counts as nonrenewable because its uranium fuel is mined from a fixed supply.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: 'Stock and flow',
  },
  {
    kicker: '6.2', title: 'Global energy consumption', sub: 'who uses how much, and of what',
    body: `
      <p class="lede">Energy use is not evenly shared. People in developed countries use many times more energy each than people in developing countries, and most of the world’s energy still comes from fossil fuels.</p>
      <table class="data">
        <tr><th>primary energy per person</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, from the Energy Institute Statistical Review.) In ${M.YEARS[1]} an American used about ${Math.round(P[0].y1 / P[3].y1)} times as much energy as a person in India. Use per person fell in the United States and Germany as their economies shifted to services and grew more efficient. In China it rose about ${F(P[2].y1 / P[2].y0, 1)}-fold, almost to Germany’s level.</p>
      <p><b>Development raises demand.</b> As developing countries industrialize, they build factories, power grids and roads and buy cars and appliances, and their use of energy, mostly fossil fuel, climbs. As the world industrializes, total demand rises: world primary energy reached a record ${M.MIX_TOTAL} EJ (exajoules, 10<sup>18</sup> J) in 2023, about ${M.WORLD_GJ} GJ per person.</p>
      <table class="data">
        <tr><th>world, 2023</th><th>EJ</th><th>share</th></tr>${mixRow}
      </table>
      <p>Oil, coal and natural gas together supplied about ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>What people choose.</b> Which sources a country uses, and how, depends on <b>availability</b> (coal in China and India, hydroelectric power in Norway and Brazil), <b>price</b>, and <b>government regulation</b>: subsidies, taxes, efficiency standards and limits on pollution.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: 'Energy use per person',
  },
  {
    kicker: '6.3', title: 'Fuel types and uses', sub: 'wood, peat, coal, oil and gas',
    body: `
      <p class="lede">A fuel stores chemical energy that is released as heat when it burns. Which fuel people use depends on what is available, what it costs, and what it will be used for.</p>
      <p><b>Wood</b> is burned as firewood or as <b>charcoal</b> (wood heated with little air, so most of what is left is carbon). It is widely used in developing countries because it is easy to get, often free for the gathering.</p>
      <p><b>Peat</b> is partly decomposed plant matter from waterlogged bogs, where too little oxygen stops it rotting completely. Dried, it burns.</p>
      <p><b>Coal.</b> Buried deeper under more sediment, peat is squeezed and heated. Water and other compounds are driven off and the carbon is concentrated: lignite, then subbituminous and bituminous coal, then anthracite. Heat, pressure and depth of burial set the type. Higher-rank coal holds more carbon and releases more heat per kilogram.</p>
      <table class="data">
        <tr><th>stage</th><th>carbon (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p><b>Natural gas</b> is mostly methane (CH<sub>4</sub>). It is the cleanest-burning fossil fuel: it gives off less CO<sub>2</sub> per unit of energy than coal or oil, and almost no sulfur or particulates.</p>
      <p><b>Crude oil</b> is refined into fuels for specific uses: gasoline and diesel for vehicles, jet fuel, heating oil, and asphalt. It can also be recovered from <b>tar sands</b>, a mix of clay, sand, water and <b>bitumen</b> (a heavy, tar-like oil), as in Alberta, Canada; extracting it takes much energy and water and strips the land.</p>
      <p><b>Cogeneration</b> uses one fuel to make both electricity and useful heat: the waste heat of a power plant warms nearby buildings or a factory instead of being dumped.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: 'Coal from plant matter',
  },
  {
    kicker: '6.4', title: 'Distribution of natural energy resources', sub: 'why oil, gas and coal are where they are',
    body: `
      <p class="lede">Coal, crude oil, natural gas and metal ores are not spread evenly over Earth. Where they occur depends on each region’s <b>geologic history</b>.</p>
      <p><b>Oil and gas</b> form from plankton buried in seafloor mud. Over millions of years, heat at depth “cooks” the organic matter in this <b>source rock</b> into oil and gas. Lighter than water, they <b>migrate</b> upward through porous rock until something stops them. In the figure the oil (red) rises out of the shale, into porous sandstone, and up the fold to its crest, held there by impermeable <b>cap rock</b>: a <b>trap</b>. Gas collects on top, then oil, then water.</p>
      <p>So oil is found only where four things came together: an ancient sea rich in life, burial deep enough to cook it, porous rock to hold it, and a seal above. Coal needs ancient swamps buried deep. Ores form where magma or circulating hot water concentrated metals.</p>
      <table class="data">
        <tr><th>proved reserves, end of 2020</th><th colspan="3">largest shares of the world’s</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) The Middle East alone held ${F(M.MIDEAST_OIL)}% of the world’s proved oil. Uneven distribution shapes trade and politics: countries without reserves must import, and prices swing with events in the countries that export.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: 'An oil and gas trap',
  },
  {
    kicker: '6.5', title: 'Fossil fuels', sub: 'extraction, combustion and electricity',
    body: `
      <p class="lede">Burning a fossil fuel is a chemical reaction with oxygen that releases energy and yields carbon dioxide and water. For methane:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Each mole of methane burned releases ${M.CH4_KJ} kJ.</p>
      <p><b>Electricity from heat.</b> In a power plant the fuel burns under a boiler. The heat turns water into high-pressure steam, the steam spins a <b>turbine</b>, and the turbine turns a <b>generator</b> that makes electricity. The steam is then cooled back to water in a condenser and pumped round again. Most of the fuel’s energy leaves as waste heat: a plant with a heat rate of ${k(M.HEAT_RATE)} Btu per kWh converts ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} of it.</p>
      <p><b>Extraction.</b> Coal is dug from underground mines or by surface mining, which strips off the land above the seam. Oil and gas are pumped from wells.</p>
      <p><b>Hydraulic fracturing (fracking)</b> frees natural gas, and oil, from shale, whose pores are too tight for the gas to flow. A well is drilled down and then sideways along the shale. Fluid, about ${M.FLUID.water}% water, ${M.FLUID.sand}% sand and ${M.FLUID.chem}% chemicals (US DOE), is pumped down under high pressure to crack the rock; the sand props the cracks open, and gas flows up the well. A well uses a median of about ${F(M.FLUID.gallons / 1e6)} million gallons of water (EPA, 2016).</p>
      <p><b>Its risks.</b> Hydraulic fracturing can cause <b>groundwater contamination</b>: a faulty well casing or a surface spill lets methane, fracturing fluid or salty, metal-laden wastewater into aquifers. It also releases <b>volatile organic compounds</b> (VOCs) to the air from wells, equipment and the flowback water stored at the surface, adding to smog. Its wastewater, injected deep underground, has also triggered small earthquakes.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: 'Fracking and a power plant',
  },
  {
    kicker: '6.6', title: 'Nuclear power', sub: 'fission, radioactivity and half-life',
    body: `
      <p class="lede">A nuclear power plant makes steam from the heat of <b>fission</b>: atoms of uranium-235 splitting apart.</p>
      <p>The fuel is uranium oxide pellets stacked in <b>fuel rods</b>. When a neutron strikes a U-235 nucleus, the nucleus splits into two smaller nuclei (fission fragments), releases about ${M.FISSION.mev} MeV of energy as heat, and throws off two or three neutrons that can split more nuclei: a <b>chain reaction</b>. <b>Control rods</b> absorb neutrons; lowering them slows the reaction. Water carries the heat away to make steam, which spins a turbine and generator as in a fossil-fuel plant.</p>
      <p><b>Radioactivity.</b> An unstable (radioactive) nucleus loses energy by emitting radiation. The fragments are intensely radioactive, and U-235 itself decays slowly (half-life ${k(M.HALF.u235 / 1e6)} million years), so spent fuel stays dangerous for thousands of years and must be stored and isolated; no country yet has a permanent repository in use for it.</p>
      <p><b>Half-life</b> is the time for half of a radioactive sample to decay. After <i>n</i> half-lives the fraction left is (½)<sup><i>n</i></sup>. Cesium-137, a fission product, has a half-life of ${M.HALF.cs137} years:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Trade-offs.</b> Nuclear power is nonrenewable (uranium is mined), but it emits no air pollutants or CO<sub>2</sub> while running. It does release <b>thermal pollution</b>, warm water returned to rivers, and makes hazardous solid waste. It made ${M.US_ELEC.nuclear}% of US electricity in 2023 (EIA).</p>
      <table class="data">
        <tr><th>accident</th><th>where</th><th>year</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>At Three Mile Island a partial meltdown released a little radioactive gas. At Chernobyl a reactor exploded and burned, spreading radioactive fallout over Europe; a zone around it is still closed. At Fukushima an earthquake and tsunami knocked out cooling, three cores melted, and radioactive material reached the air and the Pacific.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: 'A reactor and a chain reaction',
  },
  {
    kicker: '6.7', title: 'Energy from biomass', sub: 'wood, charcoal, manure and ethanol',
    body: `
      <p class="lede"><b>Biomass</b> is fuel from living or recently living things: wood, charcoal, crop waste, dried manure, and liquid fuels made from crops.</p>
      <p><b>Burning biomass</b> gives heat at a low cost, and in many developing countries it is the main fuel for cooking and heating. But it releases <b>carbon dioxide, carbon monoxide, nitrogen oxides, particulates and volatile organic compounds</b>. Burned indoors on open fires, it is a leading cause of indoor air pollution. Cutting trees for fuel faster than they regrow causes <b>deforestation</b>.</p>
      <p><b>Ethanol</b> is made by fermenting the sugars in corn or sugarcane, then distilling. It can replace gasoline or be blended with it. The carbon in ethanol was taken from the air by the crop only months before, so burning it does not add new carbon to the atmosphere: the figure’s carbon (black) goes round a closed loop from air to corn to car and back.</p>
      <p>The catch is the <b>energy return on energy investment</b>. Growing, fertilizing, harvesting and distilling corn takes fossil energy (red), and that energy does add carbon. One study found corn ethanol held ${M.EROI} units of energy for each unit of fossil energy used to make it (USDA, 2002), a net gain of only ${Math.round(100 * (M.EROI - 1))}%. Ethanol from sugarcane does much better, since cane is richer in sugar and its waste fuels the distillery. Growing fuel crops also takes land, water and fertilizer from food.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: 'Corn ethanol',
  },
  {
    kicker: '6.8', title: 'Solar energy', sub: 'photovoltaic cells, active and passive solar',
    body: `
      <p class="lede">Sunlight can be turned directly into electricity, or captured as heat.</p>
      <p><b>Photovoltaic (PV) cells</b> turn light directly into electricity. A cell is two layers of silicon treated with different impurities (n-type and p-type). Light striking it knocks electrons loose at the junction between them, and the junction pushes them one way: round the outside circuit, through whatever it powers, and back. A good module converts about ${pct(M.PV.eff)} of the light: under full sun, ${k(M.PV.sun)} W per m², that is about ${Math.round(M.PV.eff * M.PV.sun)} W from each square meter. PV works only while the sun shines, so its output depends on latitude, season, weather and time of day.</p>
      <p><b>Active solar</b> systems use mechanical or electric equipment, such as pumps and fans, to collect and move the sun’s heat: rooftop collectors that warm water, or <b>concentrated solar power</b> plants whose mirrors focus sunlight to make steam.</p>
      <p><b>Passive solar</b> design captures heat without any equipment. The house in the figure, at ${M.LAT}° N, has large south-facing windows, a dense floor that soaks up heat by day and releases it at night (thermal mass), and an overhang. The noon sun stands ${F(M.NOON.winter)}° above the horizon at the winter solstice and ${F(M.NOON.summer)}° at the summer solstice (${M.LAT}° ∓ ${M.TILT}° from overhead):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>This overhang shades the window from any sun higher than ${Math.round(M.SHADE_ELEV)}°: low winter sun reaches the floor; high summer sun does not.</p>
      <p><b>Trade-offs.</b> Solar energy produces no air pollution or CO<sub>2</sub> while running and has a low environmental impact, but panels cost money, mining their metals has impacts, and large solar farms can disrupt desert ecosystems.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: 'A solar cell and a passive house',
  },
  {
    kicker: '6.9', title: 'Hydroelectric power', sub: 'dams, run-of-the-river and tides',
    body: `
      <p class="lede">Hydroelectric power turns the energy of moving water into electricity: the water spins a turbine, and the turbine turns a generator.</p>
      <p><b>Dams.</b> A dam across a river backs up a reservoir. Water falls from the reservoir through a pipe, the <b>penstock</b>, to turbines at the dam’s base: its potential energy becomes kinetic energy, then electricity. The height it falls is the <b>head</b>. Each cubic meter of water (${k(D.rho)} kg) falling ${D.h} m gives up</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>The model dam in the figure passes ${D.Q} m³ of water a second through turbines ${pct(D.eff)} efficient: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} per second ≈ ${Math.round(M.DAM_MW)} MW. China’s Three Gorges Dam, the largest, has ${k(M.THREE_GORGES_MW)} MW of turbines.</p>
      <p><b>Run-of-the-river</b> plants place turbines in the river’s own flow with little or no reservoir. <b>Tidal</b> power uses the flow of the tides, in and out of a bay or estuary, to turn turbines.</p>
      <p><b>Trade-offs.</b> Hydroelectric plants make no air pollution or waste while running and can follow demand by changing the flow. But dams are expensive to build. A reservoir floods land, valleys and towns; habitats are lost or changed; the dam blocks migrating fish such as salmon; and sediment that once fed the river downstream settles behind it.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: 'A hydroelectric dam',
  },
  {
    kicker: '6.10', title: 'Geothermal energy', sub: 'heat from Earth’s interior',
    body: `
      <p class="lede">Earth’s interior is hot, heated by the decay of radioactive elements and by heat left from the planet’s formation. Geothermal energy taps that heat.</p>
      <p><b>A geothermal power plant</b> draws water heated by hot rock up a production well. At the surface it flashes to steam, which spins a turbine and generator. The cooled water is pumped back down an injection well to be heated again, so the loop in the figure is closed. Where the hot rock is shallow, its heat can also warm buildings directly.</p>
      <p><b>Where it works.</b> Hot rock lies near the surface mostly at plate boundaries and hot spots: Iceland, New Zealand, the western United States, Kenya, Indonesia. Iceland, on the Mid-Atlantic Ridge, gets about ${M.ICELAND.elec}% of its electricity and about ${M.ICELAND.heat}% of its home heating from geothermal energy (National Energy Authority of Iceland, 2020).</p>
      <p><b>Trade-offs.</b> Geothermal energy is renewable as long as the water is reinjected and the rock is not cooled faster than it reheats. A plant emits far less CO<sub>2</sub> than a fossil-fuel plant and runs day and night. But drilling deep is expensive, and in most of the world the heat is too deep to reach cheaply. The hot water can release <b>hydrogen sulfide</b> (H<sub>2</sub>S), a toxic gas that smells of rotten eggs.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: 'A geothermal power plant',
  },
  {
    kicker: '6.11', title: 'Hydrogen fuel cell', sub: 'hydrogen and oxygen into water and electricity',
    body: `
      <p class="lede">A fuel cell combines hydrogen with oxygen from the air to make water, and releases the energy as electricity rather than as a flame.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>How it works.</b> At the <b>anode</b> a catalyst splits each H<sub>2</sub> into two protons (H<sup>+</sup>) and two electrons. The <b>membrane</b> between the electrodes lets only protons through, so the electrons must travel round the outside circuit, through a motor or lamp: that is the electric current. At the <b>cathode</b> the electrons, protons and oxygen combine into water. One cell gives about ${M.CELL.volts} V; a stack of them in series powers a car or a building.</p>
      <p><b>Trade-offs.</b> The only emission is water: no CO<sub>2</sub> or air pollutants at the point of use. But hydrogen is not a source of energy; it is a carrier, and making it takes energy. About ${M.H2_FROM_GAS}% of US hydrogen is made from natural gas, which releases CO<sub>2</sub> (US DOE). Hydrogen made by splitting water with electricity from wind or solar is clean, but costs more. Fuel cells and their catalysts are expensive, and hydrogen is hard to store and move.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: 'A hydrogen fuel cell',
  },
  {
    kicker: '6.12', title: 'Wind energy', sub: 'moving air spins a turbine',
    body: `
      <p class="lede">A wind turbine turns the kinetic energy of moving air into electricity. The wind spins the blades; the rotor turns a shaft, usually through a gearbox, and a generator in the <b>nacelle</b> converts that mechanical energy to electrical energy.</p>
      <p><b>The power curve.</b> Below its <b>cut-in</b> speed (${M.TURB.cutIn} m/s for the model ${M.TURB.P} MW turbine in the figure) a turbine makes nothing. Its output then climbs steeply, because the power in the wind grows as the cube of its speed: twice the wind speed carries 2<sup>3</sup> = 8 times the power. At its <b>rated</b> speed (${M.TURB.rated} m/s) it reaches full power and holds there. Above <b>cut-out</b> (${M.TURB.cutOut} m/s) it stops to protect itself.</p>
      <p>Turbines go where winds are strong and steady: open plains, ridges and offshore. Wind made ${M.US_WIND}% of US electricity in 2023 (EIA).</p>
      <p><b>Trade-offs.</b> Wind is renewable and clean: no fuel, no air pollution, no CO<sub>2</sub> while running, and farmland under the turbines can still be farmed. But it is intermittent, it needs land and transmission lines, and birds and bats are killed when they fly into the spinning blades. Some people object to the noise and the view.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: 'A wind turbine and its power curve',
  },
  {
    kicker: '6.13', title: 'Energy conservation', sub: 'the cheapest energy is the energy not used',
    body: `
      <p class="lede">Using less energy for the same result saves money and cuts pollution from every source at once.</p>
      <p><b>At home.</b> A house loses heat through its walls, roof and windows at a rate proportional to the difference between inside and outside temperature. Turning the thermostat down, especially at night or while away, shrinks that difference (the red arrows in the figure). In the model house, with ${H.out} °C outside, setting the thermostat back from ${H.day} °C to ${H.night} °C for ${H.hours} hours saves</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>of the energy used for heating.</p>
      <p>Other steps: insulation and sealed windows, using less hot water, energy-efficient appliances, and conservation landscaping (shade trees on the sunny side, a windbreak on the windy side).</p>
      <p><b>Lighting.</b> An incandescent bulb turns about ${pct(M.INC_HEAT)} of its energy into heat. An LED gives the same light from ${B.led} W instead of ${B.inc} W. Used ${B.hours} hours a day for a year:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>At $${F(B.price, 2)} per kWh (the US average, 2023, EIA) that is $${F(incKwh * B.price, 2)} against $${F(ledKwh * B.price, 2)} a year for one bulb.</p>
      <p><b>On a large scale.</b> Raise vehicles’ fuel economy; switch to battery-electric and hybrid vehicles; expand public transportation; and build green buildings, with good insulation, passive solar design, efficient heating and cooling, and green roofs.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: 'Saving heat and light',
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: 'Rock over a coal seam, reached by a mine shaft.', facts: () => [] },
  seam: { text: 'Coal: a fixed stock that took millions of years to form. Every block mined leaves less.', facts: s => [['blocks left', `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: 'Coal on its way up the shaft, to be burned in decades. It will not be replaced on any human time scale: nonrenewable.', facts: s => [['mined this loop', `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: 'A woodlot is renewable but depletable: it lasts only if trees are cut no faster than they regrow. Here one is felled each time another has grown back.', facts: s => [['trees fully grown', `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: 'Sunlight is nondepletable: a solar panel using it leaves no less for anyone else, or for tomorrow.', facts: () => [] },
  developed: { text: 'The United States and Germany use far more energy per person than developing countries, though their use has fallen since 2000.', facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: 'China and India: as they industrialize, their energy use per person climbs, mostly from coal.', facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: 'The world average in 2023: total primary energy divided by everyone alive.', facts: () => [['per person', `${M.WORLD_GJ} GJ`]] },
  mix: { text: 'The world’s primary energy in 2023, by source, to scale. Oil, coal and gas (the dark blocks) dominate.', facts: () => [['total', `${M.MIX_TOTAL} EJ`], ['fossil fuels', pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: 'Dead plants piling up in a swamp, where waterlogged mud keeps out oxygen.', peat: 'Peat: partly decomposed plant matter. It can be cut, dried and burned.', lignite: 'Lignite: soft brown coal, still wet; the lowest rank and least heat per kilogram.', sub: 'Subbituminous coal: more carbon, less water than lignite.', bit: 'Bituminous coal: buried deeper and hotter; much of the world’s electricity comes from it.', anth: 'Anthracite: the hardest coal, most carbon, most heat per kilogram, and the rarest.' }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', 'not coal yet']] }])),
  burial: { text: 'Deeper burial means more heat (red) and more weight of rock above (gray). Together they drive off water and concentrate carbon.', facts: s => [['this layer', rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: 'Carbon content of each coal as mined, per cent by mass (EIA). The ranges overlap little: rank tracks carbon.', facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: 'Old crystalline rock beneath the sediments: no oil forms in it.', facts: () => [] },
  source: { text: 'Shale rich in buried plankton. Cooked at depth for millions of years, its organic matter becomes oil and gas.', facts: () => [] },
  reservoir: { text: 'Sandstone with connected pores, like a sponge: oil and gas can move through it and collect in it.', facts: () => [] },
  cap: { text: 'An impermeable layer (shale or salt) that seals the reservoir. Without it the oil would rise to the surface and be lost.', facts: () => [] },
  over: { text: 'Younger rock laid down on top, later folded with the layers beneath into an arch: an anticline.', facts: () => [] },
  pool: { text: 'The trap: oil and gas held under the cap rock at the crest of the fold, floating on water, gas above oil.', facts: () => [['oil', `world’s largest proved reserves: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: 'A well drilled into the crest of the trap reaches the gas and oil.', facts: () => [] },
  migrate: { text: 'Oil and gas are lighter than the water in the rock’s pores, so they rise, up through the sandstone and along the fold to its highest point.', facts: () => [] },
  soil5: { text: 'Soil and loose rock at the surface.', facts: () => [] },
  aquifer: { text: 'An aquifer: rock holding groundwater, often a town’s drinking water. A well casing passes through it.', facts: () => [] },
  rock5: { text: 'In a real gas field the shale lies thousands of meters down, far below the aquifer.', facts: () => [] },
  shale: { text: 'Shale holds gas in tiny pores that do not connect, so the gas cannot flow to an ordinary well.', facts: () => [] },
  frackwell: { text: 'The well turns from vertical to horizontal to run for kilometers along the thin shale layer. Fluid is pumped down it under high pressure.', facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: 'The pressure cracks the shale; sand in the fluid props the cracks open so gas can flow out.', facts: () => [['fluid', `${M.FLUID.water}% water, ${M.FLUID.sand}% sand, ${M.FLUID.chem}% chemicals`]] },
  gasflow: { text: 'Natural gas (methane) flowing up the well and along the pipeline to be burned.', facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: 'Groundwater contamination where a casing leaks into the aquifer; volatile organic compounds escaping from wells and from the flowback water stored at the surface.', facts: () => [] },
  plant5: { text: 'Gas burns under the boiler; steam spins the turbine and generator; the steam is condensed and pumped back. About two-thirds of the fuel’s energy leaves as waste heat.', facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: 'The steel reactor vessel. Water flowing through the core carries heat out to make steam, and slows the neutrons so they split U-235 more readily.', facts: () => [] },
  fuel: { text: 'Fuel rods: stacks of uranium oxide pellets, enriched to a few per cent U-235.', facts: () => [['U-235 half-life', `${k(M.HALF.u235 / 1e6)} million yr`]] },
  control: { text: 'Control rods absorb neutrons. Lowered into the core they slow the chain reaction; raised, they let it speed up.', facts: () => [] },
  fission: { text: 'A neutron strikes U-235; the nucleus splits into two fragments and releases energy and neutrons.', facts: () => [['energy per fission', `about ${M.FISSION.mev} MeV`], ['neutrons released', '2 or 3']] },
  neutrons: { text: 'Each fission frees two or three neutrons. One goes on to split another nucleus; the others are absorbed, here by a control rod, or escape.', facts: () => [] },
  decay: { text: `Cesium-137 from spent fuel: half of it decays every ${M.HALF.cs137} years.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: 'Corn takes in CO₂ by photosynthesis as it grows.', facts: () => [] },
  ethanol: { text: 'Yeast ferments the corn’s sugar to ethanol; distillation, which takes much heat, separates it from the water.', facts: () => [] },
  car: { text: 'An engine burning ethanol returns CO₂ to the air, the same carbon the corn took in.', facts: () => [] },
  air7: { text: 'The atmosphere: carbon leaves it for the corn and returns from the car.', facts: () => [] },
  cloop: { text: 'The carbon in ethanol goes round a closed loop, so burning it adds no new carbon to the air.', facts: () => [] },
  fossil7: { text: 'The fossil energy used to farm and distil: diesel, fertilizer made from natural gas, heat for the stills. This carbon is new to the air.', facts: () => [['energy out per unit in', `${M.EROI}`]] },
  eroi: { text: 'Energy return on energy investment for corn ethanol (USDA, 2002): low, so the net gain is small.', facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: 'Two layers of silicon, n-type on p-type. Light frees electrons at the junction between them and the junction pushes them out into the circuit.', facts: () => [['efficiency', pct(M.PV.eff)], ['full sun', `${k(M.PV.sun)} W/m²`]] },
  photons: { text: 'Sunlight arriving as photons. Each one absorbed can free an electron.', facts: () => [] },
  current: { text: 'Electrons driven round the circuit, through the lamp, and back into the cell: direct current.', facts: () => [] },
  house8: { text: 'A passive solar house: south-facing glass, a dense floor that stores heat, and no pumps or fans.', facts: s => [['sunlight on the floor', M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? 'no, shaded' : 'yes']] },
  overhang: { text: 'Sized so the high summer sun misses the window while the low winter sun shines in under it.', facts: () => [['shades the sun above', `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `The noon sun at ${M.LAT}° N moves between ${F(M.NOON.winter)}° above the horizon at the winter solstice and ${F(M.NOON.summer)}° at the summer solstice.`, facts: s => [['noon elevation', `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: 'A concrete dam holds back the river and raises the water level, so the water has farther to fall.', facts: () => [['head', `${D.h} m`]] },
  lake9: { text: 'The reservoir floods the valley behind the dam: habitat lost, fish migration blocked, sediment trapped.', facts: () => [] },
  hturb: { text: 'Falling water spins the turbine; its shaft turns the generator above.', facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: 'The penstock carries water from the reservoir down through the dam. Its potential energy becomes kinetic energy.', facts: () => [['energy per m³', `${k(M.J_PER_M3)} J`]] },
  crust10: { text: 'The crust over the hot zone.', facts: () => [] },
  hot: { text: 'Hot rock heated from below by magma, near a plate boundary or hot spot.', facts: () => [] },
  geowells: { text: 'Cold water (blue) goes down the injection well, is heated in the hot rock, and comes up the production well as steam and hot water (red).', facts: () => [] },
  geoplant: { text: 'The steam spins a turbine and generator; it is then cooled and pumped back down.', facts: () => [['Iceland’s electricity from geothermal', `about ${M.ICELAND.elec}%`]] },
  h2s: { text: 'Hydrogen sulfide from the deep water: toxic, and it smells of rotten eggs.', facts: () => [] },
  anode: { text: 'At the anode a catalyst splits H₂ into protons and electrons.', facts: () => [] },
  cathode: { text: 'At the cathode oxygen, protons and electrons combine into water.', facts: () => [] },
  membrane: { text: 'The proton-exchange membrane passes protons but not electrons, forcing the electrons round the outside circuit.', facts: () => [] },
  circuit: { text: 'The external circuit: electrons flowing from anode to cathode through the load are the electricity.', facts: () => [['per cell', `about ${M.CELL.volts} V`]] },
  h2: { text: 'Hydrogen gas, the fuel. Most of it today is made from natural gas.', facts: () => [['US hydrogen from natural gas', `about ${M.H2_FROM_GAS}%`]] },
  o2: { text: 'Oxygen from the air.', facts: () => [] },
  protons: { text: 'Protons (H⁺) crossing the membrane from anode to cathode.', facts: () => [['product', 'water only']] },
  tower: { text: 'A tall tower lifts the rotor into faster, steadier wind.', facts: () => [] },
  nacelle: { text: 'The nacelle holds the gearbox, which speeds up the slow rotor, and the generator, which turns rotation into electricity.', facts: () => [] },
  rotor: { text: 'The blades catch the wind’s kinetic energy and turn the rotor.', facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: 'Moving air. The power it carries grows as the cube of its speed.', facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: 'Output against wind speed for a model 3 MW turbine: nothing below cut-in, a steep cubic rise, flat at rated power, off above cut-out.', facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: 'A house in winter. Every watt of heat leaking out must be replaced by the heater.', facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: 'The furnace burns fuel (or a heat pump uses electricity) to replace the heat lost.', facts: () => [] },
  thermostat: { text: `Set to ${H.day} °C by day and ${H.night} °C for ${H.hours} hours at night.`, facts: s => [['set to', `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: 'Heat flows out through walls, roof and windows in proportion to the inside−outside difference. A lower setting means shorter arrows.', facts: s => [['loss vs daytime', pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: 'Two bulbs giving the same light. The LED uses a fraction of the power.', facts: () => [['incandescent, a year', `${F(incKwh)} kWh`], ['LED, a year', `${F(ledKwh)} kWh`]] },
  bulbheat: { text: 'Most of an incandescent bulb’s energy leaves as heat, not light.', facts: () => [['as heat', `about ${pct(M.INC_HEAT)}`]] },
};
