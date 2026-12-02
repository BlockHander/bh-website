// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : 'does not double';
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Population and migration', sub: 'where people live, how they grow and why they move',
    body: `
      <p class="lede">In ${M.WORLD.year} about ${M.WORLD.pop} billion people lived on earth (UN). They are spread very unevenly: a third of them live in just two countries, India and China, while huge areas of desert, ice and forest hold almost no one. And about ${M.WORLD.migrants} million of them, ${M.WORLD.migShare}% of humanity, live in a country other than the one they were born in (UN DESA, ${M.WORLD.migYear}).</p>
      <p>The unit asks three questions. <b>Where do people live, and why?</b> Physical and human factors explain the pattern, and different measures of density reveal different pressures. <b>How do populations change?</b> Births, deaths and migration change a population’s size and its structure by age and sex; models like the demographic transition describe the long-run pattern, and governments try to steer it. <b>Why do people move, and with what effects?</b> Push and pull factors, forced and voluntary migration, and the remittances, labor and ideas that migration sends back and forth.</p>
      <p>The figure is the world as relief: each country’s tiles are raised by its population density (on a logarithmic scale), ${blue('blue')}; India and China are ${red('red')}. Migrants walk the ${red('red')} arc from Mexico to the United States, the largest migration corridor in the world: nearly ${M.CORRIDOR.n} million people born in Mexico live in the US (IOM).</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>2.1</td><td>Population distribution</td></tr>
        <tr><td>2.2</td><td>Consequences of population distribution</td></tr>
        <tr><td>2.3</td><td>Population composition</td></tr>
        <tr><td>2.4</td><td>Population dynamics</td></tr>
        <tr><td>2.5</td><td>The demographic transition model</td></tr>
        <tr><td>2.6</td><td>Malthusian theory</td></tr>
        <tr><td>2.7</td><td>Population policies</td></tr>
        <tr><td>2.8</td><td>Women and demographic change</td></tr>
        <tr><td>2.9</td><td>Aging populations</td></tr>
        <tr><td>2.10</td><td>Causes of migration</td></tr>
        <tr><td>2.11</td><td>Forced and voluntary migration</td></tr>
        <tr><td>2.12</td><td>Effects of migration</td></tr>
      </table>
      <p>Unit 2 is about 12–17% of the AP exam.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: 'The world’s people as relief',
  },
  {
    kicker: '2.1', title: 'Population distribution', sub: 'where people live, and three ways to measure crowding',
    body: `
      <p class="lede">People cluster where land, water and climate can feed them, and where history, jobs and governments have drawn them. The same country can look empty or crowded depending on which density you measure.</p>
      <p><b>Physical factors.</b> Climate (too cold, too dry or too wet), landforms (high mountains, steep slopes) and water decide where farming has been possible for thousands of years. Most people live on low, fertile plains and river valleys in the middle latitudes and near coasts: eastern China, the Ganges plain, Java, Europe, the Nile. Deserts, polar regions, high mountains and dense tropical forest are sparsely settled.</p>
      <p><b>Human factors.</b> Economic (jobs, ports, industry), political (capitals, borders, government resettlement) and historical (old farming cores, colonial port cities) forces concentrate people further. Today more than half the world lives in cities.</p>
      <p><b>Three densities.</b> <b>Arithmetic density</b> is people per unit of total land area: Bangladesh has ${n(M.DENS.Bangladesh)} people per km², Canada ${n(M.DENS.Canada)} (${M.YEAR}, UN). It is easy to compute but hides where people actually are. <b>Physiological density</b> is people per unit of <i>arable</i> land: a high number means great pressure on the land that can grow food. <b>Agricultural density</b> is <i>farmers</i> per unit of arable land: a high number usually means small farms and little machinery, and so suggests a less developed economy; rich countries have few farmers on a lot of land.</p>
      <table class="data">
        <tr><th>Egypt, ${M.YEAR}</th><th>per km²</th><th>of</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(UN WPP; FAO; ILO. Egypt’s land is about ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km², of which ${M.EGYPT.arable.toFixed(1)}% is arable; about ${f1(M.EGYPT.farmers / 1e6)} million people work in farming.)</p>
      <p>Egypt’s arithmetic density looks modest. But nearly all of its ${f1(M.EGYPT.pop / 1e6)} million people live on the ribbon of the Nile valley and delta, about ${M.NILE_SHARE}% of them by the usual estimate, so its physiological density is ${Math.round(D.phys / D.arith)} times its arithmetic density. Where physiological density is high, a country may import food or farm the same fields more intensively.</p>
      <p>The figure: Egypt’s tiles, with the valley and delta ${red('red')} and its people standing on them; the three densities as bars on one scale: arithmetic (paper), agricultural (${blue('blue')}) and physiological (${red('red')}).</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: 'Egypt’s three densities',
  },
  {
    kicker: '2.2', title: 'Consequences of population distribution', sub: 'carrying capacity and the strain on services',
    body: `
      <p class="lede">Where people are, and how many, shapes political, economic and social life. A place can hold only so many people at a given level of technology and wealth before its land, water and services are strained.</p>
      <p><b>Carrying capacity</b> is the number of people an area can support without degrading it. It is not fixed: irrigation, fertilizer, trade and new infrastructure raise it, and soil erosion, drought and falling aquifers lower it. When a population exceeds the carrying capacity, the result is <b>overpopulation</b> relative to the resources, not simply a large number: the Sahel’s herders can exceed it at a few people per km², while the Netherlands, with hundreds per km², does not, because it trades for what it needs.</p>
      <p><b>Political.</b> Dense regions win more seats in legislatures elected by population; sparse borderlands are hard to govern and defend, and some states move people into them (Indonesia’s transmigration program moved millions from crowded Java to the outer islands). <b>Economic.</b> Dense places supply workers and markets; sparse ones struggle to attract investment. <b>Social.</b> Fast-growing cities such as Lagos and Dhaka struggle to build housing, schools, clinics, transit and water fast enough, and informal settlements fill the gap. In emptying places, the opposite: Japanese villages with few children close their schools, and clinics and shops follow.</p>
      <p>The figure is a model city (hypothetical), growing ${100 * M.TOWN.r}% a year from ${M.TOWN.p0} thousand people. Its services each have a fixed capacity (${blue('blue')}); demand passes them one by one:</p>
      <table class="data">
        <tr><th>service</th><th>room for</th><th>full after</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} thousand</td><td>${f1(TOWN_OVER[i][1])} years</td></tr>`).join('')}
      </table>
      <p>At ${100 * M.TOWN.r}% a year a city doubles in about ${Math.round(M.double70(100 * M.TOWN.r))} years, so a service built for today is full within a generation unless it grows too. The ${red('red')} in each gauge is the demand that capacity cannot meet: crowded classrooms, waiting lists, water rationing.</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: 'A city outgrows its services',
  },
  {
    kicker: '2.3', title: 'Population composition', sub: 'pyramids, sex ratios and dependency',
    body: `
      <p class="lede">A population pyramid shows a population’s age and sex structure: one bar per five-year age band, males to the left and females to the right. Its shape records past births, deaths and migration, and predicts the future.</p>
      <p><b>Expansive</b> pyramids, wide at the base, belong to fast-growing populations with high birth rates: in Niger ${Math.round(C.Niger.youngShare)}% of people are under 15. <b>Stationary</b> (or near-stationary) pyramids have roughly equal bands up to old age: the United States. <b>Constrictive</b> pyramids are narrower at the base than in the middle, the mark of a population with few births that will shrink without immigration: Japan.</p>
      <p>Cohorts show as bulges. The US <b>baby boom</b> (born 1946–1964) is the wide band aged about 60–77 in ${M.YEAR}, and their children make a second bulge in their 30s. Japan’s two bulges are its own post-war boom (in their 70s) and the boomers’ children (around 50). Wars, famines and policies leave notches.</p>
      <p><b>Sex ratio</b> is the number of males per 100 females. About 105 boys are born for every 100 girls, but women live longer, so older bands lean female (Japan has ${n(M.PYR.Japan.female[17])} thousand women aged 85+ and ${n(M.PYR.Japan.male[17])} thousand men). Sex-selective abortion skews ratios at birth (China, India), and male labor migration skews them in destinations (see 2.12).</p>
      <p>The <b>dependency ratio</b> compares the people usually too young or too old to work (0–14 and 65+) with those of working age (15–64), per 100: (young + old) ÷ working age × 100.</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>under 15</th><th>youth dependency</th><th>old-age dependency</th><th>total</th><th>sex ratio</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Niger’s dependents are almost all children; Japan’s are mostly old; both have a high ratio. A young population has <b>population momentum</b>: even if fertility falls to replacement tomorrow, its large young cohorts will keep the number of births high for decades as they reach parenthood.</p>
      <p>The figure: each country’s bars are shares of its own population, ${red('red')} under 15 and ${blue('blue')} 65 and over; the cursor climbs one band at a time.</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: 'Three population pyramids',
  },
  {
    kicker: '2.4', title: 'Population dynamics', sub: 'birth rates, death rates, growth and doubling',
    body: `
      <p class="lede">A population changes by births, deaths and migration. Demographers measure each as a rate, so countries of different sizes can be compared.</p>
      <p>The <b>crude birth rate</b> (CBR) is births per 1,000 people a year; the <b>crude death rate</b> (CDR) is deaths per 1,000 a year. Their difference, divided by 10, is the <b>rate of natural increase</b> (RNI), in percent: natural because it leaves out migration. RNI = (CBR − CDR) ÷ 10. At a steady RNI a population doubles in about 70 ÷ RNI years (the <b>rule of 70</b>).</p>
      <p>The <b>total fertility rate</b> (TFR) is the average number of children a woman would have over her life at current rates; about 2.1 is <b>replacement level</b> where few children die. The <b>infant mortality rate</b> (IMR) is deaths of infants under one year per 1,000 live births, a sensitive measure of health care, nutrition and sanitation. A low CDR can hide high infant mortality in a young population, and a high CDR in an old, healthy one (Japan’s exceeds Niger’s).</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>doubles in</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>world</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} years</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024; infant mortality UN IGME. RNI from the unrounded rates.) <b>Life expectancy</b> at birth, the average years a newborn would live at current death rates, rounds out the picture.</p>
      <p>The map shows the pattern: natural increase is highest in sub-Saharan Africa and parts of South and West Asia; most of Europe, Japan, South Korea and now China have <b>natural decrease</b>, more deaths than births. A country can still grow with natural decrease if immigrants arrive; the US and Canada grow largely through immigration.</p>
      <p>The figure: ${red('red')} natural increase and ${blue('blue')} natural decrease, each country’s tiles raised by its rate; five countries rise in turn.</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: 'Natural increase, country by country',
  },
  {
    kicker: '2.5', title: 'The demographic transition model', sub: 'deaths fall first, births follow',
    body: `
      <p class="lede">The demographic transition model (DTM) describes how a country’s birth and death rates, and so its growth, change as it industrializes and urbanizes. It was drawn from the history of Europe and North America.</p>
      <table class="data">
        <tr><th>stage</th><th>birth rate</th><th>death rate</th><th>growth</th><th>why</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>high</td><td>high, fluctuating</td><td>slow</td><td>famine, disease; no country today</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>high</td><td>falls fast</td><td>rapid</td><td>food supply, clean water, sanitation, vaccines</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>falls</td><td>low</td><td>slowing</td><td>cities, schooling, women working, contraception; children cost more than they earn</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>low</td><td>low</td><td>near zero</td><td>small families by choice</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>very low</td><td>rising</td><td>negative</td><td>an aging population: deaths exceed births</td></tr>
      </table>
      <p>Real countries, by their ${M.YEAR} rates: ${M.DTM_REAL.map(q => `${nm(q.c)} (CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}. Niger is late in stage 2 or early in stage 3, India in stage 3, the US in stage 4, Japan in stage 5.</p>
      <p><b>Limits of the model.</b> It assumes every country will follow Europe’s path, driven by industrialization, but many countries’ death rates fell in a few decades through imported medicine rather than economic growth, and some stalled in stage 2 or 3. It ignores migration. Government policy can speed it (China), and culture and religion can slow it. Stage 5 was added later and is still debated. It predicts no endpoint and says nothing about how long a stage lasts.</p>
      <p><b>The epidemiological transition</b> (Abdel Omran, 1971) is its partner: the causes of death change through the stages. Stage 1, pestilence and famine (the Black Death); stage 2, receding pandemics (cholera falls with clean water); stage 3, degenerative and human-caused diseases (heart disease, cancer); stage 4, delayed degenerative diseases (medicine pushes them to older ages); and a possible stage 5, the reemergence of infectious and parasitic diseases (antibiotic resistance, HIV/AIDS, COVID-19).</p>
      <p>The figure is a model country (hypothetical curves): the ink birth rate and dark death rate, the ${red('red')} natural increase between them, and the ${blue('blue')} population growing through stages 2 and 3, leveling in 4 and falling in 5. The four real countries stand in their stages, birth rate over death rate.</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: 'The demographic transition',
  },
  {
    kicker: '2.6', title: 'Malthusian theory', sub: 'will people outrun their food?',
    body: `
      <p class="lede">In ${M.MALTHUS.essay} the English economist Thomas Malthus argued in <i>An Essay on the Principle of Population</i> that population, unchecked, grows geometrically while food grows only arithmetically, so people will always press against their food supply.</p>
      <p>Population could double every ${M.MALTHUS.period} years: 1, 2, 4, 8, 16. Food, at best, adds the same amount each period: 1, 2, 3, 4, 5. After ${M.MALTHUS.n} periods, ${M.mPop(M.MALTHUS.n)} times the people would share ${M.mFood(M.MALTHUS.n)} times the food. Population would be held down by <b>positive checks</b> that raise deaths (famine, disease, war) or <b>preventive checks</b> that lower births (Malthus’s “moral restraint”: later marriage and abstinence).</p>
      <p><b>Neo-Malthusians</b> revived the argument in the twentieth century, adding the depletion of resources and the environment: Paul Ehrlich’s <i>The Population Bomb</i> (1968) predicted mass famine in the 1970s, and the Club of Rome’s <i>The Limits to Growth</i> (1972) modeled collapse from resource use.</p>
      <p><b>Critics.</b> The Danish economist Ester Boserup (1965) argued the reverse: population pressure drives farmers to intensify, with new tools, irrigation and more harvests a year, so growth can raise food output. Julian Simon called human ingenuity “the ultimate resource.” Marxist critics argued that hunger is caused by poverty and unequal distribution, not by the number of people. And Malthus could not foresee the agricultural revolutions, trade and contraception that broke his ratio.</p>
      <table class="data">
        <tr><th>world</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>index (${M.REAL.from} = 100)</th></tr>
        <tr><td>population (billion)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>cereal production (million t)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>cereal per person (kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP; FAO.) Since 1961 food has outgrown people, thanks above all to the Green Revolution’s seeds, fertilizer and irrigation. Hunger persists, but mostly where poverty, conflict and poor distribution keep food from people, which supports the critics. Neo-Malthusians answer that the gains depend on fossil fuels, falling aquifers and soils that may not last.</p>
      <p>The figure: on the left, Malthus’s model, ${red('red')} people and ${blue('blue')} food, the shaded gap the people his checks would remove; on the right, what happened.</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: 'Malthus and what happened',
  },
  {
    kicker: '2.7', title: 'Population policies', sub: 'governments try to steer births and arrivals',
    body: `
      <p class="lede">Governments try to change how many children their citizens have, and who may come into the country. The results are often smaller, slower or different from what was planned.</p>
      <p><b>Antinatalist</b> policies try to lower the birth rate: family-planning programs, access to contraception, education campaigns, and at the extreme, coercion. <b>Pronatalist</b> policies try to raise it: cash for each child, paid parental leave, child care, tax breaks, housing, and sometimes restrictions on contraception and abortion. <b>Immigration</b> policies decide who may enter and stay: quotas by origin, points for skills, family reunification, guest-worker programs and refugee resettlement.</p>
      <table class="data">
        <tr><th></th><th>year</th><th>policy</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>China’s one-child policy</b> (${M.CHINA.one}–2015) limited most urban couples to one child, enforced with fines, pressure and forced abortions and sterilizations; rural families were often allowed a second child if the first was a girl. But China’s fertility had already fallen from ${f2(val(M.CHINA_TFR, 1970))} children per woman in 1970 to ${f2(val(M.CHINA_TFR, 1980))} in 1980, under the earlier “later, longer, fewer” campaign. Its consequences include a sex ratio skewed toward boys (from sex-selective abortion), a fast-aging population and the “4-2-1” family (four grandparents, two parents, one child). The limit rose to two children in ${M.CHINA.two} and three in ${M.CHINA.three}; fertility kept falling, to ${f2(val(M.CHINA_TFR, M.YEAR))} in ${M.YEAR} (UN WPP).</p>
      <p><b>Pronatalist policies</b> have mostly raised fertility only a little: South Korea has spent heavily since 2006, and its TFR was ${M.TFR['South Korea']} in ${M.YEAR}, the lowest in the world. Romania’s ban on abortion in 1966 doubled births for a year, then many women turned to illegal abortions and maternal deaths rose. France’s long-standing family policies are credited with keeping its fertility among Europe’s highest.</p>
      <p>The figure: the map’s pins rise in their years, ${red('red')} antinatalist, ${blue('blue')} pronatalist, dark immigration laws; China is raised during the one-child years; behind it, China’s total fertility rate, 1950–${M.YEAR}.</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: 'Population policies',
  },
  {
    kicker: '2.8', title: 'Women and demographic change', sub: 'schooling, work and smaller families',
    body: `
      <p class="lede">As women gain access to education, paid work and health care, and as their legal and social status rises, they tend to marry later and have fewer children. Changing roles for women are one of the strongest forces behind falling fertility.</p>
      <p><b>Education.</b> Girls who stay in school marry and have children later, know more about contraception and child health, and can earn more, which raises the cost of time spent away from work. <b>Work.</b> Paid employment outside the home gives women income and a reason to delay and limit births. <b>Health and contraception.</b> Lower infant mortality means parents need fewer births to raise the children they want; access to family planning lets women choose. <b>Rights.</b> Laws on the age of marriage, property and inheritance change women’s choices too.</p>
      <p>Across ${M.SCATTER.length} countries, the more years of school women aged 25 and over have had, the fewer children women have: the correlation is r = ${f2(M.CORR)} (UNDP; UN WPP, ${M.YEAR}).</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: women’s schooling (years)</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: children per woman</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>Bangladesh</b>, still mostly rural and poor in 1990, cut its fertility by half through girls’ schooling (including stipends for girls in secondary school), community health workers who brought contraception to villages, and women’s jobs in the garment industry. <b>Iran</b> pushed women’s education and a national family-planning program, and its fertility fell faster than almost any country’s. In India, the state of <b>Kerala</b>, long far ahead of the rest of the country in women’s literacy, reached replacement-level fertility decades before India as a whole.</p>
      <p>A correlation is not proof of cause: richer, more urban countries have both more schooling and fewer births, and lower child mortality helps both. But schooling women is one of the few policies tied to lower fertility everywhere, without coercion.</p>
      <p>The figure: every country as a dark dot; ${red('red')} Bangladesh’s path and ${blue('blue')} Iran’s, ${M.WOMEN.from}–${M.YEAR}, moving down and to the right.</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: 'Women’s schooling and fertility',
  },
  {
    kicker: '2.9', title: 'Aging populations', sub: 'fewer workers for each older person',
    body: `
      <p class="lede">When birth rates stay low and people live longer, a population ages: the share of older people rises and the share of workers falls. Aging changes what a country spends on, who does its work, and how it pays for pensions.</p>
      <table class="data">
        <tr><th>aged 65 and over</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) In Japan, in 1950 there were ${f1(val(M.WORKERS.Japan, 1950))} people aged 15–64 for each person aged 65 and over; in ${M.YEAR} there were ${f1(val(M.WORKERS.Japan, M.YEAR))}. Nigeria, young and fast-growing, has barely changed.</p>
      <p><b>Consequences.</b> A rising <b>old-age dependency ratio</b> means fewer taxpayers for each pensioner, so governments raise taxes or the retirement age, or cut benefits. Health care and long-term care grow; schools close and labor shortages appear. Older populations may vote for different priorities. Rural areas, left by the young, age fastest: Japan has millions of empty homes (<i>akiya</i>), and some Italian villages sell houses for a symbolic euro to attract residents.</p>
      <p><b>Responses.</b> <b>Immigration</b> of working-age people (Canada and Germany admit many; Japan has slowly opened programs for foreign workers); <b>pronatalist</b> policies (2.7); keeping older people working longer; and <b>automation</b>, such as Japan’s robots in factories and in elder care. Because women live longer than men, the oldest ages are mostly female, and caring for them falls mostly on women.</p>
      <p>The figure: the share aged 65 and over, ${red('red')} Japan, ${blue('blue')} Italy, dark the United States, ink China and pale Nigeria; and Japan’s working-age people standing for each ${red('red')} older person, year by year.</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: 'Aging populations',
  },
  {
    kicker: '2.10', title: 'Causes of migration', sub: 'push, pull, distance and what lies between',
    body: `
      <p class="lede">Migration is a permanent or long-term move to a new place. People move because of conditions that push them out of one place and pull them to another, weighed against the obstacles between.</p>
      <p><b>Push and pull factors</b> are economic (jobs, wages, land), social (education, family, discrimination), political (war, persecution, freedom), environmental (drought, floods, climate, a pleasant climate) and cultural (religion, language). The same factor can push from one place and pull to another: low wages push, high wages pull. Economic factors drive most voluntary migration.</p>
      <p><b>Intervening obstacles</b> are barriers between the origin and the destination: distance and its cost, mountains and seas, borders and immigration law, language. An <b>intervening opportunity</b> is a chance found on the way, such as a job in a city short of the destination, that stops the move there (Everett Lee, 1966; Samuel Stouffer, 1940). <b>Distance decay</b>: the farther a place, the fewer migrants reach it.</p>
      <p><b>Ravenstein’s laws of migration</b> (E. G. Ravenstein, 1885 and 1889), from British census data, still describe much of migration:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(Women migrating mostly within the country and men abroad was Ravenstein’s Britain; today women are about half of international migrants.)</p>
      <p><b>Zelinsky’s mobility transition</b> (Wilbur Zelinsky, 1971) ties the kind of migration to the stage of the demographic transition:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>stage ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>The figure is a model region (hypothetical): ${red('red')} push factors drive ${M.MOVERS.length} migrants from the village; ${blue('blue')} pull factors draw them to the city. ${M.MOVE_COUNT[0]} stop at the market town nearby, ${M.MOVE_COUNT[1]} at the regional city, an intervening opportunity, and only ${M.MOVE_COUNT[2]} cross the ridge, the intervening obstacle, to the big city: distance decay, and migration by steps.</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: 'Push, pull and the ridge between',
  },
  {
    kicker: '2.11', title: 'Forced and voluntary migration', sub: 'refugees, IDPs, and the many kinds of moving by choice',
    body: `
      <p class="lede">Migration is <b>forced</b> when people are made to move by violence, persecution or disaster, and <b>voluntary</b> when they choose to move, usually for economic opportunity. Most real moves fall between: a choice made under pressure.</p>
      <p><b>Forced migration.</b> A <b>refugee</b> has crossed an international border because of a well-founded fear of persecution, war or violence (the 1951 Refugee Convention). An <b>asylum seeker</b> has asked for that protection and is waiting for a decision. An <b>internally displaced person</b> (IDP) has fled home but is still inside their own country, and so has no international legal status. The Atlantic slave trade, which carried about 12.5 million Africans to the Americas, was the largest forced migration in history. By ${M.DISPLACED.year} more than ${M.DISPLACED.total} million people were forcibly displaced (UNHCR).</p>
      <table class="data">
        <tr><th>end of ${M.DISPLACED.year}</th><th>millions</th></tr>
        <tr><td>refugees from</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>refugees in</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>IDPs in</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(UNHCR. Refugees under UNHCR’s mandate; Venezuelans abroad are mostly counted separately, as others in need of protection.) Most refugees stay in a <b>neighboring</b> country, often a poor one: Afghans in Iran and Pakistan, Syrians in Türkiye, South Sudanese in Uganda, Sudanese in Chad.</p>
      <p><b>Voluntary migration</b> comes in many forms. <b>Internal</b> migration stays within a country, above all <b>rural-to-urban</b> migration (China’s hundreds of millions of rural migrants to its coastal cities) and interregional moves (the Great Migration of about six million African Americans from the rural South to Northern and Western cities, 1910–1970). <b>International</b> migration crosses borders. <b>Chain migration</b> follows relatives and neighbors who went before. <b>Step migration</b> moves in stages, village to town to city. <b>Guest workers</b> are invited for a set time (the US Bracero Program with Mexico, 1942–1964; West Germany’s agreement with Turkey, 1961). <b>Transnational migrants</b> live in two countries at once, sending money and keeping ties. <b>Transhumance</b> is the seasonal movement of herders with their animals between pastures.</p>
      <p>The figure: ${red('red')} the countries refugees come from, ${blue('blue')} those that host them, each raised by its count (countries with at least ${M.REF_MIN * 1000} thousand); the main routes between; and dark columns for the internally displaced.</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: 'Refugees and the displaced, 2024',
  },
  {
    kicker: '2.12', title: 'Effects of migration', sub: 'remittances, brain drain and migrant labor',
    body: `
      <p class="lede">Migration changes both the places people leave and the places they go: their economies, their populations, their politics and their cultures.</p>
      <p><b>Remittances</b> are money migrants send home. They are one of the largest flows of money to developing countries, larger than foreign aid, and they pay for food, school fees, houses and small businesses. Some countries depend on them heavily:</p>
      <table class="data">
        <tr><th>remittances received, % of GDP, 2024</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(World Bank.) Most of Tajikistan’s migrants work in Russia; Nepal’s in the Gulf states, Malaysia and India; Central Americans’ in the United States. India receives the most remittances in dollars of any country.</p>
      <p><b>Brain drain</b> is the loss of educated and skilled people, such as doctors, nurses and engineers, to emigration, which costs the countries that paid for their training. Receiving countries gain (<b>brain gain</b>), and some migrants return with skills and capital.</p>
      <p><b>Dependence on migrant labor.</b> The Gulf states run on foreign workers: immigrants are ${M.MIGSHARE.Qatar}% of Qatar’s people and ${M.MIGSHARE['United Arab Emirates']}% of the United Arab Emirates’ (UN DESA, 2024), most of them men from South Asia, Southeast Asia and Africa working in construction and services under the <i>kafala</i> sponsorship system, which ties a worker to an employer. The UAE has ${Math.round(UAE.sexRatio)} men for every 100 women (UN WPP, ${M.YEAR}): its pyramid bulges with men aged 20–49. Rich countries depend on migrants for farm work, care work and health care too.</p>
      <p><b>Other effects.</b> Origins can lose their young adults, leaving more children, elders and women behind; destinations gain workers and taxpayers, and often a younger population. Migrants form <b>ethnic enclaves</b> and neighborhoods, change cuisines, languages, religions and landscapes, and spread ideas both ways. Migration can bring tension too: <b>nativism</b> and anti-immigrant politics, competition for some jobs and housing, and debates over borders and citizenship.</p>
      <p>The figure: ${red('red')} each country raised by remittances as a share of its GDP (where they are ${M.REMIT_MIN}% or more), with money flowing home along five corridors; ${blue('blue')} the Gulf states raised by their migrants’ share of the population; and the UAE’s pyramid, men ${blue('blue')}.</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: 'Remittances and migrant labor',
  },
];

const D21 = d => () => [['per km²', n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [['under 15', `${Math.round(r.youngShare)}%`], ['65 and over', `${Math.round(r.oldShare)}%`], ['dependency ratio', `${Math.round(r.dr)}`], ['sex ratio', `${Math.round(r.sexRatio)} men per 100 women`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ['aged 65+', `${f1(M.oldAt(c, y))}%`], ['in 1950', `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: 'Each country’s tiles raised by its population density, people per km² of land (UN WPP 2024, 2023), on a logarithmic scale: a tile ten times as dense stands a step higher, not ten times higher.', facts: () => [['Bangladesh', `${n(M.DENS.Bangladesh)} per km²`], ['India', `${n(M.DENS.India)} per km²`], ['United States', `${n(M.DENS.USA)} per km²`], ['Canada', `${n(M.DENS.Canada)} per km²`]] },
  giants: { text: 'India and China, the two most populous countries. India passed China in 2023 by the UN’s estimates.', facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ['share of the world', `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: 'Mexico to the United States, the largest country-to-country migration corridor in the world (IOM, World Migration Report 2024).', facts: () => [['people born in Mexico living in the US', `nearly ${M.CORRIDOR.n} million`], ['migrants worldwide', `${M.WORLD.migrants} million (${M.WORLD.migYear})`]] },
  egypt: { text: 'Egypt: about a million km² of land, almost all of it desert; only the Nile’s water makes farming possible.', facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}% (${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `The Nile valley and delta, drawn by hand on the map’s tiles: home to about ${M.NILE_SHARE}% of Egyptians. The people standing on it are a picture of that share, not a count.`, facts: () => [['Cairo', 'at the head of the delta'], ['Aswan', 'the High Dam, 1970']] },
  arith: { text: 'Arithmetic density: all the people over all the land. It hides that most of Egypt is empty.', facts: D21(M.DENSITY[0]) },
  agri: { text: 'Agricultural density: farmers over arable land. Many farmers on little land means small, labor-intensive farms.', facts: D21(M.DENSITY[1]) },
  phys: { text: 'Physiological density: all the people over the land that can grow food. Egypt’s is among the highest in the world.', facts: () => [...D21(M.DENSITY[2])(), ['times arithmetic', `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `A model city (hypothetical) growing ${100 * M.TOWN.r}% a year: it doubles in about ${Math.round(M.double70(100 * M.TOWN.r))} years.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: 'Each service’s capacity: how many people it can serve before it is overcrowded, a carrying capacity for the city.', facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} thousand, full after ${f1(y)} years`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name} (a model): blue the demand it can meet, red the demand above its capacity.`, facts: svc(sv) }])),
  niger: { text: 'Niger, 2023: an expansive pyramid. Each band is wider than the one above: high births, and a young population with great momentum.', facts: pyrFacts(C['Niger']) },
  usa: { text: 'The United States, 2023: a near-stationary pyramid, with the baby boomers in their 60s and 70s and their children in their 30s.', facts: pyrFacts(C['United States']) },
  japan: { text: 'Japan, 2023: a constrictive pyramid, narrow at the base, with the post-war boomers in their 70s and many more old women than old men.', facts: pyrFacts(C['Japan']) },
  cursor: { text: 'One five-year band across the three pyramids: its share of each population.', facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: 'Natural increase, 2023: the crude birth rate minus the crude death rate, over 10, in percent (UN WPP). Migration is not counted.', facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ['doubling time', dbl(c)]]; } },
  decrease: { text: 'Natural decrease: more deaths than births. Most of Europe, Japan, South Korea, and since 2022 China.', facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: 'Five countries in turn, from the fastest-growing to one that is shrinking.', facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: 'The crude birth rate of a model country (hypothetical curve): high until stage 3, when it falls.', facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['births per 1,000', f1(M.dtmCbr(x))]]; } },
  cdr: { text: 'The crude death rate (hypothetical curve): it falls first, in stage 2, and rises again in stage 5 as the population ages.', facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['deaths per 1,000', f1(M.dtmCdr(x))]]; } },
  gap: { text: 'Natural increase: the gap between the two rates. Widest in late stage 2, when deaths have fallen and births have not.', facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: 'The population, to its own scale: it grows fastest in stage 2, levels off in stage 4 and shrinks in stage 5.', facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × stage 1`], ['causes of death', M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: 'Four real countries, 2023, each a birth rate (ink) over a death rate (dark), set in the stage their rates fit (UN WPP).', facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `Malthus’s model (${M.MALTHUS.essay}): people double each ${M.MALTHUS.period} years, food adds a fixed amount. The shaded gap is the people his checks would remove.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k} (${k * M.MALTHUS.period} years)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: 'World population, as an index with 1961 = 100 (UN WPP).', facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: 'World cereal production, as an index with 1961 = 100 (FAO): it has grown faster than population.', facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ['per person', `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: 'Antinatalist policies: to lower the birth rate.', facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: 'Pronatalist policies: to raise the birth rate.', facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: 'Immigration laws that changed who could come.', facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `China during the one-child policy, ${M.CHINA.one}–2015.`, facts: () => [['TFR 1980', f2(val(M.CHINA_TFR, 1980))], ['TFR 2015', f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: 'China’s total fertility rate, 1950–2023 (UN WPP), under its rules: much of the fall came before the one-child policy. The dip near 1960 is the famine of the Great Leap Forward.', facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ['children per woman', y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} countries: mean years of schooling of women 25 and over (UNDP) against total fertility (UN WPP), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} years · ${f2(M.TFR.Niger)} children`], ['South Korea', `${M.SCHOOL['South Korea']} years · ${f2(M.TFR['South Korea'])} children`]] },
  bangladesh: { text: 'Bangladesh: as women’s schooling rose, fertility halved.', facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: 'Iran: women’s schooling more than doubled, and fertility fell below replacement by 2000.', facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: the share of the population aged 65 and over (UN WPP).`, facts: old(c, i) }])),
  workers: { text: 'Japan’s working-age people (15–64) for each person aged 65 and over (UN WPP): the old-age dependency ratio turned upside down.', facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ['per older person', f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: 'The village (a model): push factors drive people out.', facts: () => [['push', 'few jobs, drought, little land, conflict']] },
  neartown: { text: 'The market town nearby: most migrants move only a short distance (Ravenstein).', facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: 'The regional city: an intervening opportunity, jobs found before the migrant reaches the far city.', facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: 'The ridge: an intervening obstacle. In the world it is distance and cost, mountains and seas, borders, laws and language.', facts: () => [] },
  city: { text: 'The big city: pull factors draw migrants in, but only a few come this far.', facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', 'jobs, wages, schools, hospitals']] },
  push: { text: 'Push factors: economic, social, political, environmental and cultural conditions that drive people out.', facts: () => [] },
  pull: { text: 'Pull factors: conditions that draw people to a place.', facts: () => [] },
  migrants: { text: 'The migrants (a model): distance decay and step migration.', facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: 'Countries refugees come from, raised by their number (UNHCR, end of 2024).', facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: 'Countries of asylum, raised by the refugees they host (UNHCR, end of 2024). Most are neighbors of the countries refugees fled.', facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: 'The main refugee routes, origin to asylum.', facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: 'Internally displaced people: fled from home but still in their own country (UNHCR, conflict, end of 2024).', facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: 'Personal remittances received, % of GDP, 2024 (World Bank), each country raised by its share.', facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: 'The Gulf states raised by their immigrants’ share of the population (UN DESA, 2024).', facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: 'Money sent home along five corridors: the US to Mexico and Honduras, Russia to Tajikistan, the Gulf to Nepal and India.', facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: 'The United Arab Emirates, 2023 (UN WPP): men in blue. The bulge of men aged 20–49 is migrant workers.', facts: () => [['sex ratio', `${Math.round(UAE.sexRatio)} men per 100 women`], ['immigrants', `${M.MIGSHARE['United Arab Emirates']}% of the population`]] },
};
