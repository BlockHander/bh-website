// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Global change', sub: 'ozone, the greenhouse effect and biodiversity loss',
    body: `
      <p class="lede">People now change the whole planet: the gases in the air, the temperature of the oceans, which species live where and which survive.</p>
      <p>The figure shows the change at the center of this unit. Sunlight (blue) passes through the air and warms the ground. The warm ground radiates infrared (red). Nitrogen and oxygen let it through, but a few gases, carbon dioxide, water vapor, methane, nitrous oxide, absorb it and send some of it back down. Adding more of those gases keeps more heat near the surface.</p>
      <p>The unit runs in three parts. First the ozone layer: how chlorine from CFCs thinned it, and how a treaty is letting it heal. Then the greenhouse effect and the climate change that follows from more greenhouse gases, with what it does to the oceans: warming and acidification. Last, the loss of biodiversity: invasive species, endangered species and the human pressures behind both.</p>
      <p>Global change is the heaviest unit on the AP exam, 15–20% of the multiple-choice weight, and it often supplies the data for a free-response question.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: 'The greenhouse effect',
  },
  {
    kicker: '9.1', title: 'Stratospheric ozone depletion', sub: 'how one chlorine atom destroys thousands of ozone molecules',
    body: `
      <p class="lede">Ozone (O<sub>3</sub>) in the stratosphere, about ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km up, absorbs most of the Sun’s ultraviolet radiation before it reaches the ground.</p>
      <p><b>Why it matters.</b> UV-B damages DNA. More of it at the surface means more skin cancer and cataracts in people, and harm to crops and to phytoplankton, the base of ocean food webs. (Ozone near the ground is different: there it is a pollutant in photochemical smog.)</p>
      <p><b>The cause.</b> Chlorofluorocarbons (CFCs) were used as refrigerants, aerosol propellants and in making foam. They are so stable that they last decades in the lower air and drift up into the stratosphere. There, strong UV breaks a C–Cl bond and frees a chlorine atom.</p>
      <p><b>The figure.</b> The freed chlorine (red) pulls one oxygen atom off an ozone molecule, leaving O<sub>2</sub>. The chlorine monoxide then meets a free oxygen atom; the two oxygens leave together as O<sub>2</sub>, and the chlorine is free again:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Add the two steps and the chlorine cancels: net, O<sub>3</sub> + O → 2O<sub>2</sub>. Chlorine is a <b>catalyst</b>, used and returned, so one atom can destroy over ${k(M.OZONE.perCl)} ozone molecules before it is locked away. Bromine (from halons and methyl bromide) does the same.</p>
      <p><b>The ozone hole.</b> Thinning is worst over Antarctica each spring (September–October). In the polar winter, polar stratospheric clouds form, and reactions on their ice crystals release chlorine; when sunlight returns in spring, the cycle runs fast.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: 'The chlorine catalytic cycle',
  },
  {
    kicker: '9.2', title: 'Reducing ozone depletion', sub: 'the Montreal Protocol and the replacements for CFCs',
    body: `
      <p class="lede">Ozone depletion is being reversed by replacing the chemicals that cause it with ones that carry no chlorine or bromine.</p>
      <p><b>The Montreal Protocol</b> (${M.MONTREAL}) phased out the production of CFCs, halons, carbon tetrachloride and other ozone-depleting substances. Every country in the UN has ratified it. Because CFCs last decades in the air, the ozone layer heals slowly: the 2022 WMO/UNEP assessment projects a return to 1980 levels around ${M.RECOVER.rest} for most of the world, ${M.RECOVER.arctic} over the Arctic and ${M.RECOVER.antarctic} over Antarctica.</p>
      <p><b>The figure.</b> The same UV strikes two refrigerants. CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) gives up a chlorine atom, which can start the cycle of 9.1. Its replacement HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>) has no chlorine at all, so it cannot destroy ozone.</p>
      <p><b>The catch.</b> Hydrofluorocarbons (HFCs) are strong greenhouse gases. Over 100 years one kilogram of HFC-134a traps ${k(M.gwp('hfc'))} times as much heat as a kilogram of CO<sub>2</sub> (CFC-12: ${k(M.gwp('cfc12'))} times). The Kigali Amendment (${M.KIGALI}) to the Montreal Protocol phases HFCs down in turn, toward refrigerants with low warming potential.</p>
      <p>Other fixes: recovering refrigerant from old refrigerators and air conditioners instead of venting it, and using propellants and foams that need no halocarbons.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: 'A CFC and its replacement',
  },
  {
    kicker: '9.3', title: 'The greenhouse effect', sub: 'why Earth is warm enough for life',
    body: `
      <p class="lede">Greenhouse gases absorb the infrared radiation Earth’s surface gives off and re-emit it in all directions, some back down, so the surface stays warmer than it would otherwise be.</p>
      <p><b>The energy flows.</b> Sunlight is mostly visible light, which passes through the air. On average ${BU.incoming} W/m² arrives at the top of the atmosphere; ${BU.reflected} is reflected by clouds, ice and the ground, ${BU.absAtm} is absorbed by the air and ${BU.absSurface} by the surface. The warm surface radiates ${BU.surfaceIR} W/m² of infrared. Most of it is absorbed by greenhouse gases and clouds, which send ${BU.backIR} W/m² back down (Trenberth, Fasullo and Kiehl, 2009).</p>
      <p><b>Without it</b>, a planet absorbing ${pct(1 - M.ALBEDO)} of sunlight would balance where it radiates as much as it absorbs:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>that is, ${F(M.T_BARE_C, 0)} °C, with <i>S</i><sub>0</sub> = ${M.S0} W/m² the sunlight arriving at Earth’s distance, <i>α</i> = ${F(M.ALBEDO, 1)} the share reflected, and <i>σ</i> the Stefan–Boltzmann constant.</p>
      <p>Earth’s actual mean surface temperature is about ${M.T_MEAN_C} °C. The natural greenhouse effect makes it about ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C warmer: warm enough for liquid water and life.</p>
      <p><b>The gases.</b> The main greenhouse gases are carbon dioxide, methane, water vapor, nitrous oxide and CFCs. Water vapor is the most abundant, but it stays in the air only about nine days and its amount follows temperature, so it amplifies warming rather than starting it.</p>
      <p><b>Global warming potential</b> (GWP) compares how much heat a kilogram of a gas traps over 100 years with a kilogram of CO<sub>2</sub>. It depends on how strongly the gas absorbs infrared and how long it lasts.</p>
      <table class="data">
        <tr><th>gas</th><th>GWP (100 yr)</th><th>lifetime</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Older sources give methane 25 and nitrous oxide 298.) CO<sub>2</sub> has the lowest GWP, but people release so much of it that it causes most of the added warming.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: 'Greenhouse gases and infrared',
  },
  {
    kicker: '9.4', title: 'Increases in the greenhouse gases', sub: 'the Keeling curve and where the gases come from',
    body: `
      <p class="lede">Since the Industrial Revolution, burning fossil fuels, clearing forests and farming have raised the concentration of every major greenhouse gas.</p>
      <p><b>The Keeling curve.</b> Charles David Keeling began measuring CO<sub>2</sub> on Mauna Loa, Hawaii, in 1958. The annual mean rose from ${M.co2Year(M.CO2_Y0)} ppm in ${M.CO2_Y0} to ${M.co2Year(M.CO2_Y1)} ppm in ${M.CO2_Y1} (NOAA), a percent change of</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>The rise is speeding up: ${F(M.RATE_FIRST)} ppm per year in the 1960s, ${F(M.RATE_LAST)} ppm per year from ${M.CO2_Y1 - 10} to ${M.CO2_Y1}.</p>
      <p><b>The yearly zigzag.</b> Each year the curve peaks in May and bottoms out in September, a swing of about ${F(M.SEASON_SWING, 0)} ppm (2015–2024 average). Most land and its forests are in the Northern Hemisphere: in its summer, photosynthesis takes CO<sub>2</sub> out of the air faster than respiration and decay return it; in winter the balance reverses.</p>
      <table class="data">
        <tr><th>gas</th><th>1750</th><th>${M.CO2_Y1}</th><th>main human sources</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, global means except CO<sub>2</sub>, which is Mauna Loa.) Since 1750, CO<sub>2</sub> is up ${pct(G[0].now / G[0].pre - 1)}, methane ${pct(G[1].now / G[1].pre - 1)} and nitrous oxide ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p><b>Natural sources</b> exist too: volcanoes and respiration (CO<sub>2</sub>), wetlands and termites (methane), and soil bacteria (N<sub>2</sub>O). Ice cores show that for 800,000 years before industry, CO<sub>2</sub> stayed between about 180 and 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: 'The Keeling curve',
  },
  {
    kicker: '9.5', title: 'Global climate change', sub: 'a warming planet and what follows from it',
    body: `
      <p class="lede">Earth’s climate has changed throughout its history, but the warming since the late 1800s is happening far faster than past natural changes, and it tracks the rise in greenhouse gases.</p>
      <p><b>The record.</b> The bars are NASA’s global average temperature, each year compared with the 1951–1980 mean. The warmest year on record is ${M.WARMEST}, at ${sgn(M.tempYear(M.WARMEST))} °C; compared with 1880–1900, that is about ${F(M.WARM_VS_EARLY, 1)} °C warmer. Single years wobble (El Niño years run warm), but every decade since the 1970s has been warmer than the one before.</p>
      <p><b>Effects.</b></p>
      <p>• <b>Sea level rises</b> as seawater expands when it warms and as glaciers and ice sheets melt, flooding coastal wetlands and displacing coastal populations.</p>
      <p>• <b>Weather becomes more extreme:</b> more heat waves, more intense droughts and heavier downpours; stronger storms.</p>
      <p>• <b>Species shift</b> toward the poles and up mountains, and seasonal timing (flowering, migration) changes. Disease vectors such as mosquitoes spread to new places.</p>
      <p>• <b>The poles warm fastest.</b> Melting sea ice exposes dark ocean, which absorbs more sunlight and warms further: a <b>positive feedback loop</b>. Thawing permafrost releases CO<sub>2</sub> and methane, another one.</p>
      <p>• <b>Ocean circulation</b> may slow as fresh meltwater dilutes the cold, salty water that sinks to drive the thermohaline circulation.</p>
      <p><b>Evidence of past climates</b> comes from ice cores (air bubbles hold old atmosphere; oxygen isotopes record temperature), tree rings, and sediments.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: 'The global temperature record',
  },
  {
    kicker: '9.6', title: 'Ocean warming', sub: 'where most of the extra heat goes',
    body: `
      <p class="lede">The ocean has taken up about ${pct(M.OCEAN_HEAT)} of the extra heat trapped by greenhouse gases since 1971 (IPCC, 2021).</p>
      <p><b>Coral bleaching.</b> Reef-building corals are animals that live in partnership with algae, <b>zooxanthellae</b>, in their tissues. The algae photosynthesize and give the coral sugar; the coral gives them shelter and nutrients (a mutualism). When the water stays about 1 °C above the warmest usual month, the stressed coral expels its algae and turns white. If the heat passes quickly, algae can return over weeks to months; if it lasts, the coral starves and dies, and the reef’s many species lose their habitat.</p>
      <p><b>The figure.</b> A polyp on a hypothetical reef whose warmest month averages ${M.REEF.mmm} °C. As the water passes ${M.BLEACH_AT} °C the algae (blue) leave and the polyp pales; as it cools they come back.</p>
      <p><b>Other effects of warmer water.</b></p>
      <p>• Warm water holds less dissolved oxygen, so fish and other animals have less to breathe.</p>
      <p>• Species move toward the poles or into deeper water; those that cannot move, or whose prey moves, decline.</p>
      <p>• Water expands as it warms, raising sea level.</p>
      <p>• Sea ice shrinks, taking habitat from species that hunt or breed on it, such as polar bears and seals.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: 'A coral bleaching',
  },
  {
    kicker: '9.7', title: 'Ocean acidification', sub: 'CO₂ dissolving into seawater',
    body: `
      <p class="lede">The ocean absorbs about a quarter of the CO<sub>2</sub> people release. That slows warming, but it makes seawater more acidic.</p>
      <p><b>The chemistry.</b> CO<sub>2</sub> dissolves and reacts with water to form carbonic acid, which releases a hydrogen ion:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>More H<sup>+</sup> means lower pH. Surface ocean pH has fallen from about ${M.PH.pre} before industry to about ${M.PH.now} today (IPCC, 2021). The pH scale is logarithmic, so</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>about ${pct(M.H_FACTOR - 1)} more hydrogen ions (often rounded to 30%).</p>
      <p><b>Why shells suffer.</b> In the figure, the hydrogen ion (red) combines with a carbonate ion, turning it into bicarbonate:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>Corals, clams, oysters, sea urchins and some plankton build their shells and skeletons of calcium carbonate, CaCO<sub>3</sub>, from Ca<sup>2+</sup> and CO<sub>3</sub><sup>2−</sup>. With less carbonate in the water, building shells costs more energy, and in water acidic enough existing shells dissolve. Since these animals underpin many marine food webs, and coral reefs shelter about a quarter of marine species, the loss spreads.</p>
      <p>Acidification is caused by more CO<sub>2</sub> in the air, mainly from burning fossil fuels; the only lasting fix is to emit less.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: 'Carbonic acid and carbonate',
  },
  {
    kicker: '9.8', title: 'Invasive species', sub: 'introduced species that spread and take over',
    body: `
      <p class="lede">An invasive species is one that people have moved, on purpose or by accident, to a place where it spreads quickly and harms native species, ecosystems or the economy.</p>
      <p><b>Why they succeed.</b> Invaders are often <b>generalists</b> and <b>r-selected</b>: they eat many things, tolerate many conditions, and reproduce early and often. In the new place they have left behind the predators, parasites and competitors that held them in check at home. They outcompete or eat natives and can change the habitat itself.</p>
      <p><b>The figure</b> (hypothetical): an invader arrives at a port and spreads outward, patch by patch. Its spread follows an S-shaped curve: a lag while few individuals establish, then rapid spread, then leveling off as it fills the available habitat. This is why <b>early detection and rapid response</b> matter most: control is cheapest while the population is small.</p>
      <table class="data">
        <tr><th>invader</th><th>how it arrived</th><th>harm</th></tr>
        <tr><td>zebra mussel</td><td>ships’ ballast water, Great Lakes, 1980s</td><td>filters out plankton, clogs water intake pipes, smothers native mussels</td></tr>
        <tr><td>kudzu</td><td>planted in the US South to control erosion</td><td>grows over and shades out native trees</td></tr>
        <tr><td>Asian carp</td><td>brought in to clean aquaculture ponds</td><td>outcompete native fish for plankton</td></tr>
        <tr><td>emerald ash borer</td><td>in wood packing material</td><td>has killed hundreds of millions of ash trees</td></tr>
        <tr><td>cane toad</td><td>released in Australia to control beetles</td><td>poisons native predators that eat it</td></tr>
      </table>
      <p><b>Control.</b> Inspecting and cleaning ballast water, boats and cargo; removing invaders by hand, trapping or herbicide; and, with care, introducing a natural predator (biological control), which can itself become invasive, as the cane toad did.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: 'An invader spreading',
  },
  {
    kicker: '9.9', title: 'Endangered species', sub: 'which species are at risk, and how they are protected',
    body: `
      <p class="lede">A species is endangered when it is at risk of extinction across all or much of its range; threatened, when it is likely to become endangered.</p>
      <p><b>Who is at risk.</b> Species with a specialized diet or habitat, a small range, a low reproductive rate (K-selected species such as large mammals and birds), or large territories are hit hardest. So are species that people value as food, trophies or medicine.</p>
      <p><b>The causes</b> are mostly habitat loss, followed by invasive species, overharvesting (including poaching), pollution and climate change.</p>
      <p><b>Protection.</b></p>
      <p>• The <b>Endangered Species Act</b> (US, 1973) lists endangered and threatened species, forbids harming them, and protects their critical habitat.</p>
      <p>• <b>CITES</b> (1973, international) controls trade in endangered species and their parts, such as ivory.</p>
      <p>• Protected areas, captive breeding and reintroduction, and habitat restoration.</p>
      <p><b>The figure: the bald eagle.</b> DDT sprayed on crops biomagnified up food chains, and eagles with high levels laid thin-shelled eggs that broke. By ${M.EAGLE[0][0]} only ${k(M.EAGLE[0][1])} nesting pairs were known in the lower 48 states. After the US banned DDT in 1972 and the eagle was protected under the Endangered Species Act, numbers recovered: ${k(M.EAGLE[1][1])} pairs by ${M.EAGLE[1][0]}, ${Math.round(M.EAGLE_X)} times as many, when it was removed from the list (US Fish and Wildlife Service). A ${M.EAGLE[2][0]} aerial survey estimated ${k(M.EAGLE[2][1])} pairs. The bars are on a log scale: each gridline is ten times the one below.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: 'The bald eagle’s recovery',
  },
  {
    kicker: '9.10', title: 'Human impacts on biodiversity', sub: 'habitat loss, fragmentation and how to slow them',
    body: `
      <p class="lede">The main threats to biodiversity are summed up as <b>HIPPCO</b>: Habitat destruction, Invasive species, Population growth, Pollution, Climate change and Overexploitation.</p>
      <p><b>Habitat fragmentation.</b> Roads, farms, logging and cities break large habitats into small, isolated patches. Each cut adds edge. Near an edge there is more light, wind and drying, and more predators, parasites and invasive species; species that need deep forest interior cannot live there.</p>
      <p><b>The figure</b> (hypothetical): a ${Fr.L} km × ${Fr.L} km forest, ${M.AREA} km², where edge effects reach ${Fr.d} km in. Whole, its interior is (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Two roads cut it into four ${Fr.L / 2} km squares, each with interior (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>The roads take almost no area, yet ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% of the interior habitat is gone. Small, isolated patches also hold small populations, which lose genetic diversity and are easily wiped out (island biogeography, 2.3).</p>
      <p><b>Other pressures.</b> Overexploitation (overfishing, poaching, the pet trade); pollution; climate change shifting habitats faster than species can follow; and domestication and monoculture farming that narrow the genetic diversity of crops and livestock.</p>
      <p><b>Ways to slow the loss.</b> Protecting large reserves; <b>habitat corridors</b> that link patches so animals can move and populations mix; wildlife crossings over and under roads; restoring lost habitat; and sustainable land use, such as selective logging instead of clearcutting.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: 'Edge and interior habitat',
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: 'The surface absorbs sunlight and, being warm, radiates infrared. The warmer it is, the more it radiates.', facts: () => [['sunlight absorbed', `${BU.absSurface} W/m²`], ['infrared given off', `${BU.surfaceIR} W/m²`]] },
  atmos: { text: 'Nitrogen and oxygen, 99% of dry air, barely absorb infrared. The greenhouse effect comes from the few gases that do.', facts: () => [['sunlight it absorbs', `${BU.absAtm} W/m²`]] },
  ghg: { text: 'Molecules of three or more atoms (CO₂, H₂O, CH₄, N₂O) vibrate when they absorb infrared, then re-emit it in a random direction: up to space or back down.', facts: () => [['GWP of methane', `${M.gwp('ch4')}`], ['GWP of nitrous oxide', `${M.gwp('n2o')}`]] },
  sun: { text: 'Sunlight is mostly visible light, which the air lets through. About 30% is reflected; the rest warms the air and the ground.', facts: () => [['arriving, average', `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: 'The surface radiates infrared. Some escapes to space through gaps where no gas absorbs; most is caught in the atmosphere. (The lanes in the figure are schematic.)', facts: () => [['from the surface', `${BU.surfaceIR} W/m²`], ['leaving to space', `${BU.outIR} W/m²`]] },
  back: { text: 'Infrared re-emitted downward by greenhouse gases and clouds: the greenhouse effect. More greenhouse gas, more of it.', facts: () => [['back to the surface', `${BU.backIR} W/m²`], ['surface, without it', `${F(M.T_BARE_C, 0)} °C`], ['surface, with it', `about ${M.T_MEAN_C} °C`]] },
  cfc: { text: 'CFC-11 (CFCl₃), once used in aerosol cans and foam. It is unreactive in the lower air, so it survives long enough to reach the stratosphere.', facts: () => [['chlorine atoms', '3']] },
  uv: { text: 'Strong ultraviolet (UV-C), present only high in the stratosphere, has enough energy to break a carbon–chlorine bond.', facts: () => [] },
  cl: { text: 'Free chlorine. It takes an oxygen from O₃, then gives it to a free O atom as O₂, and is ready to start again: a catalyst.', facts: s => [['step', M.ozStep(s.c)], ['O₃ destroyed per Cl', `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: 'Ozone absorbs UV-B and UV-C, shielding life on the ground from DNA damage.', facts: () => [['layer', `${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km up`]] },
  oatom: { text: 'Free oxygen atoms are made in the stratosphere when UV splits O₂ and O₃. ClO meets one and gives up its oxygen to it.', facts: () => [] },
  cfc12: { text: 'CFC-12 (CCl₂F₂), once the usual refrigerant in refrigerators and car air conditioners.', facts: () => [['GWP (100 yr)', k(M.gwp('cfc12'))], ['banned under', `the Montreal Protocol, ${M.MONTREAL}`]] },
  hfc: { text: 'HFC-134a has only carbon, hydrogen and fluorine. No chlorine, so no ozone loss; but it traps heat strongly.', facts: () => [['GWP (100 yr)', k(M.gwp('hfc'))], ['phased down under', `the Kigali Amendment, ${M.KIGALI}`]] },
  freecl: { text: 'Each chlorine freed from a CFC can destroy many thousands of ozone molecules.', facts: () => [] },
  uv2: { text: 'The same ultraviolet light reaches both molecules; only the one with chlorine releases an ozone destroyer.', facts: () => [] },
  keel: { text: 'Monthly CO₂ at Mauna Loa: the annual means (NOAA, 1959–2025) with the average seasonal cycle of 2015–2024 laid on top.', facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: 'The annual mean. It rises faster every decade.', facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: 'Years warmer than the 1951–1980 average (NASA GISTEMP v4). Since 1980 nearly every year is.', facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: 'Years cooler than the 1951–1980 average. They are almost all before 1980.', facts: () => [] },
  zero: { text: 'The 1951–1980 mean global temperature, the baseline NASA measures each year from.', facts: () => [] },
  skeleton: { text: 'Coral polyps build their skeletons of calcium carbonate. Layer on layer, over centuries, they make the reef.', facts: () => [] },
  polyp: { text: 'A coral polyp, an animal related to jellyfish. Its color comes mostly from the algae in its tissue; without them it is white.', facts: s => [['algae left', pct(1 - M.expelled(T(s)))]] },
  algae: { text: 'Zooxanthellae: photosynthetic algae that give the coral most of its food. Heat-stressed, the coral expels them.', facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `A hypothetical reef whose warmest month averages ${M.REEF.mmm} °C. Bleaching starts about 1 °C above that.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: 'Seawater takes up CO₂ from the air. The more CO₂ in the air, the more dissolves.', facts: () => [['pH before industry', `about ${M.PH.pre}`], ['pH now', `about ${M.PH.now}`]] },
  shell: { text: 'Shells and skeletons of calcium carbonate are built from Ca²⁺ and CO₃²⁻. Fewer carbonate ions make building harder.', facts: () => [] },
  co2in: { text: 'A CO₂ molecule from the air. With water it forms carbonic acid, H₂CO₃.', facts: s => [['step', M.acStep(s.c)]] },
  water: { text: 'Water joins the CO₂ to make carbonic acid; its oxygen becomes the acid’s third oxygen.', facts: () => [] },
  hion: { text: 'The hydrogen ion released by carbonic acid. It lowers the pH, and it captures carbonate ions.', facts: s => [['step', M.acStep(s.c)], ['H⁺ since industry', `up about ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: 'A carbonate ion, on its way to a shell, until a hydrogen ion turns it into bicarbonate, which shells cannot use.', facts: () => [] },
  land: { text: 'A landscape of native habitat (hypothetical), divided into patches to follow the spread.', facts: s => [['patches invaded', `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: 'Most invasions start where goods and people arrive: ports, roads, gardens and pet shops.', facts: () => [] },
  natives: { text: 'Native species shrink where the invader takes over their space, light, food or water.', facts: () => [] },
  invader: { text: 'The invader: fast-reproducing and free of its natural enemies, it spreads outward from where it arrived.', facts: s => { const t = M.invT(s.c); return [['years since arrival', F(t, 1)], ['share invaded', pct(M.invaded(t))]]; } },
  spread: { text: 'The share of the landscape invaded: a lag, rapid spread, then a plateau when there is little left to take.', facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Bald eagle nesting pairs in the lower 48 states (USFWS). The ${M.EAGLE[2][0]} figure is an aerial-survey estimate, a different method from the earlier nest counts.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: 'DDT was banned in the US in 1972; the Endangered Species Act of 1973 protected the eagle and its nests. It was delisted in 2007.', facts: () => [] },
  forest: { text: `A hypothetical square forest, ${Fr.L} km on a side.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Edge habitat: within ${Fr.d} km of an edge, where light, wind, predators and invaders reach in.`, facts: s => [['edge area', `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: 'Interior habitat, far from any edge: what deep-forest species need. It shrinks much faster than the forest’s area.', facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ['whole forest', `${M.INT_WHOLE} km²`], ['cut in four', `${M.INT_CUT} km²`]] },
  roads: { text: 'Two roads across the forest. They take little area but add edge on both sides of each.', facts: () => [] },
};
