// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const mon = k => M.MON.find(m => m.key === k);
const hub = k => M.HUBS.find(h => h.key === k);
const voy = k => M.VOY.find(v => v.key === k);
const post = k => M.PT_POSTS.find(p => p.name === k);
const E = M.EMBARKED, DIED = M.EMBARKED_ALL - M.LANDED_ALL, DIED_PCT = Math.round(100 * DIED / M.EMBARKED_ALL);
const LOOK0 = { north: 0, mon: 0, ex: 0, sl: 0 };
const look = o => ({ ...LOOK0, ...o });
const EUROPE = { target: [ST.map, 0, 0.8], az: 0, el: 62, dist: 78 };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Unit 1', title: 'Renaissance and exploration', sub: `c. ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">In ${M.PERIOD.from} Europe was a crowded corner of the world, still recovering from the Black Death, its trade with Asia in the hands of middlemen. By ${M.PERIOD.to} its scholars had remade learning on ancient models, its printers had put millions of books in circulation, its kings had built stronger states, and its ships had joined the Americas, Africa and Asia to Europe in one world economy.</p>
      <p>The unit has four big ideas. <b>The Renaissance</b>: the rediscovery of Greek and Roman texts led to new methods of scholarship (humanism) and to new values in society, religion and art, first in Italy and then in the north, carried by the <b>printing press</b>. <b>The state</b>: the “new monarchies” gathered power over taxes, armies, law and religion, while Italy and the Holy Roman Empire stayed divided. <b>Exploration and empire</b>: commercial and religious motives and new technology sent Europeans overseas, where they met, traded with, conquered and enslaved other peoples. And <b>the economy and society</b>: commercial and agricultural capitalism grew, though most Europeans still lived by the seasons, the village and the manor.</p>
      <p>The figure is Europe as the period runs, year by year: ${red('red')} the new monarchies (Spain, France, England, Portugal) gathering in their lands, ${blue('blue')} the divided lands (the Holy Roman Empire’s hundreds of states and the Italian states), gray the Ottoman Empire. Pins rise at the centres of the age. Borders are approximate: a schematic of rule, not a survey.</p>
      ${rows(['topic', ''], [['1.1', 'Contextualizing Renaissance and Discovery'], ['1.2', 'Italian Renaissance'], ['1.3', 'Northern Renaissance'], ['1.4', 'Printing'], ['1.5', 'New Monarchies'],
        ['1.6', 'Technological Advances and the Age of Exploration'], ['1.7', 'Rivals on the World Stage'], ['1.8', 'Colonial Expansion and Columbian Exchange'], ['1.9', 'The Slave Trade'], ['1.10', 'The Commercial Revolution'], ['1.11', 'Causation in the Renaissance and Age of Discovery']])}
      <p>Unit 1 is about ${M.EXAM} of the AP exam.</p>`,
    cam: EUROPE, lit: 'monarchies', look: look({}), scene: 'cover',
    fig: `Europe, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '1.1', title: 'Contextualizing Renaissance and Discovery', sub: 'what Europe was before 1450',
    body: `
      <p class="lede">Context means what came before a development and what was happening around it. The Renaissance and the voyages of discovery grew out of a Europe shaken by plague, war and a divided Church, but rich in Italian trade and in the memory of Rome.</p>
      <p><b>Plague and recovery.</b> The <b>Black Death</b> (${M.POWER.find(e => e.key === 'plague').a}–${M.POWER.find(e => e.key === 'plague').b}) killed ${M.CONTEXT.plague} of Europe’s people (estimates vary). Labor became scarce, wages rose, and many lords lost their hold over peasants in the west. Population recovered to its pre-plague level only in the sixteenth century; then rising numbers pushed up food prices faster than wages.</p>
      <p><b>A Church divided.</b> During the <b>Great Schism</b> (${M.CONTEXT.schism.join('–')}) two, and then three, rival popes claimed Rome’s authority, until the Council of Constance restored one pope in 1417. The schism, and the wealth and worldliness of the Renaissance popes, weakened respect for the Church’s leadership and fed calls for reform.</p>
      <p><b>War and the state.</b> The <b>Hundred Years’ War</b> between England and France ended in 1453 with the English driven from all of France but Calais. Both crowns came out of it with larger armies and taxes, the start of the new monarchies of topic 1.5. In Iberia, the long Christian reconquest of Muslim Spain ended with the fall of Granada in 1492.</p>
      <p><b>Italy and the East.</b> The Italian city-states, Venice, Genoa, Florence and Milan, had grown rich on Mediterranean trade and banking, and their towns sat amid Roman ruins. Greek scholars had taught in Italy since the 1390s; when the <b>Ottomans took Constantinople</b> in ${M.CONTEXT.constantinople}, more came west with Greek manuscripts. Meanwhile the Ottomans, Venice and Muslim merchants of Egypt and the Indian Ocean stood between western Europe and the spices and silks of Asia, a reason to seek a way round them by sea.</p>
      <p><b>Continuity.</b> Most Europeans were peasants. Society was still seen as three orders, those who pray, those who fight and those who work; guilds governed crafts in the towns; the Catholic Church ruled religious life in the west. Unit 1 is the story of what began to change in this world, and how much stayed the same.</p>
      ${rows(['before 1450', 'what it set up'], [['Black Death, 1347–1351', 'labor scarcity; weaker serfdom in the west; a long recovery of population'], ['Great Schism, 1378–1417', 'damage to the papacy’s authority'], ['Hundred Years’ War, 1337–1453', 'stronger armies and taxes in England and France'], ['Italian trade and banking', 'the wealth that paid for the Renaissance'], ['Fall of Constantinople, 1453', 'Greek scholars and texts in Italy; the Ottomans astride the eastern trade']])}
      <p>The figure: the years ${M.CTX.from}–${M.CTX.to}, ${red('red')} ideas, art and faith above the line, ${blue('blue')} states, wars and voyages below it, gray whatever began before ${M.PERIOD.from}, each drawn as the year reaches it.</p>`,
    cam: { target: [ST.ctx - 0.6, 5.0, 0], az: 0, el: 6, dist: 60 }, lit: 'ideas', look: look({}), scene: 'ctx',
    fig: 'The age in context',
  },
  {
    kicker: '1.2', title: 'Italian Renaissance', sub: 'humanism, the city-states and the new art',
    body: `
      <p class="lede">The Renaissance (“rebirth”) began in the Italian city-states in the 1300s and 1400s, as scholars revived the literature of ancient Greece and Rome and artists drew on classical models and close observation of nature.</p>
      <p><b>Humanism.</b> Italian humanists, beginning with <b>Petrarch</b>, studied the <i>studia humanitatis</i>: grammar, rhetoric, poetry, history and moral philosophy, read in the original Latin and Greek. They developed <b>philology</b>, the close study of texts and their language: <b>Lorenzo Valla</b> proved in 1440 that the Donation of Constantine, the document by which the emperor supposedly gave the popes power over the West, was a later forgery, because its Latin was not that of the fourth century. Humanists such as Pico della Mirandola celebrated human dignity and potential (<b>individualism</b>), and many valued worldly life and action as well as the next life (<b>secularism</b>), though nearly all remained Christians.</p>
      ${rows(['humanist', 'life', 'known for'], M.HUMANISTS.map(h => [h.name, h.life, h.work]))}
      <p><b>Learning and authority.</b> The humanist revival of Greek and Roman texts, spread by the press after the 1450s, challenged the universities and the Church, whose scholastic teaching rested on theology and on Aristotle as read by medieval commentators. Education shifted toward classical texts and, in time, new methods of inquiry; humanist schools trained the sons of merchants and princes for public life.</p>
      <p><b>Civic humanism and the state.</b> Admiration for the Roman republic produced a <b>civic humanism</b> in Florence: Leonardo Bruni praised citizens’ active service to their city. Out of Italy’s wars came secular models of political and personal behavior: <b>Niccolò Machiavelli</b>’s <i>The Prince</i> (written 1513) judged rulers by results, not Christian virtue; Castiglione’s <i>The Courtier</i> (1528) described the polished gentleman of the courts; Francesco Guicciardini wrote a history of Italy from evidence rather than providence.</p>
      <p><b>Art and patronage.</b> Rulers and popes commissioned paintings and buildings to display their wealth, piety and power: the Medici in Florence, the Sforza in Milan, Popes Julius II and Leo X in Rome. Artists combined classical styles, a new <b>naturalism</b> (bodies, faces and light as they appear) and the newly invented <b>geometric (linear) perspective</b>, shown by Brunelleschi about 1415–1420 and set out by Alberti in <i>On Painting</i> (1435).</p>
      ${rows(['artist', 'life', 'work'], M.ARTISTS.map(a => [a.name, a.life, a.work]))}
      <p>The figure is Alberti’s “window”: the painting is what one eye sees through a pane of glass. Square tiles running straight back are drawn as ${red('red')} orthogonals that meet at a single vanishing point on the ${blue('blue')} horizon, at the height of the eye. A floor corner ${M.PERSP.rows} tiles back, seen from ${M.PERSP.D} tiles in front of the window, lands ${M.project(0, M.PERSP.rows)[1].toFixed(2)} of the way up to the horizon’s ${M.PERSP.eye}: the farther back, the closer to the horizon and the narrower.</p>`,
    cam: { target: [ST.persp + 0.6, 1.0, -1.4], az: 20, el: 11, dist: 19 }, lit: 'orthogonals', look: look({}), scene: 'persp',
    fig: 'Perspective: Alberti’s window',
  },
  {
    kicker: '1.3', title: 'Northern Renaissance', sub: 'Christian humanism and the art of everyday life',
    body: `
      <p class="lede">From the late 1400s Renaissance ideas spread north of the Alps, carried by students, travelling artists, merchants and, above all, printed books. In the north they kept a stronger religious focus.</p>
      <p><b>Christian humanism.</b> Northern humanists used the new learning in the service of religious reform. They went back to the sources (<i>ad fontes</i>): the Bible in its original Greek and Hebrew and the early Church Fathers. <b>Desiderius Erasmus</b> of Rotterdam, the most famous scholar in Europe, mocked corrupt clergy, empty ritual and quarrelsome theologians in <i>The Praise of Folly</i> (${M.ERASMUS.folly}) and published an edition of the New Testament in Greek (${M.ERASMUS.greekNT}), with his own Latin translation correcting errors in the Vulgate. He hoped for an inner, moral Christianity, the “philosophy of Christ,” and stayed a Catholic all his life, but his work prepared the ground for the Reformation. In England, <b>Thomas More</b>’s <i>Utopia</i> (1516) imagined a just commonwealth to criticize his own; in Spain, Cardinal Cisneros founded the university of Alcalá, whose scholars printed the many-language Complutensian Polyglot Bible.</p>
      <p><b>Northern art.</b> Northern painters, pioneers of oil paint, practised a more <b>human-centred naturalism</b> that made individuals and everyday life fit subjects for art: domestic interiors, portraits of merchants, peasant weddings and harvests. Jan van Eyck painted every reflection in a room; Albrecht Dürer, who went to Venice to learn from the Italians, made engravings and woodcuts that printing spread across Europe; <b>Pieter Bruegel the Elder</b> painted peasants at work and play; in the next century <b>Rembrandt</b> painted ordinary people and biblical scenes alike in strong light and shadow.</p>
      ${rows(['centre', 'who, what'], M.NORTH.filter(c => c.side === 'no').map(c => [c.name, c.who]))}
      ${rows(['', 'Italy', 'the north'], [['focus', 'classical antiquity, civic life, the individual', 'religious reform, piety, morals'], ['scholars', 'Petrarch, Valla, Ficino, Pico', 'Erasmus, More, Cisneros'], ['art', 'ideal forms, classical subjects, perspective', 'close detail, oil paint, everyday life, peasants'], ['patrons', 'princes, popes, republics', 'merchants, towns, princes']])}
      <p>The figure: ${red('red')} the Italian centres, ${blue('blue')} the northern ones; ${red('red')} roads carry ideas north from Italy (Dürer to Venice and back; Erasmus from Italy to London), and a ${blue('blue')} one shows the press going the other way, with German printers to Subiaco in 1465.</p>`,
    cam: { target: [ST.map - 1.0, 0, -1.6], az: 0, el: 62, dist: 56 }, lit: 'northern', look: look({ north: 1 }), scene: 'north',
    fig: 'The Renaissance goes north',
  },
  {
    kicker: '1.4', title: 'Printing', sub: 'movable type and the spread of ideas',
    body: `
      <p class="lede">At Mainz, ${M.PRINT.bible}, Johannes Gutenberg completed the first great book printed in Europe with <b>movable metal type</b>: the Gutenberg Bible. His system joined three things: letters cast in metal in a hand mould, so that thousands of identical pieces could be set and reused; an oil-based ink that clung to metal; and a screw press adapted from those that pressed wine and paper.</p>
      <p><b>Spread.</b> Printing spread fast along the trade routes, often carried by German printers.</p>
      ${rows(['town', 'first printing', 'by'], M.SPREAD.map(s => [s.town, s.y, s.who || '—']))}
      <p>By 1500 presses were at work in ${M.PRINT.towns} European towns (estimates vary) and had produced ${M.PRINT.copies} copies of books. A press of about 1600 could make ${M.PRINT.impressions} impressions in a working day; a scribe copied a few pages.</p>
      <p><b>Effects.</b> Printing <b>spread the Renaissance beyond Italy</b>: humanists’ editions of classical texts, Erasmus’s works and Dürer’s prints reached every country. Identical copies meant scholars everywhere could cite the same page and correct the same errors, which aided scholarship and, later, science. Books grew cheaper, so more people could own and read them, and literacy slowly rose in the towns.</p>
      <p>Printers sold more books in the languages people spoke, so printing encouraged <b>vernacular literature</b>: Caxton printed Chaucer’s <i>Canterbury Tales</i> in English (${M.PRINT.caxtonChaucer}); Luther’s German New Testament (1522) sold in huge numbers. Fixing spellings and dialects in print helped form national languages and, eventually, <b>national cultures</b>. Printing also let critics of the Church reach thousands quickly: Luther’s pamphlets of the 1520s were printed by the hundreds of thousands (Unit 2). Rulers and the Church answered with censorship, such as the Catholic Index of Prohibited Books (1559).</p>
      <p>The figure: a hand press. The type (${blue('blue')}) is inked, a sheet laid on, the bed run in under the platen, the bar pulled to press it, and the sheet comes out printed (${red('red')}); the next is identical.</p>`,
    cam: { target: [ST.press + 0.9, 1.6, 0.8], az: 38, el: 16, dist: 13 }, lit: 'forme', look: look({}), scene: 'press',
    fig: 'A hand press',
  },
  {
    kicker: '1.5', title: 'New Monarchies', sub: 'tax, army, justice and religion in the crown’s hands',
    body: `
      <p class="lede">From the later 1400s the kings of England, France, Spain and Portugal, the <b>new monarchies</b>, laid the foundations of the centralized modern state. They gained or claimed <b>monopolies on tax collection, military force and justice</b>, and the right to determine the religion of their subjects.</p>
      <p><b>England.</b> Henry VII (from ${M.MON_FACTS.henry7}), after the Wars of the Roses, curbed the great nobles’ private armies and used his council as a court, the <b>Star Chamber</b> (an act of ${M.MON_FACTS.starChamber}), to judge powerful men whom local juries feared. <b>Henry VIII</b> broke with Rome: the <b>Act of Supremacy</b> (${mon('supremacy').y}) made him supreme head of the Church of England, and he closed the monasteries and took their lands. Under Edward VI came the <b>Book of Common Prayer</b> (${M.MON_FACTS.bookOfPrayer}); <b>Elizabeth I</b> (${M.MON_FACTS.elizabeth.join('–')}) fixed a moderate Protestant church by law. Reform here came from the top down, to control religious life and morality.</p>
      <p><b>France.</b> Charles VII and Louis XI built a standing army paid by a permanent royal tax, the <i>taille</i>, and Louis took Burgundy (1477). Francis I (${M.MON_FACTS.francis1.join('–')}) won the <b>Concordat of Bologna</b> (${mon('bologna').y}): the pope kept certain revenues, the king named France’s bishops and abbots. After decades of religious war, Henry IV’s <b>Edict of Nantes</b> (${mon('nantes').y}) granted the Huguenots worship in set places: the crown, not the Church, set the terms.</p>
      <p><b>Spain.</b> The marriage of Isabella of Castile and Ferdinand of Aragon (1469) united Spain’s crowns, though each kingdom kept its own laws. They brought the military orders and town militias under royal control, conquered Granada (${mon('granada').y}), and got the pope to let them set up the <b>Spanish Inquisition</b> (${mon('inquisition').y}), a royal tribunal that enforced religious unity on converted Jews and Muslims; in 1492 Jews who would not convert were expelled.</p>
      <p><b>The Holy Roman Empire</b> stayed a patchwork of hundreds of princes, bishops and free cities under an elected emperor. The <b>Peace of Augsburg</b> (${mon('augsburg').y}) let each prince choose Lutheranism or Catholicism for his lands (<i>cuius regio, eius religio</i>): religion was decided by rulers, but by many small ones.</p>
      <p><b>New groups.</b> Across Europe <b>commercial and professional groups</b> gained power: merchants and financiers who lent to kings, and lawyers and officials. In France men bought royal offices that carried noble status, the <b>nobles of the robe</b>, beside the old nobles of the sword.</p>
      <p><b>Ideas of the secular state.</b> Italy’s continued <b>fragmentation</b>, rival city-states invaded by France and Spain from 1494, was the background for <b>Machiavelli</b>’s <i>The Prince</i> (${mon('prince').y}): a ruler must keep the state by force and cunning, not by Christian virtue alone. <b>Jean Bodin</b>’s <i>Six Books of the Commonwealth</i> (${M.MON_FACTS.bodin}) defined sovereignty as the state’s supreme, undivided power to make law; <b>Hugo Grotius</b>’s <i>On the Law of War and Peace</i> (${M.MON_FACTS.grotius}) founded international law on natural law, not religion.</p>
      <p>The figure: the cover’s map, with the crowns’ acts pinned where they happened.</p>`,
    cam: { target: [ST.map - 2.0, 0, 0.4], az: 0, el: 62, dist: 62 }, lit: 'monarchies', look: look({ mon: 1 }), scene: 'mon',
    fig: 'The new monarchies',
  },
  {
    kicker: '1.6', title: 'Technological Advances and the Age of Exploration', sub: 'gold, God and glory, and the means to reach them',
    body: `
      <p class="lede">Advances in <b>navigation, cartography and military technology</b>, many of them borrowed from Asia and the Islamic world, let Europeans sail the open oceans, find their way home, and fight their way into the trade of other peoples.</p>
      ${rows(['technology', 'from', 'what it did'], M.TECHS.map(t => [t.name, t.from, t.use]))}
      <p><b>Ships.</b> The Portuguese <b>caravel</b> combined a stout hull, a <b>sternpost rudder</b> and <b>lateen</b> (triangular) sails that let it sail closer to the wind than square sails; later ships mixed square and lateen sails. Larger carracks and galleons carried cargo and cannon on long voyages.</p>
      <p><b>Finding the way.</b> The <b>compass</b> gave a heading; the <b>astrolabe</b> and <b>quadrant</b> measured the height of the sun or the Pole Star and so the latitude; <b>portolan</b> charts mapped coasts and harbours with lines of compass bearing. Printed maps and the rediscovered <i>Geography</i> of Ptolemy spread what each voyage learned.</p>
      <p><b>Guns.</b> Gunpowder came from China; Europeans cast cannon that, mounted on ships, could batter coastal forts and outgun the ships of Indian Ocean traders.</p>
      <p><b>Motives</b>, often summed up as “gold, God and glory”:</p>
      <ul><li><b>Wealth and power.</b> European states sought direct access to gold, spices and luxury goods, round the Venetian and Muslim middlemen, to enrich their rulers and strengthen the state: the Spanish in the Americas, the Portuguese in the Indian Ocean, the Dutch in the East Indies.</li>
      <li><b>Mercantilism.</b> States came to believe their power rested on gold and silver and a favorable balance of trade, so the state took a new role in promoting trade and acquiring colonies to supply raw materials and buy manufactures. Jean-Baptiste Colbert, Louis XIV’s minister from the 1660s, is the classic example.</li>
      <li><b>Christianity.</b> Rulers and the Church sought to spread the faith; missionaries, among them the <b>Jesuits</b> (founded 1540), went to the Americas, Africa and Asia. For some, religion also justified conquest: Spanish captains read the <i>Requerimiento</i> (from 1513), demanding Native peoples submit to the pope and the Spanish crown or face war.</li></ul>
      <p>The figure: a caravel beating into the wind, tacking from side to side, its ${red('red')} lateen sails swinging across; ${blue('blue')} the borrowed instruments: the rudder, the compass that keeps north as the ship turns, and the astrolabe; gray its guns; and a portolan chart.</p>`,
    cam: { target: [ST.ship + 1.8, 1.7, 0], az: 30, el: 22, dist: 27 }, lit: 'lateen', look: look({}), scene: 'ship',
    fig: 'A caravel and its tools',
  },
  {
    kicker: '1.7', title: 'Rivals on the World Stage', sub: 'Iberian empires, then their Atlantic rivals',
    body: `
      <p class="lede">Europeans built overseas empires and trade networks by <b>coercion and negotiation</b>. In the sixteenth century Spain and Portugal led; in the seventeenth, the Atlantic nations of France, England and the Netherlands followed and competed with them, and the competition for trade led to conflicts and rivalries among the European powers.</p>
      ${rows(['voyage', 'for', 'result'], M.VOY.map(v => [`${v.who}, ${v.years}`, v.pow, v.what]))}
      <p><b>Dividing the world.</b> After Columbus returned, the <b>Treaty of Tordesillas</b> (${M.TORDESILLAS.y}) drew a line ${M.TORDESILLAS.leagues} leagues west of the Cape Verde Islands: lands to the west for Castile, to the east for Portugal, which gave Portugal Brazil, reached by Cabral in ${voy('cabral').y}. No other state accepted it.</p>
      <p><b>Spain</b> established colonies across the Caribbean, the Americas and the Pacific. Cortés took the Mexica capital Tenochtitlan (1521), Pizarro the Inca Empire (1530s); silver from Potosí (found 1545) and Mexico flowed to Seville, and Manila (1571) linked Spanish America to China. American silver made Spain the dominant state in sixteenth-century Europe, paying for Charles V’s and Philip II’s armies, and from 1580 to 1640 Philip and his heirs ruled Portugal too.</p>
      <p><b>Portugal</b> built a network of fortified trading posts, from Elmina (${post('Elmina').y}) on the Gold Coast to Goa (${post('Goa').y}), Malacca (${post('Malacca').y}) and Macau (${post('Macau').y}), controlling sea lanes rather than ruling large lands, and a plantation colony in Brazil.</p>
      <p><b>The Atlantic rivals.</b> England, France and the Dutch first sent explorers to seek a northern route to Asia (Cabot, Cartier, Hudson) and privateers to raid Spanish shipping. In the 1600s they founded colonies and companies of their own: the English and Dutch East India Companies (1600, 1602), Jamestown (1607), Quebec (1608), New Netherland (from 1624) and Caribbean sugar islands. The Dutch took many Portuguese posts in Asia and Africa while Portugal was joined to Spain.</p>
      <p><b>Conflicts.</b> England’s war with Spain (1585–1604) brought the defeat of the Armada (1588); the Dutch fought Spain for eighty years and Portugal across the globe; England and the Dutch fought three naval wars over trade (1652–1674). Later, the War of the Spanish Succession (1701–1714) won Britain the <i>asiento</i>, the contract to supply enslaved Africans to Spanish America, and the Seven Years’ War (1756–1763) was fought on several continents for empire.</p>
      <p>The figure: the world from ${M.RIV.from} to ${M.RIV.to}. ${red('Red')}: Spanish and Portuguese voyages, claims and posts; ${blue('blue')}: their Atlantic rivals’; the Tordesillas line from ${M.TORDESILLAS.y}. Claims are approximate.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 64, dist: 92 }, lit: 'iberian', look: look({}), scene: 'riv',
    fig: 'Voyages and rival empires',
  },
  {
    kicker: '1.8', title: 'Colonial Expansion and Columbian Exchange', sub: 'new goods, new wealth, and destruction',
    body: `
      <p class="lede">Europe’s colonial expansion led to a global exchange of goods, plants, animals, cultural practices and diseases. It created economic opportunities for Europeans, shifted Europe’s centre of economic power from the Mediterranean to the Atlantic, and in the Americas helped bring about the subjugation and destruction of Indigenous peoples.</p>
      ${rows(['to the Americas', 'to Europe'], [0, 1, 2, 3, 4, 5, 6].map(i => [M.EXCH.filter(e => e.to === 'am')[i]?.name || '', M.EXCH.filter(e => e.to === 'eu')[i]?.name || '']))}
      <p><b>The Portuguese network.</b> In the late 1400s and 1500s the Portuguese built a commercial network along the African coast, in South and East Asia, and in South America (Brazil): forts and factories that traded gold, pepper, spices, and enslaved people.</p>
      <p><b>Economic opportunity.</b> The <b>Columbian Exchange</b>, the transfer of plants, animals and diseases between the hemispheres after 1492, opened new businesses: sugar, then tobacco, grown on American plantations for European markets; cattle ranching on the American grasslands; silver mining. American crops changed European farming and diets: the <b>potato</b> fed the poor of northern Europe from the 1600s and 1700s, maize spread in southern Europe, and tomatoes entered Italian cooking.</p>
      <p><b>The Atlantic shift.</b> The exchange of goods moved the centre of economic power from the Mediterranean to the Atlantic states and joined them to an expanding world economy. Lisbon and Seville handled the Asian and American trades; <b>Antwerp</b> became northern Europe’s great market in the 1500s, then <b>Amsterdam</b> and <b>London</b> in the 1600s; Bristol grew on Atlantic trade. Venice and Genoa remained rich but lost their place at the centre.</p>
      <p><b>Destruction.</b> Smallpox, measles and other Old World diseases killed Native Americans, who had no acquired immunity. Smallpox reached Mexico in ${M.NATIVE.mexico}, during the Spanish conquest, and devastated Tenochtitlan. Across the Americas the Native population fell by ${M.NATIVE.fall} within ${M.NATIVE.within} (estimates vary widely). Epidemics weakened resistance to conquest, and colonists forced the survivors to work under the encomienda and in the mines; the Dominican friar Bartolomé de las Casas denounced their treatment. Old World livestock trampled Native fields.</p>
      <p>The figure: the Atlantic, ${red('red')} what crossed to Europe, ${blue('blue')} what crossed to the Americas, one after another; the Atlantic ports in black, the Mediterranean ports in gray.</p>`,
    cam: { target: [ST.atl, 0, 0.6], az: 0, el: 62, dist: 84 }, lit: 'toeurope', look: look({ ex: 1 }), scene: 'ex',
    fig: 'The Columbian Exchange',
  },
  {
    kicker: '1.9', title: 'The Slave Trade', sub: 'plantations, catastrophe and the Middle Passage',
    body: `
      <p class="lede">Europeans expanded the trade in enslaved Africans in response to two things: the establishment of a <b>plantation economy</b> in the Americas and the <b>demographic catastrophe</b> among Indigenous peoples that left the colonists short of workers.</p>
      <p><b>Beginnings.</b> Portuguese ships carried captives from West Africa to Portugal from the 1440s, and to sugar plantations on Atlantic islands such as São Tomé in the ${M.SLAVE_FACTS.saoTome}. Sugar, which needed many workers in brutal conditions, moved to Brazil (its plantations grew from the ${M.SLAVE_FACTS.brazilSugar}) and the Caribbean. Spain licensed merchants to bring enslaved Africans to its colonies (the <i>asiento</i>; Charles V granted a licence in ${M.SLAVE_FACTS.asiento}); the English captain John Hawkins made slaving voyages in ${M.SLAVE_FACTS.hawkins.join('–')}; in the 1600s the Dutch, English and French joined in, for their own sugar and tobacco colonies.</p>
      ${rows(['years', 'enslaved Africans embarked'], [...E.map(([a, b, k]) => [`${a}–${b}`, n(k)]), ['1501–1650', n(M.EMBARKED_SUM)]])}
      <p>(SlaveVoyages estimates.) The trade grew most after this unit: in all, about ${n(M.EMBARKED_ALL)} people were embarked between 1501 and 1875 and about ${n(M.LANDED_ALL)} landed in the Americas; some ${n(DIED)}, about ${DIED_PCT} percent, died at sea.</p>
      <p><b>The Middle Passage</b>, the crossing from Africa to the Americas, took weeks to months. Captives were chained below deck in crowded holds; disease, hunger and violence killed many. Most captives were bought from African rulers and merchants on the coast, who took them in war or raids, in exchange for cloth, metal goods, guns and alcohol.</p>
      <p><b>Planter society.</b> In the plantation colonies a small class of European planters ruled a large enslaved African majority by force. Slavery became <b>chattel slavery</b>: lifelong, inherited, and tied to race, unlike most earlier slavery in Europe. Enslaved people resisted by running away, forming maroon communities, slowing work and rebelling.</p>
      <p>The figure: ${red('red')} ships on the Middle Passage, from Senegambia, the Gold Coast, the Bight of Benin and West Central Africa to Brazil, the Caribbean and Spanish America; ${blue('blue')} the plantation colonies; and, ${red('red')}, the numbers embarked by quarter century, drawn as the years pass.</p>`,
    cam: { target: [ST.atl, 2.0, -1.5], az: 0, el: 50, dist: 92 }, lit: 'passages', look: look({ sl: 1 }), scene: 'sl',
    fig: 'The Atlantic slave trade, 1500–1650',
  },
  {
    kicker: '1.10', title: 'The Commercial Revolution', sub: 'money, markets and the countryside',
    body: `
      <p class="lede">Between 1450 and 1648 commercial and agricultural capitalism began to reshape European life: banking and finance grew, prices rose, land was bought and sold for profit, and new elites appeared, though most Europeans still lived on the land in the old ways.</p>
      <p><b>Banking and finance.</b> Innovations in banking and finance promoted the growth of urban financial centres and a <b>money economy</b>.</p>
      ${rows(['innovation', 'where, when'], M.BANKING.map(b => [b.name, b.when]))}
      <p><b>Joint-stock companies</b> such as the Dutch East India Company sold shares to many investors, spreading the risk of long voyages. Merchant-bankers such as the Medici and the Fuggers lent to kings and popes.</p>
      <p><b>The price revolution.</b> Prices rose ${M.ECON.priceRise} over ${M.ECON.priceYears} years in western Europe, by one estimate (estimates vary). The causes were a growing population and the flood of American silver. Food prices rose faster than wages, so many wage earners grew poorer, while the price rise helped those with goods to sell: merchants and large landowners accumulated capital and the market economy expanded.</p>
      <p><b>The countryside.</b> <b>Subsistence agriculture</b> was the rule: families grew mostly what they ate. In the north villages used a <b>three-field rotation</b> (a winter grain, a spring crop, and a field left fallow), in the Mediterranean a two-field rotation; peasants often paid rent and labor services to their lords. In western Europe, landowners began to farm for the market. In England, lords and rich farmers <b>enclosed</b> open fields and commons with hedges, often to raise sheep for wool. Thomas More complained in <i>Utopia</i> (1516): “your sheep that were wont to be so meek and tame, and so small eaters, now, as I heard say, be become so great devourers and so wild, that they eat up, and swallow down the very men themselves.” Western Europe moved toward a free peasantry; in the east (Prussia, Poland, later Russia), nobles running large grain estates for export bound peasants as <b>serfs</b>, and serfdom was written into law.</p>
      <p><b>Revolts and towns.</b> When landlords tried to raise revenues by restricting or abolishing peasants’ traditional rights, peasants revolted: the German Peasants’ War (${M.ECON.peasantsWar.join('–')}), Kett’s Rebellion against enclosure in England (${M.ECON.kett}). Migrants to the cities challenged the ability of merchant elites and craft guilds to govern and strained food, housing and sanitation; poverty and crime grew.</p>
      <p><b>New elites and families.</b> Commerce produced a new economic elite, which related to the old landed elites differently from region to region: Italian merchant princes ruled their cities; in France rich commoners bought offices and became nobles of the robe; in England merchants bought land and married into the gentry. From the late 1500s, facing hard times and the cold of the <b>Little Ice Age</b>, Europeans delayed marriage and childbearing: the <b>European marriage pattern</b>, in which many married only in ${M.ECON.marriage}. It restrained population growth and in the long run improved families’ economic condition.</p>
      <p>The figure: a village’s ${blue('blue')} open fields rotating through grain, spring crop and fallow, then enclosed: hedged, thrown together as ${red('red')} fields and given to sheep, while some villagers leave for the town.</p>`,
    cam: { target: [ST.field + 0.6, 0, 0.4], az: 0, el: 50, dist: 38 }, lit: 'enclosed', look: look({}), scene: 'field',
    fig: 'Open fields and enclosure',
  },
  {
    kicker: '1.11', title: 'Causation in the Renaissance and Age of Discovery', sub: 'making a defensible claim about causes and effects',
    body: `
      <p class="lede">Causation asks why something happened and what it led to. A good AP answer makes a <b>historically defensible claim</b> (a thesis that can be supported with evidence), names specific causes or effects, and explains how each one produced the result.</p>
      <p><b>Causes of the Renaissance.</b> The recovery of classical texts (by Petrarch and the humanists, and with Greek scholars in Italy); the wealth of the Italian city-states and the rivalry of their patrons; the press, which multiplied and spread the new learning.</p>
      <p><b>Causes of exploration.</b> The desire for direct access to spices, gold and luxury goods round the middlemen of the eastern trade; competition among the new monarchies and mercantilist ideas; the drive to spread Christianity; and the technology (ships, instruments, guns) that made it possible.</p>
      <p><b>Consequences.</b> Christian humanism and the Reformation (Unit 2); secular ideas of the state; the Columbian Exchange and the destruction of Indigenous peoples; the Atlantic slave trade; the shift of economic power to the Atlantic states and the Commercial Revolution.</p>
      ${rows(['', 'example'], [['a primary cause', 'Iberian rulers’ search for a sea route to Asian spices drove the voyages of Dias and da Gama'], ['a long-term cause', 'centuries of borrowed knowledge, the compass from China and the astrolabe from Islamic astronomy'], ['a short-term effect', 'Spanish conquest of the Mexica and Inca by the 1530s'], ['a long-term effect', 'Europe’s economic centre moves from the Mediterranean to the Atlantic']])}
      <p><b>Writing it.</b> A sample claim: “The printing press was the most important cause of the spread of the Renaissance north of the Alps, because it made humanist texts cheap and identical everywhere, as Erasmus’s best-selling editions show.” It states a cause, ranks it, and points to evidence. A strong essay also qualifies the claim, for example by noting that scholars and artists such as Dürer carried ideas north in person, and connects causes to one another: the wealth of Italian trade paid for both the art of Florence and the voyages of Genoese sailors such as Columbus.</p>
      <p>The figure: causes, developments and consequences, joined by arrows, ${red('red')} the Renaissance’s chain and ${blue('blue')} exploration’s, lit one link at a time.</p>`,
    cam: { target: [ST.cause, 3.5, 0], az: 0, el: 4, dist: 50 }, lit: 'links', look: look({}), scene: 'cause',
    fig: 'Causes and consequences',
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const cyc = s => M.pressPhase(M.pressU(s.c));

export const PLATES = {
  monarchies: { text: 'The new monarchies: Spain (Castile and Aragon, Granada 1492, Navarre 1512), Portugal, France (Gascony 1453, Burgundy 1477, Provence 1481, Brittany 1491), England (Ireland from 1541; Scotland’s king from 1603). Borders approximate.', facts: ruleFacts('red') },
  divided: { text: 'The divided lands: the Holy Roman Empire’s hundreds of states under an elected emperor, and the rival Italian states. Neither became one kingdom in this period.', facts: () => [['Empire', 'princes, bishops, free cities'], ['Italy', 'Venice, Milan, Florence, the Papal States, Naples…']] },
  ottomans: { text: 'The Ottoman Empire: Constantinople (1453), the Balkans, Syria and Egypt (1516–1517), Hungary (1526–1541), Cyprus (1571).', facts: ruleFacts('dark') },
  hubs: { text: 'Centres of the age, each rising in the year of its mark: Renaissance cities, the first press, the ports of the voyages, the exchanges and banks of the north.', facts: () => M.HUBS.slice(0, 6).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.MON.map(m => [m.key, { text: `${m.name} (${m.y}): ${m.text}.`, facts: () => [['year', `${m.y}`]] }])),
  italy: { text: 'The Italian centres: Florence, Venice and Rome, rich in trade, banking and patrons, where humanism and the new art began.', facts: () => M.NORTH.filter(c => c.side === 'it').map(c => [c.name, c.who]) },
  northern: { text: 'The northern centres: Christian humanism and a naturalism of everyday life.', facts: () => M.NORTH.filter(c => c.side === 'no').slice(0, 6).map(c => [c.name, c.who.split(':')[0].split(',')[0]]) },
  ...Object.fromEntries(M.TRAVELS.map(v => [v.key, { text: `${v.who}: ${v.text}.`, facts: () => [['who', v.who]] }])),
  ideas: { text: 'Ideas, art and faith, 1300–1650: humanism, the new art, printing, and the Church’s crises and reforms.', facts: s => { const y = M.ctxYear(s.c), on = M.ctxNow(y).filter(e => M.IDEAS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  power: { text: 'States, wars and voyages, 1300–1650: plague, the long wars, the voyages and the wars of religion.', facts: s => { const y = M.ctxYear(s.c), on = M.ctxNow(y).filter(e => M.POWER.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  floor: { text: 'A floor of square tiles: the classic test of perspective, used by Brunelleschi, Alberti and Masaccio.', facts: () => [['tiles', `${M.PERSP.cols} across, ${M.PERSP.rows} back`]] },
  colonnade: { text: 'Columns at equal steps: each farther one is drawn smaller, toward the vanishing point.', facts: () => [['spacing', '2 tiles']] },
  window: { text: 'Alberti’s window (On Painting, 1435): the picture is a plane that cuts every ray from the eye to the scene.', facts: s => [['a corner', `${M.perspD(s.c).toFixed(1)} tiles back`], ['drawn at', `${M.project(M.PERSP.cols / 2, M.perspD(s.c))[1].toFixed(2)} up`]] },
  orthogonals: { text: 'The orthogonals: lines running straight back from the viewer. On the picture they all meet at one point.', facts: () => [['meet at', 'the vanishing point'], ['rows', 'drawn closer and closer together']] },
  vp: { text: 'The vanishing point, on the horizon, at the height of the eye.', facts: () => [['eye height', `${M.PERSP.eye} tiles`]] },
  eye: { text: 'One fixed eye: the single viewpoint perspective assumes. The ray to a floor corner crosses the window where that corner is painted.', facts: s => [['eye to window', `${M.PERSP.D} tiles`], ['corner back', `${M.perspD(s.c).toFixed(1)} tiles`]] },
  frame: { text: 'The press: two uprights, a head and a winter, adapted from the screw presses used for wine and paper.', facts: s => [['now', cyc(s)]] },
  screw: { text: 'The screw and bar: a short pull drives the platen down hard and evenly on the sheet.', facts: s => [['now', cyc(s)]] },
  platen: { text: 'The platen presses the paper onto the inked type.', facts: s => [['now', cyc(s)]] },
  forme: { text: 'Movable type: letters cast in metal in a hand mould, set in lines, locked in a frame, used again for the next book.', facts: s => [['now', cyc(s)], ['first', `Gutenberg, Mainz, ${M.PRINT.bible}`]] },
  sheet: { text: 'Damp paper, printed one side at a time.', facts: s => [['printed this run', `${M.pressCount(s.c)}`]] },
  balls: { text: 'Ink balls: leather pads on handles, dabbed over the type. The ink was oil-based, to cling to metal.', facts: () => [['ink', 'lampblack in linseed oil']] },
  stack: { text: 'Every copy the same: scholars across Europe could read and correct the same text.', facts: s => [['sheets', `${M.pressCount(s.c)}`], ['a working day, c. 1600', `${M.PRINT.impressions} impressions`]] },
  caravel: { text: 'The caravel: a small, fast ship with lateen sails, in which the Portuguese explored the coast of Africa.', facts: s => [['tack', M.tack(s.c) > 0 ? 'starboard' : 'port']] },
  lateen: { text: `The lateen rig: ${M.TECHS[2].use}. From ${M.TECHS[2].from}.`, facts: () => [['from', M.TECHS[2].from]] },
  rudder: { text: `The sternpost rudder: ${M.TECHS[1].use}.`, facts: () => [['from', M.TECHS[1].from]] },
  compass: { text: `The compass: ${M.TECHS[0].use}; the needle keeps north as the ship turns.`, facts: () => [['from', M.TECHS[0].from]] },
  astrolabe: { text: `The astrolabe: ${M.TECHS[3].use}.`, facts: () => [['from', M.TECHS[3].from]] },
  guns: { text: `Guns: ${M.TECHS[5].use}.`, facts: () => [['from', M.TECHS[5].from]] },
  portolan: { text: `A portolan chart: ${M.TECHS[4].use}; lines radiate from compass roses.`, facts: () => [['from', M.TECHS[4].from]] },
  iberian: { text: 'Spain’s and Portugal’s claims: the Caribbean (from 1493), Mexico (1519–1521), Peru (1530s), Brazil (from 1500), the Philippines (from 1565).', facts: s => [['year', `${Math.round(M.rivYear(s.c))}`]] },
  rivals: { text: 'The Atlantic rivals’ colonies: Virginia (1607), New France (1608), New England (1620), New Netherland (1624), Dutch Java (1619).', facts: s => [['year', `${Math.round(M.rivYear(s.c))}`]] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, for ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  tordesillas: { text: `The Treaty of Tordesillas (${M.TORDESILLAS.y}): a line ${M.TORDESILLAS.leagues} leagues west of the Cape Verde Islands, Castile to the west, Portugal to the east.`, facts: () => [['year', `${M.TORDESILLAS.y}`], ['about', '46° 37′ W']] },
  ptposts: { text: 'The Portuguese network: forts and factories on the coasts of Africa and Asia.', facts: () => M.PT_POSTS.map(p => [p.name, `${p.y}`]) },
  toeurope: { text: 'From the Americas to Europe: tomatoes, potatoes, squash, corn, tobacco, turkeys.', facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'eu' ? e.name : '—']]; } },
  toamericas: { text: 'From Europe to the Americas: wheat, cattle, horses, pigs, sheep, and the diseases smallpox and measles.', facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['Native losses', `${M.NATIVE.fall} (estimates vary)`]] ; } },
  atlports: { text: 'The Atlantic ports: the new centres of European trade, from Lisbon and Seville to Antwerp, Amsterdam and London.', facts: () => M.PORTS.filter(p => p.sea === 'atl').map(p => [p.name, 'Atlantic']) },
  medports: { text: 'Venice and Genoa: still rich, but the trade of the oceans passed them by.', facts: () => [['Venice', 'spices via Egypt'], ['Genoa', 'bankers to Spain']] },
  plantations: { text: 'The plantation colonies: sugar in the Spanish Caribbean and on Brazil’s northeast coast.', facts: s => [['year', `${Math.round(M.slYear(s.c))}`]] },
  passages: { text: 'The Middle Passage: weeks or months chained below deck.', facts: () => [['embarked, 1501–1875', n(M.EMBARKED_ALL)], ['landed', n(M.LANDED_ALL)]] },
  embarked: { text: 'Enslaved Africans embarked, by quarter century, 1501–1650 (SlaveVoyages estimates).', facts: s => { const r = M.embarkedIn(M.slYear(s.c)); return [['1501–1650', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  strips: { text: 'Open fields: three great fields in strips, rotated through winter grain, a spring crop and fallow.', facts: s => [0, 1, 2].map(f => [`field ${'ABC'[f]}`, M.cropOf(f, M.rotYear(s.c)).split(' (')[0]]) },
  enclosed: { text: 'Enclosure: the strips thrown together and hedged, often for sheep and the wool trade.', facts: () => [['Kett’s Rebellion', `${M.ECON.kett}`]] },
  hedges: { text: 'Hedges and fences shut out the villagers’ animals and the old common rights.', facts: () => [['where', 'above all, England']] },
  common: { text: 'The common: pasture, woods and waste every villager could use. Enclosure took it away.', facts: () => [['rights', 'grazing, firewood, gleaning']] },
  village: { text: 'The village: most Europeans lived like this, by the seasons, the village and the manor.', facts: () => [['farming', 'mostly subsistence']] },
  manor: { text: 'The manor: the lord took rents and labor services; in the west many turned to farming for profit.', facts: () => [['east', 'serfdom written into law']] },
  sheep: { text: 'Sheep: wool for the cloth trade paid better than grain.', facts: () => [['More, Utopia', '1516']] },
  migrants: { text: 'Villagers who leave for the towns, where they strained housing, food and order.', facts: () => [['towns', 'poverty, crime, sanitation']] },
  town: { text: 'The town: guilds and merchant elites struggled to govern its growing crowds.', facts: () => [['', 'migrants from the countryside']] },
  ...Object.fromEntries(M.CARDS.map(cd => [cd.key, { text: `${cd.name[0].toUpperCase()}${cd.name.slice(1)}: ${cd.sub}.`, facts: () => [['leads to', M.LINKS.filter(l => l[0] === cd.key).map(l => M.card(l[1]).name).join('; ') || '—'], ['comes from', M.LINKS.filter(l => l[1] === cd.key).map(l => M.card(l[0]).name).join('; ') || '—']] }])),
  links: { text: 'Causes and effects: each arrow says this helped bring about that.', facts: s => { const l = M.linkNow(s.c); return [['now', l ? `${M.card(l[0]).name} → ${M.card(l[1]).name}` : '—']]; } },
};
