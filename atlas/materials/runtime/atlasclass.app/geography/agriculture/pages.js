// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const ED = M.edges(), EDLOW = M.edges(M.THUNEN.kLow), r0 = x => Math.round(x);
const U = k => M.USES.find(u => u.key === k);
const A = u => u.E * (u.p - u.c), S = u => u.E * u.f;
const mt = x => (x / 1e6).toFixed(1);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Agriculture and rural land use', sub: 'farming systems, revolutions and von Thünen',
    body: `
      <p class="lede">Farming is the oldest way people have changed the face of the earth, and still the largest: fields and pastures cover more land than anything else humans make. Where people farm, what they grow and how they divide the land depend on climate, culture, technology and, more and more, on a global market.</p>
      <p>In Burundi more than eight of every ten workers farm (${M.AGEMP.Burundi}%); in the United States fewer than two in a hundred do (${M.AG_US}%), and they feed the country with plenty left to sell abroad. Across the world, ${M.AG_WORLD}% of all workers were in agriculture in 2023, ${M.AG_LOW}% in low-income countries and ${M.AG_HIGH}% in high-income ones (ILO estimates, via the World Bank). That gap is the story of this unit: the agricultural revolutions that let fewer farmers feed more people, the models that explain where each crop is grown, and the costs of farming at a planetary scale.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>5.1</td><td>Introduction to agriculture</td></tr>
        <tr><td>5.2</td><td>Settlement patterns and survey methods</td></tr>
        <tr><td>5.3</td><td>Agricultural origins and diffusions</td></tr>
        <tr><td>5.4</td><td>The Second Agricultural Revolution</td></tr>
        <tr><td>5.5</td><td>The Green Revolution</td></tr>
        <tr><td>5.6</td><td>Agricultural production regions</td></tr>
        <tr><td>5.7</td><td>Spatial organization of agriculture</td></tr>
        <tr><td>5.8</td><td>Von Thünen model</td></tr>
        <tr><td>5.9</td><td>The global system of agriculture</td></tr>
        <tr><td>5.10</td><td>Consequences of agricultural practices</td></tr>
        <tr><td>5.11</td><td>Challenges of contemporary agriculture</td></tr>
        <tr><td>5.12</td><td>Women in agriculture</td></tr>
      </table>
      <p>Unit 5 is about 12–17% of the AP exam.</p>
      <p>The figure: each country rises by the share of its workers in agriculture, 2023. ${red('Red')}: half or more. ${blue('Blue')}: under ${M.AG_FEW}%. The pin visits six countries in turn.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: 'Who works the land, 2023',
  },
  {
    kicker: '5.1', title: 'Introduction to agriculture', sub: 'intensive and extensive farming',
    body: `
      <p class="lede"><b>Agriculture</b> is the deliberate tending of crops and livestock to produce food, fiber and fuel. What can be farmed in a place begins with its <b>physical geography</b>: climate (temperature, rainfall and the length of the growing season), soil and terrain. What is farmed depends also on culture, technology and markets.</p>
      <p><b>Intensive</b> agriculture puts a lot of labor and capital (machines, fertilizer, seed, irrigation) into a small area of land, and gets a large output per hectare. It is found where land is scarce or expensive: near cities, and in densely settled river valleys. <b>Extensive</b> agriculture uses little labor and capital per hectare over a large area, where land is cheap or poor: dry grasslands, deserts’ edges, tropical forests.</p>
      <table class="data">
        <tr><th>system</th><th>kind</th><th>where</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Intensive examples.</b> <b>Market gardening</b> (truck farming) grows fruit, vegetables and flowers for nearby city markets, often several crops a year. <b>Plantation agriculture</b> grows one cash crop for export on a large estate in the tropics, traditionally owned by foreigners and worked by many laborers: a legacy of colonialism. <b>Mixed crop and livestock</b> farming, as in the US Corn Belt, grows corn and soybeans and feeds most of them to animals on the same farm, so the farm sells meat rather than grain. Intensive subsistence farming of <b>wet rice</b> in South and East Asia puts enormous labor into small paddies.</p>
      <p><b>Extensive examples.</b> <b>Shifting cultivation</b> (slash and burn, swidden) clears a patch of tropical forest, burns it so the ash fertilizes the poor soil, farms it for about ${M.SHIFT.farmed} years and then lets it regrow for ${M.SHIFT.fallow} or more while the farmers clear another. <b>Nomadic herding</b> (pastoral nomadism) moves herds of goats, sheep, camels or yaks between seasonal pastures in dry lands, a seasonal movement called <b>transhumance</b> when it is up and down mountains. <b>Ranching</b> is the commercial form: cattle or sheep grazing large, fenced holdings.</p>
      <p>Farming is also <b>subsistence</b> (grown to feed the farm family) or <b>commercial</b> (grown to sell); see 5.7.</p>
      <p>The figure: six farms, the intensive systems behind and the extensive in front, each plot sized by the land it uses (schematic). The pillar behind each is the labor and capital it puts into a hectare (schematic): ${red('red')} for the intensive systems, ${blue('blue')} for the extensive ones.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: 'Six farming systems',
  },
  {
    kicker: '5.2', title: 'Settlement patterns and survey methods', sub: 'how rural land is divided',
    body: `
      <p class="lede">Rural settlement takes three broad forms. In a <b>clustered</b> (nucleated) settlement the farm families live together in a village and walk out to their fields. In a <b>dispersed</b> settlement each family lives on its own farm, far from its neighbors. A <b>linear</b> settlement strings houses along a road, a river or a canal.</p>
      <p>How land was surveyed and divided shaped which pattern formed, and the lines are still visible from the air.</p>
      <p><b>Metes and bounds</b> describes a parcel by its natural features and the bearings and distances between them: from a marked tree, so many degrees east of north for so many rods, to a stone heap, and so on round the parcel. It came from England and was used in the thirteen colonies and the states carved from them (Kentucky, Tennessee); the parcels are irregular, and in New England they grew round <b>clustered villages</b> with a meeting house and a common green.</p>
      <table class="data">
        <tr><th>the parcel’s calls (hypothetical)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>from ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods, to ${k.to}</td></tr>`).join('')}
      </table>
      <p>(A rod is ${M.ROD} feet.)</p>
      <p><b>Township and range</b>, the Public Land Survey System set up by the Land Ordinance of ${M.PLSS.ordinance}, laid a grid over most of the land west of the original states. A <b>township</b> is ${M.PLSS.miles} miles square and holds ${M.PLSS.sections} <b>sections</b> of one square mile (${M.PLSS.acres} acres), numbered back and forth from 1 in the northeast corner to ${M.PLSS.sections} in the southeast. The Homestead Act of ${M.PLSS.homestead} gave settlers a quarter section, ${M.PLSS.quarter} acres, so farmers lived on their own land: a <b>dispersed</b> pattern of farmsteads, with roads on the section lines, that still makes the Midwest a checkerboard.</p>
      <p><b>Long lots</b>, used by the French in Quebec and Louisiana (and in parts of Texas from Spanish rule), divide land into narrow strips running back from a river, each with its own river frontage. The farmhouses stand at the front of each lot, so they form a <b>linear</b> settlement along the river road.</p>
      <p>The figure: ${red('red')} the parcel a surveyor walks, call by call; the township’s sections numbered in order, each lit as it is reached; long lots on a ${blue('blue')} river.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: 'Three surveys',
  },
  {
    kicker: '5.3', title: 'Agricultural origins and diffusions', sub: 'hearths and the Columbian Exchange',
    body: `
      <p class="lede">Farming began independently in several <b>hearths</b>, where people domesticated the wild plants and animals around them, and diffused from each. The change from foraging to farming is the <b>First Agricultural Revolution</b> (the Neolithic Revolution), and it made permanent villages, then cities and states, possible.</p>
      <table class="data">
        <tr><th>hearth</th><th>about</th><th>domesticated</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${n(h.ago)} years ago</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Approximate first domestication; the dates are debated and move as new finds are made. Ethiopia, the source of coffee and teff, and eastern North America, with sunflowers and squash, were smaller hearths.)</p>
      <p>Carl Sauer argued that the first farming was <b>vegetative planting</b>, growing new plants from cuttings of old ones (taro, yams), in Southeast Asia, and that <b>seed agriculture</b> came later in other hearths. Domesticated <b>animals</b> came almost all from the Old World hearths (sheep, goats, cattle, pigs, horses); the Americas had the llama, the alpaca, the guinea pig and the turkey.</p>
      <p>Farming diffused from each hearth by <b>relocation</b>, as farmers moved into new land, and by <b>expansion</b> as neighbors adopted it. Into Europe it spread at about ${M.SPREAD_KM} km a year (Ammerman and Cavalli-Sforza). Climate limited it: wheat and barley spread east and west along the latitude of the Fertile Crescent far more easily than maize spread north and south through the Americas.</p>
      <p><b>The Columbian Exchange.</b> After ${M.COLUMBUS} the hearths’ crops crossed the oceans. From the Americas: <b>maize, potatoes, tomatoes, cassava, cacao, peanuts, chili peppers and tobacco</b>, which fed population growth in Europe, Africa and China. To the Americas: <b>wheat, rice, sugarcane, coffee and bananas</b>; <b>cattle, horses, pigs and sheep</b>; and <b>smallpox and measles</b>, which killed most of the Indigenous population. Sugar and coffee plantations, worked by enslaved Africans, remade the Caribbean and Brazil.</p>
      <p>The figure: ${red('red')} farming spreading from each hearth at about ${M.SPREAD_KM} km a year (schematic: each hearth’s reach is capped, and farming reached Australia only with Europeans); then the Columbian Exchange, ${blue('blue')} from the Americas and gray to them.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: 'Hearths and diffusion',
  },
  {
    kicker: '5.4', title: 'The Second Agricultural Revolution', sub: 'machines, chemistry and fewer farmers',
    body: `
      <p class="lede">The <b>Second Agricultural Revolution</b> began in Britain in the 1700s, alongside and feeding the Industrial Revolution, and spread to western Europe and North America through the 1800s and early 1900s. New tools, new rotations and then machines and chemistry let far fewer farmers grow far more food.</p>
      <p><b>New methods.</b> Jethro Tull’s <b>seed drill</b> (${M.INVENT[0].y}) planted seeds in rows instead of scattering them. The <b>Norfolk four-course rotation</b> (wheat, turnips, barley, clover) ended the fallow year: turnips fed livestock through the winter, and clover put nitrogen back into the soil. <b>Enclosure</b> fenced the open fields and commons into private farms, more productive but pushing many villagers off the land.</p>
      <p><b>Machines.</b> ${M.INVENT[1].who}’s <b>mechanical reaper</b> (${M.INVENT[1].y}), ${M.INVENT[2].who}’s <b>steel plow</b> (${M.INVENT[2].y}) for the heavy prairie sod, threshers, and then <b>tractors</b>: ${M.INVENT[4].who} went into mass production in ${M.INVENT[4].y}. <b>Chemistry</b>: the Haber–Bosch process made synthetic nitrogen fertilizer at industrial scale from ${M.INVENT[3].y}. <b>Transport</b>: railroads and, from the 1870s, refrigerated cars and ships carried food far from where it grew.</p>
      <table class="data">
        <tr><th>US</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>farmers, % of the labor force</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>labor-hours to grow 100 bushels of wheat</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Consequences.</b> Better diets and more food supported population growth (Stage 2 of the demographic transition). Farm labor freed by machines moved to the cities and into factory work: <b>rural-to-urban migration</b> on a vast scale, and the industrial workforce of the nineteenth century.</p>
      <p>The figure: ${red('red')} farmers’ share of the US labor force, 1790–1990, with the inventions marked; ${blue('blue')} the hours of labor to grow 100 bushels of wheat. The figures are each a tenth of the workforce, walking from farm to city as the share falls.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: 'Fewer farmers',
  },
  {
    kicker: '5.5', title: 'The Green Revolution', sub: 'high-yield seeds and their costs',
    body: `
      <p class="lede">The <b>Green Revolution</b> was the rapid spread, from the 1940s to the 1970s and after, of a package of <b>high-yield varieties</b> (HYVs) of wheat, rice and maize, with <b>chemical fertilizer, irrigation, pesticides and mechanization</b>, from research stations into the farms of the developing world.</p>
      <p>It began in Mexico in ${M.GREEN.mexico}, where Norman Borlaug bred short-stemmed, disease-resistant wheat; he won the Nobel Peace Prize in ${M.GREEN.nobel}. The <b>semi-dwarf</b> wheats put their growth into grain instead of stalk: fed heavily with fertilizer, tall wheat grew heavy heads and fell over (<b>lodged</b>); the short, stiff varieties stood. The International Rice Research Institute in the Philippines released IR8 rice in ${M.GREEN.ir8}. India and Pakistan sowed the new wheat in the Punjab from the mid-1960s.</p>
      <table class="data">
        <tr><th>India, wheat</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>million tonnes</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Government of India, <i>Agricultural Statistics at a Glance</i>.) India’s wheat harvest grew about tenfold in sixty years while its population rose from ${M.INDIA_POP[1961]} million (1961) to ${n(M.INDIA_POP[2011])} million (2011), and famine, which had killed millions under British rule as late as 1943, did not return.</p>
      <p><b>Positive consequences.</b> Far more food from the same land; fewer famines; lower food prices; less forest cleared for farmland than would otherwise have been needed.</p>
      <p><b>Negative consequences.</b> The package costs money, so larger farmers who could afford seed, fertilizer and pumps gained most, and many smallholders went into debt or sold out. <b>Monocropping</b> of a few varieties cut crop diversity. Fertilizer and pesticide runoff polluted water; heavy irrigation drew down aquifers (the Punjab’s water table is falling) and salted soils (see 5.10). The gains were greatest in Asia and Latin America; much of sub-Saharan Africa, with its varied rain-fed crops (sorghum, millet, cassava) and little irrigation, saw far less.</p>
      <p>The figure: ${red('red')} India’s wheat harvest, decade by decade, and the semi-dwarf wheat whose heavy heads stand while the traditional tall wheat lodges; ${blue('blue')} the inputs that came with it.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: 'The Green Revolution',
  },
  {
    kicker: '5.6', title: 'Agricultural production regions', sub: 'climate and bid-rent',
    body: `
      <p class="lede">Agricultural regions follow first from <b>climate</b>: temperature and rainfall decide what will grow without help. Economic forces, above all the cost of land and the cost of reaching a market, then decide which of the possible crops a farmer chooses.</p>
      <p><b>Climate.</b> Where rainfall is below about ${M.DRY} mm a year, crops need irrigation, so dry lands are used for grazing: <b>nomadic herding</b> in the developing world, <b>ranching</b> in the developed. The <b>wet tropics</b> (warm all year, over about ${n(M.WET_P)} mm) have shifting cultivation in the rain forest, plantations of cash crops, and intensive wet rice where the rain comes in a monsoon. <b>Mediterranean agriculture</b> grows drought-tolerant olives, grapes, figs and citrus where summers are hot and dry (California, central Chile, South Africa’s Cape, southern Australia, the Mediterranean itself). The humid mid-latitudes have <b>commercial grain</b> on their drier edge (the Great Plains’ wheat, Ukraine, the Pampas), <b>mixed crop and livestock</b> in the middle, and <b>dairy</b> where the season is short and cool.</p>
      <table class="data">
        <tr><th>place</th><th>°C</th><th>mm</th><th>farming</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Mean annual temperature and precipitation, rounded climate normals.)</p>
      <p><b>Bid-rent theory.</b> Land near a market is in demand, so it costs more; a farmer there must grow something that earns enough per hectare to pay that rent. So <b>intensive</b> uses (market gardens, dairies) take the land nearest cities and <b>extensive</b> ones (grain, grazing) take the cheaper land farther out. The von Thünen model (5.8) works this out ring by ring. Today, refrigerated trucks and air freight let a crop grow far from where it is sold, so climate matters more and distance less than it did.</p>
      <p>The figure: ten places on graph paper, temperature against rainfall, each lit in turn with how it farms; ${blue('blue')} the dry lands and ${red('red')} the wet tropics.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: 'Climate and farming',
  },
  {
    kicker: '5.7', title: 'Spatial organization of agriculture', sub: 'commercial farming and agribusiness',
    body: `
      <p class="lede"><b>Subsistence</b> farmers grow food mostly for their own families, on small plots with family labor; it remains the way most farmers in the developing world live. <b>Commercial</b> farmers grow crops and animals to sell, and the most commercial farming is organized like any other industry.</p>
      <p><b>Monocropping</b> (one crop in a field year after year) and <b>monoculture</b> (a whole region given to one crop or a few) let a farm specialize, buy the right machines and sell in bulk, at the cost of soil depletion, pests and dependence on one price.</p>
      <p><b>Economies of scale.</b> A big farm spreads the cost of a combine, a barn or a contract over more output, so its cost per bushel or per bird is lower. US farms have grown fewer and larger for ninety years:</p>
      <table class="data">
        <tr><th>United States</th><th>farms</th><th>average size</th></tr>
        <tr><td>1935 (the peak)</td><td>about ${M.FARMS[1935].n} million</td><td>${M.FARMS[1935].acres} acres</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} million</td><td>${M.FARMS[2022].acres} acres</td></tr>
      </table>
      <p>(USDA; the 2022 Census of Agriculture.)</p>
      <p><b>Agribusiness</b> is farming as part of a system of firms: seed, fertilizer and machinery companies upstream, processors, distributors and retailers downstream. <b>Vertical integration</b> is one company owning several stages of that chain. In the US broiler (chicken) industry, an <b>integrator</b> such as Tyson or Pilgrim’s Pride owns the feed mills, the breeder flocks and hatcheries, the birds and the processing plants; the <b>contract grower</b> owns the barns and raises the birds for about ${M.BROILER.weeks} weeks for a fee. More than ${M.BROILER.contract}% of broilers are grown this way (USDA). <b>Horizontal integration</b> is a company buying out others at the same stage, so a few firms dominate meatpacking or seed.</p>
      <p>These networks reach across borders: commercial farms in Brazil or Kenya grow for supermarket chains in Europe, and a few corporations trade most of the world’s grain.</p>
      <p>The figure: a vertically integrated chicken chain, the ${red('red')} integrator’s from feed mill to plant, the ${blue('blue')} barns the contract grower’s, the birds growing as they pass. In front, the average US farm (its area to scale) against the number of farms, 1935 and 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: 'Vertical integration',
  },
  {
    kicker: '5.8', title: 'Von Thünen model', sub: 'rings of land use round a market',
    body: `
      <p class="lede">In <i>The Isolated State</i> (1826), Johann Heinrich von Thünen, a farmer in northern Germany, asked why the land round a market town was used in rings. His answer: each crop’s profit falls with the cost of carting it to market, so each piece of land goes to the use that can pay the most <b>rent</b> at that distance.</p>
      <p><b>Assumptions.</b> One market town in an “isolated state” with no trade outside; flat, uniform land of equal fertility; one way of transport (horse and cart), with cost rising steadily with distance; farmers who all seek the most profit.</p>
      <p><b>Land rent.</b> For each crop the rent a farmer can pay for a hectare is its value at market, minus the cost of growing it, minus the cost of carrying it there: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (yield <i>E</i>, price <i>p</i>, cost <i>c</i>, freight <i>f</i> per tonne per km, distance <i>d</i>). Plotted against distance, each crop’s rent is a falling <b>bid-rent line</b>: steep for crops that are heavy, bulky or perishable for their value, shallow for those cheap to move. The highest line at each distance wins the land.</p>
      <table class="data">
        <tr><th>ring (hypothetical numbers)</th><th>rent at the town</th><th>falls per km</th><th>wins out to</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>$${n(A(u))}</td><td>$${n(S(u))}</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>The rings.</b> (1) <b>Market gardening and dairy</b>: perishable milk and vegetables had to reach the town fresh, and they earn the most per hectare. (2) <b>Forest</b>: firewood and timber were heavy and bulky and the town burned a great deal, so wood was grown close in, surprisingly to modern eyes. (3) <b>Grains and field crops</b>, which keep and are lighter for their value. (4) <b>Ranching</b>: animals walk themselves to market. Beyond, the land is wilderness, worth nothing to farm.</p>
      <p><b>Limitations today.</b> Refrigeration, trucks, railroads and air freight cut and flatten transport costs (in the figure, cutting freight by a quarter pushes the ranching edge from ${r0(ED[3])} to ${r0(EDLOW[3])} km); land is not uniform; governments subsidize; and markets are global, so cut flowers from Kenya and lamb from New Zealand reach Europe. Still, the logic of rent and distance shows up round cities everywhere: dairies and truck farms near them, grain and grazing far away, and globally in the way intensive farming clusters near rich markets.</p>
      <p>The figure: the four bid-rent lines on the graph paper, the stretch where each bids highest drawn bold, and below them the rings they make round the town. A farm’s cart rides out and back; in the middle of each loop freight costs fall and the rings spread.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: 'Von Thünen’s rings',
  },
  {
    kicker: '5.9', title: 'The global system of agriculture', sub: 'commodity chains and coffee',
    body: `
      <p class="lede">Most food now moves through a <b>global system</b>: <b>commodity chains</b> link the farmers who grow a crop to the processors, shippers, roasters, wholesalers and retailers who bring it to the buyer. Who holds power along the chain decides who earns from it.</p>
      <p><b>Coffee</b> is a classic case. It grows only in the tropics (the “bean belt”), mostly on small farms; it is drunk mostly in rich countries far away. In ${M.COFFEE_YEAR} the world grew ${mt(M.COFFEE_WORLD)} million tonnes of green coffee (FAOSTAT):</p>
      <table class="data">
        <tr><th>grower</th><th>million t</th><th>share</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>The beans are exported green, and the <b>value is added</b> where they are roasted, branded and sold: in the United States, Germany, Italy and Japan. A grower may get only a small part of what the drinker pays (in the figure’s hypothetical dollar, ${Math.round(100 * M.VALUE[0].v)}¢). Countries that depend on exporting one or two crops are exposed to their prices, which swing with weather and markets; colonial patterns of export cash crops persist.</p>
      <p><b>Bananas</b> show the political side. US companies such as the United Fruit Company owned vast plantations, railways and ports in Central America from the late 1800s, and their influence over governments gave the phrase “banana republic.” Ecuador is the largest banana exporter today.</p>
      <p><b>Political relationships</b> shape the system: tariffs and subsidies (the US farm bill, the EU’s Common Agricultural Policy) make rich countries’ crops cheaper on world markets; trade agreements and the WTO set rules; food aid can help or undercut local farmers; and countries short of land (the Gulf states, China) buy or lease farmland abroad. <b>Global food distribution networks</b> are long: a disruption (a war in a breadbasket such as Ukraine, a blocked canal) raises prices far away.</p>
      <p>The figure: ${red('red')} the coffee growers, raised by their harvest; ${blue('blue')} the largest importers; beans travel the sea lanes, and the stack in the Pacific is where a dollar of coffee goes (hypothetical).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: 'A commodity chain',
  },
  {
    kicker: '5.10', title: 'Consequences of agricultural practices', sub: 'land, water and soil',
    body: `
      <p class="lede">Every farming practice changes the land it works. Some of the changes last for centuries; some destroy the land’s ability to farm.</p>
      <p><b>Landscape modification.</b> <b>Terraces</b> cut level steps into a slope so water soaks in instead of running off, holding the soil: the rice terraces of Bali, the Philippine Cordilleras and southern China, the Inca terraces of the Andes. <b>Irrigation</b> brings water to dry land, from the canals of ancient Mesopotamia to the center-pivot circles of the Great Plains. <b>Draining wetlands</b> made farmland of the Netherlands’ polders and much of the US Midwest and the Everglades’ edge, at the cost of habitat and natural flood control. <b>Slash and burn</b> clears forest; sustainable with long fallows, it is not when populations grow and fallows shorten. <b>Pastoral nomadism</b> moved herds so grass could recover, but where herds grow or borders and fences stop the movement, land is overgrazed.</p>
      <p><b>Environmental effects.</b></p>
      <table class="data">
        <tr><th>problem</th><th>caused by</th><th>example</th></tr>
        <tr><td>soil erosion</td><td>plowing slopes, bare fields, overgrazing</td><td>the US Dust Bowl of the 1930s</td></tr>
        <tr><td>soil salinization</td><td>irrigation without drainage: the water table rises and evaporating water leaves its salt</td><td>Mesopotamia; Pakistan’s Indus plain; an estimated ${M.SALINE}% or more of the world’s irrigated land</td></tr>
        <tr><td>desertification</td><td>overgrazing, overcultivation and drought on dry land</td><td>the Sahel</td></tr>
        <tr><td>deforestation</td><td>clearing for cattle, soybeans and oil palm</td><td>the Amazon; Indonesia and Malaysia</td></tr>
        <tr><td>water pollution</td><td>fertilizer and manure runoff, pesticides</td><td>the “dead zone” in the Gulf of Mexico</td></tr>
        <tr><td>aquifer depletion</td><td>pumping faster than rain refills</td><td>the Ogallala Aquifer; the Punjab</td></tr>
      </table>
      <p>The <b>Aral Sea</b>, the fourth-largest lake on earth in ${M.ARAL.from} (about ${n(M.ARAL.area1960)} km²), shrank to a fraction of its size after Soviet planners diverted the ${M.ARAL.rivers} to irrigate cotton; the dry bed blows salt and pesticide dust over the farms around it.</p>
      <p><b>Conservation</b> answers: contour plowing, no-till farming, cover crops, crop rotation, windbreaks, drip irrigation, drainage, and rotational grazing.</p>
      <p>The figure: in each storm, rain carries the ${red('red')} topsoil down the bare slope while the terraces hold the ${blue('blue')} water; to the right, irrigation without drainage raises the water table over ${M.SALT.years} years, salt builds at the surface and the crops are stunted, then drainage lowers it again.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: 'Slope and salt',
  },
  {
    kicker: '5.11', title: 'Challenges of contemporary agriculture', sub: 'technology, diets and access to food',
    body: `
      <p class="lede">Agriculture today must feed more than eight billion people, many of them richer and eating more meat, without exhausting the land, the water and the climate. The responses are contested.</p>
      <p><b>Biotechnology.</b> <b>Genetically modified organisms</b> (GMOs) carry genes added in a laboratory: crops that resist insects or herbicides, or “golden rice” with vitamin A. More than ${M.GMO}% of US corn and soybean acres are genetically engineered (USDA). Supporters point to higher yields and less insecticide; critics to herbicide-resistant weeds, the power of seed companies that patent the seed, and uncertain long-term effects; the EU restricts them.</p>
      <p><b>Alternative movements.</b> <b>Organic</b> farming avoids synthetic fertilizers and pesticides. <b>Value-added specialty crops</b> (organic, heirloom, fair-trade or locally branded products) earn more per unit. <b>Fair trade</b> certification promises growers of coffee, cocoa or bananas a minimum price and a premium for their community. <b>Local food movements</b> (farmers’ markets, community-supported agriculture) cut the distance food travels and keep the money near home. <b>Urban farming</b> grows food on rooftops and empty lots; <b>community gardens</b> share plots.</p>
      <p><b>Dietary shifts.</b> As incomes rise, people eat more meat, dairy and processed food, and raising animals takes far more land, water and grain per calorie than growing crops for people. Meat comes increasingly from <b>CAFOs</b> (concentrated animal feeding operations): thousands of animals in confinement, efficient and cheap, but with manure that pollutes water, heavy use of antibiotics, and animal welfare concerns. <b>Aquaculture</b> (fish farming) grows fast: in ${M.FISH.year}, for the first time, farmed aquatic animals (${M.FISH.farmed} million tonnes) outweighed those caught wild (${M.FISH.caught} million tonnes) (FAO).</p>
      <p><b>Access to food.</b> Hunger is mostly a problem of poverty and distribution, not of too little food in the world. A <b>food desert</b> is an area where it is hard to buy affordable, healthy food: the USDA counts a low-income census tract as low-access when at least ${M.DESERT.share}% of its people (or ${M.DESERT.people}) live more than ${M.DESERT.urbanMi} mile from a supermarket in a city, or ${M.DESERT.ruralMi} miles in the country. Food deserts are common in low-income urban neighborhoods and remote rural areas; residents rely on convenience stores and fast food. Food insecurity also rises with conflict, drought and price spikes.</p>
      <p>The figure: a hypothetical city of ${M.CITY.n} by ${M.CITY.n} quarter-mile blocks. The ${blue('blue')} supermarkets each reach a mile; when one closes, the homes beyond a mile from any store, ${red('red')}, become a food desert. To the right, fish farmed and caught, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: 'A food desert',
  },
  {
    kicker: '5.12', title: 'Women in agriculture', sub: 'the farmers who are overlooked',
    body: `
      <p class="lede">Women do a large share of the world’s farm work, yet they have long been undercounted and given less of the land, credit and advice that make farming pay. Their roles vary by region, culture and the type of farming.</p>
      <p><b>How much.</b> Women are about ${M.WOMEN.labor}% of the agricultural labor force in developing countries, from about a fifth in Latin America to around half in parts of Africa and East Asia (FAO, 2011). Agrifood systems employ ${M.WOMEN.agrifoodW}% of all working women in the world and ${M.WOMEN.agrifoodM}% of working men (FAO, 2023). In the United States, ${M.WOMEN.usProducers}% of farm producers were women in 2022 (Census of Agriculture).</p>
      <p><b>What they do.</b> In subsistence farming, women often grow the family’s food crops while men grow cash crops; they also process and market food, fetch water and fuel, and care for small livestock, much of it unpaid family labor that statistics miss. In commercial agriculture many women work as wage laborers on plantations and in packing houses (flowers in Kenya and Colombia, fruit in Chile), often in the least secure jobs.</p>
      <p><b>The gap.</b> Women farm with less: fewer hold title to land (inheritance laws and customs favor men), they get less credit, extension advice, fertilizer and improved seed. So yields on women’s plots are ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lower than on men’s, not for lack of skill. The FAO estimated that equal access would raise yields on women’s farms by ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}%, total farm output in developing countries by ${M.WOMEN.outLo}–${M.WOMEN.outHi}%, and cut the number of hungry people by ${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} million.</p>
      <p><b>Change.</b> Land reforms that give women title, microcredit (the Grameen Bank in Bangladesh), women’s cooperatives and extension programs aimed at women are closing the gap in places. As men migrate to cities for work, women increasingly run the farms they leave behind: the <b>feminization of agriculture</b> in South Asia and parts of Africa.</p>
      <p>The figure: a hundred farm workers in the developing world, ${M.WOMEN.labor} of them ${red('women')}; to the right, yields on men’s and on ${red('women’s')} plots, the gap closing with equal access (FAO’s middle estimate, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: 'Women in agriculture',
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Countries where ${M.AG_FARM}% or more of all workers are in agriculture, 2023 (ILO modeled estimates, via the World Bank). Nearly all are in sub-Saharan Africa, with Afghanistan, Laos and North Korea.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ['low-income countries', `${M.AG_LOW}%`]]),
  between: t(`Countries where ${M.AG_FEW}–${M.AG_FARM - 1}% of workers are in agriculture: most of Asia and Latin America, where farming is shrinking as people move to cities.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Countries where fewer than ${M.AG_FEW}% of workers farm: the rich world, with mechanized, commercial agriculture.`, () => [['United States', `${M.AG_US}%`], ['high-income countries', `${M.AG_HIGH}%`]]),
  agpin: t('Six countries from the most agricultural workforce to one of the least.', () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} and ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Where: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t('Metes and bounds: a parcel described from mark to mark by bearings and distances, as in the deeds of the thirteen colonies. The surveyor walks it call by call.', st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods`], ['to', k.to]]; }),
  village: t('Irregular neighboring parcels, and a clustered village round a green and its meeting house, as in colonial New England.'),
  creek: t('A creek: metes-and-bounds deeds follow natural features, so parcels bend with streams and ridges.'),
  township: t(`A township of the Public Land Survey System (${M.PLSS.ordinance}): ${M.PLSS.miles} miles square, ${M.PLSS.sections} sections of ${M.PLSS.acres} acres, numbered from 1 in the northeast corner back and forth to ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ['one section', `1 square mile, ${M.PLSS.acres} acres`]]),
  homesteads: t(`Farmsteads on quarter sections (${M.PLSS.quarter} acres, the Homestead Act of ${M.PLSS.homestead}): each family on its own land, a dispersed settlement.`, () => [['quarter section', `${M.PLSS.quarter} acres`]]),
  longlots: t(`Long lots: narrow strips about ${M.LONGLOT.ratio} times as deep as their river front, each with a landing; houses in a line along the river road.`, () => [['used in', 'Quebec, Louisiana, parts of Texas']]),
  river: t('The river: in French North America the highway, so every lot needed a piece of its bank.'),
  spread: t(`Farming spreading out from the hearths at about ${M.SPREAD_KM} km a year, the rate estimated for Europe (schematic).`, st => [['years ago', n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t('The hearths of domestication, each pin rising at its approximate date.', () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`The Columbian Exchange, after ${M.COLUMBUS}: blue from the Americas, gray to them.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t('Farmers as a share of the US labor force (USDA). Ninety in a hundred workers farmed in 1790; under three in 1990.', st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t('Labor-hours to grow 100 bushels of wheat (USDA): walking plow and hand sowing in 1830, horse-drawn machines by 1890, tractors and combines after.', () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t('The inventions of the Second Agricultural Revolution.', () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t('Where the workers are: each figure is a tenth of the US labor force, walking from farm to city as the farm share falls.', st => [['on the farm', `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} of 10`]]),
  indiawheat: t('India’s wheat harvest, million tonnes, by crop year (Government of India).', () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t('Traditional tall wheat: given fertilizer, its heavy head pulls the weak stalk over (lodging), and the grain is lost.'),
  dwarf: t(`Semi-dwarf wheat, bred by Norman Borlaug in Mexico from ${M.GREEN.mexico}: a short, stiff stalk that carries a heavy head of grain.`, () => [['Nobel Peace Prize', `${M.GREEN.nobel}`], ['IR8 rice', `${M.GREEN.ir8}`]]),
  inputs: t('The Green Revolution package: the seeds yield only with the rest.', () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Dry lands, under about ${M.DRY} mm of rain a year: grazing (nomadic herding, ranching), or crops only with irrigation.`),
  tropics: t(`The wet tropics: warm all year and over about ${n(M.WET_P)} mm: shifting cultivation, plantations and wet rice.`),
  places: t('Ten places, temperature against rainfall, and how each farms (rounded climate normals).', st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t('The integrator: one company owns the feed mill, the breeding flocks and hatchery, the birds and the processing plant (vertical integration).', () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`The contract grower owns the barns and the land and raises the integrator’s birds for a fee; more than ${M.BROILER.contract}% of US broilers are grown this way.`),
  store: t('The supermarket: the retailer at the end of the chain.'),
  birds: t(`The birds: chicks from the hatchery, grown in about ${M.BROILER.weeks} weeks, processed and sold.`),
  scale: t('Fewer, bigger farms: the average US farm (area to scale) and the number of farms (USDA).', () => [['1935', `${M.FARMS[1935].n} million farms, ${M.FARMS[1935].acres} acres`], ['2022', `${M.FARMS[2022].n} million farms, ${M.FARMS[2022].acres} acres`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: rent $${n(A(u))} a hectare at the town, falling $${n(S(u))} for each km (hypothetical: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [['yield E', `${u.E} t/ha`], ['price − cost', `$${u.p - u.c}/t`], ['freight f', `$${u.f} per t per km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t('The market town: the one market of the isolated state.'),
  probe: t('A farm at this distance grows whatever bids the highest rent there.', st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ['best use', b ? b.name : 'none (wilderness)'], ['rent', b ? `$${Math.round(M.rent(b, d, k))} per ha` : '$0']]; }),
  coffee: t(`Coffee growers, ${M.COFFEE_YEAR}, raised by their harvest of green coffee (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} million t`])),
  importers: t('The largest importers of green coffee, where it is roasted, branded and drunk.'),
  routes: t('The sea lanes from the growers’ ports to the roasters: Santos to New York and Rotterdam, Ho Chi Minh City to Genoa, Buenaventura to New Orleans, Djibouti to Hamburg.'),
  value: t('Where a dollar of retail coffee goes along the chain (hypothetical): most of the value is added after the beans leave the grower.', () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t('A bare, plowed slope in a storm: water runs off and carries the topsoil away (erosion).'),
  terraces: t('Terraces: level steps hold the rain long enough to soak in, and the soil stays.'),
  salt: t('Salinization: irrigation without drainage raises the water table; water drawn up to the surface evaporates and leaves its salt, and the crops are stunted. Drainage lowers it again.', st => [['years of irrigation', `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `about ${M.SALINE}% or more of irrigated land hurt by salt`]]),
  desert: t(`Homes more than ${M.DESERT.urbanMi} mile from any supermarket (hypothetical city): the USDA’s urban test for low access.`),
  homes: t('Homes within a mile of a supermarket.'),
  stores: t('Supermarkets, each with the mile around it. Store C closes and reopens over the loop.', st => [['store C', M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : 'closing or reopening']]),
  fish: t(`Aquatic animals, ${M.FISH.year}: farmed outweighed wild-caught for the first time (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} million t`], ['capture', `${M.FISH.caught} million t`]]),
  women: t(`Women: about ${M.WOMEN.labor}% of the agricultural labor force in developing countries (FAO).`),
  men: t(`Men: about ${100 - M.WOMEN.labor}%.`),
  yields: t(`Yields on men’s and women’s plots: women’s ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lower for want of land, credit, seed, fertilizer and advice. Equal access closes the gap (FAO).`, () => [['output in developing countries', `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ['hungry people', `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} million`]]),
};
