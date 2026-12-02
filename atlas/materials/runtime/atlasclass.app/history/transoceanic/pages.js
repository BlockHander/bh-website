// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const ev = y => M.EVENTS.find(e => e.y === y).y;
const post = name => M.POSTS.find(p => p.name === name);
const co = k => M.COMPANIES.find(c => c.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const Q = M.EMBARKED, RATIO = Math.round(Q[Q.length - 1][2] / Q[0][2]);
const GLOBE = { target: [ST.globe, 0, 0.6], az: 0, el: 64, dist: 92 };

export const PAGES = [
  {
    kicker: 'Unit 4', title: 'Transoceanic interconnections', sub: `c. ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">In ${M.PERIOD.from} no ship had sailed from Europe to India or across the Atlantic and back. By ${M.PERIOD.to} the oceans were the world’s highways: American silver paid for Chinese silk, Asian spices sold in Amsterdam, millions of Africans had been carried in chains to the Americas, and American maize and potatoes fed people from Ireland to China.</p>
      <p>The unit has four big ideas. <b>Technology and knowledge</b>, much of it borrowed from Asia and the Islamic world, let Europeans sail the open oceans. <b>Exploration and the Columbian Exchange</b> joined the hemispheres and moved plants, animals, diseases and people across them. <b>Maritime empires</b>, built by states and by joint-stock companies, grew rich on trade and on coerced labor, above all the Atlantic slave trade. And <b>states and societies responded</b>: some Asian and African rulers set the terms of trade or profited from it, people resisted state power, and social hierarchies were remade.</p>
      <p>Europe’s reach was mostly by sea. On land the period belonged to the great <b>land-based empires</b> of Unit 3: the Ottomans, Safavids, Mughals, Ming and Qing China, and Russia, which grew across Siberia to the Pacific as fast as any maritime empire grew. In Asia, Europeans held coastal forts and trading posts by the leave, or in the teeth, of far stronger states.</p>
      <p>The figure is the world as the period runs, year by year: ${red('red')} the Iberian empires (Portugal and Spain), ${blue('blue')} the northern Europeans and their companies (the Dutch, England and France), gray the land-based empires. Pins rise at the new hubs of world trade. Regions and dates are approximate: a schematic of control and claims, not a survey.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>4.1</td><td>Technological innovations from 1450 to 1750</td></tr>
        <tr><td>4.2</td><td>Exploration: causes and events from 1450 to 1750</td></tr>
        <tr><td>4.3</td><td>Columbian Exchange</td></tr>
        <tr><td>4.4</td><td>Maritime empires established</td></tr>
        <tr><td>4.5</td><td>Maritime empires maintained and developed</td></tr>
        <tr><td>4.6</td><td>Internal and external challenges to state power from 1450 to 1750</td></tr>
        <tr><td>4.7</td><td>Changing social hierarchies from 1450 to 1750</td></tr>
        <tr><td>4.8</td><td>Continuity and change from 1450 to 1750</td></tr>
      </table>
      <p>Unit 4 is about ${M.EXAM} of the AP exam.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `The world, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: 'Technological innovations from 1450 to 1750', sub: 'borrowed knowledge, new ships',
    body: `
      <p class="lede">Knowledge, science and technology from the classical, Islamic and Asian worlds spread to Europe and made its long voyages possible. Europeans did not invent most of the tools they sailed with; they combined and improved them.</p>
      <table class="data">
        <tr><th>tool</th><th>where it came from</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Finding your way.</b> The <b>magnetic compass</b> gave a heading under cloud or at night. The <b>astrolabe</b> (and the simpler quadrant) measured the height of the sun or the Pole Star, and from it the <b>latitude</b>. At an equinox the noon sun stands over the equator, so its height above the horizon is 90° minus the latitude: at Lisbon (${M.latText(M.TECH.lat0)}) it stands ${M.sunAlt(M.TECH.lat0).toFixed(1)}° high, at the Cape of Good Hope (${M.latText(M.TECH.lat1)}) ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; on other days navigators corrected with printed tables of the sun’s position. <b>Longitude</b> stayed guesswork until the marine chronometer of the 1760s. Better <b>maps</b> helped: portolan charts of coasts and harbors, Ptolemy’s rediscovered <i>Geography</i>, and printed charts after the press spread from the 1450s.</p>
      <p><b>Winds and currents.</b> Sailors learned the oceans’ wind systems. The Portuguese found that a ship returning from West Africa should swing far out into the Atlantic to catch the westerlies home (the <i>volta do mar</i>), and da Gama used the same idea to reach the Cape. In the Indian Ocean, Arab, Indian and Chinese sailors had long timed voyages to the monsoon; Europeans hired their pilots. In 1565 Andrés de Urdaneta found the Pacific return route, north to the westerlies, that made the Manila galleons possible.</p>
      <table class="data">
        <tr><th>ship</th><th>from</th><th>what it did</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Ships and guns.</b> The <b>caravel</b> took the Portuguese down the coast of Africa; the larger <b>carrack</b> carried cargo and guns to India; the Dutch <b>fluyt</b>, cheap to build and to crew, carried the bulk trade of the 1600s. Ships armed with <b>cannon</b> gave Europeans the edge at sea, as at the Battle of Diu (1509), where a Portuguese fleet defeated the Mamluk and Gujarati ships that tried to drive it from the Indian Ocean. On land, the gunpowder empires of Asia remained far stronger.</p>
      <p>The figure: the three ships; the astrolabe tracking the noon sun as a caravel runs from Lisbon to the Cape and back (its latitude, ${red('red')}, on the graph paper); the compass needle holding north.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: 'Ships and instruments',
  },
  {
    kicker: '4.2', title: 'Exploration: causes and events from 1450 to 1750', sub: 'state-sponsored voyages',
    body: `
      <p class="lede">New state-sponsored voyages set out from Europe for three reasons: <b>economic</b> (gold, spices and a sea route round the Venetian and Muslim middlemen who controlled the spice trade), <b>political</b> (rivalry between monarchs) and <b>religious</b> (the drive to spread Christianity, sharpened by the long wars against Muslims in Iberia).</p>
      <p><b>Portugal</b> came first. Prince Henry “the Navigator” sponsored voyages down Africa’s coast; Portuguese captains settled Madeira and the Azores, traded for gold and slaves, and built Elmina (${post('Elmina').y}). <b>Bartolomeu Dias</b> rounded the Cape of Good Hope (${M.VOY[0].y}), and <b>Vasco da Gama</b> reached Calicut in India (${ev(1498)}). Portugal’s maritime technology and skill built a <b>trading-post empire</b> of fortified ports from West Africa to the Persian Gulf, India and Macau.</p>
      <p><b>Spain</b> answered. Ferdinand and Isabella backed <b>Christopher Columbus</b>, who sailed west for Asia and reached the Caribbean (${ev(1492)}). The Treaty of Tordesillas (1494) split the world beyond Europe between Castile and Portugal. Spain then sponsored the first voyage round the world: <b>Ferdinand Magellan</b> led about ${M.MAGELLAN.crew0} men in ${M.MAGELLAN.ships0} ships from Spain in 1519, through the strait at the tip of South America and across the Pacific; he was killed in the Philippines (${M.MAGELLAN.mactan}), and <b>Juan Sebastián Elcano</b> brought one ship and ${M.MAGELLAN.crew1} men home in 1522. Spanish voyages across both oceans fired Europe’s interest in transoceanic trade.</p>
      <p><b>The north Atlantic.</b> Fishermen from England, France and Portugal crossed to the cod banks off Newfoundland; <b>John Cabot</b> (1497, for England), Jacques Cartier (1534, for France) and <b>Henry Hudson</b> (1609, for the Dutch East India Company) searched for a northern route to Asia, and their claims led to French, English and Dutch settlement in the 1600s.</p>
      <p><b>Elsewhere.</b> Zheng He’s great Ming fleets had sailed the Indian Ocean in 1405–1433, but the Ming ended them; no Asian state matched the European push across the oceans. In Oceania and Polynesia, the islanders’ long-distance networks of exchange and communication went on largely undisturbed in this period, because Europeans rarely came and wanted little there.</p>
      <table class="data">
        <tr><th>voyage</th><th>for</th><th>result</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>The figure: ${red('red')} Portugal’s voyages, ${blue('blue')} Spain’s, gray the northern searches.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: 'Voyages of exploration',
  },
  {
    kicker: '4.3', title: 'Columbian Exchange', sub: 'plants, animals, diseases and people, both ways',
    body: `
      <p class="lede">The contact between the Eastern and Western Hemispheres after 1492 set off the <b>Columbian Exchange</b>: the movement of plants, animals, diseases and people between them. It changed what the world ate, where people lived, and how many lived at all.</p>
      <table class="data">
        <tr><th></th><th>what crossed</th><th>where and when (approximate)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? 'out of the Americas' : 'into the Americas'}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Disease.</b> Smallpox, measles and influenza, and malaria and yellow fever carried from Africa, killed Native Americans who had no acquired immunity. Smallpox reached Mexico in 1520, ahead of and alongside the Spanish. Across the hemisphere the Native population fell by perhaps 90 percent within about a century (estimates vary widely). The losses emptied land for colonists and drove the search for other workers.</p>
      <p><b>Animals.</b> Pigs, horses and cattle came to the Americas. Pigs and cattle ran wild over Native fields; horses, spreading north after the Pueblo Revolt of 1680, remade life on the Great Plains for peoples such as the Comanche and Lakota.</p>
      <p><b>Food crops.</b> American <b>maize</b>, <b>potatoes</b> and <b>cassava</b> (manioc) gave Afro-Eurasian farmers new staples that grew where wheat and rice did badly: potatoes in northern Europe, cassava and maize in West and Central Africa, maize and <b>sweet potatoes</b> on China’s dry hillsides. Better diets helped populations grow; China’s roughly doubled in the eighteenth century (estimates vary). Chili peppers, tomatoes and cacao changed cuisines from India to Italy.</p>
      <p><b>Cash crops and people.</b> Europeans brought Afro-Eurasian fruit trees, grains and <b>sugarcane</b> to the Americas, and sugar plantations in Brazil and the Caribbean, then tobacco, rice and later coffee, created the demand for enslaved African labor. Enslaved Africans brought foods and knowledge of their own: <b>rice</b> and the skill to grow it, which made Carolina’s rice plantations, and okra.</p>
      <p><b>The land itself.</b> Sugar and grazing cleared forests and wore out soils; Old World weeds and livestock spread with them.</p>
      <p>The figure: ${red('red')} what left the Americas, ${blue('blue')} what came to them, each on its way.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: 'The exchange, worldwide',
  },
  {
    kicker: '4.4', title: 'Maritime empires established', sub: 'trading posts, colonies and the states that set terms',
    body: `
      <p class="lede">Driven by political, religious and economic rivalries, European states built <b>maritime empires</b>: the Portuguese, Spanish, Dutch, French and British. In Africa and Asia they were mostly chains of <b>trading posts</b> and forts on the coast, profitable for the rulers and merchants involved; in the Americas they became territorial empires.</p>
      <p><b>The Portuguese</b> seized the chokepoints of Indian Ocean trade under Afonso de Albuquerque: Goa (${post('Goa').y}), Malacca (${post('Malacca').y}) and Hormuz (${post('Hormuz').y}). They made Asian ships buy passes (<i>cartazes</i>) and pay duties, and shipped pepper and spices home round the Cape. <b>Spain</b> founded Manila (${post('Manila').y}) as its port for Asia.</p>
      <p><b>The Dutch</b> East India Company (VOC) took over much of Portugal’s network: Batavia on Java (${post('Batavia').y}) became its capital; it seized the spice islands (in the Banda Islands in 1621 it killed, enslaved or drove out most of the people to control nutmeg), took Malacca (${post('Malacca').end}) and the coast of Ceylon, and settled the Cape (${post('Cape Town').y}). <b>The English</b> East India Company traded at Surat (${post('Surat').y}), Madras (${post('Madras').y}), Bombay (${post('Bombay').y}) and Calcutta (${post('Calcutta').y}) by permission of the Mughal emperors, who were far stronger on land; <b>the French</b> founded Pondicherry (${post('Pondicherry').y}).</p>
      <p><b>Asian states set limits.</b> Some sought to limit the disruptive economic and cultural effects of European-dominated trade. Tokugawa <b>Japan</b> banned Christianity (${M.JAPAN.christianBan}), issued seclusion edicts (${M.JAPAN.edicts.join('–')}), expelled the Portuguese (${M.JAPAN.portugueseOut}) and confined the Dutch to the island of Dejima at Nagasaki (${M.JAPAN.dejima}). <b>Ming and Qing China</b> restricted maritime trade, easing the Ming sea ban in ${M.CHINA.haijinLifted}; the Qing reopened ports in ${M.CHINA.kangxiOpen} and later confined Europeans to Canton (${M.CHINA.canton}).</p>
      <p><b>African states grew.</b> Trade with Europeans strengthened some African states. The <b>Kingdom of Kongo</b>’s rulers became Catholic and traded with Portugal (though Afonso I complained to Lisbon in 1526 that slave traders were seizing his own people); <b>Asante</b>, founded about ${M.STATES[1].d0}, grew powerful by trading gold and captives for guns. Europeans stayed on the coast; Africans controlled the interior and the supply of captives.</p>
      <p><b>The Americas.</b> Spain and Portugal ruled from Mexico to Chile and in Brazil; the French built a fur-trading empire along the St. Lawrence; the Dutch founded New Netherland (lost to England, 1664) and Caribbean ports; the English settled the Atlantic coast from Jamestown (1607) and sugar islands such as Barbados and Jamaica.</p>
      <p>The figure: posts rising by year, ${red('red')} Portuguese and Spanish, ${blue('blue')} Dutch, English and French; posts that changed hands sink. Gray: Kongo, Asante, Japan and China.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: 'Trading posts, 1480–1750',
  },
  {
    kicker: '4.5', title: 'Maritime empires maintained and developed', sub: 'mercantilism, companies, silver and the slave trade',
    body: `
      <p class="lede">European rulers ran their maritime empires on <b>mercantilist</b> ideas, financed them through <b>joint-stock companies</b>, and filled them with coerced labor. The result was the first truly global economy, held together by American silver and the Atlantic slave trade.</p>
      <p><b>Mercantilism</b> held that a state’s power rested on its stock of gold and silver, so it should export more than it imported, and colonies should supply raw materials and buy the mother country’s manufactures. Thomas Mun, a director of the English East India Company, put the rule as “to sell more to strangers yearly than we consume of theirs in value” (<i>England’s Treasure by Foreign Trade</i>, published 1664). States backed it with laws such as England’s Navigation Acts (from 1651).</p>
      <table class="data">
        <tr><th>company</th><th>chartered</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p><b>Joint-stock companies</b> pooled many investors’ money and shared the risk of long voyages. The <b>VOC</b> raised about ${co('voc').capital}; its shares traded in Amsterdam; and the Dutch state let it make war and treaties, build forts and govern. Rulers used such companies to compete with each other in global trade.</p>
      <p><b>Silver.</b> Spain’s mines at Potosí (${M.SILVER_FACTS.potosi}) and Zacatecas (${M.SILVER_FACTS.zacatecas}) produced ${M.SILVER_FACTS.americasShare} of the world’s silver between 1500 and 1800 (estimates vary). It went east to Seville in the treasure fleets, and west on the <b>Manila galleons</b> (${M.ROUTES[0].years}) to buy Chinese silk and porcelain. Ming China’s demand was enormous, since the Single Whip reform (about ${M.SILVER_FACTS.singleWhip}) required taxes to be paid in silver; much of the world’s silver ended there. In Spain the flood of silver fed inflation.</p>
      <p><b>The Atlantic system</b> moved goods, wealth and free and unfree laborers, and mixed African, American and European peoples and cultures. Its core was the <b>plantation</b>: sugar, then tobacco, rice and cotton. European goods went to West Africa for captives; the <b>Middle Passage</b> carried the captives to the Americas; sugar, rum and tobacco went to Europe. Ships of Portugal and Brazil carried the most: ${n(M.FLAGS[0][1])} of the ${n(M.EMBARKED_ALL)} people embarked, 1501–1875 (SlaveVoyages estimates).</p>
      <table class="data">
        <tr><th>labor system</th><th>where</th><th>who</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>The demand for labor grew with the plantation and mine economies. The Spanish adapted the Inca <b>mit’a</b>; as Native populations fell, colonists turned to <b>chattel slavery</b> of Africans, a permanent, inherited status unlike most earlier forms of slavery in Africa and elsewhere. The mixing produced new cultures: creole languages, Christianity blended with African and Native beliefs, the cult of the Virgin of Guadalupe.</p>
      <p>The figure: ${red('red')} the silver routes (the galleon and the treasure fleet, with ingots going on to China), ${blue('blue')} the slave trade’s routes, gray a VOC ship on the Cape route.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: 'The routes of a global economy',
  },
  {
    kicker: '4.6', title: 'Internal and external challenges to state power from 1450 to 1750', sub: 'revolts, resistance and rivalries',
    body: `
      <p class="lede">As states expanded and centralized, they met resistance from inside, from local elites, peasants, Cossacks, Native peoples and the enslaved, and fought rivals outside, often over religion, land and trade.</p>
      <table class="data">
        <tr><th>challenge</th><th>years</th><th>against</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Elites and peasants.</b> In France, nobles and the Paris Parlement rose against the crown’s taxes and centralization in the <b>Fronde</b> (1648–1653); the young Louis XIV never forgot it and tamed the nobles at Versailles. In Russia the Cossack <b>Stenka Razin</b> led Cossacks and peasants up the Volga (1670–1671); in Ukraine <b>Bohdan Khmelnytsky</b>’s Cossacks broke from Poland–Lithuania (1648). In China, the rebel <b>Li Zicheng</b> took Beijing in 1644, and the Manchus who followed him in founded the Qing. In India, the <b>Marathas</b> under Shivaji carved out a state and fought the Mughals for decades.</p>
      <p><b>Against colonial rule.</b> <b>Queen Nzinga</b> of Ndongo and Matamba resisted the Portuguese in Angola for some forty years, by war and by alliance (with the Dutch, 1641–1648). In New England, <b>Metacom’s War</b> (1675–1676) was the most destructive war of the colonial period there. In New Mexico, the <b>Pueblo Revolt</b> (1680), led by Popé, drove the Spanish out for twelve years. Enslaved people escaped to form <b>maroon</b> communities: <b>Palmares</b> in Brazil held out for most of the 1600s, and Jamaica’s Maroons won a treaty in 1739.</p>
      <p><b>Rivalries between states.</b> Sunni Ottomans and Shi’a Safavids fought for over a century, from <b>Chaldiran</b> (1514) to the Treaty of Zuhab (1639); the Mughals and Safavids fought over Kandahar. Japan’s <b>Toyotomi Hideyoshi</b> invaded Korea (1592–1598) and was driven out by Korea and Ming China. In Europe, the <b>Thirty Years’ War</b> (1618–1648) and the Anglo-Dutch Wars were fought over religion, power and trade; the Dutch fought the Portuguese for their posts round the world.</p>
      <p>The figure: the years ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} revolts and resistance above the line, ${blue('blue')} wars between states below, each drawn as the year reaches it.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: 'Challenges to state power',
  },
  {
    kicker: '4.7', title: 'Changing social hierarchies from 1450 to 1750', sub: 'ruling minorities, useful subjects, new hierarchies',
    body: `
      <p class="lede">Many states ruled peoples of other faiths and ethnicities. They used these groups’ economic contributions while limiting their ability to challenge the state’s authority, and new hierarchies grew up in the colonies and in Africa.</p>
      <table class="data">
        <tr><th>state</th><th>rulers</th><th>used, but held down</th><th>the many</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>Qing China.</b> The Manchus were a small minority, ${M.MANCHU.share} of the population (estimates vary). They kept the Confucian exams and Han Chinese officials, but paired Manchus with Han at the top of government, kept the banner armies Manchu, and ordered Han men to wear the Manchu queue on pain of death.</p>
      <p><b>The Ottoman Empire.</b> Christian and Jewish subjects were organized in religious communities (later called <b>millets</b>) that ran their own law and worship and paid the <i>jizya</i> tax; Jews expelled from Spain in 1492 were welcomed, and Greek, Armenian and Jewish merchants and bankers prospered. Through the <b>devshirme</b> the state took Christian boys, converted them and trained them as janissaries and officials loyal only to the sultan.</p>
      <p><b>The Mughals.</b> Akbar abolished the <i>jizya</i> on non-Muslims (1564) and brought Hindu Rajput nobles into his service; Aurangzeb reimposed it (1679), stirring resistance.</p>
      <p><b>Russia and Europe.</b> Russia bound its peasants to the land as <b>serfs</b> (the law code of 1649) and its nobles to state service. In Western Europe the <b>gentry</b> and urban merchants grew richer and more powerful as trade grew.</p>
      <p><b>The colonies.</b> Spanish America ranked people by birth and ancestry (the <b>casta</b> system): <b>peninsulares</b> born in Spain held the highest offices; <b>criollos</b>, Spaniards born in the Americas, were often rich but mostly kept below them; then people of mixed descent (mestizos, mulattos), Native peoples and the enslaved.</p>
      <p><b>Africa.</b> The slave trade took more men than women (roughly two of every three captives were male; estimates vary), leaving parts of West and Central Africa with more women than men, which changed families and work; and it enriched the states and merchants who sold captives.</p>
      <p>The figure: each state as a stepped pyramid, ${red('red')} the rulers, ${blue('blue')} the group used but held down, paper the many. One of the middle rank keeps reaching for the top.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: 'Three hierarchies',
  },
  {
    kicker: '4.8', title: 'Continuity and change from 1450 to 1750', sub: 'what the oceans changed, and what they did not',
    body: `
      <p class="lede">Continuity and change over time means saying what stayed the same, what changed, and why. Between 1450 and 1750 the oceans joined the world in a way it had never been joined, while on land much went on as before.</p>
      <table class="data">
        <tr><th></th><th>change</th><th>continuity</th></tr>
        <tr><td>trade</td><td>a global network across the oceans, joined by American silver; joint-stock companies</td><td>the Indian Ocean, Silk Road and trans-Saharan trades went on; Asian goods still most in demand</td></tr>
        <tr><td>empires</td><td>new maritime empires of trading posts and colonies</td><td>the great land empires stayed the strongest states on land</td></tr>
        <tr><td>labor</td><td>the Atlantic slave trade grew to millions; race-based chattel slavery</td><td>coerced labor (serfdom, tribute labor, slavery) was old</td></tr>
        <tr><td>people and food</td><td>the Columbian Exchange: Native population collapse; new crops fed Afro-Eurasia</td><td>most people everywhere still farmed</td></tr>
        <tr><td>belief</td><td>Christianity spread to the Americas and parts of Asia and Africa</td><td>syncretism: older beliefs blended in</td></tr>
      </table>
      <table class="data">
        <tr><th>years</th><th>enslaved Africans embarked</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(SlaveVoyages estimates.) The quarter century 1726–1750 saw about ${RATIO} times as many people carried off as 1501–1525; in all, about ${n(M.EMBARKED_ALL)} were embarked by 1875.</p>
      <p><b>Why the change?</b> New technology and state rivalry sent Europeans across the oceans; the Columbian Exchange emptied the Americas of people and filled them with cash crops; mercantilism and joint-stock finance organized the trade. <b>Why the continuity?</b> In Asia and Africa, Europeans met states strong enough to keep them at the coast, and most of the world’s people lived by farming, under rulers whose power rested on land.</p>
      <p>The figure: ${red('red')} the slave trade by quarter century; below the line the lives of states, gray the land-based empires (continuity), ${blue('blue')} the maritime empire and companies (change).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: 'What changed, what lasted',
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ['posts held', `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: 'Portugal’s posts from Elmina to Macau and its colony in Brazil; Spain’s American empire and the Philippines. Regions and dates are approximate.', facts: ruleFacts('red') },
  north: { text: 'The Dutch, England and France: late to the Americas and Asia, they built colonies and company posts from 1600 on, often by taking Portugal’s.', facts: ruleFacts('blue') },
  land: { text: 'The land-based empires: the Ottomans, Safavid Persia, the Mughals, Ming and Qing China, Tokugawa Japan, and Russia, which crossed Siberia to the Pacific by 1647.', facts: ruleFacts('dark') },
  hubs: { text: 'Hubs of the new world economy: forts, factories and capitals, each rising in the year it was founded or taken.', facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, for ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: 'American crops carried to Europe, Africa and Asia: staples that grew where wheat and rice did badly, and fed growing populations.', facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', 'potatoes, maize, cassava, sweet potatoes']]; } },
  toamericas: { text: 'Old World diseases, livestock and crops carried to the Americas, and African crops and know-how carried by the enslaved.', facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', 'smallpox, measles']]; } },
  galleon: { text: 'The Manila galleon: once or twice a year from Acapulco to Manila with silver, back with silk and porcelain bought from Chinese merchants.', facts: routeFact('galleon') },
  fleet: { text: 'Spain’s treasure fleets: silver from Veracruz (and, by Panama, from Peru) to Seville, home by Havana and the Gulf Stream.', facts: routeFact('fleet') },
  triangle: { text: 'The Atlantic “triangle”: goods to West Africa, enslaved Africans across the Middle Passage, plantation goods to Europe.', facts: routeFact('triangle') },
  southatl: { text: 'The South Atlantic run: Brazil’s merchants traded directly with Angola, one of the largest flows of the slave trade.', facts: routeFact('southatl') },
  voc: { text: 'A VOC ship: Amsterdam to Batavia by the Cape, with silver out and spices and textiles home.', facts: routeFact('voc') },
  silver: { text: 'Silver from Potosí and Mexico: east to Seville, west to Manila, and on to China, whose taxes were paid in silver.', facts: () => [['Potosí', `${M.SILVER_FACTS.potosi}`], ['Single Whip', `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `The caravel: ${M.SHIPS[0].text}. The Portuguese explored Africa’s coast in it.`, facts: () => [['sails', 'lateen (triangular)'], ['used', M.SHIPS[0].when]] },
  carrack: { text: `The carrack: ${M.SHIPS[1].text}. Da Gama’s ships and the Portuguese India fleets were carracks.`, facts: () => [['sails', 'square, with a lateen aft'], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `The fluyt: ${M.SHIPS[2].text}. It carried the Dutch trade of the 1600s.`, facts: () => [['built', M.SHIPS[2].when], ['crew', 'small for its cargo']] },
  astrolabe: { text: 'The mariner’s astrolabe: hang it, turn the alidade to the noon sun, read its height. At an equinox, latitude = 90° − that height.', facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ['noon sun', `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: 'The magnetic compass, a Chinese invention: a magnetized needle that points north, in any weather.', facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: 'The caravel’s latitude, Lisbon to the Cape of Good Hope and back.', facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: 'Portuguese and Spanish posts: forts at the chokepoints of Asian trade, and Manila for the galleons. Those taken by others sink.', facts: postFact(['pt', 'es']) },
  nlposts: { text: 'The companies’ posts: the Dutch from 1605, the English from 1613, the French from 1674.', facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: 'The Portuguese Carreira da Índia (Lisbon to Goa) and a VOC ship to Batavia, both round the Cape.', facts: () => [['Lisbon–Goa', 'about six months each way'], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ['Dutch at Dejima', `${M.JAPAN.dejima}`]] : st.key === 'china' ? [['sea ban eased', `${M.CHINA.haijinLifted}`], ['Qing ports open', `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : 'before 1450']] }])),
  revolts: { text: 'Revolts and resistance inside states and against colonial rule, 1450–1750.', facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: 'Wars between states: the Ottoman–Safavid rivalry, the Imjin War, Europe’s wars of religion and trade.', facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', 'used, held down', 'the many'][i], t.short]) }])),
  embarked: { text: 'Enslaved Africans embarked for the Americas, by quarter century (SlaveVoyages estimates).', facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: 'The land-based empires: most were founded before or early in the period and outlasted it.', facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: 'The maritime empire and companies: new in the period.', facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
