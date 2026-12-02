// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), D = Math.PI / 180;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0, dz = 0) => ({ target: [X + dx, 0, dz], az: 0, el: 62, dist: 62 });
const dens = d => n(Math.round(d));
const gain = Object.entries(M.CHANGE).filter(([, v]) => v > 0), loss = Object.entries(M.CHANGE).filter(([, v]) => v < 0);
const stName = st => M.STATE_NAMES[st] || st;
const merc60 = M.mercArea(60), mercG = M.mercArea(M.GREENLAND_LAT);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Thinking geographically', sub: 'maps, data, scale and regions',
    body: `
      <p class="lede">Geography asks two questions of everything: <b>where</b> is it, and <b>why there</b>? Human geography asks them of people: where they live, how they use the land, how ideas and goods move between places, and how places differ and connect.</p>
      <p>Geographers answer with a small set of tools that the rest of the course uses again and again: <b>maps</b> (and the choices every map makes), <b>data</b> about places (where it comes from and who uses it), <b>spatial concepts</b> (location, place, distance, pattern), the <b>interaction</b> of people and their environment, <b>scale</b> (the same question looks different at different sizes of area) and <b>regions</b> (how we divide the world into areas that hang together).</p>
      <p>The figure is a thematic map: each country is raised by its <b>population density</b>, the people per square kilometer of land, one class at a time (World Bank, 2022). The world as a whole averages ${M.WORLD_DENSITY}. Bangladesh has ${dens(M.DENSITY['Bangladesh'])}; Mongolia ${dens(M.DENSITY['Mongolia'])}. A map like this shows a pattern no table could: people crowd into South and East Asia, Europe and the Nile, and leave the deserts, the far north and the interior of Australia almost empty.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>1.1</td><td>Introduction to maps</td></tr>
        <tr><td>1.2</td><td>Geographic data</td></tr>
        <tr><td>1.3</td><td>The power of geographic data</td></tr>
        <tr><td>1.4</td><td>Spatial concepts</td></tr>
        <tr><td>1.5</td><td>Human–environmental interaction</td></tr>
        <tr><td>1.6</td><td>Scales of analysis</td></tr>
        <tr><td>1.7</td><td>Regional analysis</td></tr>
      </table>
      <p>Unit 1 is about 8–10% of the AP exam, but its ideas run through every other unit: you will use scale, region, distance decay and map reading in all of them.</p>`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: 'People per square kilometer',
  },
  {
    kicker: '1.1', title: 'Introduction to maps', sub: 'every map is a choice',
    body: `
      <p class="lede">A map is a model of the earth: it shows some things and leaves out others, and because the earth is round and paper is flat, every flat map distorts something. Reading a map well means asking what it was made to show, and what it gave up.</p>
      <p><b>Reference maps</b> show where things are: political maps (borders, capitals), physical maps (mountains, rivers), road maps, <b>topographic maps</b> (elevation drawn as contour lines), plat maps of property lines. <b>Thematic maps</b> show the spatial pattern of one topic:</p>
      <table class="data">
        <tr><th>thematic map</th><th>how it shows the data</th><th>example</th></tr>
        <tr><td><b>choropleth</b></td><td>areas shaded by a rate or class</td><td>population density by country (the cover)</td></tr>
        <tr><td><b>dot density</b></td><td>one dot for a set number of things</td><td>one dot per 10,000 people</td></tr>
        <tr><td><b>graduated symbol</b></td><td>a symbol sized by the amount</td><td>circles sized by a city’s population; House seats (1.3)</td></tr>
        <tr><td><b>isoline</b></td><td>lines joining points of equal value</td><td>contours of elevation, isotherms of temperature</td></tr>
        <tr><td><b>cartogram</b></td><td>each area resized by its value</td><td>countries drawn by population: India huge, Russia small</td></tr>
      </table>
      <p>A choropleth works only with rates or shares (people per km², percent), not raw totals: big areas would look important just for being big. A dot density map shows clustering inside an area that a choropleth hides.</p>
      <p><b>Projections.</b> Moving the round earth onto a flat surface distorts <b>shape, area, distance or direction</b>; a projection chooses which to keep. The figure draws the same land four ways, with Greenland in ${red('red')} and Africa in ${blue('blue')}. Africa is ${f1(M.AREA.Africa / M.AREA.Greenland)} times as large as Greenland.</p>
      <table class="data">
        <tr><th>projection</th><th>keeps</th><th>distorts</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p>The <b>Mercator</b> keeps angles, so a straight line is a constant compass bearing, which made it the sailor’s map. The price is area: it enlarges every place by the square of the secant of its latitude, ${f1(merc60)} times at 60°, ${f1(mercG)} times at Greenland’s middle, so Greenland looks as large as Africa. The <b>Gall–Peters</b> keeps area but stretches the tropics tall; Arno Peters promoted it in 1973 as fairer to the Global South. The <b>Robinson</b> is a compromise that distorts a little of everything. The <b>Goode homolosine</b> keeps area and cuts the oceans open to keep the continents’ shapes.</p>
      <p>The ${red('red')} circle is the same true size everywhere, 5° across. Watch it slide north: on the Mercator it swells; on the equal-area maps its area stays the same while its shape squeezes.</p>
      <p><b>Map scale</b> is the ratio of distance on the map to distance on the ground, written as a representative fraction, a scale bar or words. A <b>large-scale</b> map (1:${n(M.RF.large)}, 1 cm to ${M.RF.large / 100000} km) shows a small area in great detail; a <b>small-scale</b> map (1:${n(M.RF.small)}, 1 cm to ${n(M.rfKm(M.RF.small))} km) shows a large area with little detail. Large scale, large detail.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: 'One world, four projections',
  },
  {
    kicker: '1.2', title: 'Geographic data', sub: 'from the field to the satellite',
    body: `
      <p class="lede">Geographers collect data about places in the field and from far above, and from individuals as well as organizations. Each kind answers different questions, and each has limits.</p>
      <p><b>Field observation</b> is going to a place and recording it: sketches, photographs, counts of traffic or shoppers, notes on land use and buildings, interviews. It gives rich detail about one place, but takes time and covers a small area. <b>Surveys</b> and <b>interviews</b> ask people about their lives, choices and perceptions; they can measure what no satellite can see (why people moved, what a neighborhood means to them), but depend on who answers and how the questions are asked. Travel narratives, photos, policy documents, media and personal accounts are <b>qualitative</b> sources: they describe and explain.</p>
      <p><b>Census</b> data are a government’s count of every person and household; the United States has taken one every ten years since ${M.CENSUS.first}. A census is <b>quantitative</b>: numbers by area, comparable between places and over time.</p>
      <p><b>Remote sensing</b> gathers data from a distance, by satellites, aircraft and drones: land cover, crops, the spread of cities, the light of cities at night, the damage after a flood. Landsat has imaged the whole earth since ${M.GPS.landsat}. The <b>Global Positioning System (GPS)</b> fixes absolute location: ${M.GPS.sats} satellites (the system is built for that many, in six orbits about ${n(M.GPS.km)} km up) broadcast their time and position, and a receiver with ${M.GPS.need} in view works out its latitude, longitude, height and clock.</p>
      <p>A <b>geographic information system (GIS)</b> is software that stores data about places in layers, each layer one theme over the same ground, so they can be laid over one another and compared. Overlaying shows relationships that no single layer shows.</p>
      <p>The figure is a small GIS of Egypt: a layer of land, a layer of the Nile (${blue('blue')}, a line), a layer of where people live (${red('red')}, areas) and a layer of cities (points). Apart, each is a fact; laid together, they show why Egypt’s ${n(M.EGYPT.pop)} million people averaging ${Math.round(M.EGYPT.density)} per km² is misleading: about ${Math.round(M.EGYPT.share * 100)}% of them live in the Nile valley and delta, on about ${Math.round(M.EGYPT.land * 100)}% of the land, where the density is nearer ${n(M.egyptValley())} per km². The ${red('red')} satellite above images the ground in strips as it crosses; the ${blue('blue')} GPS satellites fix a receiver in Cairo.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: 'A GIS in layers',
  },
  {
    kicker: '1.3', title: 'The power of geographic data', sub: 'who uses it, and for what',
    body: `
      <p class="lede">Geographic data are used by governments, businesses and organizations to make decisions at every scale, from where to put a bus stop to how to share out a nation’s power.</p>
      <p><b>Policy makers.</b> The US Constitution ties representation to the census. After each count the 435 seats of the House of Representatives are reapportioned among the states by population; states then redraw their district lines, and the federal government uses the counts to share out hundreds of billions of dollars a year for schools, roads and health care. The figure shows the result of the ${M.CENSUS.year} census: ${M.moved()} seats moved from states that grew slowly to states that grew fast, ${red('red')} the gainers (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) and ${blue('blue')} the losers (${loss.map(([s]) => stName(s)).join(', ')}, each −1). Each state’s disc is sized by its seats: a graduated symbol map. With ${n(M.CENSUS.apportion)} people counted for apportionment, a seat stands for about ${n(M.perSeat())} people.</p>
      <table class="data">
        <tr><th>user</th><th>scale</th><th>example</th></tr>
        <tr><td>national government</td><td>national</td><td>apportionment and federal funding from the census</td></tr>
        <tr><td>state and city governments</td><td>regional, local</td><td>drawing districts; where to build a school, a clinic or a transit line</td></tr>
        <tr><td>businesses</td><td>local to global</td><td>where to open a store (customers, income, competitors, traffic); where to site a factory or warehouse</td></tr>
        <tr><td>nongovernmental organizations</td><td>local to global</td><td>mapping where disease, hunger or disaster damage is worst, to send aid there</td></tr>
        <tr><td>public health</td><td>local</td><td>John Snow’s map of cholera deaths, London, 1854</td></tr>
      </table>
      <p>In 1854 the physician <b>John Snow</b> mapped cholera deaths in Soho, London, and found them clustered around the Broad Street water pump; he persuaded the parish to remove its handle, and the map became the classic case of spatial data solving a problem. After the January 2010 earthquake in Haiti, volunteers mapped Port-au-Prince’s streets and damage from satellite images in days, guiding rescue teams.</p>
      <p>Data are also power in another sense: who collects them, which places and people they count, and how they are mapped shapes decisions. An undercount of a neighborhood means less money and less representation for it.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: 'The House after the 2020 census',
  },
  {
    kicker: '1.4', title: 'Spatial concepts', sub: 'location, place, distance and pattern',
    body: `
      <p class="lede">A few ideas let geographers describe where anything is and how places relate: location, place, space, distance and pattern.</p>
      <p><b>Absolute location</b> is a position on the earth’s grid: latitude and longitude (${M.PLACE.name}, about ${M.PLACE.lat}° N, ${Math.abs(M.PLACE.lon)}° W) or a street address. <b>Relative location</b> is position in relation to other places: “on the Potomac River, between Maryland and Virginia, between Baltimore and Richmond.” Relative location changes as connections change; absolute location does not.</p>
      <p><b>Place</b> is a location with meaning: its physical and human characteristics, and the <b>sense of place</b> people attach to it (home, a sacred site, a hometown team). <b>Space</b> is the area between places, and how things are arranged in it.</p>
      <p><b>Distance</b> can be absolute (kilometers, miles) or relative (travel time, cost). <b>Time-space compression</b>, David Harvey’s term, is the shrinking of relative distance as transportation and communication speed up: a message that took weeks by ship takes a second by internet. <b>Friction of distance</b> is the effort distance costs; <b>distance decay</b> is its result: interaction between places falls as distance grows. Waldo Tobler put it as geography’s “first law” (${M.TOBLER}): everything is related to everything else, but near things are more related than distant things.</p>
      <p>The figure shows distance decay around a market town (the numbers are hypothetical). People live evenly over the land, but the share who shop in town halves with each kilometer:</p>
      <table class="data">
        <tr><th>distance</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>shoppers per 100 people</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>trips from the ring (100 people per km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Each ring holds more people than the one inside it, so the total from a ring can rise before it falls: the ${red('red')} walkers are the shoppers. Their number per ring peaks at 2 km even though the share falls from the first kilometer.</p>
      <p><b>Pattern</b> is the arrangement of things in space. Things are <b>clustered</b> (or agglomerated) when close together, <b>dispersed</b> when spread out evenly, and random when neither. Other patterns are <b>linear</b> (towns along a river or a highway) or circular. <b>Elevation</b>, height above sea level, shapes many patterns: climate, farming and settlement change with it. The three boards show ${M.PATTERN_N} points each: clustered, random, dispersed.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: 'Distance decay',
  },
  {
    kicker: '1.5', title: 'Human–environmental interaction', sub: 'the land shapes people; people reshape the land',
    body: `
      <p class="lede">People depend on their environment for water, food, energy and materials, and they change it: they drain it, terrace it, irrigate it, clear it and pave it. How much the environment limits people has been one of geography’s oldest arguments.</p>
      <p><b>Environmental determinism</b> held that the physical environment, above all climate, determines human behavior and the level of a society’s development. Ellen Churchill Semple and Ellsworth Huntington argued in the early twentieth century that temperate climates bred energetic, advanced peoples and tropical ones did not. The idea was used to justify colonialism and racism, and it fails the evidence: similar environments hold very different societies, and societies change much faster than climates.</p>
      <p><b>Possibilism</b>, from the French geographer Paul Vidal de la Blache, holds that the environment sets limits and offers possibilities, and that people choose among them using their culture and technology. Most geographers today work in that spirit, while recognizing that some environments make some choices far harder.</p>
      <p>The figure shows two answers to difficult land. In the <b>Netherlands</b>, about ${M.NL.below}% of the country lies below sea level; its lowest point is −${-M.NL.lowest} m. The Dutch built <b>dikes</b> to hold back the sea and drained the land behind them into <b>polders</b> (${red('red')}), lifting the water out first with windmills, then with steam and electric pumps. The Afsluitdijk (${M.NL.afsluit}) closed off the Zuiderzee with a dam ${M.NL.afsluitKm} km long. In the section, the ditch fills with rain and seepage and the mill lifts the water over the dike to the sea (${blue('blue')}). On the mountains of Ifugao in the Philippines, farmers cut the hillsides into flooded <b>terraces</b> for rice, the Banaue rice terraces (UNESCO World Heritage, ${M.TERRACE.unesco}), so that water runs from step to step.</p>
      <p>Interaction also does harm. <b>Sustainability</b> means using resources in ways that meet present needs without ruining them for the future. When Soviet planners diverted the rivers feeding the Aral Sea to irrigate cotton from the 1960s, the sea shrank to a fraction of its size and its fishing towns were stranded. On the Great Plains, plowing up the grassland and then drought brought the Dust Bowl of the 1930s. Land use (farming, cities, mining), the depletion of resources such as aquifers and forests, and pollution are all human–environment interactions; so are conservation, renewable energy and restoring wetlands.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: 'Land made by people',
  },
  {
    kicker: '1.6', title: 'Scales of analysis', sub: 'the same data, different patterns',
    body: `
      <p class="lede">Geographers look at a question at different <b>scales of analysis</b>: global, regional, national and local. The same data, grouped over larger or smaller areas, can show very different patterns, and a pattern at one scale can hide the opposite pattern at another.</p>
      <p>Don’t confuse two meanings of scale. <b>Map scale</b> is the ratio of map distance to ground distance (1.1); the scale bar on the figure shows ${M.KM_BAR} km. <b>Scale of analysis</b> is the size of the area being studied, or the size of the units the data are grouped into: the world, a region of countries, a country, its states, its counties, a city, a neighborhood.</p>
      <p>The figure groups one data set, the 2020 presidential election, at two scales. At the <b>national</b> scale it is one result: Joe Biden won the popular vote, ${f1(M.share('biden'))}% to Donald Trump’s ${f1(M.share('trump'))}%, of ${n(M.VOTE.total)} votes. At the <b>state</b> scale, the map splits: Biden carried ${M.BIDEN.length} states and the District of Columbia, Trump ${M.TRUMP.length}, and the electoral votes went ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. At the <b>county</b> scale, the map would look different again: Trump won about ${n(M.COUNTIES.trump)} of the roughly ${n(M.COUNTIES.all)} counties, mostly rural ones with few voters, while Biden won the populous metropolitan counties. Which map is “right”? Each is true at its scale; each answers a different question.</p>
      <table class="data">
        <tr><th>scale of analysis</th><th>question it answers</th></tr>
        <tr><td>global</td><td>where in the world is population growing fastest?</td></tr>
        <tr><td>regional</td><td>how does Southeast Asia compare with South Asia?</td></tr>
        <tr><td>national</td><td>is the United States’ population growing?</td></tr>
        <tr><td>local</td><td>which neighborhoods of a city are gaining people, and which losing?</td></tr>
      </table>
      <p>Data grouped at a large scale of analysis (a whole country) give one average; at a smaller one (states, counties) they show the variation inside it. National averages hide regional and local differences: a country’s income per person says nothing about the gap between its richest and poorest provinces. Choosing the scale is part of the argument, so AP questions often ask how a pattern changes when the scale does.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: 'One election at two scales',
  },
  {
    kicker: '1.7', title: 'Regional analysis', sub: 'formal, functional and perceptual regions',
    body: `
      <p class="lede">A <b>region</b> is an area that shares one or more characteristics, or is tied together by connections. Dividing the world into regions (regionalization) makes it easier to study, but regions are made by people, and their boundaries are often blurred, overlapping and contested.</p>
      <p>A <b>formal region</b> (uniform or homogeneous) is defined by a characteristic shared throughout it: a language, a religion, a climate, a crop, a government. Its edge can be measured, though for cultural traits it is often a gradual transition zone. Countries and states are formal regions; so is the Corn Belt, or the area where French is the main language. The figure first shows the <b>South</b> as the Census Bureau defines it (${blue('blue')}): ${M.SOUTH.length} states and the District of Columbia, chosen for statistics, with a sharp edge.</p>
      <p>A <b>functional region</b> (nodal) is organized around a <b>node</b>, a central place, and defined by connections to it: commuting to a city, a newspaper’s readers, a TV station’s signal, a pizza shop’s delivery area, an airline’s hub. It is strongest at the node and fades outward, following distance decay (1.4). The figure then shows ${M.NODE.name}’s functional region (${red('red')}), highest at the node, with flows out to ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} and other cities around it.</p>
      <p>A <b>perceptual region</b> (vernacular) exists in people’s minds: a shared sense of a place’s identity, not a measured line. “The South,” “the Midwest,” “the Middle East” are perceptual: people agree on a core and disagree on the edge. Is Texas in the South, or the Southwest? Is Missouri? The last layer (dark) is an illustration of such a region, strongest in the core and fading out; real surveys show the same shape.</p>
      <table class="data">
        <tr><th>region</th><th>defined by</th><th>boundary</th><th>example</th></tr>
        <tr><td>formal</td><td>a shared trait</td><td>measurable, often a transition zone</td><td>a country; the French-speaking area; the Corn Belt</td></tr>
        <tr><td>functional</td><td>connections to a node</td><td>where the ties fade</td><td>a metropolitan area; a TV market; a delivery zone</td></tr>
        <tr><td>perceptual</td><td>what people believe</td><td>vague, varies by who is asked</td><td>the South; the Midwest; the Middle East</td></tr>
      </table>
      <p>Regions overlap and nest at different scales (Georgia is in the Census South, in Atlanta’s functional region and in almost everyone’s perceptual South), and their boundaries are contested: the edges of the Middle East, of Europe, of Kashmir and of the West Bank are argued over in maps, classrooms and wars.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: 'Three kinds of region',
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `The ${p.name} projection (${p.y}, ${p.by}). Keeps ${p.keeps}; loses ${p.loses}. Used for ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [['circle at', `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ['drawn at', `${f1(a)}× its true area`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: 'Population density, people per km² of land, by country (World Bank, 2022): a choropleth in four classes, each raised in turn. Under 25 stays flat.', facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} per km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ['raised now', k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: 'A circle of one true size (5° across), as each projection draws it: Tissot’s indicatrix. The red one slides from 60° S to 70° N and back; the gray ones stand every 30° and 60°.', facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ['Mercator area', `${f1(M.mercArea(l))}×`], ['Gall–Peters area', `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Greenland: ${n(M.AREA.Greenland)} km². The Mercator draws it about ${f1(mercG)} times too large, as large as Africa.`, facts: () => [['true area', `${n(M.AREA.Greenland)} km²`], ['Mercator, at 72° N', `${f1(mercG)}× too large`]] },
  africa: { text: `Africa: about ${n(M.AREA.Africa / 1e6)} million km², ${f1(M.AREA.Africa / M.AREA.Greenland)} times Greenland. On the equal-area maps the difference is plain.`, facts: () => [['true area', `${n(M.AREA.Africa / 1e6)} million km²`], ['Africa ÷ Greenland', f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: 'A layer of points: Egypt’s largest cities and the towns of the valley.', facts: () => M.CITIES.map(c => [c.name, `${c.lat}° N, ${c.lon}° E`]) },
  people: { text: `A layer of areas: where Egyptians live, the Nile valley and delta (drawn approximately). About ${Math.round(M.EGYPT.share * 100)}% of the people on about ${Math.round(M.EGYPT.land * 100)}% of the land.`, facts: () => [['people', `about ${M.EGYPT.pop} million`], ['density, whole country', `${Math.round(M.EGYPT.density)} per km²`], ['density where they live', `about ${n(M.egyptValley())} per km²`]] },
  nile: { text: 'A layer of lines: the Nile from Lake Nasser to its two delta branches at Rosetta and Damietta.', facts: () => [['flows', 'south to north'], ['branches', 'Rosetta, Damietta']] },
  satellite: { text: `Remote sensing: a satellite images the ground in strips as it passes, here south to north. Landsat has done so since ${M.GPS.landsat}.`, facts: s => [['pass', `${Math.round(M.satU(s.c) * 100)}% across`]] },
  gps: { text: `The Global Positioning System: ${M.GPS.sats} satellites about ${n(M.GPS.km)} km up broadcast their time and position; a receiver with ${M.GPS.need} in view fixes its absolute location.`, facts: () => [['satellites', `${M.GPS.sats}`], ['needed in view', `${M.GPS.need}`]] },
  gain: { text: 'States that gained House seats after the 2020 census, raised by their gain.', facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: 'States that lost a seat after the 2020 census.', facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Seats in the House by state, a disc’s area for its seats (a graduated symbol): ${M.CENSUS.house} in all. States too small for a tile on this map, and Alaska and Hawaii, are left out.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ['California', `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ['Texas', `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ['people per seat', n(M.perSeat())]] },
  town: { text: 'A market town, the node, and the country around it in rings of 1 km. The gray people shop elsewhere (hypothetical).', facts: () => [['people', '3 to a unit of area, evenly spread']] },
  decay: { text: 'Distance decay: the red walkers are the people from each ring who shop in town. The share halves with each kilometer (hypothetical).', facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} per 100`]) },
  curve: { text: 'Shoppers per 100 people by distance: bars for each ring and the decay curve through them (hypothetical).', facts: () => [['1 km', `${M.shoppers(1)}`], ['each km farther', `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Pattern: ${M.PATTERN_N} points each, clustered (red), random (gray), dispersed (blue).`, facts: () => [['clustered', 'close together, in groups'], ['dispersed', 'spread evenly apart']] },
  sea: { text: 'The North Sea, whose surface the section measures from: 0 m.', facts: () => [['sea level', '0 m']] },
  dike: { text: 'A dike: an earth bank of clay and sand that holds the sea back from land lower than it.', facts: () => [['crest (figure)', `+${M.SECTION.crest} m`], ['Afsluitdijk', `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `A polder: land drained from the sea or a lake, below sea level, kept dry by pumping. About ${M.NL.below}% of the Netherlands lies below sea level.`, facts: s => [['floor (figure)', `−${-M.SECTION.floor} m`], ['lowest point', `−${-M.NL.lowest} m`], ['ditch now', `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: 'A drainage mill: wind turned a scoop wheel or screw to lift water out of the polder’s ditches over the dike. Steam pumps came in the 1800s, electric ones later.', facts: s => [['lift now', `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `The Banaue rice terraces of Ifugao, the Philippines: a mountainside cut into flooded steps, water led from one to the next (UNESCO World Heritage, ${M.TERRACE.unesco}).`, facts: () => [['steps (figure)', `${M.TERRACE.steps}`]] },
  nation: { text: `The nation as one unit: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% of the popular vote (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ['Biden', `${f1(M.share('biden'))}%`], ['Trump', `${f1(M.share('trump'))}%`]] },
  states: { text: 'The same election at the scale of the states, each by its statewide winner. Maine and Nebraska also award an electoral vote by district.', facts: () => [['Biden', `${M.BIDEN.length} states and DC`], ['Trump', `${M.TRUMP.length} states`], ['electoral votes', `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: 'The popular vote as one bar, the national scale: blue Biden, red Trump, gray all others.', facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `A scale bar, one way to state map scale: ${M.KM_BAR} km on the ground.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `A formal region: the Census Bureau’s South, ${M.SOUTH.length} states and DC, defined by one rule and edged sharply.`, facts: () => [['states', `${M.SOUTH.length} and DC`], ['kind', 'formal (uniform)']] },
  functional: { text: `A functional region: ${M.NODE.name} and the area tied to it by daily flows, strongest at the node and fading outward (its edge drawn illustratively).`, facts: () => [['node', M.NODE.name], ['linked to', M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: 'A perceptual region: the South as people imagine it, a core and a fading edge. The strengths are illustrative, not survey data.', facts: () => [['core', 'Alabama, Mississippi, Georgia, Louisiana, South Carolina'], ['disputed edge', 'Texas, Florida, Virginia, Kentucky, Missouri']] },
};
