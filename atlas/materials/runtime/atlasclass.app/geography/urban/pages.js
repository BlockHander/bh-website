// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, mapAt } from './world.js';

const n = x => x.toLocaleString('en-US'), pc = x => `${Math.round(x)}%`, mil = v => `${v.toFixed(1)} million`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const W = M.WORLD, G = M.GRAV, gAB = M.gravity(G.a.p, G.b.p, G.dAB), gAC = M.gravity(G.a.p, G.c.p, G.dAC);
const det = M.change(M.DETROIT, 1950, 2020), hou = M.change(M.HOUSTON, 1950, 2020);
const model = k => M.modelOf(k);
const zoneList = k => [...new Set(model(k).zones.map(z => z.short))].join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Cities and urban land use', sub: 'city models, density and sustainability',
    body: `
      <p class="lede">In 1950 ${val(W, 1950)}% of the world’s people lived in cities and towns. By 2018 it was ${val(W, 2018)}%, and the United Nations projects ${val(W, 2050)}% by 2050: the urban population grew from ${n(Math.round(M.URBAN_POP[1950] * 1000))} million to ${M.URBAN_POP[2018]} billion in under seventy years (UN, <i>World Urbanization Prospects 2018</i>).</p>
      <p>The unit asks four questions. <b>Why do cities grow where they do</b>: their site and situation, the hearths where the first cities rose, and the forces (farm surpluses, industry, transportation, trade) that pull people in. <b>How cities relate to one another</b>: the hierarchy of world cities, the rank-size rule and primate cities, and central place theory. <b>How a city is arranged inside</b>: the concentric, sector, multiple nuclei and galactic models, the models of Latin American, African and Southeast Asian cities, and the bid-rent theory beneath them. And <b>what goes wrong and how cities respond</b>: sprawl, segregation, gentrification, informal settlements, pollution, and the planning that tries to make cities sustainable.</p>
      <p>The figure is one city (hypothetical) growing with the world: its blocks are built out to a radius that follows the world’s urban share, 1950 to 2050, tallest at the center where land costs most. ${red('Red')} is the central business district; ${blue('blue')}, two rail lines crossing it.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>6.1</td><td>The origin and influences of urbanization</td></tr>
        <tr><td>6.2</td><td>Cities across the world</td></tr>
        <tr><td>6.3</td><td>Cities and globalization</td></tr>
        <tr><td>6.4</td><td>The size and distribution of cities</td></tr>
        <tr><td>6.5</td><td>The internal structure of cities</td></tr>
        <tr><td>6.6</td><td>Density and land use</td></tr>
        <tr><td>6.7</td><td>Infrastructure</td></tr>
        <tr><td>6.8</td><td>Urban sustainability</td></tr>
        <tr><td>6.9</td><td>Urban data</td></tr>
        <tr><td>6.10</td><td>Challenges of urban changes</td></tr>
        <tr><td>6.11</td><td>Challenges of urban sustainability</td></tr>
      </table>
      <p>Unit 6 is about 12–17% of the AP exam.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: 'A city growing with the world',
  },
  {
    kicker: '6.1', title: 'The origin and influences of urbanization', sub: 'site, situation and the first cities',
    body: `
      <p class="lede">Every city has a <b>site</b>, the physical character of the place it stands on, and a <b>situation</b>, its location relative to other places. Both explain why a city began where it did and why it grew or faded.</p>
      <p><b>Site</b> is the land itself: terrain, water, soil, climate, defensibility. Paris began on the Île de la Cité, an island in the Seine that was easy to defend and to cross; New York has one of the world’s great natural harbors. <b>Situation</b> is connection: what a city lies between. Singapore commands the Strait of Malacca between the Indian Ocean and the South China Sea; New York’s situation was transformed in 1825 when the Erie Canal linked its harbor to the Great Lakes. A good site can lose its value when situation changes (a river port bypassed by rail), and a city can remake its site (Chicago raised its streets; Dubai built islands).</p>
      <p><b>The first urban hearths.</b> Cities arose where farming produced a <b>surplus</b>: food enough that some people could leave the fields to rule, worship, trade, make things and fight. Surplus supported <b>social stratification</b> (priests, rulers, soldiers, artisans), and cities served as centers of religion, government, defense and exchange. The CED names six hearths:</p>
      <table class="data">
        <tr><th>hearth</th><th>an early city</th><th>about</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(Dates are approximate and argued over: archaeologists date the first city-like settlements differently.) Four of the six grew on great rivers (water, silt, transport); Caral grew in a desert valley near the Pacific, fed by the sea and by irrigation.</p>
      <p><b>What drives urbanization since.</b> The Industrial Revolution pulled rural people into factory towns, and farm machinery pushed them off the land. Each new <b>transportation</b> technology reshaped cities: walking cities were compact; streetcars and commuter rail let them stretch along lines; the automobile and highways let them spread in every direction. <b>Communication</b> (the telegraph, the telephone, the internet) let offices separate from factories and headquarters from branches. Cities grow by <b>rural-to-urban migration</b> and by natural increase, and they gain or lose people as their economies boom or decline; a city’s function changes over time, as a mill town becomes a college town or a port becomes a tourist city.</p>
      <p>The figure: the ${blue('rivers')} and the ${red('first urban hearths')}, each rising at its date.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: 'The first urban hearths',
  },
  {
    kicker: '6.2', title: 'Cities across the world', sub: 'megacities, suburbs and edge cities',
    body: `
      <p class="lede">Urbanization is the rise in the share of people living in cities. It is high and slow in the developed world and lower but rapid in the developing world, where most of the world’s urban growth now happens.</p>
      <table class="data">
        <tr><th>region, 2018</th><th>urban</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>world (1950 · 2018 · 2050 projected)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(UN, <i>World Urbanization Prospects 2018</i>; Asia is given as “nearly 50%”.) India, China and Nigeria alone are projected to add ${M.GROWTH.share}% of the world’s urban growth between 2018 and 2050: ${M.GROWTH.india} million, ${M.GROWTH.china} million and ${M.GROWTH.nigeria} million new city dwellers.</p>
      <p><b>Megacities and metacities.</b> A <b>megacity</b> has ${M.MEGACITIES.min} million people or more; a <b>metacity</b>, a term from UN-Habitat, has more than 20 million. There were ${M.MEGACITIES[2018]} megacities in 2018, projected to be ${M.MEGACITIES[2030]} by 2030, most of them in the developing world. Yet ${M.UNDER500K} of all urban dwellers live in settlements of fewer than 500,000.</p>
      <table class="data">
        <tr><th>largest urban agglomerations</th><th>2018</th><th>2030 (projected)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Millions; UN WUP 2018.) Tokyo’s population is projected to shrink as Japan ages, and Delhi to become the world’s largest city around 2028. Megacities grow fastest where natural increase is high and migrants arrive from the countryside, often faster than housing, jobs and infrastructure.</p>
      <p><b>Suburbanization.</b> In the United States after World War II, federally insured mortgages, the GI Bill, cheap cars and the Interstate highways (authorized in 1956) let millions move to <b>suburbs</b>, lower-density residential communities outside the central city. Suburbs grew into new forms. <b>Edge cities</b> (Joel Garreau’s term, 1991) are concentrations of offices and shopping at highway interchanges on the outskirts, with more jobs than bedrooms (Tysons, Virginia). <b>Boomburbs</b> (Robert Lang’s term) are suburbs of more than 100,000 people that kept growing fast for decades (Mesa, Arizona; Plano, Texas). <b>Exurbs</b> lie beyond the suburbs: rural-looking places from which people commute to the metropolitan area.</p>
      <p>The figure: each region raised to its ${red('urban share')}, and the ${blue('ten largest cities')} as columns, growing from 2018 to their 2030 projections.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: 'Urban share by region and the largest cities',
  },
  {
    kicker: '6.3', title: 'Cities and globalization', sub: 'world cities and their hierarchy',
    body: `
      <p class="lede">Globalization has made some cities <b>world cities</b> (or <b>global cities</b>): centers of command and control for the world economy, more tied to one another than to the countries around them.</p>
      <p>Saskia Sassen’s <i>The Global City</i> (1991) named the first three: <b>New York, London and Tokyo</b>. What makes them is not size but <b>function</b>: headquarters of transnational corporations, stock exchanges and banks, and the <b>advanced producer services</b> (finance, law, accounting, advertising, consulting) that serve corporations worldwide. They are also hubs of transportation (the busiest airports), communication, media, research and culture, and they draw talent and capital from everywhere.</p>
      <p><b>A hierarchy.</b> The Globalization and World Cities (GaWC) Research Network ranks cities by how many of the leading producer-service firms have offices there and how big. Its ${M.GAWC.year} ranking of ${M.GAWC.cities} cities:</p>
      <table class="data">
        <tr><th>tier</th><th>cities</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Below the alpha cities come beta and gamma cities, regional centers that link their countries into the network. The hierarchy is not the same as population: Lagos, Dhaka and Karachi are megacities but lower in GaWC’s ranking, while Brussels and Frankfurt, far smaller, rank as alpha cities.</p>
      <p><b>Effects.</b> World cities gain investment, high-paid jobs and influence, and with them high housing costs and sharp inequality between financial workers and the service workers (cleaners, cooks, drivers) the economy also needs. Decisions made in a few cities shape factories and farms on the periphery, which ties world cities to <b>core–periphery</b> relationships (Unit 7).</p>
      <p>The figure: the ${red('world cities')} of GaWC ${M.GAWC.year} (red Alpha++ and Alpha+, gray Alpha), taller by tier, and the ${blue('flows')} between the top ones.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: 'World cities, GaWC 2020',
  },
  {
    kicker: '6.4', title: 'The size and distribution of cities', sub: 'rank-size, primacy, gravity and central places',
    body: `
      <p class="lede">Cities are not scattered at random. Geographers use a few models to describe how their sizes compare and how they are spaced.</p>
      <p><b>The rank-size rule.</b> In a country whose cities follow it, the <i>n</i>th-largest city has 1/<i>n</i> of the largest city’s population: the second half, the third a third, and so on. It describes large, long-urbanized countries with integrated economies, like the United States:</p>
      <table class="data">
        <tr><th>rank</th><th>metropolitan area, 2020</th><th>millions</th><th>rule predicts</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(US Census Bureau, metropolitan statistical areas.) The fit is rough: Los Angeles and Chicago are bigger than the rule predicts, and ranks 6–9 are almost equal.</p>
      <p><b>The primate city rule.</b> In some countries the largest city is more than twice the size of the next and dominates the country’s economy, politics and culture: a <b>primate city</b> (Mark Jefferson, 1939). In 2011 Greater London had ${PRIM(0)} million people, ${M.primacy.toFixed(1)} times Greater Manchester’s ${PRIM(1)} million (ONS, built-up areas). Paris, Bangkok, Lima and Mexico City are other examples. Primacy often follows a capital that was also the colonial port, or a highly centralized state.</p>
      <p><b>The gravity model.</b> Interaction between two places (trips, calls, trade, migration) is proportional to the product of their populations and inversely proportional to the square of the distance between them: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Take hypothetical city ${G.a.name} (${n(G.a.p)}): town ${G.b.name} (${n(G.b.p)}) is ${G.dAB} km away and city ${G.c.name} (${n(G.c.p)}) ${G.dAC} km. ${G.a.name}–${G.c.name} has twice the population product, but four times the squared distance, so ${G.a.name}–${G.b.name} interacts ${(gAB / gAC).toFixed(0)} times as much. Retailers and planners use it to place stores and roads.</p>
      <p><b>Central place theory</b> (Walter Christaller, 1933) explains the size and spacing of settlements as markets. Each <b>central place</b> sells goods and services to the area around it. A good’s <b>threshold</b> is the minimum number of customers needed to support it; its <b>range</b> is the maximum distance people will travel to buy it. Low-order goods (gas, groceries) have small thresholds and ranges, so villages that sell them are many and close together; high-order goods (a hospital, a stadium, a department store) need many customers and people travel far for them, so cities that offer them are few and far apart. On a flat, evenly settled plain the market areas pack as <b>hexagons</b> (circles would leave gaps or overlap), nested in a hierarchy. Real landscapes are not uniform, so the pattern is clearest on plains like the US Midwest or the south of Germany, where Christaller worked.</p>
      <p>The figure: the ${red('ten largest US metros')} beside the ${blue('rank-size prediction')}, and Christaller’s lattice: a ${red('city')}, its ${blue('towns')} at the corners of its market area, and villages at the corners of theirs.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: 'Rank-size and central places',
  },
  {
    kicker: '6.5', title: 'The internal structure of cities', sub: 'models of land use',
    body: `
      <p class="lede">Models of urban structure simplify how land is used inside cities: where commerce, industry and the rich and the poor locate. Each was drawn from particular cities at a particular time, and each has limits.</p>
      <p><b>Bid-rent theory</b> underlies them all: land near the center is the most accessible and so the most valuable, and each user bids for it according to how much it gains from access. Commerce outbids housing near the center; housing outbids farming farther out (the next page draws it). So land values, building heights and density fall with distance from the CBD.</p>
      <p><b>Concentric zone model</b> (Ernest Burgess, 1925, from Chicago): five rings: ${zoneList('burgess')}. Cities grow outward as each zone invades the next. It fits industrial-era American cities, but no real city is a set of perfect rings, and it ignores transport routes and terrain.</p>
      <p><b>Sector model</b> (Homer Hoyt, 1939): land use grows in wedges along transportation routes. Industry follows the rail line; high-class housing follows the best land and roads outward, and low-class housing lies next to industry. It adds direction to Burgess’s rings, but it still has one center.</p>
      <p><b>Multiple nuclei model</b> (Chauncy Harris and Edward Ullman, 1945): a city has several centers, each with its own activity (a port, a university, an outlying business district, an industrial suburb), because some activities attract each other and others repel. It fits the car-age city better.</p>
      <p><b>Galactic city or peripheral model</b> (Harris, 1997): the modern metropolis is a central city surrounded by a <b>beltway</b>, with <b>edge cities</b> of offices, malls and hotels at its interchanges, linked by highways rather than to the old CBD.</p>
      <p><b>Latin American city model</b> (Ernst Griffin and Larry Ford, 1980): a lively CBD and market, with a <b>commercial spine</b> running out from it, flanked by the <b>elite residential sector</b>, where the rich live near the center. Rings of declining quality surround it: the zone of maturity, the zone of <i>in situ</i> accretion (homes still being improved), and at the edge the zone of <b>peripheral squatter settlements</b>. A <b>disamenity sector</b>, the poorest land (a ravine, a dump, a rail line), runs to the center; a <b>periférico</b> (ring road) and industrial parks were added in Ford’s 1996 revision. The pattern reflects colonial planning around a central plaza.</p>
      <p><b>African city model</b> (Harm de Blij): three CBDs, one colonial (high-rises, banks), one traditional (low buildings, older trade), and an open-air market zone, ringed by ethnic and mixed neighborhoods, a mining and manufacturing zone, and informal satellite townships at the edge. It reflects colonial cities built beside older African ones.</p>
      <p><b>Southeast Asian city model</b> (Terence McGee, 1967): organized around the colonial <b>port zone</b>, with a Western commercial zone, an alien commercial zone (where Chinese merchants lived and worked), a government zone, high-class residential areas, new suburbs and squatter areas, and market gardening at the edge, with no formal CBD of its own.</p>
      <p><b>Limits.</b> All the models are static and drawn from a few cities; they understate the effects of terrain, government planning, culture and globalization; and the North American ones were drawn before the suburbs, edge cities and gentrification remade those cities.</p>
      <p>The figure: seven models, held in turn on one board: ${red('red')} commerce, ${blue('blue')} the wealthiest housing, gray industry, disamenity and squatter land; heights fall away from the centers of activity.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: 'Seven models of the city',
  },
  {
    kicker: '6.6', title: 'Density and land use', sub: 'bid rent, density and sprawl',
    body: `
      <p class="lede">Residential density, the number of housing units on a given area of land, varies within a city and between cities, and it shapes how people live, travel and use land.</p>
      <p><b>Bid rent along a transect.</b> In the figure (hypothetical rents), commerce will pay ${M.BID[0].a} for land at the center but its bid falls ${M.BID[0].b} per km, because offices and shops depend on access. Housing pays less at the center (${M.BID[1].a}) but its bid falls more slowly (${M.BID[1].b} per km); farming pays little anywhere (${M.BID[2].a}, falling ${M.BID[2].b} per km). Each parcel goes to the highest bidder: commerce out to ${M.D_CR.toFixed(2)} km, housing out to ${M.D_RA.toFixed(2)} km, then farms. The idea comes from von Thünen’s model of farmland (Unit 5) applied to the city by William Alonso (1964).</p>
      <table class="data">
        <tr><th>density</th><th>typical housing</th><th>units per hectare (about)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p><b>High density</b> (apartment buildings) is found near the CBD, in older cities built before cars, and in cities where land is scarce or expensive (Hong Kong, Mumbai); it supports transit and walking. <b>Medium density</b> (row houses, townhouses, duplexes) is typical of older inner suburbs. <b>Low density</b> (detached single-family houses on their own lots) dominates North American suburbs, where cars, highways and cheap land allowed it.</p>
      <p><b>Urban sprawl</b> is the low-density, car-dependent spread of a city into the countryside, often <b>leapfrogging</b> over undeveloped land. It consumes farmland and habitat, lengthens commutes, raises the cost of roads and pipes per household, and segregates uses (houses here, shops there, jobs elsewhere).</p>
      <p><b>Responses.</b> <b>Smart growth</b> policies steer growth toward compact, mixed-use, walkable places near transit, and protect open land. <b>New urbanism</b> designs neighborhoods like older towns: houses close together near the street, porches, sidewalks, a center within walking distance, and shops, offices and homes mixed (Seaside, Florida, begun in 1981, is the famous example). Critics say new urbanist places can be expensive and that some are suburbs in an old-fashioned style.</p>
      <p>The figure: the transect from the center, ${red('commercial')} towers, ${blue('residential')} high, medium and low density, then farms; behind it the bid-rent lines. The marker finds the highest bidder as it moves.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: 'Bid rent and density',
  },
  {
    kicker: '6.7', title: 'Infrastructure', sub: 'the systems a city runs on',
    body: `
      <p class="lede">Infrastructure is the set of physical systems a city depends on: transportation (roads, rail, ports, airports), water and sewer, electricity and gas, and communication (phone and internet networks). Its location and quality shape where people live and where businesses go.</p>
      <p><b>Transportation and development.</b> A rail line or highway makes the land near it more accessible and so more valuable: development clusters at stations and interchanges (the sector model’s wedges, the galactic model’s edge cities). <b>Transit-oriented development</b> builds dense housing and offices within walking distance of stations. A new beltway can pull offices and shops out of the CBD to the periphery.</p>
      <p><b>Water, sanitation and power.</b> Clean water and sewers were the great public-health achievements of 19th-century cities: London’s sewers, built after the cholera outbreaks and the “Great Stink” of 1858, helped end its cholera epidemics. Today many fast-growing cities cannot extend pipes as fast as people arrive, so informal settlements often lack running water, sewers or reliable electricity; residents buy water from vendors or share standpipes.</p>
      <p><b>Infrastructure and the economy.</b> Good infrastructure attracts investment and lowers the cost of doing business; poor or aging infrastructure (congested roads, failing pipes, power cuts) deters it. Who pays matters: infrastructure is usually built by governments, sometimes with private partners, and decisions about where it goes can favor some neighborhoods over others: US highways built in the 1950s and 1960s often cut through Black neighborhoods.</p>
      <p><b>Communication.</b> High-speed internet now matters as much as roads for where offices locate and where people can work from home; a <b>digital divide</b> leaves poorer and rural areas behind.</p>
      <p>The figure: a city with its ${red('rail line')} and trains above the streets, and its ${blue('water and sewer mains')} under them. The buildings are taller near the stations.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: 'Above and below the streets',
  },
  {
    kicker: '6.8', title: 'Urban sustainability', sub: 'smart growth and its limits',
    body: `
      <p class="lede">Sustainable urban design aims to meet a city’s needs without using up the land, water, energy and air its future depends on. Most of its tools try to make cities more compact, more mixed and less dependent on cars.</p>
      <p><b>The design initiatives</b> the CED names:</p>
      <table class="data">
        <tr><th>initiative</th><th>what it does</th></tr>
        <tr><td>mixed-use development</td><td>homes, shops and offices in the same buildings or blocks, so trips are short</td></tr>
        <tr><td>walkability</td><td>sidewalks, short blocks, destinations close by</td></tr>
        <tr><td>transit-oriented development</td><td>dense building round stations</td></tr>
        <tr><td>greenbelts</td><td>a ring of protected open land round a city (London’s, from 1938, extended after 1955)</td></tr>
        <tr><td>urban growth boundaries</td><td>a line beyond which development is limited (Portland, Oregon, since 1979)</td></tr>
        <tr><td>slow-growth cities</td><td>limits on permits or density to protect character and services</td></tr>
        <tr><td>farmland protection</td><td>conservation easements, agricultural zoning</td></tr>
      </table>
      <p><b>Land.</b> In the figure, the same ${M.HH} households (hypothetical) take ${M.land('sprawl').toFixed(0)} hectares sprawled on large lots (${M.LOT.sprawl} ha each, roads included) and ${M.land('compact').toFixed(2)} hectares in compact mixed-use blocks (${M.LOT.compact} ha each), ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} times less, leaving the rest as greenbelt.</p>
      <p><b>Effects, good and bad.</b> Compact, mixed-use cities use less land and energy per person and make transit work; they can cut driving and emissions. But limiting land for building raises its price: greenbelts and growth boundaries can make housing less affordable and push growth beyond them (to exurbs past London’s green belt). Slow-growth policies can exclude newcomers and keep a place wealthy. Revitalized, walkable neighborhoods can attract investment and also displace their residents (6.10).</p>
      <p>The figure: the same households, ${M.HH} of them, ${red('in mixed-use blocks round a transit stop')} on the right, with the ${blue('greenbelt')} kept round them, and sprawled on large lots on the left.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: 'Sprawl and smart growth',
  },
  {
    kicker: '6.9', title: 'Urban data', sub: 'counting and describing cities',
    body: `
      <p class="lede">Geographers analyze urban change with two kinds of data: quantitative data that can be counted and mapped, and qualitative data that records how people experience a place.</p>
      <p><b>Quantitative data.</b> The US Census, taken every ten years since 1790, counts every resident by age, race, household and housing; it is published for blocks, <b>census tracts</b> (neighborhoods of a few thousand people) and cities, so change can be compared over time and mapped. The American Community Survey adds yearly estimates of income, commuting, education and rent from a sample. Other data: building permits, property values, crime, transit ridership, satellite images of built-up land.</p>
      <table class="data">
        <tr><th>census</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Millions, city proper; US Census Bureau.) Between 1950 and 2020 Detroit lost ${pc(-det)} of its people while Houston grew ${pc(hou)}. The numbers show <i>what</i> changed; explaining <i>why</i> takes more: Detroit’s auto industry shed jobs and moved plants, and its residents (first mostly white families, then Black middle-class families) left for the suburbs; Houston grew with oil, the port and medicine, in a Sun Belt state, and kept annexing its suburbs, so its city limits grew with it. That last point is a warning about data: a city’s official boundaries can change, so the city proper and the metropolitan area tell different stories.</p>
      <p><b>Qualitative data</b> comes from interviews, field observation, photographs, oral histories and residents’ maps of their own neighborhoods. It can show how gentrification feels to long-time residents, or why people choose a neighborhood, which a census table cannot.</p>
      <p><b>Using data well.</b> Scale matters (a city average can hide very different tracts); categories change between censuses; and samples have margins of error. Data can support policy: where to build transit, which neighborhoods need investment.</p>
      <p>The figure: the census counts of ${red('Detroit')} and ${blue('Houston')}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: 'Two cities by census',
  },
  {
    kicker: '6.10', title: 'Challenges of urban changes', sub: 'segregation, gentrification and informal settlements',
    body: `
      <p class="lede">As cities change, some people gain and others are pushed out. Many of the patterns of wealth and race in today’s cities were made by deliberate policy.</p>
      <p><b>Redlining.</b> In the 1930s the federal Home Owners’ Loan Corporation graded neighborhoods for mortgage risk, A (“best”) to D (“hazardous”), and outlined the D areas, very often Black or immigrant neighborhoods, in red. Banks and the Federal Housing Administration then refused or discouraged lending there. Without loans, owners could not buy or repair, and the neighborhoods declined. The Fair Housing Act of 1968 outlawed discrimination in housing, but the gaps in homeownership and wealth persisted.</p>
      <p><b>Blockbusting</b>: real estate agents frightened white owners into selling cheaply by warning that Black families were moving in, then sold the houses to Black families at high prices, which sped up <b>white flight</b> to the suburbs. <b>Filtering</b>: as owners move out, houses pass down to lower-income occupants and are divided into apartments, and without investment they deteriorate, sometimes to abandonment.</p>
      <p><b>Gentrification</b>: middle- and upper-income people move into a low-income neighborhood and renovate or rebuild its housing. It brings investment, repairs, shops and a larger tax base, but rents and property taxes rise and long-time residents, often renters, are <b>displaced</b>. Responses include affordable housing requirements (inclusionary zoning), rent stabilization and community land trusts.</p>
      <p><b>Other challenges.</b> <b>Zoning</b> controls land use; exclusionary zoning (large minimum lots, no apartments) keeps lower-income households out. <b>De jure segregation</b> was segregation by law (racial zoning, then deed restrictions, which the Supreme Court made unenforceable in 1948); de facto segregation persists without it. <b>Urban renewal</b> cleared “blighted” neighborhoods, often Black ones, for highways and projects. <b>Disamenity zones</b> are the poorest, least served areas (a ravine, a dump, land beside a highway), like the disamenity sector of the Latin American model. <b>Squatter settlements</b> or <b>informal settlements</b> are built without legal title on land the residents do not own: the favelas of Rio de Janeiro, Dharavi in Mumbai. They house millions who cannot afford formal housing, often lack water and sewers, and may be cleared; governments increasingly upgrade them with services and titles instead.</p>
      <p>The figure: one neighborhood (hypothetical), 1937 to today. The ${red('redline')} goes round its D blocks; with no loans they decay and filter; then ${blue('renovation')} spreads in and the rent index rises from ${val(M.RENT, 1937)} to ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: 'One neighborhood, 1937 to today',
  },
  {
    kicker: '6.11', title: 'Challenges of urban sustainability', sub: 'sprawl, pollution and the responses',
    body: `
      <p class="lede">Cities concentrate people, industry and traffic, and with them pollution, waste and energy use. Their environmental problems are big, but so are the gains when they are solved.</p>
      <p><b>The challenges.</b> <b>Suburban sprawl</b> consumes farmland and habitat and makes people drive more. <b>Sanitation</b>: fast-growing cities often cannot collect waste or treat sewage. <b>Air and water quality</b>: vehicles, power plants and factories foul the air; runoff from pavement carries oil and chemicals into rivers. <b>Climate change</b>: cities produce a large share of greenhouse gases, and many lie on coasts exposed to rising seas; pavement and buildings make cities hotter than the country around them (the <b>urban heat island</b>). <b>Energy use</b>: heating, cooling and transport. The burdens fall unequally: polluting sites cluster near poor neighborhoods, a concern of <b>environmental justice</b>.</p>
      <p><b>The responses.</b> <b>Regional planning</b> coordinates land use, transit and services across the many local governments of a metropolitan area (Portland’s Metro, an elected regional government, manages its growth boundary). <b>Remediation and redevelopment of brownfields</b>: brownfields are abandoned or underused industrial and commercial sites, possibly contaminated; the US EPA estimates there are more than ${n(M.EPA.brownfields)}. Cleaning the soil and reusing the land brings jobs, housing and parks to old neighborhoods, and saves farmland from sprawl. Other responses: <b>water conservation</b> and green infrastructure for stormwater, <b>renewable energy</b> and efficient buildings, urban farming, bike lanes and transit, recycling and composting, and planting trees to cool streets.</p>
      <p>Each response has costs and critics: cleanup is expensive and may lead to gentrification; regional plans need cooperation that suburbs may refuse.</p>
      <p>The figure: a brownfield (hypothetical), ${BR(0)}; then ${BR(1)}; then ${BR(2)}: ${red('mixed-use buildings')} and a ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: 'A brownfield reborn',
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? 'wealthiest housing' : z.pal === 'dark' ? 'industry or poorest land' : 'housing')]);

export const PLATES = {
  city: { text: 'A city (hypothetical) built out to a radius that follows the world’s urban share, 1950–2050 (UN WUP 2018). Blocks are tallest at the center, where land is dearest, and lower outward: the density gradient.', facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ['world urban', pc(M.at(W, y))]]; } },
  cbd: { text: 'The central business district: the most accessible land, so the most valuable; offices and shops outbid everyone for it and build up.', facts: () => [['tallest block', `${M.blockH(0).toFixed(1)} units`], ['why', 'highest land values: bid rent']] },
  transit: { text: 'Two rail lines crossing at the CBD: transportation made cities grow, and the center is where all lines meet.', facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: 'The great rivers of the first hearths: water for irrigation, silt for fields, a road for boats.', facts: () => M.RIVERS.map(r => [r.name, 'a hearth on its banks']) },
  hearths: { text: 'The first urban hearths, each with an early city, rising at about its date (approximate).', facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, c. ${M.bce(h.y)}`]) },
  urbanshare: { text: 'Each region raised to its urban share in 2018 (UN WUP 2018). Asia is given as “nearly 50%”.', facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: 'The ten largest urban agglomerations, 2018, growing to their projected 2030 populations (UN WUP 2018).', facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `World cities as GaWC ranks them (${M.GAWC.year}): by the offices of the leading firms of finance, law, accounting, advertising and consulting.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} and ${M.tierOf(t).length - 4} more` : M.tierOf(t).join(', ')]) },
  links: { text: 'Flows between world cities: capital, people, information. The world cities are more tied to each other than to their hinterlands.', facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, 'a busy lane']) },
  ranksize: { text: 'The ten largest US metropolitan statistical areas, 2020 Census.', facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: 'The rank-size rule: the nth city has 1/n of the largest’s population.', facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} predicted, ${p.toFixed(2)} actual`]) },
  christaller: { text: 'Central place theory: on a uniform plain, market areas pack as hexagons, nested in a hierarchy. Towns sit at the corners of the city’s market area, villages at the corners of the towns’.', facts: () => [['city', 'high-order goods: few, far apart'], ['towns', '6, around the city'], ['villages', 'low-order goods: many, close together']] },
  range: { text: 'The range: the farthest people will travel for a good. The threshold: the fewest customers it needs to stay in business.', facts: () => [['high-order', 'large range and threshold'], ['low-order', 'small range and threshold']] },
  board: { text: 'One board, seven models of the city, each held in turn.', facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: 'Bid-rent lines (hypothetical): what each use will pay for land at each distance. Each parcel goes to the highest bidder.', facts: () => [...M.BID.map(r => [r.name, `${r.a} at the center, −${r.b} per km`]), ['commerce to', `${M.D_CR.toFixed(2)} km`], ['housing to', `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: 'Commerce outbids everyone near the center, where access is greatest, so it builds tall.', facts: () => [['wins', `0 to ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: 'Housing: apartment towers (high density), row houses (medium), detached houses on lots (low).', facts: () => M.DENS.map(d => [d.level, `about ${d.du} units per ha`]) },
  farm: { text: 'Agriculture: the lowest bid, so it wins only beyond the city’s edge.', facts: () => [['wins', `beyond ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: 'A parcel of land moving out from the center: it goes to the use with the highest bid there.', facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ['highest bid', M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: 'The street grid and a beltway: the roads every other system follows.', facts: () => [] },
  rail: { text: 'A rail line with stations every few blocks: land near the stations is most accessible, so it is built up most.', facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: 'Buildings are taller near the stations: transit-oriented development.', facts: () => [] },
  utilities: { text: 'Water and sewer mains under the streets: the infrastructure no one sees until it fails.', facts: () => [] },
  sprawl: { text: `Sprawl (hypothetical): ${M.HH} households on large lots, ${M.LOT.sprawl} ha each with the roads.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Smart growth (hypothetical): the same ${M.HH} households in four mixed-use blocks round a transit stop, shops below and apartments above.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: 'The greenbelt: the open land kept round the compact town (farms, woods, parks).', facts: () => [['land saved', `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: 'Detroit, city proper, at each census (US Census Bureau).', facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: 'Houston, city proper, at each census (US Census Bureau). It grew partly by annexing its suburbs.', facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: 'The neighborhood (hypothetical), graded as the HOLC graded cities in the 1930s: A best, B still desirable, C declining, D hazardous.', facts: () => M.GRADES.map(g => [g, g === 'D' ? 'outlined in red' : 'lending allowed'])},
  redline: { text: 'The redline: the D blocks, where lenders refused mortgages.', facts: () => [['drawn', '1930s'], ['outlawed', 'Fair Housing Act, 1968']] },
  decay: { text: 'Disinvestment and filtering: with no loans for buying or repair, houses decay and pass to poorer occupants.', facts: () => [] },
  gentrify: { text: 'Gentrification: renovation and new building spread in, and rents rise; long-time renters are displaced.', facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: 'The neighborhood’s rent index (hypothetical; 1937 = 100).', facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ['rent index', `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: 'The site: land by a river, once industrial.', facts: () => [] },
  brownfield: { text: `A brownfield: a closed factory over contaminated soil. The US EPA estimates more than ${n(M.EPA.brownfields)} in the United States.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: 'Redevelopment: mixed-use buildings, homes over shops, on the cleaned land.', facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: 'A park on part of the site: open space, trees to cool the streets, ground to soak up rain.', facts: () => [] },
};
