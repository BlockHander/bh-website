// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), f3 = M.f3, pct = x => `${f1(x)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X, 0.6, -2.4], az: 0, el: 54, dist: 104 });
const by = (rows, k) => Object.fromEntries(rows.map(r => [r[k], r])), H = by(M.HDI8, 'name'), Wn = by(M.WOMEN, 'name'), S = by(M.SECTORS, 'name');
const T = { ...by(M.TAKEOFF, 'name'), ...by(M.TAKEOFF, 'country') };
const cu = M.INDUSTRY.copper, dr = M.INDUSTRY.drinks;
const cuP = M.weberPoint(cu.wA, cu.wB, cu.wC), drP = M.weberPoint(dr.wA, dr.wB, dr.wC);
const cuCost = M.weberCost(cuP, cu.wA, cu.wB, cu.wC), drCost = M.weberCost(drP, dr.wA, dr.wB, dr.wC);
const R = M.RICARDO, opp = M.opp;
const blocList = b => b.members.length;
const tierN = k => M.tierCount(M.COVER.to, k), tierN0 = k => M.tierCount(M.COVER.from, k);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Industrial and economic development', sub: 'sectors, measures of development and the world economy',
    body: `
      <p class="lede">Two and a half centuries ago almost everyone on earth farmed, and the richest country was perhaps a few times richer than the poorest. Industry, starting in Britain, changed that: it made some places far richer than others, and then, in the last fifty years, spread factories, offices and call centers across the world.</p>
      <p>This unit asks how geographers measure that unevenness, why it exists, and how places try to change their place in the world economy. It starts with the Industrial Revolution and how it spread; describes the sectors of an economy and where factories locate; sets out the measures of development, including those of women’s place in it; compares the theories that try to explain development; and follows trade, the institutions of the world economy and the shift of industry from the old core to Asia and Latin America, ending with sustainable development.</p>
      <p>The figure is the <b>Human Development Index</b> (the UNDP’s measure of health, education and income) for every country, as it changed from ${M.COVER.from} to ${M.COVER.to}: each country raised to its value, ${red('red')} where it is very high (0.800 and above), paper where high, grey where medium, ${blue('blue')} where low (below 0.550). In ${M.COVER.from} ${tierN0('vhigh')} countries on the map were very high and ${tierN0('low')} low; by ${M.COVER.to}, ${tierN('vhigh')} and ${tierN('low')}. The world’s HDI rose from ${f3(M.val(M.WORLD_HDI, 1990))} to ${f3(M.val(M.WORLD_HDI, 2023))}.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>7.1</td><td>The Industrial Revolution</td></tr>
        <tr><td>7.2</td><td>Economic sectors and patterns</td></tr>
        <tr><td>7.3</td><td>Measures of development</td></tr>
        <tr><td>7.4</td><td>Women and economic development</td></tr>
        <tr><td>7.5</td><td>Theories of development</td></tr>
        <tr><td>7.6</td><td>Trade and the world economy</td></tr>
        <tr><td>7.7</td><td>Changes as a result of the world economy</td></tr>
        <tr><td>7.8</td><td>Sustainable development</td></tr>
      </table>
      <p>Unit 7 is about 12–17% of the AP Human Geography exam.</p>`,
    cam: { target: [ST.cover, 0, -2.4], az: 0, el: 60, dist: 88 }, lit: 'vhigh', look: {}, scene: 'cover',
    fig: 'Human development, 1990–2023',
  },
  {
    kicker: '7.1', title: 'The Industrial Revolution', sub: 'from Britain’s mills to the world',
    body: `
      <p class="lede">The Industrial Revolution, the shift from hand tools to machines driven by water, coal and steam, began in Britain in the late eighteenth century and spread outward, through Europe and North America first and then to the rest of the world, creating a gap between industrial and nonindustrial societies that the rest of this unit is about.</p>
      <p><b>Why Britain first.</b> Britain had <b>coal and iron ore</b> close together, <b>capital</b> from overseas trade and a banking system to lend it, an <b>agricultural revolution</b> and enclosure that freed farm workers for the towns, rivers and canals for cheap transport, a stable government that protected property and patents, and <b>colonies</b> that supplied raw materials and bought finished goods. The cotton industry led: James Hargreaves’ spinning jenny (about ${M.INVENT.jenny}), Richard Arkwright’s water frame (${M.INVENT.frame}) and James Watt’s improved steam engine (patented ${M.INVENT.watt}) moved spinning into <b>factories</b>, first beside fast rivers, then, with steam, onto the coalfields. Manchester became the first industrial city. Railways followed: the Liverpool and Manchester Railway opened in ${M.INVENT.rail}.</p>
      <p><b>Diffusion.</b> Industry spread by <b>relocation</b> (British engineers and machines moving abroad, often against laws meant to keep them home) and by <b>expansion</b> to places with coal, capital and markets. W. W. Rostow dated each country’s economic “take-off”:</p>
      <table class="data">
        <tr><th>country</th><th>take-off (Rostow)</th></tr>
        ${M.TAKEOFF.map(t => `<tr><td>${t.name}</td><td>${t.a}${t.b ? `–${t.b}` : ' on'}</td></tr>`).join('')}
      </table>
      <p>(Rostow, <i>The Stages of Economic Growth</i>, 1960; his dates are approximate and debated.) Japan industrialized after the Meiji Restoration of ${M.INVENT.meiji}, the first non-Western country to do so, by deliberately copying Western technology.</p>
      <p><b>Raw materials and colonialism.</b> Mills needed far more cotton, rubber, jute, palm oil and metals than Europe grew or mined, and industrial states used their empires to get them: cotton grown by enslaved people in the American South (it boomed after Eli Whitney’s cotton gin of ${M.INVENT.gin}), cotton and jute from India, rubber from the Congo under forced labor. Colonies were also <b>markets</b>: cheap British cloth undercut India’s hand weavers. Paul Bairoch’s estimates show the result:</p>
      <table class="data">
        <tr><th>share of world manufacturing</th>${M.MFG.uk.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Britain</td>${M.MFG.uk.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>United States</td>${M.MFG.us.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p>(Bairoch, 1982, in Kennedy, <i>The Rise and Fall of the Great Powers</i>, 1987. Estimates, not measurements.)</p>
      <p><b>Consequences.</b> Industry drew people into cities (urbanization), pushed countries through stage 2 of the demographic transition, created a working class and, in reaction, labor unions and new political ideas; it polluted air and water; and it made the industrial states able to conquer most of Africa and much of Asia by 1914. The map of industry it drew (Britain, northwestern Europe, the northeastern United States, Japan) is still the map of the old <b>core</b>.</p>
      <p>The figure: the map from ${M.IR.from} to ${M.IR.to}. Each country rises ${red('red')} from its take-off date; ${blue('blue')} routes carry raw materials to Europe’s ports. On the graph paper Britain’s share of world manufacturing (${red('red')}) climbs while India’s (${blue('blue')}) collapses.</p>`,
    cam: EASEL(ST.ir), lit: 'takeoff', look: {}, scene: 'ir',
    fig: 'Industry spreads from Britain',
  },
  {
    kicker: '7.2', title: 'Economic sectors and patterns', sub: 'what people do, and where industry locates',
    body: `
      <p class="lede">An economy’s jobs fall into sectors, and as a country develops its workers move from the first to the later ones. Where a factory goes depends on the costs of moving what it uses and what it makes, of labor, and of being near other firms.</p>
      <p><b>The sectors.</b> The <b>primary</b> sector takes resources from the earth: farming, fishing, forestry, mining. The <b>secondary</b> sector processes them: manufacturing, construction, utilities. The <b>tertiary</b> sector provides <b>services</b>: retail, transport, health care, tourism. Some geographers split off the <b>quaternary</b> sector (information and knowledge: research, finance, software, consulting) and the <b>quinary</b> (the highest-level decisions: executives, top government officials, heads of universities and research labs).</p>
      <table class="data">
        <tr><th>share of jobs, ${M.SECTOR_YEAR}</th><th>primary</th><th>secondary</th><th>tertiary</th></tr>
        ${M.SECTORS.map(r => `<tr><td>${r.name}</td><td>${pct(r.p)}</td><td>${pct(r.s)}</td><td>${pct(r.t)}</td></tr>`).join('')}
      </table>
      <p>(ILO modelled estimates, via the World Bank. Agriculture stands for the primary sector, industry for the secondary, services for the rest.) The pattern: in the least developed countries most people farm; industrializing countries such as China have the largest secondary shares; in the most developed, about three-quarters or more work in services, and fewer than one in fifty farms. Even in Germany, an industrial power, only ${pct(S['Germany'].s)} of jobs are industrial.</p>
      <p><b>Break-of-bulk points.</b> A <b>break-of-bulk point</b> is where goods are moved from one mode of transport to another: ship to train or truck at a port, train to truck at a rail yard. Because cargo must be handled there anyway, industry often locates at them: refineries, steel mills and assembly plants crowd ports such as Rotterdam, Singapore and Shanghai. Containerization made the transfer far cheaper.</p>
      <p><b>Weber’s least cost theory.</b> Alfred Weber (1909) argued that a firm locates where its total costs are lowest, considering three factors:</p>
      <p>1. <b>Transportation</b>, the most important: the cost of moving inputs to the plant and the product to market, by weight and distance. In a <b>bulk-reducing</b> industry the inputs weigh more than the product, so the plant goes near its inputs: copper smelting (ore is mostly waste rock), sawmills, paper mills, ore concentrating. In a <b>bulk-gaining</b> industry the product weighs more (usually because a ubiquitous input like water is added), so the plant goes near the market: soft-drink and beer bottling, cement mixing. Perishable goods (bread, newspapers) also locate near markets.</p>
      <p>2. <b>Labor</b>: a site with cheap or skilled labor can pull a plant away from the least-transport-cost point, if the saving outweighs the extra freight. That is why labor-intensive industries such as clothing moved to low-wage countries.</p>
      <p>3. <b>Agglomeration</b>: firms clustered together share suppliers, skilled workers and infrastructure, which lowers costs (Detroit’s car makers once; Silicon Valley now). Too much clustering brings <b>deglomeration</b>: congestion, high rents and wages push firms out.</p>
      <p>In the figure’s hypothetical region the inputs sit ${M.WEBER.B[0]} km apart and the market ${Math.round(M.dKm(M.WEBER.A, M.WEBER.C))} km from each. Copper smelting uses ${cu.wA} t of ore and ${cu.wB} t of coal per tonne of copper: the ore’s pull outweighs the other two together, so the least-cost site is the mine, at $${cuCost.toFixed(0)} a tonne (at $${M.WEBER.RATE} per tonne-km). Bottling uses ${dr.wA} t of syrup and ${dr.wB} t of cans per tonne of drinks: the least-cost site is the market, at $${drCost.toFixed(0)}.</p>
      <p><b>Limitations.</b> Weber assumed a flat, uniform plain, one market, and transport costs that rise evenly with distance. Today transport is cheap relative to other costs, governments offer tax breaks and subsidies, many firms are <b>footloose</b> (high-tech and service firms whose inputs and products are light), and global supply chains split one product across many sites.</p>
      <p>The figure: on the left, the share of jobs in each sector, ${M.SECTOR_YEAR}, built up sector by sector (grey primary, ${blue('blue')} secondary, ${red('red')} tertiary). On the right, Weber’s triangle: each rod pulls with its tonnes, and the ${red('red')} factory slides from the mine to the market as the industry changes from bulk-reducing to bulk-gaining.</p>`,
    cam: { target: [ST.sectors - 3.0, 3.0, 0], az: 0, el: 16, dist: 72 }, lit: 'factory', look: {}, scene: 'sectors',
    fig: 'Sectors and Weber’s triangle',
  },
  {
    kicker: '7.3', title: 'Measures of development', sub: 'income, structure, inequality and the HDI',
    body: `
      <p class="lede">Development is a process of improving the material conditions of people, and no single number captures it. Geographers combine economic measures (output and income), social measures (health and education) and measures of inequality, each with its limits.</p>
      <p><b>Economic measures.</b> <b>Gross domestic product (GDP)</b> is the value of all final goods and services produced within a country in a year. <b>Gross national product (GNP)</b>, now usually called <b>gross national income (GNI)</b>, counts what a country’s residents and firms earn, at home or abroad. Divided by population and adjusted for <b>purchasing power parity (PPP)</b>, the cost of living, GNI per capita compares average incomes. The <b>sectoral structure</b> of an economy (7.2) is another measure: the more people farm, the less developed the country, as a rule. Yet official figures miss the <b>informal economy</b>, untaxed and unregistered work like street vending, day labor and home piecework, which the ILO estimates employs about 58% of the world’s workers, and most in low-income countries.</p>
      <p><b>Income distribution.</b> Averages hide how income is shared. The <b>Gini coefficient</b> runs from 0 (everyone has the same income) to 1 (one person has it all):</p>
      <table class="data">
        <tr><th>country</th>${M.GINI.map(([c]) => `<th>${c}</th>`).join('')}</tr>
        <tr><td>Gini (survey year)</td>${M.GINI.map(([, y, g]) => `<td>${g.toFixed(2)} (${y})</td>`).join('')}</tr>
      </table>
      <p>(World Bank Poverty and Inequality Platform.)</p>
      <p><b>Social measures.</b> As countries develop, the <b>total fertility rate</b> and the <b>infant mortality rate</b> fall, and <b>literacy</b>, school enrollment and life expectancy rise. These track development closely because they reflect health care, education, women’s status and income together.</p>
      <p><b>The Human Development Index.</b> The UN Development Programme’s HDI (since 1990) combines three dimensions, each scaled to an index from 0 to 1 between fixed goalposts: a long and healthy life (life expectancy at birth, ${M.GOAL.le[0]} to ${M.GOAL.le[1]} years), knowledge (expected years of schooling for a child, up to ${M.GOAL.eys}, and mean years for adults, up to ${M.GOAL.mys}), and a decent standard of living (GNI per person, PPP, on a log scale from $${n(M.GOAL.gni[0])} to $${n(M.GOAL.gni[1])}). The HDI is the <b>geometric mean</b> of the three: a country cannot make up for poor health with high income.</p>
      <table class="data">
        <tr><th>2023</th><th>life expectancy</th><th>expected / mean schooling</th><th>GNI per person (PPP $)</th><th>HDI</th><th>rank</th></tr>
        ${M.HDI8.map(r => `<tr><td>${r.name}</td><td>${f1(r.le)}</td><td>${f1(r.eys)} / ${f1(r.mys)}</td><td>${n(r.gni)}</td><td>${f3(r.hdi)}</td><td>${r.rank}</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>, data for 2023, of 193 countries.) The groups: very high, 0.800 and above; high, 0.700–0.799; medium, 0.550–0.699; low, below 0.550.</p>
      <p><b>Limitations.</b> The HDI is a national average: it hides gaps between regions, cities and countryside, and rich and poor. The <b>inequality-adjusted HDI</b> discounts each dimension for how unequally it is shared: the United States’ ${f3(H['United States'].hdi)} falls to ${f3(H['United States'].ihdi)}, Brazil’s ${f3(H['Brazil'].hdi)} to ${f3(H['Brazil'].ihdi)}. It also leaves out political freedom, the environment and unpaid work. The <b>Gender Inequality Index</b> (7.4) measures the gaps between women and men.</p>
      <p>The figure: for each country, its three indices (grey: health, education, income), then the ${red('red')} HDI, their geometric mean, then the ${blue('blue')} inequality-adjusted HDI, always lower.</p>`,
    cam: { target: [ST.measures, 3.0, 0], az: 0, el: 8, dist: 64 }, lit: 'hdibar', look: {}, scene: 'measures',
    fig: 'The HDI and its parts',
  },
  {
    kicker: '7.4', title: 'Women and economic development', sub: 'gaps in work, pay, health and power',
    body: `
      <p class="lede">Women’s roles change as countries develop, but not evenly: women do most of the world’s unpaid work, earn less than men nearly everywhere, and in many countries are kept out of paid work, schools or politics. Closing those gaps is itself development.</p>
      <p><b>Measuring the gaps.</b> The UNDP’s <b>Gender Inequality Index (GII)</b> runs from 0 (women and men fare equally) to 1 (as unequal as possible) across three dimensions: <b>reproductive health</b> (maternal deaths per 100,000 live births, and births per 1,000 women aged 15–19), <b>empowerment</b> (women’s share of seats in parliament, and the share of women and men with some secondary education) and the <b>labor market</b> (women’s and men’s labor force participation). Denmark’s ${f3(M.GII_BEST.gii)} is the lowest.</p>
      <table class="data">
        <tr><th>2023</th><th>labor force, women / men</th><th>maternal deaths</th><th>parliament, women</th><th>GII (rank)</th></tr>
        ${M.WOMEN.map(r => `<tr><td>${r.name}</td><td>${f1(r.f)}% / ${f1(r.m)}%</td><td>${n(r.mmr)}</td><td>${f1(r.seats)}%</td><td>${f3(r.gii)} (${r.rank})</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>; maternal deaths per 100,000 live births; Yemen ranks last of the ${Wn['Yemen'].rank} countries the GII ranks.) Participation alone misleads: in Nigeria ${pct(Wn['Nigeria'].f)} of women work, mostly in subsistence farming and informal trade, yet its maternal mortality and tiny share of women in parliament give it one of the worst GIIs. In Egypt and Yemen few women work for pay at all.</p>
      <p><b>Changing roles.</b> As countries industrialize and urbanize, more women go to school, marry later, have fewer children and take paid jobs. Export factories (7.7) often hire mostly young women: Bangladesh’s garment workers, Mexico’s maquiladora assembly lines. Those jobs bring income and independence but also low pay, long hours and unsafe buildings. Barriers remain everywhere: the <b>pay gap</b>, unpaid care work, laws limiting what women may own or do, and the “glass ceiling” in quinary positions.</p>
      <p><b>Microlending.</b> <b>Microloans</b> are small loans, often under a few hundred dollars, to people too poor for an ordinary bank, to start or grow a small business. Muhammad Yunus began lending in Bangladesh in ${M.GRAMEEN.project}; the <b>Grameen Bank</b> became a bank in ${M.GRAMEEN.bank}, lends almost entirely to women, and relies on groups of borrowers who vouch for one another instead of collateral. Yunus and the bank shared the Nobel Peace Prize in ${M.GRAMEEN.nobel}. Critics note high interest rates, borrowers taking new loans to repay old ones, and careful studies finding smaller effects on poverty than hoped; supporters point to women’s greater control over household money.</p>
      <p>The figure: women’s labor force participation (${red('red')}) beside men’s (${blue('blue')}), each country’s GII above; on the right, a microlender (${blue('blue')}) lends to six women, and each loan comes back repaid.</p>`,
    cam: { target: [ST.women - 1.4, 2.6, 0.2], az: 0, el: 18, dist: 62 }, lit: 'women', look: {}, scene: 'women',
    fig: 'Women at work',
  },
  {
    kicker: '7.5', title: 'Theories of development', sub: 'stages, systems and dependency',
    body: `
      <p class="lede">Why are some countries rich and others poor, and can the poor catch up? Rostow said every country climbs the same stairs; Wallerstein and the dependency theorists said the world economy itself keeps some countries on the bottom.</p>
      <p><b>Rostow’s stages of economic growth</b> (1960). W. W. Rostow, an American economist writing in the Cold War, described five stages:</p>
      <table class="data">
        <tr><th>stage</th><th></th></tr>
        ${M.STAGES.map((s, k) => `<tr><td>${k + 1}. ${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Britain took off in ${T['Great Britain'].a}–${T['Great Britain'].b}, the United States in ${T['United States'].a}–${T['United States'].b}, Japan in ${T['Japan'].a}–${T['Japan'].b} (7.1). The model is a <b>modernization</b> theory: poor countries should save, invest, trade and copy the path of the rich. <b>Criticisms:</b> it is based on the experience of the United States and Western Europe; it assumes every country starts from the same place, ignoring colonialism, which built the rich countries’ take-off partly on the poor countries’ resources; it treats mass consumption as the goal, ignoring environmental limits; and it says little about why some countries never take off.</p>
      <p><b>Wallerstein’s world-system theory</b> (${M.WALLERSTEIN}). Immanuel Wallerstein argued that since the 1500s there has been one capitalist world economy, divided not into separate countries at separate stages but into connected tiers:</p>
      <p>• the <b>core</b>: high wages, high technology, capital-intensive production, and control of finance and trade;<br>• the <b>periphery</b>: low wages, labor-intensive work, raw materials and simple goods for export, often former colonies;<br>• the <b>semi-periphery</b>: industrializing countries exploited by the core while exploiting the periphery, such as China, India, Brazil and Mexico.</p>
      <p>Wealth flows from periphery to core because the core sells high-value goods and buys low-value ones. Countries can move: South Korea rose from periphery to core within a lifetime. Critics say the model is too focused on economics, underplays culture and politics, and that the tiers are hard to draw.</p>
      <p><b>Dependency theory.</b> Raúl Prebisch, Andre Gunder Frank and others argued that colonialism left poor countries <b>dependent</b>: their economies were built to export raw materials to the colonizers, and independence did not change that. Because raw materials buy fewer manufactured goods over time (the declining terms of trade), the periphery stays poor; development requires breaking the dependence, for example by import substitution (making at home what was imported), as Latin American governments tried from the 1950s to the 1980s.</p>
      <p><b>Commodity dependence.</b> A country is commodity dependent when raw commodities make up most of its exports (UNCTAD uses more than 60% of merchandise exports): Zambia’s copper, Nigeria’s oil, Côte d’Ivoire’s cocoa. Such economies boom and bust with world prices, and the export earnings often go to a few. The <b>resource curse</b> is the paradox that rich deposits often bring slower growth, corruption and conflict.</p>
      <p>The figure: one common classification of the world-system (${red('red')} core, paper semi-periphery, ${blue('blue')} periphery; the theory gives no official list), with raw goods moving to the core (${blue('blue')}) and finished goods back (${red('red')}); in front, Rostow’s five stairs, a country (${red('red')}) climbing them.</p>`,
    cam: { target: [ST.theory, 0, 5.2], az: 0, el: 52, dist: 118 }, lit: 'core', look: {}, scene: 'theory',
    fig: 'Core, periphery and Rostow’s stairs',
  },
  {
    kicker: '7.6', title: 'Trade and the world economy', sub: 'comparative advantage, institutions and blocs',
    body: `
      <p class="lede">Countries trade because places differ, and trade lets each specialize. Since 1945, and especially since the 1980s, international institutions and agreements have lowered barriers to trade and capital, binding economies together, so that a crisis in one now spreads to all.</p>
      <p><b>Complementarity</b> (Edward Ullman): trade happens when one place has a surplus of something another lacks: oil for wheat, coffee for machinery. <b>Comparative advantage</b> (David Ricardo, 1817): a country gains by specializing in what it gives up least to make, even if another country makes everything more efficiently. Ricardo’s own example, in years of labor:</p>
      <table class="data">
        <tr><th></th><th>cloth</th><th>wine</th></tr>
        <tr><td>England</td><td>${R.england.cloth}</td><td>${R.england.wine}</td></tr>
        <tr><td>Portugal</td><td>${R.portugal.cloth}</td><td>${R.portugal.wine}</td></tr>
      </table>
      <p>Portugal makes both more cheaply (an <b>absolute advantage</b> in both). But a unit of wine costs Portugal ${opp('portugal', 'wine').toFixed(2)} units of cloth forgone and England ${opp('england', 'wine').toFixed(2)}, so Portugal should make wine; cloth costs England ${opp('england', 'cloth').toFixed(2)} wine and Portugal ${opp('portugal', 'cloth').toFixed(2)}, so England should make cloth. Each trades for the other, and both end up with more of both.</p>
      <p><b>Neoliberal policies.</b> From the 1980s many governments turned to <b>neoliberalism</b>: free trade, privatization of state firms, deregulation and lower government spending. Poor countries in the debt crisis of the 1980s often had to adopt them as <b>structural adjustment programs</b>, the conditions of loans. Supporters credit them with growth and cheaper goods; critics, with cuts to health and education, lost jobs and deepening inequality.</p>
      <p><b>The institutions.</b> The <b>International Monetary Fund</b> (IMF) lends to countries in financial crisis, and the <b>World Bank</b> lends for development projects; both were planned at Bretton Woods in ${M.INSTITUTIONS[0].y}. The <b>World Trade Organization</b> (WTO) replaced the General Agreement on Tariffs and Trade in ${M.INSTITUTIONS[1].y}; it negotiates lower tariffs and judges trade disputes.</p>
      <p><b>Regional blocs.</b> Neighbors also cut barriers among themselves:</p>
      <table class="data">
        <tr><th>bloc</th><th>since</th><th></th></tr>
        ${M.BLOCS.map(b => `<tr><td>${b.name}</td><td>${b.y}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>The <b>European Union</b> goes furthest: a single market in goods, services, money and people, and most members share the euro. <b>OPEC</b>, founded at Baghdad in ${M.BLOCS.find(b => b.key === 'opec').y}, is different: a <b>cartel</b> of oil exporters that coordinates output to influence the world price, as in the embargo of 1973. <b>Microloans</b> (7.4) are another route around the big institutions: credit for the poorest borrowers directly.</p>
      <p><b>Interdependence.</b> The world economy is now one system: the financial crisis of 2008, begun in American mortgage lending, became a global recession within months; supply chains broke worldwide in the COVID-19 pandemic.</p>
      <p>The figure: each bloc in turn rises ${red('red')} (the others grey); ${blue('blue')} pins mark the IMF and World Bank in Washington and the WTO in Geneva.</p>`,
    cam: MAP(ST.trade), lit: 'eu', look: {}, scene: 'trade',
    fig: 'Trade blocs',
  },
  {
    kicker: '7.7', title: 'Changes as a result of the world economy', sub: 'outsourcing, deindustrialization and new industrial zones',
    body: `
      <p class="lede">Cheap shipping, containers and communications let firms split production across the world. Factory work moved from the old core to lower-wage countries in Asia and Latin America, the core turned to services and high technology, and governments competed to attract investment.</p>
      <p><b>Outsourcing and deindustrialization.</b> <b>Outsourcing</b> is handing work to another firm, and <b>offshoring</b> moving it abroad. As manufacturing moved out, the old industrial regions <b>deindustrialized</b>: the American Rust Belt (Detroit, Pittsburgh, Cleveland), northern England, the Ruhr. Industry’s share of jobs in the United Kingdom fell from ${pct(M.INDS['United Kingdom'][0])} in 1991 to ${pct(M.INDS['United Kingdom'][3])} in 2023, and in the United States from ${pct(M.INDS['USA'][0])} to ${pct(M.INDS['USA'][3])}, while China’s rose from ${pct(M.INDS['China'][0])} to ${pct(M.INDS['China'][3])} and Vietnam’s from ${pct(M.INDS['Vietnam'][0])} to ${pct(M.INDS['Vietnam'][3])} (ILO via the World Bank). This <b>economic restructuring</b> toward services left many towns with empty factories, lost jobs and falling populations.</p>
      <p><b>A new international division of labor.</b> In the old one, the core made goods and the periphery supplied raw materials. In the new one, the core keeps research, design, finance and management (quaternary and quinary work), while assembly and, increasingly, routine services (call centers, data entry, software) go where labor is cheaper. A smartphone may be designed in California, its chips made in Taiwan and South Korea and assembled in China or India.</p>
      <p><b>High-tech growth.</b> Knowledge industries cluster where universities, venture capital and skilled workers are: Silicon Valley, the Boston area, Bengaluru, Shenzhen. A <b>growth pole</b> (François Perroux) is such a cluster that pulls in related firms and spreads growth through its region.</p>
      <p><b>Export processing zones.</b> Governments draw foreign factories with zones of low taxes and tariffs and light regulation:</p>
      <table class="data">
        <tr><th>place</th><th>kind</th><th>from</th><th></th></tr>
        ${M.ZONES.map(z => `<tr><td>${z.name}</td><td>${z.kind}</td><td>${z.y}</td><td>${z.what}</td></tr>`).join('')}
      </table>
      <p><b>Maquiladoras</b> are Mexico’s factories (most near the US border) that assemble imported parts duty-free for re-export; NAFTA (1994) multiplied them. China’s <b>special economic zones</b> opened the country to foreign investment from 1980. <b>Free-trade zones</b> let goods enter, be processed and leave without tariffs. The jobs are real; so are the costs: low wages, weak unions and unsafe work, as when the Rana Plaza garment building collapsed near Dhaka in ${M.RANA.y}, killing ${n(M.RANA.dead)} people.</p>
      <p><b>Fordism and post-Fordism.</b> <b>Fordism</b>, after Henry Ford’s moving assembly line of 1913, meant mass production of standard goods by unskilled workers in huge plants. <b>Post-Fordist</b> production is flexible: smaller batches, skilled teams, outsourcing, and <b>just-in-time delivery</b> (from Toyota), in which parts arrive as they are needed instead of being stockpiled. Just-in-time cuts costs and pulls suppliers close to assembly plants, but one broken link (a fire, a strike, a pandemic) can stop a whole chain.</p>
      <p><b>The multiplier effect.</b> New basic jobs (those that export goods or services out of the region) create more jobs: a car plant brings parts suppliers, and its workers’ spending supports shops and services. Closing one works the multiplier in reverse.</p>
      <p>The figure: each country raised to industry’s share of its jobs as the years run from ${M.CHANGE.from} to ${M.CHANGE.to}, ${red('red')} where that share fell, ${blue('blue')} where it rose; ${blue('blue')} pins the export zones and outsourcing hubs. On the graph paper, the United Kingdom (${red('red')}) and China (${blue('blue')}).</p>`,
    cam: EASEL(ST.change), lit: 'deind', look: {}, scene: 'change',
    fig: 'Industry moves',
  },
  {
    kicker: '7.8', title: 'Sustainable development', sub: 'meeting today’s needs without spending tomorrow’s',
    body: `
      <p class="lede">Development has raised billions of people out of poverty, but it has also depleted resources and changed the climate. Sustainable development tries to do the first without the second.</p>
      <p><b>The idea.</b> The UN’s Brundtland Report (1987) defined <b>sustainable development</b> as development that “meets the needs of the present without compromising the ability of future generations to meet their own needs.” It joins three aims: economic growth, social equity and environmental protection.</p>
      <p><b>The Sustainable Development Goals.</b> The UN’s Millennium Development Goals (${M.SDG.mdg}–${M.SDG.adopted}) were followed by the <b>Sustainable Development Goals</b>, adopted by every UN member in ${M.SDG.adopted} for ${M.SDG.target}: ${M.SDGS.length} goals and 169 targets, from ending poverty and hunger to climate action and life below water:</p>
      <table class="data">
        ${[0, 1, 2, 3, 4, 5].map(r => `<tr>${[0, 1, 2].map(c => { const i = c * 6 + r; return i < M.SDGS.length ? `<td>${i + 1}. ${M.SDGS[i]}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}
      </table>
      <p>Progress is uneven. The share of the world living in extreme poverty (under $3 a day) fell from ${pct(M.val(M.POVERTY, 1990))} in 1990 to ${pct(M.val(M.POVERTY, 2019))} in 2019, rose in the pandemic, and was ${pct(M.val(M.POVERTY, 2024))} in 2024 (World Bank); at that pace the World Bank’s goal of under ${M.POV_GOAL}% by ${M.SDG.target} will be missed, and most of the extreme poor now live in sub-Saharan Africa.</p>
      <p><b>Resource depletion.</b> Growth uses up nonrenewable resources (oil, gas, coal, metals) and can exhaust renewable ones faster than they recover: aquifers like the Ogallala under the Great Plains, fisheries like the Grand Banks cod, which collapsed in the early 1990s, and tropical forests. Burning fossil fuels drives <b>climate change</b>, whose harms fall hardest on poor countries that emitted least.</p>
      <p><b>Responses.</b> Renewable energy (solar, wind, hydroelectric), recycling and the <b>circular economy</b>, sustainable farming and fishing quotas, and international agreements such as the Paris Agreement (2015). <b>Ecotourism</b>, travel to see natural areas that funds their protection and local incomes, is one development strategy: Costa Rica built a tourist economy on its national parks and rainforest, and Rwanda on mountain gorillas. Done badly it brings crowds, pollution and profits that leave the country.</p>
      <p>The figure: the ${M.SDGS.length} goals, each lit ${red('red')} in turn; on the graph paper, the share of the world in extreme poverty (${red('red')}) since 1990, the year the goals were adopted (${blue('blue')}) and the goal for ${M.SDG.target}.</p>`,
    cam: { target: [ST.sdg - 1.0, 3.0, 0.4], az: 0, el: 12, dist: 62 }, lit: 'goals', look: {}, scene: 'sdg',
    fig: 'The goals for 2030',
  },
];

const yearIs = y => `${Math.floor(y)}`;
export const PLATES = {
  ...Object.fromEntries(M.TIERS.map(t => [t.key, { text: `Countries of ${t.name} human development (UNDP HDR 2025), each raised to its HDI as the years run 1990–2023.`, facts: s => { const y = M.coverYear(s.c); return [['year', yearIs(y)], ['countries on the map', `${M.tierCount(y, t.key)}`], ['world HDI', f3(M.at(M.WORLD_HDI, y))]]; } }])),
  takeoff: { text: 'Each country rises from its take-off date in Rostow’s table: Britain first, then Belgium, France, the United States and Germany, then Sweden, Japan, Russia and Canada, and in the twentieth century Argentina, Turkey, India and China.', facts: s => { const y = M.irYear(s.c), done = M.TAKEOFF.filter(t => t.a <= y); return [['year', yearIs(y)], ['taken off', `${done.length} of ${M.TAKEOFF.length}`], ['latest', done.length ? `${done[done.length - 1].name}, ${done[done.length - 1].a}` : '—']]; } },
  raw: { text: 'Raw materials shipped to Europe’s mills and factories: slave-grown American cotton, Indian cotton and jute through the Suez Canal, Congo rubber under forced labor.', facts: () => M.RAW.map(r => [`${r.name}, ${r.y}`, r.who]) },
  manchester: { text: 'Manchester, where cotton mills first ran on steam: the world’s first industrial city.', facts: () => [['water frame', `${M.INVENT.frame}`], ['railway to Liverpool', `${M.INVENT.rail}`]] },
  mfguk: { text: 'Britain’s share of world manufacturing output (Bairoch’s estimates), rising tenfold from 1750 to 1880.', facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['Britain', pct(M.at(M.MFG.uk, y))]]; } },
  mfgindia: { text: 'India’s share of world manufacturing output (Bairoch): its hand-spinners and weavers undercut by machine-made British cloth.', facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['India', pct(M.at(M.MFG.india, y))], ['China', pct(M.at(M.MFG.china, y))]]; } },
  sec_p: { text: 'The primary sector: farming, fishing, forestry and mining. Most of the work in the least developed countries.', facts: () => M.SECTORS.map(r => [r.name, pct(r.p)]) },
  sec_s: { text: 'The secondary sector: manufacturing, construction and utilities. Largest in industrializing countries such as China.', facts: () => M.SECTORS.map(r => [r.name, pct(r.s)]) },
  sec_t: { text: 'The tertiary sector: services, including the quaternary (knowledge) and quinary (top decisions). Most of the work in developed countries.', facts: () => M.SECTORS.map(r => [r.name, pct(r.t)]) },
  weber: { text: 'Weber’s triangle (hypothetical): two inputs and a market. Each rod pulls with the tonnes it carries per tonne of product; the least-cost point balances the pulls.', facts: s => { const w = M.weberAt(s.c); return [['industry', `${w.ind.name} (${w.ind.kind})`], ['tonnes per tonne of product', `${+w.wA.toFixed(2)} + ${+w.wB.toFixed(2)} in, ${+w.wC.toFixed(2)} out`]]; } },
  factory: { text: 'The factory at the least-cost point: at the input when the input’s pull outweighs the rest (bulk-reducing), at the market when the product’s does (bulk-gaining).', facts: s => { const w = M.weberAt(s.c); return [['transport cost', `$${w.cost.toFixed(0)} a tonne`], ['distance to market', `${Math.round(M.dKm(w.p, M.WEBER.C))} km`]]; } },
  parts: { text: 'The HDI’s three parts, each an index from 0 to 1 between the UNDP’s goalposts: health (life expectancy), education (schooling) and income (GNI per person, on a log scale).', facts: () => M.HDI8.map(r => [r.name, M.parts(r).map(f3).join(' · ')]) },
  hdibar: { text: 'The Human Development Index: the geometric mean of the three parts (UNDP HDR 2025, data for 2023).', facts: () => M.HDI8.map(r => [`${r.name} (rank ${r.rank})`, f3(r.hdi)]) },
  ihdi: { text: 'The inequality-adjusted HDI: each part discounted for how unequally it is shared. The gap from the HDI is the loss to inequality.', facts: () => M.HDI8.map(r => [r.name, `${f3(r.ihdi)} (−${Math.round(100 * (1 - r.ihdi / r.hdi))}%)`]) },
  women: { text: 'Women’s labor force participation: the share of women 15 and older working or looking for work (UNDP HDR 2025, ILO data).', facts: () => M.WOMEN.map(r => [r.name, `${f1(r.f)}% · GII ${f3(r.gii)}`]) },
  men: { text: 'Men’s labor force participation, for comparison: higher than women’s in every country shown.', facts: () => M.WOMEN.map(r => [r.name, `${f1(r.m)}%`]) },
  grameen: { text: 'A microlender on the Grameen model: small loans without collateral, repaid in weekly installments.', facts: () => [['began lending', `${M.GRAMEEN.project}`], ['a bank from', `${M.GRAMEEN.bank}`], ['Nobel Peace Prize', `${M.GRAMEEN.nobel}`]] },
  borrowers: { text: 'Borrowers, almost all women, in groups that vouch for one another’s loans instead of offering collateral.', facts: () => [['borrowers shown', `${M.LOANS.n}`], ['loans a loop', `${M.LOANS.rounds} each`]] },
  core: { text: 'The core: high-wage, high-technology, capital-intensive economies that control finance and trade. An illustrative classification.', facts: () => [['states on the map', `${M.CORE.length}`], ['for example', 'United States, Germany, Japan']] },
  semi: { text: 'The semi-periphery: industrializing economies, exploited by the core and exploiting the periphery. An illustrative classification.', facts: () => [['states on the map', `${M.SEMI.length}`], ['for example', 'China, India, Brazil, Mexico']] },
  periphery: { text: 'The periphery: low-wage, labor-intensive economies exporting raw materials and simple goods, most of them former colonies.', facts: () => [['for example', 'Chad, Haiti, Bangladesh, Zambia']] },
  flows: { text: 'Unequal exchange: raw goods (blue) travel to the core, finished goods and capital (red) come back.', facts: () => M.FLOWS.map(f => [f.name, `${f.from} to ${f.to}`]) },
  rostow: { text: 'Rostow’s five stages of economic growth (1960): every country said to climb the same stairs, from traditional society to high mass consumption.', facts: s => { const k = Math.round(M.climbAt(s.c)); return [['stage', `${k + 1}. ${M.STAGES[k].name}`], ['', M.STAGES[k].what]]; } },
  ...Object.fromEntries(M.BLOCS.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['since', `${b.y}`], ['members', `${blocList(b)}`]] }])),
  institutions: { text: 'The institutions of the world economy: the IMF and the World Bank in Washington, the WTO in Geneva.', facts: () => M.INSTITUTIONS.map(r => [`${r.name}, ${r.y}`, r.what]) },
  deind: { text: 'Countries where industry’s share of jobs fell from 1991 to 2023 (ILO via the World Bank), each raised to its share in the year shown.', facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['United Kingdom', pct(M.indAt(M.INDS['United Kingdom'], y))], ['Germany', pct(M.indAt(M.INDS['Germany'], y))]]; } },
  newind: { text: 'Countries where industry’s share of jobs rose from 1991 to 2023, each raised to its share in the year shown.', facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['China', pct(M.indAt(M.INDS['China'], y))], ['Vietnam', pct(M.indAt(M.INDS['Vietnam'], y))]]; } },
  zones: { text: 'Export processing zones and outsourcing hubs: maquiladoras, special economic zones, EPZs and call centers.', facts: () => M.ZONES.map(z => [`${z.name}, ${z.y}`, z.kind]) },
  ukind: { text: 'Industry’s share of jobs in the United Kingdom, 1991–2023: deindustrialization.', facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.UKIND, y))]]; } },
  cnind: { text: 'Industry’s share of jobs in China, 1991–2023: the world’s workshop.', facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.CNIND, y))]]; } },
  poverty: { text: 'The share of the world’s people living on under $3 a day (2021 prices; World Bank PIP).', facts: s => { const y = M.sdgYear(s.c); return [['year', yearIs(y)], ['in extreme poverty', pct(M.at(M.POVERTY, y))], ['goal for 2030', `under ${M.POV_GOAL}%`]]; } },
  goals: { text: `The ${M.SDGS.length} Sustainable Development Goals, adopted by the UN in ${M.SDG.adopted} for ${M.SDG.target}.`, facts: s => { const k = M.sdgLit(s.c); return [['goal', `${k + 1}`], ['', M.SDGS[k]]]; } },
};
