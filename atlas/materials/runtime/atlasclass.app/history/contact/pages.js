// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const S = M.SOC, L = M.LABOR, H = M.HEMI, n = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const mex = y => M.MEXPOP.find(r => r[0] === y)[1];

export const PAGES = [
  {
    kicker: 'Period 1', title: 'Contact and conquest', sub: `${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">In ${M.PERIOD.from} the Americas were home to tens of millions of people, in societies as varied as any on earth. By ${M.PERIOD.to}, when the English founded Jamestown, Spain ruled an empire from Mexico to Chile, Portugal held the coast of Brazil, and the Native population had collapsed.</p>
      <p>The period has two big ideas. First, Native peoples had spread across North America over thousands of years and built <b>distinct and increasingly complex societies</b> by adapting to, and changing, their environments. Second, <b>European overseas expansion</b> after 1492 brought Europeans, Native Americans and Africans into contact, set off the <b>Columbian Exchange</b> of plants, animals and diseases, and produced new social and economic systems built on coerced labor.</p>
      <p><b>Europe in 1491</b> was turning outward. The Renaissance had revived learning and trade; the printing press spread maps and travel accounts. New monarchies were gathering power: Ferdinand of Aragon and Isabella of Castile had joined their kingdoms by marriage in 1469 and finished the <b>Reconquista</b>, the Christian reconquest of Iberia, when Granada fell in ${ev('Columbus')}. The Ottoman Turks, who had taken Constantinople in 1453, and Venetian merchants controlled the routes that brought Asian spices and silks west, so Atlantic kingdoms looked for a way round them by sea.</p>
      <p><b>West and Central Africa</b> had kingdoms and empires of their own: Songhai on the Niger, with Timbuktu a center of Islamic learning; Benin; and Kongo, whose king was baptized a Christian in 1491. Gold, salt and captives moved north across the Sahara. Portugal had been trading on the African coast for half a century.</p>
      <p>The figure is the Atlantic world as the period runs, year by year: <span style="color:var(--red)">red</span> where Spain ruled, <span style="color:var(--blue)">blue</span> Portugal, gray the rivals still at home, and the fleets that joined them. The dark line is the treaty line of ${M.TORDESILLAS.y}; pins rise at the towns, forts and capitals as they were founded or taken.</p>
      <table class="data">
        <tr><th>topic</th><th></th></tr>
        <tr><td>1.2</td><td>Native American societies before contact</td></tr>
        <tr><td>1.3</td><td>European exploration in the Americas</td></tr>
        <tr><td>1.4</td><td>The Columbian Exchange, Spanish exploration and conquest</td></tr>
        <tr><td>1.5</td><td>Labor, slavery and caste in the Spanish colonial system</td></tr>
        <tr><td>1.6</td><td>Cultural interactions between Europeans, Native Americans and Africans</td></tr>
        <tr><td>1.7</td><td>Comparison in Period 1</td></tr>
      </table>
      <p>Period 1 is about 4–6% of the AP exam.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'spain', look: { voy: 0 }, scene: 'atl',
    fig: 'The Atlantic world, 1491–1607',
  },
  {
    kicker: '1.2', title: 'Native American societies before contact', sub: 'adapting to many environments',
    body: `
      <p class="lede">The first Americans came from Asia, across the land bridge of Beringia or along the Pacific coast, at least 15,000 years ago and perhaps more than 20,000. Over the millennia that followed their descendants spread across two continents and adapted to every environment in them.</p>
      <p><b>Maize</b> was the great change. Farmers in southwestern Mexico domesticated it from a wild grass, teosinte, about 9,000 years ago. It spread north, reaching the Southwest by about ${-M.MAIZE[2].d0} BCE and the Eastern Woodlands by about ${-M.MAIZE[3].d0} BCE, though it became the staple there only after about ${M.MAIZE_STAPLE} CE. Where maize grew it supported <b>economic development, settlement, advanced irrigation and social diversification</b>: towns, priests and chiefs, trade, and a surplus to feed them.</p>
      <p>In Mesoamerica and the Andes it fed empires. The <b>Mexica (Aztecs)</b> ruled central Mexico from <b>Tenochtitlan</b>, a lake city of perhaps ${S.aztec.pop} people (estimates vary), and drew <b>tribute</b> from conquered peoples. The <b>Inca</b> governed the Andes from Cuzco through a network of roads, storehouses and labor service.</p>
      <table class="data">
        <tr><th>region</th><th>how people lived</th><th>for example</th></tr>
        <tr><td>Southwest</td><td>maize with irrigation; towns of adobe and stone</td><td>Hohokam canals; Ancestral Puebloans at Chaco Canyon (${S.pueblo.from}–${S.pueblo.to}); the Pueblo peoples</td></tr>
        <tr><td>Great Basin, Great Plains</td><td>dry lands and grasslands: largely mobile hunting and gathering</td><td>Shoshone; Plains peoples hunting bison on foot</td></tr>
        <tr><td>Northeast, Mississippi valley, Atlantic coast</td><td>mixed farming and hunting; permanent villages</td><td>Mississippian Cahokia; Haudenosaunee (Iroquois); coastal Algonquian peoples</td></tr>
        <tr><td>Northwest, California</td><td>hunting, fishing and gathering; settled towns where the ocean and rivers were rich</td><td>Chinook; Chumash</td></tr>
      </table>
      <p><b>Cahokia</b>, near present-day St. Louis, was the largest city north of Mexico: ${S.cahokia.pop} people at its height (UNESCO’s estimate), ${S.cahokia.peak} CE, round earthen platform mounds; Monks Mound rises about ${S.cahokia.mound} meters. In the Northeast the <b>Haudenosaunee</b>, the Five Nations (${S.iroquois.nations.join(', ')}), lived in bark <b>longhouses</b> and grew the “three sisters,” maize, beans and squash. Women farmed and owned the fields; descent ran through the mother (<b>matrilineal</b>); clan mothers chose the men who sat as <b>sachems</b> on the council. Oral tradition credits the <b>Peacemaker</b> and <b>Hiawatha</b> with the confederacy’s Great Law of Peace; its founding date is disputed, ${S.iroquois.founded}.</p>
      <p>On the Northwest coast, salmon and cedar supported large villages of plank houses, ranked societies and the <b>potlatch</b>, a feast at which leaders won status by giving goods away. Across the continent, most peoples were <b>animists</b>, seeing spiritual power in the natural world, and long-distance trade carried copper, shells, obsidian and ideas between regions.</p>
      <p>The figure runs from ${M.yearText(M.NA.y0)} to ${M.NA.y1}: maize farming (<span style="color:var(--red)">red</span>) spreads north, hunting and gathering peoples (<span style="color:var(--blue)">blue</span>) hold the rest.</p>`,
    cam: { target: [ST.na + 0.3, 0, 0.6], az: 0, el: 56, dist: 64 }, lit: 'maize', look: {}, scene: 'na',
    fig: 'North America before contact',
  },
  {
    kicker: '1.3', title: 'European exploration in the Americas', sub: 'God, gold and glory',
    body: `
      <p class="lede">European states explored and conquered in the Americas for three reasons: the search for <b>new sources of wealth</b>, <b>economic and military competition</b> with one another, and the wish to <b>spread Christianity</b>.</p>
      <p><b>Portugal</b> led. Prince Henry “the Navigator” (1394–1460) sponsored voyages down the African coast in search of gold, slaves and a sea route to Asia. Portuguese captains settled the Atlantic islands, built the fort of <b>Elmina</b> on the Gold Coast (${L.elmina}), and inched south until <b>Bartolomeu Dias</b> rounded the Cape of Good Hope (${M.VOY[0].y}). <b>Vasco da Gama</b> sailed round Africa to India (${ev('da Gama in India')}), opening a sea route to the spice trade. <b>Pedro Álvares Cabral</b>, bound for India, landed in <b>Brazil</b> (${ev('Cabral, Brazil')}).</p>
      <p><b>Spain</b> followed. With Granada taken, Ferdinand and Isabella backed <b>Christopher Columbus</b>, a Genoese navigator, who proposed to reach Asia by sailing west. He reached the Bahamas on 12 October ${ev('Columbus')}, then Cuba and Hispaniola, and believed to the end of four voyages that he had found islands off Asia; hence “Indies” and “Indians.” In ${ev('Tordesillas')} the <b>Treaty of Tordesillas</b> divided the non-Christian world along a line ${M.TORDESILLAS.leagues} leagues west of the Cape Verde Islands: lands to the west for Spain, to the east for Portugal. That is why Brazil speaks Portuguese.</p>
      <p>The Florentine <b>Amerigo Vespucci</b> argued that these lands were a “New World,” and the German cartographer <b>Martin Waldseemüller</b> named it “America” after him on his map of ${ev('“America”')}. Balboa crossed Panama to the Pacific in 1513; Magellan’s fleet sailed round the world, 1519–1522. England sent <b>John Cabot</b> (${ev('Cabot')}) and France <b>Jacques Cartier</b> (${ev('Cartier')}) to look for a northwest passage to Asia; neither found one, and neither country planted a lasting colony before the 1600s.</p>
      <p><b>What made it possible</b>: the <b>caravel</b>, a small, fast ship whose lateen (triangular) sails could tack into the wind; the magnetic compass, the astrolabe and quadrant for finding latitude; better maps; the knowledge of Atlantic winds and currents won in the island voyages; gunpowder weapons; and the printing press, which spread news of every voyage.</p>
      <table class="data">
        <tr><th>voyage</th><th>for</th><th>result</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 76 }, lit: 'columbus', look: { voy: 1 }, scene: 'voy',
    fig: 'The voyages',
  },
  {
    kicker: '1.4', title: 'The Columbian Exchange, Spanish exploration and conquest', sub: 'plants, animals, germs and empire',
    body: `
      <p class="lede">After 1492 plants, animals, people and diseases crossed the Atlantic in both directions: the <b>Columbian Exchange</b>. It changed diets, landscapes and populations on both sides of the ocean.</p>
      <table class="data">
        <tr><th>to the Americas</th><th>to Europe, Africa and Asia</th></tr>
        <tr><td>horses, cattle, pigs, sheep, chickens</td><td>maize, potatoes, sweet potatoes, cassava</td></tr>
        <tr><td>wheat, rice, sugarcane, bananas</td><td>tomatoes, beans, squash, peppers, cacao</td></tr>
        <tr><td>smallpox, measles, influenza; malaria and yellow fever from Africa</td><td>tobacco; silver and gold</td></tr>
      </table>
      <p><b>In Europe</b>, American crops, above all maize and potatoes, fed more people and helped populations grow; cassava and maize did the same in Africa. American gold and silver flooded into Spain and on across Europe and to Asia, driving up prices and helping Europe move from <b>feudalism toward capitalism</b>. Improvements in ships and a more organized trade, including <b>joint-stock companies</b> that pooled investors’ money, changed economies on both sides of the Atlantic.</p>
      <p><b>In the Americas</b>, Spanish livestock and crops remade the land and the lives of the people on it: cattle and pigs ran over Native fields, and horses, spreading north over the next two centuries, would transform life on the Great Plains. Worst were the <b>epidemics</b>. Native Americans had no immunity to Old World diseases. Smallpox reached Hispaniola in ${M.SMALLPOX.hispaniola} and Tenochtitlan in ${M.SMALLPOX.mexico}, killing far ahead of the Spanish themselves.</p>
      <p><b>How many died</b> is disputed, because no one counted. Estimates for the whole hemisphere in 1492 range from ${H.low} million to over ${Math.floor(H.high)} million; a 2019 synthesis of 119 regional estimates gives about ${H.pop1492} million (middle half of the range ${H.iqr[0]}–${H.iqr[1]} million) and some ${H.dead} million deaths, about ${pct(H.share)}, by 1600. For central Mexico, Borah and Cook’s figures fall from ${mex(1518)} million in 1518 to ${mex(1605)} million in 1605 (the graph); other historians start as low as ${M.MEX_RANGE[1519][0]} million, but every estimate shows a catastrophe.</p>
      <p><b>Conquest.</b> <b>Hernán Cortés</b> landed in Mexico in ${ev('Cortés lands')} with a few hundred Spaniards, won tens of thousands of Native allies, above all the <b>Tlaxcalans</b>, enemies of the Mexica, and used the interpreter <b>Malintzin</b> (La Malinche). Moctezuma II received him; the Spanish were driven out in 1520, came back, besieged the city and cut its food and water, and <b>Tenochtitlan</b> fell in ${ev('Tenochtitlan falls')}, weakened by smallpox. <b>Francisco Pizarro</b>, with fewer than 200 men, seized the Inca ruler Atahualpa at Cajamarca in ${ev('Cajamarca')}, in an empire already split by civil war and by disease. Steel, guns and horses mattered, but <b>allies, epidemics and Native divisions</b> mattered more.</p>
      <p>Spanish expeditions then pushed north in search of gold: Ponce de León to Florida (1513), Hernando de Soto across the Southeast (${ev('de Soto')}–1542), Francisco Vázquez de Coronado through the Southwest and onto the Plains (${ev('Coronado')}–1542) looking for the “Seven Cities of Cíbola,” and Juan de Oñate into New Mexico (${ev('Oñate')}).</p>`,
    cam: { target: [ST.ex, 2.3, 0], az: 0, el: 12, dist: 27 }, lit: 'toamericas', look: {}, scene: 'ex',
    fig: 'The Columbian Exchange',
  },
  {
    kicker: '1.5', title: 'Labor, slavery and caste in the Spanish colonial system', sub: 'encomienda, the slave trade and the castas',
    body: `
      <p class="lede">Spain’s American empire ran on forced labor: first Native Americans’, then, more and more, enslaved Africans’. A ranking by birth and ancestry, the casta system, sorted everyone in it.</p>
      <p><b>The encomienda.</b> The Crown granted conquerors and settlers (<b>encomenderos</b>) the right to demand <b>tribute and labor</b> from the Native people of a district, in return for protecting them and teaching them Christianity (formalized in ${L.encomienda}). In practice it meant overwork in mines and fields, and abuse. The <b>Laws of Burgos</b> (${L.burgos}) tried to regulate it; the <b>New Laws</b> (${L.newLaws}) forbade enslaving Native people and limited encomiendas, over settlers’ fierce resistance. Labor drafts followed: the <b>repartimiento</b> and, in Peru, the <b>mita</b>, adapted from the Inca labor tax, which from ${L.mita} sent Native men in rotation to the silver mines of <b>Potosí</b> (found ${L.potosi}).</p>
      <p><b>Enslaved Africans.</b> As Native populations collapsed, Spanish and Portuguese colonists turned to Africa. Portuguese traders had dealt on the West African coast since the 1440s, and their sugar plantations on Madeira and São Tomé were the model. They partnered with African rulers and merchants who held and sold captives, often prisoners of war; slavery in West Africa existed, but it was usually not a permanent, inherited status as it became in the Americas. Enslaved Africans arrived in Hispaniola from about ${L.firstAfricans}; from ${L.asiento} the Crown licensed shipments straight from Africa (the <b>asiento</b>). Brazil’s sugar plantations, worked by enslaved Africans, made it the world’s leading sugar producer by the end of the century. This was <b>chattel slavery</b>: people owned as property, their children born enslaved.</p>
      <table class="data">
        <tr><th>years</th><th>enslaved Africans embarked</th></tr>
        ${M.EMBARKED.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1600</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(SlaveVoyages estimates. It was only the beginning: about 12.5 million people were embarked in all, 1501–1866.)</p>
      <p><b>The casta system.</b> The Spanish defined, carefully, the status of everyone in a population of Europeans, Africans and Native Americans that mixed from the start, not least because most early Spanish migrants were men. At the top were <b>peninsulares</b>, born in Spain; then <b>criollos</b>, of Spanish descent born in the Americas; then people of mixed ancestry, <b>mestizos</b> (Spanish and Native), <b>mulattos</b> (Spanish and African) and <b>zambos</b> (African and Native); then <b>indios</b>, who paid tribute; and at the bottom enslaved Africans. Rank set taxes, jobs, dress and legal rights. The order varied by place and time, and people did move between categories, but the principle, status by ancestry, would last.</p>`,
    cam: { target: [ST.labor + 0.9, 2.6, 0], az: 0, el: 12, dist: 37 }, lit: 'casta', look: {}, scene: 'labor',
    fig: 'Labor and caste',
  },
  {
    kicker: '1.6', title: 'Cultural interactions', sub: 'Europeans, Native Americans and Africans',
    body: `
      <p class="lede">Europeans and Native Americans saw the world differently: about religion, gender roles, family, land use and power. Each side tried to make sense of the other, often wrongly, and each took from the other what it found useful.</p>
      <table class="data">
        <tr><th></th><th>Europeans</th><th>Native Americans (many eastern peoples)</th></tr>
        ${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.eu}</td><td>${r.na}</td></tr>`).join('')}
      </table>
      <p><b>Misunderstanding</b> shaped the first years. To many Native peoples an exchange of goods sealed a relationship and its obligations; Europeans saw a purchase. A grant of the right to use land was read by Europeans as a sale of it forever. Europeans who saw women working fields judged Native men idle; Native observers found European hierarchy and hoarding strange.</p>
      <p><b>Adoption</b> ran both ways. Native peoples took up metal tools and kettles, cloth, guns and, in time, horses; some accepted Christianity, often blending it with their own beliefs. Europeans adopted maize, tobacco, canoes, snowshoes and Native trails, and depended on Native guides, interpreters and food.</p>
      <p><b>Native resistance and diplomacy.</b> As Europeans took more land and labor, Native peoples defended their <b>sovereignty</b>, prosperity, religion and ways of life by <b>negotiation and alliance</b> (the Tlaxcalans chose to ally with Cortés against the Mexica) and by <b>war</b>: the Taíno leader Enriquillo held out in the mountains of Hispaniola from 1519 until a treaty in 1533; Acoma Pueblo fought Oñate’s colonists in 1599 and was destroyed for it.</p>
      <p><b>The European debate.</b> Contact raised the question of how non-Europeans should be treated. The Spanish read conquered peoples the <b>Requerimiento</b> (1513), a demand in Spanish that they submit to the Crown and the Church or face war. The Dominican friar <b>Bartolomé de Las Casas</b>, once an encomendero himself, argued that Native Americans were rational, free people to be converted by peaceful means, and documented atrocities in <i>A Short Account of the Destruction of the Indies</i> (written ${M.DEBATE.written}, printed ${M.DEBATE.shortAccount}). <b>Juan Ginés de Sepúlveda</b> answered, citing Aristotle, that they were “natural slaves” whom Spain could rightly conquer. They argued it at <b>Valladolid</b>, ${M.DEBATE.y0}–${M.DEBATE.y1}; no verdict was given. Religious, cultural and, increasingly, <b>racial</b> justifications were offered for subjugating Native Americans and especially Africans.</p>
      <p><b>Africans</b> resisted slavery openly, by revolt and by escape (communities of runaways, <b>maroons</b>, formed on Hispaniola and in Panama), and quietly, by slowing work and by keeping their families, languages, music and religions alive.</p>`,
    cam: { target: [ST.views - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'native', look: {}, scene: 'views',
    fig: 'Two ways of seeing',
  },
  {
    kicker: '1.7', title: 'Comparison in Period 1', sub: 'how contact looked from each side',
    body: `
      <p class="lede">Comparing means naming similarities and differences and explaining why. In Period 1 the comparisons to know are among the European powers, and between European and Native American views of each other, as they changed.</p>
      <table class="data">
        <tr><th></th><th>Spain</th><th>Portugal</th><th>France</th><th>England</th></tr>
        <tr><td>aims</td><td>gold and silver, conversion, empire</td><td>Asian trade, African gold and slaves, sugar</td><td>a passage to Asia, then fish and furs</td><td>a passage to Asia, then land and trade</td></tr>
        <tr><td>by ${M.PERIOD.to}</td><td>empire from Mexico to Chile; St. Augustine (${ev('St. Augustine')}); New Mexico (${ev('Oñate')})</td><td>Brazil’s coast; forts in Africa and Asia</td><td>Cartier’s voyages (${ev('Cartier')}–1542); no lasting colony until Quebec, 1608</td><td>Roanoke failed (${ev('Roanoke')}, 1587); Jamestown (${ev('Jamestown')})</td></tr>
        <tr><td>labor</td><td>encomienda, then drafts and enslaved Africans</td><td>enslaved Africans on sugar plantations</td><td>Native trading partners</td><td>settlers (later servants and enslaved Africans)</td></tr>
        <tr><td>with Native peoples</td><td>conquest, conversion, mixing (the castas)</td><td>enslavement, then African labor</td><td>trade and alliance</td><td>trade, then war over land</td></tr>
      </table>
      <p><b>Similarities.</b> All were moved by wealth, rivalry and religion; all depended on Native knowledge and allies; all brought disease. <b>Differences</b> came from what each found and what each wanted. Spain met dense, tribute-paying empires and silver, so it conquered and ruled Native peoples as laborers. France, seeking furs, needed Native hunters and allies more than land. England, arriving late after Spain’s defeat at sea in ${ev('Armada')} and with people to send, would want land.</p>
      <p><b>Change over time.</b> European views moved from wonder and the hope of easy riches, through conquest, to the Valladolid debate and the casta order. Native views moved too: from curiosity and the hope of trade or alliance against old enemies to recognition of a threat, met by diplomacy, adaptation and resistance. By ${M.PERIOD.to} the Atlantic had become one world, joined by trade, conquest and the slave trade.</p>
      <p>The figure is the period on one strip: each event appears as the year reaches it, Spain’s rising above the strip and everyone else’s hanging below, colored by who acted (<span style="color:var(--red)">red</span> Spain, <span style="color:var(--blue)">blue</span> Portugal, gray England and France, black Europe at large); the bars on the strip are the conquests of the Mexica and Inca, the encomienda’s years, and the Reformation.</p>`,
    cam: { target: [ST.time - 1.0, 0.6, 0], az: 0, el: 12, dist: 63 }, lit: 'timeline', look: {}, scene: 'time',
    fig: 'The period on one strip',
  },
];

const ruleFacts = (pow, s) => { const y = M.coverYear(s.c), r = M.RULE.filter(x => x.pow === pow && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];

export const PLATES = {
  spain: { text: 'Spain’s rule in the Americas, spreading from the Caribbean to Mexico (1519–1521), Peru (1532–1533) and beyond. The regions and their dates are approximate: a schematic of control, not a survey.', facts: s => ruleFacts('es', s) },
  portugal: { text: 'Portugal: Atlantic and African forts from Ceuta (1415) and Elmina (1482), and the coast of Brazil east of the Tordesillas line.', facts: s => ruleFacts('pt', s) },
  rivals: { text: 'England, France and the Netherlands: rivals who explored but founded no lasting American colony in this period, until Jamestown in 1607.', facts: () => [['England', `Cabot ${ev('Cabot')}, Roanoke ${ev('Roanoke')}, Jamestown ${ev('Jamestown')}`], ['France', `Cartier ${ev('Cartier')}`]] },
  tordesillas: { text: `The Treaty of Tordesillas (${M.TORDESILLAS.y}): Spain and Portugal split the non-Christian world along a meridian ${M.TORDESILLAS.leagues} leagues west of the Cape Verde Islands, about 46½° W.`, facts: () => [['west', 'Spain'], ['east', 'Portugal (so Brazil)']] },
  fleet: { text: 'Spain’s fleets sailed from Seville to Veracruz and home by Havana and the Gulf Stream, carrying silver; Portuguese ships ran from Lisbon to Africa and Brazil.', facts: () => [['Spain', 'Seville – Veracruz – Havana'], ['Portugal', 'Lisbon – Elmina – Brazil']] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, sailing for ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  maize: { text: 'Where maize was farmed: domesticated in southwestern Mexico about 9,000 years ago, it spread north over thousands of years. Regions and dates are approximate.', facts: s => [['year', M.yearText(M.naYear(s.c))], ['farmed in', M.maizeNow(M.naYear(s.c)).join(', ') || '—']] },
  foragers: { text: 'Peoples who lived by hunting, fishing and gathering: mobile in the Great Basin and on the Plains, settled where the ocean and rivers were rich, as on the Northwest coast.', facts: () => [['Great Basin', 'mobile foragers'], ['Plains', 'bison hunters'], ['Northwest', 'settled fishers']] },
  aztec: { text: 'Tenochtitlan, the Mexica capital on an island in Lake Texcoco, with the Templo Mayor at its heart. The Mexica ruled an empire of tribute-paying city-states.', facts: () => [['founded', `${S.aztec.founded}`], ['people', S.aztec.pop], ['fell', `${ev('Tenochtitlan falls')}`]] },
  pueblo: { text: 'Chaco Canyon: Ancestral Puebloan great houses of stone, many stories, with round kivas for ceremony, linked by roads. Drought helped end it.', facts: () => [['flourished', `${S.pueblo.from}–${S.pueblo.to} CE`], ['largest', S.pueblo.rooms]] },
  cahokia: { text: 'Cahokia, the largest Mississippian city: platform mounds of earth round plazas, Monks Mound the greatest, with a building on top.', facts: () => [['height', `${S.cahokia.peak} CE`], ['people', S.cahokia.pop], ['Monks Mound', `about ${S.cahokia.mound} m high`]] },
  iroquois: { text: 'Haudenosaunee villages: bark longhouses, each the home of related families of one clan, inside a palisade, among fields of maize, beans and squash.', facts: () => [['nations', S.iroquois.nations.join(', ')], ['descent', 'through the mother'], ['founded', S.iroquois.founded]] },
  plains: { text: 'The Great Plains: before horses, people hunted bison on foot and moved with dogs; some lived in farming villages along the rivers. Horses came with the Spanish.', facts: () => [['life', 'largely mobile'], ['horses', 'after contact']] },
  chinook: { text: 'The Chinook, on the lower Columbia River: plank houses of cedar, dugout canoes, salmon, and wide trade. Ranked societies, with the potlatch.', facts: () => [['food', 'salmon, game, plants'], ['homes', 'permanent villages']] },
  places: { text: 'Towns, forts and capitals, each rising in the year it was founded or taken: Spain’s red, Portugal’s blue, England’s gray. Roanoke sinks again: its colonists were gone when John White returned in 1590.', facts: s => { const p = M.placeNow(M.coverYear(s.c)); return [['year', `${Math.round(M.coverYear(s.c))}`], ['latest', p ? `${p.name}, ${p.y}` : '—']]; } },
  natrade: { text: 'Long-distance trade by river into Cahokia at its height: copper from Lake Superior, marine shell from the Gulf coast, made into ornaments for the elite.', facts: () => M.NA_TRADE.map(r => [r.name, `from about ${r.y} CE`]) },
  people: { text: 'Central Mexico’s Native people, one figure per million on Borah and Cook’s estimates: each sinks away as the population falls past it.', facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['figures left', `${Math.ceil(M.mexPop(y))}`]]; } },
  americas: { text: 'The Americas: what arrived (red) remade the land and killed most of the people.', facts: () => [] },
  oldworld: { text: 'Europe, Africa and Asia: what arrived (blue) fed growing populations.', facts: () => [] },
  toamericas: { text: 'Old World livestock, crops and germs carried to the Americas. Smallpox, measles and influenza met people with no immunity.', facts: s => { const f = M.exInFlight(s.c); return [['crossing now', f ? f.name : '—'], ['smallpox in Mexico', `${M.SMALLPOX.mexico}`]]; } },
  toworld: { text: 'American crops carried to Europe, Africa and Asia: maize and potatoes above all fed population growth.', facts: () => [['staples', 'maize, potatoes, cassava'], ['luxuries', 'cacao, tobacco']] },
  collapse: { text: 'Central Mexico’s Native population, Borah and Cook’s estimates (the highest). Lower estimates start smaller, but all show a collapse.', facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['population', `${M.mexPop(y).toFixed(1)} million`], ['lost by 1605', pct(M.MEX_FALL)]]; } },
  range: { text: 'The spread of historians’ estimates (McCaa’s table): for 1519 from 4.5 million (Rosenblat) to 30 million (Cook and Borah’s upper bound); for 1595, 1.1 to 3.5 million.', facts: () => [['1519', `${M.MEX_RANGE[1519][0]}–${M.MEX_RANGE[1519][1]} million`], ['1595', `${M.MEX_RANGE[1595][0]}–${M.MEX_RANGE[1595][1]} million`]] },
  trade: { text: 'Enslaved Africans embarked for the Americas, by quarter century (SlaveVoyages estimates). The trade grew with Brazil’s sugar.', facts: s => [['embarked (shown)', n(M.embarkedSoFar(s.c))], ['1501–1600', n(M.EMBARKED_SUM)]] },
  casta: { text: 'The casta system, as usually ranked: peninsulares, criollos, mestizos, mulattos and zambos, indios, enslaved Africans. Rank set taxes, work and rights; it varied by place and time.', facts: () => M.CASTA.slice().reverse().map((c, i) => [`${i + 1}`, c.name]) },
  mine: { text: 'Potosí’s Cerro Rico, in the Andes: for decades the richest silver mine in the world, worked by Native men drafted under the mita.', facts: () => [['silver found', `${L.potosi}`], ['mita organized', `${L.mita}`]] },
  silver: { text: 'Silver went to Seville in the treasure fleets, and on through Europe to Asia.', facts: () => [] },
  europe: { text: 'European ways: land as private property, one God and a mission to convert, patriarchal households, monarchy.', facts: s => { const r = M.rowNow(s.c); return [[r.name, r.eu]]; } },
  native: { text: 'Native American ways, as among many eastern peoples (they varied widely): land held for use by kin, spirits in nature, women as farmers, councils.', facts: s => { const r = M.rowNow(s.c); return [[r.name, r.na]]; } },
  exchange: { text: 'Each side took up what it found useful: kettles, cloth and guns one way; maize, tobacco and canoes the other.', facts: () => M.TRADE.map(t => [t.name, t.to === 'na' ? 'to Native Americans' : 'to Europeans']) },
  timeline: { text: 'The period on one strip, 1490–1610. Pins: Spain red, Portugal blue, England and France gray, Europe at large black.', facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
