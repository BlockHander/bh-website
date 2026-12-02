// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Aquatic and terrestrial pollution', sub: 'what we release, where it goes, what it does',
    body: `
      <p class="lede">Pollution is any substance or energy, released by people, that harms living things or the places they live. This chapter follows it into water and onto land, then into food webs and into us.</p>
      <p>The pyramid in the figure is a model food chain in a lake. Phytoplankton carry ${ppm(0)} ppm (parts per million) of a persistent toxin. Each level above holds a tenth as much living mass, yet keeps nearly all the toxin it eats. In this model the concentration rises ${M.FACTOR}-fold at every step, to ${ppm(3)} ppm in the fish-eating birds at the top.</p>
      <p>The chapter starts with where pollution comes from and what it does to rivers, wetlands, lakes and coasts. It then turns to chemicals that act as hormones, persist for decades, or concentrate up food chains. Next come the waste we make and how we treat it: landfills, recycling, sewage plants. It ends with how toxicity is measured and how pollution and pathogens affect human health.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: 'A toxin up a food chain',
  },
  {
    kicker: '8.1', title: 'Sources of pollution', sub: 'point and nonpoint',
    body: `
      <p class="lede">A pollutant reaches water or land either from one place you can point to, or from many places spread across the landscape.</p>
      <p>A <b>point source</b> is a single, identifiable source: a factory’s discharge pipe, the outfall of a sewage treatment plant, a smokestack. In the figure it is the red plume, all of it leaving one pipe.</p>
      <p>A <b>nonpoint source</b> is diffuse: the pollution comes from a wide area, with no single place it enters. Rain washes fertilizer, manure and pesticides off farm fields, and oil, road salt, pet waste and litter off streets and lawns. Bare soil at a construction site washes away as sediment. In the figure the blue runoff seeps in all along the fields.</p>
      <p><b>Why it matters.</b> A point source is easy to find, measure and regulate. Under the US Clean Water Act (1972), anyone discharging from a point source into surface water needs a permit that limits what it may release. Nonpoint pollution is harder to trace and to control, so it is now the larger cause of polluted rivers and lakes in the US. It is reduced by changing land use: buffer strips of plants along streams, less fertilizer, cover crops, and permeable pavement.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: 'Point and nonpoint sources',
  },
  {
    kicker: '8.2', title: 'Human impacts on ecosystems', sub: 'tolerance, oil, sediment, metals and the oxygen sag',
    body: `
      <p class="lede">Every organism has a <b>range of tolerance</b> for a pollutant. Outside its optimal range it is stressed: it grows less and reproduces less, and beyond its limits it dies.</p>
      <p><b>The oxygen sag curve</b> plots dissolved oxygen (DO) against distance below a source of organic waste, such as a sewage outfall. Microbes decomposing the waste use oxygen; its <b>biochemical oxygen demand</b> (BOD) is the oxygen they will take. Below the outfall, oxygen is used faster than air can replace it, and DO sags. As the waste is used up, oxygen dissolving from the air wins again and the river recovers.</p>
      <p><b>The figure</b> is a model river. At the outfall BOD jumps to ${S.L0} mg/L. Oxygen bottoms out at ${F(M.SAG_MIN)} mg/L about ${Math.round(M.SAG_XC)} km downstream, and stays below ${M.FISH_MIN} mg/L, where many fish are stressed, from about ${Math.round(M.SAG_LOW[0])} km to ${Math.round(M.SAG_LOW[1])} km. Fish leave or die in that stretch; tolerant worms and bacteria thrive.</p>
      <p><b>Other impacts.</b></p>
      <ul>
        <li><b>Coral reefs</b> are damaged by ocean warming, sediment runoff and destructive fishing practices.</li>
        <li><b>Oil spills</b> such as Deepwater Horizon (Gulf of Mexico, 2010) kill marine organisms with toxic hydrocarbons and by coating birds’ feathers and mammals’ fur. Oil that washes ashore harms fishing and tourism.</li>
        <li><b>Dead zones</b> are low-oxygen areas of the ocean caused by nutrient pollution (8.5).</li>
        <li><b>Heavy metals</b> from mining, industry and burning fossil fuels can reach groundwater and drinking water. Burning coal releases <b>mercury</b>, which settles into water.</li>
        <li><b>Litter</b> in water chokes and blocks the guts of animals and brings toxic substances into food chains.</li>
        <li><b>Sediment</b> clouds water, cutting light to producers and hiding prey from predators that hunt by sight. As it settles, it can smother fish eggs.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: 'The oxygen sag curve',
  },
  {
    kicker: '8.3', title: 'Endocrine disruptors', sub: 'chemicals that pass for hormones',
    body: `
      <p class="lede">The endocrine system controls growth, development and reproduction with hormones: chemical signals that act on cells with matching receptors. An <b>endocrine disruptor</b> is a chemical that interferes with that system.</p>
      <p><b>The figure.</b> A cell answers a hormone (blue) only when the hormone binds one of its receptors; the bound receptor switches on genes. A <b>mimic</b> (red) has a shape close enough to bind the same receptor, so it switches the response on when the body has not called for it. Other disruptors <b>block</b> a receptor, so the real hormone cannot act, or change how much hormone the body makes or breaks down.</p>
      <p><b>Effects.</b> Because hormones steer development, small doses at the wrong time can have large effects. Endocrine disruptors are linked to birth defects, developmental disorders and gender imbalances in fish and other wildlife: male fish with egg cells in their testes have been found downstream of sewage outfalls and farm runoff.</p>
      <p><b>Examples</b> include the herbicide atrazine, the insecticide DDT, PCBs, bisphenol A (BPA) in some plastics, phthalates that soften plastics, and synthetic estrogen from birth-control pills, which passes through sewage treatment into rivers.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: 'A hormone and its mimic',
  },
  {
    kicker: '8.4', title: 'Human impacts on wetlands and mangroves', sub: 'the services we drain away',
    body: `
      <p class="lede">Wetlands are land saturated with water for at least part of the year: marshes, swamps, bogs. Mangroves are salt-tolerant trees that form forests along tropical coasts.</p>
      <p><b>Ecosystem services.</b> Wetlands purify water: plants and sediments trap pollutants and nutrients and slow the water so sediment settles. They store floodwater and release it slowly, recharge groundwater, and give habitat and nursery grounds to fish, birds and invertebrates. Mangroves protect coastlines from storm surge and erosion, and their tangled roots shelter young fish.</p>
      <p><b>The figure.</b> A storm wave crosses ${M.WAVE.belt} m of mangrove forest. The prop roots drag on the moving water, and the wave arrives at the shore at ${pct(M.WAVE.keep)} of its height in this model. Measured reductions over ${M.WAVE.belt} m of mangroves range from about 13% to 66%.</p>
      <p><b>Threats.</b> Wetlands and mangroves are drained and filled for commercial development and farms, cleared for shrimp farms, flooded or starved of water by dams, and degraded by overfishing and by pollutants from agricultural runoff and industry.</p>
      <p><b>Losses.</b> The lower 48 United States had about ${W.before} million acres of wetlands in the 1780s and about ${W.after} million in the 1980s:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: 'Mangroves damping a storm wave',
  },
  {
    kicker: '8.5', title: 'Eutrophication', sub: 'too much food in the water',
    body: `
      <p class="lede">Eutrophication is the enrichment of water with nutrients, mainly nitrogen and phosphorus, which feeds runaway growth of algae and then starves the water of oxygen.</p>
      <p><b>The sequence</b>, as the figure runs through one year:</p>
      <ol>
        <li>Runoff carries nitrate and phosphate from fertilizer, manure (including from feedlots) and sewage into the water.</li>
        <li>Algae, no longer limited by nutrients, bloom. The bloom shades plants rooted below, which die.</li>
        <li>The algae die and sink. Bacteria decompose them by aerobic respiration, using up the dissolved oxygen.</li>
        <li>The deep water becomes <b>hypoxic</b> (below ${M.EUTRO.hypoxic} mg/L of oxygen). Fish leave or die; animals that cannot move, such as clams, die. In the model the bottom water falls from ${M.EUTRO.DOtop} to ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>In autumn, cooling and storms mix the water and the oxygen returns, until the next spring.</li>
      </ol>
      <p><b>Oligotrophic</b> water is low in nutrients and high in oxygen, and often clear and deep. <b>Eutrophic</b> water is rich in nutrients, murky with algae, and low in oxygen at depth. Lakes become eutrophic naturally over centuries; human nutrient pollution (<b>cultural eutrophication</b>) does it in years.</p>
      <p><b>Dead zones.</b> Nutrients carried down the Mississippi River make a dead zone in the Gulf of Mexico every summer. In 2017 it measured ${k(G.y2017)} square miles, about ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², the largest yet recorded; the goal set by a federal and state task force is ${k(G.goal)} square miles.</p>
      <p><b>Solutions:</b> less and better-timed fertilizer, buffer strips and restored wetlands that trap nutrients, managed manure, and sewage plants that remove nitrogen and phosphorus (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: 'A lake through one year',
  },
  {
    kicker: '8.6', title: 'Thermal pollution', sub: 'heat as a pollutant',
    body: `
      <p class="lede">Thermal pollution is heat released into water, raising its temperature enough to harm the organisms living in it.</p>
      <p>Power plants and factories draw water from rivers, lakes and the sea to cool their equipment, then return it warmer. Removing shade trees along a stream and runoff from hot pavement warm water too.</p>
      <p><b>Warm water holds less oxygen.</b> The figure plots the most oxygen fresh water can hold at each temperature:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>Water at ${M.THERMAL.up} °C upstream of a plant can hold ${F(M.doSat(M.THERMAL.up))} mg/L; water at ${M.THERMAL.out} °C below its outfall can hold only ${F(M.doSat(M.THERMAL.out))} mg/L, ${F(M.DROP)} mg/L less.</p>
      <p>At the same time, warmer water raises the metabolic rate of fish and other ectotherms, so they need more oxygen just when less is available. A sudden change of temperature can kill outright: <b>thermal shock</b>.</p>
      <p><b>Solutions.</b> Cooling towers and cooling ponds let the water lose heat to the air before it is returned.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: 'Oxygen solubility and temperature',
  },
  {
    kicker: '8.7', title: 'Persistent organic pollutants', sub: 'POPs: made to last, and they do',
    body: `
      <p class="lede">Persistent organic pollutants (POPs) are synthetic, carbon-based chemicals that do not easily break down in the environment.</p>
      <p><b>What makes a POP.</b></p>
      <ul>
        <li><b>Persistent:</b> they resist breakdown by light, chemical reactions and microbes, and last for years or decades.</li>
        <li><b>Fat-soluble:</b> they dissolve in fats and oils rather than water, so they are stored in the fatty tissues of animals rather than excreted, and build up in food webs (8.8).</li>
        <li><b>Mobile:</b> they travel long distances by wind and water.</li>
      </ul>
      <p><b>The figure.</b> Some POPs evaporate in warm places, are carried by the wind, and condense where it is cooler. They evaporate again, hop again, and finally reach cold regions where they no longer evaporate. That is why POPs build up in the Arctic, far from where they were ever used, in the fat of seals, whales and polar bears, and in the people who eat them.</p>
      <p><b>Examples:</b> the pesticide DDT; PCBs, once used in electrical equipment; and dioxins, by-products of burning some wastes. POPs are linked to cancer, damage to the nervous and immune systems, and endocrine disruption (8.3).</p>
      <p>The <b>Stockholm Convention</b> (${M.STOCKHOLM.signed}, in force ${M.STOCKHOLM.force}) bans or restricts POPs worldwide. It began with ${M.STOCKHOLM.first} and has added more since. DDT is still allowed for indoor spraying against malaria mosquitoes where nothing else works.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: 'Persistent pollutants hopping to the Arctic',
  },
  {
    kicker: '8.8', title: 'Bioaccumulation and biomagnification', sub: 'concentrations that multiply up a food chain',
    body: `
      <p class="lede"><b>Bioaccumulation</b> is the build-up of a substance in one organism over its life, when it takes the substance in faster than it gets rid of it. <b>Biomagnification</b> is the rise in concentration from one trophic level to the next.</p>
      <p>Both need a substance that is persistent and fat-soluble, like the POPs of 8.7 and methylmercury. An organism stores it in fat. A predator eats many prey over its life and keeps the toxin from all of them, but most of the energy in that food is lost as heat (the 10% rule). So the toxin ends up in far less body mass, and its concentration rises.</p>
      <p><b>The figure</b> (hypothetical numbers). Each cube is a tenth of the volume of the one below, but holds the same amount of toxin (red), so the concentration multiplies by ${M.FACTOR} at every level:</p>
      <table class="data">
        <tr><th>level</th><th>toxin (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Real data.</b> In a Long Island estuary in the 1960s, DDT was about ${M.WOODWELL.water} ppm in the water and ${M.WOODWELL.plankton} ppm in the plankton, and reached tens of ppm in fish-eating birds such as cormorants and mergansers.</p>
      <p><b>Effects.</b> DDT made the eggshells of bald eagles, ospreys, peregrine falcons and brown pelicans so thin they broke under the parents, and their populations crashed. After the US banned DDT in 1972 they recovered. Mercury biomagnifies too, so large, long-lived predatory fish such as swordfish, shark and king mackerel carry the most, and pregnant women are advised to avoid them.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: 'A biomagnification pyramid',
  },
  {
    kicker: '8.9', title: 'Solid waste disposal', sub: 'landfills, incinerators, and what leaks from them',
    body: `
      <p class="lede">Municipal solid waste (MSW) is the trash from homes, schools and businesses: paper, food, yard trimmings, plastics, metals, glass. In 2018 the US generated ${M.MSW_TOTAL} million tons, about ${F(M.LB_PER_DAY)} pounds per person per day, and ${pct(mst('Landfilled') / M.MSW_TOTAL)} of it went to landfills.</p>
      <p><b>A sanitary landfill</b> (the figure) is built to keep its waste away from water and air:</p>
      <ul>
        <li>a bottom <b>liner</b> of compacted clay and a plastic sheet, so liquid cannot reach the groundwater;</li>
        <li>a <b>leachate collection system</b> of pipes in gravel. <b>Leachate</b> is rain and liquid that soak through the waste and pick up its contaminants. It is pumped out and treated;</li>
        <li><b>cells</b> of compacted waste, covered with soil every day against odor, pests and blowing litter;</li>
        <li><b>gas wells</b> that collect <b>methane</b>, made by bacteria decomposing the waste without oxygen. Methane is a strong greenhouse gas and can explode; captured, it is burned or used to make electricity;</li>
        <li>a <b>cap</b> of clay and soil when the landfill is full.</li>
      </ul>
      <p><b>Problems.</b> A liner can leak and let leachate into groundwater. Buried waste decomposes very slowly because it is dry and lacks oxygen: newspapers dug from old landfills can still be read. Landfills are often sited near low-income communities.</p>
      <p><b>Incineration</b> burns waste, cutting its volume by roughly 80 to 90 percent and producing heat that can generate electricity. It releases air pollutants and leaves toxic ash that must itself be landfilled.</p>
      <p><b>E-waste</b> (old phones and computers) holds lead, cadmium and mercury, which can leach out in landfills. Plastic that reaches the sea collects in ocean gyres such as the Great Pacific Garbage Patch.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: 'A sanitary landfill in section',
  },
  {
    kicker: '8.10', title: 'Waste reduction methods', sub: 'reduce, reuse, recycle, compost',
    body: `
      <p class="lede">The best waste is the waste never made. The order of preference is <b>reduce</b>, then <b>reuse</b>, then <b>recycle</b>.</p>
      <p><b>Reduce</b> means using less: less packaging, longer-lasting products, buying only what is needed. <b>Reuse</b> means using something again as it is, like a refillable bottle. Both save the energy and materials of making something new.</p>
      <p><b>Recycling</b> turns waste into raw material for new products. It saves resources and energy: recycled aluminum takes about ${pct(M.ALUMINUM_SAVED)} less energy than aluminum made from ore. But collecting, sorting and reprocessing use energy too, recycled materials are often of lower quality, and recycling only works where there is a market for the material.</p>
      <p><b>Composting</b> lets microbes break down food and yard waste with oxygen, into a soil conditioner instead of landfill methane. Food and yard waste together are about a third of US MSW.</p>
      <p><b>E-waste</b> can be dismantled to recover gold, copper and other metals and to keep heavy metals out of landfills.</p>
      <p><b>The figure.</b> Where US MSW went in 2018 (million tons):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>total</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Landfill mitigation.</b> Methane from landfills can be captured and burned for electricity, and closed landfills, once capped, can become parks and golf courses.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: 'Where US waste went in 2018',
  },
  {
    kicker: '8.11', title: 'Sewage treatment', sub: 'primary, secondary, tertiary',
    body: `
      <p class="lede">Sewage treatment removes solids, organic matter, nutrients and pathogens from wastewater before it is returned to a river, lake or the sea.</p>
      <ol>
        <li><b>Primary treatment</b> is physical. A screen catches large objects; then the water sits in a tank where solids sink as <b>sludge</b> and grease floats off.</li>
        <li><b>Secondary treatment</b> is biological. Air is pumped through the water, and aerobic bacteria eat the dissolved organic matter. The bacteria then settle out in a second tank.</li>
        <li><b>Tertiary treatment</b> uses ecological or chemical processes, such as constructed wetlands or chemicals, to remove what is left, especially nitrogen and phosphorus, which would cause eutrophication.</li>
        <li><b>Disinfection</b> with chlorine, ultraviolet light or ozone kills pathogens before the water is released.</li>
      </ol>
      <p><b>The figure</b> follows the BOD (8.2) of the water through a typical plant: ${M.RAW_BOD} mg/L raw, ${st('primary')} mg/L after primary settling, and ${st('secondary')} mg/L after secondary treatment. The removal is</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>US plants must reach at least secondary treatment: a monthly average BOD of no more than ${M.SEC_STD.bod} mg/L, and at least ${pct(M.SEC_STD.removal)} removal.</p>
      <p><b>Sludge</b> is digested by bacteria, which makes methane that can fuel the plant. It is then landfilled, burned, or spread on fields as fertilizer if it is clean enough. <b>Problems:</b> in heavy rain, older cities whose sewers also carry storm water overflow and send raw sewage into rivers. Treatment does not remove all medicines and other chemicals.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: 'A sewage treatment plant',
  },
  {
    kicker: '8.12', title: 'Lethal dose 50% (LD50)', sub: 'the dose that kills half',
    body: `
      <p class="lede">The LD50 is the dose of a chemical that kills 50% of a test population. It is the standard measure of a substance’s acute toxicity.</p>
      <p>It is given per kilogram of body mass, usually in milligrams per kilogram (mg/kg), so it can be compared across animals of different sizes. <b>The lower the LD50, the more toxic</b> the chemical: less of it kills.</p>
      <p><b>The figure</b> (a hypothetical pesticide). Five groups of ${T.n} rats are given doses from ${T.doses[0]} to ${k(T.doses[T.doses.length - 1])} mg/kg, and the deaths are counted after 14 days:</p>
      <table class="data">
        <tr><th>dose (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>deaths</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% dead</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>Half the rats die at ${M.LD50_TEST} mg/kg: the LD50.</p>
      <p><b>Some oral LD50s in rats:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Scaling.</b> For a 70 kg animal of the same sensitivity, the LD50 of caffeine would be</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Applying animal results to people is uncertain, since species differ in how they absorb and break down chemicals. Ethics forbid such tests on humans, so toxicologists rely on animal tests, cell cultures and data from accidental exposures.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: 'An LD50 test',
  },
  {
    kicker: '8.13', title: 'Dose response curve', sub: 'how the effect grows with the dose',
    body: `
      <p class="lede">A dose response curve describes the effect of a chemical on an organism, or the mortality rate in a population, as the dose rises.</p>
      <p>Plotted against the logarithm of the dose, the curve is S-shaped. At low doses no effect can be measured; the dose where an effect first appears is the <b>threshold</b>. The response then rises steeply and levels off when nearly everyone responds.</p>
      <p><b>Reading the figure</b> (a hypothetical drug):</p>
      <ul>
        <li>the <b>ED50</b> (effective dose 50%) is the dose at which half the population shows the intended effect: ${D.ED50} mg/kg (blue);</li>
        <li>the <b>LD50</b> is where half die: ${D.LD50} mg/kg (red);</li>
        <li>below about ${Math.round(M.LETHAL_1)} mg/kg, fewer than 1% die: the lethal threshold.</li>
      </ul>
      <p>The wider the gap between the two curves, the safer the drug. One measure is the therapeutic index:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>The LD50 measures <b>acute</b> toxicity, from one large dose. <b>Chronic</b> effects, from small doses over a long time, such as cancer or organ damage, need other studies.</p>
      <p>Dose response data also set safe limits. Regulators find the highest dose with no observed effect in animals and divide it by safety factors, often 100, to allow for differences between species and between people.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: 'Dose response curves',
  },
  {
    kicker: '8.14', title: 'Pollution and human health', sub: 'exposure, cause and effect',
    body: `
      <p class="lede">It can be difficult to establish a cause and effect between a pollutant and a human health problem, because people are exposed to many chemicals and pollutants at once.</p>
      <p><b>Why it is hard.</b> Effects may appear decades after exposure. Diet, smoking, genes and income also affect health. Two chemicals together can do more harm than the sum of each alone (<b>synergism</b>). And experiments that deliberately expose people are unethical, so scientists rely on <b>epidemiology</b>: comparing the health of groups with more and less exposure.</p>
      <p><b>Routes of exposure</b> (the figure): breathed in (red), swallowed in water and food (blue), and absorbed through the skin (gray).</p>
      <ul>
        <li><b>Dysentery</b>, an intestinal infection causing severe diarrhea, is caused by untreated sewage in streams and rivers.</li>
        <li><b>Mesothelioma</b>, a cancer of the lining of the lungs and chest, is caused mainly by breathing in <b>asbestos</b> fibers, once used in insulation and building materials.</li>
        <li><b>Tropospheric ozone</b>, from photochemical smog, irritates the airways and reduces lung function, and worsens asthma.</li>
        <li><b>Lead</b> damages the nervous system, especially in children. In Flint, Michigan, a 2014 change of water source corroded old lead pipes.</li>
        <li><b>Mercury</b> from a chemical plant poisoned people who ate fish from Minamata Bay, Japan, in the 1950s.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: 'Routes of exposure',
  },
  {
    kicker: '8.15', title: 'Pathogens and infectious diseases', sub: 'living causes, and how they travel',
    body: `
      <p class="lede">A pathogen is an organism or virus that causes disease. Pathogens adapt to take advantage of new opportunities to infect and spread through human populations.</p>
      <p><b>Where they spread.</b> Specific pathogens can occur in many environments, whatever the appearance of sanitary conditions. Poor, low-income areas often lack safe waste disposal and have contaminated drinking water, which helps infectious diseases spread. As warm, tropical-type climate zones spread north and south with climate change, diseases carried by <b>vectors</b> such as mosquitoes spread with them.</p>
      <p><b>The figure.</b> Malaria is caused by a parasite, <i>Plasmodium</i>, carried from person to person by <i>Anopheles</i> mosquitoes. A mosquito biting an infected person takes up parasites, and passes them on with its next bite. In 2022 there were about ${Math.round(M.MALARIA.cases / 1e6)} million cases and ${k(M.MALARIA.deaths)} deaths, ${pct(M.MALARIA.africa)} of the cases in Africa, most of them in sub-Saharan Africa.</p>
      <table class="data">
        <tr><th>disease</th><th>cause</th><th>how it spreads</th></tr>
        <tr><td>Plague</td><td>bacterium</td><td>bites of infected fleas; contact with infected fluids or tissue</td></tr>
        <tr><td>Tuberculosis</td><td>bacterium</td><td>coughed into the air; attacks the lungs</td></tr>
        <tr><td>Malaria</td><td>parasite</td><td>bites of infected mosquitoes</td></tr>
        <tr><td>West Nile virus</td><td>virus</td><td>bites of infected mosquitoes</td></tr>
        <tr><td>SARS</td><td>virus</td><td>inhaled airborne droplets; a form of pneumonia</td></tr>
        <tr><td>MERS</td><td>virus</td><td>from animals (camels) to humans; respiratory</td></tr>
        <tr><td>Zika</td><td>virus</td><td>bites of infected mosquitoes; also sexual contact</td></tr>
        <tr><td>Cholera</td><td>bacterium</td><td>water contaminated with sewage</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: 'A mosquito carrying malaria',
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: 'The river carries whatever enters it downstream, so pollution from one place affects every place below it.', facts: () => [] },
  banks: { text: 'The land on either side: a factory on the far bank, farm fields on the near one.', facts: () => [] },
  factory: { text: 'A factory using water in its processes. What it discharges leaves through one pipe.', facts: () => [] },
  pipe: { text: 'A point source: one identifiable place where pollution enters. Easy to sample, and under the Clean Water Act it needs a permit that limits what it may release.', facts: () => [] },
  fields: { text: 'Fertilizer, manure and pesticides spread across a whole field. No single place carries them into the river.', facts: () => [] },
  plume: { text: 'The discharge from the pipe, spreading and diluting as it moves downstream.', facts: () => [] },
  runoff: { text: 'A nonpoint source: rain washing pollutants off a wide area, entering the river all along its bank.', facts: () => [] },
  // 8.2
  docurve: { text: 'Dissolved oxygen downstream of the outfall. It sags where microbes use oxygen faster than it dissolves from the air, then recovers.', facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L at ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: 'Biochemical oxygen demand: the oxygen microbes will use to decompose the waste. It is highest at the outfall and falls as the waste is consumed.', facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: 'The sewage outfall, a point source. Upstream the river is clean; below it the BOD jumps.', facts: () => [['BOD upstream', `${S.Lup} mg/L`], ['BOD after mixing', `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: below about this many fish are stressed. The sag keeps the river below it for tens of kilometers.`, facts: () => [['below the line', `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: 'A target cell. Only cells with receptors for a hormone respond to it.', facts: s => [['receptors', `${M.ENDO.receptors}`], ['bound now', `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: 'A receptor holding its hormone switches particular genes on or off here.', facts: () => [] },
  receptors: { text: 'Each receptor fits one shape of molecule. A mimic shaped enough like the hormone fits too.', facts: s => [['holding hormone', `${bn(s).hormone}`], ['holding mimic', `${bn(s).mimic}`]] },
  hormone: { text: 'The natural hormone, made by the body in the right amounts at the right time.', facts: () => [] },
  mimic: { text: 'An endocrine disruptor acting as a mimic: it binds the receptor and switches on the response when the body has not called for it.', facts: s => [['bound now', `${bn(s).mimic}`]] },
  signal: { text: 'The response: genes switched on. Hormones steer growth, development and reproduction, so a false signal at the wrong time can cause birth defects or change sex development.', facts: () => [] },
  // 8.4
  shore: { text: 'Homes and farms behind the coast, sheltered by the mangroves from storm waves and erosion.', facts: () => [] },
  sea: { text: 'Shallow coastal water.', facts: () => [] },
  mangroves: { text: 'Mangroves: salt-tolerant trees. Besides protecting the coast they trap sediment, filter pollutants, and shelter young fish.', facts: () => [['forest width', `${M.WAVE.belt} m`]] },
  roots: { text: 'Prop roots arch down into the mud. Their tangle drags on moving water, taking energy out of waves.', facts: () => [] },
  wave: { text: `A storm wave. In this model it loses height steadily in the forest, arriving at ${pct(M.WAVE.keep)} of its height after ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [['into the forest', w.d < 0 ? 'still at sea' : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: 'A lake: lit surface water above, cold deep water below that gets oxygen only by mixing.', facts: s => [['bottom oxygen', `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: 'Fertilized farmland. Spring rain washes nitrate and phosphate into the lake.', facts: () => [] },
  nutrients: { text: 'Nitrate and phosphate. Usually scarce in water, they limit how much algae can grow; added, they let it bloom.', facts: () => [] },
  algae: { text: 'The algal bloom. It shades the plants below and, when it dies, feeds the decomposers that use up the oxygen.', facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: 'Dead algae sink. Bacteria decomposing them use oxygen in aerobic respiration, faster than mixing can replace it in deep water.', facts: () => [] },
  oxygen: { text: `Dissolved oxygen. Below ${M.EUTRO.hypoxic} mg/L the water is hypoxic and most animals cannot live in it.`, facts: s => [['bottom water', `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: 'Fish move up out of the hypoxic water if they can; trapped ones die, causing fish kills.', facts: () => [] },
  // 8.6
  sat: { text: 'The most oxygen fresh water at sea level can hold, against temperature. Warmer water holds less.', facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: 'The river water, warmed by a power plant’s cooling water.', facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ['can hold', `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: 'Warming also speeds up fish metabolism, so they need more oxygen just as the water holds less.', facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: 'Earth’s surface from the warm tropics to the cold Arctic.', facts: () => [] },
  ice: { text: 'The Arctic: too cold for the chemicals to evaporate again, so they stay and enter the food web.', facts: () => [] },
  wind: { text: 'Winds carry evaporated chemicals far from where they were used.', facts: () => [] },
  popmol: { text: 'A persistent organic pollutant. It resists breakdown, dissolves in fat, and travels by wind and water.', facts: () => [['Stockholm Convention', `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: 'The toxin: persistent and fat-soluble, so it is stored rather than excreted, and passes up with the food.', facts: () => [['factor per level', `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `a tenth of the biomass of the level below, holding the toxin of everything it ate.` : 'the producers, taking the toxin up from the water.'}`, facts: () => [['toxin', `${ppm(i)} ppm`], ['× the producers’', `${M.FACTOR ** i}`]] }])),
  eaten: { text: 'Each level eats the one below. About 90% of the food’s energy is lost as heat, but nearly all the toxin is kept.', facts: () => [] },
  // 8.9
  groundwater: { text: 'The aquifer under the landfill. Keeping leachate out of it is the liners’ job.', facts: () => [] },
  clayliner: { text: 'Compacted clay: water passes through it very slowly.', facts: () => [] },
  plastic: { text: 'A plastic liner over the clay. Together they make a barrier; if it tears, leachate can reach groundwater.', facts: () => [] },
  leachpipes: { text: 'Perforated pipes in gravel collect leachate from the bottom of the landfill, to be pumped out and treated.', facts: () => [] },
  cells: { text: 'Waste is spread, compacted and covered with soil every day, in cells.', facts: () => [['landfilled, US 2018', `${mst('Landfilled')} million tons`]] },
  cap: { text: 'When the landfill is full, a cap of clay, a liner and soil keeps rain out, and grass is planted on top.', facts: () => [] },
  wells: { text: 'Gas wells draw landfill gas, about half methane, to be flared or used to generate electricity.', facts: () => [] },
  methane: { text: 'Methane, from bacteria decomposing waste without oxygen. A greenhouse gas, and explosive.', facts: () => [] },
  leachate: { text: 'Leachate: rain and liquid that trickle through the waste and pick up contaminants on the way.', facts: () => [] },
  // 8.10
  landfillbar: { text: 'Landfilled: half of all US municipal solid waste in 2018.', facts: () => [['tons', `${mst('Landfilled')} million`], ['share', `${F(100 * mst('Landfilled') / M.MSW_TOTAL)}%`]] },
  divertbars: { text: 'Kept out of landfills: recycled, burned with energy recovery, composted, or managed in other ways such as feeding animals.', facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} million tons`]) },
  // 8.11
  sewer: { text: 'Raw sewage from homes and businesses: water carrying human waste, food, soap and grit.', facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: 'A bar screen catches rags, plastics and sticks. Grit settles out next.', facts: () => [] },
  primary: { text: 'Primary treatment: slow water lets solids sink as sludge and grease float off.', facts: () => [['BOD after', `${st('primary')} mg/L`]] },
  aeration: { text: 'Secondary treatment: air bubbled through the water feeds aerobic bacteria, which eat the dissolved organic matter.', facts: () => [['BOD after', `${st('aeration')} mg/L`]] },
  secondary: { text: 'The bacteria settle out as sludge; some go back to the aeration tank to keep it stocked.', facts: () => [['BOD after', `${st('secondary')} mg/L`]] },
  disinfect: { text: 'Tertiary treatment removes nitrogen and phosphorus; chlorine, UV light or ozone then kills pathogens.', facts: () => [] },
  effluent: { text: 'The treated water returns to the river.', facts: () => [['BOD removed', pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: 'Organic matter in the water, drawn to its BOD: it shrinks a little in settling, then most of it is eaten by bacteria.', facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: 'Solids settle as sludge, which is digested, then landfilled, burned or spread on fields.', facts: () => [] },
  air: { text: 'Air pumped in: oxygen for the aerobic bacteria.', facts: () => [] },
  // 8.12
  rats: { text: `Five groups of ${T.n} rats, one dose each.`, facts: () => [['groups', `${T.doses.length}`], ['rats per group', `${T.n}`]] },
  deaths: { text: 'Deaths in each group, counted after 14 days.', facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: 'Percent dead in each group.', facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: 'A smooth S-shaped curve fitted through the points. Against the log of the dose it is symmetric about the LD50.', facts: () => [] },
  ldmark: { text: 'Read across from 50% to the curve and down to the dose: the LD50.', facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: 'The share of the population showing the intended effect, against dose.', facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: 'The share of the population killed, against dose.', facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: 'The lethal threshold: below this dose, deaths are too few to measure.', facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: 'A person exposed to many substances at once, which is why single causes are hard to prove.', facts: () => [] },
  lungs: { text: 'Fine particles, ozone and asbestos fibers reach deep into the lungs.', facts: () => [] },
  gut: { text: 'Swallowed water and food carry pathogens, lead and mercury into the body.', facts: () => [] },
  inhaled: { text: 'Breathed in: particulate matter, tropospheric ozone, asbestos fibers, radon.', facts: () => [] },
  swallowed: { text: 'Swallowed: pathogens in sewage-contaminated water (dysentery, cholera), lead from old pipes, mercury in fish.', facts: () => [] },
  dermal: { text: 'Absorbed through the skin: some solvents and pesticides.', facts: () => [] },
  // 8.15
  personA: { text: 'Person A. When infected, parasites multiply in the blood.', facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: 'Person B, infected by the mosquito’s next bite.', facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: 'Plasmodium, the malaria parasite. It needs both hosts: it develops in the mosquito and multiplies in human blood.', facts: () => [['cases, 2022', `${Math.round(M.MALARIA.cases / 1e6)} million`], ['deaths, 2022', k(M.MALARIA.deaths)]] },
  mosquito: { text: 'An Anopheles mosquito: the vector. Warmer climates let such mosquitoes live farther from the equator and at higher altitudes.', facts: () => [] },
};
