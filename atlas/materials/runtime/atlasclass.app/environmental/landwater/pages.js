// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Land and water use', sub: 'farming, fishing, mining, cities and sustainability',
    body: `
      <p class="lede">People turn land and water into food, timber, metal and places to live. This unit asks what each of those uses costs, and how to take what we need without using it up.</p>
      <p>The figure measures the whole draw at once. Humanity’s <b>ecological footprint</b> is about ${FT.per} global hectares of productive land and water per person, while Earth renews about ${FT.bio}: we use what ${F(M.EARTHS, 1)} Earths would renew. The largest piece, about ${pct(FT.carbon)}, is the forest that would be needed to absorb our carbon dioxide (red).</p>
      <p>The pages go use by use: a resource shared without rules (5.1), forests cut (5.2), farming (5.3 to 5.7: the Green Revolution, tilling and fertilizer, irrigation, pest control, meat), fishing (5.8), mining (5.9) and cities (5.10).</p>
      <p>Then come the measures, footprints and sustainable yield (5.11, 5.12), and the remedies: less urban runoff, integrated pest management, sustainable farming, aquaculture and sustainable forestry (5.13 to 5.17).</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: 'The ecological footprint',
  },
  {
    kicker: '5.1', title: 'The tragedy of the commons', sub: 'a shared resource, used by each for private gain',
    body: `
      <p class="lede">The <b>tragedy of the commons</b> suggests that individuals will use a shared resource in their own self-interest rather than for the common good, and so deplete it.</p>
      <p>A <b>commons</b> is a resource that no one owns and anyone can use: a common pasture, the fish of the open ocean, groundwater under many farms, the air. Each user gets all of the benefit of taking more, but bears only a share of the damage, which falls on everyone.</p>
      <p><b>The figure</b> (a hypothetical pasture). ${H.herders} herders share it. With <i>n</i> cows grazing, each gives ${H.v0}(1 − <i>n</i>/${H.max}) liters of milk a day, since they share the grass. The pasture as a whole gives the most milk, ${k(M.total(M.BEST))} L a day, with ${M.BEST} cows: the top of the curve.</p>
      <p><b>Why it goes past ${M.BEST}.</b> With ${M.EX_N} cows each herder owns ${M.EX_N / H.herders}. If one adds a cow, he gains all of its milk, but each of his ${M.EX_N / H.herders} cows now gives ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L less:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>The other ${M.EX_N - M.EX_N / H.herders} cows lose ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L between them, so the pasture as a whole loses ${F(-M.changeToAll(M.EX_N), 1)} L a day. Every herder reasons the same way, and adding a cow keeps paying until there are ${M.STOP}, well past ${M.BEST}, with the grass grazed down (the red cows are those past the best number).</p>
      <p><b>Real commons.</b> Overgrazing of common land, overfishing, and pollution of air and water: a polluter keeps the savings while everyone shares the harm. Remedies include regulation (quotas, permits), private or community ownership, and users who agree on rules and watch one another, as Elinor Ostrom found many communities do.</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: 'A shared pasture',
  },
  {
    kicker: '5.2', title: 'Clearcutting', sub: 'every tree in a block, cut at once',
    body: `
      <p class="lede"><b>Clearcutting</b> removes all the trees from an area at once. It is the cheapest, fastest way to harvest timber, so it can be economically advantageous, but it harms the land and water around it.</p>
      <p><b>Soil erosion.</b> Roots no longer hold the soil, and no canopy or leaf litter breaks the rain. Soil washes off into streams, where sediment clouds the water and smothers fish eggs.</p>
      <p><b>Warmer soil and streams.</b> Without shade, sunlight reaches the ground and the water directly. Warmer water holds less dissolved oxygen.</p>
      <p><b>Flooding.</b> Trees take up water and transpire it, and forest soil soaks it in. Without them more rain runs off, faster, so streams rise higher after storms. Nutrients leach out too: when the Hubbard Brook experiment in New Hampshire cleared one small watershed in the 1960s, its stream carried far more water and nitrate than the uncut watershed beside it.</p>
      <p><b>Carbon and clean air.</b> Forests absorb pollutants and store carbon. Cutting and burning trees releases their carbon as CO<sub>2</sub>, which adds to climate change.</p>
      <p><b>The figure.</b> A hillside of ${M.N_TREES} trees; a block of ${M.N_CUT} is felled. In the rain the bare block’s soil (red) washes into the stream, while the forest beside it holds. Then the block regrows, which in a real forest takes decades.</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: 'A clearcut hillside in the rain',
  },
  {
    kicker: '5.3', title: 'The Green Revolution', sub: 'more grain from each hectare',
    body: `
      <p class="lede">The <b>Green Revolution</b> was a shift to new farming methods, from the middle of the 20th century, to raise food production. It worked, with both positive and negative results.</p>
      <p><b>The methods.</b> High-yield varieties, such as Norman Borlaug’s short-stemmed wheat, first grown in Mexico and then in India and Pakistan, which put more of each plant into grain; later, genetically modified (GMO) crops. Synthetic fertilizer, irrigation and pesticides to feed, water and protect them. And <b>mechanization</b>: tractors and combines in place of people and animals.</p>
      <table class="data">
        <tr><th>year</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>world cereal yield (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>World cereal yields rose from about ${F(y0[1], 2)} tonnes per hectare in ${y0[0]} to about ${F(yN[1], 2)} in ${yN[0]}, ${F(M.YIELD_X, 0)} times as much, while the area planted grew far less (figures approximate, from FAO).</p>
      <p><b>Positive.</b> More food from the same land, so less forest and grassland had to be cleared, and mechanization raised farms’ profits and efficiency.</p>
      <p><b>Negative.</b> Machinery runs on fossil fuels, and synthetic nitrogen fertilizer is made with natural gas, so farming came to rely on them. Fertilizer runoff causes eutrophication; irrigation draws down aquifers and can salinize soil; pests evolve resistance to pesticides. Fields planted with one high-yield variety (a <b>monoculture</b>) lose genetic diversity, so a single disease can sweep through them.</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: 'World cereal yield',
  },
  {
    kicker: '5.4', title: 'Impacts of agricultural practices', sub: 'tilling, slash-and-burn and fertilizer',
    body: `
      <p class="lede">Some common farming practices damage the land they depend on: tilling, slash-and-burn farming, and the overuse of fertilizer.</p>
      <p><b>Tilling</b> mixes and churns the soil to bury weeds and prepare a seedbed. It leaves the soil loose and bare, so it increases the erosion of topsoil and the loss of its organic matter, and adds dust (particulate matter) to the air. In the figure, the same rain carries far more soil (red) off the tilled field than off the no-till field, where last year’s crop residue covers the ground.</p>
      <p><b>Slash-and-burn farming</b> cuts and burns forest to clear land for crops. The ash fertilizes the soil, but only for a few years; then the farmer moves on and clears more. Burning releases CO<sub>2</sub> and other greenhouse gases and destroys habitat.</p>
      <p><b>Fertilizer.</b> <b>Synthetic</b> fertilizers supply nitrogen, phosphorus and potassium in forms plants can take up at once, but no organic matter. <b>Organic</b> fertilizers such as manure and compost add organic matter and release their nutrients slowly. Whatever the crop does not take up can leave the field.</p>
      <p><b>The figure.</b> ${M.FERT.applied} kg of nitrogen per hectare is spread (a hypothetical field); the crop takes up about half, ${M.N_UPTAKE} kg (black). Nitrate is very soluble and is not held by soil particles, so much of the other ${M.N_LOST} kg leaches down to groundwater or runs off (red), where it can pollute drinking water and cause eutrophication. Phosphate clings to soil particles, so it leaves with eroded soil.</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: 'Tilled and untilled fields',
  },
  {
    kicker: '5.5', title: 'Irrigation methods', sub: 'about 70% of the freshwater people use goes to farming',
    body: `
      <p class="lede">On a global scale, approximately ${pct(M.AG_SHARE)} of human freshwater consumption is used for agriculture, mostly to irrigate crops. How the water reaches the field decides how much of it is wasted.</p>
      <table class="data">
        <tr><th>method</th><th>how</th><th>lost to evaporation and runoff</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>about ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p><b>Furrow</b> irrigation is cheap but loses about a third of its water. <b>Flood</b> irrigation can waterlog the soil. <b>Spray</b> systems lose less, but cost more and need energy to pump. <b>Drip</b> irrigation is the most efficient, but its cost means it is less widely used.</p>
      <p><b>Example.</b> A field’s roots need ${k(NEED)} m³ of water. The farmer must apply ${k(NEED)}/(1 − share lost): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Waterlogging</b>: too much water soaks the field, the water table rises, and roots, starved of air, cannot take up water. <b>Salinization</b>: irrigation water carries dissolved salts, and when it evaporates the salts stay behind; over years the soil becomes toxic to plants. Drip irrigation, and flushing the soil with fresh water, can prevent it.</p>
      <p><b>Aquifers</b> can be severely depleted when they are pumped for irrigation faster than they refill, as the Ogallala Aquifer under the Great Plains of the US has been.</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: 'Four ways to irrigate',
  },
  {
    kicker: '5.6', title: 'Pest control methods', sub: 'pesticides, resistance and engineered crops',
    body: `
      <p class="lede">Pest control decreases crop damage by pests and increases crop yields. Its common tools are chemicals: herbicides, fungicides, rodenticides and insecticides, together called pesticides.</p>
      <p><b>Resistance.</b> A pesticide is a powerful selecting agent. A few individuals in a pest population carry a heritable trait that lets them survive it. They live, breed, and pass the trait on, so after a few generations the pesticide hardly works. (Because people impose the selection, it is a form of artificial selection.) Farmers then spray more, or switch to a new chemical.</p>
      <p><b>The figure</b> (hypothetical). ${pct(R.p0)} of the insects start out resistant. Each spraying kills ${pct(1 - R.sS)} of the susceptible insects but only ${pct(1 - R.sR)} of the resistant ones, and the survivors breed back to the same number. The resistant share after a spraying is</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>so it climbs from ${pct(R.p0)} to ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}% and ${F(100 * M.pGen(3), 0)}% in three generations.</p>
      <p><b>Harm beyond the pest.</b> Pesticides can kill nontarget species, such as pollinators and the predators that ate the pest, and can run off into water.</p>
      <p><b>Genetically engineered crops</b> can be made more resistant to pests and diseases: Bt corn and cotton make a protein toxic to certain insects, and herbicide-tolerant crops survive spraying that kills weeds. But planting the same engineered variety everywhere reduces the crop’s genetic diversity, and heavy use of one herbicide has selected for resistant weeds.</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: 'Selection for resistance',
  },
  {
    kicker: '5.7', title: 'Meat production methods', sub: 'feedlots and CAFOs, rotational and free-range grazing',
    body: `
      <p class="lede">Meat is produced in feedlots and <b>concentrated animal feeding operations (CAFOs)</b>, and in pasture-based systems such as <b>rotational grazing</b> and <b>free-range grazing</b>.</p>
      <p><b>CAFOs</b> keep animals in confined spaces and feed them grain- and soy-based diets. They can be more economically efficient, which lowers costs for consumers. But they concentrate manure: a CAFO’s manure can contaminate nearby waterways if it is not properly managed. And the routine use of antibiotics in CAFOs can contribute to the global risk of antibiotic resistance.</p>
      <p><b>Free-range or pasture-based</b> systems let animals feed on grass or forage for most of their lives. Their manure delivers nutrients to the pasture soil, but runoff and erosion remain risks if animals are kept at high density. Rotational grazing can make these systems more sustainable. They need more land, which raises costs for consumers, and not all free-range systems are antibiotic-free.</p>
      <p><b>Meat and resources.</b> Meat production needs more land, water and energy per gram of protein than plant foods do, and it adds nutrient pollution and greenhouse gases such as methane (from ruminants’ digestion and from manure). Its impacts vary with the kind of livestock and the practices used:</p>
      <table class="data">
        <tr><th>per 100 g of protein</th><th>land (m²)</th><th>greenhouse gas (kg CO<sub>2</sub>-eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Global medians, Poore and Nemecek, 2018.) Beef from a beef herd takes about ${Math.round(beef.land / poultry.land)} times the land of poultry and ${Math.round(beef.land / tofu.land)} times that of tofu for the same protein.</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: 'A CAFO and a pasture',
  },
  {
    kicker: '5.7', title: 'Overgrazing and desertification', sub: 'more animals than the grass can regrow for',
    body: `
      <p class="lede"><b>Overgrazing</b> occurs when the livestock population exceeds the land’s capacity to regenerate vegetation.</p>
      <p>It reduces plant cover, and the bare ground erodes and is trampled into compacted soil; all three reduce soil fertility. Overgrazing also reduces biodiversity and lowers the carbon stored in plants and soil.</p>
      <p><b>Desertification.</b> In arid and semi-arid regions, overgrazing can lead to <b>desertification</b>: productive land degrades into desert-like land that can no longer support much plant life. Restoration efforts, soil conservation, and better grazing practices can slow or reverse it.</p>
      <p><b>The figure.</b> On the left, ${M.GRAZE.n} animals graze one pasture without rest. The grass is eaten faster than it regrows, the soil is laid bare and blows and washes away (red); only when the herd is taken off does the grass come back. On the right, the same ${M.GRAZE.n} animals are moved through ${M.GRAZE.paddocks} paddocks in turn, a quarter of the time on each: every paddock is grazed down to half, then rests three times as long while it regrows. That is <b>rotational grazing</b>, which can prevent or minimize the damage.</p>
      <p><b>Eating less meat</b>, especially from ruminants such as cattle and sheep, can lower emissions of CO<sub>2</sub> and N<sub>2</sub>O, conserve freshwater, and reduce reliance on antibiotics and growth hormones. Better feed and precision farming can also reduce the impacts. How large these benefits are depends on the production methods, and on how land no longer used for livestock is then managed.</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: 'Continuous and rotational grazing',
  },
  {
    kicker: '5.8', title: 'Impacts of overfishing', sub: 'catching fish faster than they reproduce',
    body: `
      <p class="lede">Overfishing has made some fish species extremely scarce. That lessens biodiversity in aquatic systems and harms the people who depend on fishing for food and income.</p>
      <p><b>How much can be caught?</b> A fish population regrows fastest at about half its carrying capacity. The largest catch it can sustain year after year is its <b>maximum sustainable yield</b> (MSY). For logistic growth with rate <i>r</i> and carrying capacity <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>The figure</b> (a hypothetical fishery). The fleet takes ${FI.H} thousand tonnes a year, more than the ${M.MSY} the stock can replace. The stock shrinks, which slows its regrowth further, and it collapses: by year ${Math.round(M.BAN)} it is down to ${FI.low} thousand tonnes, a tenth of its capacity, and fishing is stopped. Under the moratorium this stock recovers in about ${Math.round(FI.years - M.BAN)} years.</p>
      <p>Real collapses are often slower to heal. Canada closed the northern cod fishery off Newfoundland in 1992, putting tens of thousands of people out of work; decades later the cod remain far below their former numbers.</p>
      <p><b>More damage.</b> <b>Bycatch</b>, the unwanted fish, turtles, dolphins and seabirds caught in nets, is killed and thrown back. Bottom trawls scrape up seafloor habitat. As large predatory fish are fished out, fleets turn to smaller species lower in the food web.</p>
      <p><b>Remedies</b> include catch limits set below MSY, marine protected areas where no fishing is allowed, and gear that lets bycatch escape.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: 'A fishery collapsing',
  },
  {
    kicker: '5.9', title: 'Impacts of mining', sub: 'overburden, lower-grade ores and acid drainage',
    body: `
      <p class="lede">As the most accessible ores are mined out, mining turns to lower-grade ores. Reaching them takes more energy, water and digging, so it makes more waste and pollution.</p>
      <p><b>Ore grade.</b> At a grade of ${pct(M.ORE.gradeOld)} metal, ${M.rockPer(M.ORE.gradeOld)} tonnes of ore give one tonne of metal; at ${F(100 * M.ORE.grade, 1)}%, it takes ${M.rockPer(M.ORE.grade)} tonnes, four times the rock to dig, crush and dispose of, before counting the overburden above it.</p>
      <p><b>Surface mining</b> removes large amounts of soil and rock, the <b>overburden</b>, to reach the ore below. In <b>strip mining</b>, the figure’s method, a long strip is dug at a time and its overburden is cast into the pit left by the strip before. It strips away the vegetation, so the land erodes easily. <b>Mountaintop removal</b> blasts off the top of a mountain to reach coal seams and dumps the rock into the valleys below. <b>Open-pit</b> mines dig a widening pit.</p>
      <p><b>Subsurface mining</b> reaches deep ores through shafts and tunnels. It disturbs less land, but it is more expensive and more dangerous for miners: cave-ins, explosions of methane, and lung disease from dust.</p>
      <p><b>Wastes.</b> <b>Tailings</b> are the crushed rock left once the ore is extracted; <b>slag</b> is what remains after smelting. Rain through exposed rock and spoil that contains sulfide minerals forms sulfuric acid, which dissolves metals: <b>acid mine drainage</b> (red) that can make streams too acidic and toxic for life.</p>
      <p><b>Reclamation</b> restores mined land: the pits are backfilled, the land regraded, the topsoil returned and the area replanted.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: 'A strip mine',
  },
  {
    kicker: '5.10', title: 'Impacts of urbanization', sub: 'water, carbon and sprawl',
    body: `
      <p class="lede">Urbanization changes the land and the cycles that run through it: it can deplete resources, it disrupts the water cycle, and it adds carbon to the atmosphere.</p>
      <p><b>Saltwater intrusion.</b> Near a coast, fresh groundwater floats on denser seawater. Because seawater is ${G.rhoS} g/cm³ and fresh water ${G.rhoF}, the fresh water reaches ${Math.round(M.GH_RATIO)} times as deep below sea level as the water table stands above it (<i>h</i>, the water table’s height; <i>d</i>, the depth of the salt water):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>The figure.</b> A city’s well draws water from ${G.wellDepth} m below sea level. While the water table at the well stands ${F(wellTable(G.hHi), 1)} m above sea level, fresh water reaches ${Math.round(M.iface(G.well, G.hHi))} m down. As pumping lowers it to ${F(wellTable(G.hLo), 1)} m, the salt water rises to ${Math.round(M.iface(G.well, G.hLo))} m and the well draws it in (red). Each meter the water table falls lets the salt water rise ${Math.round(M.GH_RATIO)} m.</p>
      <p><b>Impervious surfaces</b>, human-made surfaces such as roads, buildings, sidewalks and parking lots, do not let water reach the soil. Less rain refills the groundwater, and more runs off, faster, so floods rise higher (5.13).</p>
      <p><b>Carbon.</b> Through the burning of fossil fuels and through landfills, which give off methane, urbanization increases the CO<sub>2</sub> and other greenhouse gases in the atmosphere.</p>
      <p><b>Urban sprawl</b> is the shift of population from dense cities to low-density suburbs that spread into rural land. It replaces farmland and habitat, and long commutes by car burn more fuel.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: 'Saltwater intrusion under a city',
  },
  {
    kicker: '5.11', title: 'Ecological footprints', sub: 'the land and water it takes to support a way of life',
    body: `
      <p class="lede">An <b>ecological footprint</b> compares the resources an individual or a society demands, and the waste it produces, with what the environment can supply.</p>
      <p>It is measured as the area of biologically productive land and water needed, in <b>global hectares</b> (hectares of world-average productivity): cropland for food and fiber, grazing land, forest for timber, fishing grounds, land under buildings and roads, and the forest that would be needed to absorb the CO<sub>2</sub> from burning fossil fuels. <b>Biocapacity</b> is the area that is actually available.</p>
      <p><b>The figure.</b> The world’s average footprint is about ${FT.per} global hectares per person; biocapacity is about ${FT.bio}. So humanity uses</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>The difference is made up by depleting stocks: overfishing, cutting forests faster than they regrow, and letting CO<sub>2</sub> build up in the air. On the ring, the year’s renewal runs out on day ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, late July (Earth Overshoot Day; the Global Footprint Network put it on 1 August in 2024).</p>
      <p>The largest part, about ${pct(FT.carbon)}, is carbon. A <b>carbon footprint</b> counts only greenhouse gas emissions, in tonnes of CO<sub>2</sub>-equivalent. Footprints differ widely: a person in a high-income country typically has a footprint several times that of a person in a low-income country.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: 'Footprint and biocapacity',
  },
  {
    kicker: '5.12', title: 'Introduction to sustainability', sub: 'using resources without depleting them',
    body: `
      <p class="lede"><b>Sustainability</b> means people living on Earth and using its resources without depleting them for future generations.</p>
      <p><b>Sustainable yield</b> is the amount of a renewable resource that can be taken without reducing the available supply: no more than regrows. The fish in a lake, the timber in a forest, the water in an aquifer are each a stock, filled by regrowth or recharge and drained by what we take.</p>
      <p><b>The figure</b> (hypothetical). The stock regrows by ${Y.R} units a year (blue). The harvest (red) swings between ${Y.R * (1 - Y.swing)} and ${Y.R * (1 + Y.swing)} a year. While the harvest is above ${Y.R}, the stock falls, from ${Y.L0} to ${Math.round(M.stock(Y.run / 2))}; while it is below, the stock refills. Averaged over the cycle the harvest equals the regrowth, so the stock lasts. Take more than ${Y.R} every year and it falls without end.</p>
      <p>(For a living stock, regrowth itself depends on the stock’s size: 5.8’s maximum sustainable yield is the largest harvest a fish population can replace.)</p>
      <p><b>Environmental indicators</b> show whether we are on a sustainable path:</p>
      <table class="data">
        <tr><th>indicator</th><th>what it shows</th></tr>
        <tr><td>biological diversity</td><td>genetic, species and ecosystem diversity, and extinction rates</td></tr>
        <tr><td>food production</td><td>whether the land, water and soil can keep feeding a growing population</td></tr>
        <tr><td>temperature and CO<sub>2</sub></td><td>average global surface temperature and atmospheric CO<sub>2</sub> concentration</td></tr>
        <tr><td>human population</td><td>how many people the resources must support</td></tr>
        <tr><td>resource depletion</td><td>how fast stocks such as fossil fuels, minerals, forests and aquifers are used up</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: 'A stock and its flows',
  },
  {
    kicker: '5.13', title: 'Methods to reduce urban runoff', sub: 'letting rain soak in where it falls',
    body: `
      <p class="lede">Paving a landscape turns rain that would have soaked in into runoff. More water reaches streams, faster, carrying oil, metals, fertilizer and litter, and less recharges the groundwater.</p>
      <table class="data">
        <tr><th>ground</th><th>evapo&shy;transpiration</th><th>runoff</th><th>shallow infiltration</th><th>deep infiltration</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Typical shares of rainfall, from the US Federal Interagency Stream Restoration Working Group, 1998.) From natural cover to a mostly paved city, runoff rises from ${M.COVER[0].run}% to ${M.COVER[3].run}%, ${F(M.COVER[3].run / M.COVER[0].run, 1)} times as much, and infiltration falls from ${M.COVER[0].shallow + M.COVER[0].deep}% to ${M.COVER[3].shallow + M.COVER[3].deep}%. In the figure each drop is 5% of the rain.</p>
      <p><b>Increasing infiltration.</b></p>
      <ul>
        <li><b>Permeable pavement</b>, porous asphalt, concrete or pavers that let water through to the soil beneath.</li>
        <li><b>Planting trees</b> and other vegetation, whose roots open the soil and whose leaves intercept rain and transpire it; rain gardens and green roofs do the same on a small scale.</li>
        <li><b>More public transportation</b>, so fewer roads and parking lots are needed.</li>
        <li><b>Building up, not out</b>: taller buildings house more people on less paved land.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: 'Where the rain goes',
  },
  {
    kicker: '5.14', title: 'Integrated pest management', sub: 'many methods, and chemicals last',
    body: `
      <p class="lede"><b>Integrated pest management (IPM)</b> combines methods to control pest species effectively while minimizing disruption to the environment.</p>
      <p><b>The methods.</b> <b>Biocontrol</b>, releasing a pest’s natural predators, parasites or diseases. <b>Intercropping</b>, growing two or more crops together so a pest finds less of its host and the extra crop shelters predators. <b>Crop rotation</b>, changing the crop each season so pests that depend on one crop die out. And monitoring: farmers scout their fields and act only when a pest reaches an <b>action threshold</b>, the level at which the damage would cost more than the control. Pesticides are kept as a last resort, used in small, targeted amounts.</p>
      <p><b>The figure</b> (hypothetical). Aphids multiply on a crop. Left alone they would reach ${I.K} per plant (gray curve). Scouting finds them at the threshold of ${I.thr} on day ${Math.round(M.T_THR)}; ladybugs (blue) are released, and the aphids decline to ${Math.round(M.aphids(I.days))} per plant by day ${I.days}, with no insecticide sprayed.</p>
      <p><b>Benefits.</b> IPM reduces the risks that pesticides pose to wildlife, to water supplies and to human health, and it slows the evolution of resistance (5.6), since fewer pests are exposed to any one chemical.</p>
      <p><b>Drawbacks.</b> It can be complex and expensive: it takes knowledge of each pest, time spent scouting, and patience while the predators work.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: 'Aphids and their predators',
  },
  {
    kicker: '5.15', title: 'Sustainable agriculture', sub: 'keeping the soil and its fertility',
    body: `
      <p class="lede">Sustainable agriculture produces food without degrading the soil, water and biodiversity future harvests depend on. Its first task is <b>soil conservation</b>: topsoil forms over centuries and can be lost in a few storms.</p>
      <table class="data">
        <tr><th>method</th><th>how it holds the soil</th></tr>
        <tr><td>contour plowing</td><td>rows plowed across the slope, along its contours, so each furrow catches water instead of channelling it downhill</td></tr>
        <tr><td>terracing</td><td>level steps cut into a steep slope: water stops on each step and soaks in</td></tr>
        <tr><td>windbreaks</td><td>rows of trees that slow the wind across a field, so less soil blows away</td></tr>
        <tr><td>perennial crops</td><td>plants that live for years, so their roots hold the soil and it is not plowed each season</td></tr>
        <tr><td>no-till agriculture</td><td>seed planted through last year’s residue, which covers and protects the ground</td></tr>
        <tr><td>strip cropping</td><td>a row crop alternated with a close-growing cover crop that catches what washes off the bare strip</td></tr>
      </table>
      <p><b>The figure.</b> The same storm on two slopes. Rows run straight downhill turn each furrow into a channel, and soil (red) washes to the bottom; terraces hold the water on each step.</p>
      <p><b>Soil fertility.</b> <b>Crop rotation</b> alternates crops so no single nutrient is drained year after year; legumes in the rotation add nitrogen through their root-nodule bacteria. <b>Green manure</b> is a cover crop plowed back into the soil to add organic matter and nutrients. <b>Limestone</b> (calcium carbonate) neutralizes acidic soil so nutrients become available to crops.</p>
      <p><b>Rotational grazing</b> moves livestock regularly between pastures so no one area is overgrazed (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: 'Terraces and downhill rows',
  },
  {
    kicker: '5.16', title: 'Aquaculture', sub: 'raising fish and shellfish in enclosures',
    body: `
      <p class="lede"><b>Aquaculture</b> is the farming of fish, shellfish and aquatic plants in ponds, tanks or net pens. In ${M.AQUA.year} it produced ${pct(M.AQUA.share)} of the world’s aquatic animals, more than wild capture for the first time (FAO, 2024).</p>
      <p><b>Why it has expanded.</b> It is highly efficient at producing food, it needs only small areas of water, and it uses little fuel compared with fishing fleets. It can also take pressure off overfished wild stocks.</p>
      <p><b>Its problems.</b></p>
      <ul>
        <li><b>Waste.</b> Uneaten feed, droppings and drugs flow out of open pens (red), adding nutrients that can cause eutrophication; aquaculture wastewater can contaminate the water around it.</li>
        <li><b>Escapes.</b> Farmed fish that escape may compete or breed with wild fish, weakening the wild population’s adaptations.</li>
        <li><b>Disease.</b> Fish kept at high density catch diseases and parasites more often, and these can spread to wild fish swimming past (blue).</li>
      </ul>
      <p>Carnivorous species such as salmon are also fed fishmeal made from wild-caught fish. Closed tanks that treat and recirculate their water avoid most of these problems, at a higher cost.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: 'A net pen in a bay',
  },
  {
    kicker: '5.17', title: 'Sustainable forestry', sub: 'cutting a forest without losing it',
    body: `
      <p class="lede">Forests can be harvested sustainably: by taking no more wood than grows back, and by protecting the soil, water and wildlife that depend on them.</p>
      <p><b>Ecologically sustainable forestry</b> keeps the forest standing. In <b>selective cutting</b> only some trees, usually the mature ones, are removed, a few at a time, so the canopy, roots and habitat remain. Buffers of uncut trees are left along streams.</p>
      <p><b>The figure</b> (hypothetical). A stand of ${M.STAND.n} trees of mixed ages. Each tree is cut when it matures (red) and a seedling planted in its place; because the ages are spread evenly, a few trees are cut at a time and the forest never disappears.</p>
      <p><b>Reforestation</b> replants trees where forest has been cut or burned. Using and buying <b>recycled wood products</b> reduces the demand for new timber.</p>
      <p><b>Pathogens and insects</b> are controlled with integrated pest management (5.14) and by removing affected trees before the outbreak spreads.</p>
      <p><b>Prescribed burns</b> set small fires under controlled conditions to clear the dead leaves, branches and brush that build up on the forest floor. With less fuel, natural fires are less frequent and less severe; many forests, and some species, depend on fire to renew.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: 'Selective cutting',
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `A common pasture: no one owns it and any of the ${H.herders} herders may graze it.`, facts: s => [['cows now', `${n(s)}`]] },
  grass: { text: 'The grass. More cows share it, so each gets less and gives less milk; the figure draws it shorter as the herd grows.', facts: s => [['milk per cow', `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Up to ${M.BEST} cows, adding one still raises the pasture’s total milk.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Cows past ${M.BEST}: each pays the herder who adds it, but costs the others more milk than it gives. Adding stops paying only at ${M.STOP}.`, facts: s => [['extra cows', `${Math.max(0, n(s) - M.BEST)}`], ['to the herder who adds one', `${F(M.gainToHerder(n(s)), 1)} L/day`], ['to the pasture as a whole', `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: 'Five herders, each deciding alone. No one can stop another from adding a cow.', facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Total milk against the number of cows: n × ${H.v0}(1 − n/${H.max}). It peaks at ${M.BEST} cows.`, facts: s => [['cows', `${n(s)}`], ['total milk', `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: 'A forested hillside sloping down to a stream.', facts: () => [] },
  stream: { text: 'The stream below. Sediment from the clearcut clouds it, and without shade its water warms.', facts: () => [] },
  forest: { text: 'Uncut forest. Roots hold the soil, leaves and litter break the rain, and the canopy shades the ground.', facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: 'The clearcut block: every tree felled at once. Only stumps are left to hold the soil until new trees grow.', facts: s => [['trees standing', `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: 'Rain. On the forest it is intercepted and soaks in; on bare ground it runs off.', facts: () => [] },
  erosion: { text: 'Soil washed off the cleared block, into the stream.', facts: () => [] },
  // 5.3
  cereal: { text: 'World cereal yield, tonnes of grain per hectare (approximate, FAO).', facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: 'A wheat field: the stalks stay the same and the grain heads are drawn in proportion to the yield.', facts: () => [] },
  heads: { text: 'Grain. High-yield varieties put more of each plant into grain, given water and fertilizer.', facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: 'What the high yields need: irrigation, synthetic fertilizer, pesticides, and machinery that runs on fossil fuel.', facts: () => [] },
  // 5.4
  groundwater: { text: 'Groundwater below the fields. Leached nitrate pollutes it, and wells draw it for drinking.', facts: () => [] },
  ditch: { text: 'A drainage ditch: runoff carries soil and nutrients from the fields to streams.', facts: () => [] },
  tilled: { text: 'A tilled field: plowed, loose and bare between the crops, so rain detaches its soil and carries it away.', facts: () => [] },
  notill: { text: 'A no-till field: seeds planted through last year’s residue, which shields the soil from rain and holds water.', facts: () => [] },
  rain2: { text: 'The same rain on both fields.', facts: () => [] },
  soilloss: { text: 'Topsoil washed off: most from the tilled field, little from the covered one.', facts: () => [] },
  nitrate: { text: 'Fertilizer nitrogen. The crop takes up about half; nitrate, soluble and not held by the soil, leaches toward groundwater.', facts: () => [['applied', `${M.FERT.applied} kg/ha`], ['taken up', `${M.N_UPTAKE} kg/ha`], ['leached or washed off', `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `${m.name} irrigation: ${m.how}. Each drop either reaches the roots (blue) or is lost to evaporation and runoff (red); the bar behind gives the shares.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`to deliver ${k(NEED)} m³ to the roots`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: 'A crop field sprayed with the same insecticide every generation.', facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: 'Insects without the resistance trait. The spray kills nearly all of them.', facts: () => [['survive a spraying', pct(R.sS)]] },
  resistant: { text: 'Insects with a heritable resistance trait. Most survive the spray, breed, and pass the trait on.', facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ['share resistant', `${F(100 * M.pGen(g), 1)}%`], ['survive a spraying', pct(R.sR)]]; } },
  boom: { text: 'The spray boom passes once each generation.', facts: () => [] },
  share: { text: 'The share of the population that is resistant, generation by generation.', facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: 'A concentrated animal feeding operation: animals confined at high density and fed grain and soy.', facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: 'Grain and soy feed, grown on cropland elsewhere and brought in.', facts: () => [] },
  cafoherd: { text: 'The confined herd. Cheap to raise per animal, but their manure piles up in one place, and antibiotics are often given routinely.', facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: 'A manure lagoon. If it leaks or overflows, nitrogen, phosphorus and bacteria reach the water.', facts: () => [] },
  stream2: { text: 'A stream downhill of both systems.', facts: () => [] },
  manure: { text: 'Manure runoff from the CAFO: nutrients that cause eutrophication, and bacteria.', facts: () => [] },
  pasture2: { text: 'A pasture: far more land for the same animals. Their manure is spread as it falls and feeds the soil.', facts: () => [] },
  freerange: { text: 'The same herd raised on pasture, eating grass or forage for most of their lives.', facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: 'A pasture grazed without rest by more animals than its grass can regrow for.', facts: s => [['grass left', pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: 'The herd kept on the one pasture, then taken off so it can recover.', facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: 'Bare, trampled soil blows and washes away. In dry regions this is how overgrazing leads to desertification.', facts: () => [] },
  paddocks: { text: 'Four paddocks grazed in turn: each is grazed for a quarter of the cycle and rests for three quarters.', facts: s => { const u = frac(s.c / M.GRAZE.run); return [['herd in paddock', `${M.padHerd(u) + 1}`], ['grass, lowest paddock', pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: 'The same number of animals, moved on before they graze any paddock bare.', facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `The fish stock, in thousand tonnes. Its regrowth is ${FI.r}N(1 − N/${k(FI.K)}): fastest at half the carrying capacity.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} thousand t`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} thousand t/yr`]]; } },
  catch: { text: `The catch: ${FI.H} thousand tonnes a year, above the maximum sustainable yield, until the stock collapses and fishing is stopped.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} thousand t/yr`]] },
  msy: { text: 'The maximum sustainable yield: the largest catch the stock can replace every year.', facts: () => [['MSY', `${M.MSY} thousand t/yr`], ['at a stock of', `${FI.K / 2} thousand t`]] },
  sea: { text: 'The fishing ground. Each fish drawn stands for 25 thousand tonnes of stock.', facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} thousand t`]] },
  fleet: { text: 'The fleet. Its trawl nets also catch unwanted species (bycatch) and drag across the seafloor.', facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : 'no: moratorium']] },
  // 5.9
  bedrock: { text: 'The rock under the seam, left in place.', facts: () => [] },
  overburden: { text: 'Overburden: the soil and rock above the seam. Each strip’s is cast into the pit of the strip before, then all of it is backfilled when the land is reclaimed.', facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `The ore seam: ${F(100 * M.ORE.grade, 1)}% metal, so ${M.rockPer(M.ORE.grade)} tonnes of ore must be mined for each tonne of metal.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ['ore per tonne of metal', `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: 'Acid mine drainage: rain through broken rock and spoil containing sulfides forms sulfuric acid, which carries metals into the stream.', facts: () => [] },
  // 5.10
  sea2: { text: 'The sea: salt water, denser than fresh.', facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Salt water in the aquifer, under the fresh. Its top lies ${Math.round(M.GH_RATIO)} times as deep below sea level as the water table stands above it.`, facts: s => [['depth at the well', `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: 'Fresh groundwater, a lens floating on the salt water, refilled by rain that soaks in.', facts: s => [['water table at the well', `${F(wellTable(gh(s)), 2)} m above sea level`]] },
  city: { text: 'The city: roofs and pavement send rain to the sea as runoff instead of into the aquifer.', facts: () => [] },
  well: { text: `A city well screened ${G.wellDepth} m below sea level. Pumping lowers the water table, and the salt water rises toward it.`, facts: s => [['water drawn', M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ['turns salty when the water table falls below', `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: 'The world’s average ecological footprint: the productive land and water needed to supply one person and absorb their waste.', facts: () => [['footprint', `${FT.per} gha per person`]] },
  carbon: { text: 'The carbon part of the footprint: forest that would be needed to absorb the CO₂ from fossil fuels.', facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} gha per person`]] },
  biocap: { text: 'Biocapacity: the productive land and water actually available per person.', facts: () => [['biocapacity', `${FT.bio} gha per person`]] },
  earths: { text: 'Footprint ÷ biocapacity: how many Earths it would take to renew what people use.', facts: () => [['Earths', F(M.EARTHS, 2)]] },
  year: { text: 'One year. Earth renews a year’s worth of resources by about day 211; the rest of the year draws down stocks.', facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ['overshoot from day', `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: 'A renewable stock: fish in a lake, timber in a forest, water in an aquifer.', facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: 'What regrows or recharges each year: the sustainable yield.', facts: () => [['regrowth', `${Y.R} a year`]] },
  harvest: { text: 'The harvest. Above the regrowth, the stock falls; below it, the stock refills.', facts: s => [['harvest', `${Math.round(M.harvest(s.c))} a year`], ['regrowth', `${Y.R} a year`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Ground with ${c.name}. Of the rain that falls on it, ${c.run}% runs off.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, 'Water returned to the air by evaporation and by transpiration from plants.'),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, 'Runoff: water flowing over the surface to drains and streams, carrying pollutants with it.'),
      plate(`shallow${i}`, 'shallow infiltration', c.shallow, 'Water soaking into the upper soil, where roots take it up or it seeps slowly to streams.'),
      plate(`deep${i}`, 'deep infiltration', c.deep, 'Water soaking down to recharge the groundwater.'),
    ];
  })),
  // 5.14
  nocontrol: { text: `Aphids with no control at all: they grow until the plant can support no more, ${I.K} per plant.`, facts: () => [['carrying capacity', `${I.K} per plant`]] },
  threshold: { text: 'The action threshold: the number at which the damage would cost more than controlling it. Below it, IPM leaves the pests alone.', facts: () => [['threshold', `${I.thr} per plant`]] },
  ipmcurve: { text: 'Aphids under IPM: watched until they reach the threshold, then controlled by predators.', facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} per plant`]]; } },
  plant: { text: 'A crop plant, scouted for pests. Each red dot is 10 aphids.', facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} per plant`]] },
  aphids: { text: 'Aphids suck sap from the plant and spread plant viruses.', facts: s => [['per plant', `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: 'Ladybugs, natural predators of aphids, released as biocontrol once the threshold is reached.', facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : 'not yet']] },
  // 5.15
  terraces: { text: 'Terraces: level steps across the slope. Rain stops on each one and soaks in.', facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: 'Rows plowed straight down the slope. Each furrow becomes a channel, and the water in it picks up speed and soil.', facts: () => [] },
  washoff: { text: 'Soil washed down the furrows, piling up at the foot of the slope and reaching streams.', facts: () => [] },
  rain3: { text: 'The same storm on both slopes.', facts: () => [] },
  // 5.16
  bay: { text: 'A coastal bay: water flows freely in and out of the pen.', facts: () => [] },
  pen: { text: 'An open net pen. Water, waste and disease pass through the net.', facts: () => [] },
  farmed: { text: 'Farmed fish at high density: efficient to feed, but disease and parasites spread easily among them.', facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: 'Waste from the pen: uneaten feed, droppings and drugs drifting with the current.', facts: () => [] },
  escapee: { text: 'An escaped farmed fish. It can compete for food and spawning sites, interbreed with wild fish, and carry disease to them.', facts: () => [] },
  wild: { text: 'Wild fish of the bay, outside the pen.', facts: () => [] },
  // 5.17
  floor: { text: 'The forest floor. With most trees standing, the soil stays covered and held.', facts: () => [] },
  stand2: { text: 'A stand of mixed ages. Each tree is cut at maturity and replaced by a seedling.', facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: 'Trees selected for cutting: only the mature ones, a few at a time, so the forest is never cleared.', facts: s => [['marked now', `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: 'Dead leaves, branches and brush on the floor: fuel for a fire.', facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: 'A prescribed burn: a small fire set under controlled conditions to clear the fuel before a wildfire can find it.', facts: () => [] },
};
